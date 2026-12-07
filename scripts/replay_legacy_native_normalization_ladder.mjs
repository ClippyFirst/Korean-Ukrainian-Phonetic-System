#!/usr/bin/env node
/**
 * Reproduce the historical Native UGTPHON Exact normalization ladder.
 *
 * DIAGNOSTIC ONLY: stages 3–5 deliberately normalize GOLD symmetrically to
 * explain the legacy score inflation. Never use this ladder for production
 * benchmark ranking or as a replacement for reference_aware_ipa_scoring.mjs.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const SELECTED_QUALITY_MARKS = new Set(['\\u031d', '\\u0339', '\\u031e', '\\u0320']);
const AFFRICATE_TIE_BARS = new Set(['\\u0361', '\\u035c']);

function canonicalIpa(value) {
  return String(value).normalize('NFD').replaceAll('g', 'ɡ');
}

function normalizeStage(value, stage) {
  let result = canonicalIpa(value);
  if (stage >= 2) result = result.replaceAll('.', '');
  if (stage >= 3) result = [...result].filter(char => !SELECTED_QUALITY_MARKS.has(char)).join('');
  if (stage >= 4) result = [...result].filter(char => !AFFRICATE_TIE_BARS.has(char)).join('');
  if (stage >= 5) result = [...result].filter(char => !/\\s/u.test(char)).join('');
  return result;
}

const STAGES = Object.freeze([
  { stage: 1, name: 'phonetic_distinctions_preserved', operation: 'NFD canonicalization and g→ɡ only' },
  { stage: 2, name: 'remove_periods', operation: 'also remove U+002E periods from prediction and gold' },
  { stage: 3, name: 'remove_four_quality_diacritics', operation: 'also remove U+031D, U+0339, U+031E, U+0320 from prediction and gold' },
  { stage: 4, name: 'remove_affricate_tie_bars', operation: 'also remove U+0361 and U+035C from prediction and gold' },
  { stage: 5, name: 'remove_whitespace', operation: 'also remove Unicode whitespace from prediction and gold' }
]);

export function replayLegacyNativeNormalizationLadder(report) {
  const rows = report?.per_engine_occurrences?.clippyfirst_native;
  if (!Array.isArray(rows) || !Number.isInteger(report?.eligible_token_occurrences)) {
    throw new TypeError('input must contain eligible_token_occurrences and per_engine_occurrences.clippyfirst_native');
  }
  if (rows.length !== report.eligible_token_occurrences) {
    throw new Error(`Native occurrence count ${rows.length} does not match eligible denominator ${report.eligible_token_occurrences}`);
  }
  const ids = new Set();
  for (const row of rows) {
    const id = String(row?.occurrence_id ?? '');
    if (!id || ids.has(id)) throw new Error('Native occurrence IDs must be non-empty and unique');
    ids.add(id);
    if (row.status === 'scored' && (typeof row.ipa !== 'string' || typeof row.gold !== 'string')) {
      throw new Error(`scored Native occurrence ${id} is missing raw ipa or gold`);
    }
  }
  const scoredRows = rows.filter(row => row.status === 'scored');
  const results = STAGES.map(stage => {
    const exactIds = [];
    for (const row of scoredRows) {
      if (normalizeStage(row.ipa, stage.stage) === normalizeStage(row.gold, stage.stage)) {
        exactIds.push(String(row.occurrence_id));
      }
    }
    return {
      ...stage,
      exact_matches: exactIds.length,
      scored_denominator: scoredRows.length,
      eligible_denominator: rows.length,
      exact_rate_scored: scoredRows.length ? exactIds.length / scoredRows.length : 0,
      exact_rate_coverage_adjusted: rows.length ? exactIds.length / rows.length : 0,
      exact_occurrence_ids: exactIds
    };
  });
  for (let index = 1; index < results.length; index += 1) {
    const previous = new Set(results[index - 1].exact_occurrence_ids);
    const current = new Set(results[index].exact_occurrence_ids);
    const gained = [...current].filter(id => !previous.has(id));
    const lost = [...previous].filter(id => !current.has(id));
    results[index].new_exact_vs_previous_stage = gained.length;
    results[index].new_exact_occurrence_ids = gained;
    results[index].lost_exact_vs_previous_stage = lost.length;
    if (lost.length) throw new Error(`normalization stage ${index + 1} unexpectedly lost Exact rows`);
  }
  results[0].new_exact_vs_previous_stage = results[0].exact_matches;
  results[0].new_exact_occurrence_ids = results[0].exact_occurrence_ids;
  results[0].lost_exact_vs_previous_stage = 0;
  return {
    diagnostic_id: 'legacy-native-ugtphon-symmetric-normalization-ladder-v1',
    diagnostic_only: true,
    warning: 'Stages 3–5 erase gold-side phonetic distinctions and are not valid production scoring rules.',
    benchmark: report.benchmark ?? null,
    benchmark_version: report.benchmark_version ?? null,
    eligible_token_occurrences: rows.length,
    scored_tokens: scoredRows.length,
    abstained_or_unresolved: rows.length - scoredRows.length,
    source_profile: report.native_ipa_profile ?? null,
    stages: results
  };
}

function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === '--input') args.input = argv[++index];
    else if (argv[index] === '--output') args.output = argv[++index];
    else throw new TypeError(`unknown argument: ${argv[index]}`);
  }
  if (!args.input) throw new TypeError('usage: node scripts/replay_legacy_native_normalization_ladder.mjs --input multi-engine-ipa-report.json [--output ladder.json]');
  return args;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = parseArgs(process.argv.slice(2));
  const report = JSON.parse(readFileSync(args.input, 'utf8'));
  const result = replayLegacyNativeNormalizationLadder(report);
  const json = `${JSON.stringify(result, null, 2)}\\n`;
  if (args.output) writeFileSync(args.output, json);
  else process.stdout.write(json);
}
