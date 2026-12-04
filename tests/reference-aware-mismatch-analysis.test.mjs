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
