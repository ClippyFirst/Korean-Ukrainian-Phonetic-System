import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createEngine } from '../src/app/engine.js';
import { convertText } from '../src/app/engine_convert.js';
import { createMap } from '../src/app/engine_shared.js';
import { renderSuperSoftCandidate } from '../src/app/super_soft_annotation.js';
import { traceIpaMappingDetailed } from '../src/app/engine_ipa.js';

const canonical=readFileSync(new URL('../data/korean/canonical_correspondence.csv',import.meta.url),'utf8');
const lexical=readFileSync(new URL('../data/korean/lexical_pronunciations.csv',import.meta.url),'utf8');
const engine=createEngine(canonical,lexical);
const graphemeEngine=createEngine(canonical,'');
const canonicalMap=createMap(canonical);
const STRICT={morphologyMode:'strict'};
const SOFT={morphologyMode:'soft'};


test('Soft marks only low-confidence IPA-derived Ukrainian spans with square brackets',()=>{
  const trace=[
    {source:'가',status:'canonical',output:'ка',confidence:'ungraded'},
    {source:'값',status:'super-soft-orthographic-fallback',output:'кап',confidence:'low'},
    {source:'이',status:'canonical',output:'і',confidence:'ungraded'},
    {source:'잇',status:'lexical-review',candidateOutput:'іт',candidateStatus:'provisional'},
    {source:' ',status:'literal',output:' '}
  ];
  assert.equal(renderSuperSoftCandidate(trace,'unused-fallback'),'ка[кап]і[іт] ');
});

test('Soft uncertainty markup follows actual trace confidence without mutating engine output',()=>{
  const source='짧은소리의';
  const result=engine.convert(source,SOFT);
  const original=result.candidate_ukrainian;
  const display=renderSuperSoftCandidate(result.trace,original);
  assert.equal(result.candidate_ukrainian,original,'the underlying IPA-derived candidate remains unchanged');
  assert.ok(display.includes('[')&&display.includes(']'),'at least one low-confidence trace span must be bracketed');
  assert.equal(display.replace(/\[[^\]]*\]/gu,'').length>0,true,'confident portions remain unbracketed');
  assert.equal(display, result.trace.map(item=>{
    const value=String(item.candidateOutput??item.output??'');
    const uncertain=item.confidence==='low'||item.uncertainty?.confidence==='low'||
      ['super-soft-orthographic-fallback','super-soft-practical-heuristic','super-soft-morphology-heuristic','lexical-review'].includes(item.status)||
      item.candidateStatus==='provisional'||item.targetStatus==='provisional'||
      item.targetReason==='provisional_mapping_requires_review';
    return value?(uncertain?'['+value+']':value):'';
  }).join(''));
});

