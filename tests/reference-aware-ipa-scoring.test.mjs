import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeReferenceAwareIpa,
  scoreReferenceAwarePair,
  aggregateReferenceAware
} from '../scripts/reference_aware_ipa_scoring.mjs';

function distance(left, right) {
  const a=[...left], b=[...right];
  let previous=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i+=1){
    const current=[i];
    for(let j=1;j<=b.length;j+=1){
      current[j]=Math.min(current[j-1]+1,previous[j]+1,previous[j-1]+(a[i-1]===b[j-1]?0:1));
    }
    previous=current;
  }
  return previous[b.length];
}

function narrowScore(predicted, gold, profile, context = null) {
  return scoreReferenceAwarePair(
    predicted, gold, profile, distance, context, 'clippyfirst_narrow_v36'
  );
}

test('syllable dots are removed only for the two mutable ClippyFirst engines',()=>{
  const external=scoreReferenceAwarePair('a.ka','aka','kspan-modern-worldbet-v1',distance,'아가','g2pk_0_9_4');
  assert.equal(external.exact,false);
  assert.equal(external.strict_exact,false);
  const dottedContext=scoreReferenceAwarePair('a.ɡa','aka','seoul-phonemic-v1',distance,'아가','g2pk_0_9_4');
  assert.equal(dottedContext.exact,false,'the external dot remains a serialization error');
  assert.ok(dottedContext.accepted_families.includes('intervocalic_lenis_stop_voicing'),
    'the dot must not block contextual phonetic equivalence');
  const native=scoreReferenceAwarePair('a.ka','aka','kspan-modern-worldbet-v1',distance,'아가','clippyfirst_native');
  assert.equal(native.exact,true);
  assert.equal(native.strict_exact,true);
  const narrow=scoreReferenceAwarePair('a.ka','aka','kspan-modern-worldbet-v1',distance,'아가','clippyfirst_narrow_v36');
  assert.equal(narrow.exact,true);
  const goldDot=scoreReferenceAwarePair('aka','a.ka','kspan-modern-worldbet-v1',distance,'아가','g2pk_0_9_4');
  assert.equal(goldDot.exact,true,'gold-side reference dots are serialization-normalized');
});

test('Narrow-only phonetic detail is not normalized for Native or external engines',()=>{
  assert.equal(narrowScore('ɛ̝','ɛ','seoul-phonemic-v1').exact,true);
  assert.equal(scoreReferenceAwarePair('ɛ̝','ɛ','seoul-phonemic-v1',distance,'애','clippyfirst_native').exact,false);
  assert.equal(scoreReferenceAwarePair('ɛ̝','ɛ','seoul-phonemic-v1',distance,'애','g2pk_0_9_4').exact,false);
  assert.equal(narrowScore('ak̚','ak','kspan-modern-worldbet-v1').exact,true);
  assert.equal(scoreReferenceAwarePair('ak̚','ak','kspan-modern-worldbet-v1',distance,'각','clippyfirst_native').exact,false);
});

test('narrow vowel quality marks and Seoul phonemic vowel symbol crosswalk are explicit',()=>{
  assert.equal(narrowScore('a̠','a','kspan-modern-worldbet-v1').exact,true);
  assert.equal(narrowScore('e̞','e','kspan-modern-worldbet-v1').exact,true);
  assert.equal(narrowScore('ɛ̝','ɛ','seoul-phonemic-v1').exact,true);
  assert.equal(narrowScore('ɛ̝','e','seoul-phonemic-v1').exact,false,
    'removing a narrow raising mark must not merge phonemic /ɛ/ and /e/');
  assert.equal(scoreReferenceAwarePair('ɨ','ɯ','seoul-phonemic-v1',distance).exact,true);
  assert.equal(narrowScore('ɛ̝','ɛ','kspan-modern-worldbet-v1').exact,true);
  assert.equal(narrowScore('ɛ̝','e','kspan-modern-worldbet-v1').exact,false,
    'Type 1 normalization must not license a Type 4 merger');
  assert.equal(scoreReferenceAwarePair('ɨ','ɯ','kspan-modern-worldbet-v1',distance).exact,false);
});

