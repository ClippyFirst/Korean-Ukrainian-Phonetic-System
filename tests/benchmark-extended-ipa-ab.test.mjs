import test from 'node:test';
import assert from 'node:assert/strict';
import {
  compareRows, scoreLayer, summarize, summarizeNarrowErrorPatterns, prepareSingleReferenceRows,
  summarizeCandidateSegmentGain, summarizeNarrowSharedNormalized, summarizeNarrowVariants, tokenizeIpaSegments,
  isSourceBackedPhoneticStatus, classifyNarrowMatchProvenance
} from '../scripts/benchmark_extended_ipa_ab.mjs';
import {
  createBrowserKozakKimEngine, evaluateRows, normalizeIpa, normalizeIpaNarrow,
  normalizeIpaBroadCandidateWithLoss
} from '../scripts/benchmark_kozak_kim_browser.mjs';

const rows = [{
  id: 'paired-fixture-001',
  lang: 'ko',
  split: 'test',
  tokens: [{ canonical: '시', phoneme: 'si' }]
}];


test('browser scoring normalizes selected quality marks on predictions only', () => {
  assert.notEqual(normalizeIpa('a̠'), normalizeIpa('a'));
  assert.equal(normalizeIpa('a̠', { removeIgnorableDiacritics: true }), normalizeIpa('a'));
  assert.notEqual(normalizeIpa('t͡ɕ'), normalizeIpa('tɕ'));
  assert.equal(normalizeIpa('t͡ɕ', { removeTieBar: true }), normalizeIpa('tɕ'));
  assert.notEqual(normalizeIpaNarrow('a̠'), normalizeIpaNarrow('a'),
    'strict Narrow Exact/CER preserves all diacritics');

  const makeEngine = ipa => ({ convert: () => ({ ipa, pronunciation_status: 'resolved', trace: [] }) });
  const unmarkedGold = [{ id: 'prediction-mark', lang: 'ko', split: 'test', tokens: [{ canonical: '가', phoneme: 'a' }] }];
  const markedGold = [{ id: 'gold-mark', lang: 'ko', split: 'test', tokens: [{ canonical: '가', phoneme: 'a̠' }] }];
  const predictionMark = evaluateRows(unmarkedGold, makeEngine('a̠'));
  assert.equal(predictionMark.records[0].normalized_predicted, 'a');
  assert.equal(predictionMark.records[0].closest_normalized_gold, 'a');
  assert.equal(predictionMark.exact_matches, 1);
  const goldMark = evaluateRows(markedGold, makeEngine('a'));
  assert.equal(goldMark.records[0].closest_normalized_gold, 'a̠');
  assert.equal(goldMark.exact_matches, 0);
  const tiePrediction = evaluateRows(unmarkedGold.map(row => ({ ...row, tokens: [{ canonical: '가', phoneme: 'tɕ' }] })), makeEngine('t͡ɕ'));
  assert.equal(tiePrediction.exact_matches, 1);
  const tieGold = evaluateRows(unmarkedGold.map(row => ({ ...row, tokens: [{ canonical: '가', phoneme: 't͡ɕ' }] })), makeEngine('tɕ'));
  assert.equal(tieGold.exact_matches, 0);
  assert.equal(tieGold.records[0].closest_normalized_gold, 't͡ɕ');

  assert.equal(normalizeIpaBroadCandidateWithLoss('a̠').normalized, 'a̠');
  assert.equal(normalizeIpaBroadCandidateWithLoss('a̠', { removeDiacritics: true }).normalized, 'a');
  const broadPrediction = evaluateRows(
    [{ id: 'broad-prediction', lang: 'ko', split: 'test', tokens: [{ canonical: '가', phoneme: 'n' }] }],
    makeEngine('ɲ')
  );
  assert.equal(broadPrediction.broad_candidate_exact_matches, 1);
  const broadGold = evaluateRows(
    [{ id: 'broad-gold', lang: 'ko', split: 'test', tokens: [{ canonical: '가', phoneme: 'ɲ' }] }],
    makeEngine('n')
  );
  assert.equal(broadGold.broad_candidate_exact_matches, 0);
  assert.equal(broadGold.records[0].broad_candidate_gold, 'ɲ');
  assert.deepEqual(broadGold.records[0].broad_candidate_gold_feature_loss_counts, {});
  assert.equal(broadGold.broad_candidate_benchmark_version, 3);
});