test('Soft returns IPA and an IPA-adapted Ukrainian candidate for all 11,172 modern Hangul syllables',()=>{
  const syllables=Array.from({length:11172},(_,i)=>String.fromCodePoint(0xAC00+i));
  // Spaces deliberately isolate each syllable: this is an exhaustive grapheme
  // inventory/adapter test, not a claim about connected-speech morphology.
  const source=syllables.join(' ');
  const result=engine.convert(source,SOFT);
  const candidate=result.ukrainian||result.candidate_ukrainian||'';
  assert.equal(result.coverage?.scope,'modern-hangul-syllable-blocks');
  assert.equal(result.coverage?.input_total,11172);
  assert.equal(result.coverage?.input_covered,11172);
  assert.equal(result.coverage?.input_uncovered,0);
  assert.equal(result.coverage?.input_coverage,1);
  assert.equal(result.coverage?.trace_coverage,1);
  assert.equal(result.coverage?.complete,true);
  assert.ok(result.ipa.length>0,'every syllable must yield IPA or typed IPA fallback');
  assert.ok(candidate.length>0,'every syllable must yield an IPA-adapted Ukrainian candidate');
  assert.doesNotMatch(result.ipa,/[가-힣ㄱ-ㅎㅏ-ㅣ]/u,'source Hangul/Jamo must never leak into IPA');
  assert.doesNotMatch(candidate,/[가-힣ㄱ-ㅎㅏ-ㅣ⟦⟧]/u,'candidate must be Ukrainian output, not source passthrough or placeholder');
  const syllableTrace=result.trace.filter(item=>item.source&&/^[가-힣]$/u.test(item.source));
  assert.equal(syllableTrace.length,11172);
  assert.ok(syllableTrace.every(item=>item.ipa&&item.targetMappings?.length));
  for(const item of syllableTrace){
    assert.equal(item.phoneticResultType,'orthographic-phonemic-fallback');
    assert.equal(item.confidence,'low');
    assert.ok((item.rules||[]).includes('super-soft-grapheme-ipa-fallback'));
    assert.ok(!(item.rules||[]).some(rule=>/assimilation|palatalization|fortition|tensification|liaison/u.test(rule)));
    const mapped=traceIpaMappingDetailed(item.ipa);
    assert.equal(mapped.unknown,'',item.source+': every Super-soft IPA sequence must map through the target table');
    assert.ok(mapped.tokens.length>0,item.source+': IPA must yield inspectable target tokens');
    assert.deepEqual(
      item.targetMappings.map(token=>token.mapping_id),
      mapped.tokens.map(token=>token.mapping_id),
      item.source+': trace mapping IDs must match the IPA-only target renderer'
    );
    assert.ok(mapped.tokens.every(token=>['canonical_correspondence','ipa_target_overrides'].includes(token.mapping_source)));
  }
  const display=renderSuperSoftCandidate(result.trace,result.candidate_ukrainian);
  assert.equal((display.match(/\[/gu)||[]).length,11172,'every grapheme-derived syllable must be visibly marked low-confidence');
  assert.equal((display.match(/\]/gu)||[]).length,11172);
});

test('Soft keeps provisional lexical target adaptation in the candidate channel',()=>{
  const result=engine.convert('베갯잇',SOFT);
  assert.equal(result.target_status,'provisional');
  assert.equal(result.ukrainian,'');
  assert.ok(result.candidate_ukrainian);
  assert.equal(result.candidate_status,'provisional');
  assert.ok(result.trace.every(item=>item.output===''||item.candidateStatus==='provisional'));
});

test('Soft applies the orthographic-phonemic fallback to unresolved §30 saisiot insertion',()=>{
  const source='베갯잇';
  // Bypass the exact lexical hit deliberately to exercise the lower-priority
  // fallback tier. The public engine still prefers its source-backed lexicon.
  const strict=convertText(source,canonicalMap,new Map(),true,{...STRICT,preserveUnresolvedSource:true});
  const result=convertText(source,canonicalMap,new Map(),true,{...SOFT,preserveUnresolvedSource:true});
  assert.equal(strict.status,'unresolved','strict mode remains fail-closed');
  assert.equal(strict.ukrainian,'','strict mode must not change');
  assert.equal(result.status,'super-soft-orthographic-fallback');
    assert.ok(result.ipa,'fallback retains a complete inspectable IPA string');
  assert.ok(result.candidate_ukrainian,'fallback exposes a complete Ukrainian candidate');
  assert.equal(result.candidate_status,'super-soft-low-confidence');
  const fallbacks=result.trace.filter(item=>item.status==='super-soft-orthographic-fallback');
  assert.ok(fallbacks.length>0);
  assert.ok(fallbacks.every(item=>item.phoneticResultType==='orthographic-phonemic-fallback'&&item.confidence==='low'));
  assert.ok(fallbacks.every(item=>item.unresolvedMorphologyFlags.length>0&&item.uncertainty?.kind==='unresolved-morphology'));
  assert.ok(fallbacks.every(item=>(item.rules||[]).includes('super-soft-orthographic-fallback')));
  assert.ok(fallbacks.every(item=>{
    const mapped=traceIpaMappingDetailed(item.ipa);
    return mapped.unknown===''&&mapped.tokens.length>0&&
      mapped.tokens.every(token=>token.mapping_source==='canonical_correspondence'||token.mapping_source==='ipa_target_overrides')&&
      item.targetMappings.map(token=>token.mapping_id).join('|')===mapped.tokens.map(token=>token.mapping_id).join('|');
  }), 'fallback IPA must pass through the canonical IPA target correspondence table');
  assert.ok(!fallbacks.some(item=>(item.rules||[]).some(rule=>/NIKL|exact-lexical/u.test(rule))));
});

