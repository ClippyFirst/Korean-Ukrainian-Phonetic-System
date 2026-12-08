import test from 'node:test';
import assert from 'node:assert/strict';
import { createBrowserKozakKimEngine } from '../scripts/benchmark_kozak_kim_browser.mjs';
import { summarizeNarrowVariants, summarizeNarrowErrorPatterns, summarizeNarrowSerializationAudit, summarizeNarrowDotNormalized, summarizeNarrowSharedNormalized, summarizeNarrowTokenErrorAudit, narrowTokenErrorAuditMarkdown, summarizeNativeNarrowSoftCoverage } from '../scripts/benchmark_extended_ipa_ab.mjs';


test('dot-normalized Narrow diagnostic removes dots only from prediction and preserves gold phonetic detail', () => {
  const report = summarizeNarrowDotNormalized([
    { token: '가나', predicted: 'a.b', gold: 'ab', pronunciation_status: 'resolved' },
    { token: '자', predicted: 'tɕi', gold: 't͡ɕi', pronunciation_status: 'resolved' },
    { token: '아', predicted: 'aː', gold: 'a', pronunciation_status: 'resolved' },
    { token: '가나-dot-gold', predicted: 'ab', gold: 'a.b', pronunciation_status: 'resolved' },
    { token: '미상', predicted: '', gold: null, pronunciation_status: 'unresolved' }
  ]);
  assert.equal(report.scoring_contract, 'single-primary-output-dot-normalized-diagnostic-v1');
  assert.equal(report.normalization_contract, 'engine-owned-prediction-only-syllable-dot-v2');
  assert.equal(report.scored_tokens, 4);
  assert.equal(report.exact_matches, 1);
  assert.equal(report.exact_match_rate, 1 / 4);
  assert.equal(report.total_edit_distance, 3);
  assert.equal(report.reference_characters, 10);
  assert.equal(report.character_error_rate, 3 / 10);
  assert.match(report.interpretation, /does not remove tie bars, aspiration, diacritics, length or tone/);
});

test('shared Narrow normalization preserves gold dots while normalizing only prediction', () => {
  const report = summarizeNarrowSharedNormalized([
    { predicted: 'a.b', gold: 'ab' },
    { predicted: 'ab', gold: 'a.b' },
    { predicted: 'a̠', gold: 'a' }
  ]);
  assert.equal(report.scored_tokens, 3);
  assert.equal(report.exact_matches, 2);
  assert.equal(report.total_edit_distance, 1);
  assert.equal(report.reference_characters, 6);
  assert.equal(report.character_error_rate, 1 / 6);
  assert.match(report.dot_policy, /only from the in-house Narrow prediction/);
});

test('Narrow v36 primary reference-aware score uses the declared corpus profile',()=>{
  const engine=createBrowserKozakKimEngine();
  const rows=[{id:'intervocalic-lenis',tokens:[{canonical:'아가',phoneme:'aka'}]}];
  const seoul=summarizeNarrowVariants(rows,engine,'Seoul Corpus SLR113');
  assert.equal(seoul.reference_aware_primary.profile_id,'seoul-phonemic-v1');
  assert.equal(seoul.reference_aware_primary.scored_tokens,1);
  assert.equal(seoul.reference_aware_primary.exact_matches,0);
  assert.equal(seoul.reference_aware_primary.additional_matches_vs_strict,0);
  const kspan=summarizeNarrowVariants(rows,engine,'K-SPAN Modern');
  assert.equal(kspan.reference_aware_primary.profile_id,'kspan-modern-worldbet-v1');
  assert.equal(kspan.reference_aware_primary.exact_matches,0);
  assert.equal(kspan.reference_aware_primary.additional_matches_vs_strict,0);
});

test('Narrow v36 reference-aware score accepts coda release detail but preserves aspiration',()=>{
  const engine=createBrowserKozakKimEngine();
  const coda=summarizeNarrowVariants([{id:'coda-stop',tokens:[{canonical:'각',phoneme:'kak'}]}],engine,'K-SPAN Conservative');
  assert.equal(coda.reference_aware_primary.profile_id,'kspan-conservative-worldbet-v1');
  assert.equal(coda.reference_aware_primary.exact_matches,1);
  const aspiration=summarizeNarrowVariants([{id:'aspiration-control',tokens:[{canonical:'카',phoneme:'ka'}]}],engine,'K-SPAN Conservative');
  assert.equal(aspiration.reference_aware_primary.exact_matches,0);
});

