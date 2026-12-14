import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateMode as evaluateSurface } from '../scripts/benchmark_kozak_kim_seoul_browser.mjs';
import { evaluateMode as evaluateIpa } from '../scripts/benchmark_kozak_kim_seoul_ipa.mjs';
import { ACTIVE_MODES as surfaceModes, evaluateMode as evaluateSurfaceMode } from '../scripts/benchmark_kozak_kim_seoul_browser.mjs';
import { ACTIVE_MODES as ipaModes, evaluateMode as evaluateIpaMode } from '../scripts/benchmark_kozak_kim_seoul_ipa.mjs';

const typedFallbackEngine = {
  convert() {
    return {
      ipa: 'p',
      surfaceHangul: '학교',
      pronunciation_status: 'resolved',
      phonetic_result_type: 'mixed-surface-ipa-and-orthographic-fallback',
      trace: [{ status: 'super-soft-orthographic-fallback' }],
      ipa_profile: 'browser-super-soft-maximum-coverage-v1',
      ipa_profile_version: 1,
      ipa_profile_status: 'unadjudicated-cross-runtime',
      target_status: 'provisional',
    };
  },
};

test('Seoul Hangul surface scorer excludes typed orthographic fallback from accuracy', () => {
  const pairs = [{ source: '학교', gold: '학꾜', weight: 2 }];
  const result = evaluateSurface(pairs, typedFallbackEngine, 'super-soft', 2);
  assert.equal(result.summary.scored_occurrences, 0);
  assert.equal(result.summary.output_available_occurrences, 2);
  assert.equal(result.summary.output_availability_rate, 1);
  assert.equal(result.summary.exact_matches, 0);
  assert.equal(result.summary.typed_fallback_occurrences, 2);
  assert.equal(result.summary.cer_scored_only, null);
  assert.equal(result.summary.cer_with_abstentions_as_deletions, 1);
  assert.equal(result.outputs.get(JSON.stringify(['학교', '학꾜'])).status, 'typed_fallback');
});

test('Seoul phonemic IPA scorer excludes typed orthographic fallback from accuracy', () => {
  const pairs = [{ source: '학교', gold: 'hak̚k͈jo', weight: 2 }];
  const result = evaluateIpa(pairs, typedFallbackEngine, 'super-soft', 2);
  assert.equal(result.summary.scored_occurrences, 0);
  assert.equal(result.summary.output_available_occurrences, 2);
  assert.equal(result.summary.output_availability_rate, 1);
  assert.equal(result.summary.exact_matches, 0);
  assert.equal(result.summary.typed_fallback_occurrences, 2);
  assert.equal(result.summary.cer_scored_only, null);
  assert.equal(result.summary.cer_with_abstentions_as_deletions, 1);
  assert.equal(result.outputs.get(JSON.stringify(['학교', 'hak̚k͈jo'])).status, 'typed_fallback');
});

const unresolvedPassthroughEngine = {
  convert() {
    return {
      ipa: '',
      surfaceHangul: '학교',
      pronunciation_status: 'unresolved',
      phonetic_result_type: 'unresolved',
      trace: [],
      ipa_profile: 'clippyfirst-korean-broad-v1',
      ipa_profile_version: 1,
      ipa_profile_status: 'unadjudicated-cross-runtime',
      target_status: 'unavailable',
    };
  },
};

test('unresolved Hangul passthrough is not counted as candidate availability', () => {
  const pairs = [{ source: '학교', gold: '학꾜', weight: 1 }];
  const result = evaluateSurface(pairs, unresolvedPassthroughEngine, 'strict', 1);
  assert.equal(result.summary.scored_occurrences, 0);
  assert.equal(result.summary.output_available_occurrences, 0);
  assert.equal(result.summary.output_availability_rate, 0);
});

test('unresolved empty IPA is not counted as candidate availability', () => {
  const pairs = [{ source: '학교', gold: 'hak̚k͈jo', weight: 1 }];
  const result = evaluateIpa(pairs, unresolvedPassthroughEngine, 'strict', 1);
  assert.equal(result.summary.scored_occurrences, 0);
  assert.equal(result.summary.output_available_occurrences, 0);
  assert.equal(result.summary.output_availability_rate, 0);
});


test('Seoul diagnostics use only the active Strict and Soft morphology policies', () => {
  assert.deepEqual(surfaceModes, ['strict', 'soft']);
  assert.deepEqual(ipaModes, ['strict', 'soft']);
});

test('Seoul availability is reported per active mode without a monotonicity gate', () => {
  const surfaceEngine = {
    convert(_source, options) {
      if (options.morphologyMode === 'strict') {
        return { ipa: 'p', surfaceHangul: '학꾜', pronunciation_status: 'resolved', trace: [] };
      }
      return { ipa: '', surfaceHangul: null, pronunciation_status: 'unresolved', trace: [] };
    },
  };
  const ipaEngine = {
    convert(_source, options) {
      if (options.morphologyMode === 'strict') return { ipa: 'hak̚k͈jo', pronunciation_status: 'resolved', trace: [] };
      return { ipa: '', pronunciation_status: 'unresolved', trace: [] };
    },
  };
  const pairs = [{ source: '학교', gold: '학꾜', weight: 1 }];
  const surfaceStrict = evaluateSurfaceMode(pairs, surfaceEngine, 'strict', 1);
  const surfaceSoft = evaluateSurfaceMode(pairs, surfaceEngine, 'soft', 1);
  const ipaStrict = evaluateIpaMode([{ source: '학교', gold: 'hak̚k͈jo', weight: 1 }], ipaEngine, 'strict', 1);
  const ipaSoft = evaluateIpaMode([{ source: '학교', gold: 'hak̚k͈jo', weight: 1 }], ipaEngine, 'soft', 1);
  assert.equal(surfaceStrict.summary.output_available_occurrences, 1);
  assert.equal(surfaceSoft.summary.output_available_occurrences, 0);
  assert.equal(ipaStrict.summary.output_available_occurrences, 1);
  assert.equal(ipaSoft.summary.output_available_occurrences, 0);
});


test('Seoul Strict and Soft benchmarks pin the same broad IPA profile', () => {
  const surfaceProfiles = [];
  const surfaceEngine = {
    convert(_source, options) {
      surfaceProfiles.push(options.ipaProfile);
      return { ipa: 'p', surfaceHangul: '학꾜', pronunciation_status: 'resolved', trace: [] };
    },
  };
  const ipaProfiles = [];
  const ipaEngine = {
    convert(_source, options) {
      ipaProfiles.push(options.ipaProfile);
      return { ipa: 'hak̚k͈jo', pronunciation_status: 'resolved', trace: [] };
    },
  };
  const surfacePairs = [{ source: '학교', gold: '학꾜', weight: 1 }];
  const ipaPairs = [{ source: '학교', gold: 'hak̚k͈jo', weight: 1 }];
  for (const mode of ['strict', 'soft']) {
    evaluateSurfaceMode(surfacePairs, surfaceEngine, mode, 1);
    evaluateIpaMode(ipaPairs, ipaEngine, mode, 1);
  }
  assert.deepEqual(surfaceProfiles, ['clippyfirst-korean-broad-v1', 'clippyfirst-korean-broad-v1']);
  assert.deepEqual(ipaProfiles, ['clippyfirst-korean-broad-v1', 'clippyfirst-korean-broad-v1']);
});
