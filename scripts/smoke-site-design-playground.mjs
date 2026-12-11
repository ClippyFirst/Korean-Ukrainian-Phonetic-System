import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const baseUrl=process.env.PLAYGROUND_REVIEW_URL??'http://127.0.0.1:4173/';
const browser=await chromium.launch({headless:true});
try{
  const page=await browser.newPage({viewport:{width:1440,height:1000}});
  await page.goto(new URL('playground.html',baseUrl).href,{waitUntil:'networkidle'});
  const frame=page.frameLocator('#site-preview');
  await frame.locator('.workbench').waitFor();
  assert.match(await frame.locator('h1').first().innerText(),/Корейська вимова/u);
  await page.getByRole('button',{name:/Mobile/}).click();
  assert.equal(await page.locator('#site-preview').evaluate(el=>el.width),'390');
  assert.equal(await frame.locator('body').evaluate(()=>window.innerWidth),390);
  await page.getByRole('button',{name:/Tablet/}).click();
  assert.equal(await frame.locator('body').evaluate(()=>window.innerWidth),768);
  await page.getByRole('button',{name:/Mobile/}).click();
  await page.getByLabel('Ширина й відступи').selectOption('compact');
  await page.getByLabel('Масштаб тексту').selectOption('large');
  await page.getByLabel('Контраст').selectOption('contrast');
  await page.waitForFunction(()=>document.querySelector('#site-preview')?.contentDocument?.documentElement?.classList.contains('pg-theme-contrast'));
  await page.locator('#page-select').selectOption('system.html');
  await page.frameLocator('#site-preview').locator('#methodology-content').waitFor();
  await page.waitForFunction(()=>document.querySelector('#site-preview')?.contentDocument?.documentElement?.classList.contains('pg-density-compact'));
  await page.getByRole('button',{name:'Скинути зміни'}).click();
  await page.waitForFunction(()=>{const root=document.querySelector('#site-preview')?.contentDocument?.documentElement;return root&&!root.classList.contains('pg-theme-contrast')&&!root.classList.contains('pg-density-compact')&&!root.classList.contains('pg-type-large')});
  assert.equal(await page.locator('#site-preview').evaluate(el=>el.width),'1440');
  await page.close();
  console.log('Site-wide design playground browser smoke passed: service, methodology, mobile, presets and reset.');
}finally{
  await browser.close();
}
