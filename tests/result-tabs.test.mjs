import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles/main.css', import.meta.url), 'utf8');

test('only Ukrainian status/candidate are selectable; IPA, romanization and analysis stay visible', () => {
  assert.match(html, /id="ua-unconfirmed-button"[^>]*>Основний результат</);
  assert.match(html, /id="ua-candidate-button"[^>]*>Дослідницький результат</);
  assert.doesNotMatch(html, /role="tablist"|data-result-tab=/);
  for (const panel of ['ipa','romanization','analysis']) {
    assert.match(html, new RegExp('id="panel-' + panel + '"[^>]*data-result-panel="' + panel + '"(?![^>]*hidden)'));
  }
  assert.match(html, /id="panel-ukrainian"[^>]*data-result-panel="ukrainian"/);
});

test('Ukrainian option buttons expose pressed state and candidate is unavailable when no candidate exists', () => {
  assert.match(html, /id="ua-unconfirmed-button"[^>]*aria-pressed="true"/);
  assert.match(html, /id="ua-candidate-button"[^>]*aria-pressed="false" disabled/);
  assert.match(script, /function selectUaView\(view\)/);
  assert.match(script, /uaUnconfirmedButton\.addEventListener\('click'/);
  assert.match(script, /uaCandidateButton\.addEventListener\('click'/);
  assert.match(script, /uaCandidateButton\.disabled=!hasCandidate/);
  assert.match(script, /candidateNote\.hidden=currentCandidateStatus==='narrow-target-adapter'\|\|!candidateSelected\|\|!candidateValue\?\.textContent/);
});

test('Ukrainian selector is keyboard-focusable and responsive without hiding other result cards', () => {
  assert.match(css, /\.ua-output-option:focus-visible/);
  assert.match(css, /\.result-grid > \.result-card\[hidden\] \{ display:none !important; \}/);
});


test('candidate is rendered in the visible Ukrainian result field and state is synchronized', () => {
  const uaCardStart = html.indexOf('id="panel-ukrainian"');
  const uaCardEnd = html.indexOf('</article>', uaCardStart);
  const candidateStart = html.indexOf('id="candidate-note"');
  assert.ok(candidateStart > uaCardStart && candidateStart < uaCardEnd, 'candidate note should live inside the Ukrainian card');
  assert.doesNotMatch(html, /id="candidate-panel"|id="candidate-heading"|Кандидат — не підтверджений результат|Дослідницький режим<\/p>/);
  assert.match(script, /function selectUaView\(view\)/);
  assert.match(script, /output\.hidden=false/);
  assert.doesNotMatch(script, /if\(output\)output\.hidden=candidateSelected/);
  assert.match(script, /output\.textContent=candidateSelected\?\(candidateValue\?\.textContent/);
  assert.match(script, /candidateNote\.hidden=currentCandidateStatus==='narrow-target-adapter'\|\|!candidateSelected\|\|!candidateValue\?\.textContent/);
  assert.match(script, /ukrainianOutputLabel\)ukrainianOutputLabel\.textContent=candidateSelected\?\(currentCandidateStatus==='narrow-target-adapter'\?'Українська транскрипція':'Дослідницький результат'\)/);
  assert.match(script, /selectUaView\(selectedUaView\)/);
  assert.match(script, /ukrainianCopyButton\.hidden=currentTargetUnconfirmed&&!candidateSelected/);
});


test('alternative readings use the same accessible disclosure pattern as syllable analysis', () => {
  assert.match(html, /<details id="variant-panel" class="trace-panel trace-disclosure variant-panel" hidden>/);
  assert.match(html, /<summary class="trace-summary">[\s\S]*?<strong>Альтернативні читання<\/strong>[\s\S]*?<small>Показати інші варіанти вимови/u);
  assert.match(html, /<div id="variant-list" class="trace-list"><\/div>/);
  assert.match(html, /<details class="trace-panel trace-disclosure">[\s\S]*?<strong>Поскладовий розбір<\/strong>/);
  assert.match(css, /\.trace-disclosure\[open\] \.trace-summary/);
  assert.match(script, /variantPanel\.hidden=variants\.length===0/);
});
