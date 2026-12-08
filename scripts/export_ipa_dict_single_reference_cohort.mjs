#!/usr/bin/env node
/** Export the IPA-Dict cohort while preserving every source-listed pronunciation. */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { prepareSingleReferenceRows } from './benchmark_extended_ipa_ab.mjs';

export function buildReferenceAlternativesCohort(rows) {
  const prepared = prepareSingleReferenceRows(rows, { allowAlternatives: true });
  if (!prepared.rows.length) throw new Error('IPA-Dict source-alternative cohort is empty');
  return {
    rows: prepared.rows,
    input_reference_filter: {
      input_token_occurrences: prepared.input_token_occurrences,
      ambiguous_reference_tokens_excluded: prepared.ambiguous_reference_tokens_excluded,
      source_listed_multi_pronunciation_tokens_retained: prepared.source_alternative_tokens_retained,
      retained_token_occurrences: prepared.retained_token_occurrences,
      policy: 'retain-all-source-listed-pronunciation-alternatives'
    }
  };
}
export const buildSingleReferenceCohort = buildReferenceAlternativesCohort;

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function main() {
  const args = process.argv.slice(2);
  const value = name => { const index = args.indexOf(name); return index >= 0 ? args[index + 1] : null; };
  const input = value('--input');
  const output = value('--output');
  const metadataPath = value('--metadata');
  if (!input || !output || !metadataPath) {
    process.stderr.write('Usage: node export_ipa_dict_single_reference_cohort.mjs --input ipa-dict-ko.json --output ipa-dict-ko-reference-alternatives.json --metadata ipa-dict-ko-reference-alternatives-filter.json\n');
    process.exitCode = 2;
    return;
  }
  try {
    const inputText = readFileSync(resolve(input), 'utf8');
    const rows = JSON.parse(inputText);
    if (!Array.isArray(rows)) throw new TypeError('IPA-Dict corpus root must be an array');
    const result = buildReferenceAlternativesCohort(rows);
    const outputText = JSON.stringify(result.rows, null, 2) + '\n';
    const metadata = {
      ...result.input_reference_filter,
      input_rows_sha256: sha256(inputText),
      cohort_rows_sha256: sha256(outputText)
    };
    writeFileSync(resolve(output), outputText, 'utf8');
    writeFileSync(resolve(metadataPath), JSON.stringify(metadata, null, 2) + '\n', 'utf8');
    process.stdout.write(JSON.stringify(metadata) + '\n');
  } catch (error) {
    process.stderr.write('IPA-Dict source-alternative cohort export failed: ' +
      (error instanceof Error ? error.stack : String(error)) + '\n');
    process.exitCode = 2;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname)) main();
