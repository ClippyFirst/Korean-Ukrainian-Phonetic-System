import test from 'node:test';
import assert from 'node:assert/strict';
import { replayLegacyNativeNormalizationLadder } from '../scripts/replay_legacy_native_normalization_ladder.mjs';

function report(rows) {
  return {
    eligible_token_occurrences: rows.length,
    native_ipa_profile: { ipa_profile: 'clippyfirst-korean-broad-v1' },
    per_engine_occurrences: { clippyfirst_native: rows }
  };
}

function row(id, ipa, gold, status = 'scored') {
  return { occurrence_id: String(id), ipa, gold, status };
}

test('normalization ladder applies the five cumulative stages symmetrically and reports new Exact rows', () => {
  const input = report([
    row(0, 'a', 'a'),
    row(1, 'a.b', 'ab'),
    row(2, 'a', 'a\\u031d'),
    row(3, 'tɕ', 't\\u0361ɕ'),
    row(4, 'ab', 'a b'),
    row(5, null, 'x', 'abstained')
  ]);
  const result = replayLegacyNativeNormalizationLadder(input);
  assert.equal(result.eligible_token_occurrences, 6);
  assert.equal(result.scored_tokens, 5);
  assert.equal(result.abstained_or_unresolved, 1);
  assert.deepEqual(result.stages.map(stage => stage.exact_matches), [1, 2, 3, 4, 5]);
  assert.deepEqual(result.stages.map(stage => stage.new_exact_vs_previous_stage), [1, 1, 1, 1, 1]);
  assert.deepEqual(result.stages.map(stage => stage.exact_rate_coverage_adjusted), [1/6, 2/6, 3/6, 4/6, 5/6]);
  assert.equal(result.diagnostic_only, true);
  assert.match(result.warning, /not valid production scoring rules/);
});

test('canonical NFD and g-to-ɡ are retained at every stage without erasing phonetic marks', () => {
  const input = report([
    row(0, 'ga', 'ɡa'),
    row(1, 'aː', 'a'),
    row(2, 'aʰ', 'a'),
    row(3, 'ã', 'a')
  ]);
  const result = replayLegacyNativeNormalizationLadder(input);
  assert.equal(result.stages[0].exact_matches, 1);
  assert.equal(result.stages[2].exact_matches, 1, 'unlisted combining marks remain significant');
  assert.equal(result.stages[4].exact_matches, 1, 'length, aspiration and unlisted marks remain significant');
});

test('rejects incomplete or duplicated occurrence ledgers', () => {
  assert.throws(() => replayLegacyNativeNormalizationLadder({ eligible_token_occurrences: 2, per_engine_occurrences: { clippyfirst_native: [row(0, 'a', 'a')] } }), /does not match eligible denominator/);
  assert.throws(() => replayLegacyNativeNormalizationLadder(report([row(0, 'a', 'a'), row(0, 'b', 'b')])), /unique/);
});
