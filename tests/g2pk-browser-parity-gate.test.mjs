import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createEngine } from '../src/app/engine.js';
import { createG2pWebAdapter } from '../src/app/g2pk_web.js';
import { ipaSyllableToUkrainian } from '../src/app/engine_ipa.js';
import { G2pBrowser } from '../src/vendor/g2pk/g2p-browser.ts';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const canonical = read('data/korean/canonical_correspondence.csv');
const baseLexical = read('data/korean/lexical_pronunciations.csv');
const additions = read('data/korean/lexical_additions_2026-10-15.csv');
const header = baseLexical.split(/\r?\n/u).find((line) => line.trim());
const merge = (base, extra) => [
  header,
  ...base.split(/\r?\n/u).filter((line) => line.trim() && !line.startsWith('input,')),
  ...extra.split(/\r?\n/u).filter((line) => line.trim() && !line.startsWith('input,'))
].join('\n');
const lexical = merge(baseLexical, additions);
const webEngine = createG2pWebAdapter(createEngine(canonical, lexical));

test('practical browser mode is wired to the vendored JavaScript g2pK adapter', () => {
  const main = read('src/main.js');
  const adapter = read('src/app/g2pk_web.js');
  const port = read('src/vendor/g2pk/g2p-browser.ts');

  assert.match(main, /createG2pWebAdapter/u);
  assert.match(main, /const useG2p=!\(modeResearch&&modeResearch\.checked\)/u);
  assert.match(main, /useG2p\?webEngine\.convert\(value\):engine\.convert/u);
  assert.match(adapter, /new G2pBrowser\(\)/u);
  assert.match(adapter, /descriptive: false/u);
  assert.match(adapter, /toSyl: true/u);
  assert.doesNotMatch(adapter, /NIKL_(?:SURFACE_CORRECTIONS|LEXICAL_LENGTH|VARIANT_SURFACES)|applyNiklSurfaceCorrections|normativeCorrections|exact-form corrections/iu, 'the practical g2pK adapter must not apply Kozak Kim normative overlays');
  assert.doesNotMatch(adapter, /applyLexical(?:Surface|Ipa)Controls/u);
  assert.match(port, /Ported from g2pk\/g2pk\.py/u);
});

test('the practical adapter preserves the raw pinned g2pK surface without Kozak Kim overlays', () => {
  const cases = JSON.parse(read('tests/fixtures/g2pk-surface-regression.json')).cases;
  const port = new G2pBrowser();
  assert.equal(cases.length, 20);
  for (const item of cases) {
    assert.equal(item.ipaGoldStatus, 'not_independently_adjudicated', item.input);
    assert.equal(item.pythonComparisonStatus, 'compared-g2pk-0.9.4-python-3.11-and-3.12-2026-10-20', item.input);
    assert.ok(item.pythonG2pkSurface, item.input + ': missing recorded Python g2pK surface');
    const expectedPortSurface = port.convert(item.input, {
      descriptive: false, verbose: false, groupVowels: false, toSyl: true
    });
    assert.equal(expectedPortSurface, item.expectedSurface, item.input + ': raw-port regression changed');
    const result = webEngine.convert(item.input);
    const actualSurface = result.surfaceHangul || item.input;
    assert.equal(actualSurface, expectedPortSurface, item.input + ': adapter must preserve raw g2pK surface');
    assert.equal(result.normativeCorrections, undefined, item.input + ': no NIKL correction metadata may enter the practical adapter');
    assert.ok(result.ipa.length > 0, item.input + ': missing IPA');
    const visibleTarget=result.ukrainian||result.candidate_ukrainian||'';
    assert.ok(visibleTarget.length > 0, item.input + ': missing Ukrainian output/candidate');
    if(result.candidate_status==='provisional') assert.equal(result.ukrainian,'',item.input+': provisional target leaked into accepted output');
    assert.deepEqual(result.issues, [], item.input + ': unexpected unresolved issues');
  }
});