test('Soft exposes practical morphology guesses only as low-confidence candidates',()=>{
  const result=engine.convert('짧은소리의',SOFT);
  assert.equal(result.status,'super-soft-heuristic-coverage');
  assert.equal(result.ukrainian,'');
  assert.ok(result.candidate_ukrainian);
  assert.equal(result.candidate_status,'super-soft-low-confidence');
  const heuristic=result.trace.filter(item=>['super-soft-practical-heuristic','super-soft-morphology-heuristic'].includes(item.status));
  assert.ok(heuristic.length>0);
  assert.ok(heuristic.every(item=>item.confidence==='low'));
});


test('Soft covers every registered strict-mode morphology gap with a candidate',()=>{
  const gaps=['짧은소리의','수많이는','없으니를','없애다에서는','값에서는','밟으니와','싫어도에서는','외곬에를','값있는에서는','히읗을의','벼훑이를','밭이와','붙임'];
  for(const source of gaps){
    const strict=engine.convert(source,STRICT);
    assert.equal(strict.status,'unresolved',source+': strict control must remain fail-closed');
    const result=engine.convert(source,SOFT);
    assert.notEqual(result.status,'unresolved',source+': Soft must not drop the Korean span');
    assert.equal(result.coverage.input_coverage,1,source+': all Hangul syllables must be represented');
    assert.equal(result.coverage.trace_coverage,1,source+': all source spans must be traceable');
    assert.ok(result.coverage.complete,source+': coverage accounting must be complete');
    assert.ok(result.ukrainian||result.candidate_ukrainian,source+': must produce a Ukrainian candidate');
    assert.doesNotMatch(result.ukrainian||result.candidate_ukrainian,/[⟦⟧]/u,source+': no unresolved placeholder may replace a syllable');
  }
});

test('Soft covers the full adversarial NIKL master passage without dropping Hangul',()=>{
  const source=readFileSync(new URL('./fixtures/nikl-all-articles-master-passage-2026-10-22.txt',import.meta.url),'utf8');
  const result=engine.convert(source,SOFT);
  const visible=result.ukrainian||result.candidate_ukrainian||'';
  assert.ok(result.coverage.complete,JSON.stringify(result.coverage));
  assert.equal(result.coverage.input_coverage,1);
  assert.equal(result.coverage.trace_coverage,1);
  assert.ok(visible.length>0);
  assert.doesNotMatch(visible,/[⟦⟧]/u,'no Hangul span may be replaced by unresolved placeholders');
});

test('Soft preserves non-syllabic Jamo and non-Korean literals without inventing IPA',()=>{
  const source='안녕 ㄱ 가 123, 🙂!';
  const result=engine.convert(source,SOFT);
  const target=result.ukrainian||result.candidate_ukrainian||'';
  assert.ok(target.includes('ㄱ'),'standalone compatibility Jamo remains visible');
  assert.ok(target.includes('가'),'decomposed Jamo sequence remains visible');
  assert.ok(target.includes('123, 🙂!'),'digits, punctuation, and emoji remain visible');
  const jamo=result.trace.find(item=>item.source==='ㄱ');
  assert.equal(jamo?.status,'literal-preserved');
  assert.equal(jamo?.ipa,'');
  assert.equal(jamo?.output,'ㄱ');
  assert.ok(result.coverage.complete,'all source spans, including literal spans, must be traceable');
  assert.equal(result.coverage.input_coverage,1);
  const graphemeOnly=graphemeEngine.convert(source,{morphologyMode:'super-soft'});
  assert.ok((graphemeOnly.candidate_ukrainian||'').includes('ㄱ'),'Super-soft preserves standalone Jamo literally');
  assert.ok(graphemeOnly.trace.some(item=>item.source==='ㄱ'&&item.status==='literal-preserved'&&item.ipa===''));
});

