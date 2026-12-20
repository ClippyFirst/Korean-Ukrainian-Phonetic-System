import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read=file=>fs.readFileSync(path.join(root,file),'utf8');

test('Strict and Soft methodology explanations use responsive, accessible mode panels',()=>{
  const html=read('system.html');
  const css=read('src/styles/editorial.css');
  assert.match(html,/<div class="engine-mode-grid"[^>]*aria-label="Порівняння політик Strict і Soft"/u);
  assert.match(html,/data-morphology-mode="strict"/u);
  assert.match(html,/data-morphology-mode="soft"/u);
  assert.match(html,/Ширше покриття означає доступність кандидата, а не підтверджену точність/u);
  assert.match(css,/\.editorial-site\.system-page \.engine-mode-grid\{[^}]*grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/su);
  assert.match(css,/@media\(max-width:760px\)\{[\s\S]*?\.editorial-site\.system-page \.engine-mode-grid\{[^}]*grid-template-columns:minmax\(0,1fr\)/u);
});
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
  assert.match(review,/comparison tables must remain inside the page and wide tables scroll without changing the responsive mode panels/u);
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
  assert.match(summary,/Методологія простежує шлях від Hangul через фонологічний аналіз та IPA до українського запису/u);
  assert.ok(summary.length<220,'hero summary should introduce the scope without repeating the full methodology');
});


test('methodology structural cards have no inherited list markers or indentation',()=>{
  const css=read('src/styles/editorial.css');
  assert.match(css,/\.editorial-site\.system-page \.doc-content>ul\.rule-grid,[\s\S]*?\.editorial-site\.system-page \.doc-content>ul\.limits\{[^}]*list-style:none;[^}]*padding:0/su);
});




test('methodology text and grid children cannot retain fixed-height or intrinsic-width overflow',()=>{
  const css=read('src/styles/editorial.css');
  assert.match(css,/\.editorial-site\.system-page \.doc-content,\s*\.editorial-site\.system-page \.doc-content \*\{[^}]*box-sizing:border-box;[^}]*min-width:0/su);
  assert.match(css,/\.editorial-site\.system-page \.doc-content :is\(p,li,th,td,summary,a,strong,em,code,small\)\{[^}]*overflow-wrap:anywhere/su);
  assert.match(css,/grid-auto-rows:minmax\(min-content,auto\)/u);
  assert.match(css,/\.editorial-site\.system-page \.doc-content \.decision-table>table\{[^}]*table-layout:fixed/su);
  assert.match(css,/\.editorial-site\.system-page \.doc-content \.decision-table :is\(th,td\)\{[^}]*white-space:normal;[^}]*line-height:1\.55/su);
});

test('Playground is retired from public navigation and production build',()=>{
  const home=read('index.html');
  const methodology=read('system.html');
  const vite=read('vite.config.js');
  assert.doesNotMatch(home,/playground\.html|Playground/iu);
  assert.doesNotMatch(methodology,/playground\.html|Playground/iu);
  assert.doesNotMatch(vite,/playground\.html|playground:/u);
  assert.doesNotMatch(read('.github/workflows/editorial-visual-review.yml'),/capture-playground|smoke-site-design-playground/u);
});

test('rendered methodology review checks nested text-bearing siblings and clipped text',()=>{
  const review=read('scripts/capture-methodology-sizing-review.mjs');
  assert.match(review,/nestedGeometry:\(\(\)=>\{/u);
  assert.match(review,/siblingOverlaps/u);
  assert.match(review,/clippedText/u);
  assert.match(review,/nested text-bearing components must not overlap sibling elements/u);
  assert.match(review,/methodology text must not be clipped by nested overflow containers/u);
});

test('Strict and Soft methodology labels are not trapped in the legacy 35px grid column',()=>{
  const css=read('src/styles/editorial.css');
  assert.match(css,/\.editorial-site\.system-page \.layers article\{[^}]*grid-template-columns:minmax\(0,1fr\)/su);
  assert.match(css,/\.editorial-site\.system-page \.layers article>b\{[^}]*grid-row:auto;[^}]*overflow-wrap:normal;[^}]*word-break:normal;[^}]*hyphens:none/su);
  const review=read('scripts/capture-methodology-sizing-review.mjs');
  assert.match(review,/layerLabels:visible\(/u);
  assert.match(review,/lineCount===1/u);
  assert.match(review,/Strict\/Soft layer labels must remain on one readable line/u);
});


test('methodology tables preserve readable first-column widths and unbroken header words',()=>{
  const css=read('src/styles/editorial.css');
  assert.ok(css.includes('.decision-table>table th:first-child,'));
  assert.ok(css.includes('min-width:10rem;'));
  assert.ok(css.includes('.decision-table:has(>table thead th:nth-child(2))>table th:first-child,'));
  assert.ok(css.includes('min-width:12rem;'));
  assert.ok(css.includes('overflow-wrap:normal;'));
  assert.ok(css.includes('word-break:normal;'));
  assert.ok(css.includes('hyphens:none;'));
  const review=read('scripts/capture-methodology-sizing-review.mjs');
  assert.ok(review.includes('firstColumnWidth'));
  assert.ok(review.includes('firstHeaderLines'));
  assert.ok(review.includes('first table columns must remain wide enough'));
});
