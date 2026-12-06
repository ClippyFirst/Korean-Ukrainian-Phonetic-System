import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSingleReferenceCohort } from '../scripts/export_ipa_dict_single_reference_cohort.mjs';

test('IPA-Dict shared cohort excludes ambiguous Hangul tokens without selecting a pronunciation', () => {
  const rows = [
    { id: 'one', tokens: [{ canonical: '가', phoneme: 'ka' }] },
    { id: 'two', tokens: [{ canonical: '나', phoneme: 'na,naː' }] },
    { id: 'three', tokens: [{ canonical: '다', phoneme: 'ta' }] },
    { id: 'four', tokens: [{ canonical: 'x', phoneme: 'a,b' }] },
    { id: 'five', tokens: [{ canonical: '라', phoneme: 'la' }] }
  ];
  const result = buildSingleReferenceCohort(rows);
  assert.deepEqual(result.rows.map(row => row.id), ['one', 'three', 'four', 'five']);
  assert.deepEqual(result.input_reference_filter, {
    input_token_occurrences: 5,
    ambiguous_reference_tokens_excluded: 1,
    retained_token_occurrences: 4,
    policy: 'exclude-multi-pronunciation-tokens-without-selecting-a-pronunciation'
  });
  assert.equal(result.rows[2].tokens[0].phoneme, 'a,b', 'non-Hangul rows are not silently reinterpreted by the Hangul-only filter');
});

test('IPA-Dict shared cohort preserves surviving token order and row identity', () => {
  const rows = [{
    id: 'multi',
    tokens: [
      { canonical: '가', phoneme: 'ka,ga' },
      { canonical: '나', phoneme: 'na' },
      { canonical: '다', phoneme: 'ta,da' }
    ]
  }];
  const result = buildSingleReferenceCohort(rows);
  assert.deepEqual(result.rows, [{
    id: 'multi',
    tokens: [{ canonical: '나', phoneme: 'na' }]
  }]);
  assert.equal(result.input_reference_filter.input_token_occurrences, 3);
  assert.equal(result.input_reference_filter.ambiguous_reference_tokens_excluded, 2);
  assert.equal(result.input_reference_filter.retained_token_occurrences, 1);
});