test('Soft records exact monotonic UTF-16 source offsets for repeated and mixed Unicode spans',()=>{
  const source='가가🙂, 나 ㄱ 가 123! 가가';
  const result=engine.convert(source,SOFT);
  assert.equal(result.coverage.complete,true,JSON.stringify(result.coverage));
  assert.equal(result.coverage.source_span_uncovered,0);
  assert.deepEqual(result.coverage.untraced_source_offsets,[]);
  let cursor=0;
  for(const item of result.trace){
    assert.ok(Number.isInteger(item.sourceStart),JSON.stringify(item));
    assert.ok(Number.isInteger(item.sourceEnd),JSON.stringify(item));
    assert.ok(item.sourceStart>=cursor,'trace spans must be monotonic and non-overlapping');
    assert.equal(source.slice(item.sourceStart,item.sourceEnd),item.source,'trace offsets must point to the exact source text');
    cursor=item.sourceEnd;
  }
  assert.equal(cursor,source.length,'trace must account for the complete UTF-16 source');
  for(const literal of ['🙂',',',' ','ㄱ','ᄀ','ᅡ','1','2','3','!']){
    const item=result.trace.find(entry=>entry.source===literal&&source.slice(entry.sourceStart,entry.sourceEnd)===literal);
    assert.ok(item,JSON.stringify({literal,trace:result.trace.map(entry=>entry.source)}));
    assert.equal(item.output,literal,'non-Hangul literals and isolated Jamo must remain visible in their own trace span');
  }
});

test('Soft preserves archaic Jamo and malformed Unicode as explicit literal spans',()=>{
  const source='힣 ᄓᅟᇹ\uD800';
  const result=engine.convert(source,SOFT);
  assert.equal(result.coverage.input_total,1);
  assert.equal(result.coverage.input_covered,1);
  assert.equal(result.coverage.input_coverage,1);
  assert.equal(result.coverage.trace_coverage,1);
  assert.equal(result.coverage.complete,true,JSON.stringify(result.coverage));
  for(const literal of ['ᄓ','ᅟ','ᇹ','\uD800']){
    const item=result.trace.find(entry=>entry.source===literal);
    assert.ok(item,JSON.stringify({literal,trace:result.trace.map(entry=>entry.source)}));
    assert.equal(item.status,'literal','archaic Jamo and malformed code units are preserved, not pronounced by guesswork');
    assert.equal(item.output,literal);
    assert.equal(item.ipa,'');
    assert.equal(source.slice(item.sourceStart,item.sourceEnd),literal);
  }
});

test('Soft is opt-in and leaves the strict default unchanged',()=>{
  const input='삶이';
  assert.deepEqual(engine.convert(input),engine.convert(input,STRICT));
  assert.notEqual(engine.convert('짧은소리의',SOFT).status,engine.convert('짧은소리의',STRICT).status);
});

