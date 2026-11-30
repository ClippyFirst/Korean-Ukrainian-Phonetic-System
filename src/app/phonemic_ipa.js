/**
 * Browser adapter for the separately versioned Surface Phonemic IPA layer.
 *
 * Rule application is delegated to the existing browser NIKL contextual rule
 * engine. This module owns only the phonemic inventory/typed serialization;
 * it does not use the browser's allophonic IPA renderer.
 */
import { decompose, FINAL_REPRESENTATIVE, COMPLEX } from './engine_shared.js';
import { applyContextualRules } from './engine_rules_ctx.js';

export const SURFACE_PHONEMIC_PROFILE_ID = 'korean-surface-phonemic-ipa-v1';

const CONSONANT_IPA = {
  'ㄱ':'k','ㄲ':'k͈','ㄴ':'n','ㄷ':'t','ㄸ':'t͈','ㄹ':'ɾ','ㅁ':'m',
  'ㅂ':'p','ㅃ':'p͈','ㅅ':'s','ㅆ':'s͈','ㅇ':'ŋ','ㅈ':'tɕ','ㅉ':'tɕ͈',
  'ㅊ':'tɕʰ','ㅋ':'kʰ','ㅌ':'tʰ','ㅍ':'pʰ','ㅎ':'h'
};
const VOWEL_IPA = {
  'ㅏ':['a'],'ㅐ':['ɛ'],'ㅑ':['ja'],'ㅒ':['jɛ'],'ㅓ':['ʌ'],'ㅔ':['e'],
  'ㅕ':['jʌ'],'ㅖ':['je'],'ㅗ':['o'],'ㅘ':['wa'],'ㅙ':['wɛ'],'ㅚ':['ø','we'],
  'ㅛ':['jo'],'ㅜ':['u'],'ㅝ':['wʌ'],'ㅞ':['we'],'ㅟ':['y','wi'],'ㅠ':['ju'],
  'ㅡ':['ɯ'],'ㅢ':['ɰi','ɯi'],'ㅣ':['i']
};
const CODA_COMPONENTS = {
  'ㄳ':['ㄱ','ㅅ'],'ㄵ':['ㄴ','ㅈ'],'ㄶ':['ㄴ','ㅎ'],'ㄺ':['ㄹ','ㄱ'],
  'ㄻ':['ㄹ','ㅁ'],'ㄼ':['ㄹ','ㅂ'],'ㄽ':['ㄹ','ㅅ'],'ㄾ':['ㄹ','ㅌ'],
  'ㄿ':['ㄹ','ㅍ'],'ㅀ':['ㄹ','ㅎ'],'ㅄ':['ㅂ','ㅅ']
};
const LEXICAL_LENGTH = {
  '유사성': { syllableIndex: 0, sourceRef: 'NIKL-BASIC-DICTIONARY-70710' },
  '미닫이': { syllableIndex: 0, sourceRef: 'NIKL-ONLINE-QNA-313717' }
};

const RULE_ID_BY_NAME = {
  'nasal-assimilation':'R005',
  'liquid-assimilation':'R006',
  'h-aspiration':'R004',
  'h-aspiration-plus-palatalization':'R004',
  'h-deletion-§12(4)-exact-form':'R003',
  'h-deletion':'R003',
  'palatalization-§17-exact-form':'R007',
  'tensification':'R008',
  'lexical-fortition-exact-dictionary-form':'R008',
  'stem-n-m-fortition-§24':'R010',
  'stem-lb-lt-fortition-§25-exact-form':'R011',
  'sino-korean-rieul-fortition-§26-exact-form':'R012',
  'adnominal-l-fortition-§27-attested-l-ge':'R013',
  'adnominal-r-fortition-§27-exact-form':'R013',
  'adnominal-r-fortition-§27':'R013',
  'compound-fortition-§28-exact-form':'R014',
  'saisiot-pronunciation-§30-exact-form':'R015',
  'rieul-giyeok-exception-§11-exact-form':'R016',
  'n-insertion-§29-exact-word':'R009',
  'phrase-n-insertion-§29':'R009',
  'liaison-exact-form-formal':'R002',
  'complex-coda-liaison-exact-form-formal':'R002',
  'substantive-liaison-§15-exact-form':'R002',
  'complex-coda-substantive-liaison-§15-exact-form':'R002',
  'complex-coda-liaison-requires-morphology':'R002',
  'substantive-morpheme-liaison-requires-morphology':'R002',
  'cross-word-vowel-liaison-requires-morphology':'R002',
  'complex-coda-h-aspiration-exact-form':'R004',
  'complex-coda-h-aspiration-requires-morphology':'R004',
  'h-deletion-requires-morphology':'R003',
  'palatalization-requires-lexical-morphology':'R007',
  'saisiot-n-insertion-§30(3)-requires-lexical-compound':'R015',
  'rieul-giyeok-exception-requires-morphology':'R016',
  'h-coda-sibilant-fortition':'R008',
  'complex-coda-liaison':'R002',
  'liaison':'R002'
};
const RULE_ID_BY_FLAG = {
  '__palatalizationUnlicensed':'R007', '__hDeletionUnlicensed':'R003',
  '__saisiotInsertionUnlicensed':'R015', '__crossWordLiaisonUnlicensed':'R002',
  '__complexLiaisonUnlicensed':'R002', '__complexHAspirationUnlicensed':'R004',
  '__substantiveLiaisonUnlicensed':'R002', '__rieulGiyeokUnlicensed':'R016'
};

