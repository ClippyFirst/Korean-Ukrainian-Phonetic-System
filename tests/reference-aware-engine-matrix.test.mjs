import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCliArgs, scoreReferenceAwareEngineMatrix, PROFILES } from '../scripts/score_reference_aware_engine_matrix.mjs';
import { normalizeReferenceAwareIpa } from '../scripts/reference_aware_ipa_scoring.mjs';

function fixture(track) {
  const words = [
    { occurrence_id: '0', row_id: 'row-0', token: '가', gold: 'aka', status: 'scored', ipa: 'aɡa', exact: false },
    { occurrence_id: '1', row_id: 'row-1', token: '각', gold: 'ak̚', status: 'scored', ipa: 'ak', exact: false },
    { occurrence_id: '2', row_id: 'row-2', token: '사', gold: 'sʰa', status: 'scored', ipa: 'sa', exact: false },
    { occurrence_id: '3', row_id: 'row-3', token: '아치', gold: 'a.t͡ɕʰi', status: 'scored', ipa: 'atɕʰi', exact: false },
    { occurrence_id: '4', row_id: 'row-4', token: '가', gold: 'aka', status: 'abstained' }
  ];
  return {
    eligible_token_occurrences: words.length,
    engine_order: ['engine_a', 'engine_b'],
    per_engine_occurrences: {
      engine_a: words,
      engine_b: words.map((row, index) => ({ ...row, ipa: index === 0 ? 'aka' : row.ipa, exact: index === 0 }))
    }
  };
}

test('contextual lenis voicing remains research-only in all default reference profiles', () => {
  assert.equal(normalizeReferenceAwareIpa('aba', 'seoul-phonemic-v1').normalized, 'aba');
  assert.equal(normalizeReferenceAwareIpa('ada', 'seoul-phonemic-v1').normalized, 'ada');
  assert.equal(normalizeReferenceAwareIpa('aɡa', 'seoul-phonemic-v1').normalized, 'aɡa');
  assert.equal(normalizeReferenceAwareIpa('aba', 'kspan-modern-worldbet-v1').normalized, 'aba');
  assert.equal(normalizeReferenceAwareIpa('aɡa', 'kspan-modern-worldbet-v1', '아가').normalized, 'aɡa');
  assert.equal(normalizeReferenceAwareIpa('aɡa', 'kspan-modern-worldbet-v1', '가').normalized, 'aɡa');
});
 
test('six-corpus profiles are explicit and generic corpora do not inherit Seoul/K-SPAN mergers', async () => {
  assert.deepEqual(PROFILES, {
    UGTPHON: 'ugtphon-single-reference-v1',
    SIGMORPHON: 'sigmorphon-wikipron-optional-length-v2',
    'Seoul Corpus SLR113': 'seoul-phonemic-v1',
    'K-SPAN Modern': 'kspan-modern-worldbet-v1',
    'K-SPAN Conservative': 'kspan-conservative-worldbet-v1',
    'IPA-Dict Korean': 'ipa-dict-source-pronunciation-alternatives-v2'
  });
  assert.equal(normalizeReferenceAwareIpa('aɡa', PROFILES.UGTPHON, '아가').normalized, 'aɡa');
  assert.equal(normalizeReferenceAwareIpa('ɛ', PROFILES.SIGMORPHON, '애').normalized, 'ɛ',
    'generic profiles must not import Seoul or K-SPAN vowel crosswalks');

  const { aggregateReferenceAware } = await import('../scripts/reference_aware_ipa_scoring.mjs');
  const scored = aggregateReferenceAware([
    { engine: 'clippyfirst_narrow_v36', predicted: 'a̠', gold: 'a', token: '가' },
    { engine: 'g2pk_0_9_4', predicted: 'a̠', gold: 'a', token: '가' },
    { engine: 'g2pk_0_9_4', predicted: 'i', gold: 'e, i', token: '이' },
    { engine: 'g2pk_0_9_4', predicted: 'e', gold: 'ɛ', token: '애' }
  ], PROFILES.UGTPHON, (a, b) => a === b ? 0 : 1);
  assert.equal(scored.exact_matches, 3,
    'prediction-only quality marks for Narrow and external engines plus a source-listed gold alternative are accepted');
  assert.equal(scored.strict_exact_matches, 0, 'neither the Narrow-only phonetic detail nor the secondary source pronunciation is the primary gold form');
  assert.equal(scored.additional_matches_vs_strict, 3);
});

