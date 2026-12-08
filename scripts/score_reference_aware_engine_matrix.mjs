#!/usr/bin/env node
/** Symmetric, corpus-profile-aware IPA scoring for every engine occurrence ledger. */
import { readFileSync, writeFileSync } from 'node:fs';
import { aggregateReferenceAware, scoreReferenceAwarePair, tokenizeReferenceAwareIpa } from './reference_aware_ipa_scoring.mjs';
import { createBrowserKozakKimEngine } from './benchmark_kozak_kim_browser.mjs';
import { buildExtendedIpaResult } from '../src/app/extended_ipa.js';
import { phonemicIpaFromHangul } from '../src/app/phonemic_ipa.js';

export const PROFILES = Object.freeze({
  'UGTPHON': 'ugtphon-single-reference-v1',
  'SIGMORPHON': 'sigmorphon-wikipron-optional-length-v2',
  'Seoul Corpus SLR113': 'seoul-phonemic-v1',
  'K-SPAN Modern': 'kspan-modern-worldbet-v1',
  'K-SPAN Conservative': 'kspan-conservative-worldbet-v1',
  'IPA-Dict Korean': 'ipa-dict-source-pronunciation-alternatives-v2'
});

export function editDistance(left, right) {
  const a = [...String(left)], b = [...String(right)];
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      current[j] = Math.min(current[j - 1] + 1, previous[j] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    previous = current;
  }
  return previous[b.length];
}