test('nucleus-scoped reference alternatives count in the reference-convention oracle bucket only', () => {
  const rows = [{ id: 'vowel-reference-conventions', tokens: [
    { canonical: '대', phoneme: 'tɛ' },
    { canonical: '외', phoneme: 'e̞' },
    { canonical: '대애', phoneme: 'tɛ.ɛ' }
  ] }];
  const report = summarizeNarrowVariants(rows, createBrowserKozakKimEngine());
  assert.equal(report.eligible_tokens, 3);
  assert.equal(report.narrow_exact_matches, 3);
  assert.equal(report.match_provenance_breakdown.primary_exact_matches, 0);
  assert.equal(report.match_provenance_breakdown.reference_convention_only_matches, 3);
  assert.equal(report.match_provenance_breakdown.source_backed_phonetic_variant_matches, 0);
  assert.equal(report.reference_convention_tolerant.scored_tokens, 3);
  assert.equal(report.reference_convention_tolerant.exact_matches, 3);
  assert.equal(report.reference_convention_tolerant.exact_match_rate, 1);
  assert.equal(report.reference_convention_tolerant.character_error_rate, 0);
  assert.equal(report.reference_convention_tolerant.reference_convention_only_matches, 3);
  assert.match(report.interpretation, /Neither replaces strict single-primary Exact\/CER/);
});

test('candidate diagnostics retain strict-form provenance and cardinality without rescuing primary Exact', () => {
  const rows = [{
    id: 'narrow-variant-contexts',
    tokens: [
      { canonical: '빨리', phoneme: 'p͈al.li' },
      { canonical: '물론', phoneme: 'mul.lon' },
      { canonical: '팔', phoneme: 'pʰaɭ' },
      { canonical: '말하', phoneme: 'mal.ha' },
      { canonical: '군주', phoneme: 'kuɲd͡ʑu' },
      { canonical: '낫', phoneme: 'nat' }
    ]
  }];
  const report = summarizeNarrowVariants(rows, createBrowserKozakKimEngine());
  assert.equal(report.eligible_tokens, 6);
  assert.equal(report.output_set_cardinality.tokens, 6);
  assert.ok(report.output_set_cardinality.max < 500);
  assert.equal(report.output_set_cardinality.tokens_over_500, 0);
  assert.equal(
    Object.values(report.match_provenance_breakdown).reduce((sum, count) => sum + count, 0),
    report.narrow_exact_matches
  );
  assert.equal(typeof report.candidate_oracle_character_error_rate, 'number');
  assert.ok(report.candidate_oracle_character_error_rate >= 0);
  assert.equal(typeof report.candidate_set_precision, 'number');
  assert.ok(report.candidate_set_precision >= 0 && report.candidate_set_precision <= 1);
  assert.ok(report.candidate_set_form_count > 0);
  assert.ok(report.narrow_exact_matches <= report.eligible_tokens);
  assert.ok(report.candidate_oracle_character_error_rate > 0);
  assert.ok(report.candidate_set_form_count > 0);
  assert.equal(Object.hasOwn(report, 'narrow_variant_set_exact_rescues'), false);
  assert.ok(Object.keys(report.by_environment).some(environment => environment.includes('geminate') && environment.includes('/i,j/')));
  assert.ok(report.by_environment['coda ㄹ before same-word consonant'] >= 1);
  assert.ok(report.by_environment['word-final coda ㄹ'] >= 1);
  assert.ok(report.by_environment['word-final coda ㅅ; optional released [t] candidate'] >= 1);
  assert.ok(report.by_environment['coda ㄹ before same-word onset ㅎ'] >= 1);
  assert.match(report.interpretation, /candidate-oracle/);
  assert.match(report.narrow_exact_interpretation, /must never be presented as primary-output Exact/);
  assert.equal(report.source_conditioning_groups_overlap, true);
  const monosyllabicFinal = report.variants_by_source_conditioning.find(item =>
    item.source_conditioning.word_position === 'monosyllabic_word_final');
  assert.ok(monosyllabicFinal?.variant_count >= 1);
  assert.deepEqual(monosyllabicFinal.source_conditioning, {
    preceding_vowel_class: 'back',
    following_consonant_place: 'none',
    word_position: 'monosyllabic_word_final',
    prosodic_environment: 'monosyllabic_word_final',
    segmental_context: 'word_final',
    study_effects: {
      preceding_vowel: 'lower_cog_back_vs_front',
      following_place: 'not_modeled_word_final',
      prosody: 'monosyllabic_word_final_reference',
      pause: 'not_observable_from_orthography'
    },
    interpretation: 'gradient_group_effects_not_token_prediction'
  });
  const geminateContext = report.variants_by_source_conditioning.find(item =>
    item.source_conditioning.prosodic_environment === 'geminate');
  assert.equal(geminateContext.source_conditioning.geminate_evidence.crosby_2021_auditory_place, '6_of_275_retroflex');
  const wordFinalExample = report.examples.find(item => item.environment === 'word-final coda ㄹ');
  assert.equal(wordFinalExample.source_conditioning.word_position, 'monosyllabic_word_final');
  assert.ok(report.examples.every(item => item.selected === false));
});

