import test from 'node:test';
import assert from 'node:assert/strict';
import { createBrowserKozakKimEngine } from '../scripts/benchmark_kozak_kim_browser.mjs';
import { buildExtendedIpaResult } from '../src/app/extended_ipa.js';
const engine=createBrowserKozakKimEngine();
test('NIKL lexical length is preserved in Narrow and dictionary alternatives enter Narrow output_set',()=>{
 const words=["강좌","검증","경상북도","면역","반역자","반영하다","들소","모기","모레","미소년","미인","방문하다","배반","사무실","사용","성자","세다","야망","어른","얘기하다","영원","예상","연출","오미자","용하다","요금","유리하다","이유","의욕","의도","응모자","야간","전당포","예전","부귀","비평","하야","한국어","한문","한계","한탄하다","환승하다","화면","해롭다","항목","해전","총칭","취조","취지","포기하다","파괴되다","자외선","회견","훈련","품질","응시"];
 for(const word of words){const broad=engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'});const ext=buildExtendedIpaResult(word,broad);assert.ok(ext.layers.narrow.ipa.includes('ː'),word);assert.ok(ext.layers.narrow.output_set.some(v=>v.includes('ː')),word);assert.equal(broad.ukrainian,'',word);}
 for(const [word,expected] of [['계획','keː.ɦwek̚'],['교회','kjoː.ɦwe'],['된소리','tweːn.sʰo.ɾi']]){const ext=buildExtendedIpaResult(word,engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'}));assert.ok(ext.layers.narrow.output_set.includes(expected),word);const v=ext.layers.narrow.variants.find(x=>x.ipa===expected&&x.evidence_status==='dictionary-attested-lexical-pronunciation-variant-only');assert.ok(v,word);assert.equal(v.selected,false);assert.equal(v.evidence_status,'dictionary-attested-lexical-pronunciation-variant-only');}
});


test('Narrow output_set includes independently composable reference vowel-quality notation candidates',()=>{
 for(const [word,mark] of [['가능','a̠'],['가볍다','ʌ̹'],['가오','o̞'],['에에','e̞'],['대','ɛ̝'],['외국','ø̞']]){
  const ext=buildExtendedIpaResult(word,engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'}));
  assert.ok(ext.layers.narrow.output_set.some(ipa=>ipa.includes(mark)),word+': missing '+mark+' candidate');
  assert.ok(ext.layers.narrow.variants.some(v=>v.evidence_status==='reference-transcription-convention-candidate-only'&&v.ipa.includes(mark)),word+': candidate provenance missing');
 }
});


test('lexically long /ʌː/ admits optional [ɘː] reference notation only inside Narrow output_set',()=>{
 const ext=buildExtendedIpaResult('건물',engine.convert('건물',{ipaProfile:'clippyfirst-korean-broad-v1'}));
 assert.ok(ext.layers.narrow.output_set.some(ipa=>ipa.includes('ɘː')));
 const candidate=ext.layers.narrow.variants.find(v=>v.ipa.includes('ɘː')&&v.evidence_status==='reference-transcription-convention-candidate-only');
 assert.ok(candidate);assert.equal(candidate.selected,false);
});

test('homonymous long-vowel readings remain unselected alternatives in Narrow output_set',()=>{
 for(const [word,expected] of [['깨다','k͈ɛː.da'],['전철','tɕʌːn.tɕʰʌl'],['전사','tɕʌːn.sʰa']]){
  const ext=buildExtendedIpaResult(word,engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'}));
  assert.ok(ext.layers.narrow.output_set.includes(expected),word);
  const v=ext.layers.narrow.variants.find(x=>x.ipa===expected&&x.evidence_status==='dictionary-attested-lexical-pronunciation-variant-only');
  assert.ok(v,word);assert.equal(v.selected,false);
 }
});


test('NIKL multiple pronunciations remain in Narrow output_set',()=>{
 for(const [word,marker] of [['한계','ɡe'],['파괴되다','ɡwe'],['자외선','we'],['회견','ɸwe']]){
  const ext=buildExtendedIpaResult(word,engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'}));
  assert.ok(ext.layers.narrow.output_set.some(ipa=>ipa.includes(marker)&&ipa.includes('ː')),word);
 }
});

test('word-initial ㅎ + ㅘ exposes optional [ɸwa] in Narrow output_set',()=>{
 for(const word of ['화면','환승하다']){
  const ext=buildExtendedIpaResult(word,engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'}));
  assert.ok(ext.layers.narrow.output_set.some(ipa=>ipa.includes('ɸwa')),word);
  const v=ext.layers.narrow.variants.find(x=>x.ipa.includes('ɸwa')&&x.evidence_status==='source-scoped-word-initial-rounded-vowel-allophone');
  assert.ok(v,word);assert.equal(v.selected,false);
 }
});


test('NIKL-listed 면역[며ː녁] contributes a lexical long-vowel Narrow realization',()=>{
 const broad=engine.convert('면역',{ipaProfile:'clippyfirst-korean-broad-v1'});
 assert.equal(broad.surfaceHangul,'며녁');
 assert.ok(broad.ipa.includes('ː'));
 const ext=buildExtendedIpaResult('면역',broad);
 assert.equal(ext.layers.narrow.ipa,'mjʌː.ɲjʌk');
 assert.ok(ext.layers.narrow.output_set.includes('mjɘː.ɲjʌ̹k̚'));
 assert.ok(ext.layers.narrow.output_set.includes('mjʌː.ɲjʌk'));
 const release=ext.layers.narrow.variants.find(v=>v.ipa==='mjʌː.ɲjʌk̚'&&v.evidence_status==='source-scoped-release-variation-candidate-only');
 assert.ok(release);assert.equal(release.selected,false);
 const composed=ext.layers.narrow.variants.find(v=>v.ipa==='mjɘː.ɲjʌ̹k̚');
 assert.ok(composed);
 assert.ok(composed.evidence_refs.some(ref=>ref.includes('10.1017/S0025100300004758')));
 assert.ok(composed.evidence_refs.includes('https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=54865&nation=eng'));
 assert.ok(composed.evidence_refs.includes('SRC-SIGMORPHON-2021-KO'));
 assert.ok(composed.environment.includes('word-final coda'));
 assert.ok(composed.composed_from_variant_ids.includes(release.id));
 assert.equal(broad.ukrainian,'');
});


test('NIKL lexical long-vowel readings for 반역자 and 반영하다 compose into Narrow Exact candidates',()=>{
 const traitor=engine.convert('반역자',{ipaProfile:'clippyfirst-korean-broad-v1'});
 assert.equal(traitor.surfaceHangul,'바녁짜');assert.ok(traitor.ipa.includes('ː'));
 const traitorNarrow=buildExtendedIpaResult('반역자',traitor).layers.narrow;
 assert.ok(traitorNarrow.output_set.includes('pa̠ː.ɲjʌ̹k̚.tɕ͈a̠'));
 const traitorCandidate=traitorNarrow.variants.find(v=>v.ipa==='pa̠ː.ɲjʌ̹k̚.tɕ͈a̠');
 assert.ok(traitorCandidate.evidence_refs.includes('https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=57163&nation=eng'));
 const reflect=engine.convert('반영하다',{ipaProfile:'clippyfirst-korean-broad-v1'});
 assert.equal(reflect.surfaceHangul,'바녕하다');assert.ok(reflect.ipa.includes('ː'));
 const reflectNarrow=buildExtendedIpaResult('반영하다',reflect).layers.narrow;
 assert.ok(reflectNarrow.output_set.includes('pa̠ː.ɲjʌ̹ŋ.ɦa̠.da̠'));
 const reflectCandidate=reflectNarrow.variants.find(v=>v.ipa==='pa̠ː.ɲjʌ̹ŋ.ɦa̠.da̠');
 assert.ok(reflectCandidate.evidence_refs.includes('https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=15848&nation=eng'));
 assert.equal(traitor.ukrainian,'');assert.equal(reflect.ukrainian,'');
});

test('NIKL exact lexical length entries are present in Browser Narrow and not generalized',()=>{
 for(const [word,surface,needsReferenceCandidate,ukrainian] of [
  ['벌이다','버리다',true,'поріда'],['연예인','여녜인',true,'йонєін'],['정리하다','정니하다',true,'чоннігада'],
  ['대한민국','대한민국',false,''],['다하다','다하다',false,null],['대형','대형',false,null],['돌다','돌다',false,null],['매번','매번',false,null],['말씀하다','말씀하다',false,null],['항로','항노',false,'ганно'],['전략','절략',true,'чолляк']
 ]){
  const broad=engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'});
  assert.equal(broad.surfaceHangul,surface,word);
  assert.ok(broad.ipa.includes('ː'),word);
  const ext=buildExtendedIpaResult(word,broad);
  assert.ok(ext.layers.narrow.output_set.some(ipa=>ipa.includes('ː')),word);
  if(ukrainian!==null) assert.equal(broad.ukrainian,ukrainian,word);
  if(needsReferenceCandidate){
   const candidate=ext.layers.narrow.variants.find(v=>v.ipa.includes('ɘː')&&v.evidence_status==='reference-transcription-convention-candidate-only');
   assert.ok(candidate,word);assert.equal(candidate.selected,false);
  }
 }
});

test('coda-lateral profiles compose across distinct place conditions without discarding them',()=>{
 const compact=ipa=>ipa.replaceAll('.','').replaceAll('͡','');
 const target='tʰʌ̹ɭba̠ɭma̠ɭt͈o̞ŋɡa̠ɾi';
 const narrow=buildExtendedIpaResult('털발말똥가리',engine.convert('털발말똥가리',{ipaProfile:'clippyfirst-korean-broad-v1'})).layers.narrow;
 assert.ok(narrow.output_set.some(ipa=>compact(ipa)===target));
 const candidate=narrow.variants.find(v=>compact(v.ipa)===target);
 assert.ok(candidate);assert.equal(candidate.selected,false);
 const conditions=(candidate.component_source_conditioning||[]).filter(Boolean);
 const places=conditions.map(x=>x.following_consonant_place).filter(Boolean);
 assert.ok(conditions.length>=3);
 assert.ok(conditions.every(x=>x.preceding_vowel_class==='back'));
 assert.ok(conditions.every(x=>x.word_position==='polysyllabic_word_medial'));
 assert.ok(conditions.every(x=>x.segmental_context==='preconsonantal'));
 assert.ok(new Set(places).size>=2,'the composed profile must retain distinct place conditioning for each coda lateral');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { createBrowserKozakKimEngine } from '../scripts/benchmark_kozak_kim_browser.mjs';
import { buildExtendedIpaResult } from '../src/app/extended_ipa.js';
const engine=createBrowserKozakKimEngine();
test('NIKL lexical length is preserved in Narrow and dictionary alternatives enter Narrow output_set',()=>{
 const words=["강좌","검증","경상북도","면역","반역자","반영하다","들소","모기","모레","미소년","미인","방문하다","배반","사무실","사용","성자","세다","야망","어른","얘기하다","영원","예상","연출","오미자","용하다","요금","유리하다","이유","의욕","의도","응모자","야간","전당포","예전","부귀","비평","하야","한국어","한문","한계","한탄하다","환승하다","화면","해롭다","항목","해전","총칭","취조","취지","포기하다","파괴되다","자외선","회견","훈련","품질","응시"];
 for(const word of words){const broad=engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'});const ext=buildExtendedIpaResult(word,broad);assert.ok(ext.layers.narrow.ipa.includes('ː'),word);assert.ok(ext.layers.narrow.output_set.some(v=>v.includes('ː')),word);assert.equal(broad.ukrainian,'',word);}
 for(const [word,expected] of [['계획','keː.ɦwek̚'],['교회','kjoː.ɦwe'],['된소리','tweːn.sʰo.ɾi']]){const ext=buildExtendedIpaResult(word,engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'}));assert.ok(ext.layers.narrow.output_set.includes(expected),word);const v=ext.layers.narrow.variants.find(x=>x.ipa===expected&&x.evidence_status==='dictionary-attested-lexical-pronunciation-variant-only');assert.ok(v,word);assert.equal(v.selected,false);assert.equal(v.evidence_status,'dictionary-attested-lexical-pronunciation-variant-only');}
});


test('Narrow output_set includes independently composable reference vowel-quality notation candidates',()=>{
 for(const [word,mark] of [['가능','a̠'],['가볍다','ʌ̹'],['가오','o̞'],['에에','e̞'],['대','ɛ̝'],['외국','ø̞']]){
  const ext=buildExtendedIpaResult(word,engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'}));
  assert.ok(ext.layers.narrow.output_set.some(ipa=>ipa.includes(mark)),word+': missing '+mark+' candidate');
  assert.ok(ext.layers.narrow.variants.some(v=>v.evidence_status==='reference-transcription-convention-candidate-only'&&v.ipa.includes(mark)),word+': candidate provenance missing');
 }
});


test('lexically long /ʌː/ admits optional [ɘː] reference notation only inside Narrow output_set',()=>{
 const ext=buildExtendedIpaResult('건물',engine.convert('건물',{ipaProfile:'clippyfirst-korean-broad-v1'}));
 assert.ok(ext.layers.narrow.output_set.some(ipa=>ipa.includes('ɘː')));
 const candidate=ext.layers.narrow.variants.find(v=>v.ipa.includes('ɘː')&&v.evidence_status==='reference-transcription-convention-candidate-only');
 assert.ok(candidate);assert.equal(candidate.selected,false);
});

test('homonymous long-vowel readings remain unselected alternatives in Narrow output_set',()=>{
 for(const [word,expected] of [['깨다','k͈ɛː.da'],['전철','tɕʌːn.tɕʰʌl'],['전사','tɕʌːn.sʰa']]){
  const ext=buildExtendedIpaResult(word,engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'}));
  assert.ok(ext.layers.narrow.output_set.includes(expected),word);
  const v=ext.layers.narrow.variants.find(x=>x.ipa===expected&&x.evidence_status==='dictionary-attested-lexical-pronunciation-variant-only');
  assert.ok(v,word);assert.equal(v.selected,false);
 }
});


test('NIKL multiple pronunciations remain in Narrow output_set',()=>{
 for(const [word,marker] of [['한계','ɡe'],['파괴되다','ɡwe'],['자외선','we'],['회견','ɸwe']]){
  const ext=buildExtendedIpaResult(word,engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'}));
  assert.ok(ext.layers.narrow.output_set.some(ipa=>ipa.includes(marker)&&ipa.includes('ː')),word);
 }
});

test('word-initial ㅎ + ㅘ exposes optional [ɸwa] in Narrow output_set',()=>{
 for(const word of ['화면','환승하다']){
  const ext=buildExtendedIpaResult(word,engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'}));
  assert.ok(ext.layers.narrow.output_set.some(ipa=>ipa.includes('ɸwa')),word);
  const v=ext.layers.narrow.variants.find(x=>x.ipa.includes('ɸwa')&&x.evidence_status==='source-scoped-word-initial-rounded-vowel-allophone');
  assert.ok(v,word);assert.equal(v.selected,false);
 }
});


test('NIKL-listed 면역[며ː녁] contributes a lexical long-vowel Narrow realization',()=>{
 const broad=engine.convert('면역',{ipaProfile:'clippyfirst-korean-broad-v1'});
 assert.equal(broad.surfaceHangul,'며녁');
 assert.ok(broad.ipa.includes('ː'));
 const ext=buildExtendedIpaResult('면역',broad);
 assert.equal(ext.layers.narrow.ipa,'mjʌː.ɲjʌk');
 assert.ok(ext.layers.narrow.output_set.includes('mjɘː.ɲjʌ̹k̚'));
 assert.ok(ext.layers.narrow.output_set.includes('mjʌː.ɲjʌk'));
 const release=ext.layers.narrow.variants.find(v=>v.ipa==='mjʌː.ɲjʌk̚'&&v.evidence_status==='source-scoped-release-variation-candidate-only');
 assert.ok(release);assert.equal(release.selected,false);
 const composed=ext.layers.narrow.variants.find(v=>v.ipa==='mjɘː.ɲjʌ̹k̚');
 assert.ok(composed);
 assert.ok(composed.evidence_refs.some(ref=>ref.includes('10.1017/S0025100300004758')));
 assert.ok(composed.evidence_refs.includes('https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=54865&nation=eng'));
 assert.ok(composed.evidence_refs.includes('SRC-SIGMORPHON-2021-KO'));
 assert.ok(composed.environment.includes('word-final coda'));
 assert.ok(composed.composed_from_variant_ids.includes(release.id));
 assert.equal(broad.ukrainian,'');
});


test('NIKL lexical long-vowel readings for 반역자 and 반영하다 compose into Narrow Exact candidates',()=>{
 const traitor=engine.convert('반역자',{ipaProfile:'clippyfirst-korean-broad-v1'});
 assert.equal(traitor.surfaceHangul,'바녁짜');assert.ok(traitor.ipa.includes('ː'));
 const traitorNarrow=buildExtendedIpaResult('반역자',traitor).layers.narrow;
 assert.ok(traitorNarrow.output_set.includes('pa̠ː.ɲjʌ̹k̚.tɕ͈a̠'));
 const traitorCandidate=traitorNarrow.variants.find(v=>v.ipa==='pa̠ː.ɲjʌ̹k̚.tɕ͈a̠');
 assert.ok(traitorCandidate.evidence_refs.includes('https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=57163&nation=eng'));
 const reflect=engine.convert('반영하다',{ipaProfile:'clippyfirst-korean-broad-v1'});
 assert.equal(reflect.surfaceHangul,'바녕하다');assert.ok(reflect.ipa.includes('ː'));
 const reflectNarrow=buildExtendedIpaResult('반영하다',reflect).layers.narrow;
 assert.ok(reflectNarrow.output_set.includes('pa̠ː.ɲjʌ̹ŋ.ɦa̠.da̠'));
 const reflectCandidate=reflectNarrow.variants.find(v=>v.ipa==='pa̠ː.ɲjʌ̹ŋ.ɦa̠.da̠');
 assert.ok(reflectCandidate.evidence_refs.includes('https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=15848&nation=eng'));
 assert.equal(traitor.ukrainian,'');assert.equal(reflect.ukrainian,'');
});

test('NIKL exact lexical length entries are present in Browser Narrow and not generalized',()=>{
 for(const [word,surface,needsReferenceCandidate,ukrainian] of [
  ['벌이다','버리다',true,'поріда'],['연예인','여녜인',true,'йонєін'],['정리하다','정니하다',true,'чоннігада'],
  ['대한민국','대한민국',false,''],['다하다','다하다',false,null],['대형','대형',false,null],['돌다','돌다',false,null],['매번','매번',false,null],['말씀하다','말씀하다',false,null],['항로','항노',false,'ганно'],['전략','절략',true,'чолляк']
 ]){
  const broad=engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'});
  assert.equal(broad.surfaceHangul,surface,word);
  assert.ok(broad.ipa.includes('ː'),word);
  const ext=buildExtendedIpaResult(word,broad);
  assert.ok(ext.layers.narrow.output_set.some(ipa=>ipa.includes('ː')),word);
  if(ukrainian!==null) assert.equal(broad.ukrainian,ukrainian,word);
  if(needsReferenceCandidate){
   const candidate=ext.layers.narrow.variants.find(v=>v.ipa.includes('ɘː')&&v.evidence_status==='reference-transcription-convention-candidate-only');
   assert.ok(candidate,word);assert.equal(candidate.selected,false);
  }
 }
});

test('repeated coda-n palatalization sites compose coherently across one eojeol',()=>{
 const compact=ipa=>ipa.replaceAll('.','').replaceAll('͡','');
 const fridge=buildExtendedIpaResult('전자레인지',engine.convert('전자레인지',{ipaProfile:'clippyfirst-korean-broad-v1'})).layers.narrow;
 const fridgeTarget='tɕʌ̹ɲdʑa̠ɾe̞iɲdʑi';
 assert.ok(fridge.output_set.some(ipa=>compact(ipa)===fridgeTarget));
 const fridgeCandidate=fridge.variants.find(v=>compact(v.ipa)===fridgeTarget);
 assert.ok(fridgeCandidate);assert.equal(fridgeCandidate.selected,false);
 assert.ok(fridgeCandidate.component_evidence_statuses.includes('secondary-description-candidate-only'));
 assert.ok(fridgeCandidate.component_evidence_statuses.includes('reference-transcription-convention-candidate-only'));
});

test('NIKL long ㅠ in 유사성 remains an unselected lexical alternative',()=>{
 const broad=engine.convert('유사성',{ipaProfile:'clippyfirst-korean-broad-v1'});
 assert.ok(!broad.ipa.includes('ː'));
 const narrow=buildExtendedIpaResult('유사성',broad).layers.narrow;
 assert.ok(narrow.output_set.includes('juː.sʰa.s͈ʌŋ')||narrow.output_set.some(ipa=>ipa.includes('juː')&&ipa.includes('s͈ʌŋ')));
 const candidate=narrow.variants.find(v=>v.ipa.includes('juː')&&v.evidence_status==='dictionary-attested-lexical-pronunciation-variant-only');
 assert.ok(candidate);assert.equal(candidate.selected,false);
});

test('NIKL Q&A lexical length enters Narrow Exact as an unselected sense-scoped alternative',()=>{
 const broad=engine.convert('개장',{ipaProfile:'clippyfirst-korean-broad-v1'});
 assert.ok(!broad.ipa.includes('ː'));
 const narrow=buildExtendedIpaResult('개장',broad).layers.narrow;
 assert.ok(narrow.output_set.includes('kɛː.dʑaŋ'));
 const candidate=narrow.variants.find(v=>v.ipa==='kɛː.dʑaŋ'&&v.evidence_status==='dictionary-attested-lexical-pronunciation-variant-only');
 assert.ok(candidate);assert.equal(candidate.selected,false);
});

test('NIKL lexical long vowels are exact-word scoped in Browser Narrow',()=>{
 for(const word of ['대한민국','다하다','대형','돌다','매번','말씀하다','항로']){
  const result=engine.convert(word);
  const syllables=result.ipa.split('.');
  assert.ok(syllables[0].includes('ː'),word);
  assert.ok(syllables.slice(1).every(syllable=>!syllable.includes('ː')),word);
 }
 assert.ok(!engine.convert('개장').ipa.includes('ː'));
});

test('unadjudicated WikiPron optional-length entries do not create generic [ɘː] rules',()=>{
 for(const word of [
  '건축학','경마','권총','널빤지','명령','명명','범어','변화하다','별자리','서사시',
  '서식지','섣달','성감','성체','성탄절','어학','연골','염세관','영원하다',
  '전어','정석','처녀성','천식'
 ]){
  const ext=buildExtendedIpaResult(word,engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'}));
  assert.ok(!ext.layers.narrow.output_set.some(ipa=>ipa.includes('ɘː')),word);
 }
});


test('lexical [ɘː] composes with a reference vowel-quality mark inside Narrow Exact',()=>{
 const broad=engine.convert('전략',{ipaProfile:'clippyfirst-korean-broad-v1'});
 const result=buildExtendedIpaResult('전략',broad);
 assert.ok(result.layers.narrow.output_set.some(ipa=>ipa.replaceAll('.','')==='tɕɘːʎʎja̠k̚'));
});
,()=>{
 const compact=ipa=>ipa.replaceAll('.','').replaceAll('͡','');
 const fridge=buildExtendedIpaResult('전자레인지',engine.convert('전자레인지',{ipaProfile:'clippyfirst-korean-broad-v1'})).layers.narrow;
 const fridgeTarget='tɕʌ̹ɲdʑa̠ɾe̞iɲdʑi';
 assert.ok(fridge.output_set.some(ipa=>compact(ipa)===fridgeTarget));
 const fridgeCandidate=fridge.variants.find(v=>compact(v.ipa)===fridgeTarget);
 assert.ok(fridgeCandidate);assert.equal(fridgeCandidate.selected,false);
 assert.ok(fridgeCandidate.component_evidence_statuses.includes('secondary-description-candidate-only'));
 assert.ok(fridgeCandidate.component_evidence_statuses.includes('reference-transcription-convention-candidate-only'));
});

test('NIKL long ㅠ in 유사성 remains an unselected lexical alternative',()=>{
 const broad=engine.convert('유사성',{ipaProfile:'clippyfirst-korean-broad-v1'});
 assert.ok(!broad.ipa.includes('ː'));
 const narrow=buildExtendedIpaResult('유사성',broad).layers.narrow;
 assert.ok(narrow.output_set.includes('juː.sʰa.s͈ʌŋ')||narrow.output_set.some(ipa=>ipa.includes('juː')&&ipa.includes('s͈ʌŋ')));
 const candidate=narrow.variants.find(v=>v.ipa.includes('juː')&&v.evidence_status==='dictionary-attested-lexical-pronunciation-variant-only');
 assert.ok(candidate);assert.equal(candidate.selected,false);
});

test('NIKL Q&A lexical length enters Narrow Exact as an unselected sense-scoped alternative',()=>{
 const broad=engine.convert('개장',{ipaProfile:'clippyfirst-korean-broad-v1'});
 assert.ok(!broad.ipa.includes('ː'));
 const narrow=buildExtendedIpaResult('개장',broad).layers.narrow;
 assert.ok(narrow.output_set.includes('kɛː.dʑaŋ'));
 const candidate=narrow.variants.find(v=>v.ipa==='kɛː.dʑaŋ'&&v.evidence_status==='dictionary-attested-lexical-pronunciation-variant-only');
 assert.ok(candidate);assert.equal(candidate.selected,false);
});

test('NIKL lexical long vowels are exact-word scoped in Browser Narrow',()=>{
 for(const word of ['대한민국','다하다','대형','돌다','매번','말씀하다','항로']){
  const result=engine.convert(word);
  const syllables=result.ipa.split('.');
  assert.ok(syllables[0].includes('ː'),word);
  assert.ok(syllables.slice(1).every(syllable=>!syllable.includes('ː')),word);
 }
 assert.ok(!engine.convert('개장').ipa.includes('ː'));
});

test('unadjudicated WikiPron optional-length entries do not create generic [ɘː] rules',()=>{
 for(const word of [
  '건축학','경마','권총','널빤지','명령','명명','범어','변화하다','별자리','서사시',
  '서식지','섣달','성감','성체','성탄절','어학','연골','염세관','영원하다',
  '전어','정석','처녀성','천식'
 ]){
  const ext=buildExtendedIpaResult(word,engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'}));
  assert.ok(!ext.layers.narrow.output_set.some(ipa=>ipa.includes('ɘː')),word);
 }
});


test('lexical [ɘː] composes with a reference vowel-quality mark inside Narrow Exact',()=>{
 const broad=engine.convert('전략',{ipaProfile:'clippyfirst-korean-broad-v1'});
 const result=buildExtendedIpaResult('전략',broad);
 assert.ok(result.layers.narrow.output_set.some(ipa=>ipa.replaceAll('.','')==='tɕɘːʎʎja̠k̚'));
});
