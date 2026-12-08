import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeReferenceAwareMismatchRecords, sourceSpanMapForPrediction } from '../scripts/analyze_reference_aware_mismatches.mjs';
import { scoreReferenceAwarePair } from '../scripts/reference_aware_ipa_scoring.mjs';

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

test('research residual analysis can classify the documented intervocalic liquid alternative', () => {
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

test('K-SPAN residual analysis can classify contextual lenis-stop voicing diagnostically', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    { predicted:'aɡa', gold:'aka', token:'아가', exact:false }
  ], 'kspan-modern-worldbet-v1', 'fixture');
  assert.equal(result.accepted_exact, 1);
  assert.equal(result.residual_mismatch_tokens, 0);
  assert.deepEqual(result.accepted_alternative_families_on_rescued_rows, {
    kspan_predictable_lenis_stop_voicing: 1
  });
});

test('Seoul residual analysis can classify contextual lenis voicing diagnostically', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    { predicted:'aɡa', gold:'aka', token:'아가', exact:false }
  ], 'seoul-phonemic-v1', 'fixture');
  assert.equal(result.accepted_exact, 1);
  assert.equal(result.residual_mismatch_tokens, 0);
});

test('combining IPA diacritics remain attached to their segment in residual alignment', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    { predicted:'aɡa', gold:'ak͈a', token:'', exact:false }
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

test('residual stop voicing cross-tab distinguishes source contexts when IPA neighbours do not license voicing', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    { predicted:'aɡta', gold:'akta', token:'아가', exact:false },
    { predicted:'aŋɡta', gold:'aŋkta', token:'앙가', exact:false },
    { predicted:'aɡta', gold:'akta', token:'아 가', exact:false }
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

test('Narrow trace aligns residual IPA edits to the exact source Hangul syllable span', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    {
      predicted:'akɡana', gold:'akkana', token:'악가나', exact:false,
      segments:[
        {ipa:'a',source_span:{start:0,end:1}},
        {ipa:'k',source_span:{start:0,end:1}},
        {ipa:'ɡ',source_span:{start:1,end:2}},
        {ipa:'a',source_span:{start:1,end:2}},
        {ipa:'n',source_span:{start:2,end:3}},
        {ipa:'a',source_span:{start:2,end:3}}
      ]
    }
  ], 'kspan-modern-worldbet-v1', 'clippyfirst_narrow_v36');
  const contextRows = result.residual_pattern_source_context_rows['substitution:k→ɡ'];
  assert.equal(contextRows['onset=ㄱ|vowel=ㅏ|coda=none|position=word_medial|prev_coda=ㄱ|next_onset=ㄴ'], 1);
  assert.deepEqual(result.source_alignment_coverage, {
    mismatch_rows_with_trace:1,
    mismatch_rows_with_segment_alignment:1,
    mismatch_rows_with_any_source_span:1,
    source_trace_method_rows:{unspecified:1},
    source_alignment_status_rows:{aligned:1},
    source_alignment_rate:1,
    residual_edit_operations:1,
    source_syllable_aligned_edit_operations:1,
    source_unmapped_edit_operations:0
  });
  const serialized=JSON.stringify(result);
  assert.equal(serialized.includes('아가나'), false);
  assert.equal(serialized.includes('aɡana'), false);
  assert.equal(serialized.includes('akana'), false);
  assert.match(result.source_alignment_interpretation,/source syllable, not the exact sub-syllabic phone/);
});

test('Narrow source alignment fails closed when trace and normalized IPA segment counts differ', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    {
      predicted:'aɡa', gold:'aka', token:'아 가', exact:false,
      segments:[
        {ipa:'a',source_span:{start:0,end:1}},
        {ipa:'ɡ',source_span:{start:1,end:2}}
      ]
    }
  ], 'kspan-modern-worldbet-v1', 'clippyfirst_narrow_v36');
  assert.equal(result.source_alignment_coverage.mismatch_rows_with_trace,1);
  assert.equal(result.source_alignment_coverage.mismatch_rows_with_segment_alignment,0);
  assert.equal(result.source_alignment_coverage.source_syllable_aligned_edit_operations,0);
  assert.equal(result.source_alignment_coverage.source_unmapped_edit_operations,1);
  assert.deepEqual(result.source_alignment_coverage.source_alignment_status_rows,{raw_prediction_trace_count_mismatch:1});
  assert.equal(result.source_alignment_coverage.source_alignment_rate,0);
  assert.deepEqual(result.residual_pattern_source_context_rows, {});
});