test('standard IPA and Extended broad are scored on identical paired occurrences', () => {
  const engine = createBrowserKozakKimEngine();
  const standard = evaluateRows(rows, engine, 'strict', 'fixture standard', 'fixture');
  const extendedBroad = scoreLayer(rows, engine, 'broad', 'fixture');
  assert.deepEqual(compareRows(standard, extendedBroad), {
    paired_occurrences: 1,
    prediction_differences: 0,
    status_differences: 0,
    identical_by_contract: true
  });
  assert.equal(summarize(standard).exact_match_rate, 1);
  assert.equal(summarize(extendedBroad).exact_match_rate, 1);
});

test('multi-corpus Narrow input filtering never chooses an arbitrary IPA-Dict pronunciation', () => {
  const rows = [
    { id: 'single', tokens: [{ canonical: '가', phoneme: 'ka' }] },
    { id: 'ambiguous', tokens: [{ canonical: '나', phoneme: 'na, nɐ' }] },
    // UGTPHON's aligned multi-orthographic records are not eligible
    // single-Hangul tokens; their comma-aligned phoneme field is not IPA-Dict
    // multi-pronunciation ambiguity and must reach the eligibility filter.
    { id: 'multi-orthographic', tokens: [{ canonical: '크크,키키,킥킥', phoneme: 'kʰɯkʰɯ,kʰikʰi,kʰikʰikʰ' }] }
  ];
  assert.throws(() => prepareSingleReferenceRows(rows), /explicit permission to retain comma-separated source pronunciation alternatives/);
  const filtered = prepareSingleReferenceRows(rows, { excludeAmbiguous: true });
  assert.equal(filtered.input_token_occurrences, 3);
  assert.equal(filtered.ambiguous_reference_tokens_excluded, 1);
  assert.equal(filtered.retained_token_occurrences, 2);
  assert.deepEqual(filtered.rows.flatMap(row => row.tokens.map(token => token.canonical)), ['가', '크크,키키,킥킥']);
});

test('source-listed gold alternatives can be retained for all IPA layers', () => {
  const prepared = prepareSingleReferenceRows([{
    id: 'alternatives',
    tokens: [{ canonical: '나', phoneme: 'na,naː' }]
  }], { allowAlternatives: true });
  assert.equal(prepared.source_alternative_tokens_retained, 1);
  assert.equal(prepared.ambiguous_reference_tokens_excluded, 0);
  assert.equal(prepared.rows[0].tokens[0].phoneme, 'na,naː');
});

test('phonemic and narrow layers are independently surfaced, not conflated with broad', () => {
  const engine = createBrowserKozakKimEngine();
  const phonemic = scoreLayer(rows, engine, 'phonemic', 'fixture');
  const narrow = scoreLayer(rows, engine, 'narrow', 'fixture');
  assert.equal(phonemic.records[0].predicted, 'si');
  assert.equal(narrow.records[0].predicted, 'ɕʰi');
  assert.equal(phonemic.scored_tokens, 1);
  assert.equal(narrow.scored_tokens, 1);
  assert.equal(narrow.ipa_profile, 'clippyfirst-korean-narrow-contextual-allophones-v36');
  assert.equal(narrow.ipa_profile_version, 36);
  assert.equal(narrow.ipa_profile_level, 'narrow');
});


test('IPA segment diagnostics keep affricates and length/fortis modifiers attached', () => {
  assert.deepEqual(tokenizeIpaSegments('tɕʰɘːs͈'), ['tɕʰ', 'ɘː', 's͈']);
  const report = summarizeNarrowErrorPatterns([{
    token: '건물', predicted: 'kʌn.mul', gold: 'kɘːnmuɭ',
    normalized_predicted: 'kʌnmul', closest_normalized_gold: 'kɘːnmuɭ'
  }]);
  const substitutions = report.segment_level.top_substitutions.map(item => item.edit);
  assert.ok(substitutions.includes('ʌ → ɘː'));
  assert.ok(substitutions.includes('l → ɭ'));
  assert.equal(report.segment_level.diagnostic_schema_version, 2);
  assert.ok(!substitutions.includes('ʌ → ː'));
});

