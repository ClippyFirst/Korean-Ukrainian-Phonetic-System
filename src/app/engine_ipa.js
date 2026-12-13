/**
 * IPA → Ukrainian mapping layer.
 *
 * The generated table is a projection of canonical_correspondence.csv plus
 * ipa_target_overrides.csv. Those CSVs are the source of truth; CI checks
 * that this browser artifact has not drifted from them.
 */
import { IPA_TARGET_MAPPINGS, IPA_MAPPING_CONFLICTS, NARROW_V36_IPA_TARGET_MAPPINGS } from './ipa_target_data.js';

const NARROW_V36_IPA_PROFILE = 'clippyfirst-korean-narrow-contextual-allophones-v36';
const NARROW_V36_ORDERED_MAPPINGS = [...NARROW_V36_IPA_TARGET_MAPPINGS].sort(
  (a,b) => b.source_ipa.length-a.source_ipa.length || a.source_ipa.localeCompare(b.source_ipa)
);
const NARROW_V36_MAPPING_KEYS = new Set(NARROW_V36_IPA_TARGET_MAPPINGS.map(row=>row.source_ipa));

const ORDERED_MAPPINGS = [...IPA_TARGET_MAPPINGS].sort(
  (a,b) => b.source_ipa.length-a.source_ipa.length || a.source_ipa.localeCompare(b.source_ipa)
);
const MAPPING_BY_IPA = new Map(IPA_TARGET_MAPPINGS.map(row => [row.source_ipa,row]));

// Compatibility export for consumers that need the simple IPA/grapheme pairs.
export const IPA_TO_UKRAINIAN = ORDERED_MAPPINGS.map(
  row => [row.source_ipa,row.target_grapheme]
);

const IPA_VOWEL_BASES = new Set(['i','y','ɨ','ɯ','u','e','ɛ','ø','ɤ','o','ʌ','ə','ɐ','ɘ','a','ɑ','ɔ','æ','ɪ','ʊ','ʏ','œ']);

function isVowelLengthMarkerPosition(ipa, offset){
  let previous = offset - 1;
  while(previous >= 0 && /\p{M}/u.test(ipa[previous])) previous--;
  return previous >= 0 && IPA_VOWEL_BASES.has(ipa[previous]);
}

function addFeature(features, ipa, offset, feature, note){
  features.push({
    ipa,
    offset,
    feature,
    handling:'preserved-in-ipa-not-rendered-in-ukrainian-target',
    note
  });
}

