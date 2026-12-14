import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateMode as evaluateSurface } from '../scripts/benchmark_kozak_kim_seoul_browser.mjs';
import { evaluateMode as evaluateIpa } from '../scripts/benchmark_kozak_kim_seoul_ipa.mjs';
import { assertAvailabilityPolicy as assertSurfaceAvailability } from '../scripts/benchmark_kozak_kim_seoul_browser.mjs';
import { assertAvailabilityPolicy as assertIpaAvailability } from '../scripts/benchmark_kozak_kim_seoul_ipa.mjs';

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


test('mode-specific profiles may have non-monotonic availability while Super-soft remains complete', () => {
  const modeSummaries = [
    { mode: 'strict', output_available_occurrences: 8 },
    { mode: 'soft', output_available_occurrences: 6 },
    { mode: 'super-soft', output_available_occurrences: 10 },
  ];
  assert.doesNotThrow(() => assertSurfaceAvailability(modeSummaries, 10));
  assert.doesNotThrow(() => assertIpaAvailability(modeSummaries, 10));
  const incomplete = [...modeSummaries.slice(0, 2), { mode: 'super-soft', output_available_occurrences: 9 }];
  assert.throws(() => assertSurfaceAvailability(incomplete, 10), /Super-soft candidate output availability must be 100%/u);
  assert.throws(() => assertIpaAvailability(incomplete, 10), /Super-soft candidate output availability must be 100%/u);
});
