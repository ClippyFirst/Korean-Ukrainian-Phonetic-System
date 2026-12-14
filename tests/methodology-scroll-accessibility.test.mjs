import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = path => readFileSync(join(root, path), 'utf8');

test('wide methodology tables are keyboard-scrollable and labelled', () => {
  const html = read('system.html');
  const wrappers = [...html.matchAll(/<div class="decision-table(?! mode-comparison-table)[^"]*"[^>]*>/gu)];
  assert.ok(wrappers.length > 0, 'wide decision-table wrappers are present');
  for (const [wrapper] of wrappers) {
    assert.match(wrapper, /tabindex="0"/u, 'wide table wrapper must be keyboard-focusable');
    assert.match(wrapper, /role="group"/u, 'wide table wrapper must expose a labelled group');
    assert.match(wrapper, /aria-label="[^"]+"/u, 'wide table wrapper must have an accessible label');
  }
});

test('narrow screens show a visible horizontal-scroll cue for wide methodology tables', () => {
  const css = read('src/styles/editorial.css');
  assert.match(css, /\.decision-table:not\(\.mode-comparison-table\)::before/u);
  assert.match(css, /Прокручуйте таблицю горизонтально/u);
  assert.match(css, /\.decision-table:focus-visible/u);
  const review = read('scripts/capture-methodology-sizing-review.mjs');
  assert.match(review, /keyboardScrollable/u);
  assert.match(review, /scrollHintVisible/u);
});
