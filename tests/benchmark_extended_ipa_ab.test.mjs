import test from 'node:test';
import assert from 'node:assert/strict';
import { createBrowserKozakKimEngine } from '../scripts/benchmark_kozak_kim_browser.mjs';
import { summarizeNarrowVariants, summarizeNarrowErrorPatterns, summarizeNarrowSerializationAudit, summarizeNarrowDotNormalized } from '../scripts/benchmark_extended_ipa_ab.mjs';


test('dot-normalized Narrow diagnostic removes only syllable dots and preserves phonetic distinctions', () => {
  const report = summarizeNarrowDotNormalized([
    { token: '가나', predicted: 'a.b', gold: 'ab', pronunciation_status: 'resolved' },
    { token: '자', predicted: 'tɕi', gold: 't͡ɕi', pronunciation_status: 'resolved' },
    { token: '아', predicted: 'aː', gold: 'a', pronunciation_status: 'resolved' },
    { token: '미상', predicted: '', gold: null, pronunciation_status: 'unresolved' }
  ]);
  assert.equal(report.scoring_contract, 'single-primary-output-dot-normalized-diagnostic-v1');
  assert.equal(report.normalization_contract, 'nfc-remove-literal-syllable-dot-only-v1');
  assert.equal(report.scored_tokens, 3);
  assert.equal(report.exact_matches, 1);
  assert.equal(report.exact_match_rate, 1 / 3);
  assert.equal(report.total_edit_distance, 2);
  assert.equal(report.reference_characters, 7);
  assert.equal(report.character_error_rate, 2 / 7);
  assert.match(report.interpretation, /does not remove tie bars, aspiration, diacritics, length or tone/);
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
  assert.match(report.interpretation, /oracle diagnostic/);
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
