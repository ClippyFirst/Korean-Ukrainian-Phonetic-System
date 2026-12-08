#!/usr/bin/env node
/** Aggregate-only residual error analysis for the three reference-aware Korean tracks. */
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { buildNarrowV36Records, editDistance } from './score_reference_aware_engine_matrix.mjs';
import { normalizeReferenceAwareIpa, scoreReferenceAwarePair, tokenizeReferenceAwareIpa } from './reference_aware_ipa_scoring.mjs';

const TRACKS = Object.freeze({
  'Seoul Corpus SLR113': 'seoul-phonemic-v1',
  'K-SPAN Modern': 'kspan-modern-worldbet-v1',
  'K-SPAN Conservative': 'kspan-conservative-worldbet-v1'
});
const HANGUL_ONSETS = [..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"];
const HANGUL_VOWELS = ["ㅏ","ㅐ","ㅑ","ㅒ","ㅓ","ㅔ","ㅕ","ㅖ","ㅗ","ㅘ","ㅙ","ㅚ","ㅛ","ㅜ","ㅝ","ㅞ","ㅟ","ㅠ","ㅡ","ㅢ","ㅣ"];
const HANGUL_CODAS = ["","ㄱ","ㄲ","ㄳ","ㄴ","ㄵ","ㄶ","ㄷ","ㄹ","ㄺ","ㄻ","ㄼ","ㄽ","ㄾ","ㄿ","ㅀ","ㅁ","ㅂ","ㅄ","ㅅ","ㅆ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];

function chars(value) { return [...String(value ?? '').normalize('NFC')]; }
function closestReference(predicted, rawGold, profile, token, engineId = null) {
  const refs = String(rawGold ?? '').split(',').map(x => normalizeReferenceAwareIpa(x, profile, token, { includeResearchOnly: true, engineId }).normalized).filter(Boolean);
  if (!refs.length) throw new Error('missing usable reference');
  const p = normalizeReferenceAwareIpa(predicted, profile, token, { includeResearchOnly: true, engineId, normalizePredictionQualityDiacritics: true }).normalized;
  refs.sort((a,b) => editDistance(p,a)-editDistance(p,b));
  return { predicted:p, gold:refs[0] };
}
function alignmentOps(left, right) {
  const a=tokenizeReferenceAwareIpa(left), b=tokenizeReferenceAwareIpa(right);
  const rows=a.length+1, cols=b.length+1;
  const dp=Array.from({length:rows},()=>Array(cols).fill(0));
  for(let i=0;i<rows;i++) dp[i][0]=i;
  for(let j=0;j<cols;j++) dp[0][j]=j;
  for(let i=1;i<rows;i++) for(let j=1;j<cols;j++)
    dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  const ops=[];
  let i=a.length,j=b.length;
  while(i||j){
    if(i&&j&&dp[i][j]===dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){
      if(a[i-1]!==b[j-1]) ops.push({kind:'substitution',from:b[j-1],to:a[i-1],predicted_index:i-1,reference_index:j-1});
      i--;j--;
    } else if(i&&dp[i][j]===dp[i-1][j]+1){ops.push({kind:'insertion',from:'∅',to:a[i-1],predicted_index:i-1,reference_index:null});i--;}
    else {ops.push({kind:'deletion',from:b[j-1],to:'∅',predicted_index:null,predicted_boundary_index:i,reference_index:j-1});j--;}
  }
  return ops.reverse();
}

function mapNormalizedTokensToRawIndices(rawTokens, normalizedTokens){
  const n=rawTokens.length, m=normalizedTokens.length;
  const dp=Array.from({length:n+1},()=>Array(m+1).fill(null));
  dp[n][m]={cost:0,ways:1,step:null};
  const isCollapse=(a,b,target)=>
    ((a==='w'||a==='ɥ')&&b==='i'&&target==='y')
    || (a==='w'&&b==='e'&&target==='ø')
    || (a==='n'&&b==='j'&&target==='n');
  const isExpansion=(source,a,b)=>source==='ø'&&a==='w'&&b==='ɛ';
  for(let i=n;i>=0;i--) for(let j=m;j>=0;j--){
    if(i===n&&j===m) continue;
    const candidates=[];
    if(i<n&&j<m&&dp[i+1][j+1]){
      candidates.push({cost:dp[i+1][j+1].cost+(rawTokens[i]===normalizedTokens[j]?0:1),
        ways:dp[i+1][j+1].ways,step:{rawCount:1,normalizedCount:1}});
    }
    if(i+1<n&&j<m&&isCollapse(rawTokens[i],rawTokens[i+1],normalizedTokens[j])&&dp[i+2][j+1]){
      candidates.push({cost:dp[i+2][j+1].cost,ways:dp[i+2][j+1].ways,
        step:{rawCount:2,normalizedCount:1}});
    }
    if(i<n&&j+1<m&&isExpansion(rawTokens[i],normalizedTokens[j],normalizedTokens[j+1])&&dp[i+1][j+2]){
      candidates.push({cost:dp[i+1][j+2].cost,ways:dp[i+1][j+2].ways,
        step:{rawCount:1,normalizedCount:2}});
    }
    if(candidates.length){
      const minCost=Math.min(...candidates.map(candidate=>candidate.cost));
      const best=candidates.filter(candidate=>candidate.cost===minCost);
      dp[i][j]={cost:minCost,ways:Math.min(2,best.reduce((sum,candidate)=>sum+candidate.ways,0)),
        step:best.length===1&&best[0].ways===1?best[0].step:null};
    }
  }
  if(!dp[0][0]) return {status:'normalized_sequence_unmapped',indices:null};
  if(dp[0][0].ways!==1) return {status:'normalized_sequence_ambiguous',indices:null};
  const indices=Array(m);
  let i=0,j=0;
  while(i<n||j<m){
    const step=dp[i][j]?.step;
    if(!step) return {status:'normalized_sequence_ambiguous',indices:null};
    const rawIndices=Array.from({length:step.rawCount},(_,offset)=>i+offset);
    for(let offset=0;offset<step.normalizedCount;offset++) indices[j+offset]=rawIndices;
    i+=step.rawCount;j+=step.normalizedCount;
  }
  return {status:'aligned_after_normalization',indices};
}
export function sourceSpanMapForPrediction(row, normalizedPredicted){
  if(!Array.isArray(row?.segments)) return {status:'no_trace',spans:null};
  const traceTokens=[];
  for(const segment of row.segments){
    if(!segment||typeof segment.ipa!=='string') return {status:'invalid_trace_segment',spans:null};
    const tokens=tokenizeReferenceAwareIpa(segment.ipa);
    if(tokens.length!==1) return {status:'non_single_token_trace_segment',spans:null};
    traceTokens.push(tokens[0]);
  }
  const rawPredictedTokens=tokenizeReferenceAwareIpa(row.predicted);
  const normalizedTokens=tokenizeReferenceAwareIpa(normalizedPredicted);
  if(rawPredictedTokens.length!==traceTokens.length)
    return {status:'raw_prediction_trace_count_mismatch',spans:null};
  if(rawPredictedTokens.some((token,index)=>token!==traceTokens[index]))
    return {status:'raw_prediction_trace_token_mismatch',spans:null};
  if(normalizedTokens.length===traceTokens.length)
    return {status:'aligned',spans:row.segments.map(segment=>segment.source_span??null)};
  const mapped=mapNormalizedTokensToRawIndices(traceTokens,normalizedTokens);
  if(!mapped.indices) return {status:mapped.status,spans:null};
  const spans=mapped.indices.map(indices=>{
    const candidates=indices.map(index=>row.segments[index].source_span??null);
    const first=candidates[0];
    if(!first||candidates.some(span=>!span||span.start!==first.start||span.end!==first.end)) return null;
    return first;
  });
  return {status:mapped.status,spans};
}
function sourceSpanForOperation(op, sourceSpans){
  if(!sourceSpans) return null;
  if(Number.isInteger(op.predicted_index)) return sourceSpans[op.predicted_index]??null;
  if(op.kind!=='deletion'||!Number.isInteger(op.predicted_boundary_index)) return null;
  const left=op.predicted_boundary_index>0?sourceSpans[op.predicted_boundary_index-1]:null;
  const right=op.predicted_boundary_index<sourceSpans.length?sourceSpans[op.predicted_boundary_index]:null;
  if(left&&right&&left.start===right.start&&left.end===right.end) return left;
  if(left&&!right) return left;
  if(right&&!left) return right;
  return null;
}
function sourceSyllableContext(token, span){
  if(!span||!Number.isInteger(span.start)||!Number.isInteger(span.end)||span.end!==span.start+1) return null;
  const chars=[...String(token??'')], index=span.start, char=chars[index];
  if(!char) return null;
  const decode=value=>{
    if(!value) return null;
    const code=value.codePointAt(0)-0xac00;
    if(code<0||code>=11172) return null;
    return {
      onset:HANGUL_ONSETS[Math.floor(code/588)],
      vowel:HANGUL_VOWELS[Math.floor((code%588)/28)],
      coda:HANGUL_CODAS[code%28]
    };
  };
  const current=decode(char), previous=decode(chars[index-1]), next=decode(chars[index+1]);
  if(!current) return null;
  return [
    'onset='+current.onset,
    'vowel='+current.vowel,
    'coda='+(current.coda||'none'),
    'position='+(index===0?'word_initial':index===chars.length-1?'word_final':'word_medial'),
    'prev_coda='+(previous?(previous.coda||'none'):'none'),
    'next_onset='+(next?next.onset:'none')
  ].join('|');
}

function increment(map,key,n=1){map[key]=(map[key]??0)+n;}
function top(map,limit=25){return Object.entries(map).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,limit).map(([pattern,count])=>({pattern,count}));}
function contextsFor(token){
  // Preserve eojeol/punctuation boundaries; never create a same-word context
  // by filtering whitespace or punctuation out of the source token.
  const words=String(token).match(/[\uAC00-\uD7A3]+/gu)??[];
  const out=[];
  const vowelLabels={"ㅐ":"hangul_ae_ㅐ","ㅔ":"hangul_e_ㅔ","ㅢ":"hangul_ui_ㅢ","ㅟ":"hangul_wi_ㅟ","ㅚ":"hangul_oe_ㅚ"};
  const lenis=new Set(["ㄱ","ㄷ","ㅂ","ㅈ"]);
  const sonorantCodas=new Set(["ㄴ","ㄹ","ㅁ","ㅇ"]);
  for(const word of words){
    const syllables=[...word].map(char=>{
      const code=char.codePointAt(0)-0xac00;
      if(code<0||code>=11172) return null;
      return {
        onset:HANGUL_ONSETS[Math.floor(code/588)],
        vowel:HANGUL_VOWELS[Math.floor((code%588)/28)],
        coda:HANGUL_CODAS[code%28]
      };
    }).filter(Boolean);
    for(let i=0;i<syllables.length;i++){
      const s=syllables[i], prev=syllables[i-1], next=syllables[i+1];
      if(vowelLabels[s.vowel]) out.push(vowelLabels[s.vowel]);
      out.push("hangul_onset_"+s.onset);
      if(s.onset==="ㅅ"){out.push("hangul_ㅅ_onset", "hangul_ㅅ_before_"+s.vowel);}
      if(s.onset==="ㅆ"){out.push("hangul_ㅆ_onset", "hangul_ㅆ_before_"+s.vowel);}
      if(s.onset==="ㅎ"){out.push("hangul_ㅎ_onset", "hangul_ㅎ_before_"+s.vowel);}
      if(lenis.has(s.onset)){
        out.push("hangul_lenis_onset_"+s.onset);
        if(prev&&prev.coda==="") out.push("hangul_intervocalic_lenis_onset_"+s.onset);
        if(prev&&sonorantCodas.has(prev.coda)) out.push("hangul_post_sonorant_lenis_onset_"+s.onset);
      }
      if(s.coda==="ㄹ"){
        out.push("hangul_coda_ㄹ_candidate");
        if(next) out.push("hangul_coda_ㄹ_before_onset_"+next.onset);
      }
      if(s.coda==="ㄴ"&&["ㅈ","ㅉ","ㅊ"].includes(next?.onset)) out.push("hangul_coda_ㄴ_before_affricate");
    }
  }
  return [...new Set(out)];
}
export function analyzeReferenceAwareMismatchRecords(records, profileId, engineName='engine'){
  const substitutions={}, insertions={}, deletions={}, signatures={}, contexts={}, familyCounts={};
  const patternContextRows={}, patternContextEdits={}, sourceContextRows={}, sourceContextEdits={}, sourceTraceMethods={}, sourceAlignmentStatuses={};
  let scored=0, exact=0, distance=0, referenceChars=0, segmentErrors=0, referenceSegments=0, strictExact=0, alternatives=0;
  let rowsWithTrace=0, rowsWithSegmentAlignment=0, rowsWithAnySourceSpan=0;
  let residualOps=0, sourceAlignedOps=0, sourceUnmappedOps=0;
  for(const row of records){
    if(typeof row.predicted!=='string'||typeof row.gold!=='string') continue;
    scored++;
    if(row.exact===true) strictExact++;
    const engineId = engineName === 'clippyfirst_narrow_v36' ? engineName : null;
    const result=scoreReferenceAwarePair(row.predicted,row.gold,profileId,editDistance,row.token,engineId,{ includeResearchOnly: true });
    if(result.exact){
      exact++;
      if(row.exact!==true){
        alternatives++;
        for(const family of result.accepted_families) increment(familyCounts,family);
      }
      continue;
    }
    const pair=closestReference(row.predicted,row.gold,profileId,row.token,engineId);
    const ops=alignmentOps(pair.predicted,pair.gold);
    const sourceAlignment=sourceSpanMapForPrediction(row,pair.predicted);
    const sourceSpans=sourceAlignment.spans;
    increment(sourceAlignmentStatuses,sourceAlignment.status);
    if(Array.isArray(row.segments)){rowsWithTrace++;increment(sourceTraceMethods,row.source_trace_method??'unspecified');}
    if(sourceSpans){
      rowsWithSegmentAlignment++;
      if(sourceSpans.some(Boolean)) rowsWithAnySourceSpan++;
    }
    distance+=result.distance;
    referenceChars+=result.reference_length;
    segmentErrors+=ops.length;
    referenceSegments+=tokenizeReferenceAwareIpa(pair.gold).length;
    const perRow={}, rowSourceContextEdits={};
    const rowContexts=contextsFor(String(row.token??''));
    for(const op of ops){
      const label=op.from+'→'+op.to;
      if(op.kind==='substitution') increment(substitutions,label);
      else if(op.kind==='insertion') increment(insertions,op.to);
      else increment(deletions,op.from);
      increment(perRow,op.kind+':'+label);
      residualOps++;
      const sourceSpan=sourceSpanForOperation(op,sourceSpans);
      const sourceContext=sourceSyllableContext(row.token,sourceSpan);
      if(sourceContext){
        sourceAlignedOps++;
        const sourcePattern=op.kind+':'+label;
        rowSourceContextEdits[sourcePattern]??={};
        increment(rowSourceContextEdits[sourcePattern],sourceContext);
      } else sourceUnmappedOps++;
    }
    const signature=Object.keys(perRow).sort().map(key=>key+'×'+perRow[key]).join('|');
    if(signature) increment(signatures,signature);
    for(const context of rowContexts) increment(contexts,context);
    for(const [pattern,counts] of Object.entries(rowSourceContextEdits)){
      sourceContextRows[pattern]??={};
      sourceContextEdits[pattern]??={};
      for(const [context,count] of Object.entries(counts)){
        increment(sourceContextRows[pattern],context);
        increment(sourceContextEdits[pattern],context,count);
      }
    }
    for(const [pattern,count] of Object.entries(perRow)){
      if(!pattern.startsWith('substitution:')) continue;
      const label=pattern.slice('substitution:'.length);
      patternContextRows[label]??={};
      patternContextEdits[label]??={};
      for(const context of rowContexts){
        increment(patternContextRows[label],context);
        increment(patternContextEdits[label],context,count);
      }
    }
  }
  const hasTrace=records.some(row=>Array.isArray(row.segments));
  return {
    engine:engineName,
    edit_unit:'Unicode code point (matching the benchmark CER unit)',
    diagnostic_unit:'IPA segment token from the same base/modifier/combining-mark and affricate tokenizer used by the reference-aware scorer',
    scored_tokens:scored, accepted_exact:exact,
    accepted_exact_rate:scored?exact/scored:null, residual_mismatch_tokens:scored-exact,
    residual_character_errors:distance, residual_reference_characters:referenceChars,
    residual_cer:referenceChars?distance/referenceChars:null,
    residual_segment_errors:segmentErrors, residual_reference_segments:referenceSegments,
    residual_segment_error_rate:referenceSegments?segmentErrors/referenceSegments:null,
    strict_exact_before_alternatives:strictExact,
    additional_exact_from_accepted_alternatives:alternatives,
    accepted_alternative_families_on_rescued_rows:Object.fromEntries(Object.entries(familyCounts).sort()),
    residual_segment_substitutions:top(substitutions,Number.MAX_SAFE_INTEGER),
    residual_segment_insertions:top(insertions,Number.MAX_SAFE_INTEGER),
    residual_segment_deletions:top(deletions,Number.MAX_SAFE_INTEGER),
    residual_segment_error_signatures:top(signatures,30),
    mismatch_rows_with_context_presence:Object.fromEntries(Object.entries(contexts).sort()),
    residual_pattern_context_rows:Object.fromEntries(Object.entries(patternContextRows).sort().map(([pattern,counts])=>[pattern,Object.fromEntries(Object.entries(counts).sort())])),
    residual_pattern_context_edit_counts:Object.fromEntries(Object.entries(patternContextEdits).sort().map(([pattern,counts])=>[pattern,Object.fromEntries(Object.entries(counts).sort())])),
    residual_pattern_source_context_rows:Object.fromEntries(Object.entries(sourceContextRows).sort().map(([pattern,counts])=>[pattern,Object.fromEntries(Object.entries(counts).sort())])),
    residual_pattern_source_context_edit_counts:Object.fromEntries(Object.entries(sourceContextEdits).sort().map(([pattern,counts])=>[pattern,Object.fromEntries(Object.entries(counts).sort())])),
    source_alignment_coverage:hasTrace?{
      mismatch_rows_with_trace:rowsWithTrace,
      mismatch_rows_with_segment_alignment:rowsWithSegmentAlignment,
      mismatch_rows_with_any_source_span:rowsWithAnySourceSpan,
      source_trace_method_rows:Object.fromEntries(Object.entries(sourceTraceMethods).sort()),
      source_alignment_status_rows:Object.fromEntries(Object.entries(sourceAlignmentStatuses).sort()),
      source_alignment_rate:residualOps?sourceAlignedOps/residualOps:0,
      residual_edit_operations:residualOps,
      source_syllable_aligned_edit_operations:sourceAlignedOps,
      source_unmapped_edit_operations:sourceUnmappedOps
    }:null,
    source_alignment_interpretation:'Narrow-only provenance alignment: each predicted IPA segment is linked to the Hangul syllable source span in the existing Extended IPA trace when segment counts align. This identifies the source syllable, not the exact sub-syllabic phone; deletions are mapped only when adjacent predicted segments resolve to the same syllable. Baseline engines have no Narrow trace.',
    context_interpretation:'co-occurrence only: Hangul context and IPA edit occur in the same token, but the diagnostic does not align the edit to a specific syllable or prove causation'
  };
}
export function analyzeTrack(report, corpusRows, track){
  const profile=TRACKS[track];
  if(!profile) throw new TypeError('unsupported track: '+track);
  const ledger=report?.per_engine_occurrences, order=report?.engine_order;
  const eligible=report?.eligible_token_occurrences;
  if(!ledger||!Array.isArray(order)||!Number.isInteger(eligible)||eligible<1) throw new TypeError('missing per-engine occurrence ledger or denominator');
  if(Object.keys(ledger).length!==order.length) throw new Error('engine ledger/order mismatch');
  const identity=ledger[order[0]];
  if(!Array.isArray(identity)||identity.length!==eligible) throw new Error('reference occurrence ledger has wrong denominator');
  const engines=[];
  for(const name of order){
    const rows=ledger[name];
    if(!Array.isArray(rows)||rows.length!==eligible) throw new Error(name+': occurrence denominator mismatch');
    for(let i=0;i<eligible;i++){
      const row=rows[i], ref=identity[i];
      if(String(row.occurrence_id)!==String(i)) throw new Error(name+': occurrence order mismatch');
      for(const field of ['row_id','token','gold']) if(String(row[field])!==String(ref[field])) throw new Error(name+': occurrence '+i+' '+field+' mismatch');
    }
    const records=rows.map(row=>({predicted:row.status==='scored'&&typeof row.ipa==='string'?row.ipa:null,gold:row.gold,token:row.token,exact:row.exact===true}));
    engines.push(analyzeReferenceAwareMismatchRecords(records,profile,name));
  }
  const narrow=buildNarrowV36Records(corpusRows);
  if(narrow.length!==eligible) throw new Error('Narrow v36 occurrence denominator mismatch');
  for(let i=0;i<eligible;i++){
    const row=narrow[i], ref=identity[i];
    for(const field of ['row_id','token','gold']) if(String(row[field])!==String(ref[field])) throw new Error('Narrow v36 occurrence '+i+' '+field+' mismatch');
  }
  engines.push(analyzeReferenceAwareMismatchRecords(narrow.map(row=>({predicted:row.predicted,gold:row.gold,token:row.token,exact:row.exact,segments:row.segments,source_trace_method:row.source_trace_method})),profile,'clippyfirst_narrow_v36'));
  return {
    schema_version:1, track, profile_id:profile,
    report_scope:'aggregate-only IPA-segment residual edits, codepoint CER, word-context co-occurrence, and Narrow source-syllable provenance counts; no Hangul tokens, row IDs, raw IPA sequences or occurrence-level records',
    eligible_occurrences:eligible,
    engines
  };
}
function main(){
  const args=process.argv.slice(2), get=k=>{const i=args.indexOf(k);return i<0?undefined:args[i+1];};
  const reportPath=get('--report'), corpusPath=get('--corpus'), track=get('--track'), output=get('--output');
  if(!reportPath||!corpusPath||!track||!output) throw new Error('usage: --report FILE --corpus FILE --track TRACK --output FILE');
  const reportBytes=readFileSync(reportPath), corpusBytes=readFileSync(corpusPath);
  const result=analyzeTrack(JSON.parse(reportBytes),JSON.parse(corpusBytes),track);
  result.input_sha256={report:createHash('sha256').update(reportBytes).digest('hex'),corpus:createHash('sha256').update(corpusBytes).digest('hex')};
  writeFileSync(output,JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify({track,engines:result.engines.length,output,scope:result.report_scope}));
}
if(process.argv[1]&&import.meta.url.endsWith(process.argv[1].split('/').pop())) main();