test('strict IPA serialization audit exposes boundary, tie-bar, length and tone differences', () => {
  const report = summarizeNarrowSerializationAudit([
    { token: '가나', gold: 'a.b', predicted: 'ab' },
    { token: '자', gold: 't͡ɕa', predicted: 'tɕa' },
    { token: '아', gold: 'aː˥', predicted: 'aː˥' }
  ]);
  assert.equal(report.normalization_contract, 'narrow-strict-nfc-preserving-v1');
  assert.equal(report.scored_tokens, 3);
  assert.equal(report.gold_tokens_with_syllable_boundaries, 1);
  assert.equal(report.primary_tokens_with_syllable_boundaries, 0);
  assert.equal(report.gold_tokens_with_affricate_tie_bars, 1);
  assert.equal(report.primary_tokens_with_affricate_tie_bars, 0);
  assert.equal(report.only_syllable_dot_difference, 1);
  assert.equal(report.gold_tokens_with_length, 1);
  assert.equal(report.primary_tokens_with_length, 1);
  assert.equal(report.gold_tokens_with_tone, 1);
  assert.equal(report.primary_tokens_with_tone, 1);
});

test('Narrow error attribution exposes recurrent symbol substitutions and length edits', () => {
  const report = summarizeNarrowErrorPatterns([
    { token: '팔', predicted: 'pal', gold: 'paɭ', normalized_predicted: 'pal', closest_normalized_gold: 'paɭ' },
    { token: '아하', predicted: 'aɸa', gold: 'aɦa', normalized_predicted: 'aɸa', closest_normalized_gold: 'aɦa' },
    { token: '말', predicted: 'mal', gold: 'malː', normalized_predicted: 'mal', closest_normalized_gold: 'malː' }
  ]);
  assert.equal(report.scored_tokens, 3);
  assert.equal(report.tokens_with_errors, 3);
  assert.equal(report.substitution_count, 2);
  assert.equal(report.insertion_count, 1);
  assert.equal(report.top_substitutions[0].edit, 'l → ɭ');
  assert.equal(report.top_substitutions[1].edit, 'ɸ → ɦ');
  assert.equal(report.top_insertions[0].edit, '∅ → ː');
  assert.match(report.interpretation, /not phonological-feature judgments/);
});

test('Narrow error diagnostics expose interacting edits and separate occurrence from type counts', () => {
  const report = summarizeNarrowErrorPatterns([
    { token: '귀엽냐', normalized_predicted: 'kyj', closest_normalized_gold: 'kɥij' },
    { token: '귀엽냐', normalized_predicted: 'kyj', closest_normalized_gold: 'kɥij' },
    { token: '올린', normalized_predicted: 'ollin', closest_normalized_gold: 'oɭʎin' },
    { token: '창렬하다', normalized_predicted: 'tɕʰaŋɲjʌlhada', closest_normalized_gold: 'tɕʰaŋɲjʌɾɦada' }
  ]);
  assert.equal(report.scored_tokens, 4);
  assert.equal(report.unique_scored_token_types, 3);
  assert.equal(report.tokens_with_errors, 4);
  assert.equal(report.unique_tokens_with_errors, 3);
  const glidePair = report.top_cooccurring_error_pairs.find(item =>
    item.edits.join('|') === ['y → i', '∅ → ɥ'].sort((a, b) => a.localeCompare(b)).join('|'));
  assert.deepEqual(
    { occurrences: glidePair.occurrence_count, types: glidePair.unique_token_types },
    { occurrences: 2, types: 1 }
  );
  assert.ok(report.top_cooccurring_error_pairs.some(item =>
    item.edits.join('|') === ['l → ɭ', 'l → ʎ'].sort().join('|')));
  assert.ok(report.top_cooccurring_error_pairs.some(item =>
    item.edits.join('|') === ['h → ɦ', 'l → ɾ'].sort().join('|')));
  assert.ok(report.top_error_signatures.some(item =>
    item.signature === ['h → ɦ', 'l → ɾ'].sort().join(' + ')));
});


