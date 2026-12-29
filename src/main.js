import canonicalCsv from '../data/korean/canonical_correspondence.csv?raw';
import lexicalCsv from '../data/korean/lexical_pronunciations.csv?raw';
import lexicalAdditionsCsv from '../data/korean/lexical_additions_2026-10-15.csv?raw';
import ipaAdjudicationCsv from '../data/korean/lexical_additions_ipa-adjudication-2026-10-24.csv?raw';
import {createEngine} from './app/engine.js';
import {formatIpaForDisplay} from './app/ipa_display.js';
import {buildExtendedIpaResult} from './app/extended_ipa.js';
import {phonemicIpaFromHangul} from './app/phonemic_ipa.js';
import {createG2pWebAdapter} from './app/g2pk_web.js';
import {traceIpaMappingDetailed,ipaTargetForProfile,ipaResearchTargetCandidateForProfile} from './app/engine_ipa.js';
import {romanizeRevised} from './app/romanization.js';
import {renderSuperSoftCandidate as renderSoftCandidate, stripUncertaintyBrackets} from './app/super_soft_annotation.js';
import {convertHangulToHanja, createHanjaConverter} from './app/hanja.js';

// Merge base lexicon with dated additions (later rows override earlier on same key).
function mergeLexicalCsv(base, additions) {
  const baseLines = base.split(/\r?\n/);
  const additionLines = additions.split(/\r?\n/);
  const baseHeader = baseLines.find(line => line.trim()) || '';
  const additionHeader = additionLines.find(line => line.trim()) || '';
  const baseColumns = baseHeader.split(',');
  const additionColumns = additionHeader.split(',');
  if (additionColumns.length < baseColumns.length ||
      baseColumns.some((column, index) => additionColumns[index] !== column)) {
    throw new Error('Lexical additions must preserve the base CSV columns and append any new metadata columns.');
  }
  const addedColumns = additionColumns.length - baseColumns.length;
  const baseRows = baseLines.filter(line => line.trim() && line !== baseHeader)
    .map(line => line + ','.repeat(addedColumns));
  const additionRows = additionLines.filter(line => line.trim() && line !== additionHeader);
  return [additionHeader, ...baseRows, ...additionRows].join('\n');
}
const mergedLexicalCsv=mergeLexicalCsv(
  mergeLexicalCsv(lexicalCsv, lexicalAdditionsCsv),
  ipaAdjudicationCsv
);
const engine=createEngine(canonicalCsv, mergedLexicalCsv);
// Practical mode uses only the pinned JS G2P port; the merged lexical corpus
// is passed to the separate research engine above, never as a practical override.
const webEngine=createG2pWebAdapter(engine);
const morphologyLevelInputs=[...document.querySelectorAll('input[name="morphology-level"]')];
const morphologyLevelValue=document.querySelector('#morphology-level-value');
const morphologyLevelGuidance=document.querySelector('#morphology-level-guidance');
const modePractical=document.querySelector('#mode-practical');
const modeResearch=document.querySelector('#mode-research');
const researchOptions=document.querySelector('#research-options');
const researchEngineInputs=[...document.querySelectorAll('input[name="research-engine"]')];
const morphologyDescriptions=[
  {name:'Строгий',mode:'strict',description:'Лише джерельно обґрунтовані правила за точних фонетичних і морфологічних умов. Невирішені випадки залишаються невизначеними; покриття показує частку складів, визначених саме правилами Strict.'},
  {name:'М’який',mode:'soft',description:'Спочатку застосовує всі правила Strict і не змінює їхні визначені IPA-результати. Лише для невирішених фрагментів додає найближчий доступний варіант із низькою впевненістю. Ціль — 100% наявності IPA-виходу, а не 100% точність.'}
];
function currentMorphologyMode(){
  if(modeResearch&&modeResearch.checked){
    const level=Number(document.querySelector('input[name="morphology-level"]:checked')?.value)||0;
    return morphologyDescriptions[level]?.mode||'strict';
  }
  return 'practical';
}
function currentResearchEngine(){
  const selected=document.querySelector('input[name="research-engine"]:checked');
  return selected?.value==='narrow-v36'?'narrow-v36':'native';
}
function syncMorphologyLevel(){
  const level=Math.max(0,Math.min(1,Number(document.querySelector('input[name="morphology-level"]:checked')?.value)||0));
  const selected=morphologyDescriptions[level];
  if(morphologyLevelValue)morphologyLevelValue.textContent=selected.name;
  if(morphologyLevelGuidance)morphologyLevelGuidance.textContent=selected.description;
}
function syncModeUi(){
  if(researchOptions){
    researchOptions.hidden=!(modeResearch&&modeResearch.checked);
  }
  researchEngineInputs.forEach(control=>{control.disabled=!(modeResearch&&modeResearch.checked);});
  syncMorphologyLevel();
}
const input=document.querySelector('#source-input');
const count=document.querySelector('#character-count');
const results=document.querySelector('#results');
const empty=document.querySelector('#empty-state');
const issue=document.querySelector('#issue-state');
const issueText=document.querySelector('#issue-text');
const phonologyStatusNote=document.querySelector('#phonology-status-note');
const phonologyStatusValue=document.querySelector('#phonology-status-value');
const phonologyCoverageLabel=document.querySelector('#phonology-coverage-label');
const phonologyCoverageValue=document.querySelector('#phonology-coverage-value');
const targetStatusNote=document.querySelector('#target-status-note');
const targetStatusValue=document.querySelector('#target-status-value');
const live=document.querySelector('#live-region');
const copyFeedback=document.querySelector('#copy-feedback');
let announcementTimer=0;
function announceResult(message){clearTimeout(announcementTimer);live.textContent='';announcementTimer=setTimeout(()=>{live.textContent=message;},300);}
function setCopyFeedback(message){copyFeedback.textContent=message;copyFeedback.hidden=false;live.textContent=message;}
const output=document.querySelector('#result-ukrainian');
const candidateNote=document.querySelector('#candidate-note');
const candidateValue=document.querySelector('#candidate-value');
const ukrainianOutputLabel=document.querySelector('#ukrainian-output-label');
const ukrainianCopyButton=document.querySelector('#ukrainian-copy-button');
const ukrainianCleanCopyButton=document.querySelector('#ukrainian-clean-copy-button');
const surfaceReading=document.querySelector('#surface-reading');
const surfaceOutput=document.querySelector('#result-surface');
const ipa=document.querySelector('#result-ipa');
const ipaOutputLabel=document.querySelector('#ipa-output-label');
const extendedIpaPanel=document.querySelector('#panel-extended-ipa');
const extendedIpaPhonemic=document.querySelector('#extended-ipa-phonemic');
const extendedIpaPhonemicStatus=document.querySelector('#extended-ipa-phonemic-status');
const extendedIpaBroad=document.querySelector('#extended-ipa-broad');
const extendedIpaNarrow=document.querySelector('#extended-ipa-narrow');
const extendedIpaStatus=document.querySelector('#extended-ipa-status');
const extendedIpaVariants=document.querySelector('#extended-ipa-variants');
const extendedIpaTrace=document.querySelector('#extended-ipa-trace');
const romanization=document.querySelector('#result-romanization');
const hanjaOutput=document.querySelector('#result-hanja');
const hanjaEngineStatus=document.querySelector('#hanja-engine-status');
const hanjaDictionaryChunks=import.meta.glob('./app/hanja-dictionary/hanja-dictionary-*.js');
const loadedHanjaWordMap=new Map();
const loadedHanjaGroups=new Set();
const failedHanjaGroups=new Set();
const hanjaDictionaryLoads=new Map();
let loadedHanjaReadings=0;
let fullHanjaConverter=null;
function hanjaGroupsForText(value){
  const groups=new Set();
  for(const char of value){
    const code=char.codePointAt(0);
    if(code>=0xAC00&&code<=0xD7A3)groups.add(Math.floor((code-0xAC00)/588));
  }
  return [...groups].sort((a,b)=>a-b);
}
function loadHanjaGroup(group){
  if(loadedHanjaGroups.has(group))return Promise.resolve(true);
  if(hanjaDictionaryLoads.has(group))return hanjaDictionaryLoads.get(group);
  const filename='./app/hanja-dictionary/hanja-dictionary-'+String(group).padStart(2,'0')+'.js';
  const loader=hanjaDictionaryChunks[filename];
  if(!loader){
    failedHanjaGroups.add(group);
    if(hanjaEngineStatus)hanjaEngineStatus.textContent='Частина локального словника недоступна; використовується базовий';
    return Promise.resolve(false);
  }
  const promise=loader().then((data)=>{
    for(const line of data.HANJA_WORD_DATA.split(/\r?\n/u)){
      if(!line)continue;
      const separator=line.indexOf(':');
      if(separator<=0||separator===line.length-1)continue;
      loadedHanjaWordMap.set(line.slice(0,separator),line.slice(separator+1));
    }
    loadedHanjaGroups.add(group);
    failedHanjaGroups.delete(group);
    loadedHanjaReadings+=data.HANJA_DICTIONARY_METADATA.wordReadingCount;
    return true;
  }).catch((error)=>{
    hanjaDictionaryLoads.delete(group);
    failedHanjaGroups.add(group);
    if(hanjaEngineStatus)hanjaEngineStatus.textContent='Частина локального словника недоступна; використовується базовий';
    console.error('Could not load a same-origin Hanja dictionary chunk.',error);
    return false;
  });
  hanjaDictionaryLoads.set(group,promise);
  return promise;
}
function renderHanja(value){
  if(!hanjaOutput)return;
  hanjaOutput.textContent=(fullHanjaConverter||convertHangulToHanja)(value);
  const groups=hanjaGroupsForText(value);
  if(!groups.length)return;
  if(groups.every(group=>loadedHanjaGroups.has(group))){
    if(!fullHanjaConverter)fullHanjaConverter=createHanjaConverter(loadedHanjaWordMap);
    hanjaOutput.textContent=fullHanjaConverter(value);
    return;
  }
  if(hanjaEngineStatus)hanjaEngineStatus.textContent='Завантаження локального словника з цього сайту…';
  const requestedValue=value;
  Promise.all(groups.map(loadHanjaGroup)).then(()=>{
    if(input.value!==requestedValue)return;
    fullHanjaConverter=createHanjaConverter(loadedHanjaWordMap);
    hanjaOutput.textContent=fullHanjaConverter(requestedValue);
    if(hanjaEngineStatus){
      hanjaEngineStatus.textContent=failedHanjaGroups.size
        ?'Частковий локальний словник: '+loadedHanjaReadings+' словникових читань'
        :'Локальний словник: '+loadedHanjaReadings+' словникових читань';
    }
  });
}

