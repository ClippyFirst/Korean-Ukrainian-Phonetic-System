import test from 'node:test';
import assert from 'node:assert/strict';
import { IPA_TARGET_MAPPINGS, IPA_MAPPING_CONFLICTS, NARROW_V36_IPA_TARGET_MAPPINGS } from '../src/app/ipa_target_data.js';
import { parseIpaSegments } from '../src/app/ipa_segments.js';
import {
  ipaTargetForSource,
  ipaTargetForProfile,
  ipaResearchTargetCandidateForProfile,
  traceIpaMappingDetailed
} from '../src/app/engine_ipa.js';

const NARROW_V36 = 'clippyfirst-korean-narrow-contextual-allophones-v36';

test('typed Narrow v36 target adapter uses internal project approval while preserving partial IPA status', () => {
  const typed = {
    ipa: 't͡ɕ',
    ipa_profile: NARROW_V36,
    ipa_profile_version: 36,
    ipa_profile_level: 'narrow',
    ipa_profile_status: 'partial-research-only',
    target_compatible: true
  };
  const blocked = ipaTargetForProfile('', typed);
  assert.equal(blocked.status, 'unavailable');
  assert.equal(blocked.reason, 'ipa_profile_partial_research_only');

  const accepted = ipaTargetForProfile('', typed, {allowProjectApprovedPartial:true});
  assert.equal(accepted.status, 'model-selected');
  assert.equal(accepted.text, 'ч');
  assert.equal(accepted.ipa_profile_status, 'partial-research-only');

  const provisional = ipaTargetForProfile('', {...typed,ipa:'ɲɯ'}, {allowProjectApprovedPartial:true});
  assert.equal(provisional.status, 'unavailable');
  assert.equal(provisional.reason, 'provisional_mapping_requires_review');
  assert.equal(provisional.candidateText, 'ньи');

  const wrongVersion = ipaTargetForProfile('', {...typed,ipa_profile_version:35}, {allowProjectApprovedPartial:true});
  assert.equal(wrongVersion.status, 'unavailable');
  assert.equal(wrongVersion.reason, 'ipa_profile_version_mismatch');

  const diagnostic = ipaTargetForProfile('', {...typed,ipa_is_diagnostic_only:true}, {allowProjectApprovedPartial:true});
  assert.equal(diagnostic.status, 'unavailable');
  assert.equal(diagnostic.reason, 'diagnostic_ipa_not_accepted');
});


test('Narrow v36 uses its own Ukrainian correspondences without changing Native defaults', () => {
  const narrow = ipaTargetForSource('', 't͡ɕ t͡ɕʰ d͡ʑ k͈ ɕʰ', {
    ipaProfile: NARROW_V36,
    allowProvisional: true
  });
  assert.equal(narrow.text, 'чч\'джккс\'ь');
  assert.equal(narrow.status, 'model-selected');
  assert.ok(narrow.mappingTrace.every(row => row.mapping_source === 'narrow_v36_ipa_target_overrides'));

  const nativeDefault = ipaTargetForSource('', 't͡ɕ t͡ɕʰ d͡ʑ k͈ ɕʰ', {
    allowProvisional: true
  });
  assert.equal(nativeDefault.text, "чч'джккш");
  assert.ok(nativeDefault.mappingTrace.every(row => row.mapping_source !== 'narrow_v36_ipa_target_overrides'));
  assert.equal(ipaTargetForSource('', 'sʰ', {ipaProfile:NARROW_V36}).text, "с'");
  assert.equal(ipaTargetForSource('', 'sʰ').text, "с'", 'the shared/default adapter must preserve aspiration with the project apostrophe');
});

