import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeReferenceAwareIpa as normalizeReferenceAwareIpaDefault,
  scoreReferenceAwarePair as scoreReferenceAwarePairDefault,
  aggregateReferenceAware as aggregateReferenceAwareDefault
} from '../scripts/reference_aware_ipa_scoring.mjs';

function normalizeReferenceAwareIpa(...args) {
  return normalizeReferenceAwareIpaDefault(args[0], args[1], args[2] ?? null, {
    ...(args[3] ?? {}), includeResearchOnly: true
  });
}

function scoreReferenceAwarePair(...args) {
  return scoreReferenceAwarePairDefault(
    args[0], args[1], args[2], args[3], args[4] ?? null, args[5] ?? null,
    { ...(args[6] ?? {}), includeResearchOnly: true }
  );
}

function aggregateReferenceAware(...args) {
  return aggregateReferenceAwareDefault(...args.slice(0, 3), { includeResearchOnly: true });
}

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

test('syllable dots are removed only from owned predictions; gold and external positions are preserved',()=>{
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
  const externalTieBarDot=scoreReferenceAwarePair('a.t͡ɕʰi','a.tɕʰi','kspan-modern-worldbet-v1',distance,'아치','g2pk_0_9_4');
  assert.equal(externalTieBarDot.exact,true,'dot position remains after the tie-bar prediction adapter');
  const alignedExternal=scoreReferenceAwarePair('a.ka','a.ka','kspan-modern-worldbet-v1',distance,'아가','g2pk_0_9_4');
  assert.equal(alignedExternal.exact,true,'external prediction and gold retain matching dot positions');
  const goldDot=scoreReferenceAwarePair('aka','a.ka','kspan-modern-worldbet-v1',distance,'아가','g2pk_0_9_4');
  assert.equal(goldDot.exact,false,'gold-side reference dots remain significant');
  const nativeAgainstDottedGold=scoreReferenceAwarePair('aka','a.ka','kspan-modern-worldbet-v1',distance,'아가','clippyfirst_native');
  assert.equal(nativeAgainstDottedGold.exact,false,'owned prediction dots are removed but gold dots are not');
});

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

test('K-SPAN Modern applies its documented /e~ɛ/ and /je~jɛ/ mergers only in matching Hangul nuclei',()=>{
  const simple = scoreReferenceAwarePair('e','ɛ','kspan-modern-worldbet-v1',distance,'에');
  assert.equal(simple.exact,true);
  assert.ok(simple.accepted_families.includes('kspan_modern_mid_front_vowel_merger'));
  assert.equal(scoreReferenceAwarePair('e','ɛ','kspan-modern-worldbet-v1',distance,'애').exact,true);
  const palatal = scoreReferenceAwarePair('je','jɛ','kspan-modern-worldbet-v1',distance,'예');
  assert.equal(palatal.exact,true);
  assert.ok(palatal.accepted_families.includes('kspan_modern_palatal_mid_front_vowel_merger'));
  assert.equal(scoreReferenceAwarePair('je','jɛ','kspan-modern-worldbet-v1',distance,'얘').exact,true);
  assert.equal(scoreReferenceAwarePair('e','ɛ','kspan-modern-worldbet-v1',distance).exact,false,
    'do not merge /e~ɛ/ without a matching Hangul nucleus');
  assert.equal(scoreReferenceAwarePair('e','ɛ','kspan-modern-worldbet-v1',distance,'가').exact,false);
  assert.equal(scoreReferenceAwarePair('e','ɛ','kspan-conservative-worldbet-v1',distance,'에').exact,false,
    'Conservative K-SPAN preserves the contrast');
});

test('K-SPAN Modern neutralizes /we~wɛ/ and /ø~wɛ/ only for matching rounded Hangul nuclei',()=>{
  const glide = scoreReferenceAwarePair('we','wɛ','kspan-modern-worldbet-v1',distance,'웨');
  assert.equal(glide.exact,true);
  assert.ok(glide.accepted_families.includes('kspan_modern_rounded_mid_vowel_neutralization'));
  assert.equal(scoreReferenceAwarePair('we','wɛ','kspan-modern-worldbet-v1',distance,'왜').exact,true);
  const monophthong = scoreReferenceAwarePair('ø','wɛ','kspan-modern-worldbet-v1',distance,'외');
  assert.equal(monophthong.exact,true);
  assert.ok(monophthong.accepted_families.includes('kspan_modern_rounded_mid_vowel_neutralization'));
  assert.equal(scoreReferenceAwarePair('ø','wɛ','kspan-modern-worldbet-v1',distance,'위').exact,false);
  assert.equal(scoreReferenceAwarePair('ø','wɛ','kspan-modern-worldbet-v1',distance,'웨').exact,false,
    'do not extend the ㅚ /ø/ correspondence to ㅞ');
  assert.equal(scoreReferenceAwarePair('øwe','wɛwɛ','kspan-modern-worldbet-v1',distance,'외웨').exact,true,
    'the combined ㅚ/ㅞ count licenses the two modern /wɛ/ outcomes');
  assert.equal(scoreReferenceAwarePair('ø','wɛ','kspan-modern-worldbet-v1',distance).exact,false);
  assert.equal(scoreReferenceAwarePair('ø','wɛ','kspan-conservative-worldbet-v1',distance,'외').exact,false,
    'Conservative K-SPAN preserves /ø/ versus /wɛ/');
});