export function traceIpaMappingDetailed(ipa,options={}){
  ipa=String(ipa??'').normalize('NFC');
  const narrowProfile=options?.ipaProfile===NARROW_V36_IPA_PROFILE;
  if(narrowProfile&&!NARROW_V36_IPA_TARGET_MAPPINGS.length){
    return {tokens:[],features:[],unknown:ipa,reason:'narrow_profile_target_registry_unavailable',status:'unavailable'};
  }
  const orderedMappings=narrowProfile
    ? [...NARROW_V36_ORDERED_MAPPINGS,...ORDERED_MAPPINGS].sort((a,b)=>b.source_ipa.length-a.source_ipa.length || a.source_ipa.localeCompare(b.source_ipa))
    : ORDERED_MAPPINGS;
  const mappingConflicts=narrowProfile
    ? Object.fromEntries(Object.entries(IPA_MAPPING_CONFLICTS).filter(([key])=>!NARROW_V36_MAPPING_KEYS.has(key)))
    : IPA_MAPPING_CONFLICTS;
  const tokens=[];
  const features=[];
  const hasRenderableSegment=[...ipa].some(char=>!(/\s/u.test(char)||char==='.'||char==='#'||char==='ː'));
  if(!hasRenderableSegment){
    return {tokens:[],features:[],unknown:'',reason:'no_renderable_ipa_segments',status:'unavailable'};
  }
  for(let i=0;i<ipa.length;){
    if(/\s/u.test(ipa[i]) || ipa[i]==='.' || ipa[i]==='#'){i++;continue;}
    if(ipa[i]==='ː'){
      if(!isVowelLengthMarkerPosition(ipa,i)){
        return {tokens,features,unknown:'ː',reason:'invalid_vowel_length_marker_position',status:'unavailable'};
      }
      addFeature(features,'ː',i,'vowel-length','Довгота збережена в IPA; окремого знака довготи в практичному українському записі немає.');
      i++;
      continue;
    }
    const match=orderedMappings.find(row=>ipa.startsWith(row.source_ipa,i));
    if(!match){
      return {tokens,features,unknown:ipa.slice(i),reason:'unmapped_ipa_sequence',status:'unavailable'};
    }
    if(Object.hasOwn(mappingConflicts,match.source_ipa)){
      return {tokens,features,unknown:match.source_ipa,reason:'ambiguous_ipa_mapping',status:'unavailable'};
    }
    // Segment correspondence status is distinct from the overall target result status.
    // Profile-specific keys override only matching source IPA tokens.
    tokens.push({
      ipa:match.source_ipa,
      ukrainian:match.target_grapheme,
      mapping_id:match.mapping_id,
      status:match.status,
      scope:match.scope,
      source_ref:match.source_ref,
      notes:match.notes,
      mapping_source:match.mapping_source,
      offset:i
    });
    if(match.source_ipa.includes('ʰ')){
      addFeature(features,'ʰ',i+match.source_ipa.indexOf('ʰ'),'aspiration','Аспірація збережена в IPA, але окремо не позначена українською графемою.');
    }
    if(match.source_ipa.includes('͈')){
      addFeature(features,'͈',i+match.source_ipa.indexOf('͈'),'fortisness','Фортісність збережена в IPA, але окремо не позначена українською графемою.');
    }
    if(match.source_ipa.includes('̚')){
      addFeature(features,'̚',i+match.source_ipa.indexOf('̚'),'unreleased-stop','Невибуховість коди збережена в IPA, але окремо не позначена українською графемою.');
    }
    i+=match.source_ipa.length;
  }
  if(!tokens.length){
    return {tokens:[],features,unknown:'',reason:'no_renderable_ipa_segments',status:'unavailable'};
  }
  return {
    tokens,
    features,
    unknown:'',
    reason:null,
    status:tokens.some(token=>token.status==='provisional')?'provisional':'model-selected'
  };
}

// Stable legacy trace shape; detailed metadata is available via the new API.
export function traceIpaMapping(ipa){
  const result=traceIpaMappingDetailed(ipa);
  return {
    tokens:result.tokens.map(({ipa,ukrainian})=>({ipa,ukrainian})),
    features:result.features,
    unknown:result.unknown
  };
}

export function ipaSyllableToUkrainian(ipa,options={}){
  if(!options||typeof options!=='object'||Array.isArray(options)){
    throw new TypeError('IPA target options must be an object');
  }
  const allowProvisional=options.allowProvisional??false;
  if(typeof allowProvisional!=='boolean'){
    throw new TypeError('allowProvisional must be a boolean');
  }
  const mapped=traceIpaMappingDetailed(ipa,options);
  // Preserve the legacy unknown-fragment shape, but never report an empty or
  // feature-only IPA input as a successful empty Ukrainian spelling.
  if(mapped.unknown) return {text:'',unknown:mapped.unknown};
  const candidateText=mapped.tokens.map(token=>token.ukrainian).join('');
  if(mapped.status==='unavailable'){
    return {
      text:null,candidateText:'',unknown:'',status:'unavailable',
      reason:mapped.reason||'no_renderable_ipa_segments'
    };
  }
  if(mapped.status==='provisional'&&!allowProvisional){
    return {text:null,candidateText,unknown:'',status:'unavailable',candidateStatus:'provisional',reason:'provisional_mapping_requires_review'};
  }
  return mapped.status==='provisional'
    ? {text:candidateText,unknown:'',status:'provisional'}
    : {text:candidateText,unknown:'',status:'model-selected'};
}