const UNRESOLVED_FLAGS = [
  '__palatalizationUnlicensed','__hDeletionUnlicensed',
  '__saisiotInsertionUnlicensed','__crossWordLiaisonUnlicensed',
  '__complexLiaisonUnlicensed','__complexHAspirationUnlicensed',
  '__substantiveLiaisonUnlicensed','__rieulGiyeokUnlicensed'
];

function segment({id,symbol,phonemeId,sourceJamo,sourceSpan,syllableIndex,role,provenance,features={},alternatives=[]}){
  return {
    segment_id:id, symbol, phoneme_id:phonemeId, features,
    source_jamo:sourceJamo, source_span:sourceSpan,
    syllable_index:syllableIndex, role, provenance, alternatives
  };
}
function syllableSegments(unit,index,sourceIndex,originalCoda,sourceOnset,layer,nextResyllabified=false){
  const span=[sourceIndex,sourceIndex+1], out=[];
  if(unit.onset!=='ㅇ'){
    const changed=unit.onset!==sourceOnset;
    const moved=Boolean(unit.__liaison)&&changed;
    out.push(segment({
      id:`s${index}:onset`,symbol:CONSONANT_IPA[unit.onset],
      phonemeId:`ko.consonant.${unit.onset}`,
      sourceJamo:moved?originalCoda:sourceOnset,
      sourceSpan:moved&&index>0?[sourceIndex-1,sourceIndex]:span,
      syllableIndex:index,role:'onset',
      features:{
        segment_class:'consonant',syllable_role:'onset',
        ...(moved && (CODA_COMPONENTS[originalCoda]||[]).length>1
          ? {source_component_jamo:CODA_COMPONENTS[originalCoda][1]} : {})
      },
      provenance:changed?'ordered-nikl-rule-transducer-v1':'hangul-structural-jamo-map-v1'
    }));
  }
  const candidates=VOWEL_IPA[unit.vowel]||[];
  const long=LEXICAL_LENGTH[unit.wordForm]?.syllableIndex===index;
  const vowel=candidates.length===1?candidates[0]:null;
  const symbol=vowel;
  const features={segment_class:'vowel',syllable_role:'nucleus'};
  if(long){
    features.length='long';
    features.length_source=LEXICAL_LENGTH[unit.wordForm].sourceRef;
  }
  out.push(segment({
    id:`s${index}:nucleus`,symbol,
    phonemeId:`ko.vowel.${unit.vowel}`,features,
    sourceJamo:unit.sourceVowel,sourceSpan:span,syllableIndex:index,
    role:'nucleus',provenance:long?'nikl-normative-phonemic-length-v1':'hangul-structural-jamo-map-v1',
    alternatives:candidates.length>1?candidates:[]
  }));
  const coda=layer==='underlying'?CODA_COMPONENTS[unit.sourceCoda]|| (unit.sourceCoda?[unit.sourceCoda]:[]):(
    unit.coda?[FINAL_REPRESENTATIVE[unit.coda]||unit.coda]:[]
  );
  coda.forEach((jamo,part)=>{
    const sourceComponents=CODA_COMPONENTS[unit.sourceCoda]|| (unit.sourceCoda?[unit.sourceCoda]:[]);
    const componentFeature=layer==='surface' && sourceComponents.length>1
      && nextResyllabified && part===0
      ? {source_component_jamo:sourceComponents[0]} : {};
    out.push(segment({
      id:`s${index}:coda:${part}`,symbol:CONSONANT_IPA[jamo],
      phonemeId:`ko.consonant.${jamo}`,
      features:{segment_class:'consonant',syllable_role:'coda',...componentFeature},
      sourceJamo:layer==='underlying'?jamo:(unit.sourceCoda||jamo),sourceSpan:span,syllableIndex:index,
      role:'coda',provenance:layer==='underlying'
        ?'hangul-structural-jamo-map-v1'
        :((unit.coda!==unit.sourceCoda || jamo!==unit.coda)?'ordered-nikl-rule-transducer-v1':'hangul-structural-jamo-map-v1')
    }));
  });
  return out;
}
function renderSegments(segments,wordBoundaries){
  if(segments.some(item=>item.symbol===null))return null;
  const grouped=new Map();
  for(const item of segments){
    if(!grouped.has(item.syllable_index))grouped.set(item.syllable_index,[]);
    const lengthMark=item.role==='nucleus' && item.features?.length==='long'?'ː':'';
    grouped.get(item.syllable_index).push(item.symbol+lengthMark);
  }
  const indices=[...grouped.keys()].sort((a,b)=>a-b);
  return indices.map((index,position)=>{
    const separator=position===0?'':(wordBoundaries.includes(index)?' ':'.');
    return separator+grouped.get(index).join('');
  }).join('');
}

