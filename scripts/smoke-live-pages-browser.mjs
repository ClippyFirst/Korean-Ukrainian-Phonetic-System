import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const baseUrl = process.env.PAGES_URL || 'https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/';
const passage = readFileSync('tests/fixtures/g2pk-web-adversarial.txt', 'utf8').trim();
assert.ok(passage.length > 1000, 'the live smoke fixture must remain a long adversarial Korean passage');

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: () => Promise.reject(new Error('simulated clipboard permission denial')) }
    });
  });
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  // Bypass a stale HTML document served by the Pages/CDN edge immediately
  // after deployment. The built JS asset itself is content-hashed.
  const smokeUrl = new URL(baseUrl);
  smokeUrl.searchParams.set('__smoke', String(Date.now()));
  await page.goto(smokeUrl.toString(), { waitUntil: 'networkidle', timeout: 60000 });
  await page.locator('#mode-practical').check();

  // Verify the deployed practical path applies the requested Ukrainian target
  // convention to ordinary aspirated and fortis Korean onsets.
  const conventionInput = '코 토 포 초 꼬 또 뽀 쏘 쪼 씨';
  await page.locator('#source-input').fill(conventionInput);
  await page.waitForFunction(() => {
    const output = document.querySelector('#result-ukrainian')?.textContent?.trim() || '';
    const candidate = document.querySelector('#candidate-value')?.textContent?.trim() || '';
    const ipa = document.querySelector('#result-ipa')?.textContent?.trim() || '';
    return (output.length > 0 || candidate.length > 0) && ipa.length > 0;
  }, null, { timeout: 20000 });
  const shortCandidate = (await page.locator('#candidate-value').innerText()).trim();
  if (shortCandidate) {
    const targetStatusBeforeSelection=(await page.locator('#target-status-value').innerText()).trim();
    await page.locator('#ua-candidate-button').click();
    await page.waitForFunction(() => document.querySelector('#ukrainian-output-label')?.textContent?.trim() === 'Дослідницький результат');
    if(await page.locator('#target-status-note').isVisible()){
      assert.equal(await page.locator('#target-status-note .status-meta-label').innerText(),'Стан запису',
        'the Ukrainian status label must remain after selecting a candidate');
      const selectedTargetStatus=(await page.locator('#target-status-note .status-meta-value').innerText()).trim();
      assert.ok(selectedTargetStatus.length>0,'the labelled Ukrainian status value must remain populated');
      if(targetStatusBeforeSelection.includes('Доступний попередній кандидат')){
        assert.ok(selectedTargetStatus.includes('Показано попередній кандидат'),
          'selecting a provisional candidate must update only its labelled value');
      }
    }
  }
  const conventionOutput = (await page.locator('#result-ukrainian').innerText()).trim();
  for (const expected of ["к'о", "т'о", "п'о", "ч'о", "кко", "тто", "ппо", "ссо", "ччо", "шші"]) {
    assert.ok(conventionOutput.includes(expected), `live target should preserve ${expected} in ${conventionInput}: ${conventionOutput}`);
  }
  if (await page.locator('.ua-output-switch').isVisible()) await page.locator('#ua-unconfirmed-button').click();

  // Verify both Kozak Kim research profiles and both supported levels on the
  // deployed site. Native keeps its current output path; Narrow renders its own
  // typed v36 IPA through the project's Ukrainian target adapter in Strict/Soft.
  await page.locator('#mode-research').check();

  // Browser-level visual regression: the research controls must have readable
  // foreground/background pairs rather than inherited white-on-white styles.
  const researchContrast = await page.evaluate(() => {
    const luminance = (color) => {
      const values = color.match(/[\d.]+/g)?.slice(0, 3).map(Number);
      if (!values || values.length !== 3) return 0;
      const linear = values.map(value => {
        const channel = value / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
    };
    const ratio = (foreground, background) => {
      const a = luminance(foreground), b = luminance(background);
      return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    };
    const selectors = ['.morphology-control legend', '.morphology-choice strong',
      '.morphology-choice small', '.research-engine-option strong',
      '.research-engine-option small'];
    return selectors.map(selector => {
      const element = document.querySelector(selector);
      if (!element) return {selector, missing:true};
      const style = getComputedStyle(element);
      let parent = element.closest('.morphology-choice,.research-engine-option,.morphology-control') || element;
      let background = getComputedStyle(parent).backgroundColor;
      while (parent.parentElement && /rgba?\([^)]*,\s*0\s*\)$/.test(background)) {
        parent = parent.parentElement;
        background = getComputedStyle(parent).backgroundColor;
      }
      return {selector, color:style.color, background, contrast:ratio(style.color,background)};
    });
  });
  assert.ok(researchContrast.every(item => !item.missing && item.contrast >= 4.5),
    `research controls must meet WCAG AA text contrast: ${JSON.stringify(researchContrast)}`);
  const setResearchEngine = async (value) => {
    await page.locator(`input[name="research-engine"][value="${value}"]`).check();
  };
  const setResearchLevel = async (value) => {
    await page.locator(value === 0 ? '#morphology-strict' : '#morphology-soft').check();
  };

  await setResearchEngine('native');
  await setResearchLevel(0);
  await page.waitForFunction(() =>
    document.querySelector('#morphology-strict')?.checked &&
    document.querySelector('#morphology-level-value')?.textContent?.trim() === 'Строгий' &&
    (document.querySelector('#phonology-status-value')?.textContent || '').includes('Kozak Kim Native')
  );
  const nativeStrictStatus = (await page.locator('#phonology-status-value').innerText()).trim();
  assert.match(nativeStrictStatus, /Дослідницький режим · Строгий рівень/u);
  assert.match(nativeStrictStatus, /Kozak Kim Native/u);
  assert.ok((await page.locator('#result-ipa').innerText()).trim().length > 0,
    'Native Strict must render IPA');

  await setResearchLevel(1);
  await page.waitForFunction(() =>
    document.querySelector('#morphology-soft')?.checked &&
    document.querySelector('#morphology-level-value')?.textContent?.trim() === 'М’який'
  );
  assert.equal(await page.locator('#morphology-soft').isChecked(), true,
    'Soft must be selected through the public Strict/Soft radio choices');
  const softInput = '짧은소리의 베갯잇 ㄱ 123 🙂';
  await page.locator('#source-input').fill(softInput);
  await page.waitForFunction(() => {
    const status = document.querySelector('#phonology-status-value')?.textContent || '';
    const coverage = document.querySelector('#phonology-coverage-value')?.textContent || '';
    const candidate = document.querySelector('#candidate-value')?.textContent?.trim() || '';
    const ipa = document.querySelector('#result-ipa')?.textContent?.trim() || '';
    return status.includes('Дослідницький режим · М’який рівень') &&
      status.includes('Kozak Kim Native') &&
      coverage.includes('Soft output coverage: 100%') &&
      candidate.length > 0 && ipa.length > 0;
  }, null, { timeout: 20000 });
  const nativeSoftStatus = (await page.locator('#phonology-status-value').innerText()).trim();
  const nativeSoftCoverage = (await page.locator('#phonology-coverage-value').innerText()).trim();
  const nativeSoftCandidate = (await page.locator('#candidate-value').innerText()).trim();
  assert.ok(nativeSoftCandidate.length > 0, 'Native Soft must expose a Ukrainian candidate');
  assert.match(nativeSoftStatus, /Kozak Kim Native/u);
  assert.match(nativeSoftStatus, /низької впевненості/u,
    'Native Soft must disclose low-confidence fallback');
  assert.match(nativeSoftCoverage, /Soft output coverage: 100%/u,
    'Native Soft must disclose complete candidate-output availability');
  await page.locator('#ua-candidate-button').click();
  assert.equal(await page.locator('#target-status-note').isVisible(), true,
    'Native Soft target confidence must be disclosed in the Ukrainian result panel');
  assert.match(await page.locator('#target-status-note').innerText(), /низької впевненості/u,
    'Native Soft target status must identify low-confidence Ukrainian readings');
  const annotatedNativeSoftCandidate = (await page.locator('#result-ukrainian').innerText()).trim();
  assert.match(annotatedNativeSoftCandidate, /\[[^\]]+\]/u,
    'Native Soft candidate must bracket at least one low-confidence target span');
  assert.match(await page.locator('#candidate-note').innerText(), /квадратних дужках \[фрагмент\]/u,
    'Native Soft candidate note must explain square-bracket uncertainty notation');
  await page.locator('#ua-unconfirmed-button').click();
  const nativeSoftIpa = (await page.locator('#result-ipa').innerText()).trim();
  assert.ok(nativeSoftIpa.length > 0);
  assert.doesNotMatch(nativeSoftIpa, /[가-힣ㄱ-ㅎㅏ-ㅣ]/u, 'Native IPA must not leak Hangul/Jamo');

  await setResearchEngine('narrow-v36');
  await setResearchLevel(0);
  await page.locator('#source-input').fill('가');
  await page.waitForFunction(() => {
    const status = document.querySelector('#phonology-status-value')?.textContent || '';
    const ipa = document.querySelector('#result-ipa')?.textContent?.trim() || '';
    const output = document.querySelector('#result-ukrainian')?.textContent?.trim() || '';
    const label = document.querySelector('#ukrainian-output-label')?.textContent?.trim() || '';
    return status.includes('Kozak Kim Narrow v36') &&
      status.includes('IPA → українська транскрипція') &&
      ipa.length > 0 && output.length > 0 && label === 'Українська транскрипція';
  }, null, { timeout: 20000 });
  const narrowStrictStatus = (await page.locator('#phonology-status-value').innerText()).trim();
  const technicalIpaDetails = page.locator('#panel-extended-ipa .extended-ipa-details').first();
  await technicalIpaDetails.locator('summary').first().click();
  await page.locator('#extended-ipa-narrow').waitFor({state:'visible'});
  assert.match(narrowStrictStatus, /Дослідницький режим · Строгий рівень/u);
  assert.match(narrowStrictStatus, /Kozak Kim Narrow v36/u);
  assert.match(narrowStrictStatus, /IPA → українська транскрипція/u);
  assert.equal((await page.locator('#result-ukrainian').innerText()).trim(), 'ка',
    'Narrow Strict must display the Ukrainian rendering of its own Narrow IPA');
  assert.equal((await page.locator('#ukrainian-output-label').innerText()).trim(), 'Українська транскрипція');
  assert.equal(await page.locator('.ua-output-switch').isVisible(), false,
    'Narrow target output is the primary result, not a separate hidden candidate option');
  assert.equal(await page.locator('#ukrainian-copy-button').isVisible(), true,
    'Narrow Strict Ukrainian output must be copyable');
  assert.ok((await page.locator('#extended-ipa-narrow').innerText()).trim().length > 0,
    'Narrow Strict must render its own narrow IPA layer');

  await setResearchLevel(1);
  await page.locator('#source-input').fill('긁고');
  await page.waitForFunction(() => {
    const status = document.querySelector('#phonology-status-value')?.textContent || '';
    const ipa = document.querySelector('#result-ipa')?.textContent?.trim() || '';
    const output = document.querySelector('#result-ukrainian')?.textContent?.trim() || '';
    return status.includes('Kozak Kim Narrow v36') &&
      status.includes('IPA → українська транскрипція') &&
      status.includes('низьковпевнені fallback') &&
      ipa.length > 0 && output.length > 0;
  }, null, { timeout: 20000 });
  const narrowSoftStatus = (await page.locator('#phonology-status-value').innerText()).trim();
  assert.match(narrowSoftStatus, /Дослідницький режим · М’який рівень/u);
  assert.match(narrowSoftStatus, /Kozak Kim Narrow v36/u);
  assert.match(narrowSoftStatus, /низьковпевнені fallback/u,
    'Narrow Soft must disclose its source-phonology fallback status');
  assert.equal(await page.locator('#target-status-note').isVisible(), true,
    'Narrow Soft must disclose fallback status beside the Ukrainian transcription');
  assert.match(await page.locator('#target-status-value').innerText(), /нижчою впевненістю/u,
    'Narrow Soft target note must identify low-confidence fallback fragments');
  assert.ok((await page.locator('#result-ukrainian').innerText()).trim().length > 0,
    'Narrow Soft must display the Ukrainian adaptation of its Narrow IPA');
  assert.equal((await page.locator('#ukrainian-output-label').innerText()).trim(), 'Дослідницький результат',
    'Narrow Soft fallback remains a low-confidence research candidate, not an accepted transcription');
  assert.equal(await page.locator('#ukrainian-copy-button').isVisible(), true,
    'Narrow Soft Ukrainian output must be copyable');
  assert.equal(await page.locator('.ua-output-switch').isVisible(), false);
  assert.ok((await page.locator('#extended-ipa-narrow').innerText()).trim().length > 0,
    'Narrow Soft must render its own narrow IPA candidate set');
  const narrowSoftIpa = (await page.locator('#result-ipa').innerText()).trim();
  assert.doesNotMatch(narrowSoftIpa, /[가-힣ㄱ-ㅎㅏ-ㅣ]/u, 'Narrow IPA must not leak Hangul/Jamo');
  await page.locator('#mode-practical').check();

  // The Hanja data chunk must be loaded from the same-origin static build,
  // then produce a deterministic mixed-script result without an external API.
  const hanjaInput = '정부는 경제 발전을 연구한다.';
  await page.locator('#source-input').fill(hanjaInput);
  await page.waitForFunction(() => {
    const status = document.querySelector('#hanja-engine-status')?.textContent?.trim() || '';
    const output = document.querySelector('#result-hanja')?.textContent?.trim() || '';
    return status.startsWith('Локальний словник:') && output.includes('政府') && output.includes('經濟');
  }, null, { timeout: 45000 });
  const hanjaOutput = (await page.locator('#result-hanja').textContent()).trim();
  assert.equal(hanjaOutput, '政府는 經濟 發展을 硏究한다.',
    'the deployed deterministic dictionary must convert known Sino-Korean words and preserve Korean particles/endings');

  const longPassageStartedAt = Date.now();
  await page.locator('#source-input').fill(passage);

  try {
    await page.waitForFunction(() => {
      const results = document.querySelector('#results');
      const ukrainian = document.querySelector('#result-ukrainian')?.textContent?.trim() || '';
      const candidate = document.querySelector('#candidate-value')?.textContent?.trim() || '';
      const ipa = document.querySelector('#result-ipa')?.textContent?.trim() || '';
      return results && !results.hidden && ukrainian.length > 20 && candidate.length > 20 && ipa.length > 20;
    }, null, { timeout: 45000 });
  } catch (error) {
    const diagnostics = await page.evaluate(() => ({
      url: location.href,
      title: document.title,
      inputLength: document.querySelector('#source-input')?.value?.length ?? null,
      practicalChecked: document.querySelector('#mode-practical')?.checked ?? null,
      resultsHidden: document.querySelector('#results')?.hidden ?? null,
      ukrainianText: document.querySelector('#result-ukrainian')?.textContent?.trim().slice(0, 160) ?? null,
      candidateLength: document.querySelector('#candidate-value')?.textContent?.trim().length ?? null,
      candidateButtonDisabled: document.querySelector('#ua-candidate-button')?.disabled ?? null,
      candidateNoteHidden: document.querySelector('#candidate-note')?.hidden ?? null,
      ukrainianOutputLabel: document.querySelector('#ukrainian-output-label')?.textContent?.trim() ?? null,
      ipaLength: document.querySelector('#result-ipa')?.textContent?.trim().length ?? null,
      status: document.querySelector('#phonology-status-note')?.textContent?.trim() ?? null,
      targetStatus: document.querySelector('#target-status-note')?.textContent?.trim() ?? null,
      bodyExcerpt: document.body.innerText.slice(0, 1200),
      scriptUrls: [...document.scripts].map(script => script.src).filter(Boolean)
    }));
    console.error(JSON.stringify({ smokeFailure: error.message, pageErrors, diagnostics }, null, 2));
    throw error;
  }

  const longPassageElapsedMs = Date.now() - longPassageStartedAt;
  console.log(`INFO long-passage render: ${passage.length} chars completed in ${longPassageElapsedMs} ms`);

  const initialUkrainian = (await page.locator('#result-ukrainian').innerText()).trim();
  const candidate = (await page.locator('#candidate-value').innerText()).trim();
  const outputLabel = (await page.locator('#ukrainian-output-label').innerText()).trim();
  const ipa = (await page.locator('#result-ipa').innerText()).trim();
  const status = (await page.locator('#phonology-status-note').innerText()).trim();

  assert.ok(candidate.length > 100, 'long input should produce a substantial research candidate');
  assert.equal(await page.locator('#ua-candidate-button').isEnabled(), true,
    'candidate option must be enabled when the engine returns a candidate');
  assert.equal(initialUkrainian, 'Немає підтвердженого запису',
    'unconfirmed mode must not present a candidate as an accepted result');
  assert.equal(outputLabel, 'Українська транскрипція недоступна',
    'the primary-result label must disclose that no accepted Ukrainian output exists');
  assert.equal(await page.locator('#ukrainian-copy-button').isVisible(), false,
    'the primary-result copy action must not copy a neutral status as Ukrainian output');

  // The research option must display the candidate in the same visible output
  // field, not in a separate panel or hidden storage element.
  await page.locator('#ua-candidate-button').click();
  await page.waitForFunction(() => document.querySelector('#ukrainian-output-label')?.textContent?.trim() === 'Дослідницький результат');
  const candidateOutput = (await page.locator('#result-ukrainian').innerText()).trim();
  assert.equal(candidateOutput, candidate, 'research option must show the candidate in the main Ukrainian field');
  assert.equal(await page.locator('#candidate-note').isVisible(), true,
    'candidate caution must appear inline with the selected research result');
  assert.equal(await page.locator('#ukrainian-copy-button').isVisible(), true,
    'copy action must copy the selected research result');
  assert.equal(await page.locator('#candidate-panel').count(), 0,
    'obsolete standalone candidate panel must not exist');
  const targetStatus = (await page.locator('#target-status-note').innerText()).trim();
  assert.match(targetStatus, /Показано попередній кандидат, не підтверджений результат/u,
    'Ukrainian target status must disclose that the selected candidate is provisional');

  // Return to the unconfirmed option to ensure the accepted-result slot is neutral.
  await page.locator('#ua-unconfirmed-button').click();
  assert.equal((await page.locator('#result-ukrainian').innerText()).trim(), 'Немає підтвердженого запису');
  assert.equal(await page.locator('#ukrainian-copy-button').isVisible(), false);
  assert.ok(ipa.length > 100, 'long input should produce a substantial IPA result');
  assert.match(status, /g2pK ·/u, 'the live page must stay in the practical JavaScript-port mode');
  assert.deepEqual(pageErrors, [], 'the live page must not throw browser runtime errors');


  // The live region should communicate a useful result state/value, not only
  // a generic "processing complete" message.
  await page.waitForFunction(() => {
    const message = document.querySelector('#live-region')?.textContent || '';
    return message.includes('Обробку завершено') &&
      (message.includes('Достовірний варіант:') || message.includes('Дослідницький результат:') || message.includes('не підтверджено'));
  }, null, { timeout: 5000 });

  // Keep the home page explanation concise; detailed engine provenance belongs
  // to the researcher-facing methodology page.
  const modeDisclosure = page.locator('.mode-disclosure').filter({ hasText: 'Як працює звичайний режим' });
  assert.equal(await modeDisclosure.count(), 1, 'ordinary-mode disclosure must be selected unambiguously');
  assert.equal(await modeDisclosure.isVisible(), true, 'mode explanation must be available on demand');
  await modeDisclosure.locator('summary').click();
  assert.match(await modeDisclosure.innerText(), /Докладніше про рушій, джерела й обмеження/u,
    'home-page caveat must direct interested users to the methodology');

  // Simulate clipboard permission denial and verify the fallback selects the
  // intended field and gives visible, actionable feedback.
  await page.locator('[data-copy="ipa"]').click();
  const copyFeedback = page.locator('#copy-feedback');
  await copyFeedback.waitFor({ state: 'visible', timeout: 3000 });
  assert.match(await copyFeedback.innerText(), /Текст виділено.*Ctrl\+C/u,
    'clipboard denial must provide visible keyboard recovery guidance');
  const selectedText = await page.evaluate(() => window.getSelection()?.toString() || '');
  assert.equal(selectedText, ipa, 'clipboard fallback must select the exact intended output');

  // Verify each trace value has a mobile-visible field label, not merely a
  // desktop column heading that disappears at narrow widths.
  await page.locator('details.trace-panel.trace-disclosure').filter({ has: page.locator('#trace-list') }).locator('summary').click();
  await page.locator('#trace-list .trace-row').first().waitFor({ state: 'visible', timeout: 5000 });
  await page.setViewportSize({ width: 390, height: 844 });
  const mobileTrace = await page.evaluate(() => {
    const row = document.querySelector('#trace-list .trace-row');
    const field = row?.querySelector('[data-label]');
    return {
      label: field?.dataset.label || '',
      pseudo: field ? getComputedStyle(field, '::before').content : 'none',
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth
    };
  });
  assert.ok(mobileTrace.label.length > 0, 'mobile trace values must have field labels');
  assert.notEqual(mobileTrace.pseudo, 'none', 'mobile trace labels must be visibly rendered');
  assert.ok(mobileTrace.document <= mobileTrace.viewport,
    `mobile trace must not introduce horizontal overflow (${mobileTrace.document}px > ${mobileTrace.viewport}px)`);

  await page.setViewportSize({ width: 320, height: 740 });
  const narrowMobile = await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth,
    traceVisible: !document.querySelector('#trace-list')?.hidden,
    labelledFields: [...(document.querySelectorAll('#trace-list .trace-row [data-label]'))].every(field =>
      Boolean(field.dataset.label && getComputedStyle(field, '::before').content !== 'none'))
  }));
  assert.ok(narrowMobile.document <= narrowMobile.viewport,
    `320px layout must not introduce horizontal overflow (${narrowMobile.document}px > ${narrowMobile.viewport}px)`);
  assert.equal(narrowMobile.traceVisible, true, 'expanded trace must remain available at 320px');
  assert.equal(narrowMobile.labelledFields, true, 'all visible trace fields must retain mobile labels at 320px');

  // Check the methodology contents and one representative fragment on mobile.
  const systemUrl = new URL('system.html', baseUrl);
  systemUrl.searchParams.set('__smoke', String(Date.now()));
  await page.goto(systemUrl.toString(), { waitUntil: 'networkidle', timeout: 60000 });
  assert.match(await page.locator('body').innerText(), /JavaScript-порт(?:у)? g2pK/u,
    'technical engine provenance must remain available on the researcher-facing methodology page');
  const toc = page.locator('.methodology-toc');
  assert.equal(await toc.isVisible(), true, 'methodology contents must be visible');
  await toc.locator('a[href="#methodology-00a"]').click();
  await page.waitForFunction(() => location.hash === '#methodology-00a');
  assert.ok(await page.locator('#methodology-00a').isVisible(),
    'methodology contents links must navigate to real section anchors');

  const methodologyVisuals = await page.evaluate(() => {
    const luminance = (color) => {
      const values = color.match(/[\d.]+/g)?.slice(0, 3).map(Number);
      if (!values || values.length !== 3) return 0;
      const linear = values.map(value => {
        const channel = value / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
    };
    const contrast = (fg,bg) => {
      const a=luminance(fg),b=luminance(bg);
      return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
    };
    const tables=[...document.querySelectorAll('.decision-table table')];
    return {
      pageWidth:document.documentElement.scrollWidth,
      viewport:innerWidth,
      tables:tables.map((table,index)=>{
        const header=table.querySelector('thead th');
        const cell=table.querySelector('tbody td');
        const headerStyle=header&&getComputedStyle(header);
        const cellStyle=cell&&getComputedStyle(cell);
        return {
          index,
          headerContrast:headerStyle?contrast(headerStyle.color,headerStyle.backgroundColor):0,
          bodyContrast:cellStyle?contrast(cellStyle.color,cellStyle.backgroundColor):0,
          headerBackground:headerStyle?.backgroundColor,
          bodyBackground:cellStyle?.backgroundColor,
          rows:table.querySelectorAll('tbody tr').length
        };
      })
    };
  });
  assert.ok(methodologyVisuals.tables.length>0,'methodology page must expose its comparison tables');
  assert.ok(methodologyVisuals.pageWidth<=methodologyVisuals.viewport,
    `methodology must not cause page-level horizontal overflow: ${JSON.stringify(methodologyVisuals)}`);
  assert.ok(methodologyVisuals.tables.every(t=>t.headerContrast>=4.5 && t.bodyContrast>=4.5 && t.rows>0),
    `methodology table text must meet WCAG AA contrast: ${JSON.stringify(methodologyVisuals)}`);

  // Deep Playwright pass for the requested engine/adapter section, including
  // its direct hash URL, TOC keyboard activation, contrast and five widths.
  const engineSectionUrl=new URL('system.html#methodology-08',baseUrl);
  engineSectionUrl.searchParams.set('__engine_section_smoke',String(Date.now()));
  await page.goto(engineSectionUrl.toString(),{waitUntil:'networkidle',timeout:60000});
  const engineHeading=page.locator('#methodology-08');
  await engineHeading.waitFor({state:'visible',timeout:10000});
  assert.equal(await page.evaluate(()=>location.hash),'#methodology-08',
    'the public section URL must preserve the methodology-08 anchor');
  const engineSection=engineHeading.locator('xpath=ancestor::section[contains(concat(" ",normalize-space(@class)," ")," doc-section ")]');
  const engineText=(await engineSection.innerText()).trim();
  assert.match(engineText,/Практичний режим/u);
  assert.match(engineText,/Дослідницький режим/iu);
  assert.match(engineText,/g2pK 0\.9\.4/u);
  assert.match(engineText,/Kozak Kim Native/u);
  assert.match(engineText,/Native broad v2/u);
  assert.match(engineText,/Narrow v36/u);
  assert.match(engineText,/KoG2P 2019/u);
  assert.match(engineText,/лише в окремих офлайн-бенчмарках/u);
  assert.match(engineText,/Strict/u);
  assert.match(engineText,/Soft/u);
  assert.match(engineText,/найдовший зареєстрований збіг/u);
  assert.doesNotMatch(engineText,/У користувацькому сервісі працює авторський рушій Kozak Kim Native/u,
    'the methodology must not misidentify Native as the practical default engine');
  assert.equal(await engineSection.locator('[data-engine-path="practical"]').count(),1);
  assert.equal(await engineSection.locator('[data-engine-path="research"]').count(),1);
  assert.equal(await engineSection.locator('.engine-pipeline > li').count(),6);
  assert.equal(await engineSection.locator('.engine-profile').count(),2);
  assert.equal(await engineSection.locator('.engine-mode').count(),2);
  assert.equal(await engineSection.locator('.adapter-principles > li').count(),3);
  const fortisNarrowRow=page.locator('.decision-table tr').filter({hasText:'Narrow v36'}).filter({hasText:'[t͡ɕ͈]'});
  assert.equal(await fortisNarrowRow.count(),1,'the methodology must expose one selected Narrow fortis-affricate segment row');
  assert.match(await fortisNarrowRow.innerText(),/цць/u);
  assert.doesNotMatch(await fortisNarrowRow.innerText(),/цьць/u);

  const backToTop=page.getByRole('button',{name:'Повернутися на початок сторінки'});
  assert.equal(await backToTop.count(),1,'methodology page must expose one accessible return-to-top control');
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.waitForFunction(()=>window.scrollY===0);
  await page.waitForFunction(()=>document.querySelector('[data-back-to-top]')?.hidden===true);
  await page.evaluate(()=>window.scrollTo(0,900));
  await page.waitForFunction(()=>document.querySelector('[data-back-to-top]')?.hidden===false);
  await backToTop.click();
  await page.waitForFunction(()=>window.scrollY<4,null,{timeout:5000});

  const adapterTocLink=page.locator('.methodology-toc a[href="#engine-adapters"]');
  await adapterTocLink.focus();
  await page.keyboard.press('Enter');
  await page.waitForFunction(()=>location.hash==='#engine-adapters');
  assert.ok(await page.locator('#engine-adapters').isVisible(),
    'the contents link must navigate to the Ukrainian adapter subsection by keyboard');

  await page.goto(engineSectionUrl.toString(),{waitUntil:'networkidle',timeout:60000});
  const engineResponsive=[];
  for(const viewport of [
    {width:1440,height:1000},
    {width:1024,height:900},
    {width:768,height:1024},
    {width:390,height:844},
    {width:320,height:780}
  ]){
    await page.setViewportSize(viewport);
    const layout=await page.evaluate(()=>{
      const section=document.querySelector('#methodology-08')?.closest('section.doc-section');
      const grid=section?.querySelector('.engine-path-grid');
      const cards=[...(grid?.querySelectorAll(':scope > .engine-path')??[])];
      const box=element=>{const r=element.getBoundingClientRect();return{left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height};};
      const gridColumns=element=>element?getComputedStyle(element).gridTemplateColumns.split(' ').length:0;
      const luminance=color=>{
        const values=color.match(/[\d.]+/g)?.slice(0,3).map(Number);
        if(!values||values.length!==3)return 0;
        const linear=values.map(value=>{const channel=value/255;return channel<=.04045?channel/12.92:((channel+.055)/1.055)**2.4;});
        return .2126*linear[0]+.7152*linear[1]+.0722*linear[2];
      };
      const contrast=(fg,bg)=>{const a=luminance(fg),b=luminance(bg);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05);};
      const background=element=>{
        for(let node=element;node;node=node.parentElement){
          const color=getComputedStyle(node).backgroundColor;
          if(!color||color==='transparent')continue;
          const values=color.match(/[\d.]+/g);
          if(values?.length===4&&Number(values[3])===0)continue;
          return color;
        }
        return 'rgb(239, 237, 230)';
      };
      const selectors=[
        '.engine-section-lede','.engine-path-kicker','.engine-path-heading h3',
        '.engine-pipeline strong','.engine-pipeline li div span','.engine-path-note',
        '.engine-boundary-note','.engine-profile-index','.engine-profile h4',
        '.engine-profile-type','.engine-profile p:last-child','.engine-mode h4',
        '.engine-mode p','.adapter-example-label','.adapter-example-flow strong',
        '.adapter-example > p','.adapter-principles > li','.engine-section-outro'
      ];
      const contrastRows=selectors.flatMap(selector=>[...section.querySelectorAll(selector)].filter(el=>(el.innerText||'').trim()&&el.getClientRects().length).map(el=>{
        const fg=getComputedStyle(el).color,bg=background(el);
        return{selector,text:el.innerText.trim().slice(0,48),contrast:contrast(fg,bg),fg,bg};
      }));
      return{
        viewport:innerWidth,
        documentWidth:document.documentElement.scrollWidth,
        section:box(section),
        pathGrid:box(grid),
        pathColumns:gridColumns(grid),
        paths:cards.map(card=>({box:box(card),steps:card.querySelectorAll('.engine-pipeline > li').length})),
        profileColumns:gridColumns(section?.querySelector('.engine-profile-grid')),
        modeColumns:gridColumns(section?.querySelector('.engine-mode-grid')),
        adapterColumns:gridColumns(section?.querySelector('.adapter-principles')),
        profileCount:section?.querySelectorAll('.engine-profile').length??0,
        modeCount:section?.querySelectorAll('.engine-mode').length??0,
        adapterCount:section?.querySelectorAll('.adapter-principles > li').length??0,
        contrastRows
      };
    });
    assert.ok(layout.documentWidth<=viewport.width+1,
      `section 08 must not cause page-level horizontal overflow at ${viewport.width}px: ${JSON.stringify(layout)}`);
    assert.ok(layout.section.left>=0&&layout.section.right<=viewport.width+1,
      `section 08 must stay inside the viewport at ${viewport.width}px: ${JSON.stringify(layout.section)}`);
    assert.equal(layout.pathColumns,viewport.width<=760?1:2,
      `runtime paths must use the intended responsive grid at ${viewport.width}px: ${JSON.stringify(layout)}`);
    assert.equal(layout.paths.length,2);
    assert.ok(layout.paths.every(path=>path.steps===3&&path.box.width>0&&path.box.height>0));
    assert.equal(layout.profileColumns,viewport.width<=760?1:2);
    assert.equal(layout.modeColumns,viewport.width<=760?1:2);
    assert.equal(layout.adapterColumns,viewport.width<=560?1:viewport.width<=900?2:3);
    assert.equal(layout.profileCount,2);
    assert.equal(layout.modeCount,2);
    assert.equal(layout.adapterCount,3);
    assert.ok(layout.contrastRows.length>=20&&layout.contrastRows.every(row=>row.contrast>=4.5),
      `all visible section 08 text must meet WCAG AA contrast at ${viewport.width}px: ${JSON.stringify(layout.contrastRows.filter(row=>row.contrast<4.5))}`);
    engineResponsive.push({width:viewport.width,pathColumns:layout.pathColumns,profileColumns:layout.profileColumns,modeColumns:layout.modeColumns,adapterColumns:layout.adapterColumns,documentWidth:layout.documentWidth,contrastMinimum:Math.min(...layout.contrastRows.map(row=>row.contrast))});
  }
  assert.deepEqual(pageErrors, [], 'UX smoke must not introduce browser runtime errors');

  console.log('PASS methodology section 08 Playwright: direct anchor; keyboard TOC navigation; practical/research path separation; profile/mode/adapter hierarchy; WCAG AA contrast and no horizontal overflow at 1440, 1024, 768, 390 and 320px.');
  console.log(JSON.stringify({methodologyEngineSection:engineResponsive}));

  console.log('PASS live UX smoke: deterministic Hanja dictionary chunk and output; live result announcement; mode disclosure; clipboard-denial fallback; mobile trace labels at 390px and 320px; methodology navigation');

  console.log(`PASS live browser smoke: ${passage.length} Korean input characters; inline candidate ${candidate.length} chars; IPA ${ipa.length} chars; status=${status}`);
} finally {
  await browser.close();
}
