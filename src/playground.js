const frame=document.querySelector('#site-preview');
const stage=document.querySelector('#preview-stage');
const pageSelect=document.querySelector('#page-select');
const densitySelect=document.querySelector('#density-select');
const typeSelect=document.querySelector('#type-select');
const themeSelect=document.querySelector('#theme-select');
const status=document.querySelector('#preview-status');
const title=document.querySelector('#preview-title');
const openPage=document.querySelector('#open-page');

const viewports={desktop:1440,laptop:1024,tablet:768,mobile:390,narrow:320};
const pageNames={'index.html':'Сервіс · головна','system.html':'Методологія'};
const initialViewport=window.innerWidth<=360?'narrow':window.innerWidth<=560?'mobile':window.innerWidth<=900?'tablet':window.innerWidth<=1200?'laptop':'desktop';
const settings={viewport:initialViewport,density:'balanced',type:'normal',theme:'original'};

function currentPageUrl(){
  return new URL(pageSelect.value,document.baseURI).href;
}

function updateStatus(){
  const densityNames={balanced:'Збалансовано',compact:'Компактно',roomy:'Більше простору'};
  const typeNames={normal:'Стандартний текст',small:'Менший текст',large:'Більший текст'};
  status.textContent=`${settings.viewport[0].toUpperCase()+settings.viewport.slice(1)} · ${viewports[settings.viewport]} px · ${densityNames[settings.density]} · ${typeNames[settings.type]}`;
  title.textContent=pageNames[pageSelect.value];
  openPage.href=currentPageUrl();
}

function applyPreviewSettings(){
  try{
    const doc=frame.contentDocument;
    if(!doc?.documentElement||!doc.body)return false;
    const root=doc.documentElement;
    for(const name of ['pg-density-compact','pg-density-roomy','pg-type-small','pg-type-large','pg-theme-contrast']){
      root.classList.remove(name);
    }
    if(settings.density!=='balanced')root.classList.add(`pg-density-${settings.density}`);
    if(settings.type!=='normal')root.classList.add(`pg-type-${settings.type}`);
    if(settings.theme==='contrast')root.classList.add('pg-theme-contrast');
    if(!doc.querySelector('link[data-playground-overrides]')){
      const link=doc.createElement('link');
      link.rel='stylesheet';
      link.href=new URL('./src/styles/playground-preview.css',document.baseURI).href;
      link.dataset.playgroundOverrides='true';
      doc.head.append(link);
    }
    return true;
  }catch(error){
    status.textContent='Не вдалося застосувати налаштування до попереднього перегляду';
    return false;
  }
}

function setViewport(name){
  settings.viewport=name;
  stage.className=`preview-stage viewport-${name}`;
  frame.width=String(viewports[name]);
  for(const button of document.querySelectorAll('[data-viewport]')){
    button.setAttribute('aria-pressed',String(button.dataset.viewport===name));
  }
  updateStatus();
}

function loadPage(){
  frame.src=currentPageUrl();
  updateStatus();
}

frame.addEventListener('load',()=>{
  applyPreviewSettings();
  updateStatus();
});
pageSelect.addEventListener('change',loadPage);
densitySelect.addEventListener('change',()=>{
  settings.density=densitySelect.value;
  applyPreviewSettings();
  updateStatus();
});
typeSelect.addEventListener('change',()=>{
  settings.type=typeSelect.value;
  applyPreviewSettings();
  updateStatus();
});
themeSelect.addEventListener('change',()=>{
  settings.theme=themeSelect.value;
  applyPreviewSettings();
  updateStatus();
});
for(const button of document.querySelectorAll('[data-viewport]')){
  button.addEventListener('click',()=>setViewport(button.dataset.viewport));
}
document.querySelector('#reset-button').addEventListener('click',()=>{
  settings.density='balanced';
  settings.type='normal';
  settings.theme='original';
  densitySelect.value='balanced';
  typeSelect.value='normal';
  themeSelect.value='original';
  setViewport(initialViewport);
  applyPreviewSettings();
});
document.querySelector('#reload-button').addEventListener('click',()=>{
  frame.contentWindow.location.reload();
});
setViewport(initialViewport);
updateStatus();