test('browser surface export is deterministic and covers the fixed fixture', () => {
  const fixture = JSON.parse(read('tests/fixtures/g2pk-surface-regression.json'));
  const output = execFileSync(
    process.execPath,
    ['--experimental-strip-types', 'scripts/export-browser-g2pk-surfaces.mjs'],
    { encoding: 'utf8' }
  );
  const exported = JSON.parse(output);
  assert.equal(exported.rows.length, fixture.cases.length);
  for (const item of fixture.cases) {
    const row = exported.rows.find(candidate => candidate.input === item.input);
    assert.ok(row, item.input + ': missing browser export row');
    assert.equal(row.browser_surface, item.expectedSurface, item.input);
  }
});

test('browser output remains IPA-first for the adversarial long passage', () => {
  const passage = read('tests/fixtures/g2pk-web-adversarial.txt');
  const result = webEngine.convert(passage);

  assert.ok(result.surfaceHangul.length > 0, 'missing realized Korean surface');
  assert.ok(result.ipa.length > 0, 'missing IPA output');
  const visibleTarget=result.ukrainian||result.candidate_ukrainian||'';
  assert.ok(visibleTarget.length > 0, 'missing Ukrainian output/candidate');
  if(result.candidate_status==='provisional') assert.equal(result.ukrainian,'');
  assert.doesNotMatch(visibleTarget, /⟦|undefined/u);
  assert.equal(result.issues.length, 0, result.issues.join('\n'));

  for (const item of result.trace) {
    if (item.status === 'literal' || !item.ipa || !item.output) continue;
    const mapped = ipaSyllableToUkrainian(item.ipa, {allowProvisional:true});
    assert.equal(mapped.unknown, '', item.source + ': unmapped IPA ' + item.ipa);
    assert.equal(item.output, mapped.text, item.source + ': target is not reproducible from IPA');
  }
});

test('cross-runtime g2pK differences are explicit and never presented as IPA gold', () => {
  const cases = JSON.parse(read('tests/fixtures/g2pk-surface-regression.json')).cases;
  const byInput = new Map(cases.map((item) => [item.input, item]));
  const 넓죽하다 = byInput.get('넓죽하다');
  const 읽고 = byInput.get('읽고');
  const 값어치 = byInput.get('값어치');

  assert.equal(cases.length, 20);
  assert.equal(넓죽하다.expectedSurface, '널쭈카다');
  assert.equal(넓죽하다.pythonG2pkSurface, '넙쭈카다');
  assert.equal(넓죽하다.normativeSurface, '넙쭈카다');
  assert.equal(넓죽하다.differentialStatus, 'javascript-port-diverges-python-matches-nikl');
  assert.equal(읽고.expectedSurface, '익꼬');
  assert.equal(읽고.pythonG2pkSurface, '일꼬');
  assert.equal(읽고.normativeSurface, '일꼬');
  assert.equal(읽고.differentialStatus, 'javascript-port-diverges-python-matches-nikl');
  assert.equal(값어치.expectedSurface, '갑써치');
  assert.equal(값어치.pythonG2pkSurface, '갑써치');
  assert.equal(값어치.normativeSurface, '가버치');
  assert.equal(값어치.differentialStatus, 'both-g2pk-implementations-match-and-diverge-from-nikl');

  for (const item of [넓죽하다, 읽고, 값어치]) {
    assert.equal(item.ipaGoldStatus, 'not_independently_adjudicated', item.input);
    assert.match(item.differentialNote, /practical browser contract preserves the raw JavaScript-port output/u);
    assert.doesNotMatch(item.differentialNote, /production applies.*correction/iu);
  }

  const documentation = read('docs/G2PK-INTEGRATION-2026-10-15.md');
  assert.match(documentation, /Cross-runtime surface comparison — clarified 2026-12-13/u);
  assert.match(documentation, /does not apply NIKL corrections/u);
});