test('Narrow provenance requires explicit source status and retained evidence references',()=>{
 assert.equal(isSourceBackedPhoneticStatus('secondary-description-candidate-only'),true);
 assert.equal(isSourceBackedPhoneticStatus('source-scoped-coda-n-palatalization-candidate-only'),true);
 assert.equal(isSourceBackedPhoneticStatus('reference-transcription-convention-candidate-only'),false);
 assert.equal(isSourceBackedPhoneticStatus('browser-runtime-rule-trace-requires-review'),false);
 assert.equal(isSourceBackedPhoneticStatus('no-narrow-rule-applied'),false);
 assert.equal(isSourceBackedPhoneticStatus('research-hypothesis-only'),false);
 assert.equal(classifyNarrowMatchProvenance([{
  evidence_refs:['EV-NIKL-001'],
  component_evidence_statuses:['secondary-description-candidate-only','reference-transcription-convention-candidate-only']
 }]),'source_backed_phonetic_variant_matches');
 assert.equal(classifyNarrowMatchProvenance([{
  evidence_refs:[],
  component_evidence_statuses:['browser-runtime-rule-trace-requires-review','reference-transcription-convention-candidate-only']
 }]),'reference_convention_only_matches');
 assert.equal(classifyNarrowMatchProvenance([{
  evidence_refs:['EV-HYP-001'],evidence_status:'research-hypothesis-only'
 }]),'research_hypothesis_only_matches');
});

test('candidate segment gain detects partial improvements without claiming exact rescue', () => {
  const partial = summarizeCandidateSegmentGain('kʌnmul', ['kʌnmuɭ'], ['kɘːnmuɭ']);
  assert.deepEqual(partial, {
    primary_segment_distance: 2,
    best_candidate_segment_distance: 1,
    error_reduction: 1,
    improved: true
  });
  const exact = summarizeCandidateSegmentGain('kʌnmul', ['kɘːnmuɭ'], ['kɘːnmuɭ']);
  assert.equal(exact.best_candidate_segment_distance, 0);
  assert.equal(exact.error_reduction, 2);
});


test('set-valued Narrow oracle scores a declared variant without changing primary Exact/CER', () => {
  const rows = [{
    id: 'narrow-set-valued-oracle',
    lang: 'ko',
    split: 'test',
    tokens: [{ canonical: '팔', phoneme: 'pʰa̠ɭ' }]
  }];
  const engine = createBrowserKozakKimEngine();
  const primary = scoreLayer(rows, engine, 'narrow', 'set-valued oracle fixture');
  const oracle = summarizeNarrowVariants(rows, engine);
  assert.equal(primary.exact_scoring_contract, 'single-primary-output-v1');
  assert.equal(primary.exact_matches, 0, 'the primary-only score remains unchanged');
  assert.equal(oracle.output_set_scope, 'eojeol-local-evidence-group-composition-v2');
  assert.equal(oracle.narrow_exact_scored_tokens, primary.scored_tokens);
  assert.equal(oracle.narrow_exact_matches, 1, 'the declared context-scoped variant rescues the oracle view');
  assert.equal(oracle.narrow_exact_rate, 1);
  assert.ok(oracle.candidate_oracle_character_error_rate <= primary.character_error_rate,
    'best-of-set CER cannot be worse than the primary-only CER because the primary is in output_set');
});

test('Narrow Exact does not let an emitted variant rescue a mismatching primary output', () => {
  const rows = [{
    id: 'narrow-set-valued-exact', lang: 'ko', split: 'test',
    tokens: [{ canonical: '팔', phoneme: 'pʰaɭ' }]
  }];
  const narrow = scoreLayer(rows, createBrowserKozakKimEngine(), 'narrow', 'fixture');
  assert.equal(narrow.scored_tokens, 1);
  assert.equal(narrow.exact_scoring_contract, 'single-primary-output-v1');
  assert.equal(narrow.cer_scoring_contract, 'single-primary-output-v1');
  assert.equal(narrow.ipa_normalization_contract,'narrow-strict-nfc-preserving-v1');
  assert.equal(narrow.exact_matches, 0);
  const narrowSummary = summarize(narrow);
  assert.equal(narrowSummary.exact_match_rate, 0);
  assert.equal(narrowSummary.output_set_scope, 'eojeol-local-evidence-group-composition-v2');
  assert.ok(narrowSummary.character_error_rate > 0);
  assert.equal(Object.hasOwn(narrowSummary, 'primary_single_form_exact_match_rate'), false);
  assert.equal(Object.hasOwn(narrowSummary, 'variant_set_exact_rescues'), false);
  assert.equal(narrow.records[0].score_variant_source, 'primary');
  assert.equal(narrow.records[0].matched_ipa, narrow.records[0].predicted);
  assert.ok(narrow.records[0].ipa_output_set.includes(narrow.records[0].predicted));
  assert.ok(narrow.records[0].ipa_output_set.includes('pʰa̠ɭ'));
  assert.ok(narrow.character_error_rate > 0);
  assert.equal(narrow.coverage_adjusted_exact_match_rate, 0);
});



