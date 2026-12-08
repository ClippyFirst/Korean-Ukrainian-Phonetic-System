import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('research mode exposes ClippyFirst Native and Narrow v36 as selectable engines', () => {
  assert.match(html, /<fieldset class="research-engine-control"/);
  assert.match(html, /type="radio" name="research-engine" id="research-engine-native" value="native" checked/);
  assert.match(html, /type="radio" name="research-engine" id="research-engine-narrow-v36" value="narrow-v36"/);
  assert.match(html, /class="research-engine-choices"/);
  assert.doesNotMatch(html, /<select id="research-engine"/);
  assert.match(html, /aria-describedby="research-engine-guidance"/);
  assert.match(html, /target_compatible=false/);
  assert.match(main, /function currentResearchEngine\(\)/);
});

test('Narrow v36 selection renders its own IPA and never presents Native Ukrainian output as Narrow output', () => {
  assert.match(main, /selectedResearchEngine==='narrow-v36'/);
  assert.match(main, /extendedView\?\.layers\?\.narrow\?\.ipa/);
  assert.match(main, /extendedIpaToggle\.disabled=narrowResearch/);
  assert.match(main, /currentTargetMessage/);
  assert.match(main, /candidateDisplayText=narrowResearch\?''/);
  assert.match(main, /hasCandidate=!narrowResearch&&Boolean\(candidateText\|\|r\.target_status==='provisional'\)/);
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

test('engine choice uses two responsive, keyboard-operable profile cards rather than a dropdown', () => {
  const css = readFileSync(new URL('../src/styles/editorial.css', import.meta.url), 'utf8');
  assert.match(css, /\.research-engine-choices\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(css, /\.research-engine-option:has\(input:checked\)/);
  assert.match(css, /\.research-engine-option:focus-within/);
  assert.match(css, /@media\(max-width:560px\)[\s\S]*?\.research-engine-choices\{grid-template-columns:minmax\(0,1fr\)\}/);
  assert.match(main, /input\[name="research-engine"\]:checked/);
  assert.match(main, /researchEngineInputs\.forEach\(control=>control\.addEventListener\('change',render\)\)/);
});