test('Narrow v36 target choices preserve source IPA and trace metadata', () => {
  const cases = [
    ['t͡ɕ', 'ч'], ['t͡ɕ͈', 'чч'],
    ['t͡ɕa̠', 'ча'], ['t͡ɕʌ̹', 'чо'], ['t͡ɕo̞', 'чо'], ['t͡ɕe̞', 'че'],
    ['t͡ɕɛ̝', 'че'], ['t͡ɕø̞', 'че'], ['t͡ɕi', 'чі'], ['t͡ɕu', 'чу'],
    ['ɸʷ', 'ф'],
    ['β', 'в'],
    ['ɣ', 'г'],
    ['ʝ', 'й'],
    ['ø̞', 'е'],
    ['y', 'і'],
    ['ɰi', 'йі'],
    ['t͡ɕʰ', 'ч\''],
    ['sʰ', 'с\''], 
    ['t͡ɕʰa̠', 'ч\'а'], 
    ['t͡ɕʰi', 'ч\'і'], 
    ['ɕʰi', 'с\'і'], 
    ['d͡ʑu', 'джу'],
    ['ʎi', 'лі'],
    ['ø', 'е'],
    ['ɛ', 'е'],
    ['ɕ', 'сь'],
    ['wi', 'ві'],
    ['kʰjʌ', 'к\'йо'], 
    ['ɕʰɥi', 'с\'ьюі'],
    ['ʃʰ', 'ш\'']
  ];
  for (const [ipa, target] of cases) {
    const result = ipaTargetForSource('', ipa, {ipaProfile:NARROW_V36,allowProvisional:true});
    assert.equal(result.text, target, ipa);
    assert.equal(result.mappingTrace[0].ipa, ipa);
    assert.equal(result.mappingTrace[0].ukrainian, target);
    assert.equal(result.mappingTrace[0].mapping_source, 'narrow_v36_ipa_target_overrides');
  }
});


test('Narrow v36 preserves fortition with doubled Ukrainian targets', () => {
  const cases = [
    ['k͈','кк'],['t͈','тт'],['p͈','пп'],['s͈','сс'],
    ['t͡ɕ͈','чч'],
    ['t͡ɕ͈a̠','чча'],['t͡ɕ͈ʌ̹','ччо'],['t͡ɕ͈e̞','чче'],
    ['t͡ɕ͈i','ччі'],['t͡ɕ͈u','ччу'],
    ['t͡ɕ͈o̞','ччо'],['t͡ɕ͈ɛ̝','чче'],['t͡ɕ͈ø̞','чче']
  ];
  for (const [ipa,target] of cases) {
    const result=ipaTargetForSource('',ipa,{ipaProfile:NARROW_V36});
    assert.equal(result.status,'model-selected',ipa);
    assert.equal(result.text,target,ipa);
    assert.ok(result.mappingTrace.every(row=>row.mapping_source==='narrow_v36_ipa_target_overrides'),ipa);
    assert.ok(result.mappingTrace.some(row=>row.ipa===ipa),ipa);
  }
});


test('Narrow provisional fortis-sibilant candidates preserve doubling without entering accepted output', () => {
  for (const [ipa,target] of [['ɕ͈','ссь'],['ʃ͈','шш']]) {
    const blocked=ipaTargetForSource('',ipa,{ipaProfile:NARROW_V36});
    assert.equal(blocked.status,'unavailable',ipa);
    assert.equal(blocked.reason,'provisional_mapping_requires_review',ipa);
    assert.equal(blocked.candidateText,target,ipa);
    const candidate=ipaTargetForSource('',ipa,{ipaProfile:NARROW_V36,allowProvisional:true});
    assert.equal(candidate.status,'provisional',ipa);
    assert.equal(candidate.text,target,ipa);
  }
});

test('Narrow v36 voiced alveolo-palatal affricate follows the selected дж target, never дз', () => {
  const cases=[['d͡ʑ','дж'],['d͡ʑa̠','джа'],['d͡ʑʌ̹','джо'],['d͡ʑe̞','дже'],['d͡ʑi','джі'],['d͡ʑu','джу']];
  for (const [ipa,target] of cases) {
    const result=ipaTargetForSource('',ipa,{ipaProfile:NARROW_V36});
    assert.equal(result.status,'model-selected',ipa);
    assert.equal(result.text,target,ipa);
  }
});

