#!/usr/bin/env node
/**
 * Paired standard-IPA vs Extended-IPA layer diagnostic.\n * Run on the pinned six-track Korean corpus matrix in CI.
 *
 * All modes run on the same ordered corpus occurrences and the same strict
 * browser engine. Extended broad is expected to equal standard broad because
 * the Extended IPA contract wraps the same broad renderer. Phonemic and narrow
 * scores are cross-layer agreement diagnostics unless the reference layer is
 * independently documented as matching that layer. Headline Exact/CER scores
 * one deterministic primary prediction against the complete accepted source-
 * reference set. Emitted engine variants remain available only for separately
 * labelled oracle diagnostics.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createBrowserKozakKimEngine, editDistance, evaluateRows, normalizeIpa, normalizeIpaNarrow } from './benchmark_kozak_kim_browser.mjs';
import { buildExtendedIpaResult } from '../src/app/extended_ipa.js';
import { phonemicIpaFromHangul } from '../src/app/phonemic_ipa.js';
import { aggregateReferenceAware } from './reference_aware_ipa_scoring.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const HANGUL_TOKEN = /^[\uac00-\ud7a3]+$/u;

function loadRows(path) {
  const rows = JSON.parse(readFileSync(path, 'utf8'));
  if (!Array.isArray(rows)) throw new TypeError('corpus root must be an array');
  for (const [index, row] of rows.entries()) {
    if (!row || typeof row !== 'object' || !Array.isArray(row.tokens)) {
      throw new TypeError('row ' + index + ' must contain a tokens array');
    }
  }
  return rows;
}

export function summarize(report) {
  return {
    eligible_tokens: report.eligible_tokens,
    scored_tokens: report.scored_tokens,
    coverage_rate: report.coverage_rate,
    exact_matches: report.exact_matches,
    exact_match_rate: report.exact_match_rate,
    coverage_adjusted_exact_match_rate: report.coverage_adjusted_exact_match_rate,
    character_error_rate: report.character_error_rate,
    exact_scoring_contract: report.exact_scoring_contract ?? 'single-primary-output-v1',
    cer_scoring_contract: report.cer_scoring_contract ?? 'single-primary-output-v1',
    ipa_normalization_contract: report.ipa_normalization_contract ?? 'legacy-ipa-normalization-v1',
    output_set_scope: report.output_set_scope ?? null,
    unresolved_tokens: report.unresolved_tokens,
    partial_tokens: report.partial_tokens,
    heuristic_tokens: report.heuristic_tokens,
    engine_errors: report.engine_errors
  };
}

export function prepareSingleReferenceRows(rows, { excludeAmbiguous = false, allowAlternatives = false } = {}) {
  let ambiguousReferenceTokens = 0;
  let sourceAlternativeTokensRetained = 0;
  const prepared = [];
  for (const row of rows) {
    const tokens = [];
    for (const token of row.tokens ?? []) {
      const gold = token?.phoneme;
      // UGTPHON can serialize aligned multi-orthographic forms as a comma-
      // separated canonical string (e.g. "크크,키키,킥킥"). Such rows are not
      // single Hangul-token occurrences and must be left to the scorer's
      // existing eligibility filter before applying the IPA ambiguity policy.
      const isEligibleHangulToken = typeof token?.canonical === 'string'
        && HANGUL_TOKEN.test(token.canonical);
      if (isEligibleHangulToken && typeof gold === 'string' && gold.includes(',')) {
        if (allowAlternatives) {
          sourceAlternativeTokensRetained += 1;
          tokens.push(token);
          continue;
        }
        if (!excludeAmbiguous) {
          throw new TypeError('Narrow benchmark requires explicit permission to retain comma-separated source pronunciation alternatives for ' + token.canonical);
        }
        ambiguousReferenceTokens += 1;
        continue;
      }
      tokens.push(token);
    }
    if (tokens.length) prepared.push({ ...row, tokens });
  }
  return {
    rows: prepared,
    input_token_occurrences: rows.reduce((sum, row) => sum + (row.tokens?.length ?? 0), 0),
    ambiguous_reference_tokens_excluded: ambiguousReferenceTokens,
    source_alternative_tokens_retained: sourceAlternativeTokensRetained,
    retained_token_occurrences: prepared.reduce((sum, row) => sum + row.tokens.length, 0)
  };
}

export function scoreLayer(rows, engine, layer, datasetName) {
  const wrapped = {
    convert(source, options) {
      const base = engine.convert(source, options);
      const extended = buildExtendedIpaResult(
        source, base, phonemicIpaFromHangul(source)
      );
      const value = extended.layers[layer].ipa;
      const narrowVariants = layer === 'narrow'
        ? (Array.isArray(extended.layers?.narrow?.output_set) ? extended.layers.narrow.output_set.slice(1) : [])
          .filter(ipa => typeof ipa === 'string' && ipa)
        : [];
      return {
        ...base,
        ipa: typeof value === 'string' ? value : '',
        ipa_variants: narrowVariants,
        ipa_profile: extended.layers[layer].profile_id,
        ipa_profile_version: extended.layers[layer].profile_version,
        ipa_profile_level: layer,
        ipa_profile_status: extended.layers[layer].status,
        ipa_output_set_scope: extended.layers[layer].output_set_scope ?? null,
        pronunciation_status: value ? base.pronunciation_status : 'unresolved'
      };
    }
  };
  const report = evaluateRows(rows, wrapped, 'strict',
    datasetName + ' / ' + layer + ' IPA layer diagnostic',
    'Pinned corpus input; identical occurrences for all IPA layers',
    {
      normalizer: layer === 'narrow' ? normalizeIpaNarrow : normalizeIpa,
      includeVariants: layer !== 'narrow',
      referencePolicy: 'alternatives'
    });
  // Record the profile actually returned by the same wrapper used for scoring.
  // This prevents a benchmark artifact from silently inheriting a stale profile label.
  const profileProbe = wrapped.convert('가', 'strict');
  return {
    ...report,
    ipa_profile: profileProbe.ipa_profile ?? null,
    ipa_profile_version: Number.isInteger(profileProbe.ipa_profile_version) ? profileProbe.ipa_profile_version : null,
    ipa_profile_level: layer,
    output_set_scope: profileProbe.ipa_output_set_scope ?? null,
    ipa_normalization_contract: layer === 'narrow'
      ? 'narrow-strict-nfc-preserving-v1'
      : 'legacy-ipa-normalization-v1'
  };
}

export function summarizeNativeNarrowSoftCoverage(rows, engine, datasetName = 'dataset') {
  let eligibleTokens = 0;
  let eligibleSyllables = 0;
  let nativeCandidateSyllables = 0;
  let nativeRuleResolvedSyllables = 0;
  let narrowCandidateSyllables = 0;
  let narrowFallbackSyllables = 0;
  let narrowCandidateTokens = 0;
  let unresolvedNarrowTokens = 0;
  let engineErrors = 0;

  for (const row of rows) {
    for (const token of row.tokens ?? []) {
      const word = token?.canonical;
      if (typeof word !== 'string' || !HANGUL_TOKEN.test(word)
          || typeof token?.phoneme !== 'string' || !token.phoneme.trim()) continue;
      eligibleTokens += 1;
      try {
        const nativeSoft = engine.convert(word, {
          morphologyMode: 'soft',
          ipaProfile: 'clippyfirst-korean-broad-v1'
        });
        const nativeCoverage = nativeSoft.coverage || {};
        const tokenSyllables = Number(nativeCoverage.input_total) || [...word].length;
        eligibleSyllables += tokenSyllables;
        nativeCandidateSyllables += Number(nativeCoverage.output_covered) || 0;
        nativeRuleResolvedSyllables += Number(nativeCoverage.rule_covered) || 0;

        const extended = buildExtendedIpaResult(
          word, nativeSoft, phonemicIpaFromHangul(word), { morphologyMode: 'soft' }
        );
        const narrow = extended.layers.narrow;
        const coverage = narrow.candidate_output || {};
        narrowCandidateSyllables += Number(coverage.candidate_syllables) || 0;
        narrowFallbackSyllables += Number(coverage.fallback_syllables) || 0;
        const fullyAvailable = typeof narrow.ipa === 'string' && narrow.ipa.length > 0
          && coverage.candidate_output_availability_rate === 1;
        if (fullyAvailable) narrowCandidateTokens += 1;
        else unresolvedNarrowTokens += 1;
      } catch (error) {
        engineErrors += 1;
        unresolvedNarrowTokens += 1;
      }
    }
  }

  if (eligibleTokens === 0 || eligibleSyllables === 0) {
    throw new Error(datasetName + ': no eligible Hangul token occurrences for Native/Narrow Soft coverage');
  }
  const ratio = (part, total) => total ? part / total : 0;
  const report = {
    morphology_mode: 'soft',
    dataset: datasetName,
    eligible_tokens: eligibleTokens,
    eligible_syllables: eligibleSyllables,
    native_soft: {
      candidate_syllables: nativeCandidateSyllables,
      candidate_output_availability_rate: ratio(nativeCandidateSyllables, eligibleSyllables),
      rule_resolved_syllables: nativeRuleResolvedSyllables,
      rule_coverage_rate: ratio(nativeRuleResolvedSyllables, eligibleSyllables)
    },
    narrow_v36_soft: {
      candidate_tokens: narrowCandidateTokens,
      candidate_token_availability_rate: ratio(narrowCandidateTokens, eligibleTokens),
      candidate_syllables: narrowCandidateSyllables,
      candidate_output_availability_rate: ratio(narrowCandidateSyllables, eligibleSyllables),
      fallback_syllables: narrowFallbackSyllables,
      fallback_coverage_rate: ratio(narrowFallbackSyllables, eligibleSyllables),
      unresolved_tokens: unresolvedNarrowTokens,
      profile_id: 'clippyfirst-korean-narrow-contextual-allophones-v36',
      profile_version: 36,
      target_compatible: false
    },
    engine_errors: engineErrors,
    accuracy_claim: false,
    interpretation: '100% candidate availability is not 100% source-resolved coverage or pronunciation accuracy; fallback syllables remain low-confidence.'
  };
  if (report.native_soft.candidate_output_availability_rate !== 1) {
    throw new Error(datasetName + ': Native Soft candidate output availability is below 100%');
  }
  if (report.narrow_v36_soft.candidate_output_availability_rate !== 1
      || report.narrow_v36_soft.candidate_token_availability_rate !== 1
      || engineErrors !== 0) {
    throw new Error(datasetName + ': Narrow v36 Soft failed 100% candidate availability; inspect unresolved token/fallback diagnostics');
  }
  return report;
}


const IPA_AFFRICATE_SEGMENTS = ['tɕ', 'dʑ', 'tʃ', 'dʒ', 'ts', 'dz', 'pf', 'bv', 'kx', 'ɡɣ'];
const IPA_SEGMENT_MODIFIERS = new Set('ʰʲʷːˑ˞ʼ̩̃');

export function tokenizeIpaSegments(value) {
  const tieFree = String(value ?? '').normalize('NFD').replace(/g/gu, 'ɡ')
    .replaceAll(String.fromCharCode(0x0361), '').replaceAll(String.fromCharCode(0x035c), '');
  const text = [...tieFree].filter(char => !/\s/u.test(char) && char !== '.').join('');
  const segments = [];
  let index = 0;
  while (index < text.length) {
    if (/\p{M}/u.test(text[index])) {
      if (segments.length) segments[segments.length - 1] += text[index];
      index += 1;
      continue;
    }
    const affricate = IPA_AFFRICATE_SEGMENTS.find(item => text.startsWith(item, index));
    let segment;
    if (affricate) {
      segment = affricate;
      index += affricate.length;
    } else {
      segment = text[index];
      index += 1;
    }
    while (index < text.length && (/\p{M}/u.test(text[index]) || IPA_SEGMENT_MODIFIERS.has(text[index]))) {
      segment += text[index];
      index += 1;
    }
    segments.push(segment);
  }
  return segments;
}

export function alignIpaSegments(predicted, reference) {
  const left = Array.isArray(predicted) ? predicted : tokenizeIpaSegments(predicted);
  const right = Array.isArray(reference) ? reference : tokenizeIpaSegments(reference);
  const dp = Array.from({ length: left.length + 1 }, () => Array(right.length + 1).fill(0));
  for (let i = 0; i <= left.length; i += 1) dp[i][0] = i;
  for (let j = 0; j <= right.length; j += 1) dp[0][j] = j;
  for (let i = 1; i <= left.length; i += 1) {
    for (let j = 1; j <= right.length; j += 1) {
      dp[i][j] = Math.min(
        dp[i - 1][j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1),
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1
      );
    }
  }
  const operations = [];
  let i = left.length, j = right.length;
  while (i || j) {
    if (i && j && left[i - 1] === right[j - 1] && dp[i][j] === dp[i - 1][j - 1]) {
      operations.push({ type: 'equal', predicted: left[i - 1], reference: right[j - 1] });
      i -= 1; j -= 1;
    } else if (i && j && dp[i][j] === dp[i - 1][j - 1] + 1) {
      operations.push({ type: 'substitution', predicted: left[i - 1], reference: right[j - 1] });
      i -= 1; j -= 1;
    } else if (i && dp[i][j] === dp[i - 1][j] + 1) {
      operations.push({ type: 'deletion', predicted: left[i - 1], reference: null });
      i -= 1;
    } else {
      operations.push({ type: 'insertion', predicted: null, reference: right[j - 1] });
      j -= 1;
    }
  }
  return operations.reverse();
}

export function ipaSegmentEditDistance(predicted, reference) {
  return alignIpaSegments(predicted, reference).filter(item => item.type !== 'equal').length;
}

export function summarizeCandidateSegmentGain(primaryIpa, candidateIpas, goldVariants) {
  const gold = (goldVariants ?? []).filter(value => typeof value === 'string' && value.length);
  if (typeof primaryIpa !== 'string' || !primaryIpa || !gold.length) return null;
  const primaryDistance = Math.min(...gold.map(value => ipaSegmentEditDistance(primaryIpa, value)));
  const candidateDistances = (candidateIpas ?? [])
    .filter(value => typeof value === 'string' && value.length)
    .flatMap(value => gold.map(reference => ipaSegmentEditDistance(value, reference)));
  const bestCandidateDistance = Math.min(primaryDistance, ...candidateDistances);
  return {
    primary_segment_distance: primaryDistance,
    best_candidate_segment_distance: bestCandidateDistance,
    error_reduction: primaryDistance - bestCandidateDistance,
    improved: bestCandidateDistance < primaryDistance
  };
}

const SOURCE_BACKED_STATUS_PREFIXES = [
  'source-scoped-',
  'source-supported-',
  'source-cited-',
  'secondary-description-',
  'preliminary-conflicting-',
  'speaker-and-dialect-variable-',
  'speaker-conditioned-',
  'dictionary-attested-',
  'normative-standard-',
  'gradient-coarticulation-'
];

export function isSourceBackedPhoneticStatus(status) {
  const value = String(status || '').trim().toLowerCase();
  if (!value || value.startsWith('reference-transcription-convention')
    || value.startsWith('benchmark-correlated-')
    || value.includes('hypothesis')
    || value.includes('compound-tensification')) return false;
  return SOURCE_BACKED_STATUS_PREFIXES.some(prefix => value.startsWith(prefix));
}

export function classifyNarrowMatchProvenance(variants) {
  const rows = Array.isArray(variants) ? variants : [];
  const statusesFor = variant => [
    ...(Array.isArray(variant?.component_evidence_statuses) ? variant.component_evidence_statuses : []),
    ...(typeof variant?.evidence_status === 'string' ? variant.evidence_status.split(';') : [])
  ].map(status => String(status).trim()).filter(Boolean);
  const hasReferenceConvention = rows.some(variant =>
    statusesFor(variant).some(status => status.startsWith('reference-transcription-convention'))
  );
  const hasResearchHypothesis = rows.some(variant =>
    statusesFor(variant).some(status => status.startsWith('benchmark-correlated-')
      || status.includes('hypothesis') || status.includes('compound-tensification'))
  );
  const hasSourceBackedPhonetic = rows.some(variant =>
    Array.isArray(variant?.evidence_refs) && variant.evidence_refs.length > 0
    && statusesFor(variant).some(isSourceBackedPhoneticStatus)
  );
  if (hasSourceBackedPhonetic) return 'source_backed_phonetic_variant_matches';
  if (hasReferenceConvention) return 'reference_convention_only_matches';
  if (hasResearchHypothesis) return 'research_hypothesis_only_matches';
  return 'other_variant_only_matches';
}

export function summarizeNarrowVariants(rows, engine, datasetName = '') {
  const referenceAwareProfile = /Seoul/i.test(datasetName)
    ? 'seoul-phonemic-v1'
    : /K-SPAN.*Modern/i.test(datasetName)
      ? 'kspan-modern-worldbet-v1'
      : /K-SPAN.*Conservative/i.test(datasetName)
        ? 'kspan-conservative-worldbet-v1'
        : null;
  const referenceAwareRecords = [];
  let eligibleTokens = 0;
  let scoredGoldTokens = 0;
  let narrowExactMatches = 0;
  const narrowExactVariantMatchesByEnvironment = {};
  const narrowExactVariantInteractions = new Map();
  const byEnvironment = {};
  const byEvidenceStatus = {};
  const narrowVariantsBySourceConditioning = new Map();
  const narrowExactVariantsBySourceConditioning = new Map();
  const examples = [];
  const outputSetSizes = [];
  let candidateSetFormCount = 0;
  let candidateSetExactFormMatches = 0;
  let candidateOracleCharacterErrors = 0;
  let candidateOracleReferenceCharacters = 0;
  let referenceConventionTolerantScoredTokens = 0;
  let referenceConventionTolerantExactMatches = 0;
  let referenceConventionTolerantCharacterErrors = 0;
  let referenceConventionTolerantReferenceCharacters = 0;
  const compositionKindCounts = {};
  const matchProvenanceBreakdown = {
    primary_exact_matches: 0,
    source_backed_phonetic_variant_matches: 0,
    reference_convention_only_matches: 0,
    research_hypothesis_only_matches: 0,
    other_variant_only_matches: 0
  };
  for (const row of rows) {
    for (const token of row.tokens ?? []) {
      const canonical = token.canonical;
      if (typeof canonical !== 'string' || !HANGUL_TOKEN.test(canonical) ||
          typeof token.phoneme !== 'string' || !token.phoneme.trim()) continue;
      eligibleTokens += 1;
      const base = engine.convert(canonical, {
        morphologyMode: 'strict',
        ipaProfile: 'clippyfirst-korean-broad-v1'
      });
      const extended = buildExtendedIpaResult(
        canonical, base, phonemicIpaFromHangul(canonical)
      );
      const primaryNarrow = extended.layers.narrow.ipa;
      const variants = Array.isArray(extended.layers?.narrow?.variants) ? extended.layers.narrow.variants : [];
      const outputSet = Array.isArray(extended.layers?.narrow?.output_set) ? extended.layers.narrow.output_set : [primaryNarrow, ...variants.map(item => item.ipa)];
      outputSetSizes.push(outputSet.length);
      const goldVariants = String(token.phoneme).split(',').map(normalizeIpaNarrow).filter(Boolean);
      const primaryNormalized = normalizeIpaNarrow(primaryNarrow);
      const normalizedOutputSet = [...new Set(outputSet.map(normalizeIpaNarrow).filter(Boolean))];
      if (goldVariants.length && normalizedOutputSet.length) {
        candidateSetFormCount += normalizedOutputSet.length;
        candidateSetExactFormMatches += normalizedOutputSet.filter(form => goldVariants.includes(form)).length;
        const oracleDistances = normalizedOutputSet.flatMap(form => goldVariants.map(gold => ({
          distance: editDistance(form, gold), gold
        })));
        oracleDistances.sort((a, b) => a.distance - b.distance || a.gold.localeCompare(b.gold));
        const oracleBest = oracleDistances[0];
        candidateOracleCharacterErrors += oracleBest.distance;
        candidateOracleReferenceCharacters += [...oracleBest.gold].length;
      }
      const primaryExact = goldVariants.includes(primaryNormalized);
      if (referenceAwareProfile && typeof token.phoneme === 'string') {
        referenceAwareRecords.push({ engine: 'clippyfirst_narrow_v36', predicted: typeof primaryNarrow === 'string' && primaryNarrow ? primaryNarrow : null, gold: token.phoneme, token: canonical, exact: primaryExact });
      }
      if (goldVariants.length && primaryNormalized) {
        scoredGoldTokens += 1;
      }
      const referenceConventionVariants = variants.filter(variant => {
        const statuses = [
          ...(Array.isArray(variant?.component_evidence_statuses) ? variant.component_evidence_statuses : []),
          ...(typeof variant?.evidence_status === 'string' ? variant.evidence_status.split(';') : [])
        ].map(status => String(status).trim()).filter(Boolean);
        return statuses.some(status => status.startsWith('reference-transcription-convention'));
      });
      const referenceConventionOutputSet = [...new Set([
        primaryNormalized,
        ...referenceConventionVariants.map(variant => normalizeIpaNarrow(variant.ipa))
      ].filter(Boolean))];
      if (goldVariants.length && referenceConventionOutputSet.length) {
        referenceConventionTolerantScoredTokens += 1;
        if (referenceConventionOutputSet.some(form => goldVariants.includes(form))) {
          referenceConventionTolerantExactMatches += 1;
        }
        const referenceDistances = referenceConventionOutputSet.flatMap(form => goldVariants.map(gold => ({
          distance: editDistance(form, gold), gold
        })));
        referenceDistances.sort((a, b) => a.distance - b.distance || a.gold.localeCompare(b.gold));
        const bestReferenceDistance = referenceDistances[0];
        referenceConventionTolerantCharacterErrors += bestReferenceDistance.distance;
        referenceConventionTolerantReferenceCharacters += [...bestReferenceDistance.gold].length;
      }
      // Narrow Exact is evaluated over the declared output set (primary plus
      // evidence-tagged variants). Variants remain typed and inspectable; the
      // benchmark does not choose one from the gold label at runtime.
      const oracleMatches = variants.filter(variant => goldVariants.includes(normalizeIpaNarrow(variant.ipa)));
      const oracleMatch = oracleMatches[0];
      if (primaryNormalized && goldVariants.length && (primaryExact || oracleMatch)) {
        narrowExactMatches += 1;
        if (primaryExact) {
          matchProvenanceBreakdown.primary_exact_matches += 1;
        } else if (oracleMatch) {
          const provenanceCategory = classifyNarrowMatchProvenance(oracleMatches);
          matchProvenanceBreakdown[provenanceCategory] += 1;
        }
        if (!primaryExact && oracleMatch) {
          // A corpus row may list multiple acceptable gold IPA variants. Count every
          // distinct source-conditioning group that has at least one matching candidate,
          // but count the token only once within each group.
          const matchingConditioning = new Map();
          for (const match of oracleMatches) {
            if (!match.source_conditioning || typeof match.source_conditioning !== 'object') continue;
            const key = JSON.stringify(match.source_conditioning);
            if (!matchingConditioning.has(key)) matchingConditioning.set(key, match.source_conditioning);
          }
          for (const [key, sourceConditioning] of matchingConditioning) {
            if (!narrowExactVariantsBySourceConditioning.has(key)) {
              narrowExactVariantsBySourceConditioning.set(key, {
                source_conditioning: sourceConditioning,
                occurrence_count: 0,
                token_types: new Set()
              });
            }
            const conditioned = narrowExactVariantsBySourceConditioning.get(key);
            conditioned.occurrence_count += 1;
            conditioned.token_types.add(canonical);
          }
          const environment = oracleMatch.environment || 'unspecified';
          narrowExactVariantMatchesByEnvironment[environment] = (narrowExactVariantMatchesByEnvironment[environment] ?? 0) + 1;
          const closestGold = goldVariants.map(gold => ({
            gold,
            errors: alignCodepoints(primaryNormalized, gold).filter(item => item.type !== 'equal')
          })).sort((a, b) => a.errors.length - b.errors.length || a.gold.localeCompare(b.gold))[0];
          const errorSignature = closestGold?.errors.length
            ? [...new Set(closestGold.errors.map(item => item.type === 'substitution'
              ? item.predicted + ' → ' + item.reference
              : item.type === 'insertion' ? '∅ → ' + item.reference : item.predicted + ' → ∅'))]
              .sort((a, b) => a.localeCompare(b)).join(' + ')
            : 'no-primary-error';
          const interactionKey = environment + '\\u0000' + errorSignature;
          if (!narrowExactVariantInteractions.has(interactionKey)) {
            narrowExactVariantInteractions.set(interactionKey, {
              environment,
              primary_error_signature: errorSignature,
              occurrence_count: 0,
              token_types: new Set()
            });
          }
          const interaction = narrowExactVariantInteractions.get(interactionKey);
          interaction.occurrence_count += 1;
          interaction.token_types.add(canonical);
        }
      }
      for (const variant of variants) {
        if (variant.composition_kind) {
          compositionKindCounts[variant.composition_kind] = (compositionKindCounts[variant.composition_kind] ?? 0) + 1;
        }
        const environment = variant.environment || 'unspecified';
        const evidence = variant.evidence_status || 'unspecified';
        byEnvironment[environment] = (byEnvironment[environment] ?? 0) + 1;
        byEvidenceStatus[evidence] = (byEvidenceStatus[evidence] ?? 0) + 1;
        if (variant.source_conditioning && typeof variant.source_conditioning === 'object') {
          const key = JSON.stringify(variant.source_conditioning);
          if (!narrowVariantsBySourceConditioning.has(key)) {
            narrowVariantsBySourceConditioning.set(key, {
              source_conditioning: variant.source_conditioning,
              variant_count: 0,
              token_types: new Set()
            });
          }
          const conditioned = narrowVariantsBySourceConditioning.get(key);
          conditioned.variant_count += 1;
          conditioned.token_types.add(canonical);
        }
        if (examples.length < 30) examples.push({
          token: canonical, primary_ipa: primaryNarrow,
          variant_ipa: variant.ipa, environment,
          evidence_status: evidence, selected: variant.selected === true,
          source_conditioning: variant.source_conditioning || null,
          evidence_refs: variant.evidence_refs || []
        });
      }
    }
  }
  const referenceAwarePrimary = referenceAwareProfile
    ? aggregateReferenceAware(referenceAwareRecords, referenceAwareProfile, editDistance)
    : null;
  const sortedOutputSetSizes = [...outputSetSizes].sort((a, b) => a - b);
  const percentile = value => sortedOutputSetSizes.length
    ? sortedOutputSetSizes[Math.min(sortedOutputSetSizes.length - 1, Math.ceil((sortedOutputSetSizes.length - 1) * value))]
    : 0;
  return {
    interpretation: 'Three separate diagnostics are reported: (1) primary-only reference-aware Exact/CER under a declared corpus reference profile; (2) general candidate-oracle coverage across all emitted variants; and (3) reference-convention-tolerant output-set Exact/CER. Neither replaces strict single-primary Exact/CER. Variant provenance remains inspectable below.',
    output_set_scope: 'eojeol-local-evidence-group-composition-v2',
    output_set_cardinality: {
      tokens: sortedOutputSetSizes.length,
      min: sortedOutputSetSizes[0] ?? 0,
      median: percentile(0.5),
      p95: percentile(0.95),
      max: sortedOutputSetSizes.at(-1) ?? 0,
      mean: sortedOutputSetSizes.length
        ? Number((sortedOutputSetSizes.reduce((sum, size) => sum + size, 0) / sortedOutputSetSizes.length).toFixed(3))
        : 0,
      tokens_over_100: outputSetSizes.filter(size => size > 100).length,
      tokens_over_500: outputSetSizes.filter(size => size > 500).length,
      tokens_over_1000: outputSetSizes.filter(size => size > 1000).length
    },
    match_provenance_breakdown: matchProvenanceBreakdown,
    candidate_set_form_count: candidateSetFormCount,
    candidate_set_exact_form_matches: candidateSetExactFormMatches,
    candidate_set_precision: candidateSetFormCount
      ? Number((candidateSetExactFormMatches / candidateSetFormCount).toFixed(6))
      : null,
    candidate_oracle_character_errors: candidateOracleCharacterErrors,
    candidate_oracle_reference_characters: candidateOracleReferenceCharacters,
    candidate_oracle_character_error_rate: candidateOracleReferenceCharacters
      ? Number((candidateOracleCharacterErrors / candidateOracleReferenceCharacters).toFixed(6))
      : null,
    reference_aware_primary: referenceAwarePrimary,
    reference_convention_tolerant: {
      scoring_contract: 'primary-plus-explicit-nucleus-scoped-reference-conventions-v1',
      scored_tokens: referenceConventionTolerantScoredTokens,
      exact_matches: referenceConventionTolerantExactMatches,
      exact_match_rate: referenceConventionTolerantScoredTokens
        ? Number((referenceConventionTolerantExactMatches / referenceConventionTolerantScoredTokens).toFixed(6))
        : null,
      total_edit_distance: referenceConventionTolerantCharacterErrors,
      reference_characters: referenceConventionTolerantReferenceCharacters,
      character_error_rate: referenceConventionTolerantReferenceCharacters
        ? Number((referenceConventionTolerantCharacterErrors / referenceConventionTolerantReferenceCharacters).toFixed(6))
        : null,
      reference_convention_only_matches: matchProvenanceBreakdown.reference_convention_only_matches,
      interpretation: 'Counts a token as an exact match when its gold equals the selected primary or an explicitly tagged source-nucleus reference-convention alternative ([ɛ] for the ㅐ-series; [e̞] for ㅚ). This is a separate acceptance view for incomplete/mixed reference notation, not strict primary accuracy.'
    },
    composition_kind_counts: Object.fromEntries(Object.entries(compositionKindCounts).sort(([a],[b]) => a.localeCompare(b))),
    eligible_tokens: eligibleTokens,
    narrow_exact_interpretation: 'Candidate-oracle recall diagnostic only: a reference matches the primary Narrow form or an emitted variant. It must never be presented as primary-output Exact or accuracy. The match provenance breakdown distinguishes source-backed phonetic candidates from reference-convention-only and research-hypothesis-only matches.',
    narrow_exact_scored_tokens: scoredGoldTokens,
    narrow_exact_matches: narrowExactMatches,
    narrow_exact_rate: scoredGoldTokens ? Number((narrowExactMatches / scoredGoldTokens).toFixed(6)) : null,
    narrow_exact_variant_matches_by_environment: Object.fromEntries(Object.entries(narrowExactVariantMatchesByEnvironment).sort(([a],[b]) => a.localeCompare(b))),
    variants_by_source_conditioning: [...narrowVariantsBySourceConditioning.values()]
      .map(item => ({
        source_conditioning: item.source_conditioning,
        variant_count: item.variant_count,
        unique_token_types: item.token_types.size
      }))
      .sort((a, b) => b.variant_count - a.variant_count
        || JSON.stringify(a.source_conditioning).localeCompare(JSON.stringify(b.source_conditioning))),
    source_conditioning_groups_overlap: true,
    narrow_exact_variants_by_source_conditioning: [...narrowExactVariantsBySourceConditioning.values()]
      .map(item => ({
        source_conditioning: item.source_conditioning,
        occurrence_count: item.occurrence_count,
        unique_token_types: item.token_types.size
      }))
      .sort((a, b) => b.occurrence_count - a.occurrence_count
        || JSON.stringify(a.source_conditioning).localeCompare(JSON.stringify(b.source_conditioning))),
    narrow_exact_variant_interactions: [...narrowExactVariantInteractions.values()]
      .map(item => ({
        environment: item.environment,
        primary_error_signature: item.primary_error_signature,
        occurrence_count: item.occurrence_count,
        unique_token_types: item.token_types.size
      }))
      .sort((a, b) => b.occurrence_count - a.occurrence_count
        || a.environment.localeCompare(b.environment)
        || a.primary_error_signature.localeCompare(b.primary_error_signature)),
    by_environment: Object.fromEntries(Object.entries(byEnvironment).sort(([a],[b]) => a.localeCompare(b))),
    by_evidence_status: Object.fromEntries(Object.entries(byEvidenceStatus).sort(([a],[b]) => a.localeCompare(b))),
    examples
  };
}

export function summarizeNarrowDotNormalized(records) {
  let scoredTokens = 0;
  let exactMatches = 0;
  let totalEditDistance = 0;
  let referenceCharacters = 0;
  for (const record of records ?? []) {
    if (typeof record.predicted !== 'string' || typeof record.gold !== 'string') continue;
    // This diagnostic removes exactly the literal syllable separator. NFC is
    // retained; tie bars, aspiration, quality marks, length and tone are untouched.
    const predicted = normalizeIpaNarrow(record.predicted).replaceAll('.', '');
    // Only the in-house Narrow prediction is mutable. Gold syllable dots
    // remain significant and contribute to Exact/CER.
    const reference = normalizeIpaNarrow(record.gold);
    scoredTokens += 1;
    if (predicted === reference) exactMatches += 1;
    totalEditDistance += editDistance(predicted, reference);
    referenceCharacters += [...reference].length;
  }
  return {
    scoring_contract: 'single-primary-output-dot-normalized-diagnostic-v1',
    normalization_contract: 'engine-owned-prediction-only-syllable-dot-v2',
    scored_tokens: scoredTokens,
    exact_matches: exactMatches,
    exact_match_rate: scoredTokens ? exactMatches / scoredTokens : 0,
    total_edit_distance: totalEditDistance,
    reference_characters: referenceCharacters,
    character_error_rate: referenceCharacters ? totalEditDistance / referenceCharacters : 0,
    interpretation: 'Primary-only diagnostic on the same scored rows as strict Narrow. Removes literal syllable dots only from the in-house Narrow prediction after NFC; gold dots remain significant. It does not remove tie bars, aspiration, diacritics, length or tone, and is not a replacement for strict Exact/CER.'
  };
}

export function summarizeNarrowSharedNormalized(records) {
  let scoredTokens = 0;
  let exactMatches = 0;
  let totalEditDistance = 0;
  let referenceCharacters = 0;
  for (const record of records ?? []) {
    if (typeof record.predicted !== 'string' || typeof record.gold !== 'string') continue;
    // Apply the exact legacy broad IPA normalizer used by the multi-engine
    // benchmark. This is a cross-profile comparison diagnostic, not a
    // replacement for strict Narrow or the dot-only diagnostic.
    const predicted = normalizeIpa(record.predicted, { removeDots: true, removeTieBar: true, removeIgnorableDiacritics: true });
    const reference = normalizeIpa(record.gold, { removeDots: false });
    if (!predicted || !reference) continue;
    scoredTokens += 1;
    if (predicted === reference) exactMatches += 1;
    totalEditDistance += editDistance(predicted, reference);
    referenceCharacters += [...reference].length;
  }
  return {
    scoring_contract: 'single-primary-output-shared-normalization-diagnostic-v1',
    normalization_contract: 'multi-engine-prediction-only-diacritic-normalization-v3',
    dot_policy: 'remove U+002E only from the in-house Narrow prediction; preserve all gold U+002E positions',
    scored_tokens: scoredTokens,
    exact_matches: exactMatches,
    exact_match_rate: scoredTokens ? exactMatches / scoredTokens : 0,
    total_edit_distance: totalEditDistance,
    reference_characters: referenceCharacters,
    character_error_rate: referenceCharacters ? totalEditDistance / referenceCharacters : 0,
    interpretation: 'Primary-only Narrow diagnostic using the shared multi-engine policy: selected quality diacritics and syllable dots are removed from the in-house prediction only; gold references retain their phonetic marks and dot positions. The Narrow-specific reference policy and scored cohort remain unchanged; this does not replace strict Narrow Exact/CER.'
  };
}

export function summarizeNarrowSerializationAudit(records) {
  const audit = {
    normalization_contract: 'narrow-strict-nfc-preserving-v1',
    scored_tokens: 0,
    gold_tokens_with_syllable_boundaries: 0,
    primary_tokens_with_syllable_boundaries: 0,
    gold_tokens_with_affricate_tie_bars: 0,
    primary_tokens_with_affricate_tie_bars: 0,
    gold_tokens_with_length: 0,
    primary_tokens_with_length: 0,
    gold_tokens_with_tone: 0,
    primary_tokens_with_tone: 0,
    gold_tokens_with_ipa_script_g: 0,
    primary_tokens_with_ipa_script_g: 0,
    gold_tokens_with_ascii_g: 0,
    primary_tokens_with_ascii_g: 0,
    only_syllable_dot_difference: 0
  };
  for (const record of records ?? []) {
    if (typeof record.gold !== 'string' || typeof record.predicted !== 'string') continue;
    const gold = record.gold.normalize('NFC');
    const primary = record.predicted.normalize('NFC');
    audit.scored_tokens += 1;
    if (gold.includes('.')) audit.gold_tokens_with_syllable_boundaries += 1;
    if (primary.includes('.')) audit.primary_tokens_with_syllable_boundaries += 1;
    if (/[͜͡]/u.test(gold)) audit.gold_tokens_with_affricate_tie_bars += 1;
    if (/[͜͡]/u.test(primary)) audit.primary_tokens_with_affricate_tie_bars += 1;
    if (gold.includes('ː')) audit.gold_tokens_with_length += 1;
    if (primary.includes('ː')) audit.primary_tokens_with_length += 1;
    if (/[˥˦˧˨˩]/u.test(gold)) audit.gold_tokens_with_tone += 1;
    if (/[˥˦˧˨˩]/u.test(primary)) audit.primary_tokens_with_tone += 1;
    if (gold.includes('ɡ')) audit.gold_tokens_with_ipa_script_g += 1;
    if (primary.includes('ɡ')) audit.primary_tokens_with_ipa_script_g += 1;
    if (gold.includes('g')) audit.gold_tokens_with_ascii_g += 1;
    if (primary.includes('g')) audit.primary_tokens_with_ascii_g += 1;
    if (gold !== primary && gold.replaceAll('.', '') === primary.replaceAll('.', '')) {
      audit.only_syllable_dot_difference += 1;
    }
  }
  return audit;
}

function alignCodepoints(predicted, reference) {
  const a = [...predicted], b = [...reference];
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i += 1) dp[i][0] = i;
  for (let j = 0; j <= b.length; j += 1) dp[0][j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      dp[i][j] = Math.min(
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1
      );
    }
  }
  const operations = [];
  let i = a.length, j = b.length;
  while (i || j) {
    if (i && j && a[i - 1] === b[j - 1] && dp[i][j] === dp[i - 1][j - 1]) {
      operations.push({ type: 'equal', predicted: a[i - 1], reference: b[j - 1] });
      i -= 1; j -= 1;
    } else if (i && j && dp[i][j] === dp[i - 1][j - 1] + 1) {
      operations.push({ type: 'substitution', predicted: a[i - 1], reference: b[j - 1] });
      i -= 1; j -= 1;
    } else if (i && dp[i][j] === dp[i - 1][j] + 1) {
      operations.push({ type: 'deletion', predicted: a[i - 1], reference: null });
      i -= 1;
    } else {
      operations.push({ type: 'insertion', predicted: null, reference: b[j - 1] });
      j -= 1;
    }
  }
  return operations.reverse();
}

function summarizeSegmentErrorPatterns(records) {
  const counts = { substitutions: {}, insertions: {}, deletions: {} };
  const tokenTypes = { substitutions: {}, insertions: {}, deletions: {} };
  const examples = { substitutions: {}, insertions: {}, deletions: {} };
  let scoredTokens = 0;
  const keyFor = item => item.type === 'substitution'
    ? item.predicted + ' → ' + item.reference
    : item.type === 'insertion' ? '∅ → ' + item.reference : item.predicted + ' → ∅';
  for (const record of records ?? []) {
    if (typeof record.normalized_predicted !== 'string' || typeof record.closest_normalized_gold !== 'string') continue;
    scoredTokens += 1;
    const operations = alignIpaSegments(record.normalized_predicted, record.closest_normalized_gold);
    for (const item of operations.filter(value => value.type !== 'equal')) {
      const group = item.type === 'substitution' ? 'substitutions' : item.type === 'insertion' ? 'insertions' : 'deletions';
      const key = keyFor(item);
      counts[group][key] = (counts[group][key] ?? 0) + 1;
      if (!tokenTypes[group][key]) tokenTypes[group][key] = new Set();
      if (typeof record.token === 'string' && record.token) tokenTypes[group][key].add(record.token);
      if (!examples[group][key]) examples[group][key] = [];
      if (examples[group][key].length < 4) examples[group][key].push({ token: record.token, predicted: record.predicted, reference: record.gold });
    }
  }
  const top = group => Object.entries(counts[group])
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 25)
    .map(([edit, count]) => ({ edit, count, unique_token_types: tokenTypes[group][edit]?.size ?? 0, examples: examples[group][edit] }));
  return {
    diagnostic_schema_version: 2,
    interpretation: 'IPA segment-token alignment. Affricates use longest-match tokens; aspiration, fortis, length and other retained modifiers stay attached to their segment. Prefer these phone-level patterns over the legacy Unicode-codepoint diagnostic.',
    tokenizer: 'NFD; tie bars and syllable separators removed; longest-match affricates; combining and selected modifier marks attached to the base segment',
    scored_tokens: scoredTokens,
    substitution_count: Object.values(counts.substitutions).reduce((sum, value) => sum + value, 0),
    insertion_count: Object.values(counts.insertions).reduce((sum, value) => sum + value, 0),
    deletion_count: Object.values(counts.deletions).reduce((sum, value) => sum + value, 0),
    top_substitutions: top('substitutions'),
    top_insertions: top('insertions'),
    top_deletions: top('deletions')
  };
}

export function summarizeNarrowErrorPatterns(records) {
  const counts = { substitutions: {}, insertions: {}, deletions: {} };
  const tokenTypesByEdit = { substitutions: {}, insertions: {}, deletions: {} };
  const examples = { substitutions: {}, insertions: {}, deletions: {} };
  const cooccurringPairs = new Map();
  const errorSignatures = new Map();
  const scoredTokenTypes = new Set();
  const tokensWithErrorsSet = new Set();
  let scoredTokens = 0, tokensWithErrors = 0;
  const editKey = item => item.type === 'substitution'
    ? item.predicted + ' → ' + item.reference
    : item.type === 'insertion' ? '∅ → ' + item.reference : item.predicted + ' → ∅';
  for (const record of records ?? []) {
    if (typeof record.normalized_predicted !== 'string' ||
        typeof record.closest_normalized_gold !== 'string') continue;
    scoredTokens += 1;
    const tokenType = typeof record.token === 'string' && record.token ? record.token : null;
    if (tokenType) scoredTokenTypes.add(tokenType);
    const operations = alignCodepoints(record.normalized_predicted, record.closest_normalized_gold);
    const errors = operations.filter(item => item.type !== 'equal');
    if (errors.length) {
      tokensWithErrors += 1;
      if (tokenType) tokensWithErrorsSet.add(tokenType);
    }
    const distinctEdits = [...new Set(errors.map(editKey))].sort((a, b) => a.localeCompare(b));
    for (const pair of distinctEdits.flatMap((left, index) =>
      distinctEdits.slice(index + 1).map(right => [left, right]))) {
      const key = pair.join('\\u0000');
      if (!cooccurringPairs.has(key)) cooccurringPairs.set(key, { edits: pair, occurrence_count: 0, token_types: new Set() });
      const item = cooccurringPairs.get(key);
      item.occurrence_count += 1;
      if (tokenType) item.token_types.add(tokenType);
    }
    if (distinctEdits.length) {
      const signature = distinctEdits.join(' + ');
      if (!errorSignatures.has(signature)) errorSignatures.set(signature, { signature, occurrence_count: 0, token_types: new Set() });
      const item = errorSignatures.get(signature);
      item.occurrence_count += 1;
      if (tokenType) item.token_types.add(tokenType);
    }
    for (const item of errors) {
      const group = item.type === 'substitution' ? 'substitutions'
        : item.type === 'insertion' ? 'insertions' : 'deletions';
      const key = editKey(item);
      counts[group][key] = (counts[group][key] ?? 0) + 1;
      if (!tokenTypesByEdit[group][key]) tokenTypesByEdit[group][key] = new Set();
      if (tokenType) tokenTypesByEdit[group][key].add(tokenType);
      if (!examples[group][key]) examples[group][key] = [];
      if (examples[group][key].length < 4) examples[group][key].push({
        token: record.token,
        predicted: record.predicted,
        reference: record.gold
      });
    }
  }
  const top = group => Object.entries(counts[group])
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 25)
    .map(([edit, count]) => ({
      edit, count,
      unique_token_types: tokenTypesByEdit[group][edit]?.size ?? 0,
      examples: examples[group][edit]
    }));
  const ranked = values => [...values.values()]
    .map(item => ({
      ...(item.edits ? { edits: item.edits } : { signature: item.signature }),
      occurrence_count: item.occurrence_count,
      unique_token_types: item.token_types.size
    }))
    .sort((a, b) => b.occurrence_count - a.occurrence_count
      || b.unique_token_types - a.unique_token_types
      || (a.signature || a.edits.join(' + ')).localeCompare(b.signature || b.edits.join(' + ')))
    .slice(0, 25);
  return {
    interpretation: 'Legacy Unicode-codepoint Levenshtein diagnostics over normalized strings. Counts are occurrence-weighted; unique token-type counts expose repeated lexical items. These are symbol edits, not phonological-feature judgments; codepoint alignment can misalign diacritics and affricates, so use segment_level for phone-level error analysis.',
    scored_tokens: scoredTokens,
    unique_scored_token_types: scoredTokenTypes.size,
    tokens_with_errors: tokensWithErrors,
    unique_tokens_with_errors: tokensWithErrorsSet.size,
    substitution_count: Object.values(counts.substitutions).reduce((sum, n) => sum + n, 0),
    insertion_count: Object.values(counts.insertions).reduce((sum, n) => sum + n, 0),
    deletion_count: Object.values(counts.deletions).reduce((sum, n) => sum + n, 0),
    top_substitutions: top('substitutions'),
    top_insertions: top('insertions'),
    top_deletions: top('deletions'),
    top_cooccurring_error_pairs: ranked(cooccurringPairs),
    top_error_signatures: ranked(errorSignatures),
    segment_level: summarizeSegmentErrorPatterns(records)
  };
}

const HANGUL_AUDIT_ONSETS = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const HANGUL_AUDIT_NUCLEI = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
const HANGUL_AUDIT_CODAS = ['', 'ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

function decomposeHangulForNarrowAudit(value) {
  return [...String(value ?? '')].flatMap((syllable, index) => {
    const code = syllable.codePointAt(0);
    if (code < 0xac00 || code > 0xd7a3) return [];
    const offset = code - 0xac00;
    return [{ index, syllable, onset: HANGUL_AUDIT_ONSETS[Math.floor(offset / 588)],
      nucleus: HANGUL_AUDIT_NUCLEI[Math.floor((offset % 588) / 28)], coda: HANGUL_AUDIT_CODAS[offset % 28] }];
  });
}

function narrowAuditContextLabel(edit, current, previous, following) {
  const predicted = edit.predicted;
  if (['l','ɭ','ɾ','ʎ'].includes(predicted)) {
    if (current.coda === 'ㄹ') return 'surface-coda-rieul-before-' + (following?.onset ?? 'word-final');
    if (current.onset === 'ㄹ') return 'surface-onset-rieul';
    return 'surface-non-rieul-syllable';
  }
  if (['ɲ','n'].includes(predicted)) {
    if (current.coda === 'ㄴ') return 'surface-coda-n-before-' + (following?.onset ?? 'word-final');
    if (current.onset === 'ㄴ') return 'surface-onset-n';
  }
  if (['h','ɦ','ç','β','ɣ','ʝ','ɸ'].includes(predicted) && current.onset === 'ㅎ') {
    return 'surface-h-onset-after-coda-' + (previous?.coda || (previous ? 'open-syllable' : 'word-initial'));
  }
  if (['ɛ','ɛ̝','e','e̞','ø','ø̞','y','i'].includes(predicted)) return 'surface-nucleus-' + current.nucleus;
  return 'surface-syllable-onset-' + current.onset + '-nucleus-' + current.nucleus + '-coda-' + (current.coda || 'open');
}

function auditNarrowPrimaryRow(record) {
  const token = record.token || record.surface_hangul || '';
  const surface = record.surface_hangul || token;
  const predicted = String(record.predicted ?? '').normalize('NFC');
  const gold = String(record.gold ?? '').normalize('NFC');
  const sourceSyllables = decomposeHangulForNarrowAudit(token);
  const surfaceSyllables = decomposeHangulForNarrowAudit(surface);
  const predictedSegments = tokenizeIpaSegments(predicted);
  const operations = alignIpaSegments(predictedSegments, tokenizeIpaSegments(gold));
  let predictedIndex = 0;
  for (const operation of operations) {
    operation.predicted_index = operation.predicted === null ? null : predictedIndex;
    if (operation.predicted !== null) predictedIndex += 1;
  }
  const edits = operations.filter(item => item.type !== 'equal');
  const chunks = predicted.split('.');
  const segmentSyllables = chunks.flatMap((chunk, syllableIndex) =>
    tokenizeIpaSegments(chunk).map(() => syllableIndex));
  const aligned = !chunks.some(chunk => chunk.includes(' '))
    && chunks.length === surfaceSyllables.length
    && segmentSyllables.length === predictedSegments.length;
  for (const edit of edits) {
    const index = edit.predicted_index;
    const syllableIndex = aligned && index !== null ? segmentSyllables[index] : null;
    edit.predicted_syllable_index = syllableIndex;
    if (syllableIndex === null) { edit.surface_context_label = 'syllable-alignment-unavailable'; continue; }
    const current = surfaceSyllables[syllableIndex];
    const previous = surfaceSyllables[syllableIndex - 1] ?? null;
    const following = surfaceSyllables[syllableIndex + 1] ?? null;
    edit.surface_syllable_context = current;
    edit.previous_surface_syllable = previous;
    edit.following_surface_syllable = following;
    edit.source_syllable_context = sourceSyllables.length === surfaceSyllables.length ? sourceSyllables[syllableIndex] : null;
    edit.surface_context_label = narrowAuditContextLabel(edit, current, previous, following);
  }
  const dotOnly = predicted !== gold && predicted.replaceAll('.', '') === gold.replaceAll('.', '');
  const dotSpaceOnly = predicted !== gold && predicted.replaceAll('.', ' ') === gold;
  const strictExact = predicted === gold;
  return {
    occurrence_id: record.occurrence_id, source_id: record.id, token, surface_hangul: surface,
    primary: predicted, gold, strict_exact: Boolean(record.primary_exact ?? record.exact),
    score_flag_mismatch: strictExact !== Boolean(record.primary_exact ?? record.exact),
    dot_only_mismatch: dotOnly, dot_vs_space_boundary_only_mismatch: dotSpaceOnly,
    other_serialization_only_mismatch: !strictExact && edits.length === 0 && !dotOnly && !dotSpaceOnly,
    segment_edit_distance: edits.length, edits,
    source_hangul_syllables: sourceSyllables, surface_hangul_syllables: surfaceSyllables,
    source_hangul_features: [...new Set(sourceSyllables.flatMap(item => [item.onset,item.nucleus,item.coda].filter(Boolean)))].sort(),
    surface_hangul_features: [...new Set(surfaceSyllables.flatMap(item => [item.onset,item.nucleus,item.coda].filter(Boolean)))].sort(),
    source_surface_hangul_changed: token !== surface,
    morphological_segmentation: null,
    morphology_status: 'not-present-in-schema-v6-benchmark-record'
  };
}

export function summarizeNarrowTokenErrorAudit(datasets) {
  const narrowProfiles = Object.values(datasets ?? {})
    .map(dataset => dataset.extended_ipa?.narrow)
    .filter(profile => profile && typeof profile === 'object');
  const profileIds = [...new Set(narrowProfiles.map(profile => profile.profile_id)
    .filter(value => typeof value === 'string' && value))];
  const profileVersions = [...new Set(narrowProfiles.map(profile => profile.profile_version)
    .filter(Number.isInteger))];
  if (profileIds.length > 1 || profileVersions.length > 1) {
    throw new Error('Narrow token audit datasets must use one shared profile id/version');
  }
  const profileId = profileIds[0] ?? null;
  const profileVersion = profileVersions[0] ?? null;
  const profileLabel = Number.isInteger(profileVersion) ? 'Narrow v' + profileVersion : 'Narrow';
  const output = {};
  for (const [datasetName, dataset] of Object.entries(datasets ?? {})) {
    const records = dataset.records?.extended_narrow;
    if (!Array.isArray(records)) throw new Error(datasetName + ': missing records.extended_narrow');
    const eligible = records.filter(record => record.pronunciation_status === 'resolved' && record.score_variant_source === 'primary');
    const audited = eligible.map(auditNarrowPrimaryRow);
    const incorrect = audited.filter(row => !row.strict_exact);
    const segmental = incorrect.filter(row => row.segment_edit_distance > 0);
    const families = new Map();
    const repeated = new Map();
    let sourceSurfaceChanged = 0;
    for (const [rowIndex, row] of incorrect.entries()) {
      const rowOccurrence = row.occurrence_id ?? rowIndex;
      if (row.source_surface_hangul_changed) sourceSurfaceChanged += 1;
      repeated.set(row.token, (repeated.get(row.token) ?? 0) + 1);
      for (const edit of row.edits) {
        const key = [edit.type, edit.predicted ?? '∅', edit.reference ?? '∅'].join('\u0000');
        if (!families.has(key)) families.set(key, {
          operation: edit.type, predicted_segment: edit.predicted ?? '∅', reference_segment: edit.reference ?? '∅',
          occurrences: 0, rows: new Set(), token_types: new Set(), contexts: new Map(), examples: []
        });
        const family = families.get(key);
        family.occurrences += 1;
        family.rows.add(rowOccurrence);
        family.token_types.add(row.token);
        const context = edit.surface_context_label ?? 'syllable-alignment-unavailable';
        if (!family.contexts.has(context)) family.contexts.set(context, { occurrences: 0, rows: new Set(), token_types: new Set() });
        family.contexts.get(context).occurrences += 1;
        family.contexts.get(context).rows.add(rowOccurrence);
        family.contexts.get(context).token_types.add(row.token);
        if (family.examples.length < 8) family.examples.push({ token: row.token, primary: row.primary, gold: row.gold });
      }
    }
    const editFamilies = [...families.values()].map(family => ({
      operation: family.operation, predicted_segment: family.predicted_segment, reference_segment: family.reference_segment,
      occurrences: family.occurrences, affected_rows: family.rows.size, unique_token_types: family.token_types.size,
      surface_syllable_contexts: [...family.contexts.entries()].sort((a,b) => b[1].occurrences-a[1].occurrences)
        .map(([context,value]) => ({ context, occurrences: value.occurrences, affected_rows: value.rows.size, unique_token_types: value.token_types.size })),
      examples: family.examples
    })).sort((a,b) => b.occurrences-a.occurrences || a.predicted_segment.localeCompare(b.predicted_segment));
    const score = dataset.extended_ipa?.narrow ?? {};
    const dot = dataset.extended_ipa?.narrow_dot_normalized ?? {};
    if (eligible.length !== score.scored_tokens) throw new Error(datasetName + ': audit rows differ from strict primary denominator');
    if (audited.some(row => row.score_flag_mismatch)) throw new Error(datasetName + ': primary_exact differs from NFC string equality');
    if (audited.filter(row => row.strict_exact).length !== score.exact_matches) throw new Error(datasetName + ': row-level Exact differs from benchmark summary');
    const classifiedIncorrect = incorrect.filter(row => row.dot_only_mismatch || row.dot_vs_space_boundary_only_mismatch || row.other_serialization_only_mismatch || row.segment_edit_distance > 0).length;
    if (classifiedIncorrect !== incorrect.length) throw new Error(datasetName + ': token audit did not classify every strict mismatch');
    output[datasetName] = {
      scored_primary_rows: eligible.length, strict_incorrect_occurrences: incorrect.length,
      unique_incorrect_token_types: new Set(incorrect.map(row => row.token)).size,
      dot_only_mismatch_occurrences: incorrect.filter(row => row.dot_only_mismatch).length,
      dot_vs_space_boundary_only_occurrences: incorrect.filter(row => row.dot_vs_space_boundary_only_mismatch).length,
      other_serialization_only_occurrences: incorrect.filter(row => row.other_serialization_only_mismatch).length,
      segmentally_incorrect_occurrences: segmental.length,
      segment_edit_operations: segmental.reduce((sum,row) => sum+row.segment_edit_distance,0),
      source_surface_hangul_changed_occurrences: sourceSurfaceChanged,
      strict_exact_matches: score.exact_matches, strict_cer: score.character_error_rate,
      dot_normalized_exact_matches: dot.exact_matches, dot_normalized_cer: dot.character_error_rate,
      edit_families: editFamilies,
      repeated_incorrect_token_types: [...repeated.entries()].filter(([,count]) => count > 1)
        .map(([token,occurrences]) => ({token,occurrences}))
        .sort((a,b) => b.occurrences-a.occurrences || a.token.localeCompare(b.token)),
      all_incorrect_primary_rows: incorrect
    };
  }
  return {
    schema_version: '1.0', profile_id: profileId, profile_version: profileVersion, profile_label: profileLabel,
    status: 'PRIMARY_OUTPUT_ERROR_AUDIT_DIAGNOSTIC_ONLY',
    benchmark_report_schema_version: 6,
    scoring_contract: 'same resolved primary rows; no variants; no gold-informed selection; segment alignment ignores syllable dots and tie-bar codepoints only for diagnosis',
    datasets: output,
    interpretation_limits: [
      'Corpus IPA is not independently speaker-, dialect-, task- or style-matched acoustic gold.',
      'Edit operations describe serialized segment-token disagreement, not proven pronunciation errors.',
      'Syllable context is mapped only when predicted IPA dot chunks and surface Hangul syllables have equal counts; otherwise context is marked unavailable.',
      'Morphological boundaries are unavailable in schema-v6 rows and are deliberately not inferred.',
      'The audit does not promote candidates, change primary IPA, alter normalization, or modify benchmark denominators.'
    ]
  };
}

export function narrowTokenErrorAuditMarkdown(report) {
  const profileLabel = report.profile_label
    ?? (Number.isInteger(report.profile_version) ? 'Narrow v' + report.profile_version : 'Narrow');
  const lines = ['# ' + profileLabel + ' primary-output token error audit','','Status: diagnostic only. Primary output and scoring are unchanged.','',
    'Occurrence counts and unique Hangul token types are reported separately. Segment contexts are mapped only where IPA syllable chunks align one-to-one with surface Hangul syllables.',''];
  for (const [name,data] of Object.entries(report.datasets)) {
    lines.push('## ' + name,'','- Scored primary rows: ' + data.scored_primary_rows,
      '- Strict incorrect: ' + data.strict_incorrect_occurrences + ' (' + data.unique_incorrect_token_types + ' unique token types)',
      '- Dot-only mismatches: ' + data.dot_only_mismatch_occurrences,
      '- Dot-vs-space boundary-only mismatches: ' + data.dot_vs_space_boundary_only_occurrences,
      '- Other serialization-only mismatches: ' + data.other_serialization_only_occurrences,
      '- Segmentally incorrect rows: ' + data.segmentally_incorrect_occurrences,
      '- Segment edit operations: ' + data.segment_edit_operations,
      '- Source-to-surface Hangul changed: ' + data.source_surface_hangul_changed_occurrences + ' occurrences',
      '- Strict CER: ' + data.strict_cer, '- Dot-normalized CER: ' + data.dot_normalized_cer,'',
      '### Segment edit families','','| Operation | Primary → reference | Occurrences | Affected rows | Unique token types |','|---|---|---:|---:|---:|');
    for (const family of data.edit_families) lines.push('| ' + family.operation + ' | ' + family.predicted_segment + ' → ' + family.reference_segment + ' | ' + family.occurrences + ' | ' + family.affected_rows + ' | ' + family.unique_token_types + ' |');
    lines.push('','### Context-stratified leading families','','| Primary → reference | Surface syllable context | Occurrences | Affected rows | Unique token types |','|---|---|---:|---:|---:|');
    for (const family of data.edit_families.slice(0,12)) for (const context of family.surface_syllable_contexts.slice(0,6)) {
      lines.push('| ' + family.predicted_segment + ' → ' + family.reference_segment + ' | ' + context.context + ' | ' + context.occurrences + ' | ' + context.affected_rows + ' | ' + context.unique_token_types + ' |');
    }
    lines.push('','### Repeated incorrect token types','','| Hangul token | Occurrences |','|---|---:|');
    for (const item of data.repeated_incorrect_token_types.slice(0,50)) lines.push('| ' + item.token + ' | ' + item.occurrences + ' |');
    lines.push('','Full per-occurrence details (source token, surface Hangul, primary IPA, gold IPA, segment edits and context) are in the JSON artifact.','');
  }
  lines.push('## Interpretation limits','',...report.interpretation_limits.map(item => '- ' + item),'');
  return lines.join('\n');
}

export function compareRows(standard, extendedBroad) {
  const left = standard.records ?? [];
  const right = extendedBroad.records ?? [];
  const sameLength = left.length === right.length;
  let predictionDifferences = 0;
  let statusDifferences = 0;
  for (let index = 0; index < Math.min(left.length, right.length); index += 1) {
    if (left[index].token !== right[index].token ||
        left[index].occurrence_id !== right[index].occurrence_id) {
      throw new Error('paired occurrence order differs at index ' + index);
    }
    if ((left[index].predicted ?? null) !== (right[index].predicted ?? null)) predictionDifferences += 1;
    if ((left[index].status ?? null) !== (right[index].status ?? null)) statusDifferences += 1;
  }
  if (!sameLength || predictionDifferences || statusDifferences) {
    throw new Error('standard IPA and Extended broad IPA diverged unexpectedly');
  }
  return { paired_occurrences: left.length, prediction_differences: 0, status_differences: 0, identical_by_contract: true };
}

function main() {
  const args = process.argv.slice(2);
  const value = name => { const index = args.indexOf(name); return index >= 0 ? args[index + 1] : null; };
  const inputs = [
    ['UGTPHON', value('--ugtphon'), false, false],
    ['SIGMORPHON', value('--sigmorphon'), false, true],
    ['Seoul Corpus SLR113', value('--seoul'), false, false],
    ['K-SPAN Modern', value('--kspan-modern'), false, false],
    ['K-SPAN Conservative', value('--kspan-conservative'), false, false],
    ['IPA-Dict Korean', value('--ipa-dict'), false, true]
  ].filter(([, path]) => Boolean(path));
  const output = value('--output');
  const tokenAuditOutput = value('--token-audit-output');
  const tokenAuditMarkdown = value('--token-audit-markdown');
  if (!inputs.length || !output) {
    process.stderr.write('Usage: node scripts/benchmark_extended_ipa_ab.mjs --ugtphon ko-test.json [--sigmorphon sigmorphon-kor-test.json] [--seoul seoul-ipa.json] [--kspan-modern kspan-modern.json] [--kspan-conservative kspan-conservative.json] [--ipa-dict ipa-dict-ko.json] --output report.json\n');
    process.exitCode = 2;
    return;
  }
  try {
    const engine = createBrowserKozakKimEngine();
    const datasets = {};
    for (const [name, path, excludeAmbiguous, allowAlternatives] of inputs) {
      const rawRows = loadRows(resolve(ROOT, path));
      const referenceFilter = prepareSingleReferenceRows(rawRows, { excludeAmbiguous, allowAlternatives });
      const rows = referenceFilter.rows;
      if (!rows.length) throw new Error(name + ': no eligible Hangul tokens remain after reference preparation');
      const standard = evaluateRows(rows, engine, 'strict', name + ' / standard IPA', 'Pinned corpus');
      const broad = scoreLayer(rows, engine, 'broad', name);
      const phonemic = scoreLayer(rows, engine, 'phonemic', name);
      const narrow = scoreLayer(rows, engine, 'narrow', name);
      const narrowSoftCoverage = summarizeNativeNarrowSoftCoverage(rows, engine, name);
      const standardProfile = engine.convert('가', 'strict');
      const narrowVariants = summarizeNarrowVariants(rows, engine, name);
      const narrowErrors = summarizeNarrowErrorPatterns(narrow.records);
      const narrowDotNormalized = summarizeNarrowDotNormalized(narrow.records);
      if (narrowVariants.narrow_exact_scored_tokens !== narrow.scored_tokens) {
        throw new Error(name + ': candidate diagnostic denominator disagrees with primary Narrow scorer');
      }
      const narrowVariantDiagnostics = { ...narrowVariants,
        candidate_oracle_exact_matches: narrowVariants.narrow_exact_matches,
        candidate_oracle_scored_tokens: narrowVariants.narrow_exact_scored_tokens,
        candidate_oracle_exact_rate: narrowVariants.narrow_exact_rate
      };
      delete narrowVariantDiagnostics.narrow_exact_matches;
      delete narrowVariantDiagnostics.narrow_exact_scored_tokens;
      delete narrowVariantDiagnostics.narrow_exact_rate;
      datasets[name] = {
        occurrence_policy: 'same retained source rows, token order, eligibility and gold strings across all IPA passes',
        input_reference_filter: {
          input_token_occurrences: referenceFilter.input_token_occurrences,
          ambiguous_reference_tokens_excluded: referenceFilter.ambiguous_reference_tokens_excluded,
          source_listed_multi_pronunciation_tokens_retained: referenceFilter.source_alternative_tokens_retained,
          retained_token_occurrences: referenceFilter.retained_token_occurrences,
          policy: allowAlternatives
            ? 'retain-all-source-listed-pronunciation-alternatives'
            : excludeAmbiguous
              ? 'exclude-multi-pronunciation-tokens-without-selecting-a-pronunciation'
              : 'require-one-canonical-reference-per-token'
        },
        reference_layer_status: name.startsWith('Seoul Corpus') ? 'phonemic-word-level-reference-not-narrow-phonetic-gold' : 'reference-layer-not-independently-adjudicated-here',
        standard_ipa: {
          ...summarize(standard),
          profile_id: standardProfile.ipa_profile ?? null,
          profile_version: Number.isInteger(standardProfile.ipa_profile_version) ? standardProfile.ipa_profile_version : null
        },
        extended_ipa: {
          broad: { ...summarize(broad), profile_id: broad.ipa_profile, profile_version: broad.ipa_profile_version },
          phonemic: { ...summarize(phonemic), profile_id: phonemic.ipa_profile, profile_version: phonemic.ipa_profile_version },
          narrow: { ...summarize(narrow), profile_id: narrow.ipa_profile, profile_version: narrow.ipa_profile_version },
          narrow_soft_coverage: narrowSoftCoverage,
          narrow_dot_normalized: narrowDotNormalized,
          narrow_shared_normalized: summarizeNarrowSharedNormalized(narrow.records)
        },
        standard_vs_extended_broad: compareRows(standard, broad),
        narrow_variant_diagnostics: narrowVariantDiagnostics,
        narrow_reference_serialization_audit: summarizeNarrowSerializationAudit(narrow.records),
        narrow_error_patterns: narrowErrors,
        records: {
          standard_ipa: standard.records,
          extended_broad: broad.records,
          extended_phonemic: phonemic.records,
          extended_narrow: narrow.records
        }
      };
    }
    const report = {
      schema_version: 6,
      benchmark: 'standard-vs-extended-ipa-paired-layer-diagnostic',
      narrow_exact_scoring_contract: 'single-primary-output-v1',
      narrow_cer_scoring_contract: 'single-primary-output-v1',
      narrow_candidate_diagnostic_contract: 'set-valued-oracle-diagnostic-v2-with-nucleus-scoped-reference-conventions',
      narrow_reference_convention_scoring_contract: 'primary-plus-explicit-nucleus-scoped-reference-conventions-v1',
      narrow_reference_policy: {
        type: 'primary-source-form-plus-complete-source-listed-accepted-reference-set-v2',
        datasets: ['UGTPHON', 'SIGMORPHON', 'Seoul Corpus SLR113', 'K-SPAN Modern', 'K-SPAN Conservative', 'IPA-Dict Korean'],
        UGTPHON: 'single token.phoneme annotation for each eligible Hangul-only token; the 103 comma-separated source records in the pinned split are multi-orthographic/non-Hangul rows, so zero eligible Hangul-only tokens have comma-separated IPA alternatives',
        SIGMORPHON: 'preserve each pinned TSV IPA as primary and add 52 source-audited optional first-syllable-length forms (39 ɘ(ː) serialization cases plus 13 exact Wiktionary [V(ː)] headwords); all accepted forms are scored for the primary prediction',
        Seoul: 'per-occurrence phonemic word-level IPA reference; not Narrow phonetic gold; do not merge unrelated speaker occurrences into a synthetic word-type reference set',
        K_SPAN: 'Modern and Conservative surface-phonetic tracks are scored separately; no additional source-listed alternatives were identified in the pinned source fields',
        IPA_Dict: 'retain every comma-separated source pronunciation as an accepted reference; 54 multi-pronunciation tokens in the pinned sample; no pronunciation is selected or discarded by order',
        limitation: 'source annotations are not independently adjudicated speaker-matched Narrow gold',
        nucleus_quality_conventions: {
          'ㅐ/ㅒ/ㅙ': { primary: 'ɛ̝', accepted_reference_alternative: 'ɛ', scope: 'reference-convention-tolerant diagnostic; never strict primary' },
          'ㅚ': { primary: 'ø̞', accepted_reference_alternative: 'e̞', scope: 'reference-convention-tolerant diagnostic; never strict primary' }
        }
      },
      narrow_normalization_contract: 'narrow-strict-nfc-preserving-v1',
      narrow_dot_normalized_contract: 'engine-owned-prediction-only-syllable-dot-v2',
      narrow_shared_normalization_contract: 'multi-engine-prediction-only-diacritic-normalization-v3',
      engine: 'Kozak Kim deterministic browser engine',
      morphology_mode: 'strict',
      code_scope: 'Kozak Kim repository only; no second Korean engine',
      created_by: 'scripts/benchmark_extended_ipa_ab.mjs',
      datasets,
      interpretation: [
        'Standard IPA is the current strict broad profile output.',
        'Extended broad wraps that same broad output; equality is expected and asserted, not an independent model gain.',
        'Extended phonemic is a deterministic underlying Hangul inventory. Its agreement with a corpus reference is meaningful only if that reference is phonemic and uses a compatible inventory/segmentation convention.',
        'Extended narrow is a partial research allophone profile. Headline Narrow Exact/CER compare only its deterministic primary output with one canonical reference; no emitted variant may rescue the primary score.',
        'Narrow candidate-set recall and minimum-over-candidates CER are diagnostic-only oracle measures, reported separately with provenance and cardinality. They are not accuracy scores.',
        'The nucleus-scoped [ɛ̝] and [ø̞] primaries retain [ɛ] and [e̞] as explicit cross-corpus reference-convention alternatives; matches count only in reference_convention_only_matches within the candidate-oracle diagnostic, never in strict primary Exact/CER.',
        'UGTPHON and SIGMORPHON use one canonical annotation per eligible token. IPA-Dict can contain multiple pronunciations; those ambiguous tokens are excluded from primary-only scoring rather than selecting an arbitrary variant, and the excluded count is reported.',
        'The corpora are not independently adjudicated speaker-matched Narrow gold. Strict primary scores therefore measure exact agreement with each corpus annotation, not independent acoustic accuracy.',
        'Strict Narrow Exact/CER preserve every symbol after NFC. A second primary-only diagnostic removes only literal syllable dots; it preserves tie bars, aspiration, diacritics, length and tone and is never substituted for the strict score.',
        'Narrow error patterns are Unicode-codepoint Levenshtein diagnostics; symbol confusions are not phonological-feature judgments and remain cross-layer when no layer-matched gold exists.',
        'This report does not measure Ukrainian target transcription accuracy.'
      ]
    };
    writeFileSync(resolve(ROOT, output), JSON.stringify(report, null, 2) + '\n', 'utf8');
    if (tokenAuditOutput) {
      const tokenAudit = summarizeNarrowTokenErrorAudit(datasets);
      writeFileSync(resolve(ROOT, tokenAuditOutput), JSON.stringify(tokenAudit, null, 2) + '\n', 'utf8');
      if (tokenAuditMarkdown) writeFileSync(resolve(ROOT, tokenAuditMarkdown), narrowTokenErrorAuditMarkdown(tokenAudit) + '\n', 'utf8');
    }
    for (const [name, data] of Object.entries(datasets)) {
      process.stdout.write(JSON.stringify({
        dataset: name,
        standard_ipa: data.standard_ipa,
        extended_broad: data.extended_ipa.broad,
        extended_phonemic: data.extended_ipa.phonemic,
        extended_narrow: data.extended_ipa.narrow,
        narrow_soft_coverage: data.extended_ipa.narrow_soft_coverage,
        extended_narrow_dot_normalized: data.extended_ipa.narrow_dot_normalized,
        narrow_variant_diagnostics: data.narrow_variant_diagnostics,
        narrow_reference_serialization_audit: data.narrow_reference_serialization_audit,
        narrow_error_patterns: data.narrow_error_patterns,
        standard_vs_extended_broad: data.standard_vs_extended_broad
      }, null, 2) + '\n');
    }
  } catch (error) {
    process.stderr.write('Extended IPA A/B benchmark failed: ' +
      (error instanceof Error ? error.stack : String(error)) + '\n');
    process.exitCode = 2;
  }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