export function ipaSyllablesToUkrainian(ipaSyllables,options={}){
  if(!Array.isArray(ipaSyllables)){
    throw new TypeError('IPA syllables must be an array');
  }
  if(!options||typeof options!=='object'||Array.isArray(options)){
    throw new TypeError('IPA target options must be an object');
  }
  const allowProvisional=options.allowProvisional??false;
  if(typeof allowProvisional!=='boolean'){
    throw new TypeError('allowProvisional must be a boolean');
  }
  if(!ipaSyllables.length){
    return {syllables:[],candidates:[],unknown:'',status:'unavailable',reason:'no_renderable_ipa_segments'};
  }
  const mapped=ipaSyllables.map(ipa=>ipaSyllableToUkrainian(ipa,{...options,allowProvisional}));
  const unknown=mapped.find(item=>item.unknown)?.unknown||'';
  const hardUnavailable=mapped.find(item=>(item.status==='unavailable'&&!item.candidateStatus)||item.unknown);
  const provisional=mapped.some(item=>item.status==='provisional'||item.candidateStatus==='provisional');
  if(hardUnavailable){
    return {
      syllables:[],candidates:[],unknown,
      status:'unavailable',
      reason:hardUnavailable.reason||'unmapped_ipa_sequence'
    };
  }
  if(provisional && !allowProvisional){
    return {
      syllables:[],candidates:mapped.map(item=>item.candidateText??item.text),
      unknown:'',status:'unavailable',
      reason:'provisional_mapping_requires_review',
      candidateStatus:'provisional'
    };
  }
  return {
    syllables:mapped.map(item=>item.text),
    candidates:mapped.map(item=>item.candidateText??item.text),
    unknown:'',
    status:provisional?'provisional':'model-selected'
  };
}

export function ipaTargetForSource(source,ipa,options={}){
  if(!options||typeof options!=='object'||Array.isArray(options)){
    throw new TypeError('IPA target options must be an object');
  }
  const allowProvisional=options.allowProvisional??false;
  if(typeof allowProvisional!=='boolean'){
    throw new TypeError('allowProvisional must be a boolean');
  }
  const sourceText=String(source??'');
  const sourceIpa=String(ipa??'').normalize('NFC');
  const ipaUnits=sourceIpa.split(/[.\s]+/u).filter(Boolean);
  if(!ipaUnits.length){
    return {
      text:null,syllables:[],unknown:'',status:'unavailable',
      reason:sourceIpa.trim()?'no_renderable_ipa_segments':'empty_ipa',
      mappingTrace:[]
    };
  }
  const hasRenderableSegment=[...sourceIpa].some(char=>!(/\s/u.test(char)||char==='.'||char==='#'||char==='ː'));
  if(!hasRenderableSegment){
    return {text:null,syllables:[],unknown:'',status:'unavailable',reason:'no_renderable_ipa_segments',mappingTrace:[]};
  }
  for(let offset=0;offset<sourceIpa.length;offset++){
    if(sourceIpa[offset]==='ː'&&!isVowelLengthMarkerPosition(sourceIpa,offset)){
      return {text:null,syllables:[],unknown:'',status:'unavailable',reason:'invalid_vowel_length_marker_position',mappingTrace:[]};
    }
  }
  const detailed=ipaUnits.map(unit=>traceIpaMappingDetailed(unit,options));
  const syllables=detailed.map(item=>item.unknown?'':item.tokens.map(token=>token.ukrainian).join(''));
  const unknown=detailed.find(item=>item.unknown)?.unknown||'';
  const unavailable=detailed.find(item=>item.status==='unavailable');
  const mappingTrace=detailed.flatMap(item=>item.tokens);
  const status=unknown||unavailable
    ? 'unavailable'
    : detailed.some(item=>item.status==='provisional')?'provisional':'model-selected';
  if(unknown||unavailable){
    const failed=detailed.find(item=>item.unknown)||unavailable;
    // Never return an empty string as if it were a successful target spelling,
    // and never expose partial syllables when any IPA segment is unmapped or
    // contains no renderable IPA segment.
    return {text:null,syllables:[],unknown,status:'unavailable',reason:failed?.reason||'unmapped_ipa_sequence',mappingTrace};
  }

  // The IPA contract is syllable-aligned. A mismatch is not repaired by
  // guessing which Ukrainian syllable belongs to which Hangul syllable.
  const expectedSyllables=[...sourceText].filter(ch=>/[가-힣]/u.test(ch)).length;
  if(expectedSyllables && expectedSyllables!==ipaUnits.length){
    return {text:null,syllables:[],unknown:'',status:'unavailable',reason:'ipa_source_alignment_mismatch',mappingTrace};
  }

  if(!/[가-힣]/u.test(sourceText)){
    const candidateText=syllables.join('');
    if(status==='provisional'&&!allowProvisional){
      return {text:null,candidateText,syllables,unknown:'',status:'unavailable',candidateStatus:'provisional',reason:'provisional_mapping_requires_review',mappingTrace};
    }
    return {text:candidateText,syllables,unknown:'',status,reason:null,mappingTrace};
  }
  let text='';
  let targetIndex=0;
  for(const token of (sourceText.match(/\s+|[가-힣]+|[^\s가-힣]+/gu)||[])){
    if(/^\s+$/u.test(token)){text+=token;continue;}
    if(/^[가-힣]+$/u.test(token)){
      const count=[...token].length;
      text+=syllables.slice(targetIndex,targetIndex+count).join('');
      targetIndex+=count;
    }else if(token!=='.'){
      // Syllable dots are IPA notation, not Ukrainian practical punctuation.
      text+=token;
    }
  }
  if(status==='provisional'&&!allowProvisional){
    return {text:null,candidateText:text,syllables,unknown:'',status:'unavailable',candidateStatus:'provisional',reason:'provisional_mapping_requires_review',mappingTrace};
  }
  return {text,syllables,unknown:'',status,reason:null,mappingTrace};
}