function tokenAuditDataset(records) {
  const scored = records.filter(row => row.pronunciation_status === 'resolved' && row.score_variant_source === 'primary');
  return {
    records: { extended_narrow: records },
    extended_ipa: {
      narrow: { scored_tokens: scored.length, exact_matches: scored.filter(row => row.primary_exact).length, character_error_rate: 0.4 },
      narrow_dot_normalized: { exact_matches: 2, character_error_rate: 0.2 }
    }
  };
}

test('primary token audit separates occurrences, source token types and separator-only errors', () => {
  const report = summarizeNarrowTokenErrorAudit({ fixture: tokenAuditDataset([
    { pronunciation_status:'resolved', score_variant_source:'primary', token:'값', surface_hangul:'갑', predicted:'kʰa.k̚', gold:'kʰak̚', primary_exact:false },
    { pronunciation_status:'resolved', score_variant_source:'primary', token:'값', surface_hangul:'갑', predicted:'kʰa.k̚', gold:'kʰak̚', primary_exact:false },
    { pronunciation_status:'resolved', score_variant_source:'primary', token:'가', surface_hangul:'가', predicted:'ka', gold:'ka', primary_exact:true },
    { pronunciation_status:'resolved', score_variant_source:'primary', token:'반반', surface_hangul:'반반', predicted:'pa̠n.ba̠n', gold:'pa̠n ba̠n', primary_exact:false },
    { pronunciation_status:'unresolved', score_variant_source:'primary', token:'나', surface_hangul:'나', predicted:'', gold:'na', primary_exact:false },
    { pronunciation_status:'resolved', score_variant_source:'variant', token:'다', surface_hangul:'다', predicted:'da', gold:'ta', primary_exact:false }
  ]) });
  const data = report.datasets.fixture;
  assert.equal(data.scored_primary_rows, 4);
  assert.equal(data.strict_incorrect_occurrences, 3);
  assert.equal(data.unique_incorrect_token_types, 2);
  assert.equal(data.dot_only_mismatch_occurrences, 2);
  assert.equal(data.dot_vs_space_boundary_only_occurrences, 1);
  assert.equal(data.other_serialization_only_occurrences, 0);
  assert.equal(data.segmentally_incorrect_occurrences, 0);
  assert.equal(data.source_surface_hangul_changed_occurrences, 2);
  assert.equal(data.all_incorrect_primary_rows[0].token, '값');
  assert.equal(data.all_incorrect_primary_rows[0].surface_hangul, '갑');
  assert.match(narrowTokenErrorAuditMarkdown(report), /Context-stratified leading families/);
});

test('token audit maps coda ㄴ before an affricate to its actual Hangul context', () => {
  const report = summarizeNarrowTokenErrorAudit({ fixture: tokenAuditDataset([
    { pronunciation_status:'resolved', score_variant_source:'primary', token:'건지다', surface_hangul:'건지다', predicted:'kʌ̹ɲ.d͡ʑi.da̠', gold:'kʌ̹nd͡ʑida̠', primary_exact:false }
  ]) });
  const edit = report.datasets.fixture.all_incorrect_primary_rows[0].edits.find(item => item.predicted === 'ɲ');
  assert.equal(edit.surface_context_label, 'surface-coda-n-before-ㅈ');
  assert.equal(edit.surface_syllable_context.coda, 'ㄴ');
  assert.equal(edit.following_surface_syllable.onset, 'ㅈ');
});

