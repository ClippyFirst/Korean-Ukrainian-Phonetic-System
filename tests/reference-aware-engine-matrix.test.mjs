import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreReferenceAwareEngineMatrix } from '../scripts/score_reference_aware_engine_matrix.mjs';

function fixture(track) {
  const words = [
    { occurrence_id: '0', gold: 'aka', status: 'scored', ipa: 'aɡa', exact: false },
    { occurrence_id: '1', gold: 'ak̚', status: 'scored', ipa: 'ak', exact: false },
    { occurrence_id: '2', gold: 'sʰa', status: 'scored', ipa: 'sa', exact: false },
    { occurrence_id: '3', gold: 'a.t͡ɕʰi', status: 'scored', ipa: 'atɕʰi', exact: false },
    { occurrence_id: '4', gold: 'aka', status: 'abstained' }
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

test('reference-aware profile scoring is applied symmetrically to every engine', () => {
  const narrowRecords = [
    { predicted: 'aɡa', gold: 'aka', exact: false },
    { predicted: 'ak', gold: 'ak̚', exact: false },
    { predicted: 'sa', gold: 'sʰa', exact: false },
    { predicted: 'atɕʰi', gold: 'a.t͡ɕʰi', exact: false },
    { predicted: null, gold: 'aka', exact: false }
  ];
  const result = scoreReferenceAwareEngineMatrix(fixture(), 'Seoul Corpus SLR113', narrowRecords);
  assert.equal(result.profile_id, 'seoul-phonemic-v1');
  assert.deepEqual(result.engine_order, ['engine_a', 'engine_b', 'clippyfirst_narrow_v35']);
  assert.equal(result.engines.engine_a.exact_matches, 3);
  assert.equal(result.engines.engine_a.coverage_adjusted_exact_match_rate, 3 / 5);
  assert.equal(result.engines.engine_b.exact_matches, 3);
  assert.equal(result.engines.clippyfirst_narrow_v35.exact_matches, 3);\n  assert.equal(result.engine_order.at(-1), 'clippyfirst_narrow_v35');
  assert.equal(result.engines.engine_a.scored_tokens, 4);
  assert.equal(result.engines.engine_a.coverage, 4 / 5);
});

test('surface-phonetic K-SPAN profiles retain voicing contrast but accept coda release detail', () => {
  const modern = scoreReferenceAwareEngineMatrix(fixture(), 'K-SPAN Modern');
  const conservative = scoreReferenceAwareEngineMatrix(fixture(), 'K-SPAN Conservative');
  assert.equal(modern.engines.engine_a.exact_matches, 2);
  assert.equal(conservative.engines.engine_a.exact_matches, 2);
  assert.equal(modern.engines.engine_a.coverage_adjusted_exact_match_rate, 2 / 5);
});

test('the scorer rejects missing or reordered occurrence ledgers', () => {
  const report = fixture();
  report.per_engine_occurrences.engine_a[1].occurrence_id = '9';
  assert.throws(() => scoreReferenceAwareEngineMatrix(report, 'K-SPAN Modern'), /identity mismatch/);
  assert.throws(() => scoreReferenceAwareEngineMatrix(fixture(), 'unknown'), /unsupported/);
});