test('typed Narrow v36 research candidate selects the Narrow map by profile id', () => {
  const result = ipaResearchTargetCandidateForProfile('값', {
    ipa: 't͡ɕ',
    ipa_profile: NARROW_V36,
    ipa_profile_version: 36,
    ipa_profile_level: 'narrow',
    ipa_profile_status: 'partial-research-only'
  });
  assert.equal(result.status, 'research-candidate');
  assert.equal(result.candidateText, 'ч');
  assert.equal(result.text, null);
  assert.equal(result.mappingTrace[0].mapping_source, 'narrow_v36_ipa_target_overrides');
});

test('unprofiled detailed IPA trace remains on the shared Native/default mapping set', () => {
  const narrow = traceIpaMappingDetailed('t͡ɕ', {ipaProfile:NARROW_V36});
  const normal = traceIpaMappingDetailed('t͡ɕ');
  assert.equal(narrow.tokens[0].ukrainian, 'ч');
  assert.equal(normal.tokens[0].ukrainian, 'ч');
});

test('every generated Narrow v36 mapping is reachable through the profile-scoped browser adapter', () => {
  assert.equal(NARROW_V36_IPA_TARGET_MAPPINGS.length, 111);
  for (const row of NARROW_V36_IPA_TARGET_MAPPINGS) {
    const result = ipaTargetForSource('', row.source_ipa, {
      ipaProfile: NARROW_V36,
      allowProvisional: true
    });
    assert.equal(result.text, row.target_grapheme, row.source_ipa);
    assert.equal(result.mappingTrace[0].mapping_id, row.mapping_id, row.source_ipa);
    assert.equal(result.mappingTrace[0].status, row.status, row.source_ipa);
  }
});

test('Narrow v36-only IPA bases are recognized by the inspectable segment parser', () => {
  const parsed = parseIpaSegments('ʎɰcɘ');
  assert.deepEqual(parsed.filter(item => item.kind === 'segment').map(item => item.base), ['ʎ','ɰ','c','ɘ']);
  assert.deepEqual(parsed.filter(item => item.kind === 'unknown'), []);
  assert.equal(parsed[0].features.place, 'palatal');
  assert.equal(parsed[1].features.place, 'velar');
  assert.equal(parsed[2].features.place, 'palatal');
  assert.equal(parsed[3].features.major_class, 'vowel');
});

test('every selected Narrow v36 source phone/sequence resolves without provisional fallback', () => {
  const selected = [
    'k','t','p','ɡ','d','b','k͈','t͈','p͈','kʰ','tʰ','pʰ',
    't͡ɕ','t͡ɕ͈','t͡ɕʰ','d͡ʑ','sʰ','ɕʰ','s͈',
    'm','n','ŋ','ɲ','ɾ','l','ʎ','k̚','t̚','p̚',
    'h','ç','x','ɸʷ','ʝ','ɣ','β','ɦ',
    'a̠','ʌ̹','o̞','e̞','ɛ̝','ø̞','i','u','ɯ',
    'ja̠','jɛ̝','jʌ̹','je̞','jo','ju','wa̠','wɛ̝','wʌ̹','we̞','ɰi'
  ];
  for (const ipa of selected) {
    const result = ipaTargetForSource('', ipa, {ipaProfile:NARROW_V36});
    assert.equal(result.status, 'model-selected', ipa);
    assert.ok(result.text, ipa);
    assert.ok(result.mappingTrace.every(row => row.status === 'model-selected'), ipa);
  }
});

test('exact inherited correspondences remain shared for Narrow and default callers', () => {
  const exact = {
    k:'к',t:'т',p:'п',b:'б',d:'д','ɡ':'ґ',m:'м',n:'н',x:'х','ɦ':'г',i:'і',u:'у'
  };
  for (const [ipa, expected] of Object.entries(exact)) {
    const shared = ipaTargetForSource('', ipa);
    const narrow = ipaTargetForSource('', ipa, {ipaProfile:NARROW_V36});
    assert.equal(shared.text, expected, ipa);
    assert.equal(narrow.text, expected, ipa);
    assert.notEqual(narrow.mappingTrace[0].mapping_source, 'narrow_v36_ipa_target_overrides');
  }
});