test('strict Narrow scoring compares only primary output and keeps variants diagnostic', () => {
  const engine = {
    convert: () => ({
      ipa: 'primary',
      ipa_variants: ['candidate'],
      pronunciation_status: 'resolved',
      ipa_profile: 'fixture-narrow',
      ipa_profile_level: 'narrow',
      ipa_profile_version: 1,
      trace: []
    })
  };
  const report = evaluateRows(
    [{ id: 'primary-only', tokens: [{ canonical: '가', phoneme: 'candidate' }] }],
    engine, 'strict', 'primary-only fixture', null,
    { normalizer: value => value, includeVariants: false, referencePolicy: 'single' }
  );
  assert.equal(report.exact_matches, 0);
  assert.equal(report.records[0].primary_exact, false);
  assert.equal(report.records[0].score_variant_source, 'primary');
  assert.equal(report.records[0].matched_ipa, 'primary');
  assert.deepEqual(report.records[0].ipa_output_set, ['primary', 'candidate']);
  assert.equal(report.exact_scoring_contract, 'single-primary-output-v1');
  assert.equal(report.cer_scoring_contract, 'single-primary-output-v1');
});

test('strict Narrow scoring rejects ambiguous comma-separated references', () => {
  const engine = { convert: () => ({ ipa: 'a', pronunciation_status: 'resolved', trace: [] }) };
  assert.throws(() => evaluateRows(
    [{ tokens: [{ canonical: '가', phoneme: 'a,b' }] }],
    engine, 'strict', 'ambiguous reference fixture', null,
    { normalizer: value => value, includeVariants: false, referencePolicy: 'single' }
  ), /single canonical reference/);
});

test('Narrow shared-normalization diagnostic uses the same normalizer as multi-engine scoring', () => {
  const records = [
    { predicted: 'kʌn.mul', gold: 'kʌnmul' },
    { predicted: 'a̞ː', gold: 'aː' },
    { predicted: 't͡ɕʰi', gold: 'tɕʰi' }
  ];
  const report = summarizeNarrowSharedNormalized(records);
  assert.equal(report.scoring_contract, 'single-primary-output-shared-normalization-diagnostic-v1');
  assert.equal(report.normalization_contract, 'multi-engine-prediction-only-diacritic-normalization-v3');
  assert.equal(report.scored_tokens, 3);
  assert.equal(report.exact_matches, 3);
  assert.equal(report.exact_match_rate, 1);
  assert.equal(report.character_error_rate, 0);
  assert.equal(normalizeIpa('a̞ː'), 'a̞ː', 'gold-safe default preserves the quality mark');
  assert.equal(normalizeIpa('a̞ː', { removeIgnorableDiacritics: true }), 'aː', 'prediction-only diagnostic may remove the selected mark');
  assert.equal(normalizeIpaNarrow('a̞ː'), 'a̞ː');
});

test('Narrow v36 primary reference-aware scoring is profile-specific and keeps strict Exact separate',()=>{
  const engine=createBrowserKozakKimEngine();
  const rows=[{id:'intervocalic-lenis',lang:'ko',split:'test',tokens:[{canonical:'아가',phoneme:'aka'}]}];
  const seoul=summarizeNarrowVariants(rows,engine,'Seoul Corpus SLR113');
  assert.equal(seoul.reference_aware_primary.profile_id,'seoul-phonemic-v1');
  assert.equal(seoul.reference_aware_primary.scored_tokens,1);
  assert.equal(seoul.reference_aware_primary.exact_matches,0,
    'contextual lenis voicing remains research-only');
  assert.equal(seoul.reference_aware_primary.additional_matches_vs_strict,0,
    'research-only Type 3 changes do not add Exact credit');
  const kspan=summarizeNarrowVariants(rows,engine,'K-SPAN Modern');
  assert.equal(kspan.reference_aware_primary.profile_id,'kspan-modern-worldbet-v1');
  assert.equal(kspan.reference_aware_primary.exact_matches,0,
    'K-SPAN contextual lenis voicing remains research-only');
  assert.equal(kspan.reference_aware_primary.additional_matches_vs_strict,0);
});