test('K-SPAN Modern applies mergers after stripping Narrow vowel-quality marks, without broadening other profiles',()=>{
  const simple = scoreReferenceAwarePair('ɛ̝','e','kspan-modern-worldbet-v1',distance,'에','clippyfirst_narrow_v36');
  assert.equal(simple.exact,true);
  assert.ok(simple.accepted_families.includes('prediction_ignorable_diacritic'));
  assert.ok(simple.accepted_families.includes('kspan_modern_mid_front_vowel_merger'));

  const palatal = scoreReferenceAwarePair('jɛ̝','je','kspan-modern-worldbet-v1',distance,'예','clippyfirst_narrow_v36');
  assert.equal(palatal.exact,true);
  assert.ok(palatal.accepted_families.includes('kspan_modern_palatal_mid_front_vowel_merger'));

  const rounded = scoreReferenceAwarePair('ø̞','wɛ','kspan-modern-worldbet-v1',distance,'외','clippyfirst_narrow_v36');
  assert.equal(rounded.exact,true);
  assert.ok(rounded.accepted_families.includes('kspan_modern_rounded_mid_vowel_neutralization'));

  assert.equal(scoreReferenceAwarePair('ɛ̝','e','kspan-conservative-worldbet-v1',distance,'에','clippyfirst_narrow_v36').exact,false,
    'Conservative preserves /e/ versus /ɛ/');
  assert.equal(scoreReferenceAwarePair('ø̞','wɛ','kspan-conservative-worldbet-v1',distance,'외','clippyfirst_narrow_v36').exact,false,
    'Conservative preserves /ø/ versus /wɛ/');
  assert.equal(scoreReferenceAwarePair('ɛ̝','e','seoul-phonemic-v1',distance,'에','clippyfirst_narrow_v36').exact,false,
    'Seoul does not inherit K-SPAN Modern mergers');
});

test('K-SPAN Modern neutralizes vowel length while Seoul and Conservative retain it',()=>{
  const modern = scoreReferenceAwarePair('aː','a','kspan-modern-worldbet-v1',distance,'가');
  assert.equal(modern.exact,true);
  assert.ok(modern.accepted_families.includes('kspan_modern_vowel_length_neutralization'));
  assert.equal(scoreReferenceAwarePair('aː','a','kspan-conservative-worldbet-v1',distance,'가').exact,false);
  assert.equal(scoreReferenceAwarePair('aː','a','seoul-phonemic-v1',distance,'가').exact,false);
});

test('K-SPAN omits predictable lenis-stop voicing between voiced segments, not phonemic voicing contrasts',()=>{
  for (const profile of ['kspan-modern-worldbet-v1','kspan-conservative-worldbet-v1']) {
    const velar = scoreReferenceAwarePair('aɡa','aka',profile,distance,'아가');
    assert.equal(velar.exact,true);
    assert.ok(velar.accepted_families.includes('kspan_predictable_lenis_stop_voicing'));
    assert.equal(scoreReferenceAwarePair('ada','ata',profile,distance,'아다').exact,true);
    assert.equal(scoreReferenceAwarePair('aba','apa',profile,distance,'아바').exact,true);
    assert.equal(scoreReferenceAwarePair('ɡa','ka',profile,distance,'가').exact,false,
      'word-initial lenis stops are not voiced by this rule');
    assert.equal(scoreReferenceAwarePair('aɡa','aka',profile,distance).exact,false,
      'K-SPAN allophony requires a single-word Hangul context');
    assert.equal(scoreReferenceAwarePair('aɡa','aka',profile,distance,'아 가').exact,false,
      'do not infer voicing across a word boundary');
    assert.equal(scoreReferenceAwarePair('aɡa','aka',profile,distance,'아다').exact,false,
      'the source Hangul must contain the matching lenis onset');
    const affricate = scoreReferenceAwarePair('adʑa','atɕa',profile,distance,'아자');
    assert.equal(affricate.exact,true,
      'independent Korean phonetics evidence licenses intervocalic lenis ㅈ voicing');
    assert.ok(affricate.accepted_families.includes('kspan_predictable_lenis_affricate_voicing'));
    assert.equal(scoreReferenceAwarePair('dʑa','tɕa',profile,distance,'자').exact,false,
      'word-initial affricates remain voiceless');
  }
});

test('intervocalic Korean liquid tap and coda unreleased stop are accepted contextually',()=>{
  assert.equal(scoreReferenceAwarePair('aɾa','ala','kspan-modern-worldbet-v1',distance).exact,true);
  assert.equal(scoreReferenceAwarePair('ak̚','ak','kspan-conservative-worldbet-v1',distance,null,'clippyfirst_narrow_v36').exact,true);
  assert.equal(scoreReferenceAwarePair('aɾk','alk','kspan-modern-worldbet-v1',distance).exact,false);
});

test('selected quality diacritic simplification is one-way: prediction only, never benchmark gold',()=>{
  const predictionDetail = scoreReferenceAwarePairDefault(
    'a̠','a','kspan-modern-worldbet-v1',distance,null,'clippyfirst_narrow_v36'
  );
  assert.equal(predictionDetail.exact,true);
  assert.equal(predictionDetail.strict_exact,false);
  assert.ok(predictionDetail.accepted_families.includes('prediction_ignorable_diacritic'));

  const goldDetail = scoreReferenceAwarePairDefault(
    'a','a̠','kspan-modern-worldbet-v1',distance,null,'clippyfirst_narrow_v36'
  );
  assert.equal(goldDetail.exact,false,
    'a diacritic present only in gold must remain significant');

  const predictionRelease = scoreReferenceAwarePairDefault(
    'ak̚','ak','kspan-conservative-worldbet-v1',distance,null,'clippyfirst_narrow_v36'
  );
  assert.equal(predictionRelease.exact,true);
  const goldRelease = scoreReferenceAwarePairDefault(
    'ak','ak̚','kspan-conservative-worldbet-v1',distance,null,'clippyfirst_narrow_v36'
  );
  assert.equal(goldRelease.exact,false,
    'gold-side unreleased marking must not be stripped');

  const predictionAspiration = scoreReferenceAwarePairDefault(
    'sʰa','sa','seoul-phonemic-v1',distance,'사','clippyfirst_narrow_v36'
  );
  assert.equal(predictionAspiration.exact,true);
  const goldAspiration = scoreReferenceAwarePairDefault(
    'sa','sʰa','seoul-phonemic-v1',distance,'사','clippyfirst_narrow_v36'
  );
  assert.equal(goldAspiration.exact,false,
    'gold-side aspiration notation must remain intact');

  assert.equal(scoreReferenceAwarePairDefault(
    'a̠','a','kspan-modern-worldbet-v1',distance,null,'clippyfirst_native'
  ).exact,true,'the selected prediction-only vowel-quality marks apply to Native too');
  assert.equal(scoreReferenceAwarePairDefault(
    'a','a̠','kspan-modern-worldbet-v1',distance,null,'clippyfirst_native'
  ).exact,false,'Native predictions cannot erase marks present only in gold');
});