test('all 83 model-selected Narrow rows render by default and all 28 provisional rows stay candidate-only', () => {
  assert.equal(NARROW_V36_IPA_TARGET_MAPPINGS.length, 111);
  assert.equal(NARROW_V36_IPA_TARGET_MAPPINGS.filter(row => row.status === 'model-selected').length, 83);
  assert.equal(NARROW_V36_IPA_TARGET_MAPPINGS.filter(row => row.status === 'provisional').length, 28);
  assert.equal(new Set(NARROW_V36_IPA_TARGET_MAPPINGS.map(row => row.mapping_id)).size, 111);
  for (const row of NARROW_V36_IPA_TARGET_MAPPINGS) {
    const result = ipaTargetForSource('', row.source_ipa, {ipaProfile:NARROW_V36});
    if (row.status === 'model-selected') {
      assert.equal(result.status, 'model-selected', row.source_ipa);
      assert.equal(result.text, row.target_grapheme, row.source_ipa);
    } else {
      assert.equal(result.status, 'unavailable', row.source_ipa);
      assert.equal(result.reason, 'provisional_mapping_requires_review', row.source_ipa);
      assert.equal(result.text, null, row.source_ipa);
      assert.equal(result.candidateText, row.target_grapheme, row.source_ipa);
    }
  }
});

test('Narrow typed profile identity requires exact v36 and narrow metadata', () => {
  const base = {
    ipa: 't͡ɕ',
    ipa_profile: NARROW_V36,
    ipa_profile_version: 36,
    ipa_profile_level: 'narrow',
    ipa_profile_status: 'partial-research-only'
  };
  assert.equal(ipaResearchTargetCandidateForProfile('', {...base,ipa_profile_version:35}).reason,
    'ipa_profile_version_mismatch');
  assert.equal(ipaResearchTargetCandidateForProfile('', {...base,ipa_profile_level:'broad'}).reason,
    'ipa_profile_level_mismatch');
});

test('selected Narrow override keys cannot silently fall back to the shared map', () => {
  const selectedOverrides = new Set([
    'k͈','t͈','p͈','kʰ','tʰ','pʰ','t͡ɕ','t͡ɕ͈','t͡ɕʰ','d͡ʑ',
    'sʰ','ɕʰ','s͈','ç','ɸʷ','ʝ','ɣ','β','ø̞',
    'ja̠','jɛ̝','jʌ̹','je̞','wa̠','wɛ̝','wʌ̹','we̞','ɰi'
  ]);
  const selected = [
    'k','t','p','ɡ','d','b','k͈','t͈','p͈','kʰ','tʰ','pʰ',
    't͡ɕ','t͡ɕ͈','t͡ɕʰ','d͡ʑ','sʰ','ɕʰ','s͈',
    'm','n','ŋ','ɲ','ɾ','l','ʎ','k̚','t̚','p̚',
    'h','ç','x','ɸʷ','ʝ','ɣ','β','ɦ',
    'a̠','ʌ̹','o̞','e̞','ɛ̝','ø̞','i','u','ɯ',
    'ja̠','jɛ̝','jʌ̹','je̞','jo','ju','wa̠','wɛ̝','wʌ̹','we̞','ɰi'
  ];
  assert.equal(selected.length, 57);
  for (const ipa of selected) {
    const result = ipaTargetForSource('', ipa, {ipaProfile:NARROW_V36});
    assert.equal(result.status, 'model-selected', ipa);
    assert.ok(result.mappingTrace.length, ipa);
    assert.equal(
      result.mappingTrace.some(row => row.mapping_source === 'narrow_v36_ipa_target_overrides'),
      selectedOverrides.has(ipa),
      ipa
    );
  }
});