// Exact profile/version/level allowlist for project-approved IPA→Ukrainian
// adapters. Narrow v36 approval covers its selected inventory and does not
// upgrade the source-phonology profile's partial-research status.
const NARROW_V36_PROFILE_KEY = `${NARROW_V36_IPA_PROFILE}@36:narrow`;
const ADAPTER_COMPATIBLE_IPA_PROFILES = new Set([NARROW_V36_PROFILE_KEY]);

export function adapterCompatibleIpaProfiles() {
  return Object.freeze([...ADAPTER_COMPATIBLE_IPA_PROFILES]);
}

export function ipaTargetForProfile(source, ipaResult, options = {}) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw new TypeError('IPA target options must be an object');
  }
  const allowProvisional = options.allowProvisional ?? false;
  const allowProjectApprovedPartial = options.allowProjectApprovedPartial ?? false;
  if (typeof allowProvisional !== 'boolean') {
    throw new TypeError('allowProvisional must be a boolean');
  }
  if (typeof allowProjectApprovedPartial !== 'boolean') {
    throw new TypeError('allowProjectApprovedPartial must be a boolean');
  }
  if (!ipaResult || typeof ipaResult !== 'object' || Array.isArray(ipaResult)) {
    return {
      text: null, syllables: [], unknown: '', status: 'unavailable',
      reason: 'ipa_profile_result_required', mappingTrace: []
    };
  }
  const profile = ipaResult.ipa_profile;
  const version = ipaResult.ipa_profile_version;
  const level = ipaResult.ipa_profile_level;
  const profileStatus = ipaResult.ipa_profile_status;
  if (typeof profile !== 'string' || !profile ||
      !Number.isInteger(version) || version < 1 ||
      typeof level !== 'string' || !level ||
      typeof profileStatus !== 'string' || !profileStatus ||
      typeof ipaResult.ipa !== 'string' || !ipaResult.ipa.trim()) {
    return {
      text: null, syllables: [], unknown: '', status: 'unavailable',
      reason: 'ipa_profile_metadata_incomplete', mappingTrace: []
    };
  }
  if (ipaResult.ipa_is_diagnostic_only === true || ipaResult.diagnostic_only === true) {
    return {
      text: null, syllables: [], unknown: '', status: 'unavailable',
      reason: 'diagnostic_ipa_not_accepted',
      ipa_profile: profile, ipa_profile_version: version,
      ipa_profile_level: level, ipa_profile_status: profileStatus,
      mappingTrace: []
    };
  }
  if (profile === NARROW_V36_IPA_PROFILE && version !== 36) {
    return {text:null,syllables:[],unknown:'',status:'unavailable',reason:'ipa_profile_version_mismatch',mappingTrace:[]};
  }
  if (profile === NARROW_V36_IPA_PROFILE && level !== 'narrow') {
    return {text:null,syllables:[],unknown:'',status:'unavailable',reason:'ipa_profile_level_mismatch',mappingTrace:[]};
  }
  const profileKey = `${profile}@${version}:${level}`;
  const projectApprovedPartial = allowProjectApprovedPartial &&
    ipaResult.target_compatible === true &&
    profileKey === NARROW_V36_PROFILE_KEY &&
    ['partial-research-only','soft-maximum-coverage'].includes(profileStatus);
  if (profileStatus !== 'adjudicated-compatible' && !projectApprovedPartial) {
    return {
      text: null, syllables: [], unknown: '', status: 'unavailable',
      reason: profileStatus === 'partial-research-only'
        ? 'ipa_profile_partial_research_only'
        : 'ipa_profile_not_adjudicated_compatible',
      ipa_profile: profile, ipa_profile_version: version,
      ipa_profile_level: level, ipa_profile_status: profileStatus,
      mappingTrace: []
    };
  }
  if (!ADAPTER_COMPATIBLE_IPA_PROFILES.has(profileKey)) {
    return {
      text: null, syllables: [], unknown: '', status: 'unavailable',
      reason: 'ipa_profile_not_allowlisted_for_target_adapter',
      ipa_profile: profile, ipa_profile_version: version,
      ipa_profile_level: level, ipa_profile_status: profileStatus,
      mappingTrace: []
    };
  }
  const adapted = ipaTargetForSource(source, ipaResult.ipa, {...options,ipaProfile:profile});
  return {
    ...adapted,
    ipa_profile: profile,
    ipa_profile_version: version,
    ipa_profile_level: level,
    ipa_profile_status: profileStatus
  };
}


