#!/usr/bin/env node
/** Export the IPA-Dict single-reference cohort using the exact Narrow filter. */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { prepareSingleReferenceRows } from './benchmark_extended_ipa_ab.mjs';

export function buildSingleReferenceCohort(rows) {
  const prepared = prepareSingleReferenceRows(rows, { excludeAmbiguous: true });
  if (!prepared.rows.length) throw new Error('IPA-Dict single-reference cohort is empty');
  return {
    rows: prepared.rows,
    input_reference_filter: {
      input_token_occurrences: prepared.input_token_occurrences,
      ambiguous_reference_tokens_excluded: prepared.ambiguous_reference_tokens_excluded,
      retained_token_occurrences: prepared.retained_token_occurrences,
      policy: 'exclude-multi-pronunciation-tokens-without-selecting-a-pronunciation'
    }
  };
}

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
    process.stderr.write('Usage: node export_ipa_dict_single_reference_cohort.mjs --input ipa-dict-ko.json --output ipa-dict-ko-single-reference.json --metadata ipa-dict-ko-single-reference-filter.json\n');
    process.exitCode = 2;
    return;
  }
  try {
    const inputText = readFileSync(resolve(input), 'utf8');
    const rows = JSON.parse(inputText);
    if (!Array.isArray(rows)) throw new TypeError('IPA-Dict corpus root must be an array');
    const result = buildSingleReferenceCohort(rows);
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
    process.stderr.write('IPA-Dict single-reference cohort export failed: ' +
      (error instanceof Error ? error.stack : String(error)) + '\n');
    process.exitCode = 2;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname)) main();