test('Narrow source alignment does not assign a multi-syllable provenance span to one syllable', () => {
  const result = analyzeReferenceAwareMismatchRecords([
    {
      predicted:'aɡa', gold:'aka', token:'아 가', exact:false,
      segments:[
        {ipa:'a',source_span:{start:0,end:1}},
        {ipa:'ɡ',source_span:{start:0,end:2}},
        {ipa:'a',source_span:{start:1,end:2}}
      ]
    }
  ], 'kspan-modern-worldbet-v1', 'clippyfirst_narrow_v36');
  assert.equal(result.source_alignment_coverage.mismatch_rows_with_segment_alignment,1);
  assert.equal(result.source_alignment_coverage.source_syllable_aligned_edit_operations,0);
  assert.equal(result.source_alignment_coverage.source_unmapped_edit_operations,1);
  assert.deepEqual(result.residual_pattern_source_context_rows, {});
});

test('Narrow provenance follows licensed two-to-one and one-to-two IPA normalization', () => {
  const span={start:0,end:1};
  const cases=[
    {predicted:'wi',segments:[{ipa:'w',source_span:span},{ipa:'i',source_span:span}],normalized:'y'},
    {predicted:'we',segments:[{ipa:'w',source_span:span},{ipa:'e',source_span:span}],normalized:'ø'},
    {predicted:'nj',segments:[{ipa:'n',source_span:span},{ipa:'j',source_span:span}],normalized:'n'},
    {predicted:'ø',segments:[{ipa:'ø',source_span:span}],normalized:'wɛ'}
  ];
  for(const row of cases){
    const result=sourceSpanMapForPrediction(row,row.normalized);
    assert.equal(result.status,'aligned_after_normalization');
    assert.ok(result.spans.length>0);
    assert.ok(result.spans.every(value=>value?.start===0&&value?.end===1));
  }
});

test('Narrow provenance fails closed when a collapsed IPA pair crosses source syllables', () => {
  const result=sourceSpanMapForPrediction({
    predicted:'wi',
    segments:[
      {ipa:'w',source_span:{start:0,end:1}},
      {ipa:'i',source_span:{start:1,end:2}}
    ]
  },'y');
  assert.equal(result.status,'aligned_after_normalization');
  assert.deepEqual(result.spans,[null]);
});

test('research mismatch diagnostics do not leak Type 3 alternatives into default ranking', () => {
  const defaultScore = scoreReferenceAwarePair(
    'aɡa', 'aka', 'kspan-modern-worldbet-v1', () => 1, '아가'
  );
  assert.equal(defaultScore.exact, false);
  assert.deepEqual(defaultScore.accepted_families, []);

  // The residual-analysis report deliberately opts into research-only
  // normalization to describe a candidate explanation, not to rank engines.
  const diagnostic = analyzeReferenceAwareMismatchRecords([
    { predicted:'aɡa', gold:'aka', token:'아가', exact:false }
  ], 'kspan-modern-worldbet-v1', 'fixture');
  assert.equal(diagnostic.accepted_exact, 1);
  assert.deepEqual(diagnostic.accepted_alternative_families_on_rescued_rows, {
    kspan_predictable_lenis_stop_voicing: 1
  });
});

test('residual diagnostics apply selected prediction-only quality marks to every engine row', () => {
  const narrow = analyzeReferenceAwareMismatchRecords([
    { predicted:'a̠', gold:'a', token:'가', exact:false }
  ], 'kspan-modern-worldbet-v1', 'clippyfirst_narrow_v36');
  const native = analyzeReferenceAwareMismatchRecords([
    { predicted:'a̠', gold:'a', token:'가', exact:false }
  ], 'kspan-modern-worldbet-v1', 'clippyfirst_native');
  assert.equal(narrow.accepted_exact, 1);
  assert.equal(narrow.residual_mismatch_tokens, 0);
  assert.equal(native.accepted_exact, 1);
  assert.equal(native.residual_mismatch_tokens, 0);
});