test('service exposes the opt-in control only inside research mode and labels its limitation',()=>{
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  const main=readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  assert.match(html,/id="super-soft-morphology"/u);
  assert.match(main,/description:'Розкладає склади хангиля на графеми, формує IPA й передає його до українського адаптера\. Контекстні правила не вгадуються; це найширше графемне покриття з найнижчою впевненістю\.'/u);
  assert.match(main,/morphologyDescriptions\[Number\(morphologyLevel\?\.value\)\|\|0\]\?\.mode/u);
  assert.match(main,/super-soft-low-confidence/u);
  assert.match(html,/id="morphology-level-guidance"/u);
  assert.match(main,/покриття складів Hangul/iu);
  assert.match(main,/r\.coverage\.input_covered/u);
  assert.match(main,/if\(superSoftToggle\)superSoftToggle\.checked=level===2/u);
  const methodology=readFileSync(new URL('../system.html',import.meta.url),'utf8');
  assert.match(methodology,/methodology-02a-super-soft/u);
  assert.match(methodology,/11&nbsp;172 сучасні склади хангиля/u);
  assert.match(methodology,/не 100% фонетичної правильності/u);
});

test('Soft reports candidate coverage, low-confidence share, and target certainty as separate metrics',()=>{
  const fixture=readFileSync(new URL('./fixtures/nikl-all-articles-master-passage-2026-10-22.txt',import.meta.url),'utf8');
  for(const source of ['짧은소리의',fixture]){
    const result=engine.convert(source,SOFT);
    const hangul=[];
    const items=[];
    let sourceOffset=0;
    for(const char of source){
      if(/[가-힣]/u.test(char)){
        hangul.push(char);
        items.push(result.trace.find(entry=>Number.isInteger(entry.sourceStart)&&entry.sourceStart<=sourceOffset&&entry.sourceEnd>=sourceOffset+char.length));
      }
      sourceOffset+=char.length;
    }
    const lowConfidence=items.filter(item=>item&&(item.confidence==='low'||['super-soft-orthographic-fallback','super-soft-practical-heuristic','super-soft-morphology-heuristic'].includes(item.status))).length;
    const provisional=items.filter(item=>item&&(item.candidateStatus==='provisional'||item.targetStatus==='provisional'||item.targetReason==='provisional_mapping_requires_review')).length;
    const modelSelected=items.filter(item=>item&&item.targetStatus==='model-selected').length;
    const unavailable=items.filter(item=>item&&item.targetStatus==='unavailable'&&item.candidateStatus!=='provisional').length;
    assert.equal(result.coverage.input_total,hangul.length);
    assert.equal(result.coverage.low_confidence_units,lowConfidence);
    assert.equal(result.coverage.low_confidence_share,hangul.length?lowConfidence/hangul.length:1);
    assert.equal(result.coverage.heuristic_share,result.coverage.low_confidence_share);
    assert.equal(result.coverage.target_provisional_units,provisional);
    assert.equal(result.coverage.target_project_mapping_units,modelSelected);
    assert.equal(result.coverage.target_unavailable_units,unavailable);
    assert.equal(result.coverage.verified_pronunciation_units,null);
    assert.equal(result.coverage.verified_pronunciation_rate,null);
    assert.equal(result.coverage.pronunciation_verification_status,'not_independently_adjudicated');
    assert.equal(result.coverage.complete,true);
  }
});

test('Soft confidence share is zero when the input contains no modern Hangul',()=>{
  const result=engine.convert('',SOFT);
  assert.equal(result.coverage.input_total,0);
  assert.equal(result.coverage.low_confidence_units,0);
  assert.equal(result.coverage.low_confidence_share,0);
  assert.equal(result.coverage.heuristic_share,0);
  assert.equal(result.coverage.verified_pronunciation_rate,null);
});

test('Soft preserves the strict engine output for exact source-backed passage controls',()=>{
  const controls=['국립국어원','굳이','같이','읽다','읽고','맑다','맑고','밟다','넓죽하다','값어치','꽃잎','솜이불','색연필','신라','국물','먹는','놓고','좋던','많고','싫어','밭이','맛있다','멋있다','서울역','검열','금융','수많은'];
  for(const source of controls){
    const strict=engine.convert(source,STRICT);
    const superSoft=engine.convert(source,SOFT);
    assert.equal(superSoft.ipa,strict.ipa,source+': Soft must not replace exact/source-backed IPA');
    assert.equal(superSoft.surfaceHangul,strict.surfaceHangul,source+': Soft must preserve the sourced surface form');
    assert.equal(superSoft.ukrainian||superSoft.candidate_ukrainian||'',strict.ukrainian||strict.candidate_ukrainian||'',source+': Soft must not change the IPA-derived target for a sourced control');
    assert.ok(superSoft.coverage.complete,source+': trace and candidate coverage remain complete');
  }
});