test('CLI defaults output to the report path when --output is omitted', () => {
  assert.deepEqual(parseCliArgs([
    '--report', 'seoul-report.json',
    '--track', 'Seoul Corpus SLR113',
    '--corpus', 'seoul-ipa.json'
  ]), {
    input: 'seoul-report.json',
    track: 'Seoul Corpus SLR113',
    corpusPath: 'seoul-ipa.json',
    output: 'seoul-report.json'
  });
  assert.deepEqual(parseCliArgs([
    '--report', 'input.json',
    '--track', 'K-SPAN Modern',
    '--corpus', 'modern.json',
    '--output', 'output.json'
  ]), {
    input: 'input.json',
    track: 'K-SPAN Modern',
    corpusPath: 'modern.json',
    output: 'output.json'
  });
});

test('selected quality marks are prediction-side for all engines; other Type 1 allowances stay Narrow-only', () => {
  const narrowRecords = [
    { occurrence_id: '0', row_id: 'row-0', token: '가', predicted: 'aɡa', gold: 'aka', exact: false },
    { occurrence_id: '1', row_id: 'row-1', token: '각', predicted: 'ak', gold: 'ak̚', exact: false },
    { occurrence_id: '2', row_id: 'row-2', token: '사', predicted: 'sa', gold: 'sʰa', exact: false },
    { occurrence_id: '3', row_id: 'row-3', token: '아치', predicted: 'atɕʰi', gold: 'a.t͡ɕʰi', exact: false },
    { occurrence_id: '4', row_id: 'row-4', token: '가', predicted: null, gold: 'aka', exact: false }
  ];
  const result = scoreReferenceAwareEngineMatrix(fixture(), 'Seoul Corpus SLR113', narrowRecords);
  assert.equal(result.profile_id, 'seoul-phonemic-v1');
  assert.equal(result.comparison_role, 'primary_accepted_alternative_score');
  assert.deepEqual(result.default_equivalence_policy, {
    source_reference_profiles: {
      'ugtphon-single-reference-v1': 'one source IPA annotation per eligible occurrence in the pinned split; no source-listed alternatives or conflicting repeated-word labels were found in the eligible cohort',
      'sigmorphon-wikipron-optional-length-v2': 'the original IPA is preserved and a second accepted form is added only for 52 exact source-audited optional first-syllable length forms (39 ɘ(ː) plus 13 [V(ː)] headwords)',
      'ipa-dict-source-pronunciation-alternatives-v2': 'all comma-separated pronunciations from the pinned IPA-Dict source are retained as accepted references; no multi-pronunciation entries are excluded'
    },
    generic_profile_policy: 'No cross-corpus Seoul/K-SPAN phonological rules are imported. The four selected vowel-quality marks are removed from every engine prediction only; gold is immutable. Other Type 1 allowances remain Narrow-only. Source-listed gold alternatives and Type 2 notation crosswalks remain profile-scoped.',
    prediction_normalization_contract: 'prediction-only-vowel-quality-diacritics-v1',
    prediction_only_normalization: {
      vowel_quality_marks: ['U+031D', 'U+0339', 'U+031E', 'U+0320'],
      applied_to: 'all 11 primary engine predictions',
      gold: 'no normalization; all marks preserved'
    },
    accepted_types: [1, 2],
    research_only_types: [3, 4],
    native_broad_profile_id: 'clippyfirst-korean-broad-v2',
    narrow_profile_id: 'clippyfirst-korean-narrow-contextual-allophones-v36',
    narrow_type1_engine_id: 'clippyfirst_narrow_v36',
    coda_nasal_palatalization: 'segmental-distinction-no-scoring-equivalence',
    research_diagnostics_opt_in: 'includeResearchOnly',
    research_diagnostics_enabled_in_ranking: false
  });
  assert.deepEqual(result.engine_order, ['engine_a', 'engine_b', 'clippyfirst_narrow_v36']);
  assert.equal(result.engines.engine_a.exact_matches, 0);
  assert.equal(result.engines.engine_a.coverage_adjusted_exact_match_rate, 0);
  assert.equal(result.engines.engine_b.exact_matches, 1);
  assert.equal(result.engines.clippyfirst_narrow_v36.exact_matches, 0,
    'gold-side Type 1 detail and tie-bar serialization remain significant; unmarked predictions cannot erase gold marks');
  assert.equal(result.engines.clippyfirst_narrow_v36.exact_matches_from_accepted_alternatives, 0,
    'the two gold-side Type 1 marks are not removed from benchmark references');
  assert.equal(result.engine_order.at(-1), 'clippyfirst_narrow_v36');
  assert.equal(result.engines.engine_a.scored_tokens, 4);
  assert.equal(result.engines.engine_a.coverage, 4 / 5);
  assert.equal(result.engines.engine_a.accepted_alternative_families.lax_sibilant_aspiration_notation, undefined);
});