export function phonemicizeBrowser(text){
  if(typeof text!=='string')throw new TypeError('Korean input must be a string');
  if(!/[가-힣]/u.test(text))throw new TypeError('input must contain at least one precomposed Hangul syllable');
  const chars=[...text];
  const units=chars.map((char,index)=>{
    const d=decompose(char);
    if(d)return {type:'hangul',...d,sourceOnset:d.onset,sourceVowel:d.vowel,sourceCoda:d.coda,sourceIndex:index};
    if(/\s/u.test(char))return {type:'literal',char};
    throw new TypeError(`unsupported non-Hangul character at index ${index}: ${char}`);
  });
  const hangul=units.filter(unit=>unit.type==='hangul');
  const wordBoundaries=[];
  let syllableIndex=0;
  for(let i=0;i<units.length;i++){
    const unit=units[i];
    if(unit.type!=='hangul')continue;
    unit.syllableIndex=syllableIndex++;
    let start=i;
    while(start>0&&units[start-1].type==='hangul')start--;
    let end=i+1;
    while(end<units.length&&units[end].type==='hangul')end++;
    unit.wordForm=units.slice(start,end).map(x=>x.char).join('');
    if(i===end-1&&end<units.length)wordBoundaries.push(syllableIndex);
  }
  const underlyingUnits=units.map(unit=>({...unit}));
  const ruleSets=applyContextualRules(units,text,{morphologyMode:'strict'});
  const original=underlyingUnits.filter(unit=>unit.type==='hangul');
  const current=units.filter(unit=>unit.type==='hangul');
  const underlyingSegments=[];
  const surfaceSegments=[];
  const ruleTrace=[];
  let unresolved=false;
  let ambiguous=false;
  for(let i=0;i<current.length;i++){
    const unit=current[i];
    const previous=current[i-1];
    if(previous && previous.wordForm===unit.wordForm && previous.coda && unit.onset==='ㅇ' && ['ㅣ','ㅑ','ㅕ','ㅛ','ㅠ','ㅖ','ㅒ'].includes(unit.vowel)){
      unresolved=true;
      ruleTrace.push({rule_id:'R009',source_rule:'n-insertion-context-requires-exact-word-license',syllable_index:i-1,status:'unresolved-no-approved-license'});
    }
  }
  for(let i=0;i<current.length;i++){
    const unit=current[i], source=original[i];
    if(UNRESOLVED_FLAGS.some(flag=>unit[flag])){
      unresolved=true;
      UNRESOLVED_FLAGS.forEach(flag=>{if(unit[flag])ruleTrace.push({rule_id:RULE_ID_BY_FLAG[flag]||'UNRESOLVED',source_rule:flag,syllable_index:i,status:'unresolved-no-approved-license'});});
    }
    const base=syllableSegments({
      ...source,wordForm:unit.wordForm,sourceVowel:source.vowel,sourceCoda:source.coda,
      coda:source.coda,onset:source.onset,vowel:source.vowel
    },i,source.sourceIndex,source.coda,source.onset,'underlying');
    const surface=syllableSegments({
      ...unit,wordForm:unit.wordForm,sourceVowel:source.vowel,sourceCoda:source.coda
    },i,source.sourceIndex,(unit.__liaison&&i>0)?original[i-1].coda:source.coda,source.onset,'surface',Boolean(current[i+1]?.__liaison));
    underlyingSegments.push(...base);
    surfaceSegments.push(...surface);
    if(surface.some(item=>item.symbol===null))ambiguous=true;
    for(const rule of ruleSets[unit.sourceIndex]||[]){
      ruleTrace.push({rule_id:RULE_ID_BY_NAME[rule]||rule,source_rule:rule,syllable_index:i,changed:true,status:'applied'});
    }
    if(unit.coda && (FINAL_REPRESENTATIVE[unit.coda]||unit.coda)!==unit.coda){
      ruleTrace.push({rule_id:'R001',source_rule:'final-coda-neutralization',syllable_index:i,changed:true,status:'applied'});
    }
  }
  const status=unresolved?'unresolved':ambiguous?'ambiguous':'resolved';
  const underlying=renderSegments(underlyingSegments,wordBoundaries);
  const surface=status==='resolved'?renderSegments(surfaceSegments,wordBoundaries):null;
  return {
    input:text,profile_id:SURFACE_PHONEMIC_PROFILE_ID,
    underlying_profile_id:'korean-underlying-phonemic-grapheme-v1',status,
    underlying_phonemic:underlying,surface_phonemic:surface,
    underlying_segments:underlyingSegments,surface_segments:surfaceSegments,
    morphology:{status:'not_provided',morphemes:[],hypotheses:[]},
    rules:ruleTrace,unresolved_reasons:ruleTrace.filter(x=>x.status==='unresolved-no-approved-license'),
    word_boundaries:wordBoundaries,
    alternatives:surfaceSegments.filter(item=>item.alternatives.length>0)
  };
}
