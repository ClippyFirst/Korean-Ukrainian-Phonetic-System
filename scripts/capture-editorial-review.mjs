import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {chromium} from 'playwright';

const baseUrl = process.env.EDITORIAL_REVIEW_URL ?? 'http://127.0.0.1:4173/';
const outputDir = 'artifacts/editorial-review';
await mkdir(outputDir, {recursive:true});

const viewports = [
  {name:'desktop', width:1440, height:1000, touch:false},
  {name:'laptop', width:1024, height:900, touch:false},
  {name:'tablet', width:768, height:1024, touch:true},
  {name:'mobile', width:390, height:844, touch:true},
  {name:'narrow-mobile', width:320, height:780, touch:true}
];

const browser = await chromium.launch({headless:true});
const failures = [];
try {
  for (const pageName of ['index.html','system.html']) {
    for (const viewport of viewports) {
      const page = await browser.newPage({
        viewport:{width:viewport.width,height:viewport.height},
        deviceScaleFactor:1,
        isMobile:viewport.touch,
        hasTouch:viewport.touch
      });
      const pageErrors = [];
      page.on('pageerror', error => pageErrors.push(error.message));
      await page.goto(new URL(pageName,baseUrl).href,{waitUntil:'networkidle'});
      await page.evaluate(()=>document.fonts.ready);
      if (pageName === 'index.html') {
        await page.locator('#source-input').fill('가');
        await page.locator('#results:not([hidden])').waitFor({state:'visible'});
        await page.locator('#result-ukrainian').waitFor({state:'visible'});
        const supportingDisclosure=page.locator('.supporting-results-disclosure');
        await supportingDisclosure.locator('summary').click();
        for(const id of ['panel-romanization','panel-hanja','panel-analysis']){
          if(!await page.locator('#'+id).isVisible()) failures.push(`index.html at ${viewport.name}: supporting result ${id} must remain available when its disclosure is opened`);
        }
        await page.screenshot({path:`${outputDir}/index-${viewport.name}-supporting-details-open.png`,fullPage:true});
        await supportingDisclosure.locator('summary').click();
        if(await page.locator('.long-text-example,#nikl-stress-example').count()) failures.push(`index.html at ${viewport.name}: long-corpus stress controls must stay out of the public workbench`);
        const practicalSwitchVisible=await page.locator('.ua-output-switch').isVisible();
        if(practicalSwitchVisible) failures.push(`index.html at ${viewport.name}: candidate switch should be hidden when no alternative Ukrainian candidate exists`);
        const practicalIpaLabel=(await page.locator('#ipa-output-label').innerText()).trim();
        if(practicalIpaLabel!=='Широкий IPA') failures.push(`index.html at ${viewport.name}: practical mode must label its broad IPA output accurately`);
        const practicalStatus=(await page.locator('#phonology-status-value').innerText()).trim();
        const inspectStatus=async (selector,forcedText)=>{
          const note=page.locator(selector);
          if(forcedText!==undefined){
            await note.evaluate((element,text)=>{
              element.hidden=false;
              const value=element.querySelector('[id$="-value"]');
              if(value)value.textContent=text;
            },forcedText);
          }
          return note.evaluate(element=>{
            const style=getComputedStyle(element);
            const value=element.querySelector('[id$="-value"]');
            const rect=element.getBoundingClientRect();
            const parent=element.parentElement.getBoundingClientRect();
            return {display:style.display,flexWrap:style.flexWrap,flexDirection:style.flexDirection,textAlign:style.textAlign,borderWidth:style.borderWidth,borderRadius:style.borderRadius,background:style.backgroundColor,width:rect.width,parentWidth:parent.width,valueFits:value?value.scrollWidth<=value.clientWidth+1:false,insideParent:rect.right<=parent.right+1};
          });
        };
        const statusPresentation=await inspectStatus('#phonology-status-note');
        if(!practicalStatus.includes('Звичайний режим')||!practicalStatus.includes('g2pK')){
          failures.push(`index.html at ${viewport.name}: practical result metadata must name the active mode and g2pK engine: ${practicalStatus}`);
        }
        const expectedDirection=viewport.width<=480?'column':'row';
        if(statusPresentation.display!=='flex'||statusPresentation.flexDirection!==expectedDirection||statusPresentation.flexWrap!=='wrap'||statusPresentation.textAlign!=='left'||statusPresentation.borderWidth!=='0px'||statusPresentation.borderRadius!=='0px'||statusPresentation.background!=='rgba(0, 0, 0, 0)'||!statusPresentation.valueFits||!statusPresentation.insideParent||statusPresentation.width>=statusPresentation.parentWidth){
          failures.push(`index.html at ${viewport.name}: pronunciation metadata must be compact, content-sized, borderless and responsive: ${JSON.stringify(statusPresentation)}`);
        }
        const targetStatusPresentation=await inspectStatus('#target-status-note','#target-status-value','Показано попередній кандидат, не підтверджений результат');
        if(targetStatusPresentation.display!=='flex'||targetStatusPresentation.flexDirection!==expectedDirection||targetStatusPresentation.flexWrap!=='wrap'||targetStatusPresentation.textAlign!=='left'||targetStatusPresentation.borderWidth!=='0px'||targetStatusPresentation.borderRadius!=='0px'||targetStatusPresentation.background!=='rgba(0, 0, 0, 0)'||!targetStatusPresentation.valueFits||!targetStatusPresentation.insideParent){
          failures.push(`index.html at ${viewport.name}: Ukrainian target status must be compact, content-sized, borderless and responsive: ${JSON.stringify(targetStatusPresentation)}`);
        }
        await page.locator('#target-status-note').evaluate(element=>{element.hidden=true;});

        // Capture the practical mode before switching engines. The former review
        // only captured the research state, so the default mode had no screenshot evidence.
        const practicalMode=page.locator('#mode-practical');
        const researchMode=page.locator('#mode-research');
        const researchOptions=page.locator('#research-options');
        if(!await practicalMode.isChecked() || !await researchOptions.evaluate(element=>element.hidden)){
          failures.push(`index.html at ${viewport.name}: practical mode must be selected and research controls hidden by default`);
        }
        await page.screenshot({path:`${outputDir}/index-${viewport.name}-mode-practical.png`,fullPage:true});

        await researchMode.check();
        if(!await researchMode.isChecked() || await researchOptions.evaluate(element=>element.hidden)){
          failures.push(`index.html at ${viewport.name}: research mode selection must reveal its controls`);
        }
        const technicalDetails=page.locator('#panel-extended-ipa .extended-ipa-details');
        await technicalDetails.waitFor({state:'visible'});
        if(await technicalDetails.evaluate(element=>element.open)) failures.push(`index.html at ${viewport.name}: technical IPA details should start collapsed`);
        await technicalDetails.locator('summary').first().click();
        if(!await page.locator('#extended-ipa-broad').isVisible() || !await page.locator('#extended-ipa-narrow').isVisible()){
          failures.push(`index.html at ${viewport.name}: technical IPA layers must remain available in the detail panel`);
        }
        await page.screenshot({path:`${outputDir}/index-${viewport.name}-research-technical-details-open.png`,fullPage:true});
        await technicalDetails.locator('summary').first().click();
        const levelChoices=page.locator('input[name="morphology-level"]');
        await levelChoices.first().waitFor({state:'visible'});
        const expectedLevels=['Строгий','М’який'];
        const levelGuidance=[];
        const setResearchEngine=async value=>page.locator(`input[name="research-engine"][value="${value}"]`).check();
        const engineChoiceLayout=await page.locator('.research-engine-choices').evaluate(element=>({columns:getComputedStyle(element).gridTemplateColumns.split(' ').length,count:element.querySelectorAll('.research-engine-option').length,nativeChecked:element.querySelector('#research-engine-native')?.checked??false}));
        const expectedEngineColumns=viewport.width<=560?1:2;
        if(engineChoiceLayout.columns!==expectedEngineColumns||engineChoiceLayout.count!==2||!engineChoiceLayout.nativeChecked){
          failures.push(`index.html at ${viewport.name}: Native/Narrow engine cards must be visible, mutually exclusive and responsive: ${JSON.stringify(engineChoiceLayout)}`);
        }
        for(const profile of [
          {value:'native',label:'ClippyFirst Native',engineHint:'Козак Кім'},
          {value:'narrow-v36',label:'ClippyFirst Narrow v36',engineHint:'IPA → українська транскрипція'}
        ]){
          await setResearchEngine(profile.value);
          const expectedIpaLabel=profile.value==='narrow-v36'?'Вузький IPA':'Широкий IPA';
          const activeIpaLabel=(await page.locator('#ipa-output-label').innerText()).trim();
          if(activeIpaLabel!==expectedIpaLabel) failures.push(`index.html at ${viewport.name}: ${profile.label} must label its IPA layer as ${expectedIpaLabel}, got ${activeIpaLabel}`);
          for(let level=0;level<expectedLevels.length;level++){
            const control=page.locator(level===0?'#morphology-strict':'#morphology-soft');
            await control.check();
            const label=(await page.locator('#morphology-level-value').textContent()).trim();
            const guidance=(await page.locator('#morphology-level-guidance').innerText()).trim();
            const selected=await control.isChecked();
            const modeStatus=(await page.locator('#phonology-status-value').innerText()).trim();
            if(label!==expectedLevels[level]||!selected||!guidance){
              failures.push(`index.html at ${viewport.name}: Strict/Soft radio choice ${level} is not synchronized with its accessible description: ${JSON.stringify({label,selected,guidance})}`);
            }
            if(!modeStatus.includes(`Дослідницький режим · ${expectedLevels[level]} рівень`)||!modeStatus.includes(profile.label)||!modeStatus.includes(profile.engineHint)){
              failures.push(`index.html at ${viewport.name}: result metadata does not identify the active research level and profile ${profile.label}: ${modeStatus}`);
            }
            if(profile.value==='narrow-v36'){
              const narrowOutput=(await page.locator('#result-ukrainian').innerText()).trim();
              const copyDisabled=await page.locator('#ukrainian-copy-button').isDisabled();
              const technicalDetailsVisible=await page.locator('#panel-extended-ipa .extended-ipa-details').isVisible();
              if(narrowOutput!=='ка'||copyDisabled||!technicalDetailsVisible){
                failures.push(`index.html at ${viewport.name}: Narrow v36 must expose its IPA-derived Ukrainian output, keep it copyable, and retain collapsed technical IPA details: ${JSON.stringify({narrowOutput,copyDisabled,technicalDetailsVisible})}`);
              }
            }
            levelGuidance.push({profile:profile.value,label,selected,guidance,modeStatus});
            await page.screenshot({path:`${outputDir}/index-${viewport.name}-research-${profile.value}-${level}.png`,fullPage:true});
          }
        }
        await setResearchEngine('native');
        await page.locator('#morphology-soft').check();
        await page.locator('.trace-disclosure').last().locator('summary').click();
      }

      const visualContracts = await page.evaluate(pageName => {
        const ukrainian = pageName === 'index.html' ? document.querySelector('#result-ukrainian') : document.querySelector('.specimen-flow .specimen-ua');
        const specimen = document.querySelector('.specimen-flow .specimen-ua');
        const surface = selector => {
          const element=document.querySelector(selector);
          return element ? getComputedStyle(element).backgroundColor : null;
        };
        return {
          siteTypography: {
            bodyFontFamily:getComputedStyle(document.body).fontFamily,
            inputFontFamily:document.querySelector('#source-input') ? getComputedStyle(document.querySelector('#source-input')).fontFamily : null
          },
          ukrainianTypography: ukrainian ? {
            fontFamily:getComputedStyle(ukrainian).fontFamily,
            fontWeight:getComputedStyle(ukrainian).fontWeight,
            fontSynthesis:getComputedStyle(ukrainian).fontSynthesis,
            fontLoaded:document.fonts.check('400 16px "Noto Sans Ukrainian"','АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯабвгґдеєжзиіїйклмнопрстуфхцчшщьюя')
          } : null,
          specimenTypography: specimen ? {
            fontFamily:getComputedStyle(specimen).fontFamily,
            fontWeight:getComputedStyle(specimen).fontWeight,
            fontSynthesis:getComputedStyle(specimen).fontSynthesis
          } : null,
          surfaceMaterials: {
            workbench:surface('.workbench'),
            input:surface('.input-shell'),
            modes:surface('.mode-fieldset'),
            answer:surface('.result-card:first-child'),
            methodology:surface('.methodology-toc')
          }
        };
      },pageName);
      const expectedPaper='rgb(250, 249, 244)';
      const expectedBright='rgb(255, 254, 250)';
      const expectedSoft='rgb(233, 229, 220)';
      const expectedSurfaces=pageName==='index.html'
        ? {workbench:expectedPaper,input:expectedBright,modes:expectedSoft,answer:expectedPaper}
        : {methodology:expectedPaper};
      for(const [surface,expected] of Object.entries(expectedSurfaces)){
        if(visualContracts.surfaceMaterials[surface]!==expected){
          failures.push(`${pageName} at ${viewport.name}: ${surface} surface is not using the shared paper palette: ${JSON.stringify(visualContracts.surfaceMaterials)}`);
        }
      }
      const bodyFont=visualContracts.siteTypography.bodyFontFamily;
      const inputFont=visualContracts.siteTypography.inputFontFamily;
      if(!bodyFont.startsWith('"Noto Sans Ukrainian"') || (pageName==='index.html' && !inputFont.startsWith('"Noto Sans Ukrainian"'))){
        failures.push(`${pageName} at ${viewport.name}: Ukrainian text does not prefer the bundled Cyrillic font across site surfaces: ${JSON.stringify(visualContracts.siteTypography)}`);
      }
      for(const [label,typography] of [['Ukrainian output',visualContracts.ukrainianTypography],['Ukrainian hero specimen',visualContracts.specimenTypography]]){
        if(!typography || !typography.fontFamily.includes('Noto Sans Ukrainian') || typography.fontWeight!=='400' || typography.fontSynthesis!=='none' || !visualContracts.ukrainianTypography?.fontLoaded){
          failures.push(`${pageName} at ${viewport.name}: ${label} did not load the bundled regular Cyrillic font: ${JSON.stringify(visualContracts)}`);
        }
      }
      const metrics = await page.evaluate(({expectedWidth,pageName}) => {
        const visible = selector => [...document.querySelectorAll(selector)]
          .filter(el => {
            const rect=el.getBoundingClientRect();
            const style=getComputedStyle(el);
            return rect.width>0 && rect.height>0 && style.visibility!=='hidden' && style.display!=='none';
          });
        const touchControls = visible('button, summary, .site-nav a, .morphology-choice');
        return {
          requestedWidth:expectedWidth,
          viewportWidth:innerWidth,
          screenWidth:screen.width,
          documentClientWidth:document.documentElement.clientWidth,
          visualViewportWidth:visualViewport?.width ?? null,
          devicePixelRatio,
          viewportMeta:document.querySelector('meta[name="viewport"]')?.content ?? null,
          bodyStyle:{width:getComputedStyle(document.body).width,minWidth:getComputedStyle(document.body).minWidth},
          wideElements:[...document.querySelectorAll('body *')].map(el=>{
            const rect=el.getBoundingClientRect();
            const style=getComputedStyle(el);
            return {tag:el.tagName,id:el.id,className:typeof el.className==='string'?el.className:'',width:Math.round(rect.width),right:Math.round(rect.right),clientWidth:el.clientWidth,scrollWidth:el.scrollWidth,minWidth:style.minWidth,position:style.position,overflowX:style.overflowX,text:(el.innerText||'').trim().slice(0,70)};
          }).filter(el=>el.width>expectedWidth+1||el.right>expectedWidth+1||el.scrollWidth>el.clientWidth+1).sort((a,b)=>b.width-a.width).slice(0,16),
          documentWidth:document.documentElement.scrollWidth,
          bodyWidth:document.body.scrollWidth,
          headerPatchwork:(()=>{
            const band=document.querySelector('.jogakbo-band');
            const rect=band?.getBoundingClientRect();
            const style=band?getComputedStyle(band):null;
            return {visible:Boolean(band&&rect.width>0&&rect.height>0&&style.display!=='none'&&style.visibility!=='hidden'),insideHeader:Boolean(band?.closest('header.site-header')),patchCount:band?.querySelectorAll('.jogakbo-patch').length??0,width:Math.round(rect?.width??0),height:Math.round(rect?.height??0)};
          })(),
          moduleGuidance:pageName==='index.html'?{
            inputVisible:visible('#input-module-guidance').length===1,
            outputVisible:visible('#output-module-guidance').length===1,
            inputTop:document.querySelector('#input-module-guidance')?.getBoundingClientRect().top??null,
            outputTop:document.querySelector('#output-module-guidance')?.getBoundingClientRect().top??null
          }:null,
          methodologyGuideVisible:pageName==='system.html'?visible('#methodology-reading-guide').length===1:null,
          methodologySizing:pageName==='system.html'?{
            content:(()=>{
              const element=document.querySelector('.doc-content');
              const rect=element.getBoundingClientRect();
              return {left:Math.round(rect.left),right:Math.round(rect.right),width:Math.round(rect.width),paragraphMaxWidthPx:parseFloat(getComputedStyle(element.querySelector(':scope > p')).maxWidth)};
            })(),
            tables:visible('.doc-content .decision-table').map(element=>{
              const rect=element.getBoundingClientRect();
              const table=element.querySelector(':scope > table');
              const style=getComputedStyle(element);
              return {width:Math.round(rect.width),right:Math.round(rect.right),clientWidth:element.clientWidth,scrollWidth:element.scrollWidth,overflowX:style.overflowX,tableMinWidth:table?getComputedStyle(table).minWidth:null,scrollable:element.scrollWidth>element.clientWidth+1};
            })
          }:null,
          modeOptionContrast:pageName==='index.html'?[...document.querySelectorAll('.mode-option')].map(label=>{
            const luminance=color=>{
              const values=color.match(/[\d.]+/gu)?.slice(0,3).map(Number)??[0,0,0];
              const linear=values.map(value=>{const channel=value/255;return channel<=.04045?channel/12.92:((channel+.055)/1.055)**2.4});
              return .2126*linear[0]+.7152*linear[1]+.0722*linear[2];
            };
            const ratio=(foreground,background)=>{
              const values=[luminance(foreground),luminance(background)].sort((a,b)=>b-a);
              return Number(((values[0]+.05)/(values[1]+.05)).toFixed(2));
            };
            const background=getComputedStyle(label).backgroundColor;
            const parentBackground=getComputedStyle(label.closest('fieldset')).backgroundColor;
            const effectiveBackground=background.includes(', 0)')||background==='transparent'?parentBackground:background;
            return {label:label.querySelector('strong')?.innerText??'',strongColor:getComputedStyle(label.querySelector('strong')).color,detailColor:getComputedStyle(label.querySelector('em')).color,strong:ratio(getComputedStyle(label.querySelector('strong')).color,effectiveBackground),detail:ratio(getComputedStyle(label.querySelector('em')).color,effectiveBackground),background:effectiveBackground};
          }):null,
          heading:document.querySelector('h1')?.innerText ?? '',
          controls:touchControls.map(el => {
            const rect=el.getBoundingClientRect();
            return {label:(el.innerText||el.getAttribute('aria-label')||el.tagName).trim().slice(0,60),width:Math.round(rect.width),height:Math.round(rect.height)};
          }),
          flowChecks:['.hero','.workspace-layout','.result-grid','.methodology-toc','.doc-section','.system-intro','.methodology-reading-guide','.methodology-reading-steps','.specimen-flow','.layers','.rule-grid','.limits','.compare-strip','.decision-table','.table-row','.trace-list','.trace-row','.evidence-list','.vowel-grid','.action-cell'].map(selector=>{
            const el=document.querySelector(selector);
            if(!el)return {selector,exists:false};
            const style=getComputedStyle(el);
            const children=[...el.children].map(child=>child.getBoundingClientRect());
            const verticallyStacked=children.every((rect,index)=>index===0||rect.top>=children[index-1].bottom-2);
            return {selector,exists:true,display:style.display,flexDirection:style.flexDirection,verticallyStacked,childCount:children.length};
          }),
          objectChromeCount:document.querySelectorAll('.specimen-top,.specimen-bottom,.method-line,.result-meta,.table-head,.doc-label,.status-chip,.trace-summary-index,.trace-summary-mark').length,
          methodologyTocGroups:pageName==='system.html'?document.querySelectorAll('.methodology-toc-group').length:null,
          methodologyTocLinks:pageName==='system.html'?document.querySelectorAll('.methodology-toc-group a').length:null,
          targetStatusInsidePrimary:pageName==='index.html'?Boolean(document.querySelector('#panel-ukrainian')?.contains(document.querySelector('#target-status-note'))):null,
          phonologyProvenanceInsideIpa:pageName==='index.html'?Boolean(document.querySelector('#panel-ipa')?.contains(document.querySelector('#phonology-status-note'))):null,
          primaryResultGridChildrenAreCards:pageName==='index.html'?[...(document.querySelector('.result-grid:not(.supporting-result-grid)')?.children??[])].every(el=>el.matches('.result-card')):null,
          primaryResultGridCardCount:pageName==='index.html'?document.querySelectorAll('.result-grid:not(.supporting-result-grid) > .result-card').length:null,
          supportingResultGridChildrenAreCards:pageName==='index.html'?[...(document.querySelector('.supporting-result-grid')?.children??[])].every(el=>el.matches('.result-card')):null,
          supportingResultGridCardCount:pageName==='index.html'?document.querySelectorAll('.supporting-result-grid > .result-card').length:null,
          supportingResultsCollapsed:pageName==='index.html'?document.querySelector('.supporting-results-disclosure')?.open===false:null,
          taskOrder:pageName==='index.html'?['#source-input','#input-module-guidance','#transliteration-mode','#output-module-guidance','#panel-ukrainian','#panel-ipa','#panel-romanization'].map(selector=>{
            const el=document.querySelector(selector);
            return el?{selector,top:Math.round(el.getBoundingClientRect().top)}:{selector,top:null};
          }):['.hero-copy','.specimen-flow','.system-intro','.methodology-reading-guide','.methodology-toc','.doc-section'].map(selector=>{
            const el=document.querySelector(selector);
            return el?{selector,top:Math.round(el.getBoundingClientRect().top)}:{selector,top:null};
          })
        };
      }, {expectedWidth:viewport.width,pageName});
      const specimenGeometry=await page.evaluate(()=>{
        const cards=[...(document.querySelector('.specimen-flow')?.children??[])];
        const rects=cards.map(card=>card.getBoundingClientRect());
        const overlaps=[];
        for(let i=0;i<rects.length;i++)for(let j=i+1;j<rects.length;j++){
          const a=rects[i],b=rects[j];
          if(a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1)overlaps.push([i,j]);
        }
        const textInside=cards.every(card=>{
          const outer=card.getBoundingClientRect();
          return [...card.querySelectorAll('.specimen-label,.specimen-value')].every(node=>{
            const inner=node.getBoundingClientRect();
            return inner.width>0&&inner.height>0&&inner.left>=outer.left-1&&inner.right<=outer.right+1&&inner.top>=outer.top-1&&inner.bottom<=outer.bottom+1;
          });
        });
        return {cardCount:cards.length,overlaps,textInside};
      });
      if(specimenGeometry.cardCount!==3||specimenGeometry.overlaps.length||!specimenGeometry.textInside){
        failures.push(`${pageName} at ${viewport.name}: specimen cards or their text overlap/escape their patches: ${JSON.stringify(specimenGeometry)}`);
      }


      const researchUi = pageName==='index.html'?await page.evaluate(()=>{
        const list=document.querySelector('#trace-list');
        const style=list?getComputedStyle(list):null;
        const row=list?.querySelector('.trace-row');
        const choices=[...document.querySelectorAll('input[name="morphology-level"]')];
        const selected=choices.find(control=>control.checked);
        const technicalDetails=document.querySelector('#panel-extended-ipa .extended-ipa-details');
        return {researchVisible:!document.querySelector('#research-options')?.hidden,technicalDetailsCollapsed:technicalDetails?.open===false,radioChoiceCount:choices.length,selectedLevel:selected?.value??null,selectedLabel:document.querySelector('#morphology-level-value')?.textContent?.trim()??null,gridDisplay:style?.display??null,gridColumns:style?.gridTemplateColumns?.split(' ').length??0,rowDisplay:row?getComputedStyle(row).display:null,rowCount:list?.querySelectorAll('.trace-row').length??0};
      }):null;
      if(pageName==='index.html'&&(!researchUi.researchVisible||!researchUi.technicalDetailsCollapsed||researchUi.radioChoiceCount!==2||researchUi.selectedLevel!=='1'||researchUi.selectedLabel!=='М’який'||researchUi.gridDisplay!=='grid'||researchUi.gridColumns<1||researchUi.rowDisplay!=='grid')){
        failures.push(`${pageName} at ${viewport.name}: Strict/Soft radio controls or compact syllable trace are not rendered as a responsive research UI: ${JSON.stringify(researchUi)}`);
      }
      const file = `${outputDir}/${pageName.replace('.html','')}-${viewport.name}.png`;
      await page.screenshot({path:file,fullPage:true,animations:'disabled'});
      if(pageName==='index.html'&&viewport.name==='desktop'){
        const ukrainianResult=page.locator('#result-ukrainian');
        const originalResult=await ukrainianResult.textContent();
        await ukrainianResult.evaluate(element=>{element.textContent='АаЕеЄєИиІіЇїОоУуЮюЯя';});
        await page.screenshot({path:`${outputDir}/ukrainian-vowel-specimen.png`,fullPage:true,animations:'disabled'});
        await ukrainianResult.evaluate((element,value)=>{element.textContent=value;},originalResult);
      }
      await page.keyboard.press('Tab');
      const focusStyle = await page.evaluate(() => {
        const active=document.activeElement;
        const style=getComputedStyle(active);
        return {
          outlineStyle:style.outlineStyle,
          outlineWidth:parseFloat(style.outlineWidth),
          outlineColor:style.outlineColor,
          inWorkbench:Boolean(active.closest('.workbench'))
        };
      });
      const expectedFocusColor=focusStyle.inWorkbench?'rgb(215, 193, 138)':'rgb(73, 100, 119)';
      if (focusStyle.outlineStyle === 'none' || focusStyle.outlineWidth < 2 || focusStyle.outlineColor !== expectedFocusColor) {
        failures.push(`${pageName} at ${viewport.name}: keyboard focus does not match the high-contrast context token: ${JSON.stringify(focusStyle)}`);
      }
      await page.emulateMedia({reducedMotion:'reduce'});
      const reducedMotion = await page.evaluate(() => {
        const value=getComputedStyle(document.querySelector('.site-nav a')).transitionDuration;
        return value.split(',').every(part => parseFloat(part) <= 0.00002);
      });
      if (!reducedMotion) failures.push(`${pageName} at ${viewport.name}: reduced-motion preference does not suppress control transitions`);
      const prefix = `${pageName} at ${viewport.name} (${viewport.width}×${viewport.height})`;
      if (!metrics.headerPatchwork.visible || !metrics.headerPatchwork.insideHeader || metrics.headerPatchwork.patchCount !== 8) {
        failures.push(prefix + ': jogakbo patchwork must render as eight decorative pieces inside the header only: ' + JSON.stringify(metrics.headerPatchwork));
      }
      if (pageName === 'index.html' && (!metrics.moduleGuidance.inputVisible || !metrics.moduleGuidance.outputVisible || metrics.moduleGuidance.outputTop <= metrics.moduleGuidance.inputTop)) {
        failures.push(prefix + ': input/output guidance modules are missing or not in vertical order: ' + JSON.stringify(metrics.moduleGuidance));
      }
      if(pageName==='system.html'){
        const sizing=metrics.methodologySizing;
        if(sizing.content.left<0||sizing.content.right>viewport.width+1||sizing.content.width<viewport.width*.7||(sizing.content.paragraphMaxWidthPx<500||sizing.content.paragraphMaxWidthPx>750)){
          failures.push(prefix+': methodology reading column or prose measure is incorrectly sized: '+JSON.stringify(sizing.content));
        }
        const invalidTables=sizing.tables.filter(table=>table.overflowX!=='auto'||table.width>viewport.width+1||table.right>viewport.width+1);
        if(!sizing.tables.length||invalidTables.length){
          failures.push(prefix+': methodology tables must stay within the page and expose horizontal scrolling: '+JSON.stringify(invalidTables.slice(0,8)));
        }
        if(viewport.width<=900&&!sizing.tables.some(table=>table.scrollable)){
          failures.push(prefix+': narrow methodology view must keep wide comparison tables scrollable rather than compressing or clipping them');
        }
      }
      if (pageName === 'system.html' && !metrics.methodologyGuideVisible) {
        failures.push(prefix + ': methodology reading guide is not visible');
      }
      if (pageName === 'system.html' && (metrics.methodologyTocGroups !== 5 || metrics.methodologyTocLinks !== 15)) {
        failures.push(prefix + ': methodology contents must show five topic groups and all 15 section links: ' + JSON.stringify({groups:metrics.methodologyTocGroups,links:metrics.methodologyTocLinks}));
      }
      if (pageName === 'index.html' && metrics.modeOptionContrast.some(item=>item.strong<4.5||item.detail<4.5)) {
        failures.push(prefix + ': mode option text must meet WCAG AA against its rendered surface: ' + JSON.stringify(metrics.modeOptionContrast));
      }

      if (metrics.viewportWidth > viewport.width + 1) {
        failures.push(`${pageName} at ${viewport.name}: layout viewport expanded beyond requested width ${viewport.width}: ${JSON.stringify(metrics.wideElements)}`);
      }
      if (metrics.documentWidth > metrics.viewportWidth + 1 || metrics.bodyWidth > metrics.viewportWidth + 1) {
        failures.push(`${prefix}: horizontal overflow document=${metrics.documentWidth}, body=${metrics.bodyWidth}`);
      }
      if (viewport.touch) {
        for (const control of metrics.controls) {
          if (control.height < 44 || control.width < 24) {
            failures.push(`${prefix}: touch target below 44px height / 24px width: ${JSON.stringify(control)}`);
          }
        }
      }
      const flow = Object.fromEntries(metrics.flowChecks.map(check=>[check.selector,check]));
      if (pageName === 'index.html') {
        const workspace = flow['.workspace-layout'];
        if (!workspace?.exists || !workspace.verticallyStacked || workspace.childCount !== 2) {
          failures.push(`${prefix}: input and answer windows are not stacked in source order: ${JSON.stringify(workspace)}`);
        }
        if (!metrics.targetStatusInsidePrimary || !metrics.phonologyProvenanceInsideIpa ||
            !metrics.primaryResultGridChildrenAreCards || metrics.primaryResultGridCardCount !== 2 ||
            !metrics.supportingResultGridChildrenAreCards || metrics.supportingResultGridCardCount !== 3 ||
            !metrics.supportingResultsCollapsed) {
          failures.push(`${prefix}: primary result grid must contain Ukrainian + IPA only; RR/Hanja/analysis must remain in a collapsed disclosure: ${JSON.stringify({targetStatusInsidePrimary:metrics.targetStatusInsidePrimary,phonologyProvenanceInsideIpa:metrics.phonologyProvenanceInsideIpa,primaryCards:metrics.primaryResultGridCardCount,supportingCards:metrics.supportingResultGridCardCount,supportingResultsCollapsed:metrics.supportingResultsCollapsed})}`);
        }
      }
      if (viewport.width >= 980) {
        const hero = flow['.hero'];
        const specimen = flow['.specimen-flow'];
        if (hero?.display !== 'grid' || hero.childCount !== 2) failures.push(`${prefix}: editorial hero composition was lost: ${JSON.stringify(hero)}`);
        if (specimen?.display !== 'grid' || specimen.childCount !== 3) failures.push(`${prefix}: three-part specimen composition was lost: ${JSON.stringify(specimen)}`);
        if (pageName === 'index.html' && flow['.result-grid']?.display !== 'grid') failures.push(`${prefix}: result detail grid was flattened: ${JSON.stringify(flow['.result-grid'])}`);
        if (pageName === 'system.html' && flow['.methodology-toc']?.display !== 'grid') failures.push(`${prefix}: methodology index composition was flattened: ${JSON.stringify(flow['.methodology-toc'])}`);
      }
      if (metrics.objectChromeCount !== 0) failures.push(`${prefix}: object-level header/footer chrome remains (${metrics.objectChromeCount} elements)`);
      const orderTops=metrics.taskOrder.map(item=>item.top);
      if (orderTops.some(value=>value===null) || orderTops.some((value,index)=>index>0&&value<orderTops[index-1]-2)) {
        failures.push(`${prefix}: content order is not top-to-bottom: ${JSON.stringify(metrics.taskOrder)}`);
      }
      if (pageErrors.length) failures.push(`${prefix}: page errors: ${pageErrors.join('; ')}`);
      console.log(JSON.stringify({page:pageName,viewport:viewport.name,...metrics,visualContracts,researchUi,screenshot:file}));
      await page.close();
    }
  }
} finally {
  await browser.close();
}

assert.deepEqual(failures,[],failures.join('\n'));
console.log('Editorial browser review passed: 10 page/viewport combinations plus practical, both research profiles and both Strict/Soft choices at five widths.');