test('matrix strips syllable dots only for Native and Narrow, not packaged engines',()=>{
  const report={
    eligible_token_occurrences:1,
    engine_order:['clippyfirst_native','g2pk_0_9_4'],
    per_engine_occurrences:{
      clippyfirst_native:[{occurrence_id:'0',row_id:'r0',token:'가',gold:'aka',status:'scored',ipa:'a.ka',exact:false}],
      g2pk_0_9_4:[{occurrence_id:'0',row_id:'r0',token:'가',gold:'aka',status:'scored',ipa:'a.ka',exact:false}]
    }
  };
  const narrow=[{occurrence_id:'0',row_id:'r0',token:'가',gold:'aka',predicted:'a.ka',output_set:['a.ka'],exact:false}];
  const result=scoreReferenceAwareEngineMatrix(report,'K-SPAN Modern',narrow);
  assert.equal(result.engines.clippyfirst_native.exact_matches,1);
  assert.equal(result.engines.g2pk_0_9_4.exact_matches,0);
  assert.equal(result.engines.clippyfirst_narrow_v36.exact_matches,1);
  assert.equal(result.engines.clippyfirst_native.strict_exact_matches,1);
  assert.equal(result.engines.g2pk_0_9_4.strict_exact_matches,0);
});

test('matrix preserves gold dots and exact external dot positions',()=>{
  const report={
    eligible_token_occurrences:1,
    engine_order:['clippyfirst_native','g2pk_0_9_4'],
    per_engine_occurrences:{
      clippyfirst_native:[{occurrence_id:'0',row_id:'r0',token:'아가',gold:'a.ka',status:'scored',ipa:'aka',exact:false}],
      g2pk_0_9_4:[{occurrence_id:'0',row_id:'r0',token:'아가',gold:'a.ka',status:'scored',ipa:'a.ka',exact:false}]
    }
  };
  const narrow=[{occurrence_id:'0',row_id:'r0',token:'아가',gold:'a.ka',predicted:'aka',output_set:['aka'],exact:false}];
  const result=scoreReferenceAwareEngineMatrix(report,'K-SPAN Modern',narrow);
  assert.equal(result.engines.clippyfirst_native.exact_matches,0,'Native prediction loses its own dots but gold keeps them');
  assert.equal(result.engines.g2pk_0_9_4.exact_matches,1,'external prediction matches the gold dot position');
  assert.equal(result.engines.clippyfirst_narrow_v36.exact_matches,0,'Narrow prediction loses its own dots but gold keeps them');
});

