import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createEngine } from '../src/app/engine.js';

const canonical = readFileSync(resolve('data/korean/canonical_correspondence.csv'), 'utf8');
const lexical = readFileSync(resolve('data/korean/lexical_pronunciations.csv'), 'utf8');
const engine = createEngine(canonical, lexical);
const input = process.argv[2] || '긁고';
const result = engine.convert(input, { morphologyMode: 'soft' });
const fallback = result.trace.filter(item => item.status === 'soft-orthographic-fallback');
console.log(JSON.stringify({
  ipa: result.ipa,
  status: result.status,
  pronunciation_status: result.pronunciation_status,
  phonetic_result_type: result.phonetic_result_type,
  ukrainian: result.ukrainian,
  candidate_ukrainian: result.candidate_ukrainian,
  candidate_status: result.candidate_status,
  fallback,
}));