test('affricate tie-bar normalization is prediction-side only',()=>{
  const predictionTie = scoreReferenceAwarePairDefault(
    't͡ɕ','tɕ','kspan-modern-worldbet-v1',distance,null,'clippyfirst_narrow_v36'
  );
  assert.equal(predictionTie.exact,true);
  assert.equal(predictionTie.strict_exact,false,
    'strict Exact retains the original tie bar');
  assert.ok(predictionTie.accepted_families.includes('affricate_tie_bar_notation'));

  const goldTie = scoreReferenceAwarePairDefault(
    'tɕ','t͡ɕ','kspan-modern-worldbet-v1',distance,null,'clippyfirst_narrow_v36'
  );
  assert.equal(goldTie.exact,false,
    'a tie bar present only in gold remains significant');
});

test('narrow vowel quality marks and Seoul phonemic vowel symbol crosswalk are explicit',()=>{
  assert.equal(scoreReferenceAwarePair('a̠','a','kspan-modern-worldbet-v1',distance,null,'clippyfirst_narrow_v36').exact,true);
  assert.equal(scoreReferenceAwarePair('e̞','e','kspan-modern-worldbet-v1',distance,null,'clippyfirst_narrow_v36').exact,true);
  assert.equal(scoreReferenceAwarePair('ɛ̝','ɛ','seoul-phonemic-v1',distance,null,'clippyfirst_narrow_v36').exact,true);
  assert.equal(scoreReferenceAwarePair('ɛ̝','e','seoul-phonemic-v1',distance,null,'clippyfirst_narrow_v36').exact,false,
    'removing a narrow raising mark must not merge phonemic /ɛ/ and /e/');
  assert.equal(scoreReferenceAwarePair('ɨ','ɯ','seoul-phonemic-v1',distance).exact,true);
  assert.equal(scoreReferenceAwarePair('ɛ̝','ɛ','kspan-modern-worldbet-v1',distance,null,'clippyfirst_narrow_v36').exact,true);
  assert.equal(scoreReferenceAwarePair('ɛ̝','e','kspan-modern-worldbet-v1',distance,null,'clippyfirst_narrow_v36').exact,false);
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
  assert.equal(result.accepted_alternative_families.prediction_ignorable_diacritic,undefined,
    'do not count a normalization family when strict Exact already matched');
});

test('serialization-only dots and tie bars are normalized without erasing segment contrasts',()=>{
  assert.equal(scoreReferenceAwarePair('a.t͡ɕʰi','atɕʰi','seoul-phonemic-v1',distance,'','clippyfirst_native').exact,true);
  assert.equal(scoreReferenceAwarePair('a.t͜ɕʰi','atɕʰi','seoul-phonemic-v1',distance,'','clippyfirst_native').exact,true);
  assert.equal(scoreReferenceAwarePair('aɡa','aka','kspan-modern-worldbet-v1',distance).exact,false);
});

test('unsupported profile fails closed',()=>{
  assert.throws(()=>normalizeReferenceAwareIpa('a','unknown-profile'),/unsupported/);
});

test('Seoul phonemic scoring accepts coda obstruent neutralization but K-SPAN preserves surface contrasts',()=>{
  const seoulStop = scoreReferenceAwarePair('akʰ','ak','seoul-phonemic-v1',distance);
  assert.equal(seoulStop.exact,true);
  assert.ok(seoulStop.accepted_families.includes('seoul_coda_obstruent_neutralization'));
  assert.equal(scoreReferenceAwarePair('akʰ','ak','kspan-modern-worldbet-v1',distance).exact,false);

  const seoulCoronal = scoreReferenceAwarePair('as','atɕ','seoul-phonemic-v1',distance);
  assert.equal(seoulCoronal.exact,true,
    'coda /s/ and coda affricate neutralize to the coronal stop category');
  assert.ok(seoulCoronal.accepted_families.includes('seoul_coda_obstruent_neutralization'));
  assert.equal(scoreReferenceAwarePair('as','atɕ','kspan-conservative-worldbet-v1',distance).exact,false);
  assert.equal(scoreReferenceAwarePair('ah','at','seoul-phonemic-v1',distance).exact,true,
    'coda /h/ neutralizes with coronal obstruents');
  assert.equal(scoreReferenceAwarePair('ah','at','kspan-modern-worldbet-v1',distance).exact,false);
  assert.equal(scoreReferenceAwarePair('ap͈','ap','seoul-phonemic-v1',distance).exact,true,
    'fortisness is neutralized only in Seoul coda position');
  assert.equal(scoreReferenceAwarePair('ap͈','ap','kspan-modern-worldbet-v1',distance).exact,false,
    'K-SPAN retains the source surface contrast');
  assert.equal(scoreReferenceAwarePair('p͈a','pa','seoul-phonemic-v1',distance).exact,false,
    'onset fortisness remains contrastive');
  assert.equal(scoreReferenceAwarePair('akʰja','akja','seoul-phonemic-v1',distance).exact,false,
    'a consonant before a same-onset glide is not a coda');
});

test('Hangul ㅟ accepts source-attested [ø] alongside [y], [wi] and [ɥi]',()=>{
  const monophthong = scoreReferenceAwarePair('øna','yna','seoul-phonemic-v1',distance,'위나');
  assert.equal(monophthong.exact,true);
  assert.ok(monophthong.accepted_families.includes('front_rounded_vowel_glide_variation'));
  assert.equal(scoreReferenceAwarePair('øna','wina','kspan-modern-worldbet-v1',distance,'위나').exact,true);
  assert.equal(scoreReferenceAwarePair('øna','yna','seoul-phonemic-v1',distance).exact,false,
    'do not normalize [ø]~[y] without Hangul ㅟ context');
  assert.equal(scoreReferenceAwarePair('øna','yna','seoul-phonemic-v1',distance,'외나').exact,false,
    'do not confuse the ㅟ [ø] variant with ㅚ');
  assert.equal(scoreReferenceAwarePair('øwena','ywena','seoul-phonemic-v1',distance,'위외나').exact,false,
    'fail closed when [ø] cannot be assigned between ㅟ and ㅚ');
});

