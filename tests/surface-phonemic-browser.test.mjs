import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { phonemicizeBrowser } from '../src/app/phonemic_ipa.js';

const here = dirname(fileURLToPath(import.meta.url));
const parity = JSON.parse(readFileSync(resolve(here, 'fixtures/surface-phonemic-parity-v1.json'), 'utf8'));
const segmentParity = JSON.parse(readFileSync(resolve(here, 'fixtures/surface-phonemic-segment-parity-v1.json'), 'utf8'));

test('browser surface phonemic adapter matches Python golden cases', () => {
  const cases = [
    ['국민', 'kuŋ.min'],
    ['신라', 'siɾ.ɾa'],
    ['각하', 'ka.kʰa'],
    ['값이', 'kap.s͈i'],
    ['국밥', 'kuk.p͈ap'],
    ['놓아', 'no.a'],
    ['굳이', 'ku.tɕi'],
    ['같이', 'ka.tɕʰi'],
    ['밭이', 'pa.tɕʰi'],
    ['땀받이', 't͈am.pa.tɕi'],
    ['벼훑이', 'pjʌ.huɾ.tɕʰi'],
    ['미닫이', 'miː.ta.tɕi'],
    ['곧이듣다', 'ko.tɕi.tɯt.t͈a'],
  ];
  for (const [input, expected] of cases) {
    const result = phonemicizeBrowser(input);
    assert.equal(result.profile_id, 'korean-surface-phonemic-ipa-v1', input);
    assert.equal(result.status, 'resolved', input);
    assert.equal(result.surface_phonemic, expected, input);
  }
});

test('browser adapter retains separate underlying and surface layers', () => {
  const result = phonemicizeBrowser('국민');
  assert.equal(result.underlying_phonemic, 'kuk.min');
  assert.equal(result.surface_phonemic, 'kuŋ.min');
  assert.notDeepEqual(result.underlying_segments, result.surface_segments);
});

test('browser adapter keeps palatalization within the eojeol boundary and abstains on ambiguous vowels', () => {
  const boundary = phonemicizeBrowser('굳 이');
  assert.equal(boundary.status, 'resolved');
  assert.equal(boundary.surface_phonemic, 'kut i');
  assert.ok(!boundary.rules.some(rule => rule.rule_id === 'R007' && rule.changed));

  const ambiguous = phonemicizeBrowser('외');
  assert.equal(ambiguous.status, 'ambiguous');
  assert.equal(ambiguous.surface_phonemic, null);
});

test('browser adapter respects word boundaries', () => {
  const result = phonemicizeBrowser('국 밥');
  assert.equal(result.status, 'resolved');
  assert.equal(result.surface_phonemic, 'kuk pap');
});

test('browser adapter preserves NIKL 미닫이 length with palatalization', () => {
  const result = phonemicizeBrowser('미닫이');
  assert.equal(result.status, 'resolved');
  assert.equal(result.surface_phonemic, 'miː.ta.tɕi');
  const longVowel = result.surface_segments.find(
    item => item.role === 'nucleus' && item.syllable_index === 0
  );
  assert.equal(longVowel.symbol, 'i');
  assert.equal(longVowel.features.length, 'long');
  assert.equal(longVowel.features.length_source, 'NIKL-ONLINE-QNA-313717');
  assert.equal(longVowel.provenance, 'nikl-normative-phonemic-length-v1');
});


test('browser adapter preserves dictionary-attested lexical vowel length', () => {
  const result = phonemicizeBrowser('유사성');
  assert.equal(result.status, 'resolved');
  assert.equal(result.surface_phonemic, 'juː.sa.s͈ʌŋ');
  const longVowel = result.surface_segments.find(
    item => item.role === 'nucleus' && item.syllable_index === 0
  );
  assert.equal(longVowel.symbol, 'ju');
  assert.equal(longVowel.features.length, 'long');
  assert.equal(longVowel.features.length_source, 'NIKL-BASIC-DICTIONARY-70710');
});


test('browser adapter matches the shared versioned Python/browser fixture', () => {
  for (const item of parity.cases) {
    const result = phonemicizeBrowser(item.input);
    assert.equal(result.profile_id, parity.profile_id, item.id);
    assert.equal(result.underlying_profile_id, parity.underlying_profile_id, item.id);
    assert.equal(result.status, item.status, item.id);
    assert.equal(result.underlying_phonemic, item.underlying_phonemic, item.id);
    assert.equal(result.surface_phonemic, item.surface_phonemic, item.id);
    const applied = new Set(result.rules.filter(rule => rule.changed).map(rule => rule.rule_id));
    const unresolved = new Set(result.unresolved_reasons.map(reason => reason.rule_id));
    assert.deepEqual([...new Set([...applied, ...unresolved])].sort(), item.expected_rule_ids, item.id);
  }
});


test('browser typed segments match shared provenance fixtures', () => {
  for (const item of segmentParity.cases) {
    const result = phonemicizeBrowser(item.input);
    assert.deepEqual(result.underlying_segments, item.underlying_segments, item.id + ' underlying');
    assert.deepEqual(result.surface_segments, item.surface_segments, item.id + ' surface');
  }
});