test('token audit maps postsonorant h and coda lateral contexts without inferring morphology', () => {
  const report = summarizeNarrowTokenErrorAudit({ fixture: tokenAuditDataset([
    { pronunciation_status:'resolved', score_variant_source:'primary', token:'자랑하고', surface_hangul:'자랑하고', predicted:'t͡ɕa̠.ɾa̠ŋ.ha̠.ɡo̞', gold:'t͡ɕa̠ɾa̠ŋɦa̠ɡo̞', primary_exact:false },
    { pronunciation_status:'resolved', score_variant_source:'primary', token:'발짝', surface_hangul:'발짝', predicted:'pa̠l.t͡ɕ͈a̠k̚', gold:'pa̠ʎt͡ɕ͈a̠k̚', primary_exact:false }
  ]) });
  const rows = report.datasets.fixture.all_incorrect_primary_rows;
  const hEdit = rows[0].edits.find(item => item.predicted === 'h');
  const lEdit = rows[1].edits.find(item => item.predicted === 'l');
  assert.equal(hEdit.surface_context_label, 'surface-h-onset-after-coda-ㅇ');
  assert.equal(lEdit.surface_context_label, 'surface-coda-rieul-before-ㅉ');
  assert.equal(rows[0].morphological_segmentation, null);
});

test('token audit fails closed on row-count, Exact-count or primary flag drift', () => {
  const dataset = tokenAuditDataset([
    { pronunciation_status:'resolved', score_variant_source:'primary', token:'가', surface_hangul:'가', predicted:'ka', gold:'ka', primary_exact:true }
  ]);
  dataset.extended_ipa.narrow.exact_matches = 0;
  assert.throws(() => summarizeNarrowTokenErrorAudit({ fixture: dataset }), /Exact differs/);
  dataset.extended_ipa.narrow.exact_matches = 1;
  dataset.records.extended_narrow[0].primary_exact = false;
  assert.throws(() => summarizeNarrowTokenErrorAudit({ fixture: dataset }), /primary_exact differs/);
});


test('token audit keeps tie-bar-only serialization distinct from segment edits', () => {
  const report = summarizeNarrowTokenErrorAudit({ fixture: tokenAuditDataset([
    { pronunciation_status:'resolved', score_variant_source:'primary', token:'차', surface_hangul:'차', predicted:'t͡ɕʰa', gold:'tɕʰa', primary_exact:false }
  ]) });
  const data = report.datasets.fixture;
  assert.equal(data.other_serialization_only_occurrences, 1);
  assert.equal(data.segmentally_incorrect_occurrences, 0);
});


test('token audit reports affected rows separately from edit occurrences and token types', () => {
  const report = summarizeNarrowTokenErrorAudit({ fixture: tokenAuditDataset([
    { pronunciation_status:'resolved', score_variant_source:'primary', token:'물', surface_hangul:'물', predicted:'muɭ', gold:'muɭ', primary_exact:true },
    { pronunciation_status:'resolved', score_variant_source:'primary', token:'달', surface_hangul:'달', predicted:'taɭ', gold:'taɭ', primary_exact:true },
    { pronunciation_status:'resolved', score_variant_source:'primary', token:'물', surface_hangul:'물', predicted:'mul', gold:'muɭ', primary_exact:false },
    { pronunciation_status:'resolved', score_variant_source:'primary', token:'물', surface_hangul:'물', predicted:'mul', gold:'muɭ', primary_exact:false }
  ]) });
  const family = report.datasets.fixture.edit_families.find(item =>
    item.predicted_segment === 'l' && item.reference_segment === 'ɭ');
  assert.equal(family.occurrences, 2);
  assert.equal(family.affected_rows, 2);
  assert.equal(family.unique_token_types, 1);
  assert.equal(family.surface_syllable_contexts[0].affected_rows, 2);
  assert.match(narrowTokenErrorAuditMarkdown(report), /\| substitution \| l → ɭ \| 2 \| 2 \| 1 \|/);
});


test('paired Native and Narrow v36 Soft modes provide 100% candidate availability without claiming accuracy', () => {
  const engine = createBrowserKozakKimEngine();
  const report = summarizeNativeNarrowSoftCoverage([
    { id: 'soft-fixture', tokens: [
      { canonical: '긁고', phoneme: 'kɯlk͈o' },
      { canonical: '씨', phoneme: 's͈i' }
    ] }
  ], engine, 'soft-fixture');

  assert.equal(report.native_soft.candidate_output_availability_rate, 1);
  assert.equal(report.narrow_v36_soft.candidate_output_availability_rate, 1);
  assert.equal(report.narrow_v36_soft.candidate_token_availability_rate, 1);
  assert.equal(report.narrow_v36_soft.profile_version, 36);
  assert.ok(report.narrow_v36_soft.fallback_syllables > 0);
  assert.equal(report.narrow_v36_soft.target_compatible, false);
  assert.equal(report.accuracy_claim, false);
});
