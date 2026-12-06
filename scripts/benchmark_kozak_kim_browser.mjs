#!/usr/bin/env node
/**
 * Direct diagnostic of the browser-side deterministic Kozak Kim engine.
 *
 * This is intentionally separate from the Python reference engine and the
 * ordinary g2pK service path. It scores IPA from token.canonical against the
 * UGTPHON token.phoneme field. Ukrainian target availability is reported but
 * never used to decide whether a resolved IPA can be scored.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createEngine } from '../src/app/engine.js';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const HANGUL_TOKEN = /^[\uac00-\ud7a3]+$/u;
const IGNORABLE_DIACRITICS = new Set(['\u031d', '\u0339', '\u031e', '\u0320']);
const TIE_BAR = '\u0361';
const TIE_BAR_BELOW = String.fromCharCode(0x035c);

function readProjectFile(path) {
  return readFileSync(resolve(ROOT, path), 'utf8');
}

function mergeLexicalCsv(base, extra) {
  const baseLines = base.split(/\r?\n/u);
  const extraLines = extra.split(/\r?\n/u);
  const baseHeader = baseLines.find(line => line.trim()) ?? '';
  const extraHeader = extraLines.find(line => line.trim()) ?? '';
  const baseColumns = baseHeader.split(',');
  const extraColumns = extraHeader.split(',');
  if (extraColumns.length < baseColumns.length ||
      baseColumns.some((column, index) => extraColumns[index] !== column)) {
    throw new Error('Lexical additions must preserve base CSV columns and append metadata columns.');
  }
  const addedColumns = extraColumns.length - baseColumns.length;
  const baseRows = baseLines.filter(line => line.trim() && line !== baseHeader)
    .map(line => line + ','.repeat(addedColumns));
  const extraRows = extraLines.filter(line => line.trim() && line !== extraHeader);
  return [extraHeader, ...baseRows, ...extraRows].join('\n');
}

export function createBrowserKozakKimEngine() {
  const canonical = readProjectFile('data/korean/canonical_correspondence.csv');
  const lexical = mergeLexicalCsv(
    mergeLexicalCsv(
      readProjectFile('data/korean/lexical_pronunciations.csv'),
      readProjectFile('data/korean/lexical_additions_2026-10-15.csv')
    ),
    readProjectFile('data/korean/lexical_additions_ipa-adjudication-2026-10-24.csv')
  );
  return createEngine(canonical, lexical);
}

export function normalizeIpa(value, { removeDots = true, removeTieBar = false, removeIgnorableDiacritics = false } = {}) {
  const text = String(value ?? '').normalize('NFD').replace(/g/gu, 'ɡ');
  const serialized = removeTieBar ? text.replaceAll(TIE_BAR, '') : text;
  return [...serialized]
    .filter(char => !/\s/u.test(char) && (!removeDots || char !== '.')
      && (!removeIgnorableDiacritics || !IGNORABLE_DIACRITICS.has(char)))
    .join('')
    .normalize('NFC');
}

/** Strict Narrow normalization: NFC only; no phonetic or boundary distinctions are erased. */
export function normalizeIpaNarrow(value) {
  // Strict Narrow Exact/CER: NFC is the only canonicalization. Preserve all
  // internal IPA distinctions, including syllable boundaries, tie bars,
  // diacritics, length, tone, whitespace and g versus ɡ.
  return String(value ?? '').normalize('NFC');
}

const BROAD_CANDIDATE_PROFILE = JSON.parse(readProjectFile('data/korean/ipa/broad-candidate-normalization-v1.json'));
const BROAD_OPS = BROAD_CANDIDATE_PROFILE.operations;

