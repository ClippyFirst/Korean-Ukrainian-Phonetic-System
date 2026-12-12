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
        grids:visible('.doc-content > .rule-grid, .doc-content > .limits').map(element=>{
          const rect=element.getBoundingClientRect();
          return {left:rect.left,width:rect.width,right:rect.right,parentWidth:element.parentElement.getBoundingClientRect().width,paddingLeft:getComputedStyle(element).paddingLeft,listStyle:getComputedStyle(element).listStyleType,firstChildLeft:element.querySelector('li')?.getBoundingClientRect().left??null};
        }),
        gridCollisions:visible('.doc-content .layers, .doc-content .rule-grid, .doc-content .limits, .doc-content .compare-strip').flatMap(container=>{\n          const children=[...container.children].filter(child=>{const rect=child.getBoundingClientRect();return rect.width>0&&rect.height>0;});\n          const collisions=[];\n          for(let i=0;i<children.length;i++)for(let j=i+1;j<children.length;j++){\n            const a=children[i].getBoundingClientRect(),b=children[j].getBoundingClientRect();\n            const overlapX=Math.min(a.right,b.right)-Math.max(a.left,b.left);\n            const overlapY=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);\n            if(overlapX>2&&overlapY>2)collisions.push({container:container.className,first:children[i].innerText?.slice(0,60),second:children[j].innerText?.slice(0,60),overlapX,overlapY});\n          }\n          return collisions;\n        }),\n        tables:visible('.doc-content .decision-table').map(element=>{
          const rect=element.getBoundingClientRect();
          const table=element.querySelector(':scope > table');
          const style=getComputedStyle(element);
          return {width:rect.width,right:rect.right,clientWidth:element.clientWidth,scrollWidth:element.scrollWidth,overflowX:style.overflowX,tableMinWidth:table?getComputedStyle(table).minWidth:null,scrollable:element.scrollWidth>element.clientWidth+1};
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
    assert.ok(sizing.grids.length>=2&&sizing.grids.every(grid=>grid.width>=grid.parentWidth*.95&&grid.right<=viewport.width+1&&grid.paddingLeft==='0px'&&grid.listStyle==='none'&&Math.abs(grid.firstChildLeft-grid.left)<=1),
      prefix+': structural phenomenon/limitation lists must use the full reading width: '+JSON.stringify(sizing.grids));
    assert.equal(sizing.gridCollisions.length,0,prefix+': methodology grid cards must never overlap neighboring cells: '+JSON.stringify(sizing.gridCollisions.slice(0,5)));\n    const invalid=sizing.tables.filter(table=>table.overflowX!=='auto'||table.width>viewport.width+1||table.right>viewport.width+1);
    assert.ok(sizing.tables.length>0&&invalid.length===0,
      prefix+': comparison tables must remain inside the page and scroll independently: '+JSON.stringify(invalid.slice(0,8)));
    if(viewport.width<=900) assert.ok(sizing.tables.some(table=>table.scrollable),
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