test('Seoul phonemic Table 3 symbols crosswalk only in matching Hangul vowel nuclei',()=>{
  for (const [narrow,reference,hangul] of [
    ['ʌ','ə','어'], ['jʌ','jə','여'], ['wʌ','wə','워']
  ]) {
    const result = scoreReferenceAwarePair(narrow,reference,'seoul-phonemic-v1',distance,hangul);
    assert.equal(result.exact,true);
    assert.ok(result.accepted_families.includes('seoul_schwa_open_mid_vowel_crosswalk'));
  }

  const ae = scoreReferenceAwarePair('ɛ','e','seoul-phonemic-v1',distance,'애');
  assert.equal(ae.exact,true);
  assert.ok(ae.accepted_families.includes('seoul_ae_vowel_symbol_crosswalk'));

  const yae = scoreReferenceAwarePair('jɛ','je','seoul-phonemic-v1',distance,'얘');
  assert.equal(yae.exact,true);
  assert.ok(yae.accepted_families.includes('seoul_yae_vowel_symbol_crosswalk'));

  const wae = scoreReferenceAwarePair('wɛ','we','seoul-phonemic-v1',distance,'왜');
  assert.equal(wae.exact,true);
  assert.ok(wae.accepted_families.includes('seoul_wae_vowel_symbol_crosswalk'));

  assert.equal(scoreReferenceAwarePair('ʌ','ə','seoul-phonemic-v1',distance,'가').exact,false);
  assert.equal(scoreReferenceAwarePair('ɛ','e','seoul-phonemic-v1',distance,'에').exact,false,
    'ㅔ already matches the source /e/ and must not merge with ㅐ');
  assert.equal(scoreReferenceAwarePair('jɛ','je','seoul-phonemic-v1',distance,'예').exact,false,
    'ㅖ already matches the source /je/ and must not merge with ㅒ');
  assert.equal(scoreReferenceAwarePair('wɛ','we','seoul-phonemic-v1',distance,'웨').exact,false,
    'ㅞ already matches the source /we/ and must not merge with ㅙ');
  assert.equal(scoreReferenceAwarePair('ɛe','ee','seoul-phonemic-v1',distance,'애에').exact,false,
    'mixed ㅐ+ㅔ words fail closed without syllable-level phone alignment');
  assert.equal(scoreReferenceAwarePair('jɛje','jeje','seoul-phonemic-v1',distance,'얘예').exact,false);
  assert.equal(scoreReferenceAwarePair('wɛwe','wewe','seoul-phonemic-v1',distance,'왜웨').exact,false);
});

test('aspiration, sibilant place and vowel length are not silently collapsed',()=>{
  assert.equal(scoreReferenceAwarePair('sʰa','sa','seoul-phonemic-v1',distance).exact,false);
  assert.equal(scoreReferenceAwarePair('ɕa','sa','kspan-modern-worldbet-v1',distance).exact,false);
  assert.equal(scoreReferenceAwarePair('aː','a','seoul-phonemic-v1',distance).exact,false);
});

test('aggregate output reports only counts and metrics, not row-level corpus strings',()=>{
  const result=aggregateReferenceAware([
    {predicted:'aɡa',gold:'aka',exact:false},
    {predicted:'a̠',gold:'a̠',exact:true},
    {predicted:'sʰa',gold:'sa',exact:false}
  ],'seoul-phonemic-v1',distance);
  assert.equal(result.scored_tokens,3);
  assert.equal(result.additional_matches_vs_strict,1);
  assert.equal(result.exact_matches,2);
  assert.equal(Object.hasOwn(result,'records'),false);
  assert.equal(result.accepted_alternative_families.intervocalic_lenis_stop_voicing,1);
  assert.equal(result.accepted_alternative_families.narrow_vowel_quality_diacritic,undefined,
    'do not count a normalization family when strict Exact already matched');
});