test('Hangul ㅚ accepts source-attested [ø]~[we] without global vowel collapse',()=>{
  const seoul = scoreReferenceAwarePair('wena','øna','seoul-phonemic-v1',distance,'외나');
  assert.equal(seoul.exact,true);
  assert.ok(seoul.accepted_families.includes('front_mid_rounded_vowel_monophthong_diphthong_variation'));
  assert.equal(scoreReferenceAwarePair('wena','øna','kspan-modern-worldbet-v1',distance,'외나').exact,true);
  assert.equal(scoreReferenceAwarePair('wena','øna','seoul-phonemic-v1',distance).exact,false,
    'do not normalize [we]~[ø] without Hangul ㅚ context');
  assert.equal(scoreReferenceAwarePair('wɛna','øna','seoul-phonemic-v1',distance,'왜나').exact,false,
    'do not generalize the ㅚ variant to ㅙ');
  assert.equal(scoreReferenceAwarePair('wena','øna','seoul-phonemic-v1',distance,'외외').exact,false,
    'the number of IPA candidates must match the number of ㅚ nuclei');
});

test('Seoul accepts R008 post-coda fortition only in same-word licensed contexts',()=>{
  const school = scoreReferenceAwarePair('hakk͈jo','hakkjo','seoul-phonemic-v1',distance,'학교');
  assert.equal(school.exact,true);
  assert.equal(school.strict_exact,false);
  assert.deepEqual(school.prediction_enrichment_families,['seoul_post_coda_fortition']);
  assert.ok(school.accepted_families.includes('seoul_post_coda_fortition'));
  assert.equal(scoreReferenceAwarePair('kukp͈ap','kukpap','seoul-phonemic-v1',distance,'국밥').exact,true);
  const sibilantFortition=scoreReferenceAwarePair('kuks͈u','kuksu','seoul-phonemic-v1',distance,'국수');
  assert.equal(sibilantFortition.exact,true);
  assert.deepEqual(sibilantFortition.prediction_enrichment_families,['seoul_post_coda_fortition']);
  const affricateFortition=scoreReferenceAwarePair('ottɕ͈aŋ','ottɕaŋ','seoul-phonemic-v1',distance,'옷장');
  assert.equal(affricateFortition.exact,true);
  assert.deepEqual(affricateFortition.prediction_enrichment_families,['seoul_post_coda_fortition']);
  assert.equal(scoreReferenceAwarePair('papk͈o','papko','seoul-phonemic-v1',distance,'밟고').exact,true,
    'the licensed 밟- ㄼ exception has representative coda ㅂ');
  assert.equal(scoreReferenceAwarePair('nʌlp͈o','nʌlpo','seoul-phonemic-v1',distance,'넓고').exact,false,
    'generic ㄼ does not trigger R008 when its representative is ㄹ');
  assert.equal(scoreReferenceAwarePair('kukp͈ap','kukpap','seoul-phonemic-v1',distance,'국 밥').exact,false,
    'do not apply same-word R008 across a word boundary');
  assert.equal(scoreReferenceAwarePair('kukp͈ap','kukpap','kspan-modern-worldbet-v1',distance,'국밥').exact,false,
    'K-SPAN surface-phonetic references retain fortition');
  assert.equal(scoreReferenceAwarePair('ap͈a','apa','seoul-phonemic-v1',distance,'아파').exact,false,
    'onset fortisness without a coda trigger remains contrastive');
});

test('lax /s/ place and aspiration alternatives require a single Hangul onset ㅅ',()=>{
  const beforeI = scoreReferenceAwarePair('ɕʰi','sʰi','seoul-phonemic-v1',distance,'시');
  assert.equal(beforeI.exact,true);
  assert.ok(beforeI.accepted_families.includes('lax_sibilant_palatalization'));
  assert.equal(scoreReferenceAwarePair('ɕa','sa','seoul-phonemic-v1',distance,'사').exact,false);
  for (const [ipa, gold, hangul] of [['ɕja','sja','샤'],['ɕjʌ','sjʌ','셔'],['ɕjo','sjo','쇼'],['ɕju','sju','슈'],['ɕjɛ','sjɛ','섀'],['ɕje','sje','셰']]) {
    assert.equal(scoreReferenceAwarePair(ipa,gold,'kspan-modern-worldbet-v1',distance,hangul).exact,true);
    assert.equal(scoreReferenceAwarePair(ipa,gold,'kspan-conservative-worldbet-v1',distance,hangul).exact,true);
  }
  assert.equal(scoreReferenceAwarePair('ɕ͈i','s͈i','seoul-phonemic-v1',distance,'씨').exact,false,
    'do not collapse the tense /s͈/ series');
  assert.equal(scoreReferenceAwarePair('ɕʰi','si','kspan-modern-worldbet-v1',distance,'시').exact,false,
    'do not erase aspiration before a high vowel where Korean lax /s/ lacks the aspiration interval');
  assert.equal(scoreReferenceAwarePair('ɕʰi','sʰi','kspan-modern-worldbet-v1',distance,'시').exact,true);
  const narrowLowVowel = scoreReferenceAwarePairDefault(
    'sʰa','sa','seoul-phonemic-v1',distance,'사','clippyfirst_narrow_v36'
  );
  assert.equal(narrowLowVowel.exact,true);
  assert.ok(narrowLowVowel.accepted_families.includes('lax_sibilant_aspiration_notation'));
  assert.equal(scoreReferenceAwarePairDefault(
    'sʰa','sa','seoul-phonemic-v1',distance,'사','clippyfirst_native'
  ).exact,false,'Type 1 aspiration notation is Narrow-only');
  assert.equal(scoreReferenceAwarePairDefault(
    'sʰi','si','seoul-phonemic-v1',distance,'시','clippyfirst_narrow_v36'
  ).exact,false,'high-vowel /s/ has no matching aspiration interval');
  assert.equal(scoreReferenceAwarePair('sʰa','sa','kspan-modern-worldbet-v1',distance,'사').exact,false);
  assert.equal(scoreReferenceAwarePair('sʰɛ','sɛ','kspan-modern-worldbet-v1',distance,'새').exact,false);
  assert.equal(scoreReferenceAwarePair('sʰʌ','sʌ','kspan-modern-worldbet-v1',distance,'서').exact,false);
  assert.equal(scoreReferenceAwarePair('sʰo','so','kspan-modern-worldbet-v1',distance,'소').exact,false);
  assert.equal(scoreReferenceAwarePair('sʰi','si','kspan-modern-worldbet-v1',distance,'시').exact,false);
  assert.equal(scoreReferenceAwarePair('sʰɯ','sɯ','kspan-modern-worldbet-v1',distance,'스').exact,false);
  assert.equal(scoreReferenceAwarePair('sʰu','su','kspan-modern-worldbet-v1',distance,'수').exact,false);
  assert.equal(scoreReferenceAwarePair('asʰ','as','kspan-modern-worldbet-v1',distance,'사').exact,false,
    'do not apply lax-sibilant aspiration to a coda');
  assert.equal(scoreReferenceAwarePair('tʰa','ta','kspan-modern-worldbet-v1',distance,'타').exact,false,
    'stop aspiration remains contrastive');
  assert.equal(scoreReferenceAwarePair('ɕʰi','sʰi','kspan-modern-worldbet-v1',distance,'사').exact,false,
    'palatal place variation requires the licensed high-front nucleus');
});

