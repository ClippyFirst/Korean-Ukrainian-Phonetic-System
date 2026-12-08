#!/usr/bin/env node
/**
 * Build five cumulative, symmetric IPA Exact diagnostic matrices for all six
 * benchmark tracks and all eleven engines. Gold alternatives are preserved as
 * comma-separated source forms. This is diagnostic-only; never use it for the
 * production reference-aware scorer.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const QUALITY_MARKS = new Set(['\u031d', '\u0339', '\u031e', '\u0320']);
const TIE_BARS = new Set(['\u0361', '\u035c']);

export const STAGES = Object.freeze([
  { stage: 1, name: 'phonetic_distinctions_preserved', operation: 'NFD canonicalization and g→ɡ only' },
  { stage: 2, name: 'remove_periods', operation: 'also remove U+002E periods from prediction and every gold alternative' },
  { stage: 3, name: 'remove_four_quality_diacritics', operation: 'also remove U+031D, U+0339, U+031E and U+0320 from prediction and every gold alternative' },
  { stage: 4, name: 'remove_affricate_tie_bars', operation: 'also remove U+0361 and U+035C from prediction and every gold alternative' },
  { stage: 5, name: 'remove_whitespace', operation: 'also remove Unicode whitespace from prediction and every gold alternative' }
]);

export function normalizeStage(value, stage) {
  if (!Number.isInteger(stage) || stage < 1 || stage > 5) {
    throw new RangeError('normalization stage must be an integer from 1 to 5');
  }
  let result = String(value ?? '').normalize('NFD').replaceAll('g', 'ɡ');
  if (stage >= 2) result = result.replaceAll('.', '');
  if (stage >= 3) result = [...result].filter(char => !QUALITY_MARKS.has(char)).join('');
  if (stage >= 4) result = [...result].filter(char => !TIE_BARS.has(char)).join('');
  if (stage >= 5) result = [...result].filter(char => !/\s/u.test(char)).join('');
  return result;
}

function alternatives(raw) {
  return String(raw ?? '').split(',').map(value => value.trim()).filter(Boolean);
}

function scoreRows(rows, eligible, stage) {
  let scored = 0;
  let exact = 0;
  for (const row of rows) {
    if (row.status !== 'scored') continue;
    if (typeof row.ipa !== 'string' || !row.ipa || typeof row.gold !== 'string' || !row.gold) {
      throw new Error(`scored occurrence ${row.occurrence_id} lacks raw IPA prediction or gold`);
    }
    const gold = alternatives(row.gold);
    if (!gold.length) throw new Error(`scored occurrence ${row.occurrence_id} has no gold alternative`);
    scored += 1;
    const predicted = normalizeStage(row.ipa, stage);
    if (gold.some(form => normalizeStage(form, stage) === predicted)) {
      exact += 1;
    }
  }
  if (rows.length !== eligible) throw new Error(`occurrence ledger length ${rows.length} differs from eligible denominator ${eligible}`);
  return {
    exact_matches: exact,
    scored_tokens: scored,
    eligible_tokens: eligible,
    abstentions_or_unresolved: eligible - scored,
    exact_rate_scored: scored ? exact / scored : null,
    coverage_adjusted_exact_rate: eligible ? exact / eligible : null
  };
}

function validateBaseReport(name, report) {
  const order = report?.engine_order;
  const ledger = report?.per_engine_occurrences;
  const eligible = report?.eligible_token_occurrences;
  if (!Array.isArray(order) || !order.length || !ledger || !Number.isInteger(eligible) || eligible < 1) {
    throw new TypeError(`${name}: report lacks engine_order, occurrence ledger or eligible denominator`);
  }
  if (new Set(order).size !== order.length || Object.keys(ledger).length !== order.length
      || order.some(engine => !Array.isArray(ledger[engine]))) {
    throw new Error(`${name}: engine order and occurrence ledger keys disagree`);
  }
  const identity = ledger[order[0]];
  if (identity.length !== eligible) throw new Error(`${name}: reference ledger does not match eligible denominator`);
  for (const engine of order) {
    const rows = ledger[engine];
    if (rows.length !== eligible) throw new Error(`${name}/${engine}: incomplete occurrence ledger`);
    for (let index = 0; index < rows.length; index += 1) {
      const row = rows[index], reference = identity[index];
      if (String(row.occurrence_id) !== String(index)) throw new Error(`${name}/${engine}: occurrence order mismatch at ${index}`);
      for (const field of ['row_id', 'token', 'gold']) {
        if (String(row[field]) !== String(reference[field])) {
          throw new Error(`${name}/${engine}: occurrence ${index} ${field} identity mismatch`);
        }
      }
      if (row.status === 'scored' && (typeof row.ipa !== 'string' || !row.ipa)) {
        throw new Error(`${name}/${engine}: scored occurrence ${index} has no raw IPA`);
      }
    }
  }
  return { order, eligible, ledger, identity };
}

function narrowRowsForTrack(name, narrowDataset, identityRows) {
  const metric = narrowDataset?.extended_ipa?.narrow;
  const rows = narrowDataset?.records?.extended_narrow;
  if (!metric || !Array.isArray(rows) || !Number.isInteger(metric.eligible_tokens)
      || !Number.isInteger(metric.scored_tokens)) {
    throw new TypeError(`${name}: Narrow v36 report lacks its primary occurrence ledger or denominators`);
  }
  if (metric.eligible_tokens !== identityRows.length || rows.length !== identityRows.length) {
    throw new Error(`${name}: Narrow v36 occurrence denominator differs from the shared corpus cohort`);
  }
  const normalized = rows.map((row, index) => {
    const reference = identityRows[index];
    if (String(row.occurrence_id) !== String(index)) throw new Error(`${name}: Narrow v36 occurrence order mismatch at ${index}`);
    if (row.id != null && String(row.id) !== String(reference.row_id)) {
      throw new Error(`${name}: Narrow v36 occurrence ${index} row id identity mismatch`);
    }
    for (const field of ['token', 'gold']) {
      if (String(row[field]) !== String(reference[field])) {
        throw new Error(`${name}: Narrow v36 occurrence ${index} ${field} identity mismatch`);
      }
    }
    const scored = row.pronunciation_status === 'resolved' && row.score_variant_source === 'primary'
      && typeof row.predicted === 'string' && row.predicted.length > 0;
    return {
      occurrence_id: String(index),
      status: scored ? 'scored' : 'unresolved',
      ipa: scored ? row.predicted : null,
      gold: row.gold
    };
  });
  const counted = normalized.filter(row => row.status === 'scored').length;
  if (counted !== metric.scored_tokens) {
    throw new Error(`${name}: Narrow v36 resolved-primary rows (${counted}) differ from reported scored_tokens (${metric.scored_tokens})`);
  }
  return normalized;
}

export function buildFiveStageMatrices(tracks) {
  if (!Array.isArray(tracks) || tracks.length !== 6) {
    throw new TypeError('exactly six benchmark tracks are required');
  }
  const names = tracks.map(track => track.name);
  if (new Set(names).size !== 6) throw new Error('benchmark track names must be unique');
  const validated = tracks.map(track => {
    const base = validateBaseReport(track.name, track.report);
    const narrowRows = narrowRowsForTrack(track.name, track.narrowDataset, base.identity);
    return { ...track, ...base, narrowRows };
  });
  const baseOrder = validated[0].order;
  for (const track of validated.slice(1)) {
    if (JSON.stringify(track.order) !== JSON.stringify(baseOrder)) {
      throw new Error(`${track.name}: engine order differs from the first benchmark track`);
    }
  }
  const engineOrder = [...baseOrder, 'clippyfirst_narrow_v36'];
  const matrices = STAGES.map(stage => {
    const cells = Object.fromEntries(engineOrder.map(engine => [engine, {}]));
    for (const track of validated) {
      for (const engine of baseOrder) {
        cells[engine][track.name] = scoreRows(track.ledger[engine], track.eligible, stage.stage);
      }
      cells.clippyfirst_narrow_v36[track.name] = scoreRows(track.narrowRows, track.eligible, stage.stage);
    }
    return { ...stage, engine_order: engineOrder, track_order: names, cells };
  });
  for (let stageIndex = 1; stageIndex < matrices.length; stageIndex += 1) {
    const previous = matrices[stageIndex - 1], current = matrices[stageIndex];
    for (const engine of engineOrder) for (const trackName of names) {
      const before = previous.cells[engine][trackName];
      const after = current.cells[engine][trackName];
      if (after.exact_matches < before.exact_matches) {
        throw new Error(`${engine}/${trackName}: cumulative stage ${stageIndex + 1} lost Exact rows`);
      }
      after.new_exact_vs_previous_stage = after.exact_matches - before.exact_matches;
    }
  }
  for (const engine of engineOrder) for (const trackName of names) {
    matrices[0].cells[engine][trackName].new_exact_vs_previous_stage = matrices[0].cells[engine][trackName].exact_matches;
  }
  return {
    schema_version: 1,
    diagnostic_id: 'all-engine-six-track-symmetric-ipa-normalization-ladder-v1',
    diagnostic_only: true,
    scoring_contract: 'symmetric-source-alternative-exact-v1',
    warning: 'Stages 2–5 erase serialization or phonetic distinctions symmetrically on predictions and every source-listed gold alternative. This is diagnostic only and never replaces production reference-aware scoring.',
    engine_count: engineOrder.length,
    track_count: names.length,
    cell_count_per_matrix: engineOrder.length * names.length,
    total_stage_cells: matrices.length * engineOrder.length * names.length,
    engine_order: engineOrder,
    track_order: names,
    matrices
  };
}

function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const flag = argv[index];
    if (!flag.startsWith('--') || !argv[index + 1] || argv[index + 1].startsWith('--')) {
      throw new TypeError(`expected ${flag} followed by a value`);
    }
    args[flag.slice(2)] = argv[++index];
  }
  return args;
}

export function renderMarkdown(report) {
  const lines = [
    '# Five-stage symmetric IPA normalization matrices', '',
    `Status: diagnostic-only; ${report.engine_count} engines × ${report.track_count} tracks × 5 stages = ${report.total_stage_cells} cell-stage results.`, '',
    report.warning, ''
  ];
  for (const matrix of report.matrices) {
    lines.push(`## Stage ${matrix.stage}: ${matrix.name}`, '', matrix.operation, '',
      '| Engine | ' + report.track_order.join(' | ') + ' |',
      '|---|' + report.track_order.map(() => '---:').join('|') + '|');
    for (const engine of report.engine_order) {
      const values = report.track_order.map(track => {
        const cell = matrix.cells[engine][track];
        const rate = cell.coverage_adjusted_exact_rate === null ? 'n/a' : `${(cell.coverage_adjusted_exact_rate * 100).toFixed(2)}%`;
        return `${cell.exact_matches}/${cell.eligible_tokens} (${rate})`;
      });
      lines.push('| ' + engine + ' | ' + values.join(' | ') + ' |');
    }
    lines.push('');
  }
  lines.push('Rates use the eligible denominator; abstentions/unresolved outputs count as non-Exact. Each prediction is compared against every comma-separated source-listed gold alternative after the same cumulative stage normalization.', '');
  return lines.join('\n');
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const required = ['ugtphon-report','sigmorphon-report','seoul-report','kspan-modern-report','kspan-conservative-report','ipa-dict-report','narrow-report','output-json','output-markdown'];
  for (const key of required) if (!args[key]) throw new TypeError(`missing --${key}`);
  const tracks = [
    ['UGTPHON', args['ugtphon-report'], 'UGTPHON'],
    ['SIGMORPHON', args['sigmorphon-report'], 'SIGMORPHON'],
    ['Seoul Corpus SLR113', args['seoul-report'], 'Seoul Corpus SLR113'],
    ['K-SPAN Modern', args['kspan-modern-report'], 'K-SPAN Modern'],
    ['K-SPAN Conservative', args['kspan-conservative-report'], 'K-SPAN Conservative'],
    ['IPA-Dict Korean', args['ipa-dict-report'], 'IPA-Dict Korean']
  ].map(([name, path, narrowKey]) => ({
    name, report: JSON.parse(readFileSync(path, 'utf8')),
    narrowDataset: null, narrowKey
  }));
  const narrowReport = JSON.parse(readFileSync(args['narrow-report'], 'utf8'));
  for (const track of tracks) track.narrowDataset = narrowReport.datasets?.[track.narrowKey];
  const result = buildFiveStageMatrices(tracks);
  writeFileSync(args['output-json'], JSON.stringify(result, null, 2) + '\n');
  writeFileSync(args['output-markdown'], renderMarkdown(result) + '\n');
  process.stdout.write(JSON.stringify({
    diagnostic_id: result.diagnostic_id,
    engine_count: result.engine_count,
    track_count: result.track_count,
    cell_count_per_matrix: result.cell_count_per_matrix,
    total_stage_cells: result.total_stage_cells,
    stages: result.matrices.map(matrix => ({ stage: matrix.stage, name: matrix.name }))
  }, null, 2) + '\n');
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) main();