test('serialization-only dots and tie bars are normalized without erasing segment contrasts',()=>{
  assert.equal(scoreReferenceAwarePair('a.t͡ɕʰi','atɕʰi','seoul-phonemic-v1',distance).exact,true);
  assert.equal(scoreReferenceAwarePair('a.t͜ɕʰi','atɕʰi','seoul-phonemic-v1',distance).exact,true);
  assert.equal(scoreReferenceAwarePair('aɡa','aka','kspan-modern-worldbet-v1',distance).exact,false);
});

test('unsupported profile fails closed',()=>{
  assert.throws(()=>normalizeReferenceAwareIpa('a','unknown-profile'),/unsupported/);
});

test('IPA modifier letters stay attached to their segment and aspiration remains contrastive',()=>{
  assert.equal(scoreReferenceAwarePair('kʰa','ka','seoul-phonemic-v1',distance).exact,false);
  assert.equal(scoreReferenceAwarePair('aː','a','seoul-phonemic-v1',distance).exact,false);
});


test('coda /n/ and palatal [ɲ] remain distinct in accepted reference-aware scoring',()=>{
  for (const profile of ['seoul-phonemic-v1','kspan-modern-worldbet-v1','kspan-conservative-worldbet-v1']) {
    const result = scoreReferenceAwarePair('kuɲdʑu','kundʑu',profile,distance,'군주');
    assert.equal(result.exact,false);
    assert.equal(result.accepted_families.includes('coda_nasal_palatalization_before_affricate'),false);
  }
  assert.equal(scoreReferenceAwarePair('kaɲa','kana','seoul-phonemic-v1',distance,'가냐').exact,false);
  assert.equal(scoreReferenceAwarePair('kuɲdʑu','kundʑu','seoul-phonemic-v1',distance,'군 주').exact,false,
    'the word boundary does not create an equivalence either');
});

test('aggregate scorer does not erase the /n/ versus [ɲ] distinction',()=>{
  const result=aggregateReferenceAware([
    {predicted:'kuɲdʑu',gold:'kundʑu',token:'군주',exact:false}
  ],'seoul-phonemic-v1',distance);
  assert.equal(result.exact_matches,0);
  assert.equal(result.accepted_alternative_families.coda_nasal_palatalization_before_affricate,undefined);
});


test('enrichment classification distinguishes narrow vowel quality from strict identity',()=>{
  const result=narrowScore('ɛ̝','ɛ','kspan-modern-worldbet-v1','애');
  assert.equal(result.exact,true);
  assert.equal(result.strict_exact,false);
  assert.deepEqual(result.prediction_enrichment_families,['narrow_vowel_quality_diacritic']);
});

test('a strict member of a multi-reference gold set prevents a false enrichment label',()=>{
  const result=scoreReferenceAwarePair('aɦa','aha,aɦa','seoul-phonemic-v1',distance,'아하');
  assert.equal(result.exact,true);
  assert.equal(result.strict_exact,true);
  assert.deepEqual(result.prediction_enrichment_families,[]);
  assert.deepEqual(result.reference_more_detailed_families,[]);
});
test('Type 3 contextual changes and Type 4 mergers/neutralizations are not accepted by default',()=>{
  const cases=[
    ['aɡa','aka','seoul-phonemic-v1','아가'],
    ['akʰ','ak','seoul-phonemic-v1',null],
    ['kwe','kø','kspan-modern-worldbet-v1','외'],
    ['wi','y','kspan-modern-worldbet-v1','위'],
    ['aɾa','ala','seoul-phonemic-v1','알아'],
    ['kaː','ka','kspan-modern-worldbet-v1',null]
  ];
  for(const [predicted,gold,profile,context] of cases){
    const result=scoreReferenceAwarePair(predicted,gold,profile,distance,context);
    assert.equal(result.exact,false,predicted+' / '+gold+' must remain research-only');
    assert.deepEqual(result.accepted_families,[]);
  }
});
