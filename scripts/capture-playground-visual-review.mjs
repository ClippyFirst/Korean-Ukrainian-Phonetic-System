import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {chromium} from 'playwright';

const baseUrl=process.env.EDITORIAL_REVIEW_URL??'http://127.0.0.1:4173/';
const outputDir='artifacts/editorial-review';
const viewports=[
  {name:'desktop',width:1440,height:1000},
  {name:'laptop',width:1024,height:900},
  {name:'tablet',width:768,height:1024},
  {name:'mobile',width:390,height:844},
  {name:'narrow-mobile',width:320,height:780}
];
await mkdir(outputDir,{recursive:true});
const browser=await chromium.launch({headless:true});
const failures=[];
try{
  for(const viewport of viewports){
    const page=await browser.newPage({viewport:{width:viewport.width,height:viewport.height},deviceScaleFactor:1,isMobile:viewport.width<=768,hasTouch:viewport.width<=768});
    const pageErrors=[];
    page.on('pageerror',error=>pageErrors.push(error.message));
    await page.goto(new URL('playground.html',baseUrl).href,{waitUntil:'networkidle'});
    await page.evaluate(()=>document.fonts.ready);
    await page.locator('#site-preview').waitFor();
    await page.frameLocator('#site-preview').locator('.workbench').waitFor();
    const metrics=await page.evaluate(()=>{
      const rect=selector=>{const el=document.querySelector(selector);const r=el.getBoundingClientRect();return {left:r.left,right:r.right,width:r.width,height:r.height};};
      const stage=document.querySelector('#preview-stage');
      const frame=document.querySelector('#site-preview');
      return {
        viewportWidth:innerWidth,
        selectedViewport:document.querySelector('[data-viewport][aria-pressed="true"]')?.dataset.viewport??null,
        documentWidth:document.documentElement.scrollWidth,
        bodyWidth:document.body.scrollWidth,
        header:rect('.playground-header'),
        layout:rect('.playground-layout'),
        controls:rect('.control-deck'),
        stage:rect('#preview-stage'),
        stageClientWidth:stage.clientWidth,
        stageScrollWidth:stage.scrollWidth,
        frameWidth:frame.getBoundingClientRect().width,
        frameViewportWidth:frame.contentWindow?.innerWidth??null,
        navCount:document.querySelectorAll('.playground-header nav a').length,
        viewportButtonCount:document.querySelectorAll('[data-viewport]').length,
        controlCount:document.querySelectorAll('.control-deck .control-group').length,
        previewLoaded:frame.contentDocument?.readyState==='complete'
      };
    });
    const prefix='playground '+viewport.name+' ('+viewport.width+'px)';
    const expectedViewport=viewport.width<=360?'narrow':viewport.width<=560?'mobile':viewport.width<=900?'tablet':viewport.width<=1200?'laptop':'desktop';
    const expectedFrameWidth={desktop:1440,laptop:1024,tablet:768,mobile:390,narrow:320}[expectedViewport];
    assert.ok(metrics.previewLoaded&&metrics.navCount===2&&metrics.controlCount===5&&metrics.viewportButtonCount===5,prefix+': page navigation, controls and embedded preview must render: '+JSON.stringify(metrics));
    assert.equal(metrics.selectedViewport,expectedViewport,prefix+': initial preview should match the available screen size');
    assert.equal(metrics.frameWidth,expectedFrameWidth,prefix+': initial preview frame should use the matching viewport width');
    assert.ok(metrics.documentWidth<=viewport.width+1&&metrics.bodyWidth<=viewport.width+1,prefix+': outer page must not overflow horizontally: '+JSON.stringify(metrics));
    assert.ok(metrics.header.left>=0&&metrics.header.right<=viewport.width+1&&metrics.controls.right<=viewport.width+1&&metrics.stage.right<=viewport.width+1,prefix+': header, control deck and preview stage must fit the viewport: '+JSON.stringify(metrics));
    assert.ok(metrics.stageClientWidth<=viewport.width+1,prefix+': preview stage must remain within the page even when its iframe is wider');
    if(viewport.width<=1100) assert.ok(metrics.stage.left<=1&&metrics.stage.right>=viewport.width-1,prefix+': preview stage should use the full available device width: '+JSON.stringify(metrics.stage));
    assert.deepEqual(pageErrors,[],prefix+': browser errors');
    await page.screenshot({path:outputDir+'/playground-'+viewport.name+'.png',fullPage:true,animations:'disabled'});
    console.log(JSON.stringify({page:'playground.html',viewport:viewport.name,...metrics,screenshot:outputDir+'/playground-'+viewport.name+'.png'}));
    await page.close();
  }
}finally{await browser.close();}
assert.deepEqual(failures,[],failures.join('\\n'));
console.log('Playground rendered review passed at desktop, laptop, tablet, mobile and narrow-mobile widths.');