test('new Super-soft profile maps underlying Hangul graphemes to IPA without contextual rule inference',()=>{
  const source='값이 신라 국립국어원';
  const result=graphemeEngine.convert(source,{morphologyMode:'super-soft'});
  assert.equal(result.status,'super-soft-grapheme-fallback');
  assert.equal(result.coverage.complete,true,JSON.stringify(result.coverage));
  assert.equal(result.coverage.input_coverage,1);
  assert.ok(result.candidate_ukrainian);
  assert.equal(result.ukrainian,'');
  const syllables=result.trace.filter(item=>/^[가-힣]$/u.test(item.source));
  assert.ok(syllables.length>0);
  assert.ok(syllables.every(item=>item.phoneticResultType==='orthographic-phonemic-fallback'));
  assert.ok(syllables.every(item=>item.confidence==='low'));
  assert.ok(syllables.every(item=>(item.rules||[]).includes('super-soft-grapheme-ipa-fallback')));
  assert.ok(syllables.every(item=>item.uncertainty?.strategy==='underlying-jamo-to-ipa'));
  assert.ok(syllables.every(item=>item.ipa&&item.targetMappings?.length));
  assert.ok(!syllables.some(item=>(item.rules||[]).some(rule=>/assimilation|palatalization|tensification|liaison/u.test(rule))));
  assert.ok(!syllables.some(item=>(item.rules||[]).some(rule=>/vowel-ui-to-i|vowel-ui-default-ɰi|vowel-yeo-monophthongization|lexical-vowel-length|contextual-voicing|tensification|liquid-assimilation/u.test(rule))));
});

test('Super-soft keeps provisional IPA-to-Ukrainian correspondences in candidate-only output',()=>{
  const result=graphemeEngine.convert('켜 의 외 위',{morphologyMode:'super-soft'});
  assert.equal(result.ukrainian,'');
  assert.ok(result.candidate_ukrainian);
  assert.equal(result.target_status,'provisional');
  const expected=[
    ['켜','kʰjʌ','KUA-IPA-015',"к'хьо"],
    ['의','ɰi','KUA-IPA-025','ий'],
    ['외','ø','KUA-IPA-026','ве'],
    ['위','y','KUA-IPA-027','ві']
  ];
  for(const [source,ipa,mappingId,candidate] of expected){
    const item=result.trace.find(entry=>entry.source===source);
    assert.ok(item,source+': trace entry must exist');
    assert.equal(item.ipa,ipa);
    assert.ok(item.targetMappings.some(mapping=>mapping.mapping_id===mappingId&&mapping.status==='provisional'));
    assert.equal(item.output,'');
    assert.equal(item.candidateOutput,candidate);
  }
  assert.equal(result.candidate_ukrainian,"к'хьо ий ве ві");
});

test('new Super-soft covers all modern Hangul blocks through the IPA adapter',()=>{
  const syllables=Array.from({length:11172},(_,i)=>String.fromCodePoint(0xAC00+i));
  const result=graphemeEngine.convert(syllables.join(' '),{morphologyMode:'super-soft'});
  assert.equal(result.coverage.input_total,11172);
  assert.equal(result.coverage.input_covered,11172);
  assert.equal(result.coverage.input_coverage,1);
  assert.equal(result.coverage.complete,true);
  assert.ok(result.candidate_ukrainian);
  assert.equal(result.trace.filter(item=>/^[가-힣]$/u.test(item.source)&&item.ipa).length,11172);
});
