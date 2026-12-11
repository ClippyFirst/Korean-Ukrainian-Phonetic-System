import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read=path=>fs.readFileSync(new URL(`../${path}`,import.meta.url),'utf8');

test('the design playground is a production build entry and is linked from both public pages',()=>{
  const vite=read('vite.config.js');
  const playground=read('playground.html');
  const home=read('index.html');
  const methodology=read('system.html');
  assert.match(vite,/playground:\s*resolve\(root,'playground\.html'\)/u);
  assert.match(playground,/id="site-preview"/u);
  assert.match(playground,/value="index\.html"/u);
  assert.match(playground,/value="system\.html"/u);
  assert.match(home,/href="\.\/playground\.html"/u);
  assert.match(home,/frame-ancestors 'self'/u);
  assert.match(methodology,/frame-ancestors 'self'/u);
  assert.match(methodology,/href="\.\/playground\.html"/u);
});

test('playground offers page, viewport, density, type, contrast and reset controls',()=>{
  const html=read('playground.html');
  const script=read('src/playground.js');
  for(const token of ['page-select','density-select','type-select','theme-select','reset-button','reload-button','open-page'])assert.ok(html.includes(token),`missing control ${token}`);
  for(const viewport of ['desktop','laptop','tablet','mobile'])assert.ok(html.includes(`data-viewport="${viewport}"`),`missing viewport ${viewport}`);
  for(const behavior of ['applyPreviewSettings','contentDocument','pg-theme-contrast','pg-density-','pg-type-'])assert.ok(script.includes(behavior),`missing behavior ${behavior}`);
  assert.match(script,/link\.dataset\.playgroundOverrides='true'/u);
});

test('preview-only presets are external styles and do not require inline CSS',()=>{
  const css=read('src/styles/playground-preview.css');
  const html=read('playground.html');
  assert.match(css,/html\.pg-density-compact/u);
  assert.match(css,/html\.pg-density-roomy/u);
  assert.match(css,/html\.pg-type-large/u);
  assert.match(css,/html\.pg-theme-contrast/u);
  assert.match(html,/style-src 'self'/u);
  assert.doesNotMatch(html,/<style[\s>]/iu);
  assert.doesNotMatch(html,/<script(?![^>]*src=)[^>]*>/iu);
});
