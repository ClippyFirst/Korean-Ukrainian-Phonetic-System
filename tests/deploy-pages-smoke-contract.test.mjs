import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const workflow = readFileSync(new URL('../.github/workflows/deploy-pages.yml', import.meta.url), 'utf8');
const index = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const system = readFileSync(new URL('../system.html', import.meta.url), 'utf8');
const playground = readFileSync(new URL('../playground.html', import.meta.url), 'utf8');
const browserSmoke = readFileSync(new URL('../scripts/smoke-live-pages-browser.mjs', import.meta.url), 'utf8');

function firstIndexSmokeAssertion(source) {
  const match = source.match(/grep -Fq '([^']+)' "\$index_file"/u);
  assert.ok(match, 'Pages workflow must retain an index HTML smoke assertion');
  return match[1];
}

test('Pages smoke assertion stays synchronized with the practical-mode UI contract', () => {
  const expected = firstIndexSmokeAssertion(workflow);
  assert.ok(index.includes(expected), 'workflow smoke phrase must occur in source index.html');
  assert.match(workflow, /grep -Fq 'Введіть корейський текст або виберіть приклад — результат оновлюється під час введення\.' "\$index_file"/u,
    'deployed Pages smoke must verify live-input guidance');
  assert.match(index, /Введіть корейський текст або виберіть приклад — результат оновлюється під час введення\./u);
  assert.ok(!index.includes('Практичний режим точно відтворює вихід JavaScript-порт(?:у)? g2pK без словникових виправлень'), 'obsolete smoke phrase must not be reintroduced');
});

test('Pages smoke contracts cover the mode selector and system-page title', () => {
  assert.match(workflow, /grep -Fq 'id="mode-practical"' "\$index_file"/u);
  assert.ok(index.includes('id="mode-practical"'), 'practical mode selector must exist in index.html');
  assert.ok(workflow.includes("grep -Fq '<title>Методологія / 한국어 → УКРАЇНСЬКА</title>'"), 'Pages smoke must verify the current methodology title');
  assert.ok(system.includes('<title>Методологія / 한국어 → УКРАЇНСЬКА</title>'), 'system-page title must match smoke assertion');
});

test('live browser smoke selects the ordinary-mode disclosure without ambiguous matches', () => {
  assert.match(browserSmoke, /\.mode-disclosure'\)\.filter\(\{ hasText: 'Як працює звичайний режим' \}\)/u);
  assert.match(browserSmoke, /ordinary-mode disclosure must be selected unambiguously/u);
  assert.doesNotMatch(browserSmoke, /page\.locator\('\.mode-disclosure'\);/u);
});

test('live browser smoke uses the Strict/Soft radio controls, not the retired slider', () => {
  assert.match(browserSmoke, /#morphology-strict/u);
  assert.match(browserSmoke, /#morphology-soft/u);
  assert.match(browserSmoke, /setResearchLevel = async \(value\)/u);
  assert.doesNotMatch(browserSmoke, /page\.locator\('#morphology-level'\)|document\.querySelector\('#morphology-level'\)|morphologyLevel/u);
  assert.match(browserSmoke, /#panel-extended-ipa \.extended-ipa-details/u);
  assert.match(browserSmoke, /technicalIpaDetails\.locator\('summary'\)\.first\(\)\.click\(\)/u);
});

test('live browser smoke verifies inline research candidate and neutral confirmed-result option', () => {
  assert.match(browserSmoke, /#ua-unconfirmed-button/u);
  assert.match(browserSmoke,/if \(await page\.locator\('\.ua-output-switch'\)\.isVisible\(\)\) await page\.locator\('#ua-unconfirmed-button'\)\.click\(\)/u);
  assert.match(browserSmoke, /g2pK ·/u, 'live smoke must check the current ordinary-mode engine label');
  assert.match(browserSmoke, /#ua-candidate-button/u);
  assert.match(browserSmoke, /#candidate-value/u);
  assert.match(browserSmoke, /#candidate-note/u);
  assert.match(browserSmoke, /Немає підтвердженого запису/u);
  assert.match(browserSmoke, /Українська транскрипція недоступна/u);
  assert.match(browserSmoke, /Дослідницький результат/u);
  assert.match(browserSmoke, /#ukrainian-copy-button/u);
  assert.match(browserSmoke, /Показано попередній кандидат, не підтверджений результат/u);
  assert.match(browserSmoke, /research option must show the candidate in the main Ukrainian field/u);
  assert.match(browserSmoke, /obsolete standalone candidate panel must not exist/u);
  assert.doesNotMatch(browserSmoke, /#candidate-copy-button|Запис не підтверджено|outputLabel === 'Український запис'/u);
});


test('live Hanja smoke reads the hidden supporting card without treating it as visible text',()=>{
  assert.ok(browserSmoke.includes("const hanjaOutput = (await page.locator('#result-hanja').textContent()).trim();"));
});

test('technical engine provenance is kept on the researcher-facing methodology page', () => {
  assert.doesNotMatch(index, /JavaScript-порт(?:у)? g2pK/u);
  assert.match(index, /href="\.\/system\.html">«Методологія»/u);
  assert.match(system, /JavaScript-порт g2pK/u);
  assert.match(browserSmoke, /technical engine provenance must remain available on the researcher-facing methodology page/u);
});


test('live responsive smoke also checks the expanded trace at 320px', () => {
  assert.match(browserSmoke, /width: 320, height: 740/u);
  assert.match(browserSmoke, /320px layout must not introduce horizontal overflow/u);
  assert.match(browserSmoke, /expanded trace must remain available at 320px/u);
  assert.match(browserSmoke, /all visible trace fields must retain mobile labels at 320px/u);
});


test('live long-passage smoke reports measured render duration', () => {
  assert.match(browserSmoke, /const longPassageStartedAt = Date\.now\(\)/u);
  assert.ok(browserSmoke.includes('long-passage render: ${passage.length'));
});

test('Pages deployment publishes and smoke-tests the design playground',()=>{
  assert.ok(workflow.includes('test -f dist/playground.html'));
  assert.ok(workflow.includes('${base_url}playground.html'));
  assert.ok(workflow.includes('id="site-preview"'));
  assert.ok(playground.includes('<title>Design Playground · 한국어 / УКРАЇНСЬКА</title>'));
});