/**
 * Explicit research-only target preview for typed, unapproved IPA profiles.
 * Unlike ipaTargetForProfile(), this never returns accepted target text.
 */
export function ipaResearchTargetCandidateForProfile(source, ipaResult, options = {}) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw new TypeError('IPA target options must be an object');
  }
  const allowProvisional = options.allowProvisional ?? true;
  if (typeof allowProvisional !== 'boolean') {
    throw new TypeError('allowProvisional must be a boolean');
  }
  if (!ipaResult || typeof ipaResult !== 'object' || Array.isArray(ipaResult)) {
    return {text:null,candidateText:null,status:'unavailable',reason:'ipa_profile_result_required',mappingTrace:[]};
  }
  const {ipa,ipa_profile:profile,ipa_profile_version:version,ipa_profile_level:level,ipa_profile_status:profileStatus}=ipaResult;
  const base={text:null,candidateText:null,status:'unavailable',mappingTrace:[],ipa_profile:profile,ipa_profile_version:version,ipa_profile_level:level,ipa_profile_status:profileStatus};
  if(typeof ipa!=='string'||!ipa.trim()||typeof profile!=='string'||!profile||!Number.isInteger(version)||version<1||typeof level!=='string'||!level||typeof profileStatus!=='string'||!profileStatus){
    return {...base,reason:'ipa_profile_metadata_incomplete'};
  }
  if(profile===NARROW_V36_IPA_PROFILE&&version!==36){
    return {...base,reason:'ipa_profile_version_mismatch'};
  }
  if(profile===NARROW_V36_IPA_PROFILE&&level!=='narrow'){
    return {...base,reason:'ipa_profile_level_mismatch'};
  }
  if(profile===NARROW_V36_IPA_PROFILE&&!NARROW_V36_IPA_TARGET_MAPPINGS.length){
    return {...base,reason:'narrow_profile_target_registry_unavailable'};
  }
  if(ipaResult.ipa_is_diagnostic_only===true||ipaResult.diagnostic_only===true){
    return {...base,reason:'diagnostic_ipa_not_accepted'};
  }
  if(profileStatus==='adjudicated-compatible'){
    return {...base,reason:'use_adjudicated_profile_renderer'};
  }
  if(!['partial-research-only','unadjudicated-cross-runtime','rule-supported-broad','available-research-representation','soft-maximum-coverage','provisional-soft-orthographic-fallback'].includes(profileStatus)){
    return {...base,reason:'ipa_profile_not_research_renderable'};
  }
  const rendered=ipaTargetForSource(source,ipa,{allowProvisional,ipaProfile:profile});
  const candidate=rendered.text??rendered.candidateText??null;
  if(candidate===null){
    return {...base,reason:rendered.reason||'unmapped_ipa_sequence',mappingTrace:rendered.mappingTrace||[],unknown:rendered.unknown||''};
  }
  return {...base,status:'research-candidate',reason:'research_profile_not_approved_for_target',candidateText:candidate,candidateStatus:rendered.status==='provisional'?'provisional':'research-only',mappingTrace:rendered.mappingTrace||[],syllables:rendered.syllables||[]};
}