export function scoreReferenceAwareEngineMatrix(report, track, narrowRecords = null) {
  const profileId = PROFILES[track];
  if (!profileId) throw new TypeError('unsupported reference-aware benchmark track: ' + track);
  const ledger = report?.per_engine_occurrences;
  const order = report?.engine_order;
  const eligible = report?.eligible_token_occurrences;
  if (!ledger || !Array.isArray(order) || !Number.isInteger(eligible) || eligible < 1) {
    throw new TypeError('benchmark report lacks a complete occurrence ledger');
  }
  if (Object.keys(ledger).length !== order.length) throw new Error('engine ledger/order mismatch');
  const identityRows = ledger[order[0]];
  if (!Array.isArray(identityRows) || identityRows.length !== eligible) {
    throw new Error('reference engine has an incomplete occurrence ledger');
  }
  const engines = {};
  const matrixOrder = [...order];
  for (const engine of order) {
    const rows = ledger[engine];
    if (!Array.isArray(rows) || rows.length !== eligible) throw new Error(engine + ': incomplete occurrence ledger');
    for (let index = 0; index < rows.length; index += 1) {
      const row = rows[index];
      if (String(row.occurrence_id) !== String(index)) {
        throw new Error(engine + ': occurrence ledger order/identity mismatch');
      }
      if (!String(row.row_id ?? '') || !String(row.token ?? '') || typeof row.gold !== 'string' || !row.gold) {
        throw new Error(engine + ': occurrence ledger is missing row_id, token or gold identity');
      }
      if (engine !== order[0]) {
        for (const field of ['row_id', 'token', 'gold']) {
          if (String(row[field]) !== String(identityRows[index][field])) {
            throw new Error(engine + ': occurrence ' + index + ' ' + field + ' identity mismatch');
          }
        }
      }
    }
    const records = rows.map(row => ({
      engine,
      predicted: row.status === 'scored' && typeof row.ipa === 'string' ? row.ipa : null,
      gold: typeof row.gold === 'string' ? row.gold : null,
      token: row.token,
      exact: row.status === 'scored' ? row.exact === true : false
    }));
    const scored = aggregateReferenceAware(records, profileId, editDistance);
    engines[engine] = {
      ...scored,
      eligible_tokens: eligible,
      coverage: scored.scored_tokens / eligible,
      scoring_contract: 'symmetric-accepted-alternative-primary-v1'
    };
  }
  if (narrowRecords) {
    if (!Array.isArray(narrowRecords) || narrowRecords.length !== eligible) {
      throw new Error('Narrow v36 occurrence count differs from baseline denominator');
    }
    for (let index = 0; index < narrowRecords.length; index += 1) {
      const record = narrowRecords[index];
      const reference = identityRows[index];
      if (String(record.occurrence_id) !== String(index)) {
        throw new Error('Narrow v36 occurrence order/identity mismatch at ' + index);
      }
      for (const field of ['row_id', 'token', 'gold']) {
        if (String(record[field]) !== String(reference[field])) {
          throw new Error('Narrow v36 occurrence ' + index + ' ' + field + ' identity mismatch');
        }
      }
    }
    const ownNarrowRecords = narrowRecords.map(record => ({ ...record, engine: 'clippyfirst_narrow_v36' }));
    const narrow = aggregateReferenceAware(ownNarrowRecords, profileId, editDistance);
    // Separate optimistic best-of-output-set diagnostic. output_set contains
    // unselected hypotheses, so this is not primary accuracy and is not ranked.
    const oracleRows = narrowRecords.map(record => {
      const forms = Array.isArray(record.output_set) ? record.output_set : [];
      if (!forms.length) return { engine: 'clippyfirst_narrow_v36', predicted: null, gold: record.gold, token: record.token, exact: false };
      const scoredForms = forms.map(form => ({
        form,
        score: scoreReferenceAwarePair(form, record.gold, profileId, editDistance, record.token, 'clippyfirst_narrow_v36')
      }));
      scoredForms.sort((a, b) =>
        (a.score.distance / Math.max(1, a.score.reference_length))
        - (b.score.distance / Math.max(1, b.score.reference_length))
      );
      return { engine: 'clippyfirst_narrow_v36', predicted: scoredForms[0]?.form ?? null, gold: record.gold, token: record.token, exact: false };
    });
    const oracle = aggregateReferenceAware(oracleRows, profileId, editDistance);
    engines.clippyfirst_narrow_v36 = {
      ...narrow,
      eligible_tokens: eligible,
      coverage: narrow.scored_tokens / eligible,
      scoring_contract: 'symmetric-accepted-alternative-primary-v1',
      profile_version: 36,
      set_valued_oracle: {
        ...oracle,
        scoring_contract: 'eojeol-local-set-valued-oracle-v1',
        interpretation: 'optimistic best-of-declared-output-set diagnostic; unselected candidates are hypotheses, not primary predictions'
      }
    };
    matrixOrder.push('clippyfirst_narrow_v36');
  }
  return {
    scoring_contract: 'symmetric-accepted-alternative-primary-v1',
    comparison_role: 'primary_accepted_alternative_score',
    strict_exact_cer_role: 'secondary_legacy_audit',
    profile_id: profileId,
    prediction_normalization_contract: 'prediction-only-vowel-quality-diacritics-v1',
    eligible_tokens: eligible,
    engine_order: matrixOrder,
    engines,
    default_equivalence_policy: {
      source_reference_profiles: {
        'ugtphon-single-reference-v1': 'one source IPA annotation per eligible occurrence in the pinned split; no source-listed alternatives or conflicting repeated-word labels were found in the eligible cohort',
        'sigmorphon-wikipron-optional-length-v2': 'the original IPA is preserved and a second accepted form is added only for 52 exact source-audited optional first-syllable length forms (39 ɘ(ː) plus 13 [V(ː)] headwords)',
        'ipa-dict-source-pronunciation-alternatives-v2': 'all comma-separated pronunciations from the pinned IPA-Dict source are retained as accepted references; no multi-pronunciation entries are excluded'
      },
      generic_profile_policy: 'No cross-corpus Seoul/K-SPAN phonological rules are imported. The four selected vowel-quality marks are removed from every engine prediction only; gold is immutable. Other Type 1 allowances remain Narrow-only. Source-listed gold alternatives and Type 2 notation crosswalks remain profile-scoped.',
      prediction_normalization_contract: 'prediction-only-vowel-quality-diacritics-v1',
      prediction_only_normalization: {
        vowel_quality_marks: ['U+031D', 'U+0339', 'U+031E', 'U+0320'],
        applied_to: 'all 11 primary engine predictions',
        gold: 'no normalization; all marks preserved'
      },
      accepted_types: [1, 2],
      research_only_types: [3, 4],
      native_broad_profile_id: 'clippyfirst-korean-broad-v2',
      narrow_profile_id: 'clippyfirst-korean-narrow-contextual-allophones-v36',
      narrow_type1_engine_id: 'clippyfirst_narrow_v36',
      coda_nasal_palatalization: 'segmental-distinction-no-scoring-equivalence',
      research_diagnostics_opt_in: 'includeResearchOnly',
      research_diagnostics_enabled_in_ranking: false
    },
    source_reference_alternatives: {
      occurrences_with_multiple_source_references: identityRows.filter(row => String(row.gold ?? '').split(',').filter(value => value.trim()).length > 1).length,
      accepted_reference_forms: identityRows.reduce((sum, row) => sum + String(row.gold ?? '').split(',').filter(value => value.trim()).length, 0),
      policy: 'The original first source IPA form is preserved. Additional source-listed or independently audited forms are added to the accepted reference set without rewriting the original gold. Every engine primary output is scored against the same set.'
    },
    policy: 'This is the primary engine-comparison score: the same corpus-scoped accepted-reference equivalence profile and source-listed gold alternatives are applied to every engine primary output. The four selected ignorable quality marks (U+031D, U+0339, U+031E, U+0320) are removed from predictions for all eleven engines only, wherever they occur; gold is never normalized. Other Narrow Type 1 phonetic-detail allowances and Type 2 notation crosswalks remain profile-scoped; Type 3 contextual changes and Type 4 mergers/neutralizations remain research-only and are disabled in ranking. Exact is accepted-set membership after the permitted prediction-only normalization; CER is the minimum edit distance to the accepted reference equivalence class. Strict Exact/CER remains a separate legacy audit and does not veto a documented alternative match. Whitespace and affricate tie bars are serialization-only; syllable dots are removed only from ClippyFirst Native and ClippyFirst Narrow v36 predictions; their exact positions are preserved in all nine packaged external-engine predictions and in gold references. Dot boundaries are excluded only from phonological context matching.',
    interpretation: 'Primary accepted-alternative comparison of engine primary outputs against every source-listed/audited gold alternative plus corpus-scoped phonetic equivalences; not independent acoustic adjudication or Ukrainian target accuracy.'
  };
}