test('unselected post-sonorant h interaction candidates remain compositional and provisional where required', () => {
  const cases = [
    ['ɾɦ','рг','model-selected'],
    ['ɾʝ','рй','model-selected'],
    ['ɭɦ','лг','provisional'],
    ['ɭʝ','лй','provisional']
  ];
  for (const [ipa, expected, status] of cases) {
    const result = ipaTargetForSource('', ipa, {ipaProfile:NARROW_V36,allowProvisional:true});
    assert.equal(result.text, expected, ipa);
    assert.equal(result.status, status, ipa);
  }
});


const NARROW_V36_CONSONANTS = [
  'k','t','p','ɡ','d','b','k͈','t͈','p͈','kʰ','tʰ','pʰ',
  't͡ɕ','t͡ɕ͈','t͡ɕʰ','d͡ʑ','sʰ','ɕʰ','s͈',
  'm','n','ŋ','ɲ','ɾ','l','ʎ','k̚','t̚','p̚',
  'h','ç','x','ɸʷ','ʝ','ɣ','β','ɦ'
];
const NARROW_V36_VOWELS = ['a̠','ʌ̹','o̞','e̞','ɛ̝','ø̞','i','u','ɯ'];
const ALL_TARGET_KEYS = new Set([
  ...IPA_TARGET_MAPPINGS.map(row => row.source_ipa),
  ...NARROW_V36_IPA_TARGET_MAPPINGS.map(row => row.source_ipa)
]);
const NARROW_KEYS = new Set(NARROW_V36_IPA_TARGET_MAPPINGS.map(row => row.source_ipa));
const ACTIVE_CONFLICTS = new Set(
  Object.keys(IPA_MAPPING_CONFLICTS).filter(key => !NARROW_KEYS.has(key))
);
const IPA_MODIFIERS = ['ʰ','ʱ','ʲ','ʷ','ː','ˑ','͈','͉','̚','̃','̥','̬','̩','̯','̝','̞','̹','̜','̟','̠'];
const IPA_VOWEL_BASES = new Set(['i','y','ɨ','ɯ','u','e','ɛ','ø','ɤ','o','ʌ','ə','ɐ','ɘ','a','ɑ','ɔ','æ','ɪ','ʊ','ʏ','œ']);
function endsInVowel(ipa) {
  const lastBase = [...ipa].reverse().find(char => !/\p{M}/u.test(char));
  return IPA_VOWEL_BASES.has(lastBase);
}
function isExplicitlyMapped(ipa) {
  return ALL_TARGET_KEYS.has(ipa) && !ACTIVE_CONFLICTS.has(ipa);
}

test('Narrow v36 palatal-nasal plus all selected vowel qualities has explicit orthographic handling', () => {
  const expected = [
    ['ɲa̠','ня','model-selected'],
    ['ɲʌ̹','ньо','model-selected'],
    ['ɲo̞','ньо','model-selected'],
    ['ɲe̞','нє','model-selected'],
    ['ɲɛ̝','нє','model-selected'],
    ['ɲø̞','нє','model-selected'],
    ['ɲi','ні','provisional'],
    ['ɲu','ню','model-selected'],
    ['ɲɯ','ньи','provisional']
  ];
  for (const [ipa, target, status] of expected) {
    const candidate = ipaTargetForSource('', ipa, {ipaProfile:NARROW_V36,allowProvisional:true});
    assert.equal(candidate.text, target, ipa);
    assert.equal(candidate.status, status, ipa);
    const normal = ipaTargetForSource('', ipa, {ipaProfile:NARROW_V36});
    if (status === 'provisional') {
      assert.equal(normal.text, null, ipa);
      assert.equal(normal.candidateText, target, ipa);
      assert.equal(normal.candidateStatus, 'provisional', ipa);
    } else {
      assert.equal(normal.text, target, ipa);
    }
  }
});