// Shared with the Python multi-engine runner through the versioned JSON profile.
// The profile is intentionally research-only; it exposes every feature collapse
// and preserves s/ɕ/ʃ place distinctions rather than normalizing them away.
export function normalizeIpaBroadCandidateWithLoss(value, { removeTieBar = false, removeDiacritics = false } = {}) {
  let text = String(value ?? '').normalize('NFC');
  const featureLoss = {};
  const serialization = {};
  const add = (target, key, amount = 1) => { target[key] = (target[key] ?? 0) + amount; };

  if (text.includes('g')) {
    add(serialization, 'ascii_g_to_ipa_script_g', [...text].filter(char => char === 'g').length);
    text = text.replace(/g/gu, BROAD_OPS.canonicalize_g);
  }
  if (removeTieBar && text.includes(BROAD_OPS.remove_tie_bar)) {
    add(serialization, 'affricate_tie_bar_removed', [...text].filter(char => char === BROAD_OPS.remove_tie_bar).length);
    text = text.replaceAll(BROAD_OPS.remove_tie_bar, '');
  }

  const chars = [...text];
  const normalized = [];
  const stressMarkers = new Set(BROAD_OPS.remove_stress_markers);
  const fricatives = new Set(BROAD_OPS.remove_fricative_aspiration.after);
  const ignoredDiacritics = removeDiacritics ? new Set(BROAD_OPS.remove_diacritics) : new Set();
  const separators = new Set(BROAD_OPS.remove_separators);

  for (let index = 0; index < chars.length; index += 1) {
    const char = chars[index];
    if (stressMarkers.has(char)) {
      add(featureLoss, 'lexical_stress');
      continue;
    }
    if (fricatives.has(char) && chars[index + 1] === BROAD_OPS.remove_fricative_aspiration.marker) {
      add(featureLoss, 'fricative_aspiration');
      normalized.push(char);
      index += 1;
      continue;
    }
    if (char === BROAD_OPS.remove_h_labialization.marker && normalized.at(-1) === BROAD_OPS.remove_h_labialization.base) {
      add(featureLoss, 'h_labialization');
      continue;
    }
    const mapping = BROAD_OPS.allophone_map[char];
    if (mapping) {
      add(featureLoss, mapping.loss);
      normalized.push(mapping.to);
    } else {
      normalized.push(char);
    }
  }

  const output = [];
  for (const char of normalized) {
    if (/\s/u.test(char) || separators.has(char)) {
      add(serialization, 'syllable_or_word_boundary_removed');
    } else if (ignoredDiacritics.has(char)) {
      add(featureLoss, 'selected_segmental_quality_diacritics');
    } else {
      output.push(char);
    }
  }

  return {
    normalized: output.join('').normalize('NFC'),
    feature_loss_counts: Object.fromEntries(Object.entries(featureLoss).sort(([a], [b]) => a.localeCompare(b))),
    serialization_normalization_counts: Object.fromEntries(Object.entries(serialization).sort(([a], [b]) => a.localeCompare(b)))
  };
}

export function normalizeIpaBroadCandidate(value, options = {}) {
  return normalizeIpaBroadCandidateWithLoss(value, options).normalized;
}

export function editDistance(left, right) {
  const a = [...left];
  const b = [...right];
  if (a.length < b.length) return editDistance(right, left);
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      current.push(Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      ));
    }
    previous = current;
  }
  return previous[b.length];
}

function fullSurfaceHangul(result, token) {
  if (!result || typeof result !== 'object') return null;
  const tokenSyllables = [...String(token ?? '')];
  const surface = result.surfaceHangul ?? result.surface_hangul;
  if (typeof surface === 'string' && surface && [...surface].length === tokenSyllables.length) {
    return surface;
  }
  const traceSyllables = Array.isArray(result.trace)
    ? result.trace.filter(item => typeof item?.source === 'string' && /^[가-힣]$/u.test(item.source))
    : [];
  if (traceSyllables.length === tokenSyllables.length &&
      traceSyllables.every(item => typeof item.surface === 'string' && /^[가-힣]$/u.test(item.surface))) {
    return traceSyllables.map(item => item.surface).join('');
  }
  if (surface === '' && traceSyllables.length === tokenSyllables.length &&
      traceSyllables.every(item => !Object.hasOwn(item, 'surface'))) {
    // Exact lexical entries with no surface override keep the input Hangul unchanged.
    return tokenSyllables.join('');
  }
  return null;
}

