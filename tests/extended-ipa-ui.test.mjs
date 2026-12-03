import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles/main.css', import.meta.url), 'utf8');

test('research mode exposes explicit confidence levels without enabling them by default', () => {
  assert.match(html, /id="mode-practical"[^>]*checked/);
  assert.match(html, /id="mode-research"/);
  assert.match(html, /id="research-options"[^>]*hidden/);
  assert.match(html, /id="morphology-level"[^>]*type="range"[^>]*min="0"[^>]*max="2"/);
  assert.match(html, /id="morphology-level-guidance"/);
  assert.match(main, /querySelector\('#research-options'\)/);
  assert.match(main, /morphologyLevel/);
});

test('result cards and trace rows adapt to narrow screens', () => {
  assert.match(css, /\.result-grid\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /@media\s*\(max-width:\s*720px\)[\s\S]*?\.result-grid\s*\{\s*grid-template-columns:\s*minmax\(0,\s*1fr\)/);
  assert.match(css, /\.trace-row\s*>\s*\[data-label\]::before\s*\{[^}]*content:\s*attr\(data-label\)/);
});

test('alternative readings are disclosed separately from the primary Ukrainian result', () => {
  assert.match(html, /id="variant-panel"[^>]*hidden/);
  assert.match(html, /id="variant-list"/);
  assert.match(html, /id="ua-unconfirmed-button"/);
  assert.match(html, /id="ua-candidate-button"[^>]*disabled/);
  assert.match(main, /variantPanel\.hidden=variants\.length===0/);
  assert.match(main, /variantList\.append\(row\)/);
  assert.match(css, /\.ua-output-option:disabled/);
});