const analysis=document.querySelector('#result-analysis');
const traceList=document.querySelector('#trace-list');
const variantPanel=document.querySelector('#variant-panel');
const variantList=document.querySelector('#variant-list');
const uaUnconfirmedButton=document.querySelector('#ua-unconfirmed-button');
const uaCandidateButton=document.querySelector('#ua-candidate-button');
const uaOutputSwitch=document.querySelector('.ua-output-switch');
let selectedUaView='unconfirmed';
let currentConfirmedOutput='';
let currentTargetUnconfirmed=true;
let currentTargetMessage='';
let currentCandidateStatus='';
function selectUaView(view){
  selectedUaView=view==='candidate'?'candidate':'unconfirmed';
  const candidateSelected=selectedUaView==='candidate';
  if(uaUnconfirmedButton){
    uaUnconfirmedButton.classList.toggle('is-active',!candidateSelected);
    uaUnconfirmedButton.setAttribute('aria-pressed',String(!candidateSelected));
  }
  if(uaCandidateButton){
    uaCandidateButton.classList.toggle('is-active',candidateSelected);
    uaCandidateButton.setAttribute('aria-pressed',String(candidateSelected));
    uaCandidateButton.disabled=currentCandidateStatus==='narrow-research-only'||!candidateValue?.textContent;
  }
  // Both options use the same visible result field. Never hide the field when
  // switching to a candidate: candidateValue is only hidden storage.
  if(output){
    output.hidden=false;
    output.textContent=candidateSelected?(candidateValue?.textContent||(currentCandidateStatus==='narrow-target-adapter'?'Українська транскрипція недоступна':'Дослідницький результат недоступний')):(currentTargetUnconfirmed?(currentTargetMessage||'Немає підтвердженого запису'):currentConfirmedOutput);
    output.classList.toggle('result-unconfirmed',currentTargetUnconfirmed&&!candidateSelected);
  }
  if(candidateNote)candidateNote.hidden=currentCandidateStatus==='narrow-target-adapter'||!candidateSelected||!candidateValue?.textContent;
  if(targetStatusValue&&currentCandidateStatus==='provisional')targetStatusValue.textContent=candidateSelected?'Показано попередній кандидат, не підтверджений результат':'Доступний попередній кандидат, не підтверджений результат';
  if(ukrainianOutputLabel)ukrainianOutputLabel.textContent=candidateSelected?(currentCandidateStatus==='narrow-target-adapter'?'Українська транскрипція':'Дослідницький результат'):currentTargetUnconfirmed?'Українська транскрипція недоступна':'Українська транскрипція';
  if(ukrainianCopyButton){ukrainianCopyButton.hidden=currentTargetUnconfirmed&&!candidateSelected;ukrainianCopyButton.textContent=candidateSelected?(currentCandidateStatus==='narrow-target-adapter'?'Копіювати транскрипцію':'Копіювати результат'):'Копіювати';}
  if(ukrainianCleanCopyButton){ukrainianCleanCopyButton.hidden=!candidateSelected||!(/\[[^\]]+\]/u.test(output?.textContent||''));}
}
if(uaUnconfirmedButton)uaUnconfirmedButton.addEventListener('click',()=>selectUaView('unconfirmed'));
if(uaCandidateButton)uaCandidateButton.addEventListener('click',()=>selectUaView('candidate'));
const RULE_LABELS={
  'retired-grapheme-fallback':'застарілий графемний IPA-резерв · низька впевненість',
  'soft-orthographic-fallback':'м’який резерв: складове IPA без морфологічного припущення',
  'soft-practical-heuristic':'м’який практичний резерв · низька впевненість',
  'soft-morphology-heuristic':'м’яка морфологічна гіпотеза · низька впевненість',
  'soft-literal-preservation':'нескладовий знак збережено без вигаданої вимови',
  'g2pk-js-surface-realization':'g2pK: нормативна поверхнева реалізація',
  'contextual-voicing':'контекстне озвончення ㄱ/ㄷ/ㅂ/ㅈ',
  'tensification':'напруження початкового приголосного',
  'liquid-assimilation':'асиміляція ㄴ/ㄹ',
  'vowel-ui-to-i':'ㅢ → ㅣ у відповідному контексті',
  'vowel-ui-default-ɰi':'ㅢ з вимовою /ɰi/',
  'saisiot-n-insertion-§30(3)-requires-lexical-compound':'NIKL §30(3): вставка ㄴㄴ залежить від конкретної сполуки',
  'sourced-lexical-ipa':'IPA підтверджено словниковим джерелом',
  'ipa-to-ukrainian-unmapped-segment':'немає українського відповідника для сегмента IPA'
};
function describeRule(rule){return RULE_LABELS[rule]||rule.replaceAll('-',' ');}
const STATUS_LABELS={'canonical':'Нормативна базова форма','contextual':'Контекстне правило застосовано','lexical':'Словникова вимова','lexical-review':'Потребує перевірки','practical-transliteration':'Практична евристика','heuristic-low-confidence':'Низька впевненість','retired-grapheme-fallback':'Застарілий графемний IPA-резерв · низька впевненість','soft-orthographic-fallback':'М’який резервний запис · низька впевненість','soft-practical-heuristic':'М’який практичний резерв · низька впевненість','soft-morphology-heuristic':'М’яка морфологічна гіпотеза · низька впевненість','soft-heuristic-coverage':'М’який режим · евристичне покриття','soft-maximum-coverage':'М’який режим · широке покриття','literal-preserved':'Збережено як буквальний запис','unresolved':'Не визначено'};
function describeStatus(status){return STATUS_LABELS[status]||status;}
const NARROW_VARIANT_DISPLAY_LIMIT=24;
// IPA syllable dots are useful in internal alignment, but omitted from every public display surface.
function renderExtendedIpa(source,useG2p,morphologyMode='strict'){
  const enabled=Boolean(!useG2p);
  if(extendedIpaPanel)extendedIpaPanel.hidden=!enabled;
  if(!enabled)return null;
  const phonemicResult=phonemicIpaFromHangul(source);
  // Narrow v36 follows the same Strict/Soft selection as Native. Soft
  // keeps low-confidence spans explicit and never upgrades Narrow to target-ready.
  const broadResult=engine.convert(source,{morphologyMode,ipaProfile:'clippyfirst-korean-broad-v1'});
  const view=buildExtendedIpaResult(source,broadResult,phonemicResult,{morphologyMode});
  if(extendedIpaPhonemic)extendedIpaPhonemic.textContent=formatIpaForDisplay(view.layers.phonemic.ipa)||'Немає повного фонемного аналізу для цього вводу';
  if(extendedIpaPhonemicStatus)extendedIpaPhonemicStatus.textContent='Профіль: '+(view.layers.phonemic.profile_id||'недоступний')+' · '+view.layers.phonemic.status+'. Це схема фонемних складників, а не еталон поверхневої вимови; вона не відображає контекстні чергування та лексичні винятки.';
  if(extendedIpaBroad)extendedIpaBroad.textContent=formatIpaForDisplay(view.layers.broad.ipa)||'Немає повного результату';
  const narrowOutputSet=Array.isArray(view.layers.narrow.output_set)?view.layers.narrow.output_set:[view.layers.narrow.ipa].filter(Boolean);
  const narrowCoverage=view.layers.narrow.candidate_output||{};
  const narrowSoftNote=morphologyMode==='soft'
    ? ' · Soft-кандидати: '+Math.round((narrowCoverage.candidate_output_availability_rate??0)*100)+'% доступності, fallback-склади: '+(narrowCoverage.fallback_syllables??0)
    : '';
  const narrowSetLabel=morphologyMode==='soft'?'Soft candidate set':'Narrow Exact';
  if(extendedIpaNarrow)extendedIpaNarrow.textContent=view.layers.narrow.ipa
    ? formatIpaForDisplay(view.layers.narrow.ipa)+' · '+narrowSetLabel+': '+narrowOutputSet.length+' сумісних форм у множині'+narrowSoftNote
    : 'Невизначено: IPA не формується для цього фрагмента';
  if(extendedIpaStatus)extendedIpaStatus.textContent='Режим: '+(morphologyMode==='soft'?'Soft · резервні фрагменти з нижчою впевненістю':'Strict')+'. Широкий шар: '+view.layers.broad.profile_id+'. Вузький профіль: '+view.layers.narrow.profile_id+' · v'+view.layers.narrow.profile_version+' · '+view.layers.narrow.status+'. У Strict режимі Narrow Exact оцінює повну множину primary та всіх джерельно позначених сумісних варіантів; у Soft цей набір є діагностичним набором кандидатів. Український запис формується окремим IPA → українським адаптером; невідомі сегменти не вгадуються.';
  if(extendedIpaVariants){
    extendedIpaVariants.textContent='';
    const narrowVariants=[...new Map(view.layers.narrow.variants.map(variant=>[variant.ipa,variant])).values()];
    const visibleVariants=narrowVariants.slice(0,NARROW_VARIANT_DISPLAY_LIMIT);
    for(const variant of visibleVariants){
      const item=document.createElement('p');
      item.textContent='Варіант '+variant.id+': '+formatIpaForDisplay(variant.ipa)+' · '+(variant.environment||variant.evidence_status);
      extendedIpaVariants.append(item);
    }
    if(narrowVariants.length>visibleVariants.length){
      const omitted=document.createElement('p');
      omitted.textContent='Ще '+(narrowOutputSet.length-1-visibleVariants.length)+' унікальних Narrow-форм і композицій входять до Narrow Exact, але не показані в цьому попередньому перегляді.';
      extendedIpaVariants.append(omitted);
    }
    if(!narrowVariants.length)extendedIpaVariants.textContent='Для цього фрагмента немає окремо зареєстрованих Narrow-варіантів.';
  }
  if(extendedIpaTrace){
    extendedIpaTrace.textContent='';
    for(const item of view.trace){
      const row=document.createElement('p');
      row.textContent='['+(item.layer||'analysis')+'] '+item.source+' → '+(formatIpaForDisplay(item.ipa)||'—')+' · '+(item.rule_ids.join(', ')||'без контекстної зміни')+' · '+(item.environment||item.evidence_status);
      extendedIpaTrace.append(row);
    }
  }
  return view;
}
function render(){const value=input.value;copyFeedback.hidden=true;count.textContent=`${[...value].length} символів`;if(!value){results.hidden=true;empty.hidden=false;issue.hidden=true;return;}const morphologyMode=currentMorphologyMode();const useG2p=!(modeResearch&&modeResearch.checked);const selectedResearchEngine=useG2p?'g2pk':currentResearchEngine();const narrowResearch=selectedResearchEngine==='narrow-v36';const r=useG2p?webEngine.convert(value):engine.convert(value,{morphologyMode});const extendedView=renderExtendedIpa(value,useG2p,morphologyMode);const narrowLayer=extendedView?.layers?.narrow;const narrowProfileResult={ipa:narrowLayer?.ipa,ipa_profile:narrowLayer?.profile_id,ipa_profile_version:narrowLayer?.profile_version,ipa_profile_level:narrowLayer?.level,ipa_profile_status:narrowLayer?.status,target_compatible:narrowLayer?.target_compatible,ipa_is_diagnostic_only:narrowLayer?.status==='diagnostic-only-unresolved-source'};const narrowSegmentProfile={...narrowProfileResult,ipa_profile_status:'partial-research-only',target_compatible:true,ipa_is_diagnostic_only:false};const narrowTarget=narrowResearch?ipaTargetForProfile(value,narrowProfileResult,{allowProjectApprovedPartial:true}):null;const narrowResearchCandidate=narrowResearch&&!narrowTarget?.text&&narrowTarget?.candidateStatus!=='provisional'?ipaResearchTargetCandidateForProfile(value,narrowProfileResult):null;const narrowOutput=narrowTarget?.text||narrowTarget?.candidateText?narrowTarget:narrowResearchCandidate;empty.hidden=true;results.hidden=false;const candidateText=narrowResearch?(narrowOutput?.text??narrowOutput?.candidateText??''):(r.candidate_ukrainian??r.candidate_orthography??'');const candidateDisplayText=narrowResearch?candidateText:(morphologyMode==='soft'?renderSoftCandidate(r.trace,candidateText):candidateText);const hasCandidate=Boolean(candidateText||(!narrowResearch&&r.target_status==='provisional'));const narrowAccepted=narrowResearch&&narrowTarget?.status==='model-selected'&&Boolean(narrowTarget?.text);const narrowProvisional=narrowResearch&&narrowOutput?.candidateStatus==='provisional';const narrowCandidateOnly=narrowResearch&&!narrowAccepted&&hasCandidate&&!narrowProvisional;const targetUnconfirmed=narrowResearch?!narrowAccepted:(hasCandidate||r.target_status==='unavailable'||r.target_status==='provisional');currentTargetUnconfirmed=targetUnconfirmed;currentTargetMessage=narrowResearch&&!hasCandidate?'Українська транскрипція для цього фрагмента недоступна: IPA містить невирішену або непідтриману ділянку.':'';currentCandidateStatus=narrowResearch?(narrowAccepted?'narrow-target-adapter':narrowProvisional?'provisional':'narrow-research-only'):r.candidate_status||'';currentConfirmedOutput=narrowResearch?(narrowTarget?.text??''):r.ukrainian||'';if(narrowResearch&&hasCandidate)selectedUaView='candidate';if(candidateValue)candidateValue.textContent=candidateDisplayText;if(candidateNote)candidateNote.textContent=narrowResearch?(narrowProvisional?'Ця українська відповідність має статус provisional і показується як кандидат.':narrowCandidateOnly?'Дослідницький кандидат для фрагмента з неповним цільовим покриттям.':''):morphologyMode==='soft'?'Попередній кандидат — не підтверджений результат. У квадратних дужках [фрагмент] позначено ділянки з низькою впевненістю. Перед використанням перевірте IPA та українську адаптацію.':'Попередній кандидат — не підтверджений результат. Перед використанням перевірте IPA та українську адаптацію.';if(uaOutputSwitch)uaOutputSwitch.hidden=narrowResearch||!hasCandidate;if(uaCandidateButton)uaCandidateButton.disabled=!hasCandidate;if(!hasCandidate&&selectedUaView==='candidate')selectedUaView='unconfirmed';selectUaView(selectedUaView);if(ukrainianCopyButton)ukrainianCopyButton.disabled=narrowResearch&&!hasCandidate;if(ukrainianCleanCopyButton)ukrainianCleanCopyButton.disabled=narrowResearch&&!hasCandidate;surfaceOutput.textContent=r.surfaceHangul||'';surfaceReading.hidden=!r.surfaceHangul;if(ipaOutputLabel)ipaOutputLabel.textContent=narrowResearch?'Вузький IPA':'Широкий IPA';
ipa.textContent=narrowResearch?(formatIpaForDisplay(extendedView?.layers?.narrow?.ipa)||'Narrow v36 IPA недоступний для цього фрагмента'):formatIpaForDisplay(r.ipa);romanization.textContent=r.surfaceHangul?romanizeRevised(r.surfaceHangul):'—';analysis.textContent=r.analysis;renderHanja(value);const narrowCoverage=narrowLayer?.candidate_output;
const narrowCoverageLabel=narrowResearch&&narrowCoverage?`Narrow candidate availability: ${Math.round((narrowCoverage.candidate_output_availability_rate??0)*100)}% (${narrowCoverage.candidate_syllables??0}/${narrowCoverage.eligible_syllables??0}) · fallback syllables: ${narrowCoverage.fallback_syllables??0} · accuracy not assessed`:'';
const coverageRatio=morphologyMode==='soft'?(r.coverage?.output_coverage??r.coverage?.input_coverage):(r.coverage?.rule_coverage??r.coverage?.ipa_coverage);
const coverageCount=morphologyMode==='soft'?(r.coverage?.output_covered??r.coverage?.input_covered):(r.coverage?.rule_covered??r.coverage?.ipa_covered);
const ruleCoverageText=morphologyMode==='soft'?` · Strict rules: ${Math.round((r.coverage?.rule_coverage??0)*100)}%`:'';
const coverageLabel=narrowResearch?narrowCoverageLabel:r.coverage&&r.coverage.input_total?`${morphologyMode==='soft'?'Soft output coverage':'Strict rule coverage'}: ${Math.round((coverageRatio??0)*100)}% (${coverageCount??0}/${r.coverage.input_total})${ruleCoverageText} · target mapping: ${Math.round((r.coverage.target_coverage??0)*100)}% · fallback: ${Math.round((r.coverage.fallback_coverage??0)*100)}% · trace: ${Math.round(r.coverage.trace_coverage*100)}%`:'';
const modeLabel=useG2p?'Звичайний режим':`Дослідницький режим · ${morphologyDescriptions.find(item=>item.mode===morphologyMode)?.name||'Строгий'} рівень`;
const pronunciationLabel=r.status==='retired-grapheme-fallback'?'графемний IPA-кандидат':r.status==='soft-orthographic-fallback'?'резервна вимова низької впевненості':r.status==='soft-heuristic-coverage'?'евристичний результат низької впевненості':r.status==='soft-maximum-coverage'?'широке покриття':r.status==='canonical'?'канонічна форма':r.status==='contextual'?'контекстну вимову застосовано':r.status==='lexical'?'словникову вимову застосовано':r.status==='lexical-review'?'словникову вимову; український запис попередній':r.status==='practical-transliteration'?'практична транслітерація (нижча точність)':r.status==='heuristic-low-confidence'?'евристична вимова (низька впевненість)':'є невизначені ділянки';
phonologyStatusValue.textContent=narrowResearch?`${modeLabel} · Kozak Kim Narrow v36 · IPA → українська транскрипція${narrowLayer?.fallback_contexts?.length?' · є низьковпевнені fallback':''}`:`${modeLabel} · ${useG2p?'g2pK':'Козак Кім'} · Kozak Kim Native · ${pronunciationLabel}${r.candidate_status==='soft-low-confidence'?' · є резервні читання низької впевненості':''}`;
phonologyCoverageLabel.hidden=!coverageLabel;
phonologyCoverageValue.hidden=!coverageLabel;
phonologyCoverageValue.textContent=coverageLabel;
const narrowSoftFallback=narrowResearch&&Boolean(narrowLayer?.fallback_contexts?.length);targetStatusNote.hidden=!(narrowResearch&&!hasCandidate||narrowCandidateOnly||narrowProvisional||narrowSoftFallback||(!narrowResearch&&(r.candidate_status==='provisional'||r.candidate_status==='soft-low-confidence'||r.target_status==='unavailable'||r.target_status==='model-selected')));
targetStatusValue.textContent=narrowResearch?(narrowProvisional?'У результаті використано попередню відповідність української адаптації.':narrowSoftFallback?'У Soft використано резервні фрагменти вимови з нижчою впевненістю.':narrowCandidateOnly?'Показано дослідницький кандидат; це не прийнятий український запис.':currentTargetMessage):r.candidate_status==='provisional'?(selectedUaView==='candidate'?'Показано попередній кандидат':'Доступний попередній кандидат'):r.candidate_status==='soft-low-confidence'?(candidateText?'Український кандидат містить резервні читання низької впевненості':'Український запис недоступний; резервні читання мають низьку впевненість'):r.target_status==='model-selected'?'Український запис за проєктними відповідностями':r.target_status==='unavailable'?'Український запис недоступний':'';issue.hidden=!r.issues.length;issueText.textContent=r.issues.join(' ');variantList.textContent='';const variants=narrowResearch?(extendedView?.layers?.narrow?.variants||[]).map(v=>{const mapped=ipaTargetForProfile(value,{...narrowSegmentProfile,ipa:v.ipa},{allowProjectApprovedPartial:true});return {...v,source:value,surface:value,ukrainian:mapped.text??(mapped.candidateText?'Кандидат: '+mapped.candidateText:'Українська відповідність недоступна'),status:mapped.status==='model-selected'?'narrow-target-adapter':mapped.candidateStatus==='provisional'?'provisional':'narrow-research-only',note:[v.environment,v.uncertainty,mapped.reason].filter(Boolean).join(' · ')};}):(r.variants||[]);variantPanel.hidden=variants.length===0;traceList.hidden=false;for(const v of variants){const row=document.createElement('div');row.className='trace-row';const source=document.createElement('span');source.className='trace-source';source.dataset.label='Варіант · джерело';source.textContent=`${v.source||value} → ${v.surface}`;const out=document.createElement('span');out.className='trace-output';out.dataset.label='Український варіант';out.textContent=v.ukrainian;const details=document.createElement('span');details.className='trace-ipa';details.dataset.label='IPA та примітка';details.textContent=`IPA: ${formatIpaForDisplay(v.ipa)}${v.note?' · '+v.note:''}`;const state=document.createElement('span');state.className=`trace-status ${v.status}`;state.dataset.label='Статус';state.textContent=narrowResearch?(v.status==='narrow-target-adapter'?'Narrow-профільний варіант; український адаптер застосовано':v.status==='provisional'?'цільова відповідність provisional':'дослідницький кандидат; українська відповідність не підтверджена'):v.note&&v.note.includes('§4')?'нормативний варіант вимови; український запис може збігатися':v.status==='lexical-review'?'український запис попередній':'словниковий варіант';row.append(source,out,details,state);variantList.append(row);}traceList.textContent='';const visibleTrace=narrowResearch?(extendedView?.trace||[]).filter(item=>item.layer==='narrow'):(r.trace||[]);for(const t of visibleTrace){if(t.status==='literal')continue;const row=document.createElement('div');row.className='trace-row';const source=document.createElement('span');source.className='trace-source';source.dataset.label='Корейський сегмент · вхід';source.textContent=t.source;source.title='Початковий корейський склад';const surface=document.createElement('span');surface.className='trace-surface';surface.dataset.label='Корейська вимова';surface.textContent=t.surface||t.source;surface.title='Склад після застосування правил вимови';const ipaValue=document.createElement('span');ipaValue.className='trace-ipa';ipaValue.dataset.label='IPA';ipaValue.textContent=formatIpaForDisplay(t.ipa)||'—';ipaValue.title='IPA — єдине джерело для українського відповідника';const mapping=document.createElement('span');mapping.className='trace-mapping';mapping.dataset.label='IPA-токени → українські графеми';const mappingResult=traceIpaMappingDetailed(t.ipa||'',narrowResearch?{ipaProfile:narrowProfileResult.ipa_profile}:{});const tokenTrace=mappingResult.tokens.map(token=>token.ipa+' → '+token.ukrainian+' ['+token.mapping_id+'; '+token.status+']').join(' · ');const featureTrace=(mappingResult.features||[]).map(feature=>feature.ipa+' — '+feature.note).join(' · ');const targetStatusNote=mappingResult.status==='provisional'?'цільова відповідність попередня':mappingResult.status==='unavailable'?'відповідність недоступна':'відповідність задана проєктом';mapping.textContent=[tokenTrace,featureTrace,targetStatusNote].filter(Boolean).join(' · ')||'—';mapping.title='Відображення IPA-токенів і явний облік ознак, які не мають окремого позначення в українському записі';const out=document.createElement('span');out.className='trace-output';out.dataset.label='Український запис';const narrowSegmentUnresolved=narrowResearch&&['unresolved','unsupported-jamo','unsupported'].includes(t.status);const narrowSegmentFallback=narrowResearch&&['soft-orthographic-fallback','soft-practical-heuristic','soft-morphology-heuristic'].includes(t.status);const narrowSegmentTarget=narrowResearch&&!narrowSegmentUnresolved?ipaTargetForProfile(t.source||'',{...narrowSegmentProfile,ipa:t.ipa},{allowProjectApprovedPartial:true}):null;out.textContent=narrowResearch?(narrowSegmentFallback&&narrowSegmentTarget?.text?'Кандидат: '+narrowSegmentTarget.text:narrowSegmentTarget?.text??(narrowSegmentTarget?.candidateText?'Кандидат: '+narrowSegmentTarget.candidateText:'∅')):t.candidateStatus==='provisional'?'Кандидат: '+(t.candidateOutput||''):t.output||'∅';out.title=narrowResearch?(narrowSegmentUnresolved?'Вимову фрагмента не встановлено':narrowSegmentFallback?'Низьковпевнений Soft-кандидат; не підтверджений результат':narrowSegmentTarget?.status==='model-selected'?'Відповідність за Narrow v36 IPA → українським адаптером':narrowSegmentTarget?.candidateText?'Попередній кандидат; не підтверджений український запис':'Українська відповідність недоступна'):t.candidateStatus==='provisional'?'Попередній кандидат; не підтверджений український запис':'Повний український відповідник, складений з IPA-токенів';const rules=document.createElement('span');rules.className='trace-rules';rules.dataset.label='Нюанс / правило';const ruleNames=(narrowResearch?(t.rule_ids||[]):(t.rules||[])).map(describeRule);rules.textContent=ruleNames.length?ruleNames.join(' · '):'без контекстної зміни';rules.title=(t.rules||[]).join(' | ')||'Канонічне відображення IPA';const state=document.createElement('span');state.className='trace-status '+t.status;state.dataset.label='Статус';state.textContent=describeStatus(t.status);state.title='Технічний статус: '+t.status;row.append(source,surface,ipaValue,mapping,out,rules,state);traceList.append(row);}const spokenOutput=narrowResearch?(narrowProvisional?'Попередній український кандидат: '+candidateDisplayText:narrowAccepted?'Українська транскрипція: '+candidateDisplayText:hasCandidate?'Дослідницький кандидат: '+candidateDisplayText:(currentTargetMessage||'Українська транскрипція недоступна.')):currentTargetUnconfirmed?(hasCandidate&&candidateText?'Дослідницький результат: '+candidateDisplayText:(currentTargetMessage||'Достовірний варіант не підтверджено.')):('Українська транскрипція: '+(r.ukrainian||'немає результату'));const announcement=(r.issues.length?'Обробку завершено з попередженнями. ':'Обробку завершено. ')+spokenOutput;announceResult(announcement.slice(0,220));}