test('IPA modifier letters stay attached to their segment and aspiration remains contrastive',()=>{
  assert.equal(scoreReferenceAwarePair('kʰa','ka','seoul-phonemic-v1',distance).exact,false);
  assert.equal(scoreReferenceAwarePair('aː','a','seoul-phonemic-v1',distance).exact,false);
});


test('coda nasal [ɲ] remains distinct from [n] even in research diagnostic mode',()=>{
  const accepted = scoreReferenceAwarePair('kuɲdʑu','kundʑu','seoul-phonemic-v1',distance,'군주');
  assert.equal(accepted.exact,false);
  assert.ok(!accepted.accepted_families.includes('coda_nasal_palatalization_before_affricate'));
  assert.equal(scoreReferenceAwarePair('kaɲa','kana','seoul-phonemic-v1',distance,'가냐').exact,false);
  assert.equal(scoreReferenceAwarePair('kuɲdʑu','kundʑu','seoul-phonemic-v1',distance,'군 주').exact,false,
    'do not apply coda palatalization across a Hangul word boundary');
  assert.equal(scoreReferenceAwarePair('kuɲdʑu','kundʑu','kspan-modern-worldbet-v1',distance,'군주').exact,false);
});

test('NIKL R005 obstruent nasalization is accepted only before same-word ㄴ/ㅁ',()=>{
  const velar = scoreReferenceAwarePair('kakna','kaŋna','seoul-phonemic-v1',distance,'각나');
  assert.equal(velar.exact,true);
  assert.ok(velar.accepted_families.includes('coda_obstruent_nasalization_before_nasal'));
  assert.equal(scoreReferenceAwarePair('papma','pamma','kspan-modern-worldbet-v1',distance,'밥마').exact,true);
  assert.equal(scoreReferenceAwarePair('otna','onna','kspan-conservative-worldbet-v1',distance,'옷나').exact,true);
  assert.equal(scoreReferenceAwarePair('kaka','kaŋa','seoul-phonemic-v1',distance,'각아').exact,false);
  assert.equal(scoreReferenceAwarePair('kakna','kaŋna','seoul-phonemic-v1',distance,'각 나').exact,false);
});

test('NIKL R006 liquid assimilation is accepted in both ㄴ+ㄹ and ㄹ+ㄴ directions',()=>{
  const nl = scoreReferenceAwarePair('sinla','silla','seoul-phonemic-v1',distance,'신라');
  assert.equal(nl.exact,true);
  assert.ok(nl.accepted_families.includes('liquid_assimilation_across_coda_onset'));
  assert.equal(scoreReferenceAwarePair('sinɾa','silla','kspan-modern-worldbet-v1',distance,'신라').exact,true);
  assert.equal(scoreReferenceAwarePair('silːa','silla','kspan-conservative-worldbet-v1',distance,'신라').exact,true);
  assert.equal(scoreReferenceAwarePair('sʌlnal','sʌllal','seoul-phonemic-v1',distance,'설날').exact,true);
  assert.equal(scoreReferenceAwarePair('sinla','silla','seoul-phonemic-v1',distance,'신 나').exact,false);
  assert.equal(scoreReferenceAwarePair('sinla','silla','seoul-phonemic-v1',distance,'신나').exact,false);
});

test('NIKL R006 changes ㄹ to ㄴ after a noncoronal coda',()=>{
  const assimilated = scoreReferenceAwarePair('kukɾo','kuŋno','seoul-phonemic-v1',distance,'국로');
  assert.equal(assimilated.exact,true);
  assert.ok(assimilated.accepted_families.includes('liquid_assimilation_after_noncoronal_coda'));
  assert.equal(scoreReferenceAwarePair('papɾa','pamna','kspan-modern-worldbet-v1',distance,'밥라').exact,true);
  assert.equal(scoreReferenceAwarePair('kuka','kuŋa','seoul-phonemic-v1',distance,'국아').exact,false);
});

