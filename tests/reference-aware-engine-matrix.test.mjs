import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCliArgs, scoreReferenceAwareEngineMatrix } from '../scripts/score_reference_aware_engine_matrix.mjs';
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

test('Seoul profile canonicalizes all three intervocalic lenis stop voicing pairs but K-SPAN retains the contrast', () => {
  assert.equal(normalizeReferenceAwareIpa('aba', 'seoul-phonemic-v1').normalized, 'apa');
  assert.equal(normalizeReferenceAwareIpa('ada', 'seoul-phonemic-v1').normalized, 'ata');
  assert.equal(normalizeReferenceAwareIpa('aɡa', 'seoul-phonemic-v1').normalized, 'aka');
  assert.equal(normalizeReferenceAwareIpa('aba', 'kspan-modern-worldbet-v1').normalized, 'aba');
});
 
test('CLI defaults output to the report path when --output is omitted', () => {
  assert.deepEqual(parseCliArgs([
    '--report', 'seoul-report.json',
    '--track', 'seoul-phonemic-v1',
    '--corpus', 'seoul-ipa.json'
  ]), {
    input: 'seoul-report.json',
    track: 'seoul-phonemic-v1',
    corpusPath: 'seoul-ipa.json',
    output: 'seoul-report.json'
  });
  assert.deepEqual(parseCliArgs([
    '--report', 'input.json',
    '--track', 'kspan-modern-worldbet-v1',
    '--corpus', 'modern.json',
    '--output', 'output.json'
  ]), {
    input: 'input.json',
    track: 'kspan-modern-worldbet-v1',
    corpusPath: 'modern.json',
    output: 'output.json'
  });
});

test('reference-aware profile scoring is applied symmetrically to every engine', () => {
  const narrowRecords = [
    { occurrence_id: '0', row_id: 'row-0', token: '가', predicted: 'aɡa', gold: 'aka', exact: false },
    { occurrence_id: '1', row_id: 'row-1', token: '각', predicted: 'ak', gold: 'ak̚', exact: false },
    { occurrence_id: '2', row_id: 'row-2', token: '사', predicted: 'sa', gold: 'sʰa', exact: false },
    { occurrence_id: '3', row_id: 'row-3', token: '아치', predicted: 'atɕʰi', gold: 'a.t͡ɕʰi', exact: false },
    { occurrence_id: '4', row_id: 'row-4', token: '가', predicted: null, gold: 'aka', exact: false }
  ];
  const result = scoreReferenceAwareEngineMatrix(fixture(), 'seoul-phonemic-v1', narrowRecords);
  assert.equal(result.profile_id, 'seoul-phonemic-v1');
  assert.deepEqual(result.engine_order, ['engine_a', 'engine_b', 'clippyfirst_narrow_v35']);
  assert.equal(result.engines.engine_a.exact_matches, 3);
  assert.equal(result.engines.engine_a.coverage_adjusted_exact_match_rate, 3 / 5);
  assert.equal(result.engines.engine_b.exact_matches, 3);
  assert.equal(result.engines.clippyfirst_narrow_v35.exact_matches, 3);
  assert.equal(result.engine_order.at(-1), 'clippyfirst_narrow_v35');
  assert.equal(result.engines.engine_a.scored_tokens, 4);
  assert.equal(result.engines.engine_a.coverage, 4 / 5);
});

test('surface-phonetic K-SPAN profiles retain voicing contrast but accept coda release detail', () => {
  const modern = scoreReferenceAwareEngineMatrix(fixture(), 'kspan-modern-worldbet-v1');
  const conservative = scoreReferenceAwareEngineMatrix(fixture(), 'K-SPAN Conservative');
  assert.equal(modern.engines.engine_a.exact_matches, 2);
  assert.equal(conservative.engines.engine_a.exact_matches, 2);
  assert.equal(modern.engines.engine_a.coverage_adjusted_exact_match_rate, 2 / 5);
});

test('the scorer rejects missing, reordered or cross-engine-mismatched occurrences', () => {
  const report = fixture();
  report.per_engine_occurrences.engine_a[1].occurrence_id = '9';
  assert.throws(() => scoreReferenceAwareEngineMatrix(report, 'kspan-modern-worldbet-v1'), /identity mismatch/);

  const baselineMismatch = fixture();
  baselineMismatch.per_engine_occurrences.engine_b[2].token = '나';
  assert.throws(() => scoreReferenceAwareEngineMatrix(baselineMismatch, 'kspan-modern-worldbet-v1'), /token identity mismatch/);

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
  assert.throws(() => scoreReferenceAwareEngineMatrix(narrowMismatch, 'kspan-modern-worldbet-v1', narrowRecords), /Narrow v35 occurrence 3 row_id identity mismatch/);
  assert.throws(() => scoreReferenceAwareEngineMatrix(fixture(), 'unknown'), /unsupported/);
});