test('K-SPAN retains phonemic voicing outside the intervocalic allophone and accepts coda release detail', () => {
  const modern = scoreReferenceAwareEngineMatrix(fixture(), 'K-SPAN Modern');
  const conservative = scoreReferenceAwareEngineMatrix(fixture(), 'K-SPAN Conservative');
  assert.equal(modern.engines.engine_a.exact_matches, 0);
  assert.equal(conservative.engines.engine_a.exact_matches, 0);
  assert.equal(modern.engines.engine_a.coverage_adjusted_exact_match_rate, 0);
});

test('Narrow primary score stays separate from the optimistic set-valued oracle', () => {
  const report = fixture();
  // This fixture uses an unmarked gold coda so the Narrow prediction-side
  // unreleased-mark allowance can be tested without changing reference identity.
  report.per_engine_occurrences.engine_a[1].gold = 'ak';
  report.per_engine_occurrences.engine_b[1].gold = 'ak';
  const narrowRecords = [
    { occurrence_id: '0', row_id: 'row-0', token: '가', predicted: 'aɡa', output_set: ['aɡa', 'aka'], gold: 'aka', exact: false },
    { occurrence_id: '1', row_id: 'row-1', token: '각', predicted: 'ak̚', output_set: ['ak̚'], gold: 'ak', exact: false },
    { occurrence_id: '2', row_id: 'row-2', token: '사', predicted: 'sa', output_set: ['sa'], gold: 'sʰa', exact: false },
    { occurrence_id: '3', row_id: 'row-3', token: '아치', predicted: 'atɕʰi', output_set: ['atɕʰi'], gold: 'a.t͡ɕʰi', exact: false },
    { occurrence_id: '4', row_id: 'row-4', token: '가', predicted: null, output_set: [], gold: 'aka', exact: false }
  ];
  const result = scoreReferenceAwareEngineMatrix(report, 'K-SPAN Modern', narrowRecords);
  assert.equal(result.engines.clippyfirst_narrow_v36.exact_matches, 1,
    'only the prediction-side coda-release mark is simplified; gold-side aspiration and tie-bar distinctions remain significant');
  assert.equal(result.engines.clippyfirst_narrow_v36.set_valued_oracle.exact_matches, 2,
    'the separately reported oracle may use a declared alternative output');
  assert.equal(result.engines.clippyfirst_narrow_v36.set_valued_oracle.scoring_contract, 'eojeol-local-set-valued-oracle-v1');
});

test('the scorer rejects missing, reordered or cross-engine-mismatched occurrences', () => {
  const report = fixture();
  report.per_engine_occurrences.engine_a[1].occurrence_id = '9';
  assert.throws(() => scoreReferenceAwareEngineMatrix(report, 'K-SPAN Modern'), /identity mismatch/);

  const baselineMismatch = fixture();
  baselineMismatch.per_engine_occurrences.engine_b[2].token = '나';
  assert.throws(() => scoreReferenceAwareEngineMatrix(baselineMismatch, 'K-SPAN Modern'), /token identity mismatch/);

  const narrowMismatch = fixture();
  const narrowRecords = Array.from({ length: 5 }, (_, index) => ({
    occurrence_id: String(index),
    row_id: `row-${index}`,
    token: ['가', '각', '사', '아치', '가'][index],
    predicted: 'aka',
    gold: narrowMismatch.per_engine_occurrences.engine_a[index].gold,
    exact: false
  }));
  narrowRecords[3].row_id = 'wrong-row';
  assert.throws(() => scoreReferenceAwareEngineMatrix(narrowMismatch, 'K-SPAN Modern', narrowRecords), /Narrow v36 occurrence 3 row_id identity mismatch/);
  assert.throws(() => scoreReferenceAwareEngineMatrix(fixture(), 'unknown'), /unsupported/);
});