test('coda lateral retroflexion and geminate palatalization require their Hangul environments',()=>{
  const retroflex = scoreReferenceAwarePair('taɭpa','talpa','seoul-phonemic-v1',distance,'달바');
  assert.equal(retroflex.exact,true);
  assert.ok(retroflex.accepted_families.includes('coda_lateral_retroflexion'));
  assert.equal(scoreReferenceAwarePair('taɭtɕa','taltɕa','seoul-phonemic-v1',distance,'달자').exact,false,
    'do not accept the unsupported coda-lateral-before-affricate hypothesis');
  assert.equal(scoreReferenceAwarePair('teɭpa','telpa','seoul-phonemic-v1',distance,'델바').exact,false);
  assert.equal(scoreReferenceAwarePair('taɭ','tal','seoul-phonemic-v1',distance,'달').exact,false,
    'do not infer a pause from a word-final boundary');

  assert.equal(scoreReferenceAwarePair('maɾha','malha','seoul-phonemic-v1',distance,'말하').exact,true,
    'accept the documented coda ㄹ + onset ㅎ tap alternative');
  assert.equal(scoreReferenceAwarePair('taɾpa','talpa','seoul-phonemic-v1',distance,'달바').exact,false);

  const geminate = scoreReferenceAwarePair('talʎi','talli','seoul-phonemic-v1',distance,'달리');
  assert.equal(geminate.exact,true);
  assert.ok(geminate.accepted_families.includes('geminate_lateral_palatalization'));
  assert.equal(scoreReferenceAwarePair('talʎa','talla','seoul-phonemic-v1',distance,'달라').exact,false);
});

test('Seoul /h/ allophones are accepted only in source-conditioned syllable contexts',()=>{
  assert.equal(scoreReferenceAwarePair('çi','hi','seoul-phonemic-v1',distance,'히').exact,true);
  assert.equal(scoreReferenceAwarePair('çi','hi','seoul-phonemic-v1',distance,'히').exact,true,
    'decomposed c + cedilla must canonicalize to IPA ç');
  assert.equal(scoreReferenceAwarePair('aɦa','aha','seoul-phonemic-v1',distance,'아하').exact,true);
  assert.equal(scoreReferenceAwarePair('maɦa','maha','seoul-phonemic-v1',distance,'말하').exact,true);
  assert.equal(scoreReferenceAwarePair('maβo','maho','seoul-phonemic-v1',distance,'말호').exact,true);
  assert.equal(scoreReferenceAwarePair('aiʝi','aihi','seoul-phonemic-v1',distance,'아이히').exact,true);
  assert.equal(scoreReferenceAwarePair('maɦa','maha','kspan-modern-worldbet-v1',distance,'말하').exact,false);
  assert.equal(scoreReferenceAwarePair('maɦa','maha','seoul-phonemic-v1',distance,'말 하').exact,false,
    'a word-initial ㅎ after a space is not postsonorant');
});

test('ㅟ front-rounded glide alternatives are accepted only when the Hangul word contains matching ㅟ nuclei',()=>{
  assert.equal(scoreReferenceAwarePair('ɥi','y','kspan-modern-worldbet-v1',distance,'위').exact,true);
  assert.equal(scoreReferenceAwarePair('wi','y','kspan-conservative-worldbet-v1',distance,'위').exact,true);
  assert.equal(scoreReferenceAwarePair('wi','y','kspan-modern-worldbet-v1',distance,'이').exact,false);
});

test('accepted-alternative Exact never drops strict gold-preserving tie-bar matches',()=>{
  const strictTieBar = scoreReferenceAwarePair(
    'at͡ɕʰi', 'at͡ɕʰi', 'ugtphon-single-reference-v1', distance, '아치', 'clippyfirst_narrow_v36'
  );
  assert.equal(strictTieBar.strict_exact, true);
  assert.equal(strictTieBar.exact, true);
  assert.equal(strictTieBar.distance, 0);
  assert.deepEqual(strictTieBar.accepted_families, []);

  const predictionNotationAlternative = scoreReferenceAwarePair(
    'at͡ɕʰi', 'atɕʰi', 'ugtphon-single-reference-v1', distance, '아치', 'clippyfirst_narrow_v36'
  );
  assert.equal(predictionNotationAlternative.strict_exact, false);
  assert.equal(predictionNotationAlternative.exact, true);
  assert.ok(predictionNotationAlternative.accepted_families.includes('affricate_tie_bar_notation'));

  const goldTieBarIsNotErased = scoreReferenceAwarePair(
    'atɕʰi', 'at͡ɕʰi', 'ugtphon-single-reference-v1', distance, '아치', 'clippyfirst_narrow_v36'
  );
  assert.equal(goldTieBarIsNotErased.strict_exact, false);
  assert.equal(goldTieBarIsNotErased.exact, false,
    'prediction-side tie-bar normalization must not erase the gold-side tie bar');

  const aggregate = aggregateReferenceAware([
    { engine: 'clippyfirst_narrow_v36', predicted: 'at͡ɕʰi', gold: 'at͡ɕʰi', token: '아치' }
  ], 'ugtphon-single-reference-v1', distance);
  assert.equal(aggregate.strict_exact_matches, 1);
  assert.equal(aggregate.exact_matches, 1);
  assert.equal(aggregate.additional_matches_vs_strict, 0);
  assert.equal(aggregate.character_error_rate, 0);
});

test('aggregate scorer preserves the coda nasal segment distinction',()=>{
  const result=aggregateReferenceAware([
    {predicted:'kuɲdʑu',gold:'kundʑu',token:'군주',exact:false}
  ],'seoul-phonemic-v1',distance);
  assert.equal(result.exact_matches,0);
  assert.equal(result.accepted_alternative_families.coda_nasal_palatalization_before_affricate,undefined);
});


test('enrichment-aware classification recognizes prediction detail beyond a broad Seoul reference',()=>{
  const enriched=scoreReferenceAwarePair('aɦa','aha','seoul-phonemic-v1',distance,'아하');
  assert.equal(enriched.exact,true);
  assert.equal(enriched.strict_exact,false);
  assert.deepEqual(enriched.prediction_enrichment_families,['seoul_h_vowel_conditioned_allophony']);
  assert.deepEqual(enriched.reference_more_detailed_families,[]);

  const reversed=scoreReferenceAwarePair('aha','aɦa','seoul-phonemic-v1',distance,'아하');
  assert.equal(reversed.exact,true);
  assert.deepEqual(reversed.prediction_enrichment_families,[]);
  assert.deepEqual(reversed.reference_more_detailed_families,['seoul_h_vowel_conditioned_allophony']);
});