export function buildNarrowV36Records(corpusRows) {
  if (!Array.isArray(corpusRows)) throw new TypeError('prepared corpus must be an array');
  const engine = createBrowserKozakKimEngine();
  const records = [];
  for (const row of corpusRows) {
    for (const token of row.tokens ?? []) {
      if (typeof token?.canonical !== 'string' || !/^[가-힣]+$/u.test(token.canonical)
        || typeof token?.phoneme !== 'string' || !token.phoneme.trim()) continue;
      const base = engine.convert(token.canonical, {
        morphologyMode: 'strict', ipaProfile: 'clippyfirst-korean-broad-v1'
      });
      const extended = buildExtendedIpaResult(
        token.canonical, base, phonemicIpaFromHangul(token.canonical)
      );
      const layer = extended.layers?.narrow;
      if (layer?.profile_version !== 36 || !String(layer.profile_id ?? '').endsWith('-v36')) {
        throw new Error('expected Narrow v36 primary output, received ' + String(layer?.profile_id));
      }
      // The Extended IPA segment IR already aligns the narrow syllable trace
      // against the serialized final output and fails closed when the whole
      // segment sequence cannot be reconstructed. Preserve its source spans;
      // do not infer a direct match from a flattened trace that may differ
      // after contextual edits and serialization.
      const sourceSegments = (Array.isArray(layer.segments) ? layer.segments : [])
        .filter(segment => segment?.kind === 'segment' || segment?.kind === 'unknown')
        .map(segment => ({ ipa: segment.ipa, source_span: segment.source_span ?? null }));
      records.push({
        output_set: Array.isArray(layer.output_set) ? [...new Set(layer.output_set.filter(value => typeof value === 'string' && value))] : (layer.ipa ? [layer.ipa] : []),
        occurrence_id: String(records.length),
        row_id: String(row.id),
        token: token.canonical,
        predicted: typeof layer.ipa === 'string' && layer.ipa ? layer.ipa : null,
        // Internal-only syllable provenance; the public diagnostic exports aggregates only.
        segments: sourceSegments,
        source_trace_method: 'layer_segment_ir',
        gold: token.phoneme,
        exact: typeof layer.ipa === 'string' && layer.ipa
          ? String(token.phoneme).split(',').map(value => String(value).normalize('NFC')).includes(String(layer.ipa).normalize('NFC'))
          : false
      });
    }
  }
  return records;
}

export function parseCliArgs(args) {
  if (!Array.isArray(args) || !args.every(value => typeof value === 'string')) {
    throw new TypeError('CLI arguments must be an array of strings');
  }
  const get = name => {
    const index = args.indexOf(name);
    return index >= 0 ? args[index + 1] : undefined;
  };
  const input = get('--report');
  const track = get('--track');
  const corpusPath = get('--corpus');
  const explicitOutput = get('--output');
  return { input, track, corpusPath, output: explicitOutput || input };
}

function main() {
  const { input, track, corpusPath, output } = parseCliArgs(process.argv.slice(2));
  if (!input || !track) throw new Error('usage: node score_reference_aware_engine_matrix.mjs --report FILE --track TRACK --corpus FILE [--output FILE]');
  const report = JSON.parse(readFileSync(input, 'utf8'));
  const narrowRecords = corpusPath ? buildNarrowV36Records(JSON.parse(readFileSync(corpusPath, 'utf8'))) : null;
  report.reference_aware_engine_matrix = scoreReferenceAwareEngineMatrix(report, track, narrowRecords);
  writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
  const result = report.reference_aware_engine_matrix;
  for (const engine of result.engine_order) {
    const metric = result.engines[engine];
    console.log(engine, JSON.stringify({
      scored: metric.scored_tokens, eligible: metric.eligible_tokens,
      exact: metric.exact_matches, exact_rate: metric.coverage_adjusted_exact_match_rate,
      cer: metric.character_error_rate, coverage: metric.coverage
    }));
  }
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) main();
