import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeStage, buildFiveStageMatrices } from '../scripts/build_five_stage_normalization_matrices.mjs';

test('normalization stages are cumulative and remove only the declared serialization marks', () => {
  const raw = 't͡s̠ː.a̟˞ ɡ';
  assert.equal(normalizeStage(raw, 1), 't͡s̠ː.a̟˞ ɡ'.normalize('NFD').replaceAll('g', 'ɡ'));
  assert.equal(normalizeStage(raw, 2), normalizeStage(raw, 1).replaceAll('.', ''));
  assert.equal(normalizeStage('a\u031d\u0339\u031e\u0320ː', 3), 'aː'.normalize('NFD'));
  assert.equal(normalizeStage('t͡s', 4), 'ts'.normalize('NFD'));
  assert.equal(normalizeStage('a b', 5), 'ab');
});

test('five matrices score every engine against all comma-separated gold alternatives', () => {
  const report = {
    engine_order: ['engine_a', 'engine_b'],
    eligible_token_occurrences: 3,
    per_engine_occurrences: {
      engine_a: [
        { occurrence_id: '0', row_id: 'r0', token: '가', gold: 'a,b', status: 'scored', ipa: 'b' },
        { occurrence_id: '1', row_id: 'r1', token: '나', gold: 't͡s', status: 'scored', ipa: 'ts' },
        { occurrence_id: '2', row_id: 'r2', token: '다', gold: 'a.b', status: 'unresolved', ipa: null }
      ],
      engine_b: [
        { occurrence_id: '0', row_id: 'r0', token: '가', gold: 'a,b', status: 'scored', ipa: 'a' },
        { occurrence_id: '1', row_id: 'r1', token: '나', gold: 't͡s', status: 'scored', ipa: 't͡s' },
        { occurrence_id: '2', row_id: 'r2', token: '다', gold: 'a.b', status: 'scored', ipa: 'ab' }
      ]
    }
  };
  const narrowDataset = {
    extended_ipa: { narrow: { eligible_tokens: 3, scored_tokens: 2 } },
    records: { extended_narrow: [
      { occurrence_id: '0', token: '가', gold: 'a,b', predicted: 'b', pronunciation_status: 'resolved', score_variant_source: 'primary' },
      { occurrence_id: '1', token: 'на', gold: 't͡s', predicted: 'ts', pronunciation_status: 'resolved', score_variant_source: 'primary' },
      { occurrence_id: '2', token: '다', gold: 'a.b', predicted: null, pronunciation_status: 'unresolved', score_variant_source: 'none' }
    ] }
  };
  const tracks = ['UGTPHON','SIGMORPHON','Seoul Corpus SLR113','K-SPAN Modern','K-SPAN Conservative','IPA-Dict Korean']
    .map(name => ({ name, report, narrowDataset }));
  const result = buildFiveStageMatrices(tracks);
  assert.equal(result.matrices.length, 5);
  assert.deepEqual(result.matrices.map(x => x.stage), [1,2,3,4,5]);
  for (const matrix of result.matrices) assert.deepEqual(matrix.engine_order, ['engine_a','engine_b','clippyfirst_narrow_v36']);
  const stage1 = result.matrices[0].cells.engine_a.UGTPHON;
  assert.equal(stage1.exact_matches, 1, 'gold alternatives are accepted');
  assert.equal(stage1.scored_tokens, 2);
  assert.equal(stage1.eligible_tokens, 3);
  const stage2 = result.matrices[1].cells.engine_b.UGTPHON;
  assert.equal(stage2.exact_matches, 3, 'period removal applies to both prediction and gold');
  const stage4 = result.matrices[3].cells.engine_a.UGTPHON;
  assert.equal(stage4.exact_matches, 2, 'tie-bar removal applies symmetrically');
  const stage5 = result.matrices[4].cells.engine_b.UGTPHON;
  assert.equal(stage5.exact_matches, 3);
});

test('rejects engine ledger identity drift and Narrow denominator mismatch', () => {
  const report = { engine_order: ['e'], eligible_token_occurrences: 1, per_engine_occurrences: { e: [{ occurrence_id:'0', row_id:'r', token:'가', gold:'a', status:'scored', ipa:'a' }] } };
  const narrowDataset = { extended_ipa:{narrow:{eligible_tokens:1,scored_tokens:1}}, records:{extended_narrow:[{occurrence_id:'0',token:'на',gold:'a',predicted:'a',pronunciation_status:'resolved',score_variant_source:'primary'}]} };
  const tracks = ['UGTPHON','SIGMORPHON','Seoul Corpus SLR113','K-SPAN Modern','K-SPAN Conservative','IPA-Dict Korean'].map(name => ({name,report,narrowDataset}));
  assert.throws(() => buildFiveStageMatrices(tracks), /identity mismatch/);
});
