import test from 'node:test';
import assert from 'node:assert/strict';
import { buildReferenceAlternativesCohort } from '../scripts/export_ipa_dict_single_reference_cohort.mjs';

test('IPA-Dict cohort retains every source-listed pronunciation alternative', () => {
  const rows = [
    { id: 'one', tokens: [{ canonical: '가', phoneme: 'ka' }] },
    { id: 'two', tokens: [{ canonical: '나', phoneme: 'na,naː' }] },
    { id: 'three', tokens: [{ canonical: '다', phoneme: 'ta' }] },
    { id: 'four', tokens: [{ canonical: 'x', phoneme: 'a,b' }] },
    { id: 'five', tokens: [{ canonical: '라', phoneme: 'la' }] }
  ];
  const result = buildReferenceAlternativesCohort(rows);
  assert.deepEqual(result.rows.map(row => row.id), ['one', 'two', 'three', 'four', 'five']);
  assert.deepEqual(result.input_reference_filter, {
    input_token_occurrences: 5,
    ambiguous_reference_tokens_excluded: 0,
    source_listed_multi_pronunciation_tokens_retained: 1,
    retained_token_occurrences: 5,
    policy: 'retain-all-source-listed-pronunciation-alternatives'
  });
  assert.equal(result.rows[1].tokens[0].phoneme, 'na,naː');
  assert.equal(result.rows[3].tokens[0].phoneme, 'a,b', 'non-Hangul rows are not silently reinterpreted by the Hangul-only filter');
});

test('IPA-Dict source-alternative cohort preserves row identity and every variant', () => {
  const rows = [{
    id: 'multi',
    tokens: [
      { canonical: '가', phoneme: 'ka,ga' },
      { canonical: '나', phoneme: 'na' },
      { canonical: '다', phoneme: 'ta,da' }
    ]
  }];
  const result = buildReferenceAlternativesCohort(rows);
  assert.deepEqual(result.rows, rows);
  assert.equal(result.input_reference_filter.input_token_occurrences, 3);
  assert.equal(result.input_reference_filter.ambiguous_reference_tokens_excluded, 0);
  assert.equal(result.input_reference_filter.source_listed_multi_pronunciation_tokens_retained, 2);
  assert.equal(result.input_reference_filter.retained_token_occurrences, 3);
});