export function evaluateRows(rows, engine, morphologyMode = 'strict', benchmarkName = 'Korean canonical-token IPA diagnostic', datasetSource = null, { normalizer = normalizeIpa, includeVariants = true, referencePolicy = 'alternatives' } = {}) {
  if (!['strict', 'soft'].includes(morphologyMode)) {
    throw new TypeError('morphologyMode must be strict or soft');
  }
  if (!['single', 'alternatives'].includes(referencePolicy)) {
    throw new TypeError('referencePolicy must be single or alternatives');
  }
  const records = [];
  const unresolvedExamples = [];
  const errorExamples = [];
  let eligibleTokens = 0;
  let skippedNonHangul = 0;
  let skippedMissingGold = 0;
  let skippedEmptyGold = 0;
  let unresolvedTokens = 0;
  let partialTokens = 0;
  let heuristicTokens = 0;
  let typedFallbackTokens = 0;
  let targetUnavailableTokens = 0;
  let targetProvisionalTokens = 0;
  let engineErrors = 0;
  let outputAvailableTokens = 0;
  let inputHangulUnits = 0;
  let ruleCoveredUnits = 0;
  let outputCoveredUnits = 0;
  let fallbackCoveredUnits = 0;
  let profileMetadata = null;

  for (const row of rows) {
    for (const token of row.tokens ?? []) {
      const canonical = token.canonical;
      const goldRaw = token.phoneme;
      if (typeof canonical !== 'string' || !HANGUL_TOKEN.test(canonical)) {
        skippedNonHangul += 1;
        continue;
      }
      if (typeof goldRaw !== 'string' || !goldRaw.trim()) {
        skippedMissingGold += 1;
        continue;
      }
      if (referencePolicy === 'single' && goldRaw.includes(',')) {
        throw new TypeError('Narrow benchmark requires one single canonical reference per eligible token; found comma-separated annotations for ' + canonical);
      }
      const normalizeGold = normalizer === normalizeIpa
        ? value => normalizeIpa(value, { removeDots: false })
        : normalizer;
      const goldVariants = (referencePolicy === 'single' ? [goldRaw] : goldRaw.split(',')).map(normalizeGold).filter(Boolean);
      if (!goldVariants.length) {
        skippedEmptyGold += 1;
        continue;
      }
      eligibleTokens += 1;
      const occurrenceId = String(eligibleTokens - 1);
      try {
        const engineOptions = { morphologyMode, ipaProfile: 'clippyfirst-korean-broad-v1' };
        const result = engine.convert(canonical, engineOptions);
        const trace = Array.isArray(result.trace) ? result.trace : [];
        const coverage = result.coverage ?? {};
        const coverageInput = Number.isFinite(coverage.input_total) ? coverage.input_total : 0;
        inputHangulUnits += coverageInput;
        ruleCoveredUnits += Math.max(0, Math.min(coverageInput, Number(coverage.rule_covered) || 0));
        outputCoveredUnits += Math.max(0, Math.min(coverageInput, Number(coverage.output_covered) || 0));
        fallbackCoveredUnits += Math.max(0, Math.min(coverageInput, Number(coverage.fallback_covered) || 0));
        const hasTypedFallback = result.phonetic_result_type === 'mixed-surface-ipa-and-orthographic-fallback' ||
          trace.some(item => item?.status === 'soft-orthographic-fallback' || item?.phoneticResultType === 'orthographic-phonemic-fallback');
        const pronunciationStatus = result.pronunciation_status ?? (result.ipa ? 'resolved' : 'unresolved');
        // Candidate availability includes explicit heuristic/typed-fallback outputs,
        // but never unresolved passthrough or an empty IPA result.
        if (pronunciationStatus !== 'unresolved' && result.ipa) outputAvailableTokens += 1;
        if (hasTypedFallback) typedFallbackTokens += 1;
        if (profileMetadata === null) {
          profileMetadata = {
            ipa_profile: result.ipa_profile ?? null,
            ipa_profile_status: result.ipa_profile_status ?? null,
            ipa_profile_version: result.ipa_profile_version ?? null,
            ipa_profile_level: result.ipa_profile_level ?? null
          };
        }
        if (result.target_status === 'unavailable') targetUnavailableTokens += 1;
        if (result.target_status === 'provisional' || result.candidate_status === 'provisional') {
          targetProvisionalTokens += 1;
        }
        if (pronunciationStatus === 'unresolved' || !result.ipa) {
          unresolvedTokens += 1;
          if (unresolvedExamples.length < 100) {
            unresolvedExamples.push({
              id: row.id,
              token: canonical,
              issues: (result.issues ?? []).join('; ')
            });
          }
          records.push({
            occurrence_id: occurrenceId,
            id: row.id, token: canonical, gold: goldRaw, status: pronunciationStatus,
            surface_hangul: fullSurfaceHangul(result, canonical),
            target_status: result.target_status ?? null, phonetic_result_type: result.phonetic_result_type ?? null,
            typed_fallback: hasTypedFallback, predicted: null
          });
          continue;
        }
        if (pronunciationStatus === 'partial') {
          partialTokens += 1;
          records.push({
            occurrence_id: occurrenceId,
            id: row.id, token: canonical, gold: goldRaw, status: pronunciationStatus,
            surface_hangul: fullSurfaceHangul(result, canonical),
            target_status: result.target_status ?? null, phonetic_result_type: result.phonetic_result_type ?? null,
            typed_fallback: hasTypedFallback, predicted: null
          });
          continue;
        }
        if (pronunciationStatus === 'heuristic') {
          heuristicTokens += 1;
          records.push({
            occurrence_id: occurrenceId,
            id: row.id, token: canonical, gold: goldRaw, status: pronunciationStatus,
            surface_hangul: fullSurfaceHangul(result, canonical),
            target_status: result.target_status ?? null,
            phonetic_result_type: result.phonetic_result_type ?? null,
            typed_fallback: hasTypedFallback,
            predicted: null
          });
          continue;
        }

        const predictedRaw = result.ipa;
        const normalizePrediction = normalizer === normalizeIpa
          ? value => normalizeIpa(value, { removeTieBar: true, removeIgnorableDiacritics: true })
          : normalizer;
        const primaryPredicted = normalizePrediction(predictedRaw);
        // Keep the full declared output set for inspection, but allow the scoring
        // contract to select only the deterministic primary form. Candidate variants
        // must never rescue the headline primary-output Exact/CER score.
        const ipaVariantRaws = Array.isArray(result.ipa_variants) ? result.ipa_variants : [];
        const predictionOptions = [];
        const seenPredictionForms = new Set();
        for (const raw of [predictedRaw, ...ipaVariantRaws]) {
          if (typeof raw !== 'string' || !raw.trim()) continue;
          const normalized = normalizePrediction(raw);
          if (!normalized || seenPredictionForms.has(normalized)) continue;
          seenPredictionForms.add(normalized);
          predictionOptions.push({
            normalized, raw,
            source: predictionOptions.length === 0 ? 'primary' : 'narrow-variant'
          });
        }
        const scoringOptions = includeVariants ? predictionOptions : predictionOptions.slice(0, 1);
        const distances = scoringOptions.flatMap(option => goldVariants.map(gold => ({
          gold, distance: editDistance(option.normalized, gold),
          normalized_predicted: option.normalized,
          matched_ipa: option.raw,
          score_variant_source: option.source
        })));
        distances.sort((a, b) => a.distance - b.distance
          || Number(b.score_variant_source === 'primary') - Number(a.score_variant_source === 'primary')
          || a.normalized_predicted.localeCompare(b.normalized_predicted)
          || a.gold.localeCompare(b.gold));
        const closest = distances[0];
        const primaryDistances = goldVariants.map(gold => ({ gold, distance: editDistance(primaryPredicted, gold) }))
          .sort((a, b) => a.distance - b.distance || a.gold.localeCompare(b.gold));
        const primaryClosest = primaryDistances[0];
        const predicted = closest.normalized_predicted;
        const broadPredictionAudit = normalizeIpaBroadCandidateWithLoss(predictedRaw, { removeTieBar: true, removeDiacritics: true });
        const broadPredicted = broadPredictionAudit.normalized;
        const broadGoldAudits = goldRaw.split(',').map(value => ({
          normalized: String(value ?? '').normalize('NFC'),
          feature_loss_counts: {},
          serialization_normalization_counts: {}
        })).filter(item => item.normalized);
        const broadDistances = broadGoldAudits.map(audit => ({
          gold: audit.normalized,
          distance: editDistance(broadPredicted, audit.normalized),
          audit
        }));
        broadDistances.sort((a, b) => a.distance - b.distance);
        const broadClosest = broadDistances[0];
        records.push({
          occurrence_id: occurrenceId,
          id: row.id,
          token: canonical,
          gold: goldRaw,
          predicted: predictedRaw,
          surface_hangul: fullSurfaceHangul(result, canonical),
          normalized_predicted: predicted,
          primary_normalized_predicted: primaryPredicted,
          closest_normalized_gold: closest.gold,
          distance: closest.distance,
          exact: closest.distance === 0,
          primary_distance: primaryClosest.distance,
          primary_exact: primaryClosest.distance === 0,
          matched_ipa: closest.matched_ipa,
          score_variant_source: closest.score_variant_source,
          // Preserve the exact engine-declared IPA set that determined Exact/CER.
          // This is an auditable output trace, not a separate candidate-coverage score.
          ipa_output_set: predictionOptions.map(option => option.raw),
          ipa_output_set_normalized: predictionOptions.map(option => option.normalized),
          ipa_output_set_sources: predictionOptions.map(option => option.source),
          ipa_variant_count: predictionOptions.length - 1,
          broad_candidate_predicted: broadPredicted,
          broad_candidate_gold: broadClosest?.gold ?? null,
          broad_candidate_distance: broadClosest?.distance ?? null,
          broad_candidate_exact: broadClosest?.distance === 0,
          broad_candidate_prediction_feature_loss_counts: broadPredictionAudit.feature_loss_counts,
          broad_candidate_prediction_serialization_normalization_counts: broadPredictionAudit.serialization_normalization_counts,
          broad_candidate_gold_feature_loss_counts: broadClosest?.audit.feature_loss_counts ?? {},
          pronunciation_status: pronunciationStatus,
          target_status: result.target_status ?? null,
          phonetic_result_type: result.phonetic_result_type ?? null,
          typed_fallback: hasTypedFallback,
          overall_status: result.status ?? null
        });
      } catch (error) {
        engineErrors += 1;
        const item = {
          id: row.id, token: canonical,
          error: error instanceof Error ? error.name + ': ' + error.message : String(error)
        };
        if (errorExamples.length < 100) errorExamples.push(item);
        records.push({ ...item, occurrence_id: occurrenceId, gold: goldRaw, status: 'engine_error', predicted: null, surface_hangul: null });
      }
    }
  }

  const comparable = records.filter(item => typeof item.distance === 'number');
  const exactMatches = comparable.filter(item => item.exact).length;
  const totalDistance = comparable.reduce((sum, item) => sum + item.distance, 0);
  const totalGoldCharacters = comparable.reduce((sum, item) => sum + [...item.closest_normalized_gold].length, 0);
  const scoredTokens = comparable.length;
  const broadComparable = records.filter(item => typeof item.broad_candidate_distance === 'number');
  const broadExactMatches = broadComparable.filter(item => item.broad_candidate_exact).length;
  const broadTotalDistance = broadComparable.reduce((sum, item) => sum + item.broad_candidate_distance, 0);
  const broadTotalGoldCharacters = broadComparable.reduce((sum, item) => sum + [...item.broad_candidate_gold].length, 0);
  const relativeError = item => item.distance / Math.max(
    [...item.normalized_predicted].length,
    [...item.closest_normalized_gold].length,
    1
  );

  return {
    benchmark: benchmarkName,
    dataset_source: datasetSource,
    broad_candidate_benchmark: 'broad-candidate-ipa-v3',
    broad_candidate_benchmark_version: 3,
    normalization_contract: 'multi-engine-prediction-only-diacritic-normalization-v3',
    prediction_diacritic_contract: 'prediction-only-selected-quality-diacritics-v1',
    prediction_tie_bar_contract: 'prediction-only-affricate-tie-bar-removal-v1',
    gold_tie_bar_policy: 'preserve-present-affricate-tie-bars',
    prediction_dot_policy: 'remove U+002E from project-owned Native/browser prediction only',
    gold_dot_policy: 'preserve all reference-side U+002E positions',
    prediction_quality_diacritics_removed: ['U+031D', 'U+0339', 'U+031E', 'U+0320'],
    gold_diacritic_policy: 'preserve-all-present-diacritics',
    engine: 'Kozak Kim browser deterministic JavaScript engine',
    purpose: 'direct IPA diagnostic; headline Narrow Exact/CER score only the deterministic primary output against one canonical reference; emitted variants remain diagnostic-only; not normative acoustic accuracy or Ukrainian orthography validation',
    exact_scoring_contract: morphologyMode === 'strict' && profileMetadata?.ipa_profile_level === 'narrow' && includeVariants
      ? 'set-valued-narrow-exact-v1'
      : 'single-primary-output-v1',
    cer_scoring_contract: morphologyMode === 'strict' && profileMetadata?.ipa_profile_level === 'narrow' && includeVariants
      ? 'set-valued-narrow-cer-v1'
      : 'single-primary-output-v1',
    morphology_mode: morphologyMode,
    split: rows[0]?.split ?? null,
    ...(
      profileMetadata ?? {
        ipa_profile: null,
        ipa_profile_status: 'unavailable',
        ipa_profile_version: null,
        ipa_profile_level: null
      }
    ),
    rows: rows.length,
    eligible_tokens: eligibleTokens,
    scored_tokens: scoredTokens,
    coverage_rate: eligibleTokens ? Number((scoredTokens / eligibleTokens).toFixed(6)) : null,
    source_resolved_coverage_rate: eligibleTokens ? Number((scoredTokens / eligibleTokens).toFixed(6)) : null,
    input_hangul_units: inputHangulUnits,
    rule_covered_units: ruleCoveredUnits,
    rule_coverage_rate: inputHangulUnits ? Number((ruleCoveredUnits / inputHangulUnits).toFixed(6)) : null,
    output_covered_units: outputCoveredUnits,
    output_coverage_rate: inputHangulUnits ? Number((outputCoveredUnits / inputHangulUnits).toFixed(6)) : null,
    fallback_covered_units: fallbackCoveredUnits,
    fallback_coverage_rate: inputHangulUnits ? Number((fallbackCoveredUnits / inputHangulUnits).toFixed(6)) : null,
    output_available_tokens: outputAvailableTokens,
    output_availability_rate: eligibleTokens ? Number((outputAvailableTokens / eligibleTokens).toFixed(6)) : null,
    candidate_output_availability_rate: eligibleTokens ? Number((outputAvailableTokens / eligibleTokens).toFixed(6)) : null,
    exact_matches: exactMatches,
    primary_single_form_exact_matches: comparable.filter(item => item.primary_exact).length,
    variant_set_exact_rescues: comparable.filter(item => item.exact && !item.primary_exact).length,
    exact_match_rate: scoredTokens ? Number((exactMatches / scoredTokens).toFixed(6)) : null,
    coverage_adjusted_exact_match_rate: eligibleTokens ? Number((exactMatches / eligibleTokens).toFixed(6)) : null,
    character_error_rate: totalGoldCharacters ? Number((totalDistance / totalGoldCharacters).toFixed(6)) : null,
    broad_candidate_profile: BROAD_CANDIDATE_PROFILE,
    broad_candidate_prediction_feature_loss_counts: Object.fromEntries(
      [...records.filter(item => item.broad_candidate_prediction_feature_loss_counts)
        .flatMap(item => Object.entries(item.broad_candidate_prediction_feature_loss_counts))
        .reduce((counts, [key, value]) => counts.set(key, (counts.get(key) ?? 0) + value), new Map()).entries()]
        .sort(([a], [b]) => a.localeCompare(b))
    ),
    broad_candidate_reference_feature_loss_counts: Object.fromEntries(
      [...records.filter(item => item.broad_candidate_gold_feature_loss_counts)
        .flatMap(item => Object.entries(item.broad_candidate_gold_feature_loss_counts))
        .reduce((counts, [key, value]) => counts.set(key, (counts.get(key) ?? 0) + value), new Map()).entries()]
        .sort(([a], [b]) => a.localeCompare(b))
    ),
    broad_candidate_scored_tokens: broadComparable.length,
    broad_candidate_exact_matches: broadExactMatches,
    broad_candidate_exact_match_rate: broadComparable.length ? Number((broadExactMatches / broadComparable.length).toFixed(6)) : null,
    broad_candidate_character_error_rate: broadTotalGoldCharacters ? Number((broadTotalDistance / broadTotalGoldCharacters).toFixed(6)) : null,
    broad_candidate_coverage_adjusted_exact_match_rate: eligibleTokens ? Number((broadExactMatches / eligibleTokens).toFixed(6)) : null,
    unresolved_tokens: unresolvedTokens,
    partial_tokens: partialTokens,
    heuristic_tokens: heuristicTokens,
    typed_fallback_tokens: typedFallbackTokens,
    source_resolved_scored_tokens: scoredTokens,
    target_unavailable_tokens: targetUnavailableTokens,
    target_provisional_tokens: targetProvisionalTokens,
    skipped_non_hangul_or_multitoken: skippedNonHangul,
    skipped_missing_gold: skippedMissingGold,
    skipped_empty_gold: skippedEmptyGold,
    engine_errors: engineErrors,
    unresolved_examples: unresolvedExamples,
    engine_error_examples: errorExamples,
    worst_mismatches: comparable.filter(item => !item.exact)
      .sort((a, b) => relativeError(b) - relativeError(a) || b.distance - a.distance || a.token.localeCompare(b.token))
      .slice(0, 50),
    records,
    notes: [
      'Predictions use token.canonical and are scored against token.phoneme; raw token.text normalization is a separate diagnostic.',
      'This script imports src/app/engine.js and exercises the browser-side Kozak Kim engine, not the ordinary g2pK adapter or Python reference engine.',
      'IPA is scored whenever pronunciation_status is resolved, even if the Ukrainian target adapter reports unavailable; target status is reported separately.',
      morphologyMode === 'strict'
        ? 'Strict explicitly selects clippyfirst-korean-broad-v1, the same IPA profile as the Python Native runtime.'
        : 'Soft applies Strict first and uses explicitly typed low-confidence fallback only for unresolved cases; its profile metadata is reported separately.',
      'The selected broad IPA profile remains unadjudicated-cross-runtime. A high benchmark score does not establish normative IPA correctness.',
      'The broad_candidate_* metrics use the shared versioned korean-broad-candidate-sensitivity-v1 profile, applied to predictions only; gold references are NFC-only. They are research-only and do not replace strict headline metrics.',
      'The report exposes prediction feature-loss counts; gold-reference feature-loss counts are empty because gold is preserved after NFC only, including affricate tie bars. The broad-candidate profile collapses lateral place/retroflexion, palatal nasality, several h-like realizations, fricative aspiration, stress and selected quality diacritics on predictions only.',
      'Stop aspiration, fortisness, vowel length, unreleased codas and the s/ɕ/ʃ place distinctions are retained. Sibilant-profile disagreements therefore remain visible and require independent adjudication.',
      'This is a dataset-specific diagnostic; verify split provenance and training overlap before describing it as an untouched independent holdout.',
      'Only resolved pronunciation records are scored. Partial, heuristic, unresolved, typed fallback, and engine-error records are counted separately.',
      'Soft fallback and low-confidence heuristic outputs are coverage only; they are never counted as source-resolved IPA accuracy.'
    ]
  };
}

