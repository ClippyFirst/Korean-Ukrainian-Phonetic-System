import { test } from 'node:test';
import assert from 'node:assert/strict';
import { phonemicizeBrowser } from '../src/app/phonemic_ipa.js';

test('browser surface phonemic adapter matches Python golden cases', () => {
  const cases = [
    ['국민', 'kuŋ.min'],
    ['신라', 'siɾ.ɾa'],
    ['각하', 'ka.kʰa'],
    ['값이', 'kap.s͈i'],
    ['국밥', 'kuk.p͈ap'],
    ['놓아', 'no.a'],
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

test('browser adapter abstains on unlicensed palatalization and ambiguous vowels', () => {
  const unlicensed = phonemicizeBrowser('굳이');
  assert.equal(unlicensed.status, 'unresolved');
  assert.equal(unlicensed.surface_phonemic, null);
  assert.ok(unlicensed.unresolved_reasons.length > 0);

  const ambiguous = phonemicizeBrowser('외');
  assert.equal(ambiguous.status, 'ambiguous');
  assert.equal(ambiguous.surface_phonemic, null);
});

test('browser adapter respects word boundaries', () => {
  const result = phonemicizeBrowser('국 밥');
  assert.equal(result.status, 'resolved');
  assert.equal(result.surface_phonemic, 'kuk pap');
});

test('browser adapter preserves dictionary-attested lexical vowel length', () => {
  const result = phonemicizeBrowser('유사성');
  assert.equal(result.status, 'resolved');
  assert.equal(result.surface_phonemic, 'juː.sa.s͈ʌŋ');
  const longVowel = result.surface_segments.find(
    item => item.role === 'nucleus' && item.syllable_index === 0
  );
  assert.equal(longVowel.features.length, 'long');
  assert.equal(longVowel.features.length_source, 'NIKL-BASIC-DICTIONARY-70710');
});
