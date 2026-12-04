#!/usr/bin/env node
/** Aggregate-only residual error analysis for the three reference-aware Korean tracks. */
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { buildNarrowV35Records, editDistance } from './score_reference_aware_engine_matrix.mjs';
import { normalizeReferenceAwareIpa, scoreReferenceAwarePair } from './reference_aware_ipa_scoring.mjs';

const TRACKS = Object.freeze({
  'Seoul Corpus SLR113': 'seoul-phonemic-v1',
  'K-SPAN Modern': 'kspan-modern-worldbet-v1',
  'K-SPAN Conservative': 'kspan-conservative-worldbet-v1'
});
const MARKS = new Set(['̚','ʰ','ʷ','ʲ','ˠ','ˤ','ⁿ','ˡ','ᶣ','ː','ˑ','ʼ','͈']);
const VOWEL_CONTEXTS = [
  ['hangul_ae_ㅐ', /[개객갠갤갬갭갯갱]/u],
  ['hangul_e_ㅔ', /[게겐겔겜겝겟겡]/u],
  ['hangul_ui_ㅢ', /[의희늬]/u],
  ['hangul_wi_ㅟ', /[귀뒤뛰쉬쥐취휘]/u],
  ['hangul_oe_ㅚ', /[괴꾀뇌되뢰뫼뵈쇠쐬외죄쾨퇴푀회]/u]
];

function chars(value) { return [...String(value ?? '').normalize('NFC')]; }
function symbol(value) {
  const cp = value.codePointAt(0);
  return /\p{M}/u.test(value) || cp < 0x20 ? 'U+' + cp.toString(16).toUpperCase().padStart(4,'0') : value;
}
function closestReference(predicted, rawGold, profile, token) {
  const refs = String(rawGold ?? '').split(',').map(x => normalizeReferenceAwareIpa(x, profile, token).normalized).filter(Boolean);
  if (!refs.length) throw new Error('missing usable reference');
  const p = normalizeReferenceAwareIpa(predicted, profile, token).normalized;
  refs.sort((a,b) => editDistance(p,a)-editDistance(p,b));
  return { predicted:p, gold:refs[0] };
}
function alignmentOps(left, right) {
  const a=chars(left), b=chars(right), rows=a.length+1, cols=b.length+1;
  const dp=Array.from({length:rows},()=>Array(cols).fill(0));
  for(let i=0;i<rows;i++) dp[i][0]=i;
  for(let j=0;j<cols;j++) dp[0][j]=j;
  for(let i=1;i<rows;i++) for(let j=1;j<cols;j++)
    dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  const ops=[];
  let i=a.length,j=b.length;
  while(i||j){
    if(i&&j&&dp[i][j]===dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){
      if(a[i-1]!==b[j-1]) ops.push({kind:'substitution',from:symbol(b[j-1]),to:symbol(a[i-1])});
      i--;j--;
    } else if(i&&dp[i][j]===dp[i-1][j]+1){ops.push({kind:'insertion',from:'∅',to:symbol(a[i-1])});i--;}
    else {ops.push({kind:'deletion',from:symbol(b[j-1]),to:'∅'});j--;}
  }
  return ops.reverse();
}
function increment(map,key,n=1){map[key]=(map[key]??0)+n;}
function top(map,limit=25){return Object.entries(map).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,limit).map(([pattern,count])=>({pattern,count}));}
function contextsFor(token){
  const out=[];
  for(const [name,re] of VOWEL_CONTEXTS) if(re.test(token)) out.push(name);
  if(/[사샤서세소수시셔쇼슈]/u.test(token)) out.push('hangul_ㅅ_onset');
  if(/[하허호후히해헤]/u.test(token)) out.push('hangul_ㅎ_onset');
  if(/[갈날달랄말발살알잘찰탈팔할]/u.test(token)) out.push('hangul_coda_ㄹ_candidate');
  if(/[간난단란만반산안잔찬탄판한]/u.test(token)) out.push('hangul_coda_ㄴ_candidate');
  return out;
}
export function analyzeReferenceAwareMismatchRecords(records, profileId, engineName='engine'){
  const substitutions={}, insertions={}, deletions={}, signatures={}, contexts={}, familyCounts={};
  let scored=0, exact=0, distance=0, referenceChars=0, strictExact=0, alternatives=0;
  for(const row of records){
    if(typeof row.predicted!=='string'||typeof row.gold!=='string') continue;
    scored++;
    if(row.exact===true) strictExact++;
    const result=scoreReferenceAwarePair(row.predicted,row.gold,profileId,editDistance,row.token);
    if(result.exact){exact++; if(row.exact!==true){alternatives++; for(const f of result.accepted_families) increment(familyCounts,f);} continue;}
    const pair=closestReference(row.predicted,row.gold,profileId,row.token);
    const ops=alignmentOps(pair.predicted,pair.gold);
    distance+=ops.length; referenceChars+=chars(pair.gold).length;
    const perRow={};
    for(const op of ops){
      const label=op.from+'→'+op.to;
      if(op.kind==='substitution') increment(substitutions,label);
      else if(op.kind==='insertion') increment(insertions,op.to);
      else increment(deletions,op.from);
      increment(perRow,op.kind+':'+label);
    }
    const signature=Object.keys(perRow).sort().map(k=>k+'×'+perRow[k]).join('|');
    if(signature) increment(signatures,signature);
    for(const context of contextsFor(String(row.token??''))) increment(contexts,context);
  }
  return {
    engine:engineName, scored_tokens:scored, accepted_exact:exact,
    accepted_exact_rate:scored?exact/scored:null, residual_mismatch_tokens:scored-exact,
    residual_character_errors:distance, residual_reference_characters:referenceChars,
    residual_cer:referenceChars?distance/referenceChars:null,
    strict_exact_before_alternatives:strictExact,
    additional_exact_from_accepted_alternatives:alternatives,
    accepted_alternative_families_on_rescued_rows:Object.fromEntries(Object.entries(familyCounts).sort()),
    residual_substitutions:top(substitutions), residual_insertions:top(insertions),
    residual_deletions:top(deletions), residual_error_signatures:top(signatures,20),
    mismatch_rows_with_context_presence:Object.fromEntries(Object.entries(contexts).sort())
  };
}
export function analyzeTrack(report, corpusRows, track){
  const profile=TRACKS[track];
  if(!profile) throw new TypeError('unsupported track: '+track);
  const ledger=report?.per_engine_occurrences, order=report?.engine_order;
  if(!ledger||!Array.isArray(order)) throw new TypeError('missing per-engine occurrence ledger');
  const narrow=buildNarrowV35Records(corpusRows);
  const engines=[];
  for(const name of order){
    const rows=ledger[name];
    if(!Array.isArray(rows)) throw new TypeError('missing engine rows: '+name);
    const records=rows.map(row=>({predicted:row.status==='scored'&&typeof row.ipa==='string'?row.ipa:null,gold:row.gold,token:row.token,exact:row.exact===true}));
    engines.push(analyzeReferenceAwareMismatchRecords(records,profile,name));
  }
  engines.push(analyzeReferenceAwareMismatchRecords(narrow.map(row=>({predicted:row.predicted,gold:row.gold,token:row.token,exact:row.exact})),profile,'clippyfirst_narrow_v35'));
  return {
    schema_version:1, track, profile_id:profile,
    report_scope:'aggregate-only residual error diagnostics; no Hangul tokens, row IDs, raw IPA sequences or occurrence-level records',
    eligible_occurrences:report.eligible_token_occurrences,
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