test('Narrow v36 reference-aware scoring accepts coda release detail without erasing aspiration',()=>{
  const engine=createBrowserKozakKimEngine();
  const coda=summarizeNarrowVariants([{id:'coda-stop',lang:'ko',split:'test',tokens:[{canonical:'각',phoneme:'kak'}]}],engine,'K-SPAN Conservative');
  assert.equal(coda.reference_aware_primary.profile_id,'kspan-conservative-worldbet-v1');
  assert.equal(coda.reference_aware_primary.exact_matches,1,
    'unreleased coda [k̚] is compatible with the broad [k] notation');
  const aspiration=summarizeNarrowVariants([{id:'aspiration-control',lang:'ko',split:'test',tokens:[{canonical:'카',phoneme:'ka'}]}],engine,'K-SPAN Conservative');
  assert.equal(aspiration.reference_aware_primary.exact_matches,0,
    'aspiration remains a contrast and is not normalized away');
});

test('Narrow Exact normalization preserves all phonetic and boundary distinctions',()=>{
  for(const mark of ['\u031d','\u0339','\u031e','\u0320']){
    assert.equal(normalizeIpaNarrow('a'+mark),'a'+mark);
  }
  assert.equal(normalizeIpaNarrow('t\u0361ɕ'),'t\u0361ɕ','affricate tie bars remain part of strict IPA serialization');
  assert.equal(normalizeIpaNarrow('t\u035cɕ'),'t\u035cɕ','below tie bars remain part of strict IPA serialization');
  assert.equal(normalizeIpaNarrow('kʌn.mul'),'kʌn.mul','syllable boundaries remain significant for strict Exact/CER');
  assert.equal(normalizeIpaNarrow('aː˥'),'aː˥','length and tone marks remain significant');
  assert.equal(normalizeIpaNarrow('g'),'g','IPA g and script g are not silently conflated');
  assert.notEqual(normalizeIpaNarrow('g'),normalizeIpaNarrow('ɡ'));
  assert.equal(normalizeIpaNarrow(' a '),' a ','strict normalization does not trim serialized input');
  assert.notEqual(normalizeIpaNarrow(' a '),normalizeIpaNarrow('a'));
  const rows=[{id:'narrow-diacritic-control',lang:'ko',split:'test',tokens:[{canonical:'가',phoneme:'a\u031d'}]}];
  const fixtureEngine={convert:()=>({ipa:'a',pronunciation_status:'resolved',ipa_profile:'fixture-narrow',ipa_profile_level:'narrow',ipa_profile_version:1,trace:[]})};
  const broadNormalized=evaluateRows(rows,fixtureEngine,'strict','broad-normalization fixture');
  const narrowExact=evaluateRows(rows,fixtureEngine,'strict','narrow-normalization fixture',null,{normalizer:normalizeIpaNarrow});
  assert.equal(broadNormalized.exact_matches,0,'shared diagnostic must not erase gold-side quality marks');
  assert.equal(broadNormalized.records[0].closest_normalized_gold,'a̝','gold retains its original U+031D raising mark');
  assert.equal(narrowExact.exact_matches,0,'Narrow Exact must not erase meaningful IPA diacritics');
  assert.equal(narrowExact.cer_scoring_contract,'set-valued-narrow-cer-v1');
  const boundaryRows=[{id:'narrow-boundary-control',lang:'ko',split:'test',tokens:[{canonical:'가',phoneme:'ab'}]}];
  const boundaryEngine={convert:()=>({ipa:'a.b',pronunciation_status:'resolved',ipa_profile:'fixture-narrow',ipa_profile_level:'narrow',ipa_profile_version:1,trace:[]})};
  const boundaryScore=evaluateRows(boundaryRows,boundaryEngine,'strict','boundary fixture',null,{normalizer:normalizeIpaNarrow});
  assert.equal(boundaryScore.exact_matches,0,'syllable boundary differences remain visible in strict Exact');
  assert.equal(boundaryScore.records[0].ipa_output_set[0],'a.b','raw Narrow output preserves the syllable boundary');
  assert.equal(boundaryScore.records[0].ipa_output_set_normalized[0],'a.b');

});