test('selected quality-mark family attribution is prediction-only for Narrow and other engines', async () => {
  const { aggregateReferenceAware } = await import('../scripts/reference_aware_ipa_scoring.mjs');
  const records = [
    { engine: 'clippyfirst_narrow_v36', predicted: 'a̠', gold: 'a', exact: true }, // stale upstream flag must not override scorer strict identity
    { engine: 'clippyfirst_narrow_v36', predicted: 'ak̚', gold: 'ak', exact: false },
    { engine: 'clippyfirst_narrow_v36', predicted: 'ala', gold: 'aɾa', exact: false }
  ];
  const scored = aggregateReferenceAware(records, 'kspan-modern-worldbet-v1', (a, b) => a === b ? 0 : 1);
  assert.equal(scored.exact_matches, 2, 'prediction-side Narrow Type 1 detail is accepted; contextual liquid allophony remains research-only');
  assert.equal(scored.additional_matches_vs_strict, 2);
  assert.equal(scored.exact_matches_from_accepted_alternatives, 2);
  assert.deepEqual(scored.accepted_alternative_families, {
    prediction_vowel_quality_diacritic: 1,
    unreleased_coda_stop: 1
  }, 'family attribution is derived from prediction-side normalization only');
});


test('engine matrix passes the aligned Hangul token into context-conditioned alternatives',()=>{
  const rows = [
    { occurrence_id:'0', row_id:'affricate-coda-n', token:'군주', gold:'kundʑu', status:'scored', ipa:'kuɲdʑu', exact:false }
  ];
  const report = {
    eligible_token_occurrences:1,
    engine_order:['engine_a','engine_b'],
    per_engine_occurrences:{
      engine_a:rows,
      engine_b:rows.map(row=>({...row,ipa:'kundʑu',exact:true}))
    }
  };
  const result=scoreReferenceAwareEngineMatrix(report,'K-SPAN Modern');
  assert.equal(result.engines.engine_a.exact_matches,0);
  assert.equal(result.engines.engine_a.accepted_alternative_families.coda_nasal_palatalization_before_affricate,undefined);
  assert.equal(result.engines.engine_b.exact_matches,1);
});


test('the 11-engine matrix normalizes selected vowel-quality marks on predictions only',()=>{
  const engineIds=[
    'clippyfirst_native','g2pk_0_9_4','g2p_ko_1_0_0','kog2p_2019','hama_1_7_0',
    'kokorog2p_0_9_15','kog2p_advanced_2022','hangul_to_ipa','espeak_ng_ko','phonemize_2_0_1'
  ];
  const rows=engineIds.map(()=>[
    {occurrence_id:'0',row_id:'r0',token:'가',gold:'a',status:'scored',ipa:'a̠',exact:false}
  ]);
  const report={
    eligible_token_occurrences:1,
    engine_order:engineIds,
    per_engine_occurrences:Object.fromEntries(engineIds.map((id,index)=>[id,rows[index]]))
  };
  const narrow=[{occurrence_id:'0',row_id:'r0',token:'가',gold:'a',predicted:'a̠',output_set:['a̠'],exact:false}];
  const result=scoreReferenceAwareEngineMatrix(report,'UGTPHON',narrow);
  for(const engine of [...engineIds,'clippyfirst_narrow_v36']){
    assert.equal(result.engines[engine].exact_matches,1,engine+' prediction-only quality mark should be ignored');
    assert.equal(result.engines[engine].coverage_adjusted_exact_match_rate,1);
  }
  assert.equal(result.prediction_normalization_contract,'prediction-only-vowel-quality-diacritics-v1');
});

test('the 11-engine matrix never removes a quality mark found only in gold',()=>{
  const engineIds=['clippyfirst_native','g2pk_0_9_4'];
  const report={
    eligible_token_occurrences:1,
    engine_order:engineIds,
    per_engine_occurrences:Object.fromEntries(engineIds.map(id=>[id,[
      {occurrence_id:'0',row_id:'r0',token:'가',gold:'a̠',status:'scored',ipa:'a',exact:false}
    ]]))
  };
  const result=scoreReferenceAwareEngineMatrix(report,'UGTPHON');
  for(const engine of engineIds){
    assert.equal(result.engines[engine].exact_matches,0,engine+' cannot normalize the immutable gold');
  }
});
