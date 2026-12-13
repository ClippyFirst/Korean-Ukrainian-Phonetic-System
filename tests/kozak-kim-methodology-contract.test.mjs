import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const index = read('index.html');
const system = read('system.html');
const guide = read('docs/WEB-SERVICE-USER-GUIDE.md');
const target = read('docs/ukrainian-target-layer.md');
const architecture = read('docs/WEB-SERVICE-ARCHITECTURE.md');
const nativeTable = read('docs/CLIPPYFIRST-NATIVE-KOREAN-UKRAINIAN-TABLE.md');
const narrowTable = read('docs/CLIPPYFIRST-NARROW-V36-KOREAN-UKRAINIAN-TABLE.md');
const archive = read('docs/methodology.md');
const evidenceRegister = read('docs/METHODOLOGY-CLAIMS-AND-EVIDENCE-REGISTER-2026-10-30.md');
const sourceRegister = read('research/SOURCE-REGISTER.csv');
const debateReview = read('docs/METHODOLOGY-DEBATE-REVIEW-2026-10-30.md');
const gates = read('research/ACCEPTANCE-GATES.md');
const main = read('src/main.js');

test('public methodology is current, self-contained and distinct from the research archive', () => {
  for (const term of [
    'Що робить сервіс',
    'ClippyFirst Native',
    'Narrow v36',
    'Strict',
    'Soft',
    'IPA',
    'українським записом',
    'Дослідницькі матеріали'
  ]) assert.ok(system.includes(term), 'public methodology must include ' + term);
  assert.match(system, /id="ipa-first-pipeline-2026-10-11"/u);
  assert.match(system, /id="methodology-02c-kozak-kim"/u);
  assert.doesNotMatch(system, /Super-soft|super-soft|PR #132|PR #144|10 жовтня|184 079/u);
  assert.match(archive, /technical research archive|технічний дослідницький архів/u);
  assert.match(archive, /Public user-facing methodology/u);
});

test('the public UI and user guide describe the two current browser engines and paired caution levels', () => {
  assert.match(index, /Звичайний режим/u);
  assert.match(index, /Режим докладного аналізу/u);
  assert.match(main, /const useG2p=!\(modeResearch&&modeResearch\.checked\)/u);
  assert.match(main, /selectedResearchEngine==='narrow-v36'/u);
  assert.match(main, /currentCandidateStatus=narrowResearch\?\(narrowAccepted\?'narrow-target-adapter':narrowProvisional\?'provisional':'narrow-research-only'\)/u);
  assert.match(guide, /Звичайний режим · g2pK/u);
  assert.match(guide, /ClippyFirst Native · широкий IPA/u);
  assert.match(guide, /ClippyFirst Narrow v36 · вузький IPA/u);
  assert.match(guide, /Strict · Строгий/u);
  assert.match(guide, /Soft · М’який/u);
  assert.match(guide, /квадратними дужками/u);
  assert.match(gates, /exactly.*Strict.*Soft|Canonical mode contract/u);
  assert.match(gates, /legacy `super-soft` and `practical` values are rejected/u);
});

test('the Ukrainian target method preserves IPA-first mapping distinctions and aspiration convention', () => {
  for (const term of [
    '/d͡z/', '/d͡ʒ/', '/ɡ/', '/ɦ/', '/x/',
    '/kʰ tʰ pʰ/', 'к\' т\' п\'', 'с\'ь',
    '/k͈ t͈ p͈ s͈/', '/ɰi/', 'йі'
  ]) assert.ok(system.includes(term), 'public methodology must explain ' + term);
  assert.match(system, /Апостроф після приголосного в цьому профілі позначає придих/u);
  assert.match(system, /Г, ґ і х позначають різні звукові категорії/u);
  assert.match(target, /\| 111 \| 83 model-selected, 28 provisional \|/u);
  assert.match(target, /target_compatible=true/u);
  assert.match(target, /36,811 IPA inputs/u);
  assert.match(target, /These are the project's engineering acceptance criteria for this adapter/u);
});

test('the Browser Narrow target adapter renders selected mappings and withholds provisional rows', () => {
  assert.match(system, /ClippyFirst Narrow v36/u);
  assert.match(main, /IPA → українська транскрипція/u);
  assert.match(target, /Narrow v36 is enabled in the IPA→Ukrainian adapter/u);
  assert.match(target, /target_compatible=true/u);
  assert.match(target, /83 model-selected mappings can render/u);
  assert.match(target, /28 provisional mappings remain withheld from accepted output/u);
  assert.match(target, /not an official Ukrainian state standard/u);
});


test('Native and Narrow have separate complete Hangul component tables', () => {
  const onsets = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
  const vowels = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
  const codas = ['ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
  for (const jamo of onsets) {
    assert.ok(nativeTable.includes(`| ${jamo} |`), 'Native onset table must include ' + jamo);
    assert.ok(narrowTable.includes(jamo), 'Narrow onset table must include ' + jamo);
  }
  for (const jamo of vowels) {
    assert.ok(nativeTable.includes(`| ${jamo} |`), 'Native vowel table must include ' + jamo);
    assert.ok(narrowTable.includes(jamo), 'Narrow vowel table must include ' + jamo);
  }
  for (const jamo of codas) {
    assert.ok(nativeTable.includes(`| ${jamo} |`), 'Native coda table must include ' + jamo);
    assert.ok(narrowTable.includes(`| ${jamo} |`), 'Narrow coda table must include ' + jamo);
  }
  assert.match(system, /CLIPPYFIRST-NATIVE-KOREAN-UKRAINIAN-TABLE\.md/u);
  assert.match(system, /CLIPPYFIRST-NARROW-V36-KOREAN-UKRAINIAN-TABLE\.md/u);
  assert.match(guide, /CLIPPYFIRST-NATIVE-KOREAN-UKRAINIAN-TABLE\.md/u);
  assert.match(guide, /CLIPPYFIRST-NARROW-V36-KOREAN-UKRAINIAN-TABLE\.md/u);
  assert.match(narrowTable, /\[ɰi\].*йі/u);
  assert.match(narrowTable, /\[ɡ\].*ґ/u);
  assert.match(narrowTable, /\[ɦ\].*г/u);
  assert.match(narrowTable, /\[x\].*х/u);
});

test('RR and Hanja remain parallel reference layers, not inputs to Ukrainian adaptation', () => {
  assert.ok(system.includes('Переглянута романізація (RR)'));
  assert.match(system, /ханча/u);
  assert.match(system, /Український результат обчислюється окремим IPA-адаптером/u);
});

test('research evidence and historical comparisons remain preserved outside the public methodology', () => {
  assert.match(archive, /UGTPHON/u);
  assert.match(archive, /SIGMORPHON/u);
  assert.match(evidenceRegister, /M-05/u);
  assert.match(evidenceRegister, /DONE_VERIFIED/u);
  assert.match(target, /internal acceptance is based on source provenance/iu);
  assert.doesNotMatch(target, /independent expert review|independent Ukrainian gold set/iu);
  assert.match(gates, /Current acceptance status/u);
  assert.doesNotMatch(system, /незалежний еталонний набір|незалежних фонетичних та перцептивних даних/u);
});

test('long-term gated corpus portfolio and executable benchmark matrix remain distinct', () => {
  const portfolio = read('docs/KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md');
  const readme = read('README.md');
  for (const dataset of [
    'UGTPHON Korean test',
    'SIGMORPHON 2021 Korean public paired lexical file',
    'Seoul Corpus (OpenSLR SLR113)',
    'KsponSpeech',
    'NIKL Daily Conversation Speech Corpus 2022'
  ]) assert.ok(portfolio.includes(dataset), 'benchmark register must include ' + dataset);
  assert.match(portfolio, /CC BY-NC 2\.0/u);
  assert.match(portfolio, /AIHub account\/manual download/u);
  assert.match(portfolio, /LDC User Agreement/u);
  assert.match(portfolio, /Long-term five-corpus execution policy/u);
  assert.match(portfolio, /executable five-dataset Korean G2P matrix/u);
  for (const dataset of ['K-SPAN 2.1', 'IPA-Dict Korean']) assert.ok(portfolio.includes(dataset));
  assert.match(readme, /Long-term five-corpus acquisition portfolio/u);
  assert.match(readme, /five datasets and seven reference tracks/u);
});

test('public methodology is a self-contained linguistic method, not a link directory', () => {
  for (const term of [
    'Структура хангиля та складовий блок',
    'транскрипція вимови',
    'Інтонаційний контур',
    '[k̚], [t̚] або [p̚]',
    'Нейтралізація кінцевих приголосних',
    'Зв’язування (연음)',
    'Носова асиміляція (비음화)',
    'Уподібнення плавних (유음화)',
    'Палаталізація (구개음화)',
    'Напруження приголосних (경음화)',
    'Придихова взаємодія (격음화)',
    'Взаємодія з ㅎ',
    'Вставка ㄴ',
    'Правила читання IPA',
    'Матриця втрат української адаптації',
    'Кроки обробки одного слова',
    'Межі доказовості тестів',
    'Морфологічний аналіз охоплює конкретні словникові записи'
  ]) assert.ok(system.includes(term), 'public methodology must explain ' + term);
  assert.match(system, /19\s*[×x]\s*21\s*[×x]\s*28/u);
  assert.match(system, /11\s*172/u);
  assert.match(system, /36,811/u);
  assert.match(system, /73,622/u);
  assert.match(system, /Фонетичну правильність IPA, природність українського запису/u);
  assert.doesNotMatch(system, /детальні дослідницькі матеріали винесені окремо/u);
  assert.doesNotMatch(system, /не\s+[^.!?]{1,80},\s*а\s+/u, 'methodology prose should avoid formulaic contrastive templates');
  assert.doesNotMatch(system, /Отже,|Важливо:|Таким чином,/u, 'methodology prose should avoid stock transitions');
});

test('methodology gives conditional examples and separates evidence from project conventions', () => {
  for (const term of [
    '국물',
    '신라',
    '같이',
    '좋다',
    '학교',
    '꽃이',
    'ㄱ, ㄷ, ㅂ',
    'ㄲ, ㄸ, ㅃ',
    'дзвінкість',
    'фортиція',
    'придих',
    'model-selected',
    'provisional'
  ]) assert.ok(system.includes(term), 'methodology must include ' + term);
  assert.match(system, /умови застосування/u);
  assert.match(system, /Сфера дії правила залежить від контексту/u);
  assert.match(system, /практична конвенція проєкту/u);

  assert.ok(sourceRegister.includes('10.1006/jpho.2001.0153'), 'Korean stop contrast source must be registered');
  assert.ok(sourceRegister.includes('10.25022/RSKLE.2021.14.113'), 'Korean-Ukrainian vowel study must be registered');
  assert.ok(sourceRegister.includes('10.1002/9781118371008.ch1'), 'Korean phonetics handbook chapter must be registered');
  assert.ok(sourceRegister.includes('10.1017/CBO9781139342858'), 'The Sounds of Korean reference must be registered');
  assert.ok(!sourceRegister.includes('10.25022/RSKLE.2021.14.133'), 'incorrect DOI variant must not remain in the source register');
  assert.ok(system.includes('10.25022/RSKLE.2021.14.113'), 'public methodology must link the publisher-verified DOI');
  assert.match(system, /Native broad v2 використовує проєктне подвоєння приголосного/u);
  assert.match(system, /Подвоєння застосовується лише в Native broad v2/u);
  assert.match(system, /<article><b>IPA<\/b><strong>\[il\.k͈o\]<\/strong>/u);
  assert.match(system, /T — індекс коди/u);
  assert.match(system, /36,811 унікальних IPA-входів для кожного з двох профілів/u);
  assert.match(system, /73,622 комбінації «профіль × вхід»/u);
  assert.match(system, /Український запис · Narrow v36/u);
  assert.match(system, /Для 57 вибраних IPA-телефонів і послідовностей активний типізований адаптер/u);
  assert.match(system, /83 model-selected відповідники формують прийнятий запис/u);
  assert.match(system, /28 provisional залишаються кандидатами/u);
  assert.ok(!system.includes('target_compatible=false'), 'public methodology must not retain the superseded Narrow target gate');
  assert.doesNotMatch(system, /виробниче використання потребує окремої валідації/u);
  assert.match(architecture, /selected IPA inventory is enabled in the typed Ukrainian target adapter/u);
  assert.doesNotMatch(architecture, /until independently adjudicated IPA/u);
  assert.match(system, /IPA в цьому режимі виводиться з Hangul-запису отриманої вимови/u);
  assert.match(system, /KozaK-Kim\/NIKL лексичні та IPA-оверлеї не застосовуються/u);
  assert.match(system, /Native broad v2 дає <code>ілкко<\/code>, а Narrow v36 — <code>ілко<\/code>/u);
  assert.ok(!system.includes('10.25022/RSKLE.2021.14.133'), 'public methodology must not retain the incorrect DOI variant');
});


test('Native reference-table subsections have distinct, descriptive headings', () => {
  const nativeStart = system.indexOf('data-reference-profile="native"');
  const nativeEnd = system.indexOf('</details>', nativeStart);
  const native = system.slice(nativeStart, nativeEnd);
  const headings = [...native.matchAll(/<h4>([\s\S]*?)<\/h4>/gu)]
    .map(match => match[1].replace(/<[^>]*>/gu, '').replace(/\s+/gu, ' ').trim());
  assert.equal(new Set(headings).size, headings.length, 'Native subsection headings must not be duplicated');
  for (const heading of [
    'Початкові приголосні: повна базова таблиця',
    'Контекстні дзвінкі реалізації lenis-графем',
    'Голосні та голосні послідовності',
    'Кінцеві приголосні та нейтралізація 받침',
    'Українські африкати, щілинні та проривні'
  ]) assert.ok(headings.includes(heading), 'Native tables must label ' + heading);
});

test('Narrow reference-table subsections have distinct, descriptive headings', () => {
  const narrowStart = system.indexOf('data-reference-profile="narrow-v36"');
  const narrowEnd = system.indexOf('</details>', narrowStart);
  const narrow = system.slice(narrowStart, narrowEnd);
  const headings = [...narrow.matchAll(/<h4>([\s\S]*?)<\/h4>/gu)]
    .map(match => match[1].replace(/<[^>]*>/gu, '').replace(/\s+/gu, ' ').trim());
  assert.equal(new Set(headings).size, headings.length, 'Narrow subsection headings must not be duplicated');
  for (const heading of [
    'Приголосні та контекстні алофони',
    'Африкати й послідовнісні відповідники',
    'Шиплячі, носові та плавні',
    'Алофони ㅎ за позицією та голосним',
    'Голосні: якість і втрачені ознаки',
    'Голосні послідовності та йотовані форми'
  ]) assert.ok(headings.includes(heading), 'Narrow tables must label ' + heading);
});

test('complete Native and Narrow correspondence tables are embedded in the public methodology', () => {
  assert.match(system, /id="methodology-14-reference-tables"/u);
  assert.match(system, /data-reference-profile="native"/u);
  assert.match(system, /data-reference-profile="narrow-v36"/u);
  for (const term of ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ','ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ','ㄳ','ㄵ','ㄶ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅄ','[k̚]','[t̚]','[p̚]','[ŋ]','[ɲ]','[ɸʷ]','[ɰi]','provisional']) {
    assert.ok(system.includes(term), 'embedded correspondence tables must include ' + term);
  }
  assert.match(system, /ClippyFirst Native — повна базова таблиця/u);
  assert.match(system, /ClippyFirst Narrow v36 — повна таблиця вибраних вузьких відповідників/u);
  const nativeStart = system.indexOf('data-reference-profile="native"');
  const nativeEnd = system.indexOf('</details>', nativeStart);
  const narrowStart = system.indexOf('data-reference-profile="narrow-v36"');
  const narrowEnd = system.indexOf('</details>', narrowStart);
  const nativeDetails = system.slice(nativeStart, nativeEnd);
  const narrowDetails = system.slice(narrowStart, narrowEnd);
  const countBodyRows = (markup) => [...markup.matchAll(/<tbody>([\s\S]*?)<\/tbody>/gu)]
    .reduce((total, match) => total + (match[1].match(/<tr>/gu) || []).length, 0);
  assert.equal(countBodyRows(nativeDetails), 80, 'all Native onset, vowel, coda and Ukrainian phone reference rows are present');
  assert.equal(countBodyRows(narrowDetails), 136, 'all selected Narrow onset, vowel, coda, phone and candidate reference rows are present');
});
