import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeReferenceAwareMismatchRecords } from '../scripts/analyze_reference_aware_mismatches.mjs';

test('residual report counts only aggregate segment edits and omits token strings', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    { predicted:'sʌn', gold:'sʌl', token:'설', exact:false },
    { predicted:'ala', gold:'ala', token:'가', exact:true }
  ], 'kspan-modern-worldbet-v1', 'fixture');
  assert.equal(result.scored_tokens, 2);
  assert.equal(result.accepted_exact, 1);
  assert.equal(result.residual_mismatch_tokens, 1);
  assert.deepEqual(result.residual_segment_substitutions, [{ pattern:'l→n', count:1 }]);
  const serialized = JSON.stringify(result);
  assert.equal(serialized.includes('설'), false);
  assert.equal(serialized.includes('sʌn'), false);
  assert.equal(serialized.includes('row_id'), false);
});

test('phonologically accepted intervocalic liquid alternative is not reported as residual error', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    { predicted:'aɾa', gold:'ala', token:'아라', exact:false }
  ], 'kspan-modern-worldbet-v1', 'fixture');
  assert.equal(result.accepted_exact, 1);
  assert.equal(result.additional_exact_from_accepted_alternatives, 1);
  assert.equal(result.residual_mismatch_tokens, 0);
  assert.deepEqual(result.accepted_alternative_families_on_rescued_rows, {
    intervocalic_liquid_allophony: 1
  });
});

test('K-SPAN residual analysis preserves voiced-stop contrast', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    { predicted:'aɡa', gold:'aka', token:'아가', exact:false }
  ], 'kspan-modern-worldbet-v1', 'fixture');
  assert.equal(result.accepted_exact, 0);
  assert.equal(result.residual_mismatch_tokens, 1);
  assert.deepEqual(result.residual_segment_substitutions, [{ pattern:'k→ɡ', count:1 }]);
});

test('Seoul phonemic profile accepts intervocalic lenis voicing symmetrically', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    { predicted:'aɡa', gold:'aka', token:'아가', exact:false }
  ], 'seoul-phonemic-v1', 'fixture');
  assert.equal(result.accepted_exact, 1);
  assert.equal(result.residual_mismatch_tokens, 0);
});

test('combining IPA diacritics remain attached to their segment in residual alignment', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    { predicted:'aɡa', gold:'ak͈a', token:'아가', exact:false }
  ], 'kspan-modern-worldbet-v1', 'fixture');
  assert.deepEqual(result.residual_segment_substitutions, [{ pattern:'k͈→ɡ', count:1 }]);
  assert.equal(result.residual_segment_deletions.length, 0);
  assert.equal(result.residual_segment_insertions.length, 0);
  assert.equal(result.residual_character_errors, 2);
});

test('residual edit context cross-tab distinguishes high-vowel ㅅ environments', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    { predicted:'sʰi', gold:'si', token:'시', exact:false },
    { predicted:'sʰi', gold:'si', token:'씨', exact:false }
  ], 'kspan-modern-worldbet-v1', 'fixture');
  assert.deepEqual(result.residual_segment_substitutions, [{ pattern:'s→sʰ', count:2 }]);
  assert.equal(result.residual_pattern_context_rows['s→sʰ'].hangul_ㅅ_before_ㅣ, 1);
  assert.equal(result.residual_pattern_context_rows['s→sʰ'].hangul_ㅆ_before_ㅣ, 1);
  assert.equal(result.residual_pattern_context_rows['s→sʰ'].hangul_ㅅ_before_ㅏ, undefined);
  const serialized = JSON.stringify(result);
  assert.equal(serialized.includes('시'), false);
  assert.equal(serialized.includes('sʰi'), false);
});

test('residual edit context cross-tab records h-onset vowel co-occurrence without causal claims', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    { predicted:'ɦa', gold:'ha', token:'하', exact:false }
  ], 'kspan-modern-worldbet-v1', 'fixture');
  assert.equal(result.residual_pattern_context_rows['h→ɦ'].hangul_ㅎ_before_ㅏ, 1);
  assert.match(result.context_interpretation, /co-occurrence only/);
});

test('residual stop voicing cross-tab distinguishes intervocalic and post-sonorant Hangul contexts', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    { predicted:'aɡa', gold:'aka', token:'아가', exact:false },
    { predicted:'aɡa', gold:'aka', token:'앙가', exact:false },
    { predicted:'aɡa', gold:'aka', token:'아 가', exact:false }
  ], 'kspan-modern-worldbet-v1', 'fixture');
  const contexts = result.residual_pattern_context_rows['k→ɡ'];
  assert.equal(contexts.hangul_intervocalic_lenis_onset_ㄱ, 1);
  assert.equal(contexts.hangul_post_sonorant_lenis_onset_ㄱ, 1);
  assert.equal(contexts.hangul_lenis_onset_ㄱ, 3);
  assert.equal(result.context_interpretation.includes('does not align'), true);
});

test('Hangul context diagnostics do not bridge eojeol boundaries', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    { predicted:'aɡa', gold:'aka', token:'아 가', exact:false }
  ], 'kspan-modern-worldbet-v1', 'fixture');
  assert.equal(result.residual_pattern_context_rows['k→ɡ'].hangul_intervocalic_lenis_onset_ㄱ, undefined);
  assert.equal(result.residual_pattern_context_rows['k→ɡ'].hangul_lenis_onset_ㄱ, 1);
});
