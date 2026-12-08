import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles/main.css', import.meta.url), 'utf8');

test('Extended IPA is opt-in for Native and automatic for the Narrow v36 research engine', () => {
  assert.match(html, /id="extended-ipa-enabled"/);
  assert.match(html, /id="panel-extended-ipa"[^>]*hidden/);
  assert.match(html, /id="extended-ipa-phonemic"/);
  assert.match(html, /id="extended-ipa-phonemic-status"/);
  assert.match(html, /id="extended-ipa-broad"/);
  assert.match(html, /id="extended-ipa-narrow"/);
  assert.match(html, /id="extended-ipa-context"/);
  assert.match(main, /extendedIpaToggle\.addEventListener\('change',render\)/);
  assert.ok(main.includes("extendedIpaToggle?.checked||currentResearchEngine()==='narrow-v36'"));
  assert.match(main, /ipaProfile:'clippyfirst-korean-broad-v1'/);
  assert.match(main, /renderExtendedIpa\(value,useG2p,morphologyMode\)/);
  assert.match(main, /engine\.convert\(source,\{morphologyMode,ipaProfile:'clippyfirst-korean-broad-v1'\}\)/);
  assert.match(main, /buildExtendedIpaResult\(source,broadResult,phonemicResult,\{morphologyMode\}\)/);
  assert.match(main, /Soft fallback забезпечує наявність кандидата/);
});

test('Extended IPA responsive layout stacks layers on narrow screens', () => {
  assert.match(css, /\.extended-ipa-layers\{[^}]*grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(css, /@media\(max-width:760px\)\{\.extended-ipa-layers\{grid-template-columns:1fr\}\}/);
});


test('Extended IPA displays a bounded variant preview while retaining the full Exact set',()=>{
  assert.ok(main.includes('const NARROW_VARIANT_DISPLAY_LIMIT=24;'));
  assert.ok(main.includes('narrowVariants.slice(0,NARROW_VARIANT_DISPLAY_LIMIT)'));
  assert.ok(main.includes('narrowOutputSet.length'));
  assert.ok(main.includes('унікальних Narrow-форм і композицій входять до Narrow Exact'));
});

test('Extended IPA disclosure summaries meet the minimum touch target',()=>{
  assert.match(css,/\.extended-ipa-panel details>summary\{[^}]*min-height:44px/u);
});

test('Narrow v36 Strict and Soft never derive a Ukrainian candidate from the IPA trace',()=>{
  assert.ok(main.includes("const candidateText=narrowResearch?'':(r.candidate_ukrainian??r.candidate_orthography??'');"));
  assert.ok(main.includes("const candidateDisplayText=narrowResearch?'':(morphologyMode==='soft'?renderSoftCandidate(r.trace,candidateText):candidateText);"));
  assert.ok(main.includes("const hasCandidate=!narrowResearch&&Boolean(candidateText||r.target_status==='provisional');"));
});

test('all public IPA surfaces omit syllable dots without mutating internal IPA results',()=>{
  assert.match(main,/function formatIpaForDisplay\(value\)\{return String\(value\?\?''\)\.replace\(\/\\\.\/gu,''\);\}/u);
  for(const expression of [
    'formatIpaForDisplay(r.ipa)',
    'formatIpaForDisplay(extendedView?.layers?.narrow?.ipa)',
    'formatIpaForDisplay(view.layers.phonemic.ipa)',
    'formatIpaForDisplay(view.layers.broad.ipa)',
    'formatIpaForDisplay(view.layers.narrow.ipa)',
    'formatIpaForDisplay(variant.ipa)',
    'formatIpaForDisplay(item.ipa)',
    'formatIpaForDisplay(v.ipa)',
    'formatIpaForDisplay(t.ipa)'
  ]) assert.ok(main.includes(expression),'missing display normalization: '+expression);
  assert.match(main,/const broadResult=engine\.convert\(source,\{morphologyMode,ipaProfile:'clippyfirst-korean-broad-v1'\}\)/u);
});
