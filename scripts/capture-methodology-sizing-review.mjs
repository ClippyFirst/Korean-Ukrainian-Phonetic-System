import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const baseUrl=process.env.EDITORIAL_REVIEW_URL??'http://127.0.0.1:4173/';
const viewports=[
  {name:'desktop',width:1440,height:1000},
  {name:'laptop',width:1024,height:900},
  {name:'tablet',width:768,height:1024},
  {name:'mobile',width:390,height:844},
  {name:'narrow-mobile',width:320,height:780}
];

const browser=await chromium.launch({headless:true});
try{
  for(const viewport of viewports){
    const page=await browser.newPage({viewport:{width:viewport.width,height:viewport.height}});
    await page.goto(new URL('system.html',baseUrl).href,{waitUntil:'networkidle'});
    await page.evaluate(()=>document.fonts.ready);
    const sizing=await page.evaluate(()=>{
      const content=document.querySelector('.doc-content');
      const contentRect=content.getBoundingClientRect();
      const paragraph=content.querySelector(':scope > p');
      const visible=selector=>[...document.querySelectorAll(selector)].filter(element=>{
        const rect=element.getBoundingClientRect();
        const style=getComputedStyle(element);
        return rect.width>0&&rect.height>0&&style.display!=='none'&&style.visibility!=='hidden';
      });
      return {
        viewportWidth:innerWidth,
        heroHeight:document.querySelector('.hero').getBoundingClientRect().height,
        documentWidth:document.documentElement.scrollWidth,
        bodyWidth:document.body.scrollWidth,
        content:{left:contentRect.left,right:contentRect.right,width:contentRect.width,paragraphMaxWidthPx:parseFloat(getComputedStyle(paragraph).maxWidth)},
        tocColumns:getComputedStyle(document.querySelector('.methodology-toc')).gridTemplateColumns.split(' ').length,
        layerColumns:getComputedStyle(document.querySelector('.doc-section .layers')).gridTemplateColumns.split(' ').length,
        engineSection:(()=>{
          const heading=document.querySelector('#methodology-08');
          const section=heading?.closest('section.doc-section');
          const paths=section?.querySelector('.engine-path-grid');
          const cards=[...(paths?.querySelectorAll(':scope > .engine-path')??[])];
          const rect=element=>{if(!element)return null;const r=element.getBoundingClientRect();return{left:r.left,right:r.right,width:r.width,top:r.top,bottom:r.bottom,height:r.height};};
          const cardRects=cards.map(rect);
          const overlaps=[];
          for(let i=0;i<cardRects.length;i++)for(let j=i+1;j<cardRects.length;j++){
            const a=cardRects[i],b=cardRects[j];
            if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2)overlaps.push([i,j]);
          }
          return {
            exists:Boolean(section&&heading),
            section:rect(section),
            heading:heading?.innerText.trim()??'',
            pathCount:cards.length,
            pathColumns:paths?getComputedStyle(paths).gridTemplateColumns.split(' ').length:0,
            pathSteps:cards.map(card=>card.querySelectorAll('.engine-pipeline>li').length),
            pathRects:cardRects,
            pathOverlaps:overlaps,
            profileCount:section?.querySelectorAll('.engine-profile-grid>.engine-profile').length??0,
            profileColumns:section?getComputedStyle(section.querySelector('.engine-profile-grid')).gridTemplateColumns.split(' ').length:0,
            modeCount:section?.querySelectorAll('.engine-mode-grid>.engine-mode').length??0,
            modeColumns:section?getComputedStyle(section.querySelector('.engine-mode-grid')).gridTemplateColumns.split(' ').length:0,
            adapterCount:section?.querySelectorAll('.adapter-principles>li').length??0,
            adapterColumns:section?getComputedStyle(section.querySelector('.adapter-principles')).gridTemplateColumns.split(' ').length:0
          };
        })(),
        grids:visible('.doc-content > .rule-grid, .doc-content > .limits').map(element=>{
          const rect=element.getBoundingClientRect();
          return {left:rect.left,width:rect.width,right:rect.right,parentWidth:element.parentElement.getBoundingClientRect().width,paddingLeft:getComputedStyle(element).paddingLeft,listStyle:getComputedStyle(element).listStyleType,firstChildLeft:element.querySelector('li')?.getBoundingClientRect().left??null};
        }),
        gridCollisions:visible('.doc-content .layers, .doc-content .rule-grid, .doc-content .limits, .doc-content .compare-strip').flatMap(container=>{
          const children=[...container.children].filter(child=>{const rect=child.getBoundingClientRect();return rect.width>0&&rect.height>0;});
          const collisions=[];
          for(let i=0;i<children.length;i++)for(let j=i+1;j<children.length;j++){
            const a=children[i].getBoundingClientRect(),b=children[j].getBoundingClientRect();
            const overlapX=Math.min(a.right,b.right)-Math.max(a.left,b.left);
            const overlapY=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
            if(overlapX>2&&overlapY>2)collisions.push({container:container.className,first:children[i].innerText?.slice(0,60),second:children[j].innerText?.slice(0,60),overlapX,overlapY});
          }
          return collisions;
        }),
        nestedGeometry:(()=>{
          const root=content;
          const visible=element=>{
            const rect=element.getBoundingClientRect(),style=getComputedStyle(element);
            return rect.width>0&&rect.height>0&&style.display!=='none'&&style.visibility!=='hidden';
          };
          const hasText=element=>(element.innerText||'').trim().length>0;
          const siblingOverlaps=[];
          for(const parent of [root,...root.querySelectorAll('*')]){
            const parentStyle=getComputedStyle(parent);
            if(!['grid','inline-grid','flex','inline-flex','block'].includes(parentStyle.display)) continue;
            const children=[...parent.children].filter(child=>visible(child)&&hasText(child));
            for(let i=0;i<children.length;i++)for(let j=i+1;j<children.length;j++){
              const a=children[i].getBoundingClientRect(),b=children[j].getBoundingClientRect();
              const overlapX=Math.min(a.right,b.right)-Math.max(a.left,b.left);
              const overlapY=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
              if(overlapX>2&&overlapY>2)siblingOverlaps.push({
                parent:parent.tagName.toLowerCase()+(parent.className&&typeof parent.className==='string'?'.'+parent.className.trim().replace(/\\s+/g,'.'):''),
                first:children[i].tagName.toLowerCase()+'.'+String(children[i].className||'').slice(0,70),
                second:children[j].tagName.toLowerCase()+'.'+String(children[j].className||'').slice(0,70),
                firstText:children[i].innerText.trim().slice(0,70),secondText:children[j].innerText.trim().slice(0,70),
                overlapX,overlapY
              });
            }
          }
          const clippedText=[];
          const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
          while(walker.nextNode()){
            const node=walker.currentNode;
            if(!node.nodeValue.trim())continue;
            const range=document.createRange();range.selectNodeContents(node);
            const rects=[...range.getClientRects()].filter(rect=>rect.width>0&&rect.height>0);
            for(let ancestor=node.parentElement;ancestor&&ancestor!==root.parentElement;ancestor=ancestor.parentElement){
              const style=getComputedStyle(ancestor);
              if(!['hidden','clip'].includes(style.overflowX)&&!['hidden','clip'].includes(style.overflowY))continue;
              const box=ancestor.getBoundingClientRect();
              for(const rect of rects){
                const clippedLeft=style.overflowX==='hidden'||style.overflowX==='clip'?rect.left<box.left-1:false;
                const clippedRight=style.overflowX==='hidden'||style.overflowX==='clip'?rect.right>box.right+1:false;
                const clippedTop=style.overflowY==='hidden'||style.overflowY==='clip'?rect.top<box.top-1:false;
                const clippedBottom=style.overflowY==='hidden'||style.overflowY==='clip'?rect.bottom>box.bottom+1:false;
                if(clippedLeft||clippedRight||clippedTop||clippedBottom)clippedText.push({
                  text:node.nodeValue.trim().slice(0,90),ancestor:ancestor.tagName.toLowerCase()+'.'+String(ancestor.className||'').slice(0,70),
                  clippedLeft,clippedRight,clippedTop,clippedBottom
                });
              }
            }
          }
          return {siblingOverlaps,clippedText};
        })(),
        layerLabels:visible('.editorial-site.system-page .layers article>b').map(label=>{
          const range=document.createRange();
          range.selectNodeContents(label);
          const lineRects=[...range.getClientRects()].filter(rect=>rect.width>0&&rect.height>0);
          const rect=label.getBoundingClientRect();
          return {
            text:label.innerText.trim(),
            width:rect.width,
            height:rect.height,
            lineCount:lineRects.length,
            gridColumn:getComputedStyle(label.parentElement).gridTemplateColumns,
            overflowWrap:getComputedStyle(label).overflowWrap,
            wordBreak:getComputedStyle(label).wordBreak,
            hyphens:getComputedStyle(label).hyphens
          };
        }),
        tables:visible('.doc-content .decision-table').map(element=>{
          const rect=element.getBoundingClientRect();
          const table=element.querySelector(':scope > table');
          const style=getComputedStyle(element);
          const firstHeader=table?.querySelector('thead th:first-child');
          const firstCell=table?.querySelector('tbody tr:first-child > :first-child');
          const headerRange=document.createRange();
          if(firstHeader)headerRange.selectNodeContents(firstHeader);
          const headerLines=[...headerRange.getClientRects()].filter(line=>line.width>0&&line.height>0);
          return {
            width:rect.width,right:rect.right,clientWidth:element.clientWidth,scrollWidth:element.scrollWidth,
            overflowX:style.overflowX,tableMinWidth:table?getComputedStyle(table).minWidth:null,
            scrollable:element.scrollWidth>element.clientWidth+1,
            compact:element.classList.contains('mode-comparison-table'),
            keyboardScrollable:element.tabIndex>=0&&element.getAttribute('role')==='group'&&Boolean(element.getAttribute('aria-label')),
            ariaLabel:element.getAttribute('aria-label')??'',
            scrollHintVisible:(()=>{const hint=getComputedStyle(element,'::before');return hint.display!=='none'&&hint.content!=='none'&&hint.content!=='normal'})(),
            columnCount:table?.querySelectorAll('thead th').length??0,
            firstColumnWidth:firstHeader?.getBoundingClientRect().width??firstCell?.getBoundingClientRect().width??0,
            firstHeader:firstHeader?.innerText.trim()??'',
            firstHeaderLines:headerLines.length
          };
        })
      };
    });
    const prefix='system.html '+viewport.name+' ('+viewport.width+'px)';
    assert.ok(sizing.heroHeight<=(viewport.width<=360?780:viewport.width<=560?700:690),
      prefix+': methodology hero must not consume the reading viewport: '+JSON.stringify({heroHeight:sizing.heroHeight}));
    assert.ok(sizing.content.left>=0&&sizing.content.right<=viewport.width+1&&sizing.content.width>=viewport.width*.7,
      prefix+': methodology reading surface must fit the viewport: '+JSON.stringify(sizing.content));
    assert.ok(sizing.content.paragraphMaxWidthPx>=500&&sizing.content.paragraphMaxWidthPx<=750,
      prefix+': prose must retain a comfortable 74ch reading measure: '+JSON.stringify(sizing.content));
    const engine=sizing.engineSection;
    assert.ok(engine.exists&&engine.section.left>=0&&engine.section.right<=viewport.width+1,
      prefix+': section 08 must remain inside the viewport: '+JSON.stringify(engine.section));
    assert.equal(engine.pathCount,2,prefix+': section 08 must show exactly the practical and research paths');
    assert.equal(engine.pathColumns,viewport.width<=760?1:2,
      prefix+': practical and research paths must use the intended responsive columns: '+JSON.stringify(engine));
    assert.ok(engine.pathSteps.length===2&&engine.pathSteps.every(count=>count===3),
      prefix+': each runtime path must expose its three inspectable stages: '+JSON.stringify(engine.pathSteps));
    assert.equal(engine.pathOverlaps.length,0,
      prefix+': runtime path panels must not overlap: '+JSON.stringify(engine.pathOverlaps));
    assert.equal(engine.profileCount,2,prefix+': Native broad v2 and Narrow v36 profiles must both be visible');
    assert.equal(engine.profileColumns,viewport.width<=760?1:2,
      prefix+': IPA profile descriptions must stack cleanly on narrow viewports');
    assert.equal(engine.modeCount,2,prefix+': Strict and Soft mode explanations must both be visible');
    assert.equal(engine.modeColumns,viewport.width<=760?1:2,
      prefix+': Strict/Soft explanations must use the intended responsive layout');
    assert.equal(engine.adapterCount,3,prefix+': all three Ukrainian adapter principles must remain visible');
    assert.equal(engine.adapterColumns,viewport.width<=560?1:viewport.width<=900?2:3,
      prefix+': adapter principles must reflow from three to two to one columns');
    assert.ok(sizing.grids.length>=2&&sizing.grids.every(grid=>grid.width>=grid.parentWidth*.95&&grid.right<=viewport.width+1&&grid.paddingLeft==='0px'&&grid.listStyle==='none'&&Math.abs(grid.firstChildLeft-grid.left)<=1),
      prefix+': structural phenomenon/limitation lists must use the full reading width: '+JSON.stringify(sizing.grids));
    assert.equal(sizing.gridCollisions.length,0,prefix+': methodology grid cards must never overlap neighboring cells: '+JSON.stringify(sizing.gridCollisions.slice(0,5)));
    assert.equal(sizing.nestedGeometry.siblingOverlaps.length,0,
      prefix+': nested text-bearing components must not overlap sibling elements: '+JSON.stringify(sizing.nestedGeometry.siblingOverlaps.slice(0,10)));
    assert.equal(sizing.nestedGeometry.clippedText.length,0,
      prefix+': methodology text must not be clipped by nested overflow containers: '+JSON.stringify(sizing.nestedGeometry.clippedText.slice(0,10)));
    assert.ok(sizing.layerLabels.length>=2&&sizing.layerLabels.every(label=>label.lineCount===1&&label.width>=120&&label.overflowWrap==='normal'&&label.wordBreak==='normal'&&label.hyphens==='none'),
      prefix+': Strict/Soft layer labels must remain on one readable line instead of breaking into narrow vertical columns: '+JSON.stringify(sizing.layerLabels));
    const invalid=sizing.tables.filter(table=>table.width>viewport.width+1||table.right>viewport.width+1||(!table.compact&&table.overflowX!=='auto'));
    assert.ok(sizing.tables.length>0&&invalid.length===0,
      prefix+': comparison tables must remain inside the page and wide tables scroll without changing the responsive mode panels: '+JSON.stringify(invalid.slice(0,8)));
    const invalidCompact=sizing.tables.filter(table=>table.compact&&table.scrollable);
    assert.equal(invalidCompact.length,0,
      prefix+': compact mode comparison must wrap without horizontal scrolling: '+JSON.stringify(invalidCompact));
    const inaccessibleTables=sizing.tables.filter(table=>!table.compact&&!table.keyboardScrollable);
    assert.equal(inaccessibleTables.length,0,
      prefix+': wide methodology tables must be keyboard-scrollable and have an accessible label: '+JSON.stringify(inaccessibleTables.slice(0,8)));
    if(viewport.width<=900){
      const missingScrollHints=sizing.tables.filter(table=>!table.compact&&!table.scrollHintVisible);
      assert.equal(missingScrollHints.length,0,
        prefix+': horizontally scrollable tables must show a visible scroll cue: '+JSON.stringify(missingScrollHints.slice(0,8)));
    }
    const crampedColumns=sizing.tables.filter(table=>!table.compact&&(table.firstColumnWidth<160||table.firstHeaderLines>2));
    assert.equal(crampedColumns.length,0,
      prefix+': first table columns must remain wide enough for labels and IPA notation without awkward header fragmentation: '+JSON.stringify(crampedColumns.slice(0,8)));
    if(viewport.width<=900) assert.ok(sizing.tables.some(table=>table.scrollable&&!table.compact),
      prefix+': wide comparison tables must scroll horizontally rather than be clipped or compressed');
    assert.ok(sizing.documentWidth<=viewport.width+1&&sizing.bodyWidth<=viewport.width+1,
      prefix+': the document itself must not gain horizontal overflow');
    assert.equal(sizing.tocColumns,viewport.width>=980?2:1,
      prefix+': methodology contents must change layout at the tablet breakpoint');
    assert.equal(sizing.layerColumns,viewport.width<=560?1:2,
      prefix+': methodology information cards must use the matching responsive grid');
    await page.close();
  }
  console.log('Methodology sizing review passed at desktop, laptop, tablet, mobile and narrow-mobile widths.');
}finally{
  await browser.close();
}
