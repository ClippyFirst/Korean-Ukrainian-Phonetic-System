import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { formatIpaForDisplay } from '../src/app/ipa_display.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles/main.css', import.meta.url), 'utf8');

test('Technical IPA details are automatically available only in detailed-analysis mode', () => {
  assert.doesNotMatch(html, /extended-ipa-enabled|research-advanced-disclosure|Розширені дані й інструменти/u);
  assert.match(html, /id="panel-extended-ipa"[^>]*hidden/);
  assert.match(html, /<details class="extended-ipa-details">/);
  assert.match(html, /Технічні деталі IPA/u);
  assert.match(html, /id="extended-ipa-phonemic"/);
  assert.match(html, /id="extended-ipa-phonemic-status"/);
  assert.match(html, /id="extended-ipa-broad"/);
  assert.match(html, /id="extended-ipa-narrow"/);
  assert.doesNotMatch(html, /extended-ipa-context|Акустичні вимірювання|контекст мовця/u);
  assert.doesNotMatch(main, /extendedIpaToggle|extendedIpaContext|Акустичні вимірювання|контекст мовця/u);
  assert.match(main, /const enabled=Boolean\(!useG2p\)/);
  assert.match(main, /renderExtendedIpa\(value,useG2p,morphologyMode\)/);
  assert.match(main, /engine\.convert\(source,\{morphologyMode,ipaProfile:'clippyfirst-korean-broad-v1'\}\)/);
  assert.match(main, /buildExtendedIpaResult\(source,broadResult,phonemicResult,\{morphologyMode\}\)/);
  assert.match(main, /невідомі сегменти не вгадуються/);
});

