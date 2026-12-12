import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read=file=>fs.readFileSync(path.join(root,file),'utf8');

test('methodology prose and comparison tables have separate responsive sizing rules',()=>{
  const css=read('src/styles/editorial.css');
  assert.match(css,/\.editorial-site\.system-page \.doc-content\{[^}]*width:100%[^}]*max-width:min\(100%,92rem\)/su);
  assert.match(css,/\.editorial-site\.system-page \.doc-content>p,[\s\S]*?max-width:74ch/su);
  assert.match(css,/\.editorial-site\.system-page \.doc-content \.decision-table\{[^}]*overflow-x:auto/su);
  assert.match(css,/\.editorial-site\.system-page \.doc-content \.decision-table>table\{[^}]*min-width:42rem/su);
  assert.match(css,/\.decision-table:has\(>table thead th:nth-child\(3\)\)>table\{[^}]*min-width:54rem/su);
  assert.match(css,/\.decision-table:has\(>table thead th:nth-child\(4\)\)>table\{[^}]*min-width:68rem/su);
  assert.match(css,/\.methodology-reference>\.decision-table\{[^}]*width:calc\(100% - 36px\)[^}]*margin-left:18px[^}]*margin-right:18px/su);
});

test('methodology layout adapts the contents and cards at tablet and mobile widths',()=>{
  const css=read('src/styles/editorial.css');
  assert.match(css,/@media\(max-width:980px\)\{[\s\S]*?\.editorial-site\.system-page \.methodology-toc\{[^}]*grid-template-columns:minmax\(0,1fr\)/u);
  assert.match(css,/@media\(max-width:560px\)\{[\s\S]*?\.editorial-site\.system-page \.methodology-toc-groups\{[^}]*grid-template-columns:minmax\(0,1fr\)/u);
  assert.match(css,/@media\(max-width:560px\)\{[\s\S]*?\.editorial-site\.system-page \.doc-content \.layers\{[^}]*grid-template-columns:minmax\(0,1fr\)/u);
});

test('the rendered methodology sizing review is part of the editorial visual workflow',()=>{
  const workflow=read('.github/workflows/editorial-visual-review.yml');
  const review=read('scripts/capture-methodology-sizing-review.mjs');
  assert.match(workflow,/node scripts\/capture-methodology-sizing-review\.mjs/u);
  for(const width of ['1440','1024','768','390','320']) assert.ok(review.includes('width:'+width),'missing viewport '+width);
  assert.match(review,/overflowX:style\.overflowX/u);
  assert.match(review,/tables must remain inside the page and scroll independently/u);
  assert.match(review,/document itself must not gain horizontal overflow/u);
});


test('methodology opening is compact enough to reveal the reading guide without a full hero-screen',()=>{
  const css=read('src/styles/editorial.css');
  assert.match(css,/\.editorial-site\.system-page \.hero\{[^}]*padding-top:clamp\(32px,3\.2vw,46px\)[^}]*padding-bottom:clamp\(24px,2\.5vw,36px\)/su);
  assert.match(css,/\.editorial-site\.system-page \.hero h1\{[^}]*font-size:clamp\(2\.6rem,3\.8vw,4\.1rem\)/su);
  assert.match(css,/\.editorial-site\.system-page \.specimen-flow\{[^}]*grid-template-rows:minmax\(200px,auto\)/su);
});


test('methodology structural grids use the full reading width instead of the prose measure',()=>{
  const css=read('src/styles/editorial.css');
  assert.match(css,/\.editorial-site\.system-page \.doc-content>ul\.rule-grid,[\s\S]*?\.editorial-site\.system-page \.doc-content>ul\.limits\{[^}]*max-width:none/su);
  assert.match(css,/\.editorial-site\.system-page \.doc-content>ul\.rule-grid\{[^}]*grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/su);
  assert.match(css,/\.editorial-site\.system-page \.doc-content>ul\.limits\{[^}]*grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/su);
  assert.match(css,/\.editorial-site\.system-page \.doc-content>ul\.limits>li:last-child\{[^}]*grid-column:1\/-1/su);
  assert.match(css,/@media\(max-width:560px\)\{[\s\S]*?\.editorial-site\.system-page \.doc-content>ul\.rule-grid\{[^}]*grid-template-columns:minmax\(0,1fr\)/su);
});


test('methodology hero summary remains concise while identifying the full scope',()=>{
  const html=read('system.html');
  const summary=html.match(/<p class="design-rationale">([^<]+)<\/p>/u)?.[1]??'';
  assert.match(summary,/Ця сторінка містить повний опис робочої методики/u);
  assert.ok(summary.length<220,'hero summary should introduce the scope without repeating the full methodology');
});


test('methodology structural cards have no inherited list markers or indentation',()=>{
  const css=read('src/styles/editorial.css');
  assert.match(css,/\.editorial-site\.system-page \.doc-content>ul\.rule-grid,[\s\S]*?\.editorial-site\.system-page \.doc-content>ul\.limits\{[^}]*list-style:none;[^}]*padding:0/su);
});


test('Playground starts and resets to the viewport closest to the current device',()=>{
  const js=read('src/playground.js');
  const review=read('scripts/capture-playground-visual-review.mjs');
  assert.match(js,/window\.innerWidth<=360\?'narrow':window\.innerWidth<=560\?'mobile':window\.innerWidth<=900\?'tablet':window\.innerWidth<=1200\?'laptop':'desktop'/u);
  assert.match(js,/setViewport\(initialViewport\)/gu);
  assert.match(review,/initial preview should match the available screen size/u);
  assert.match(review,/initial preview frame should use the matching viewport width/u);
});


test('Playground preview uses the full available device width on constrained screens',()=>{
  const css=read('src/styles/playground.css');
  const review=read('scripts/capture-playground-visual-review.mjs');
  assert.match(css,/@media\(max-width:1100px\)\{[\s\S]*?\.playground-layout \.preview-stage\{[^}]*width:calc\(100% \+ 40px\)[^}]*margin-inline:-20px/su);
  assert.match(css,/@media\(max-width:700px\)\{[\s\S]*?\.playground-layout \.preview-stage\{[^}]*width:calc\(100% \+ 24px\)[^}]*margin-inline:-12px/su);
  assert.match(review,/preview stage should use the full available device width/u);
});


test('Playground exposes a true 320px narrow-mobile preview',()=>{
  const html=read('playground.html');
  const js=read('src/playground.js');
  const css=read('src/styles/playground.css');
  const review=read('scripts/capture-playground-visual-review.mjs');
  assert.match(html,/data-viewport="narrow"[^>]*>Narrow <small>320<\/small>/u);
  assert.match(js,/narrow:320/u);
  assert.match(css,/\.preview-stage\.viewport-narrow iframe\{max-width:320px\}/u);
  assert.match(review,/narrow:320/u);
});
