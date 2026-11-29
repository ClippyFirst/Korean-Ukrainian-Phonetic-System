import test from 'node:test';
import assert from 'node:assert/strict';
import { createBrowserKozakKimEngine } from '../scripts/benchmark_kozak_kim_browser.mjs';
import { buildExtendedIpaResult } from '../src/app/extended_ipa.js';
const engine=createBrowserKozakKimEngine();
test('NIKL lexical length is preserved in Narrow and dictionary alternatives enter Narrow output_set',()=>{
 const words=["가능","감칠맛","강사","강수량","개념","개인","건물","게양","계획","고시원","관목","광고","교구","교도소","교회","내지","고약하다","경찰관","까다롭다","맴돌다","다하다","돌다","대형","말씀하다","매번","매달","냉면","맹렬하다","된소리","낭독","돼지고기"];
 for(const word of words){const broad=engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'});const ext=buildExtendedIpaResult(word,broad);assert.ok(ext.layers.narrow.ipa.includes('ː'),word);assert.ok(ext.layers.narrow.output_set.some(v=>v.includes('ː')),word);assert.equal(broad.ukrainian,'',word);}
 for(const [word,expected] of [['계획','keː.ɦwek̚'],['교회','kjoː.ɦwe'],['된소리','tweːn.sʰo.ɾi']]){const ext=buildExtendedIpaResult(word,engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'}));assert.ok(ext.layers.narrow.output_set.includes(expected),word);const v=ext.layers.narrow.variants.find(x=>x.ipa===expected&&x.evidence_status==='dictionary-attested-lexical-pronunciation-variant-only');assert.ok(v,word);assert.equal(v.selected,false);assert.equal(v.evidence_status,'dictionary-attested-lexical-pronunciation-variant-only');}
});


test('Narrow output_set includes independently composable reference vowel-quality notation candidates',()=>{
 for(const [word,mark] of [['가능','a̠'],['가볍다','ʌ̹'],['가오','o̞'],['에에','e̞']]){
  const ext=buildExtendedIpaResult(word,engine.convert(word,{ipaProfile:'clippyfirst-korean-broad-v1'}));
  assert.ok(ext.layers.narrow.output_set.some(ipa=>ipa.includes(mark)),word+': missing '+mark+' candidate');
  assert.ok(ext.layers.narrow.variants.some(v=>v.evidence_status==='reference-transcription-convention-candidate-only'&&v.ipa.includes(mark)),word+': candidate provenance missing');
 }
});