test('Technical IPA responsive layout stacks layers on narrow screens', () => {
  assert.match(css, /\.extended-ipa-layers\{[^}]*grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(css, /@media\(max-width:760px\)\{\.extended-ipa-layers\{grid-template-columns:1fr\}\}/);
});


test('Extended IPA displays a bounded variant preview while retaining the full Exact set',()=>{
  assert.ok(main.includes('const NARROW_VARIANT_DISPLAY_LIMIT=24;'));
  assert.ok(main.includes('narrowVariants.slice(0,NARROW_VARIANT_DISPLAY_LIMIT)'));
  assert.ok(main.includes('narrowOutputSet.length'));
  assert.ok(main.includes('унікальних Narrow-форм і композицій входять до Narrow Exact'));
});

test('Extended IPA disclosure summaries meet the minimum touch target',()=>{
  assert.match(css,/\.extended-ipa-panel details>summary\{[^}]*min-height:44px/u);
});

test('Native and Narrow share the detailed trace and alternative UI while retaining profile-scoped IPA adapters',()=>{
  assert.match(main,/const visibleTrace=narrowResearch\?\(extendedView\?\.trace\|\|\[\]\)\.filter\(item=>item\.layer==='narrow'\):\(r\.trace\|\|\[\]\)/u);
  assert.match(main,/traceIpaMappingDetailed\(t\.ipa\|\|'',narrowResearch\?\{ipaProfile:narrowProfileResult\.ipa_profile\}:\{\}\)/u);
  assert.match(main,/const narrowSegmentProfile=\{\.\.\.narrowProfileResult,ipa_profile_status:'partial-research-only',target_compatible:true,ipa_is_diagnostic_only:false\}/u);
  assert.match(main,/const narrowSegmentUnresolved=narrowResearch&&\['unresolved','unsupported-jamo','unsupported'\]\.includes\(t\.status\)/u);
  assert.match(main,/const narrowSegmentFallback=narrowResearch&&\['soft-orthographic-fallback','soft-practical-heuristic','soft-morphology-heuristic'\]\.includes\(t\.status\)/u);
  assert.match(main,/const narrowSegmentTarget=narrowResearch&&!narrowSegmentUnresolved\?ipaTargetForProfile\(t\.source\|\|'',\{\.\.\.narrowSegmentProfile,ipa:t\.ipa\},\{allowProjectApprovedPartial:true\}\):null/u);
  assert.match(main,/const variants=narrowResearch\?\(extendedView\?\.layers\?\.narrow\?\.variants\|\|\[\]\)\.map/u);
  assert.match(main,/variantPanel\.hidden=variants\.length===0;traceList\.hidden=false/u);
  assert.match(main,/mapped\.text\?\?\(mapped\.candidateText\?'Кандидат: '\+mapped\.candidateText/u);
  assert.match(main,/state\.textContent=narrowResearch\?\(v\.status==='narrow-target-adapter'\?/u);
});

test('Narrow v36 Strict and Soft render the typed IPA through the Kozak Kim Ukrainian target adapter',()=>{
  assert.ok(main.includes("import {traceIpaMappingDetailed,ipaTargetForProfile,ipaResearchTargetCandidateForProfile} from './app/engine_ipa.js';"));
  assert.ok(main.includes("const narrowProfileResult={ipa:narrowLayer?.ipa,ipa_profile:narrowLayer?.profile_id,ipa_profile_version:narrowLayer?.profile_version,ipa_profile_level:narrowLayer?.level,ipa_profile_status:narrowLayer?.status,target_compatible:narrowLayer?.target_compatible,ipa_is_diagnostic_only:narrowLayer?.status==='diagnostic-only-unresolved-source'};const narrowSegmentProfile={...narrowProfileResult,ipa_profile_status:'partial-research-only',target_compatible:true,ipa_is_diagnostic_only:false};"));
  assert.ok(main.includes("const narrowTarget=narrowResearch?ipaTargetForProfile(value,narrowProfileResult,{allowProjectApprovedPartial:true}):null;"));
  assert.ok(main.includes("const candidateText=narrowResearch?(narrowOutput?.text??narrowOutput?.candidateText??''):(r.candidate_ukrainian??r.candidate_orthography??'');"));
  assert.ok(main.includes("ipaResearchTargetCandidateForProfile(value,narrowProfileResult)"));
  assert.ok(main.includes("currentCandidateStatus=narrowResearch?(narrowAccepted?'narrow-target-adapter':narrowProvisional?'provisional':'narrow-research-only'):r.candidate_status||'';"));
  assert.ok(main.includes("if(uaOutputSwitch)uaOutputSwitch.hidden=narrowResearch||!hasCandidate;"));
  assert.ok(main.includes("currentTargetMessage=narrowResearch&&!hasCandidate?'Українська транскрипція для цього фрагмента недоступна: IPA містить невирішену або непідтриману ділянку.':'';"));
  assert.match(html,/Narrow v36 з вузьким IPA та українським адаптером Kozak Kim/u);
  assert.doesNotMatch(html,/Narrow v36 показує лише вузький IPA/u);
});

test('IPA display formatter removes syllable dots and preserves every other character',()=>{
  const cases=[
    ['sʌ.ul.ljʌk̚','sʌulljʌk̚'],
    ['k.a','ka'],
    ['ˈsɛː.ul','ˈsɛːul'],
    ['t͡ɕʰaŋ.ɡɯk̚','t͡ɕʰaŋɡɯk̚'],
    ['.a..b.','ab'],
    ['a b! ,?','a b! ,?'],
    ['','']
  ];
  for(const [input,expected] of cases)assert.equal(formatIpaForDisplay(input),expected);
  assert.equal(formatIpaForDisplay(null),'');
});

test('all public IPA surfaces use the shared display formatter without mutating engine results',()=>{
  assert.match(main,/import \{formatIpaForDisplay\} from '\.\/app\/ipa_display\.js';/u);
  for(const expression of [
    'formatIpaForDisplay(r.ipa)',
    'formatIpaForDisplay(extendedView?.layers?.narrow?.ipa)',
    'formatIpaForDisplay(view.layers.phonemic.ipa)',
    'formatIpaForDisplay(view.layers.broad.ipa)',
    'formatIpaForDisplay(view.layers.narrow.ipa)',
    'formatIpaForDisplay(variant.ipa)',
    'formatIpaForDisplay(item.ipa)',
    'formatIpaForDisplay(v.ipa)',
    'formatIpaForDisplay(t.ipa)'
  ]) assert.ok(main.includes(expression),'missing display normalization: '+expression);
  assert.match(main,/const broadResult=engine\.convert\(source,\{morphologyMode,ipaProfile:'clippyfirst-korean-broad-v1'\}\)/u);
});