test('Narrow v36 exhaustively renders all onset–vowel pairs and consonant–vowel–consonant combinations', () => {
  let cvChecked = 0, checked = 0, provisional = 0;
  for (const onset of NARROW_V36_CONSONANTS) {
    for (const nucleus of NARROW_V36_VOWELS) {
      const cv = onset + nucleus;
      const cvCandidate = ipaTargetForSource('', cv, {ipaProfile:NARROW_V36,allowProvisional:true});
      assert.ok(cvCandidate.status === 'model-selected' || cvCandidate.status === 'provisional', cv);
      assert.ok(cvCandidate.text, cv);
      assert.equal(cvCandidate.mappingTrace.map(row => row.ipa).join(''), cv, cv);
      const cvNormal = ipaTargetForSource('', cv, {ipaProfile:NARROW_V36});
      if (cvCandidate.status === 'provisional') {
        assert.equal(cvNormal.status, 'unavailable', cv);
        assert.equal(cvNormal.reason, 'provisional_mapping_requires_review', cv);
        assert.equal(cvNormal.text, null, cv);
        assert.equal(cvNormal.candidateText, cvCandidate.text, cv);
      } else {
        assert.equal(cvNormal.status, 'model-selected', cv);
        assert.equal(cvNormal.text, cvCandidate.text, cv);
      }
      cvChecked++;
      for (const coda of NARROW_V36_CONSONANTS) {
        const ipa = onset + nucleus + coda;
        const candidate = ipaTargetForSource('', ipa, {ipaProfile:NARROW_V36,allowProvisional:true});
        assert.ok(candidate.status === 'model-selected' || candidate.status === 'provisional', ipa);
        assert.ok(candidate.text, ipa);
        assert.equal(candidate.mappingTrace.map(row => row.ipa).join(''), ipa, ipa);
        const normal = ipaTargetForSource('', ipa, {ipaProfile:NARROW_V36});
        if (candidate.status === 'provisional') {
          provisional++;
          assert.equal(normal.status, 'unavailable', ipa);
          assert.equal(normal.reason, 'provisional_mapping_requires_review', ipa);
          assert.equal(normal.text, null, ipa);
          assert.equal(normal.candidateText, candidate.text, ipa);
        } else {
          assert.equal(normal.status, 'model-selected', ipa);
          assert.equal(normal.text, candidate.text, ipa);
        }
        checked++;
      }
    }
  }
  assert.equal(cvChecked, 37 * 9);
  assert.equal(checked, 37 * 9 * 37);
  assert.equal(checked, 12321);
  assert.equal(provisional, 296);
});

test('every supported and unsupported single/pair diacritic combination is explicit or fails closed', () => {
  const NARROW_V36_GLIDE_SEQUENCES = [
  'ja̠','jɛ̝','jʌ̹','je̞','jo','ju','wa̠','wɛ̝','wʌ̹','we̞','ɰi'
];
const segments = [...NARROW_V36_CONSONANTS, ...NARROW_V36_VOWELS, ...NARROW_V36_GLIDE_SEQUENCES];
  let singleChecks = 0, pairChecks = 0;
  for (const segment of segments) {
    for (const mark of IPA_MODIFIERS) {
      const ipa = segment + mark;
      const result = ipaTargetForSource('', ipa, {ipaProfile:NARROW_V36,allowProvisional:true});
      const lengthAllowed = mark === 'ː' && endsInVowel(segment);
      if (isExplicitlyMapped(ipa) || lengthAllowed) {
        assert.notEqual(result.status, 'unavailable', ipa);
        if (lengthAllowed) {
          assert.ok(traceIpaMappingDetailed(ipa, {ipaProfile:NARROW_V36}).features.some(feature => feature.feature === 'vowel-length'), ipa);
          assert.ok(result.mappingTrace.length, ipa);
        }
      } else {
        assert.equal(result.status, 'unavailable', ipa);
        assert.equal(result.text, null, ipa);
      }
      singleChecks++;
    }
    for (const first of IPA_MODIFIERS) {
      for (const second of IPA_MODIFIERS) {
        const ipa = segment + first + second;
        const preceding = segment + first;
        const lengthAllowed = second === 'ː' && isExplicitlyMapped(preceding) && endsInVowel(preceding);
        const result = ipaTargetForSource('', ipa, {ipaProfile:NARROW_V36,allowProvisional:true});
        if (isExplicitlyMapped(ipa) || lengthAllowed) {
          assert.notEqual(result.status, 'unavailable', ipa);
          if (lengthAllowed) assert.ok(traceIpaMappingDetailed(ipa, {ipaProfile:NARROW_V36}).features.some(feature => feature.feature === 'vowel-length'), ipa);
        } else {
          assert.equal(result.status, 'unavailable', ipa);
          assert.equal(result.text, null, ipa);
        }
        pairChecks++;
      }
    }
  }
  assert.equal(singleChecks, 57 * 20);
  assert.equal(pairChecks, 57 * 20 * 20);
});

