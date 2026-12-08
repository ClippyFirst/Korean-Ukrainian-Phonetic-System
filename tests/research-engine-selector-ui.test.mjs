import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('research mode exposes ClippyFirst Native and Narrow v36 as selectable engines', () => {
  assert.match(html, /id="research-engine"/);
  assert.match(html, /value="native"[^>]*>ClippyFirst Native/);
  assert.match(html, /value="narrow-v36"[^>]*>ClippyFirst Narrow v36/);
  assert.match(html, /target_compatible=false/);
  assert.match(main, /function currentResearchEngine\(\)/);
});

test('Narrow v36 selection renders its own IPA and never presents Native Ukrainian output as Narrow output', () => {
  assert.match(main, /selectedResearchEngine==='narrow-v36'/);
  assert.match(main, /extendedView\?\.layers\?\.narrow\?\.ipa/);
  assert.match(main, /extendedIpaToggle\.disabled=narrowResearch/);
  assert.match(main, /currentTargetMessage/);
  assert.match(main, /candidateDisplayText=narrowResearch\?''/);
  assert.match(main, /uaCandidateButton\.disabled=currentCandidateStatus==='narrow-research-only'\|\|!candidateValue\?\.textContent/);
  assert.match(main, /ukrainianCopyButton\.disabled=narrowResearch/);
  assert.match(main, /ukrainianCleanCopyButton\.disabled=narrowResearch/);
  assert.match(main, /target_compatible=false/);
});

test('Native research mode retains the existing Ukrainian candidate path and Strict/Soft controls', () => {
  assert.match(html, /id="morphology-level"[^>]*min="0" max="1"/);
  assert.match(main, /engine\.convert\(value,\{morphologyMode\}\)/);
  assert.match(main, /candidate_ukrainian\?\?r\.candidate_orthography/);
  assert.match(main, /currentResearchEngine\(\)[\s\S]*?'native'/);
});