test('enrichment classification distinguishes narrow vowel quality from strict identity',()=>{
  const result=scoreReferenceAwarePair('ɛ̝','ɛ','kspan-modern-worldbet-v1',distance,'애','clippyfirst_narrow_v36');
  assert.equal(result.exact,true);
  assert.equal(result.strict_exact,false);
  assert.deepEqual(result.prediction_enrichment_families,['prediction_ignorable_diacritic']);
});

test('aggregate reports enrichment as a subset of accepted Exact, never as extra credit',()=>{
  const result=aggregateReferenceAware([
    {predicted:'aɦa',gold:'aha',token:'아하',exact:false},
    {predicted:'aha',gold:'aɦa',token:'아하',exact:false},
    {predicted:'aha',gold:'aha',token:'아하',exact:true}
  ],'seoul-phonemic-v1',distance);
  assert.equal(result.exact_matches,3);
  assert.equal(result.strict_exact_matches,1);
  assert.equal(result.phonetic_alternative_exact_matches,2);
  assert.equal(result.prediction_enrichment_exact_matches,1);
  assert.equal(result.reference_more_detailed_exact_matches,1);
  assert.equal(result.prediction_enrichment_families.seoul_h_vowel_conditioned_allophony,1);
  assert.equal(result.exact_matches, result.strict_exact_matches + result.phonetic_alternative_exact_matches);
});


test('enrichment direction fails closed when both sides need different phonetic normalizations',()=>{
  const result=scoreReferenceAwarePair('aɦala','ahaɾa','seoul-phonemic-v1',distance,'아하라');
  assert.equal(result.exact,true);
  assert.deepEqual(result.prediction_enrichment_families,[]);
  assert.deepEqual(result.reference_more_detailed_families,[]);
});


test('a secondary source-listed gold form is alternative Exact, not primary strict Exact',()=>{
  const result=scoreReferenceAwarePair('aɦa','aha,aɦa','seoul-phonemic-v1',distance,'아하');
  assert.equal(result.exact,true);
  assert.equal(result.strict_exact,false);
  assert.equal(result.source_reference_alternative_exact,true);
  assert.deepEqual(result.prediction_enrichment_families,[]);
  assert.deepEqual(result.reference_more_detailed_families,[]);
});



test('K-SPAN accepts lenis affricate voicing only in a unique voiced Hangul ㅈ context',()=>{
  for (const profile of ['kspan-modern-worldbet-v1','kspan-conservative-worldbet-v1']) {
    const intervocalic=scoreReferenceAwarePair('adʑa','atɕa',profile,distance,'아자');
    assert.equal(intervocalic.exact,true);
    assert.ok(intervocalic.accepted_families.includes('kspan_predictable_lenis_affricate_voicing'));
    assert.equal(scoreReferenceAwarePair('dʑa','tɕa',profile,distance,'자').exact,false,
      'word-initial lenis affricate remains voiceless');
    assert.equal(scoreReferenceAwarePair('adʑa','atɕa',profile,distance).exact,false,
      'K-SPAN requires source Hangul context');
    assert.equal(scoreReferenceAwarePair('atɕ͈a','atɕa',profile,distance,'아짜').exact,false,
      'fortis affricates remain contrastive');
  }
});

test('enrichment recognizes source-scoped coda nasal detail and K-SPAN Modern vowel contrast preservation',()=>{
  const palatalNasal=scoreReferenceAwarePair('kuɲtɕu','kuntɕu','kspan-modern-worldbet-v1',distance,'군주');
  assert.equal(palatalNasal.exact,false);
  assert.deepEqual(palatalNasal.prediction_enrichment_families,[]);

  const modernVowel=scoreReferenceAwarePair('e','ɛ','kspan-modern-worldbet-v1',distance,'에');
  assert.equal(modernVowel.exact,true);
  assert.deepEqual(modernVowel.prediction_enrichment_families,['kspan_modern_mid_front_vowel_merger']);
  assert.equal(scoreReferenceAwarePair('e','ɛ','kspan-conservative-worldbet-v1',distance,'에').exact,false,
    'Conservative K-SPAN preserves the /e/~/ɛ/ contrast');
});
test('default accepted scoring excludes Type 3/4 while allowing prediction-only quality marks',()=>{
  for (const [predicted,gold,profile,context] of [
    ['aɡa','aka','seoul-phonemic-v1','아가'],
    ['akʰ','ak','seoul-phonemic-v1',null],
    ['as','atɕ','seoul-phonemic-v1',null],
    ['hakk͈jo','hakkjo','seoul-phonemic-v1','학교'],
    ['ɕʰi','sʰi','seoul-phonemic-v1','시'],
    ['çi','hi','seoul-phonemic-v1','히'],
    ['kakna','kaŋna','seoul-phonemic-v1','각나'],
    ['sinla','silla','seoul-phonemic-v1','신라'],
    ['taɭpa','talpa','seoul-phonemic-v1','달바'],
    ['talʎi','talli','seoul-phonemic-v1','달리'],
    ['maɾha','malha','seoul-phonemic-v1','말하'],
    ['aɦa','aha','seoul-phonemic-v1','아하'],
    ['maɦa','maha','seoul-phonemic-v1','말하'],
    ['adʑa','atɕa','seoul-phonemic-v1','아자'],
    ['aɡa','aka','kspan-modern-worldbet-v1','아가'],
    ['adʑa','atɕa','kspan-modern-worldbet-v1','아자'],
    ['we','ø','seoul-phonemic-v1','외'],
    ['wi','y','kspan-modern-worldbet-v1','위'],
    ['je','jɛ','kspan-modern-worldbet-v1','예'],
    ['we','wɛ','kspan-modern-worldbet-v1','웨'],
    ['ø','wɛ','kspan-modern-worldbet-v1','외'],
    ['e','ɛ','kspan-modern-worldbet-v1','에'],
    ['aː','a','kspan-modern-worldbet-v1','가'],
    ['aɾa','ala','seoul-phonemic-v1','알아'],
    ['kaː','ka','kspan-modern-worldbet-v1',null]
  ]) {
    const result=scoreReferenceAwarePairDefault(predicted,gold,profile,distance,context);
    assert.equal(result.exact,false);
    assert.deepEqual(result.accepted_families,[]);
  }
  const aggregate=aggregateReferenceAwareDefault([
    {predicted:'aɡa',gold:'aka',token:'아가',exact:false}
  ],'seoul-phonemic-v1',distance);
  assert.equal(aggregate.exact_matches,0);

  // Type 2 notation crosswalks remain accepted by default.
  assert.equal(scoreReferenceAwarePairDefault('ɨ','ɯ','seoul-phonemic-v1',distance).exact,true);
  assert.equal(scoreReferenceAwarePairDefault('e','ɛ','seoul-phonemic-v1',distance,'애').exact,true);

  // The four selected vowel-quality marks are prediction-only for every engine.
  assert.equal(scoreReferenceAwarePairDefault('a̠','a','kspan-modern-worldbet-v1',distance,null,'clippyfirst_native').exact,true);
  assert.equal(scoreReferenceAwarePairDefault('a̠','a','kspan-modern-worldbet-v1',distance,null,'clippyfirst_narrow_v36').exact,true);
  assert.equal(scoreReferenceAwarePairDefault('ak̚','ak','kspan-modern-worldbet-v1',distance,null,'clippyfirst_native').exact,false);
  assert.equal(scoreReferenceAwarePairDefault('ak̚','ak','kspan-modern-worldbet-v1',distance,null,'clippyfirst_narrow_v36').exact,true);
});


