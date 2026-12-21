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
const sharedTargetOverrides = read('data/korean/ipa_target_overrides.csv');
const narrowTargetOverrides = read('data/korean/narrow_v36_ipa_target_overrides.csv');
const debateReview = read('docs/METHODOLOGY-DEBATE-REVIEW-2026-10-30.md');
const gates = read('research/ACCEPTANCE-GATES.md');
const main = read('src/main.js');

test('public methodology follows the nine-section template and stays within its scope', () => {
  for (const term of ['Що робить сервіс','Kozak Kim Native','Narrow v36','Strict','Soft','IPA','українським записом','Результати бенчмарків']) assert.ok(system.includes(term), 'public methodology must include ' + term);
  assert.match(system, /id="ipa-first-pipeline-2026-10-11"/u);
  assert.match(system, /id="methodology-01"/u);
  assert.match(system, /id="methodology-08"/u);
  assert.match(system, /id="methodology-18"/u);
  assert.equal((system.match(/<section class="doc-section">/gu)||[]).length,9);
  assert.doesNotMatch(system, /Super-soft|super-soft|Переглянута романізація|ханча|ліцензі|обмеження|PR #132|PR #144|10 жовтня|184 079/u);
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
  assert.match(guide, /Kozak Kim Native · широкий IPA/u);
  assert.match(guide, /Kozak Kim Narrow v36 · вузький IPA/u);
  assert.match(guide, /Strict · Строгий/u);
  assert.match(guide, /Soft · М’який/u);
  assert.match(guide, /квадратними дужками/u);
  assert.match(gates, /exactly.*Strict.*Soft|Canonical mode contract/u);
  assert.match(gates, /legacy `super-soft` and `practical` values are rejected/u);
});

test('the Ukrainian target method preserves IPA-first mapping distinctions and aspiration convention', () => {
  for (const term of ['/d͡z/','/d͡ʒ/','/ɡ/','/ɦ/','/x/','/kʰ tʰ pʰ/',"к', т', п'","с'ь",'/k͈ t͈ p͈ s͈/','[ɰi]','йі']) assert.ok(system.includes(term), 'public methodology must explain ' + term);
  assert.match(system, /Апостроф одразу після приголосного позначає придих/u);
  assert.match(system, /не читається як окремий звук «г» чи «х»/u);
  assert.match(system, /Г, ґ і х позначають різні звукові категорії/u);
  assert.match(target, /\| 111 \| 83 model-selected, 28 provisional \|/u);
  assert.match(target, /target_compatible=true/u);
  assert.match(target, /36,811 IPA inputs/u);
  assert.match(target, /These are the project's engineering acceptance criteria for this adapter/u);
});
test('the Browser Narrow target adapter renders selected mappings and withholds provisional rows', () => {
  assert.match(system, /Kozak Kim Narrow v36/u);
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

test('public methodology separates original writing, IPA and Ukrainian adaptation', () => {
  assert.match(system, /Оригінальне письмо/u);
  assert.match(system, /Фонетичний аналіз/u);
  assert.match(system, /IPA/u);
  assert.match(system, /Українська адаптація/u);
  assert.doesNotMatch(system, /Переглянута романізація|ханча|Hanja/u);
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

test('public methodology covers the phonetic method within the nine-section structure', () => {
  for (const term of ['Структура хангиля та складовий блок','транскрипція вимови','Інтонаційний контур','[k̚], [t̚] або [p̚]','Нейтралізація кінцевих приголосних','Зв’язування (연음)','Носова асиміляція (비음화)','Уподібнення плавних (유음화)','Палаталізація (구개음화)','Напруження приголосних (경음화)','Придихова взаємодія (격음화)','Взаємодія з ㅎ','Вставка ㄴ','Правила читання IPA','Матриця втрат української адаптації','Кроки обробки одного слова','Морфологічний аналіз охоплює конкретні словникові записи','Повна таблиця транскрипції','Результати бенчмарків']) assert.ok(system.includes(term), 'public methodology must explain ' + term);
  assert.match(system, /19\s*[×x]\s*21\s*[×x]\s*28/u);
  assert.match(system, /11\s*172/u);
  assert.doesNotMatch(system, /Переглянута романізація|ханча|ліцензія|обмеження|Дослідницькі матеріали/u);
});
test('public methodology examples and correspondence tables match the active target policy', () => {
  assert.match(system, /\[il\.k͈o\][\s\S]{0,120}ілкко/u);
  assert.doesNotMatch(system, /[→:]\\s*ілко/u);
  assert.match(system, /\[sʰ\][\s\S]{0,100}с'/u);
  assert.match(system, /Спільний адаптер<\/td><td>\[sʰ\]<\/td><td><strong>с'<\/strong><\/td>/u);
  assert.match(sharedTargetOverrides, /^KUA-IPA-043,sʰ,с',model-selected,/mu);
  assert.match(narrowTargetOverrides, /N36-UKR-104.*sʰ.*с'/u);
  assert.ok(system.includes('<tr><td>ㄳ</td><td>ㄱ+ㅅ</td><td>[k̚]</td><td>к</td><td>[k̚]</td><td>к</td></tr>'));
  assert.ok(system.includes('<tr><td>ㄷ</td><td>ㄷ</td><td>[t̚]</td><td>т</td><td>[t̚]</td><td>т</td></tr>'));
  assert.ok(system.includes('<tr><td>ㅄ</td><td>ㅂ+ㅅ</td><td>[p̚]</td><td>п</td><td>[p̚]</td><td>п</td></tr>'));
  assert.match(system, /\[k͈\], \[t͈\], \[p͈\], \[s͈\][\s\S]{0,180}кк, тт, пп, сс/u);
  assert.match(system, /\[t͡ɕ͈\][\s\S]{0,100}чч/u);
  assert.match(narrowTable, /\[k͈\].*кк/u);
  assert.match(narrowTable, /\[t͡ɕ\].*ч/u);
  assert.match(narrowTable, /\[t͡ɕ͈\].*чч/u);
  assert.match(narrowTable, /\[sʰ\].*с'/u);
  assert.match(narrowTable, /\[s͈\].*сс/u);
  assert.doesNotMatch(narrowTable, /фортиція не означає подвоєння|\[t͡ɕ\] \| ць|\[t͡ɕ͈\] \| цць/u);
});

test('methodology gives conditional phonetic examples and documents profile conventions', () => {
  for (const term of ['국물','신라','같이','좋다','학교','꽃이','ㄱ, ㄷ, ㅂ','ㄲ, ㄸ, ㅃ','дзвінкість','фортиція','придих','model-selected','provisional']) assert.ok(system.includes(term), 'methodology must include ' + term);
  assert.match(system, /умови застосування/iu);
  assert.match(system, /сфера дії правила залежить від контексту/u);
  assert.match(system, /практична конвенція проєкту/u);
  assert.match(system, /Native broad v2 використовує проєктне подвоєння приголосного/u);
  assert.match(system, /Як і Native broad v2, Narrow v36 передає вибрані фортиційні приголосні подвоєнням/u);
  assert.doesNotMatch(system, /подвоєння застосовується лише в Native broad v2/u);
  assert.match(system, /\[sʰ\].{0,80}с'/u);
  assert.match(system, /\[t͡ɕ\].{0,80}ч/u);
  assert.match(system, /\[t͡ɕ͈\].{0,80}чч/u);
  assert.match(system, /\[t͡ɕʰ\].{0,80}ч'/u);
  assert.match(system, /83 model-selected відповідники Narrow v36 формують прийнятий запис/u);
  assert.match(system, /28 provisional залишаються кандидатними/u);
});
test('the complete Hangul component tables have distinct descriptive headings', () => {
  for (const heading of ['Початкові приголосні: повна базова таблиця','Голосні: повна таблиця графем','Кінцеві приголосні: повна таблиця']) assert.ok(system.includes(heading), 'full transcription tables must label ' + heading);
  assert.match(system, /Повна таблиця 19 початкових приголосних хангиля/u);
  assert.match(system, /Повна таблиця 21 голосної графеми хангиля/u);
  assert.match(system, /Повна таблиця 27 кінцевих графемних форм/u);
});
test('the Narrow profile is identified in the complete phonetic tables', () => {
  assert.match(system, /Базові й контекстні реалізації початкових приголосних/u);
  assert.match(system, /Narrow v36 IPA/u);
  assert.match(system, /Narrow v36 → українська/u);
  assert.match(system, /Алофони|Контекстні алофони/u);
});
test('all Hangul and IPA correspondence rows are embedded in the public methodology', () => {
  assert.match(system, /id="methodology-14-reference-tables"/u);
  for (const term of ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ','ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ','ㄳ','ㄵ','ㄶ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅄ','[k̚]','[t̚]','[p̚]','[ŋ]','[ɲ]','[ɸʷ]','[ɰi]','model-selected','provisional']) assert.ok(system.includes(term), 'embedded correspondence tables must include ' + term);
  const countRows = (label) => {
    const start=system.indexOf(label);
    const tableStart=system.indexOf('<table>',start);
    const tableEnd=system.indexOf('</table>',tableStart);
    return (system.slice(tableStart,tableEnd).match(/<tr>/gu)||[]).length-1;
  };
  assert.equal(countRows('Повна таблиця 19 початкових'),19);
  assert.equal(countRows('Повна таблиця 21 голосної'),21);
  assert.equal(countRows('Повна таблиця 27 кінцевих'),27);
  assert.equal(countRows('Повна таблиця 164 IPA-відповідників'),164);
  assert.equal(countRows('Контекстні алофони ㅎ'),8);
  for (const mapping of ['[ɕ]</td><td><strong>ш</strong>','[ø]</td><td><strong>ве</strong>','[y]</td><td><strong>ві</strong>']) assert.ok(system.includes(mapping), 'shared IPA correspondence table must include ' + mapping);
  assert.match(system, /Kozak Kim Native — повна базова таблиця/u);
  assert.match(system, /Kozak Kim Narrow v36 — повна таблиця вибраних вузьких відповідників/u);
});
test('public Korean benchmark section inventories the complete verified engine matrix and separate evaluations', () => {
  for (const engine of [
    'Kozak Kim Native v2','g2pk 0.9.4','g2p_ko 1.0.0','KoG2P 2019',
    'HAMA 1.7.0','kokorog2p 0.9.15','KoG2Padvanced 2022',
    'hangul_to_ipa 2026','eSpeak NG Korean','phonemize 2.0.1',
    'Kozak Kim Narrow v36'
  ]) assert.ok(system.includes(engine), 'benchmark matrix must include ' + engine);
  for (const track of ['UGTPHON','SIGMORPHON 2021','Seoul SLR113','K-SPAN Modern','K-SPAN Conservative','IPA-Dict Korean']) {
    assert.ok(system.includes(track), 'benchmark matrix must include ' + track);
  }
  assert.match(system, /11 рушіїв × 6 тестових доріжок/u);
  assert.match(system, /5 варіантів зіставлення × 11 рушіїв × 6 доріжок = 330/u);
  assert.match(system, /Montreal Forced Aligner Korean G2P v2\.0\.0/u);
  assert.match(system, /Hangul і Jamo/u);
  assert.match(system, /23 608 із 23 608/u);
  assert.match(system, /CharsiuG2P і ByT5 не виконувалися/u);
  assert.match(system, /231 626/u);
  assert.match(system, /231 625/u);
  assert.doesNotMatch(system, /Порівняння трьох рушіїв/u);
  const start = system.indexOf('id="benchmark-comparison"');
  const end = system.indexOf('</table>', start);
  const engineRows = (system.slice(start, end).match(/<tr>/gu) || []).length - 1;
  assert.equal(engineRows, 11, 'main benchmark table must expose all eleven engine rows');
});

test('the nine methodology sections remain in the requested template order', () => {
  const headings = [...system.matchAll(/<h2 id="methodology-(?:01|02|03|04|05|06|07|08|18)"[^>]*>[\s\S]*?<\/h2>/gu)].map(m => m[0].replace(/<[^>]+>/gu, ' ').replace(/\s+/gu, ' ').trim());
  const expected = [
    'Вступ і призначення системи',
    'Фонетичний принцип і IPA',
    'Таблиці основних відповідників',
    'Позиційні правила',
    'Особливі фонетичні явища',
    'Правила практичного написання',
    'Повна таблиця транскрипції',
    'Рушії та українські адаптери',
    'Результати бенчмарків'
  ];
  assert.equal(headings.length, 9);
  for (let i=0;i<expected.length;i++) assert.ok(headings[i].includes(expected[i]), 'section ' + (i+1) + ' must be ' + expected[i]);
});

test('benchmark winners use the verified Alternative-aware matrix and difficulty-weighted quality ranking', () => {
  assert.match(system, /Alternative-aware Exact-матрицю/u);
  assert.match(system, /68,52% \(1852\/2703\)/u);
  assert.match(system, /59,06% \(590\/999\)/u);
  assert.match(system, /44,60% \(446\/1000\)/u);
  assert.match(system, /37,10% \(371\/1000\)/u);
  assert.match(system, /30,70% \(307\/1000\)/u);
  assert.match(system, /59,10% \(591\/1000\)/u);
  const winners = [...system.matchAll(/<td class="benchmark-winner" aria-label="Найкращий результат у цій доріжці: ([^"]+)">/gu)].map(m=>m[1]);
  assert.deepEqual(winners, [
    'KoG2P 2019','KoG2P 2019','KoG2P 2019',
    'Kozak Kim Narrow v36','Kozak Kim Narrow v36','Kozak Kim Narrow v36'
  ]);
  assert.match(system, /100 × \(11 − ранг\) \/ 10/u);
  assert.match(system, /Kozak Kim Narrow v36<\/strong><\/td><td><strong>87,5/u);
  assert.match(system, /KoG2P 2019<\/strong><\/td><td>83,1/u);
  assert.match(system, /Kozak Kim Native v2<\/strong><\/td><td>79,5/u);
  assert.match(system, /Modern і Conservative разом мають вагу 3/u);
  assert.match(system, /не відсоток правильної вимови/u);
});

test('weighted benchmark scores are reproducible from the displayed Exact and CER cells', () => {
  const extractRows = (className) => {
    const start = system.indexOf('class="decision-table ' + className + '"');
    assert.notEqual(start, -1, 'missing ' + className);
    const tableStart = system.indexOf('<table>', start);
    const tableEnd = system.indexOf('</table>', tableStart);
    return [...system.slice(tableStart, tableEnd).matchAll(/<tr>([\s\S]*?)<\/tr>/gu)].slice(1).map(match => {
      const cells = [...match[1].matchAll(/<td(?:\s[^>]*)?>([\s\S]*?)<\/td>/gu)].map(cell => cell[0]);
      const plain = value => value.replace(/<[^>]+>/gu, ' ').replace(/\s+/gu, ' ').trim();
      return { raw: cells, values: cells.map(plain) };
    });
  };
  const matrix = extractRows('benchmark-comparison-table');
  assert.equal(matrix.length, 11);
  const parsed = matrix.map(row => ({
    name: row.values[0],
    metrics: row.values.slice(1).map(cell => ({
      exact: Number(cell.match(/([0-9]+,[0-9]+)%/u)[1].replace(',', '.')),
      cer: Number(cell.match(/CER ([0-9]+,[0-9]+)%/u)[1].replace(',', '.'))
    }))
  }));
  const rankPoints = (values, higherIsBetter) => values.map(value => {
    const ahead = values.filter(other => higherIsBetter ? other > value : other < value).length;
    const tied = values.filter(other => other === value).length;
    const rank = 1 + ahead + (tied - 1) / 2;
    return (11 - rank) * 10;
  });
  const trackScores = Array.from({length:6}, (_, track) => {
    const exact = rankPoints(parsed.map(engine => engine.metrics[track].exact), true);
    const cer = rankPoints(parsed.map(engine => engine.metrics[track].cer), false);
    return exact.map((score, i) => (score + cer[i]) / 2);
  });
  const weights = [4,3,4,1.5,1.5,2];
  const totals = parsed.map((engine, i) => trackScores.reduce((sum, scores, track) => sum + scores[i] * weights[track], 0) / weights.reduce((a,b)=>a+b,0));
  const qualityRows = extractRows('benchmark-quality-table');
  assert.equal(qualityRows.length, 11);
  for (const row of qualityRows) {
    const name = row.values[0];
    const i = parsed.findIndex(engine => engine.name === name);
    assert.notEqual(i, -1, 'quality score row must map to a matrix engine');
    for (let track=0;track<6;track++) {
      const shown = Number(row.values[track+1].replace(',', '.'));
      assert.equal(shown, Math.round(trackScores[track][i]*10)/10, name + ' track ' + track + ' score');
    }
    const shownTotal = Number(row.values[7].replace(',', '.'));
    assert.equal(shownTotal, Math.round(totals[i]*10)/10, name + ' weighted total');
  }
  for (let track=0;track<6;track++) {
    const best = Math.max(...trackScores[track]);
    const expected = parsed.filter((engine,i)=>trackScores[track][i]===best).map(engine=>engine.name);
    const marked = matrix.filter(row=>row.raw[track+1].includes('class="benchmark-winner"')).map(row=>row.values[0]);
    assert.deepEqual(marked, expected, 'green winner cells must match the calculated track winner');
  }
});

test('current paired IPA-profile benchmark is distinct from the historical 11x6 matrix', () => {
  for (const term of [
    'Актуальний парний прогін IPA-профілів — 2026-12-20',
    'Broad (Standard = Extended Broad)',
    'Exact 3,26% (88/2702)', 'CER 28,36%',
    'Exact 2,81% (28/998)', 'CER 30,29%',
    'Exact 2,55% (69/2702)', 'CER 39,51%',
    'Exact 1,50% (15/998)', 'CER 40,96%',
    'Exact 7,29% (197/2702)', 'CER 23,65%',
    'Exact 0,00% (0/998)', 'CER 22,88%',
    '68,43%', '58,12%', 'BLOCKED_EXTERNAL_SOURCE',
    '50690401140', 'speaker-matched Narrow gold'
  ]) assert.ok(system.includes(term), 'current paired benchmark must include ' + term);
  assert.match(system, /11×6 матриця нижче залишається історичним зрізом/u);
  assert.match(system, /Це не повторна 11×6 матриця/u);
});

test('separate Seoul full-corpus, Soft-availability and MFA diagnostics remain visible but outside the 11x6 score', () => {
  for (const term of [
    '55,4605%','48,8991%','13,6984%','12,8734%',
    '224 764/231 626','227 573/231 626','224 763/231 625','227 572/231 625',
    '23 608','23 497','111/23 608 = 0,4702%',
    '15,1289%','16,0562%','24,6493%','24,8248%',
    '27,3038%','24,5200%','17,3079%','17,1632%',
    'Jamo має кращі Exact, CER і PER за Hangul',
    'аудіо не використовувалося'
  ]) assert.ok(system.includes(term), 'separate benchmark evidence must include ' + term);
  assert.match(system, /не включено до зваженого 11×6 рейтингу/u);
  assert.match(system, /330 діагностичних результатів/u);
});


test('benchmark methodology explains the six tracks and their difficulty', () => {
  for (const term of [
    'Що саме перевіряє кожен бенчмарк',
    'UGTPHON Korean test',
    'SIGMORPHON 2021 Korean',
    'Seoul Corpus SLR113',
    'K-SPAN 2.1 · Modern',
    'K-SPAN 2.1 · Conservative',
    'IPA-Dict Korean',
    '4/5 · висока',
    '3/5 · середня',
    '2/5 · нижча',
    '52 перевірені джерельні альтернативи',
    '54 токенах збережено всі джерельно наведені множинні вимови',
    'аудіо в цій оцінці не аналізувалося',
    'Narrow v36 найкраще узгоджується',
    'KoG2P 2019 — із фонемною доріжкою Seoul'
  ]) assert.ok(system.includes(term), 'benchmark guide must include ' + term);
  assert.match(system, /контрольні Key-поля не підміняють його/u);
});
