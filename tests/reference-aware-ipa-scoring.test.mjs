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

test('Seoul phonemic profile accepts contextual lenis voicing, but not unconditioned contrasts',()=>{
  const accepted=scoreReferenceAwarePair('aɡa','aka','seoul-phonemic-v1',distance);
  assert.equal(accepted.exact,true);
  assert.ok(accepted.accepted_families.includes('intervocalic_lenis_stop_voicing'));
  const unconditioned=scoreReferenceAwarePair('ɡa','ka','seoul-phonemic-v1',distance);
  assert.equal(unconditioned.exact,false);
  assert.equal(scoreReferenceAwarePair('adʑa','atɕa','seoul-phonemic-v1',distance).exact,true);
  assert.equal(scoreReferenceAwarePair('dʑa','tɕa','seoul-phonemic-v1',distance).exact,false);
});

test('surface-phonetic K-SPAN profile preserves voicing contrasts',()=>{
  assert.equal(scoreReferenceAwarePair('aɡa','aka','kspan-modern-worldbet-v1',distance).exact,false);
  assert.equal(scoreReferenceAwarePair('aɡa','aka','kspan-conservative-worldbet-v1',distance).exact,false);
});

test('intervocalic Korean liquid tap and coda unreleased stop are accepted contextually',()=>{
  assert.equal(scoreReferenceAwarePair('aɾa','ala','kspan-modern-worldbet-v1',distance).exact,true);
  assert.equal(scoreReferenceAwarePair('ak̚','ak','kspan-conservative-worldbet-v1',distance).exact,true);
  assert.equal(scoreReferenceAwarePair('aɾk','alk','kspan-modern-worldbet-v1',distance).exact,false);
});

test('narrow vowel quality marks and Seoul phonemic vowel symbol crosswalk are explicit',()=>{
  assert.equal(scoreReferenceAwarePair('a̠','a','kspan-modern-worldbet-v1',distance).exact,true);
  assert.equal(scoreReferenceAwarePair('e̞','e','kspan-modern-worldbet-v1',distance).exact,true);
  assert.equal(scoreReferenceAwarePair('ɛ̝','e','seoul-phonemic-v1',distance).exact,true);
  assert.equal(scoreReferenceAwarePair('ɨ','ɯ','seoul-phonemic-v1',distance).exact,true);
  assert.equal(scoreReferenceAwarePair('ɨ','ɯ','kspan-modern-worldbet-v1',distance).exact,false);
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