morphologyLevelInputs.forEach(control=>control.addEventListener('change',()=>{syncMorphologyLevel();render();}));
if(modePractical)modePractical.addEventListener('change',()=>{syncModeUi();render();});
if(modeResearch)modeResearch.addEventListener('change',()=>{syncModeUi();render();});
researchEngineInputs.forEach(control=>control.addEventListener('change',render));
syncModeUi();
input.addEventListener('input',render);
document.querySelector('#clear-button').addEventListener('click',()=>{input.value='';render();input.focus();});
for(const button of document.querySelectorAll('[data-example]'))button.addEventListener('click',()=>{input.value=button.dataset.example;render();input.focus();});
for(const button of document.querySelectorAll('[data-copy]'))button.addEventListener('click',async()=>{
  clearTimeout(announcementTimer);
  const key=button.dataset.copy;
  const cleanUkrainian=key==='ukrainian-clean';
  const source=key==='ukrainian'||cleanUkrainian?output:key==='ipa'?ipa:key==='romanization'?romanization:key==='hanja'?hanjaOutput:analysis;
  const copyValue=cleanUkrainian?stripUncertaintyBrackets(source.textContent):source.textContent;
  try{
    if(!navigator.clipboard?.writeText)throw new Error('Clipboard API unavailable');
    await navigator.clipboard.writeText(copyValue);
    button.textContent='Скопійовано';
    setCopyFeedback(cleanUkrainian?'Результат скопійовано без квадратних дужок.':'Результат скопійовано.');
    setTimeout(()=>button.textContent=cleanUkrainian?'Копіювати без дужок':cleanUkrainianCopyButton===button?'Копіювати без дужок':'Копіювати',1200);
  }catch{
    if(cleanUkrainian){
      const temporary=document.createElement('textarea');
      temporary.value=copyValue;
      temporary.setAttribute('readonly','');
      temporary.style.position='fixed';
      temporary.style.opacity='0';
      document.body.append(temporary);
      temporary.focus();
      temporary.select();
      setCopyFeedback('Текст без квадратних дужок виділено: натисніть Ctrl+C або скористайтеся командою копіювання пристрою.');
      temporary.addEventListener('blur',()=>temporary.remove(),{once:true});
    }else{
      const selection=window.getSelection();
      const range=document.createRange();
      range.selectNodeContents(source);
      selection?.removeAllRanges();
      selection?.addRange(range);
      source.setAttribute('tabindex','-1');
      source.focus();
      setCopyFeedback('Автоматичне копіювання недоступне. Текст виділено: натисніть Ctrl+C або скористайтеся командою копіювання пристрою.');
    }
  }
});

render();