test('source-listed secondary gold pronunciations count as accepted reference alternatives', async () => {
  const { aggregateReferenceAware } = await import('../scripts/reference_aware_ipa_scoring.mjs');
  const result = aggregateReferenceAware([
    { engine: 'g2pk_0_9_4', predicted: 'naː', gold: 'na,naː', token: '나' },
    { engine: 'g2pk_0_9_4', predicted: 'ka', gold: 'ka,ga', token: '가' }
  ], 'ipa-dict-source-pronunciation-alternatives-v2', (a, b) => a === b ? 0 : 1);
  assert.equal(result.exact_matches, 2);
  assert.equal(result.strict_exact_matches, 1, 'strict Exact remains tied to the primary gold form');
  assert.equal(result.source_reference_alternative_exact_matches, 1);
  assert.equal(result.source_reference_alternative_exact_rate, 0.5);
  assert.equal(result.accepted_alternative_exact_matches, 1);
  assert.equal(result.phonetic_alternative_exact_matches, 0);

  const normalizedSecondary = aggregateReferenceAware([
    { engine: 'clippyfirst_narrow_v36', predicted: 'a̠', gold: 'e,a', token: '가' }
  ], 'kspan-modern-worldbet-v1', (a, b) => a === b ? 0 : 1);
  assert.equal(normalizedSecondary.exact_matches, 1);
  assert.equal(normalizedSecondary.strict_exact_matches, 0);
  assert.equal(normalizedSecondary.source_reference_alternative_exact_matches, 1,
    'a secondary source form reached through the permitted prediction normalization remains a source-alternative hit');
  assert.equal(normalizedSecondary.phonetic_alternative_exact_matches, 0);
});


test('selected vowel-quality diacritics are normalized on predictions for every engine, never gold',()=>{
  const marks = [0x031d,0x0339,0x031e,0x0320].map(codePoint => String.fromCodePoint(codePoint));
  for (const mark of marks) {
    for (const engine of ['clippyfirst_native','g2pk_0_9_4','g2p_ko_1_0_0','kog2p_2019','hama_1_7_0','kokorog2p_0_9_15','kog2p_advanced_2022','hangul_to_ipa_2026','espeak_ng_ko','phonemize_2_0_1','clippyfirst_narrow_v36']) {
      const prediction = scoreReferenceAwarePairDefault(
        `a${mark}`,'a','ugtphon-single-reference-v1',distance,'가',engine
      );
      assert.equal(prediction.exact,true,`${engine} prediction mark U+${mark.codePointAt(0).toString(16)} is ignored`);
      assert.ok(prediction.accepted_families.includes('prediction_ignorable_diacritic'));
      const gold = scoreReferenceAwarePairDefault(
        'a',`a${mark}`,'ugtphon-single-reference-v1',distance,'가',engine
      );
      assert.equal(gold.exact,false,`${engine} must not normalize gold mark U+${mark.codePointAt(0).toString(16)}`);
    }
  }
});

test('prediction quality normalization does not erase consonant, laryngeal, length or release contrasts',()=>{
  for (const engine of ['clippyfirst_native','g2pk_0_9_4']) {
    assert.equal(scoreReferenceAwarePairDefault('t̠','t','ugtphon-single-reference-v1',distance,'다',engine).exact,true,
      'the legacy selected-mark set is applied to captured predictions regardless of segment class');
    assert.equal(scoreReferenceAwarePairDefault('t̪','t','ugtphon-single-reference-v1',distance,'다',engine).exact,false,
      'unlisted combining marks remain significant');
    assert.equal(scoreReferenceAwarePairDefault('aː','a','ugtphon-single-reference-v1',distance,'가',engine).exact,false,
      'vowel length remains significant');
    assert.equal(scoreReferenceAwarePairDefault('sʰ','s','ugtphon-single-reference-v1',distance,'사',engine).exact,false,
      'aspiration remains significant');
    assert.equal(scoreReferenceAwarePairDefault('t͈','t','ugtphon-single-reference-v1',distance,'다',engine).exact,false,
      'fortisness remains significant');
    assert.equal(scoreReferenceAwarePairDefault('ak̚','ak','ugtphon-single-reference-v1',distance,'각',engine).exact,false,
      'unreleased-stop detail remains significant outside Narrow Type 1');
  }
});


test('gold remains immutable even when callers enable prediction-only quality normalization',()=>{
  const result=scoreReferenceAwarePairDefault(
    'a','a̠','ugtphon-single-reference-v1',distance,'가','clippyfirst_native',
    {normalizePredictionQualityDiacritics:true}
  );
  assert.equal(result.exact,false);
  assert.equal(result.strict_exact,false);
});