test('vowel length is accepted after vowels and rejected after consonants or misplaced marks', () => {
  for (const ipa of ['aː','a̠ː','ʌ̹ː','ø̞ː','ɰiː','kʰjʌː','haːn']) {
    const result = ipaTargetForSource('', ipa, {ipaProfile:NARROW_V36,allowProvisional:true});
    assert.ok(result.status === 'model-selected' || result.status === 'provisional', ipa);
    assert.ok(traceIpaMappingDetailed(ipa, {ipaProfile:NARROW_V36}).features.some(feature => feature.feature === 'vowel-length'), ipa);
  }
  for (const ipa of ['kː','t͡ɕː','kʰː','aːː','ːa','a.ː','hanː']) {
    const result = ipaTargetForSource('', ipa, {ipaProfile:NARROW_V36,allowProvisional:true});
    assert.equal(result.status, 'unavailable', ipa);
    assert.equal(result.text, null, ipa);
    assert.equal(result.reason, 'invalid_vowel_length_marker_position', ipa);
  }
});

test('IPA tie-bar affricates are only recognized when the complete tied sequence is registered', () => {
  const bases = ['p','b','t','d','k','ɡ','s','z','ɕ','ʑ','ʃ','ʒ','x','ç'];
  const expected = new Map([
    ['t͡s','ц'],['d͡z','дз'],['t͡ɕ','ч'],['d͡ʑ','дж'],['t͡ʃ','ч'],['d͡ʒ','дж']
  ]);
  for (const left of bases) for (const right of bases) {
    const ipa = left + '͡' + right;
    const result = ipaTargetForSource('', ipa, {ipaProfile:NARROW_V36,allowProvisional:true});
    if (expected.has(ipa)) {
      assert.equal(result.text, expected.get(ipa), ipa);
    } else {
      assert.equal(result.status, 'unavailable', ipa);
      assert.equal(result.text, null, ipa);
    }
  }
});

test('segment parser treats six tied affricates as atomic and unsupported tie bars as unknown', () => {
  const parsed = parseIpaSegments('t͡s d͡z t͡ɕ d͡ʑ t͡ʃ d͡ʒ t͜s d͜z t͜ɕ d͜ʑ t͜ʃ d͜ʒ');
  const segments = parsed.filter(item => item.kind === 'segment');
  assert.deepEqual(segments.map(item => item.base), ['ts','dz','tɕ','dʑ','tʃ','dʒ','ts','dz','tɕ','dʑ','tʃ','dʒ']);
  assert.equal(parsed.filter(item => item.kind === 'unknown').length, 0);
  const unsupported = parseIpaSegments('k͡x');
  assert.ok(unsupported.some(item => item.kind === 'unknown' && item.ipa === '͡'));
});

test('segment parser recognizes every declared non-tie IPA modifier without dropping it', () => {
  for (const mark of IPA_MODIFIERS) {
    const parsed = parseIpaSegments('k' + mark);
    assert.equal(parsed[0].kind, 'segment', mark);
    assert.ok(parsed[0].modifiers.includes(mark), mark);
    assert.ok(parsed[0].ipa.includes(mark), mark);
  }
});