function loadCorpus(path, expectedSplit) {
  const rows = JSON.parse(readFileSync(path, 'utf8'));
  if (!Array.isArray(rows)) throw new TypeError('Korean benchmark corpus root must be a JSON array');
  const seen = new Set();
  for (const [index, row] of rows.entries()) {
    if (!row || typeof row !== 'object' || !Array.isArray(row.tokens)) {
      throw new TypeError('UGTPHON row ' + index + ' must be an object with a tokens array');
    }
    if (row.lang !== 'ko' || row.split !== expectedSplit) {
      throw new Error('Korean benchmark row ' + index + ' is not from Korean ' + expectedSplit);
    }
    if (seen.has(row.id)) throw new Error('duplicate UGTPHON row id: ' + row.id);
    seen.add(row.id);
  }
  return rows;
}

function main() {
  const args = process.argv.slice(2);
  const value = name => {
    const index = args.indexOf(name);
    return index >= 0 ? args[index + 1] : null;
  };
  const corpusPath = value('--corpus');
  const split = value('--split') ?? 'test';
  const outputPath = value('--output');
  const morphologyMode = value('--mode') ?? 'strict';
  const benchmarkName = value('--benchmark-name') ?? 'Korean canonical-token IPA diagnostic';
  const datasetSource = value('--dataset-source');
  if (!corpusPath) {
    process.stderr.write('Usage: node scripts/benchmark_kozak_kim_browser.mjs --corpus ko-test.json [--split test] [--mode strict|soft] [--benchmark-name name] [--dataset-source source] [--output report.json]\n');
    process.exitCode = 2;
    return;
  }
  try {
    const rows = loadCorpus(corpusPath, split);
    const report = evaluateRows(rows, createBrowserKozakKimEngine(), morphologyMode, benchmarkName, datasetSource);
    const rendered = JSON.stringify(report, null, 2) + '\n';
    if (outputPath) {
      writeFileSync(outputPath, rendered, 'utf8');
      const summary = Object.fromEntries([
        'engine', 'split', 'morphology_mode', 'ipa_profile', 'ipa_profile_status', 'eligible_tokens',
        'scored_tokens', 'coverage_rate', 'source_resolved_coverage_rate', 'input_hangul_units', 'rule_covered_units', 'rule_coverage_rate', 'output_covered_units', 'output_coverage_rate', 'fallback_covered_units', 'fallback_coverage_rate', 'output_available_tokens', 'output_availability_rate', 'candidate_output_availability_rate', 'exact_matches', 'exact_match_rate',
        'coverage_adjusted_exact_match_rate', 'character_error_rate',
        'unresolved_tokens', 'partial_tokens', 'heuristic_tokens', 'typed_fallback_tokens', 'source_resolved_scored_tokens',
        'target_unavailable_tokens', 'target_provisional_tokens', 'engine_errors'
      ].map(key => [key, report[key]]));
      process.stdout.write(JSON.stringify(summary, null, 2) + '\n');
    } else {
      process.stdout.write(rendered);
    }
  } catch (error) {
    process.stderr.write('Kozak Kim browser benchmark failed: ' +
      (error instanceof Error ? error.name + ': ' + error.message : String(error)) + '\n');
    process.exitCode = 2;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
