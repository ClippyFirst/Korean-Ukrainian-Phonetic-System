import test from 'node:test';
import assert from 'node:assert/strict';
import { NARROW_V36_IPA_TARGET_MAPPINGS } from '../src/app/ipa_target_data.js';
import { parseIpaSegments } from '../src/app/ipa_segments.js';
import {
  ipaTargetForSource,
  ipaResearchTargetCandidateForProfile,
  traceIpaMappingDetailed
} from '../src/app/engine_ipa.js';

const NARROW_V36 = 'clippyfirst-korean-narrow-contextual-allophones-v36';

test('Narrow v36 uses its own Ukrainian correspondences without changing Native defaults', () => {
  const narrow = ipaTargetForSource('', 't͡ɕ t͡ɕʰ d͡ʑ k͈ ɕʰ', {
    ipaProfile: NARROW_V36,
    allowProvisional: true
  });
  assert.equal(narrow.text, 'цьч\'дзькс\'ь');
  assert.equal(narrow.status, 'model-selected');
  assert.ok(narrow.mappingTrace.every(row => row.mapping_source === 'narrow_v36_ipa_target_overrides'));

  const nativeDefault = ipaTargetForSource('', 't͡ɕ t͡ɕʰ d͡ʑ k͈ ɕʰ', {
    allowProvisional: true
  });
  assert.equal(nativeDefault.text, "чч'джккш");
  assert.ok(nativeDefault.mappingTrace.every(row => row.mapping_source !== 'narrow_v36_ipa_target_overrides'));
  assert.equal(ipaTargetForSource('', 'sʰ', {ipaProfile:NARROW_V36}).text, "с'");
  assert.equal(ipaTargetForSource('', 'sʰ').text, 'с');
});

test('Narrow v36 target choices preserve source IPA and trace metadata', () => {
  const cases = [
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
    ['d͡ʑu', 'дзю'],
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

test('typed Narrow v36 research candidate selects the Narrow map by profile id', () => {
  const result = ipaResearchTargetCandidateForProfile('값', {
    ipa: 't͡ɕ',
    ipa_profile: NARROW_V36,
    ipa_profile_version: 36,
    ipa_profile_level: 'narrow',
    ipa_profile_status: 'partial-research-only'
  });
  assert.equal(result.status, 'research-candidate');
  assert.equal(result.candidateText, 'ць');
  assert.equal(result.text, null);
  assert.equal(result.mappingTrace[0].mapping_source, 'narrow_v36_ipa_target_overrides');
});

test('unprofiled detailed IPA trace remains on the shared Native/default mapping set', () => {
  const narrow = traceIpaMappingDetailed('t͡ɕ', {ipaProfile:NARROW_V36});
  const normal = traceIpaMappingDetailed('t͡ɕ');
  assert.equal(narrow.tokens[0].ukrainian, 'ць');
  assert.equal(normal.tokens[0].ukrainian, 'ч');
});

test('every generated Narrow v36 mapping is reachable through the profile-scoped browser adapter', () => {
  assert.equal(NARROW_V36_IPA_TARGET_MAPPINGS.length, 104);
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


test('all 77 model-selected Narrow rows render by default and all 27 provisional rows stay candidate-only', () => {
  assert.equal(NARROW_V36_IPA_TARGET_MAPPINGS.length, 104);
  assert.equal(NARROW_V36_IPA_TARGET_MAPPINGS.filter(row => row.status === 'model-selected').length, 77);
  assert.equal(NARROW_V36_IPA_TARGET_MAPPINGS.filter(row => row.status === 'provisional').length, 27);
  assert.equal(new Set(NARROW_V36_IPA_TARGET_MAPPINGS.map(row => row.mapping_id)).size, 104);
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
