import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('research mode exposes Kozak Kim Native and Narrow v36 as selectable engines with Ukrainian output', () => {
  assert.match(html, /<fieldset class="research-engine-control"/);
  assert.match(html, /type="radio" name="research-engine" id="research-engine-native" value="native" checked/);
  assert.match(html, /type="radio" name="research-engine" id="research-engine-narrow-v36" value="narrow-v36"/);
  assert.match(html, /class="research-engine-choices"/);
  assert.doesNotMatch(html, /<select id="research-engine"/);
  assert.match(html, /aria-describedby="research-engine-guidance"/);
  assert.match(html, /Narrow v36 з вузьким IPA та українським адаптером Kozak Kim/u);
  assert.match(main, /function currentResearchEngine\(\)/);
  assert.match(html,/id="ipa-output-label">Широкий IPA/u);
  assert.match(main,/ipaOutputLabel\.textContent=narrowResearch\?'Вузький IPA':'Широкий IPA'/u);
  assert.match(main,/if\(uaOutputSwitch\)uaOutputSwitch\.hidden=narrowResearch\|\|!hasCandidate;/u);
});

test('Narrow v36 selection renders its own IPA and Ukrainian output from the same typed profile', () => {
  assert.match(main, /selectedResearchEngine==='narrow-v36'/);
  assert.match(main, /extendedView\?\.layers\?\.narrow\?\.ipa/);
  assert.match(main, /const enabled=Boolean\(!useG2p\)/);
  assert.match(main, /ipaTargetForProfile\(value/);
  assert.match(main, /target_compatible:narrowLayer\?\.target_compatible/);
  assert.ok(main.includes("const candidateText=narrowResearch?(narrowOutput?.text??narrowOutput?.candidateText??''):(r.candidate_ukrainian??r.candidate_orthography??'');"));
  assert.match(main, /currentCandidateStatus=narrowResearch\?\(narrowAccepted\?'narrow-target-adapter':narrowProvisional\?'provisional':'narrow-research-only'\)/);
  assert.match(main, /ukrainianCopyButton\.disabled=narrowResearch&&!hasCandidate/);
  assert.match(main, /ukrainianCleanCopyButton\.disabled=narrowResearch&&!hasCandidate/);
  assert.match(main, /IPA → українська транскрипція/u);
  assert.doesNotMatch(html, /Narrow v36 показує лише вузький IPA/u);
});

test('Native research mode retains the existing Ukrainian candidate path and Strict/Soft controls', () => {
  assert.match(html, /type="radio" name="morphology-level" id="morphology-strict" value="0" checked/);
  assert.match(html, /type="radio" name="morphology-level" id="morphology-soft" value="1"/);
  assert.match(html, /Рівень обережності/u);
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


test('Narrow v36 retains shared analysis and profile-specific coverage diagnostics', () => {
  assert.ok(main.includes('analysis.textContent=r.analysis'));
  assert.ok(main.includes('const narrowCoverage=narrowLayer?.candidate_output'));
  assert.ok(main.includes('Narrow candidate availability'));
  assert.ok(!main.includes('phonologyCoverageLabel.hidden=!coverageLabel||narrowResearch'));
});