test('Narrow Exact scores palatalization composed with glide and post-coda fortition', () => {
  const report = scoreLayer([{
    id: 'narrow-palatalization-interaction',
    lang: 'ko',
    split: 'test',
    tokens: [
      { canonical: '쇼', phoneme: 'ɕʰjo' },
      { canonical: '쇼', phoneme: 'ɕʰo' },
      { canonical: '쑈', phoneme: 'ɕ͈jo' },
      { canonical: '쑈', phoneme: 'ɕ͈o' },
      { canonical: '랍시고', phoneme: 'ɾap̚ɕ͈iɡo' }
    ]
  }], createBrowserKozakKimEngine(), 'narrow', 'palatalization interaction fixture');
  assert.equal(report.scored_tokens, 5);
  assert.equal(report.exact_matches, report.records.filter(item => item.primary_exact).length);
  assert.ok(report.records.every(item => item.score_variant_source === 'primary'));
});

test('Narrow Exact scores compatible combinations of independently licensed variants',()=>{
  const token='첫사회생활';
  const expected='tɕʰʌt̚s͈aβwesʰɛŋhwaɭ';
  const report=scoreLayer([{id:'composed-narrow-variant',lang:'ko',split:'test',tokens:[{canonical:token,phoneme:expected}]}],createBrowserKozakKimEngine(),'narrow','composed Narrow fixture');
  assert.equal(report.exact_scoring_contract,'single-primary-output-v1');
  assert.equal(report.exact_matches,0,'a compatible candidate composition cannot rescue the primary output');
  assert.equal(report.records[0].score_variant_source,'primary');
  assert.ok(report.records[0].ipa_output_set_normalized.includes('t͡ɕʰʌ̹t̚.s͈a̠.βwe.sʰɛŋ.hwa̠ɭ'));
});



test('Narrow Exact scores a coherent all-occurrences evidence-group profile',()=>{
  const token='크크크크크크크크퐁퐁이햄';
  const expected='kxɯkxɯkxɯkxɯkxɯkxɯkxɯkxɯpʰoŋpʰoŋiɦɛm';
  const report=scoreLayer([{id:'coherent-rule-profile',lang:'ko',split:'test',tokens:[{canonical:token,phoneme:expected}]}],createBrowserKozakKimEngine(),'narrow','coherent profile fixture');
  assert.equal(report.exact_matches,0);
  assert.equal(report.records[0].score_variant_source,'primary');
  assert.ok(report.records[0].ipa_output_set_normalized.includes('kxɯ.kxɯ.kxɯ.kxɯ.kxɯ.kxɯ.kxɯ.kxɯ.pʰo̞ŋ.pʰo̞ŋ.i.ɦɛm'));
});

test('Strict and Soft benchmark reports expose Hangul-unit rule and output coverage',()=>{
  const rows=[{id:'mode-coverage-fixture',lang:'ko',split:'test',tokens:[{canonical:'칡칡이',phoneme:'test'}]}];
  const engine=createBrowserKozakKimEngine();
  const strict=evaluateRows(rows,engine,'strict','Strict coverage fixture','fixture');
  const soft=evaluateRows(rows,engine,'soft','Soft coverage fixture','fixture');
  assert.ok(strict.input_hangul_units>0);
  assert.ok(Math.abs(strict.rule_coverage_rate-strict.rule_covered_units/strict.input_hangul_units)<1e-6);
  assert.ok(Math.abs(soft.rule_coverage_rate-strict.rule_coverage_rate)<1e-9,'Soft must preserve the exact Strict rule-covered spans');
  assert.equal(soft.output_coverage_rate,1,'Soft must emit IPA for every eligible Hangul syllable');
  assert.equal(soft.output_covered_units,soft.input_hangul_units);
  assert.ok(soft.fallback_coverage_rate>0,'Soft must account for fallback-filled spans separately');
});

test('Narrow reference-aware summary passes Hangul context to the shared scorer',()=>{
  const rows=[{id:'coda-nasal-affricate',lang:'ko',split:'test',tokens:[{canonical:'군주',phoneme:'kundʑu'}]}];
  const result=summarizeNarrowVariants(rows,createBrowserKozakKimEngine(),'K-SPAN Modern');
  assert.equal(result.reference_aware_primary.exact_matches,0,
    'coda ㄴ/[ɲ] is a real segmental distinction, not an accepted scoring alternative');
  assert.equal(result.reference_aware_primary.accepted_alternative_families.coda_nasal_palatalization_before_affricate,undefined);
});
