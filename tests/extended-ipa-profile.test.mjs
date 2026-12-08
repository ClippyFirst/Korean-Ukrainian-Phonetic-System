import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createEngine } from '../src/app/engine.js';
import { buildExtendedIpaResult, validateExtendedIpaResult } from '../src/app/extended_ipa.js';
import { phonemicIpaFromHangul } from '../src/app/phonemic_ipa.js';
import { summarizeNarrowTokenErrorAudit, narrowTokenErrorAuditMarkdown } from '../scripts/benchmark_extended_ipa_ab.mjs';

const canonical = readFileSync(new URL('../data/korean/canonical_correspondence.csv', import.meta.url), 'utf8');
const lexical = readFileSync(new URL('../data/korean/lexical_pronunciations.csv', import.meta.url), 'utf8');
const engine = createEngine(canonical, lexical);
const extended = (source, morphologyMode = 'strict') => buildExtendedIpaResult(
  source,
  engine.convert(source, { morphologyMode, ipaProfile: 'clippyfirst-korean-broad-v1' }),
  phonemicIpaFromHangul(source),
  { morphologyMode }
);

test('Narrow v36 follows Native Strict/Soft mode and reports full candidate availability separately from accuracy', () => {
  const strict = extended('긁고', 'strict');
  const soft = extended('긁고', 'soft');

  assert.equal(strict.layers.narrow.ipa, '');
  assert.equal(strict.layers.narrow.status, 'diagnostic-only-unresolved-source');
  assert.ok(soft.layers.narrow.ipa, 'Soft must retain a usable Narrow IPA candidate');
  assert.equal(soft.layers.narrow.morphology_mode, 'soft');
  assert.equal(soft.layers.narrow.status, 'provisional-soft-orthographic-fallback');
  assert.equal(soft.layers.narrow.profile_version, 36);
  assert.equal(soft.layers.narrow.candidate_output.candidate_output_availability_rate, 1);
  assert.equal(soft.layers.narrow.candidate_output.accuracy_claim, false);
  assert.ok(soft.layers.narrow.fallback_contexts.length > 0);
  assert.ok(soft.layers.narrow.fallback_contexts.every(item => item.confidence === 'low' && item.source_resolved === false));
  assert.equal(soft.layers.narrow.target_compatible, false);
  assert.equal(soft.target_adapter.status, 'not-run-for-extended-profile');

  const resolvedStrict = extended('씨', 'strict');
  const resolvedSoft = extended('씨', 'soft');
  assert.equal(resolvedSoft.layers.narrow.ipa, resolvedStrict.layers.narrow.ipa,
    'Soft must not alter already-resolved Narrow primary output');
  assert.equal(resolvedSoft.layers.narrow.fallback_contexts.length, 0);
});

test('Extended IPA contract exposes separate layers without changing the default Ukrainian target', () => {
  const result = extended('시');
  assert.deepEqual(validateExtendedIpaResult(result), []);
  assert.equal(result.layers.phonemic.ipa, 'si');
  assert.equal(result.layers.phonemic.status, 'underlying-phonemic-grapheme-derived');
  assert.equal(result.layers.phonemic.profile_id, 'clippyfirst-korean-phonemic-v1');
  assert.equal(result.layers.broad.ipa, 'si');
  const sibilantVariant = result.variants.find(item => item.ipa === 'ɕi');
  assert.ok(sibilantVariant, 'the source-scoped [ɕ] realization remains available as an optional variant');
  assert.equal(sibilantVariant.selected, false);
  assert.deepEqual(sibilantVariant.source_span, { start: 0, end: 1 });
  assert.match(sibilantVariant.environment, /Kang 2010/);
  const multiwordVariant = extended('나 시').variants.find(item => /Kang 2010/.test(item.environment));
  assert.ok(multiwordVariant);
  assert.equal(multiwordVariant.source_span, null, 'token-local indices must not be misattributed to another word');
  assert.equal(result.layers.narrow.ipa, 'ɕʰi');
  assert.equal(result.layers.narrow.status, 'partial-research-only');
  assert.equal(result.layers.narrow.target_compatible, false);
  assert.equal(result.target_adapter.status, 'not-run-for-extended-profile');
  assert.equal(result.context.speaker_id, null);
  assert.equal(result.context.dialect, null);
  assert.deepEqual(result.acoustic_annotations, []);
});

test('fortis /s͈/ exposes only a preliminary word-initial ㅆ+ㅣ candidate', () => {
  const initial = extended('씨');
  assert.equal(initial.layers.narrow.ipa, 's͈i');
  const candidate = initial.variants.find(item => item.layer === 'narrow'
    && item.evidence_status === 'preliminary-conflicting-fortis-sibilant-palatalization-candidate-only');
  assert.ok(candidate);
  assert.equal(candidate.ipa, 'ɕ͈i');
  assert.equal(candidate.selected, false);
  assert.match(candidate.environment, /word-initial/);
  assert.ok(candidate.evidence_refs.includes('https://jjholliday.github.io/files/Holliday%20%26%20Reidy%202016.pdf'));
  const medial = extended('아씨');
  assert.equal(medial.layers.narrow.ipa, 'a̠.s͈i');
  assert.ok(!medial.variants.some(item => item.evidence_status === 'preliminary-conflicting-fortis-sibilant-palatalization-candidate-only'));
  const excluded = extended('씌우기');
  assert.ok(!excluded.variants.some(item => item.evidence_status === 'preliminary-conflicting-fortis-sibilant-palatalization-candidate-only'));
});

test('Narrow Exact composes coronal palatalization with /j/-glides and coda-driven fortition', () => {
  const show = extended('쇼');
  assert.equal(show.layers.narrow.ipa, 'sʰjo', 'primary profile remains unchanged');
  assert.ok(show.layers.narrow.output_set.includes('ɕʰjo'));
  assert.ok(show.layers.narrow.output_set.includes('ɕʰo'), 'source-backed yod absorption must also be in the set');
  assert.ok(show.variants.some(item => item.layer === 'narrow'
    && item.ipa === 'ɕʰo'
    && item.evidence_status === 'source-supported-coronal-palatalization-candidate-only'));
  assert.ok(show.variants.some(item => item.layer === 'narrow'
    && item.ipa === 'ɕʰjo'
    && item.evidence_status === 'source-scoped-interaction-hypothesis-only'));

  const fortisGlide = extended('쑈');
  assert.equal(fortisGlide.layers.narrow.ipa, 's͈jo');
  assert.ok(fortisGlide.layers.narrow.output_set.includes('ɕ͈jo'));
  assert.ok(fortisGlide.layers.narrow.output_set.includes('ɕ͈o'));

  const codaFortition = extended('랍시고');
  assert.equal(codaFortition.layers.narrow.ipa, 'ɾa̠p̚.s͈i.ɡo̞');
  assert.ok(codaFortition.layers.narrow.output_set.includes('ɾa̠p̚.ɕ͈i.ɡo̞'),
    'the post-coda fortis output must compose with the source-described palatalization candidate');
});

test('narrow /s/ and /n/ retain the currently source-scoped contextual restrictions', () => {
  assert.equal(extended('사').layers.narrow.ipa, 'sʰa̠');
  assert.equal(extended('시').layers.narrow.ipa, 'ɕʰi');
  assert.equal(extended('쇼').layers.narrow.ipa, 'sʰjo');
  assert.equal(extended('녀').layers.narrow.ipa, 'ɲjʌ̹');
  assert.equal(extended('니').layers.narrow.ipa, 'ni');
});

test('reference-convention alternatives compose across repeated nuclei', () => {
  const result = extended('대애');
  assert.equal(result.layers.narrow.ipa, 'tɛ̝.ɛ̝');
  const variant = result.layers.narrow.variants.find(item => item.ipa === 'tɛ.ɛ');
  assert.ok(variant);
  assert.ok([variant.evidence_status, ...(variant.component_evidence_statuses || [])].includes('reference-transcription-convention-candidate-only'));
  assert.equal(variant.selected, false);
  assert.deepEqual(variant.syllable_indices, [0, 1]);
});
test('ㅐ-series and ㅚ use nucleus-conditioned primary quality rules with explicit corpus alternatives', () => {
  const cases = [
    ['대', 'tɛ̝', 'tɛ', 'narrow-reference-vowel-quality-epsilon-raised'],
    ['얘', 'jɛ̝', 'jɛ', 'narrow-reference-vowel-quality-epsilon-raised'],
    ['왜', 'wɛ̝', 'wɛ', 'narrow-reference-vowel-quality-epsilon-raised'],
    ['외', 'ø̞', 'e̞', 'narrow-reference-vowel-quality-oe-lowered']
  ];
  for (const [source, primary, alternate, ruleId] of cases) {
    const result = extended(source);
    const broadExpected = { '대':'tɛ', '얘':'jɛ', '왜':'wɛ', '외':'ø' }[source];
    assert.equal(result.layers.broad.ipa, broadExpected, source + ' broad output must remain unchanged');
    assert.equal(result.layers.narrow.ipa, primary, source);
    const trace = result.trace.find(item => item.layer === 'narrow' && item.source === source);
    assert.ok(trace?.rule_ids.includes(ruleId), source);
    const variant = result.layers.narrow.variants.find(item => item.ipa === alternate);
    assert.ok(variant, source + ' must retain the cross-corpus reference alternative');
    assert.equal(variant.selected, false);
    assert.ok([variant.evidence_status, ...(variant.component_evidence_statuses || [])].includes('reference-transcription-convention-candidate-only'));
    assert.ok(variant.evidence_refs.includes('SRC-SIGMORPHON-2021-KO'));
    assert.ok(variant.evidence_refs.includes('SRC-UGTPHON-EMNLP-2026'));
  }
});


test('ㅟ exposes position-conditioned glide variants and ㅅ+ㅟ iterative palatalization', () => {
  const initial = extended('위');
  assert.equal(initial.layers.narrow.ipa, 'y');
  const initialVariant = initial.variants.find(item => item.layer === 'narrow' && item.ipa === 'wi');
  assert.ok(initialVariant);
  assert.equal(initialVariant.selected, false);
  assert.equal(initialVariant.evidence_status, 'source-scoped-position-conditioned-variant-only');

  const postconsonantal = extended('귀');
  assert.equal(postconsonantal.layers.narrow.ipa, 'ky');
  const glideVariant = postconsonantal.variants.find(item => item.layer === 'narrow' && item.ipa === 'kɥi');
  assert.ok(glideVariant);
  assert.equal(glideVariant.selected, false);

  const interaction = extended('쉽다');
  assert.equal(interaction.layers.narrow.ipa, 'sʰyp̚.t͈a̠');
  const combined = interaction.variants.find(item => item.layer === 'narrow' && item.ipa === 'ɕʰɥip̚.t͈a̠');
  assert.ok(combined);
  assert.equal(combined.selected, false);
  assert.equal(combined.evidence_status, 'source-scoped-iterative-palatalization-candidate-only');
  assert.ok(combined.evidence_refs.includes('https://doi.org/10.1017/9781108292351'));
});


test('geminate lateral exposes cited [ʎ] and a combined [ɭ.ʎ] interaction hypothesis', () => {
  const result = extended('올린');
  assert.equal(result.layers.narrow.ipa, 'o̞l.ʎin');
  const palatal = result.variants.find(item => item.layer === 'narrow' && item.ipa === 'o̞l.lʲin');
  assert.ok(palatal);
  assert.equal(palatal.selected, false);
  assert.equal(palatal.evidence_status, 'gradient-coarticulation-candidate-variant-only');
  const combined = result.variants.filter(item => item.layer === 'narrow' && item.ipa === 'o̞ɭ.ʎin');
  assert.ok(combined.some(item => item.evidence_status === 'speaker-conditioned-sociophonetic-variant-only'));
  assert.ok(combined.some(item => item.evidence_status === 'source-scoped-interaction-hypothesis-only' && item.selected === false));
});

test('liquid assimilation plus geminate palatalization exposes an unselected [ʎ.ʎ] hypothesis', () => {
  const result = extended('관리자');
  assert.equal(result.layers.narrow.ipa, 'kwa̠l.ʎi.d͡ʑa̠');
  const candidate = result.variants.find(item => item.layer === 'narrow' && item.ipa === 'kwa̠ʎ.ʎi.d͡ʑa̠');
  assert.ok(candidate);
  assert.equal(candidate.selected, false);
  assert.equal(candidate.evidence_status, 'source-scoped-geminate-palatalization-interaction-hypothesis-only');
  assert.deepEqual(candidate.source_span, { start: 0, end: 2 });
});

test('post-sonorant /h/ is unresolved variation while the default remains [h]', () => {
  const result = extended('안하');
  assert.equal(result.layers.narrow.ipa, 'a̠n.ha̠');
  const h = result.trace.find(item => item.source === '하' && item.layer === 'narrow');
  assert.ok(h.rule_ids.includes('narrow-h-sonorant-variation-unresolved'));
  assert.match(h.evidence_status, /speaker-and-dialect-variable/);
});

test('high-front [ç] realization retains the separate post-sonorant variation trace', () => {
  const result = extended('감히');
  assert.equal(result.layers.narrow.ipa, 'ka̠m.çi');
  const h = result.trace.find(item => item.source === '히' && item.layer === 'narrow');
  assert.ok(h.rule_ids.includes('narrow-h-palatal-allophone'));
  assert.ok(h.rule_ids.includes('narrow-h-sonorant-variation-unresolved'));
});

test('word-medial /h/ uses vowel-conditioned voiced allophones while word-initial /h/ stays voiceless', () => {
  assert.equal(extended('아하').layers.narrow.ipa, 'a̠.ɦa̠');
  assert.equal(extended('아히').layers.narrow.ipa, 'a̠.ʝi');
  assert.equal(extended('으흐').layers.narrow.ipa, 'ɯ.ɣɯ');
  assert.equal(extended('오호').layers.narrow.ipa, 'o̞.βo̞');
  assert.equal(extended('하').layers.narrow.ipa, 'ha̠');
  assert.equal(extended('히').layers.narrow.ipa, 'çi');
  assert.equal(extended('후').layers.narrow.ipa, 'ɸʷu');
  const initialRounded = extended('후').trace.find(item => item.source === '후' && item.layer === 'narrow');
  assert.ok(initialRounded.rule_ids.includes('narrow-h-rounded-allophone'));
  assert.ok(initialRounded.evidence_refs.some(ref => ref.includes('CBO9781139342858.006')));
  assert.equal(extended('호').layers.narrow.ipa, 'ɸʷo̞');
  assert.equal(extended('흐').layers.narrow.ipa, 'xɯ');
  assert.equal(extended('아후').layers.narrow.ipa, 'a̠.βu');
  assert.equal(extended('아 후').layers.narrow.ipa, 'a̠ ɸʷu');
  const h = extended('아히').trace.find(item => item.source === '히' && item.layer === 'narrow');
  assert.ok(h.rule_ids.includes('narrow-h-intervocalic-allophone'));
  assert.ok(h.evidence_refs.some(ref => ref.includes('CBO9781139342858.006')));
});

test('post-sonorant /h/ retains place coarticulation but does not force voicing', () => {
  const result = extended('감히');
  assert.equal(result.layers.narrow.ipa, 'ka̠m.çi');
  const h = result.trace.find(item => item.source === '히' && item.layer === 'narrow');
  assert.ok(h.rule_ids.includes('narrow-h-palatal-allophone'));
  assert.ok(h.rule_ids.includes('narrow-h-sonorant-variation-unresolved'));
  assert.match(h.environment, /weakening\/voicing\/deletion remains variable/);
});

test('narrow /h/ and liquid assimilation remain explicitly context-bound', () => {
  assert.equal(extended('아하').layers.narrow.ipa, 'a̠.ɦa̠');
  assert.equal(extended('나라').layers.narrow.ipa, 'na̠.ɾa̠');
  assert.equal(extended('다리').layers.narrow.ipa, 'ta̠.ɾi');
  assert.equal(extended('물론').layers.narrow.ipa, 'mul.lo̞n');
  const liquidVariant = extended('나라').variants.find(item => item.layer === 'narrow' && item.ipa === 'na̠.ɭa̠');
  assert.ok(liquidVariant);
  assert.equal(liquidVariant.selected, false);
  assert.equal(liquidVariant.evidence_status, 'conflicting-source-descriptions-variant-only');
  assert.equal(liquidVariant.evidence_refs.length, 2);
  assert.equal(extended('하').layers.narrow.ipa, 'ha̠');
});

test('punctuation and word boundaries are preserved and prevent cross-word allophones', () => {
  assert.equal(extended('아 하').layers.narrow.ipa, 'a̠ ha̠');
  assert.equal(extended('아,하').layers.narrow.ipa, 'a̠,ha̠');
  assert.ok(extended('아 하').boundaries.some(item => item.kind === 'word'));
});

test('unsupported or unresolved IPA remains empty rather than being fabricated', () => {
  const result = extended('짧은소리의');
  assert.equal(result.layers.narrow.ipa, '');
  assert.equal(result.pronunciation_status, 'unresolved');
});
test('mixed text with an unresolved source span withholds the incomplete narrow string', () => {
  const result = extended('앞말 짧은소리의 뒷말.');
  assert.equal(result.layers.narrow.ipa, '');
  assert.equal(result.layers.narrow.status, 'diagnostic-only-unresolved-source');
  assert.ok(result.trace.some(item => item.status === 'unresolved'));
});

test('narrow profile trace records rule IDs, environments and source evidence', () => {
  const result = extended('시');
  const sibilant = result.trace.find(item => item.source === '시' && item.layer === 'narrow');
  assert.ok(sibilant.rule_ids.includes('narrow-lenis-sibilant-place'));
  assert.match(sibilant.environment, /ㅣ/);
  assert.ok(sibilant.evidence_refs.some(ref => ref.includes('10.17959')));
});

test('text-only browser results never invent speaker metadata or acoustic measurements', () => {
  const result = extended('시');
  assert.equal(result.context.speaker_id, null);
  assert.equal(result.context.dialect, null);
  assert.equal(result.context.prosodic_position, null);
  assert.deepEqual(result.acoustic_annotations, []);
});
test('measured acoustic annotations require method, source and source-span provenance', () => {
  const result = extended('시');
  result.acoustic_annotations = [{
    feature: 'post_stop_f0', value: 185, unit: 'Hz',
    source_span: { start: 0, end: 1 },
    measurement_method: 'Praat autocorrelation; 50 ms window; 10 ms step',
    evidence_refs: ['https://doi.org/10.1371/journal.pone.0240682'],
    status: 'measured'
  }];
  assert.deepEqual(validateExtendedIpaResult(result), []);
});
test('browser Extended IPA matches its side of the runtime comparison fixtures', () => {
  const fixture = JSON.parse(readFileSync(new URL('./fixtures/extended_ipa_parity.json', import.meta.url), 'utf8'));
  for (const item of fixture.cases) {
    const result = extended(item.source);
    assert.equal(result.layers.phonemic.ipa, item.browser.phonemic, item.source + ' phonemic');
    assert.equal(result.layers.broad.ipa, item.browser.broad, item.source + ' broad');
    assert.equal(result.layers.narrow.ipa, item.browser.narrow, item.source + ' narrow');
    const differences = ['phonemic','broad','narrow'].filter(layer => item.python[layer] !== item.browser[layer]);
    assert.deepEqual(differences, item.known_differences, item.source + ' documented runtime differences');
  }
});
test('browser phonemic adapter counts Unicode code points and abstains on unsupported characters', () => {
  const result = phonemicIpaFromHangul('시😀');
  assert.equal(result.ipa, null);
  assert.deepEqual(result.trace[1].source_span, { start: 1, end: 2 });
});

test('browser phonemic adapter preserves underlying codas rather than neutralizing them', () => {
  assert.equal(phonemicIpaFromHangul('시').ipa, 'si');
  assert.equal(phonemicIpaFromHangul('값').ipa, 'kaps');
  assert.equal(phonemicIpaFromHangul('안하').ipa, 'an.ha');
  assert.equal(phonemicIpaFromHangul('시 나').ipa, 'si na');
  assert.equal(phonemicIpaFromHangul('시!').ipa, 'si!');
  assert.equal(phonemicIpaFromHangul('유사성').ipa, 'juː.sa.sʌŋ');
});


test('browser exposes coda retroflexion as an unselected speaker-conditioned variant', () => {
  const result = extended('팔');
  assert.equal(result.layers.narrow.ipa, 'pʰa̠l');
  const variant = result.variants.find(item => item.layer === 'narrow' && item.ipa === 'pʰa̠ɭ');
  assert.ok(variant);
  assert.equal(variant.selected, false);
  assert.equal(variant.evidence_status, 'speaker-conditioned-sociophonetic-variant-only');
  assert.ok(variant.evidence_refs.some(ref => ref.includes('10.20405/kl.2024.02.102.63')));
  assert.match(variant.environment, /word-final coda ㄹ/);
});


test('browser exposes an unselected preconsonantal coda retroflex variant', () => {
  const result = extended('물론');
  assert.equal(result.layers.narrow.ipa, 'mul.lo̞n');
  const variant = result.variants.find(item => item.layer === 'narrow' && item.ipa === 'muɭ.lo̞n');
  assert.ok(variant);
  assert.equal(variant.selected, false);
  assert.equal(variant.evidence_status, 'speaker-conditioned-sociophonetic-variant-only');
  assert.ok(variant.evidence_refs.some(ref => ref.includes('10.21437/issp.2024-5')));
  assert.match(variant.environment, /before same-word consonant/);

  const preH = extended('말하');
  assert.equal(preH.layers.narrow.ipa, 'ma̠l.ha̠');
  const preHVariant = preH.variants.find(item => item.layer === 'narrow' && item.ipa === 'ma̠ɭ.ha̠');
  assert.ok(preHVariant);
  assert.equal(preHVariant.selected, false);
  assert.match(preHVariant.environment, /before same-word onset ㅎ/);
});


test('browser selects profile [ʎ] and retains gradient [lʲ] for geminate /l/ before /i/', () => {
  const result = extended('빨리');
  assert.equal(result.layers.narrow.ipa, 'p͈a̠l.ʎi');
  const variant = result.variants.find(item => item.layer === 'narrow' && item.ipa === 'p͈a̠l.lʲi');
  assert.ok(variant);
  assert.equal(variant.selected, false);
  assert.equal(variant.evidence_status, 'gradient-coarticulation-candidate-variant-only');
  assert.ok(variant.evidence_refs.some(ref => ref.includes('10.3765/plsa.v6i1.5002')));
});


test('word-final coda stops expose optional unreleased candidates without changing primary IPA', () => {
  for (const [word, narrowPrimary, broadPrimary, candidate] of [
    ['낫', 'na̠t̚', 'nat̚', 'na̠t'], ['밖', 'pa̠k̚', 'pak̚', 'pa̠k'],
    ['밥', 'pa̠p̚', 'pap̚', 'pa̠p'], ['닭', 'ta̠k̚', 'tak̚', 'ta̠k'],
    ['값', 'ka̠p̚', 'kap̚', 'ka̠p']
  ]) {
    const result = extended(word);
    assert.equal(result.layers.narrow.ipa, narrowPrimary);
    assert.equal(result.layers.broad.ipa, broadPrimary);
    const variant = result.variants.find(item => item.layer === 'narrow' && item.ipa === candidate);
    assert.ok(variant, word + ' should expose ' + candidate);
    assert.equal(variant.selected, false);
    assert.equal(variant.evidence_status, 'source-scoped-release-variation-candidate-only');
    assert.ok(variant.evidence_refs.some(ref => ref.includes('10.1006/JPHO.1996.0016')));
    assert.ok(variant.evidence_refs.some(ref => ref.includes('10.13064/ksss.2026.18.1.021')));
  }
  const nonfinal = extended('낫다');
  assert.ok(!nonfinal.variants.some(item => item.evidence_status === 'source-scoped-release-variation-candidate-only'));
});

test('same-word coda /n/ selects [ɲ] before alveolopalatal affricates and retains [nj]', () => {
  for (const [word, primary, alternate] of [
    ['군주', 'kuɲ.d͡ʑu', 'kunj.d͡ʑu'],
    ['관점', 'kwa̠ɲ.d͡ʑʌ̹m', 'kwa̠nj.d͡ʑʌ̹m'],
    ['건축학', 'kʌ̹ɲ.t͡ɕʰu.kʰa̠k̚', 'kʌ̹nj.t͡ɕʰu.kʰa̠k̚'],
    ['권총', 'kwʌ̹ːɲ.t͡ɕʰo̞ŋ', 'kwʌ̹ːnj.t͡ɕʰo̞ŋ'],
    ['한쪽', 'ha̠ɲ.t͡ɕ͈o̞k̚', 'ha̠nj.t͡ɕ͈o̞k̚']
  ]) {
    const result = extended(word);
    assert.equal(result.layers.narrow.ipa, primary, word);
    const candidate = result.variants.find(item => item.layer === 'narrow' && item.ipa === alternate);
    assert.ok(candidate, word);
    assert.equal(candidate.selected, false);
    assert.equal(candidate.evidence_status, 'secondary-description-coda-n-palatalization-variant-only');
    assert.ok(candidate.evidence_refs.some(ref => ref.includes('1324541')));
  }
  assert.equal(extended('관 다').layers.narrow.ipa, 'kwa̠n ta̠');
  assert.equal(extended('관 점').layers.narrow.ipa, 'kwa̠n t͡ɕʌ̹m');
  assert.equal(extended('관사').layers.narrow.ipa, 'kwa̠n.sʰa̠');

  const traced = extended('군주');
  const codaTrace = traced.trace.find(item => item.layer === 'narrow' && item.source === '군');
  assert.ok(codaTrace);
  assert.equal(codaTrace.ipa, 'kuɲ');
  assert.ok(codaTrace.rule_ids.includes('narrow-coda-n-palatalization-before-affricate'));
  assert.equal(codaTrace.evidence_status, 'secondary-description-coda-n-palatalization-profile-choice');
  assert.ok(codaTrace.evidence_refs.some(ref => ref.includes('1324541')));
});


test('same-word coda ㄹ + onset ㅎ exposes a joint tap + h-deletion candidate only', () => {
  const result = extended('말하');
  assert.equal(result.layers.narrow.ipa, 'ma̠l.ha̠');
  const candidate = result.variants.find(item =>
    item.layer === 'narrow' && item.ipa === 'ma̠ɾ.a̠' &&
    item.evidence_status === 'source-scoped-h-lenition-liquid-interaction-candidate-only'
  );
  assert.ok(candidate);
  assert.equal(candidate.selected, false);
  assert.deepEqual(candidate.source_span, { start: 0, end: 2 });
  assert.ok(candidate.evidence_refs.some(ref => ref.includes('10.3765/plsa.v6i1.5002')));

  const retained = result.variants.find(item =>
    item.layer === 'narrow' && item.ipa === 'ma̠ɾ.ɦa̠' &&
    item.evidence_status === 'source-scoped-h-lenition-liquid-retained-candidate-only'
  );
  assert.ok(retained);
  assert.equal(retained.selected, false);

  const retroflexRetained = result.variants.find(item =>
    item.layer === 'narrow' && item.ipa === 'ma̠ɭ.ɦa̠' &&
    item.evidence_status === 'source-scoped-h-lenition-retroflex-liquid-interaction-candidate-only'
  );
  assert.ok(retroflexRetained);
  assert.equal(retroflexRetained.selected, false);

  const palatalH = extended('말히');
  assert.ok(palatalH.variants.some(item =>
    item.layer === 'narrow' && item.ipa === 'ma̠ɭ.ʝi' &&
    item.evidence_status === 'source-scoped-h-lenition-retroflex-liquid-interaction-candidate-only' &&
    !item.selected
  ));
  assert.ok(palatalH.variants.some(item =>
    item.layer === 'narrow' && item.ipa === 'ma̠ɾ.ʝi' &&
    item.evidence_status === 'source-scoped-h-lenition-liquid-retained-candidate-only' &&
    !item.selected
  ));
  assert.equal(palatalH.layers.narrow.ipa, 'ma̠l.çi');
  assert.ok(palatalH.variants.some(item =>
    item.layer === 'narrow' && item.ipa === 'ma̠ɾ.i' && !item.selected
  ));

  const separated = extended('말 하');
  assert.equal(separated.layers.narrow.ipa, 'ma̠l ha̠');
  assert.ok(!separated.variants.some(item =>
    item.evidence_status === 'source-scoped-h-lenition-liquid-interaction-candidate-only'
  ));
  const punctuated = extended('말,하');
  assert.ok(!punctuated.variants.some(item =>
    item.evidence_status === 'source-scoped-h-lenition-liquid-interaction-candidate-only'
  ));
  const nasal = extended('만하');
  assert.ok(!nasal.variants.some(item =>
    item.evidence_status === 'source-scoped-h-lenition-liquid-interaction-candidate-only'
  ));
});



test('browser coda retroflex candidates expose source-conditioned context metadata', () => {
  const preH = extended('말하');
  assert.equal(preH.layers.narrow.ipa, 'ma̠l.ha̠');
  assert.equal(preH.layers.narrow.profile_id, 'clippyfirst-korean-narrow-contextual-allophones-v36');
  assert.equal(preH.layers.narrow.profile_version, 36);
  const preHVariant = preH.variants.find(item => item.layer === 'narrow' && item.ipa === 'ma̠ɭ.ha̠');
  assert.ok(preHVariant);
  assert.equal(preHVariant.selected, false);
  assert.deepEqual(preHVariant.source_conditioning, {
    preceding_vowel_class: 'back',
    following_consonant_place: 'glottal',
    word_position: 'polysyllabic_word_medial',
    prosodic_environment: 'polysyllabic_word_medial',
    segmental_context: 'pre_h',
    study_effects: {
      preceding_vowel: 'lower_cog_back_vs_front',
      following_place: 'lower_cog_than_alveolar_reference',
      prosody: 'higher_cog_than_monosyllabic_word_final',
      pause: 'not_observable_from_orthography'
    },
    interpretation: 'gradient_group_effects_not_token_prediction'
  });

  const backLabial = extended('굴비');
  const labialVariant = backLabial.variants.find(item => item.layer === 'narrow' && item.ipa === 'kuɭ.bi');
  assert.ok(labialVariant);
  assert.deepEqual(labialVariant.source_conditioning, {
    preceding_vowel_class: 'back',
    following_consonant_place: 'labial',
    word_position: 'polysyllabic_word_medial',
    prosodic_environment: 'polysyllabic_word_medial',
    segmental_context: 'preconsonantal',
    study_effects: {
      preceding_vowel: 'lower_cog_back_vs_front',
      following_place: 'lower_cog_than_alveolar_reference',
      prosody: 'higher_cog_than_monosyllabic_word_final',
      pause: 'not_observable_from_orthography'
    },
    interpretation: 'gradient_group_effects_not_token_prediction'
  });

  const coronal = extended('물론');
  const coronalVariant = coronal.variants.find(item => item.layer === 'narrow' && item.ipa === 'muɭ.lo̞n');
  assert.ok(coronalVariant);
  assert.deepEqual(coronalVariant.source_conditioning, {
    preceding_vowel_class: 'back',
    following_consonant_place: 'alveolar',
    word_position: 'polysyllabic_word_medial',
    prosodic_environment: 'geminate',
    segmental_context: 'preconsonantal',
    study_effects: {
      preceding_vowel: 'lower_cog_back_vs_front',
      following_place: 'alveolar_reference',
      prosody: 'mixed_measure_specific_evidence',
      pause: 'not_observable_from_orthography'
    },
    interpretation: 'gradient_group_effects_not_token_prediction',
    geminate_evidence: {
      crosby_2021_f3_vs_word_initial: 'lower_f3_129_86_hz_p_0_0174',
      crosby_2021_auditory_place: '6_of_275_retroflex',
      crosby_seo_2025_normalized_cog_vs_monosyllabic_word_final: 'not_significant_minus_19_87_hz_p_0_719',
      interpretation: 'measure_dependent_not_categorical'
    }
  });

  const postAlveolar = extended('달자');
  const postAlveolarVariant = postAlveolar.variants.find(item => item.layer === 'narrow' && item.ipa.startsWith('ta̠ɭ.'));
  assert.ok(postAlveolarVariant);
  assert.equal(postAlveolarVariant.source_conditioning.following_consonant_place, 'post_alveolar');
  assert.equal(postAlveolarVariant.source_conditioning.study_effects.following_place, 'not_significant_vs_alveolar_reference');

  const palatalizedSibilant = extended('말시');
  const palatalizedVariant = palatalizedSibilant.variants.find(item => item.layer === 'narrow' && item.ipa.startsWith('ma̠ɭ.'));
  assert.ok(palatalizedVariant);
  assert.equal(palatalizedVariant.source_conditioning.following_consonant_place, 'post_alveolar');

  const plainSibilant = extended('말사');
  const plainVariant = plainSibilant.variants.find(item => item.layer === 'narrow' && item.ipa.startsWith('ma̠ɭ.'));
  assert.ok(plainVariant);
  assert.equal(plainVariant.source_conditioning.following_consonant_place, 'alveolar');

  const polysyllabicFinal = extended('가을');
  const finalVariant = polysyllabicFinal.variants.find(item => item.layer === 'narrow' && item.ipa === 'ka̠.ɯɭ');
  assert.ok(finalVariant);
  assert.deepEqual(finalVariant.source_conditioning, {
    preceding_vowel_class: 'back',
    following_consonant_place: 'none',
    word_position: 'polysyllabic_word_final',
    prosodic_environment: 'polysyllabic_word_final',
    segmental_context: 'word_final',
    study_effects: {
      preceding_vowel: 'lower_cog_back_vs_front',
      following_place: 'not_modeled_word_final',
      prosody: 'higher_cog_than_monosyllabic_word_final',
      pause: 'not_observable_from_orthography'
    },
    interpretation: 'gradient_group_effects_not_token_prediction'
  });

  const monosyllabicFinal = extended('말');
  const monoVariant = monosyllabicFinal.variants.find(item => item.layer === 'narrow' && item.ipa === 'ma̠ɭ');
  assert.ok(monoVariant, JSON.stringify(monosyllabicFinal.variants.map(item => item.ipa)));
  assert.equal(monoVariant.source_conditioning.word_position, 'monosyllabic_word_final');
  assert.equal(monoVariant.source_conditioning.study_effects.prosody, 'monosyllabic_word_final_reference');
  assert.equal(monoVariant.source_conditioning.study_effects.pause, 'not_observable_from_orthography');
  const geminate = extended('올린');
  const geminateVariant = geminate.variants.find(item => item.layer === 'narrow' && item.ipa === 'o̞ɭ.ɭin');
  assert.ok(geminateVariant);
  assert.equal(geminateVariant.evidence_status, 'source-scoped-geminate-retroflex-lateral-candidate-only');
  assert.ok(geminateVariant.environment.includes('same-word coda ㄹ + onset ㄹ'));

});


test('Korean Narrow lateral candidates do not invent English dark [ɫ]', () => {
  // Hwang et al. (2019) did not establish [ɫ] as a native Korean coda
  // category; Ahn (2017) reports vowel-conditioned formants and a relatively
  // clear Korean word-final lateral.
  for (const word of ['말', '물', '일본', '올린', '말하', '물론']) {
    const result = extended(word);
    assert.ok(!result.layers.narrow.ipa.includes('ɫ'));
    assert.ok(!result.variants.some(item => item.layer === 'narrow' && item.ipa.includes('ɫ')));
  }
});


test('word-medial h before rounded vowels/glides exposes optional beta and liquid interaction candidates', () => {
  for (const word of ['문화', '선호', '계획', '탕후루']) {
    const result = extended(word);
    const candidates = result.variants.filter(item => item.evidence_status === 'source-scoped-rounded-postsonorant-h-voicing-candidate-only');
    assert.ok(candidates.length, word);
    assert.ok(candidates.some(item => item.ipa.includes('β')), word);
    assert.ok(candidates.every(item => item.selected === false), word);
  }
  const liquid = extended('결혼');
  assert.ok(liquid.variants.some(item => item.evidence_status === 'source-scoped-rounded-h-lateral-interaction-candidate-only' && item.ipa.includes('ɾ.β')));
});

test('browser exposes post-sonorant nasal /h/ voicing and deletion candidates', () => {
  const cases = [
    ['신혼', 'ɕʰin.ho̞n', 'ɕʰin.ɦo̞n', 'ɕʰin.o̞n', 'alveolar_nasal', 'vowel'],
    ['감히', 'ka̠m.çi', 'ka̠m.ʝi', 'ka̠m.i', 'bilabial_nasal', 'vowel'],
    ['연휴', 'jʌ̹n.çju', 'jʌ̹n.ʝju', 'jʌ̹n.ju', 'alveolar_nasal', 'glide'],
    ['영화', 'jʌ̹ŋ.hwa̠', 'jʌ̹ŋ.ɦwa̠', 'jʌ̹ŋ.wa̠', 'velar_nasal', 'glide']
  ];
  for (const [word, primary, voicedIpa, deletedIpa, nasalPlace, following] of cases) {
    const result = extended(word);
    assert.equal(result.layers.narrow.ipa, primary);
    assert.equal(result.layers.narrow.profile_id, 'clippyfirst-korean-narrow-contextual-allophones-v36');
    assert.equal(result.layers.narrow.profile_version, 36);
    const byIpa = new Map(result.variants.filter(item => item.layer === 'narrow').map(item => [item.ipa, item]));
    for (const [ipa, status] of [
      [voicedIpa, voicedIpa.includes('ɦ')
        ? 'source-supported-postsonorant-h-voicing-candidate-only'
        : 'source-scoped-palatalized-postsonorant-h-voicing-hypothesis-only'],
      [deletedIpa, 'source-supported-postsonorant-h-deletion-candidate-only']
    ]) {
      const candidate = byIpa.get(ipa);
      assert.ok(candidate, ipa);
      assert.equal(candidate.selected, false);
      assert.deepEqual(candidate.source_span, { start: 0, end: 2 });
      assert.equal(candidate.evidence_status, status);
      assert.deepEqual(candidate.source_conditioning, {
        preceding_sonorant_place: nasalPlace,
        following_segment_class: following,
        word_position: 'same_word_medial',
        dialect: 'unknown',
        morphological_status: 'not_inferred',
        accentual_phrase_position: 'unknown',
        speech_rate: 'unknown'
      });
      assert.ok(candidate.evidence_refs.some(ref => ref.includes('10.17290/jlsk.2019..84.175')));
      if (status === 'source-supported-postsonorant-h-voicing-candidate-only') {
        assert.ok(candidate.evidence_refs.some(ref => ref.includes('2008/KoreaUniv/pdf2/20081110155125841236.pdf')));
      } else if (status === 'source-scoped-palatalized-postsonorant-h-voicing-hypothesis-only') {
        assert.ok(candidate.evidence_refs.some(ref => ref.includes('10.1017/S0025100300004758')));
        assert.ok(candidate.evidence_refs.some(ref => ref.includes('ChungI-2007-Ecology-of-PF')));
        assert.ok(candidate.uncertainty.includes('do not directly adjudicate [ʝ]'));
      }
      if (status === 'source-supported-postsonorant-h-deletion-candidate-only') {
        assert.ok(candidate.evidence_refs.some(ref => ref.includes('ART001189495')));
        assert.ok(candidate.evidence_refs.some(ref => ref.includes('10.17959/sppm.2014.20.3.357')));
      }
    }
  }
  const liquid = extended('말하');
  assert.equal(liquid.layers.narrow.ipa, 'ma̠l.ha̠');
  const voicedLiquid = liquid.variants.find(item => item.layer === 'narrow' && item.ipa === 'ma̠l.ɦa̠');
  assert.ok(voicedLiquid);
  assert.equal(voicedLiquid.selected, false);
  assert.equal(voicedLiquid.evidence_status, 'source-supported-postsonorant-h-voicing-candidate-only');
  assert.deepEqual(voicedLiquid.source_conditioning, {
    preceding_sonorant_place: 'lateral',
    following_segment_class: 'vowel',
    word_position: 'same_word_medial',
    dialect: 'unknown',
    morphological_status: 'not_inferred',
    accentual_phrase_position: 'unknown',
    speech_rate: 'unknown'
  });
  assert.ok(!liquid.variants.some(item => item.layer === 'narrow'
    && item.evidence_status === 'source-supported-postsonorant-h-deletion-candidate-only'));
});


test('non-word-initial 늬 exposes only a source-scoped [ɲi] candidate', () => {
  const result = extended('무늬');
  assert.equal(result.layers.narrow.ipa, 'mu.ni');
  assert.equal(result.layers.narrow.profile_version, 36);
  assert.equal(result.layers.narrow.profile_id, 'clippyfirst-korean-narrow-contextual-allophones-v36');
  const candidate = result.variants.find(item => item.layer === 'narrow' && item.ipa === 'mu.ɲi');
  assert.ok(candidate);
  assert.equal(candidate.selected, false);
  assert.equal(candidate.evidence_status, 'source-supported-nui-palatalization-candidate-only');
  assert.equal(candidate.source_conditioning.word_position, 'non_word_initial');
  assert.ok(candidate.evidence_refs.includes('https://doi.org/10.17959/sppm.2014.20.2.229'));
  assert.equal(extended('늬').variants.some(item => item.layer === 'narrow' && item.ipa === 'ɲi'), false);
  assert.equal(extended('니').variants.some(item => item.layer === 'narrow' && item.ipa === 'ɲi'), false);
  assert.equal(extended('무 늬').variants.some(item => item.layer === 'narrow' && item.ipa === 'mu.ɲi'), false);
});


test('browser Narrow exposes source-scoped ㅚ [we] and composed [βwe] candidates', () => {
  const result = extended('교회');
  assert.equal(result.layers.narrow.ipa, 'kjoː.ɦø̞');
  assert.equal(result.layers.narrow.profile_id, 'clippyfirst-korean-narrow-contextual-allophones-v36');
  assert.equal(result.layers.narrow.profile_version, 36);
  const oe = result.variants.find(item => item.layer === 'narrow' && item.ipa === 'kjoː.ɦwe' && item.evidence_status === 'source-scoped-oe-diphthong-variant-only');
  assert.ok(oe);
  assert.equal(oe.selected, false);
  assert.equal(oe.evidence_status, 'source-scoped-oe-diphthong-variant-only');
  assert.ok(oe.evidence_refs.some(ref => ref.includes('ART001635566')));
  const combined = result.variants.find(item => item.layer === 'narrow' && item.ipa === 'kjoː.βwe' && item.evidence_status === 'source-scoped-h-oe-interaction-hypothesis-only');
  assert.ok(combined);
  assert.equal(combined.selected, false);
  assert.equal(combined.evidence_status, 'source-scoped-h-oe-interaction-hypothesis-only');
  assert.deepEqual(combined.source_span, { start: 1, end: 2 });
});


test('Narrow exposes optional Wiktionary [ɘ(ː)] only for the exact audited 39-word subset', () => {
  const lexical = extended('건물');
  assert.equal(lexical.layers.narrow.ipa.includes('ː'), true);
  const optional = lexical.variants.find(item => item.layer === 'narrow' && item.ipa === 'kɘːn.mul');
  assert.ok(optional);
  assert.equal(optional.selected, false);
  assert.equal(optional.evidence_status, 'reference-transcription-convention-candidate-only');
  assert.ok(optional.component_source_conditioning.some(condition =>
    condition.exact_lexeme === '건물'
    && condition.first_syllable === true
    && condition.notation === 'optional-ɘ(ː)'
  ));
  assert.ok(optional.evidence_refs.includes('EV-WIKIPRON-OPTIONAL-LENGTH-39'));

  const composed = lexical.variants.find(item => item.layer === 'narrow' && item.ipa === 'kɘːn.muɭ');
  assert.ok(composed);
  assert.equal(composed.selected, false);
  assert.ok(composed.component_evidence_statuses.includes('speaker-conditioned-sociophonetic-variant-only'));
  assert.ok(composed.component_evidence_statuses.includes('reference-transcription-convention-candidate-only'));
  assert.ok(composed.component_source_conditioning.some(condition => condition.exact_lexeme === '건물'));
  assert.ok(composed.composed_from_variant_ids.length > 0);

  const unlisted = extended('거거');
  assert.equal(unlisted.layers.narrow.ipa.includes('ː'), false);
  assert.equal(unlisted.variants.some(item => item.layer === 'narrow' && item.ipa.includes('ɘː')), false);
  const extendedLexeme = extended('건물들');
  assert.equal(extendedLexeme.variants.some(item => item.layer === 'narrow' && item.ipa.includes('ɘː')), false);
});


test('word-initial ㅟ exposes [wi] and source-scoped [ɥi] candidates without selecting either', () => {
  const result = extended('위');
  assert.equal(result.layers.narrow.ipa, 'y');
  const wi = result.variants.find(item => item.layer === 'narrow' && item.ipa === 'wi');
  const yi = result.variants.find(item => item.layer === 'narrow' && item.ipa === 'ɥi');
  assert.ok(wi);
  assert.ok(yi);
  assert.equal(wi.selected, false);
  assert.equal(yi.selected, false);
  assert.ok(yi.evidence_refs.some(ref => ref.includes('1324541')));
});

test('word-initial ㅎ+ㅚ exposes composed [ɸwe] candidate without changing primary', () => {
  const result = extended('회견');
  assert.equal(result.layers.narrow.ipa, 'hø̞ː.ɡjʌ̹n');
  const candidate = result.variants.find(item => item.layer === 'narrow' && item.ipa === 'ɸweː.ɡjʌ̹n');
  assert.ok(candidate);
  assert.equal(candidate.selected, false);
  assert.equal(candidate.evidence_status, 'source-scoped-word-initial-h-oe-interaction-hypothesis-only');
  assert.ok(candidate.evidence_refs.some(ref => ref.includes('ChungI-2007-Ecology-of-PF')));
});

test('Chung coronal palatalization candidates are contextual, mirrored and unselected', () => {
  const cases = {
    '느': ['nɯ', 'ɲɯ'],
    '뉘': ['ny', 'ɲy'],
    '리': ['ɾi', 'ɾʲi'],
    '르': ['ɾɯ', 'ɾʲɯ'],
    '쉬': ['sʰy', 'ɕʰy'],
    '스': ['sʰɯ', 'ɕʰɯ'],
    '쒸': ['s͈y', 'ɕ͈y']
  };
  for (const [word, [primary, alternate]] of Object.entries(cases)) {
    const result = extended(word);
    assert.equal(result.layers.narrow.ipa, primary, word);
    const candidate = result.variants.find(item => item.layer === 'narrow' && item.ipa === alternate);
    assert.ok(candidate, word + ' -> ' + alternate);
    assert.equal(candidate.selected, false);
    assert.equal(candidate.evidence_status, 'source-supported-coronal-palatalization-candidate-only');
    assert.ok(candidate.evidence_refs.some(ref => ref.includes('ChungI-2007-Ecology-of-PF')));
  }
});

test('geminate lateral palatalization is limited to /i,j/ nuclei, not ㅟ or ㅡ', () => {
  for (const word of ['갈릉', '갈뤼']) {
    const result = extended(word);
    assert.ok(!result.variants.some(item => item.layer === 'narrow' && (item.ipa.includes('ʎ') || item.ipa.includes('lʲ'))), word);
  }
  const central = extended('갈릉');
  assert.equal(central.layers.narrow.ipa, 'ka̠l.lɯŋ');
  assert.ok(central.variants.some(item => item.layer === 'narrow' && item.ipa === 'ka̠ɭ.ɭɯŋ'));
});

test('medial ㅆ before ㅣ exposes Chung palatalization without selecting it', () => {
  const result = extended('아씨');
  assert.equal(result.layers.narrow.ipa, 'a̠.s͈i');
  const candidate = result.variants.find(item => item.layer === 'narrow' && item.ipa === 'a̠.ɕ͈i');
  assert.ok(candidate);
  assert.equal(candidate.selected, false);
  assert.equal(candidate.evidence_status, 'source-supported-coronal-palatalization-candidate-only');
  assert.ok(candidate.evidence_refs.some(ref => ref.includes('ChungI-2007-Ecology-of-PF')));
});


test('Narrow layer owns an explicit set-valued output including every emitted Narrow variant', () => {
  const result = extended('팔');
  const narrow = result.layers.narrow;
  assert.equal(narrow.output_kind, 'set-valued');
  assert.equal(narrow.output_set[0], narrow.ipa);
  assert.deepEqual(narrow.variants, result.variants.filter(item => item.layer === 'narrow'));
  for (const variant of narrow.variants) assert.ok(narrow.output_set.includes(variant.ipa));
  assert.deepEqual(validateExtendedIpaResult(result), []);
  const invalidScope = structuredClone(result);
  invalidScope.layers.narrow.output_set_scope = 'global-cartesian';
  assert.ok(validateExtendedIpaResult(invalidScope).some(error => error.includes('output_set_scope')));
  const invalid = structuredClone(result);
  invalid.layers.narrow.output_set = [invalid.layers.narrow.ipa];
  assert.ok(validateExtendedIpaResult(invalid).some(error => error.includes('represented in output_set')));
});


test('Narrow output set composes independent licensed variants in one pronunciation',()=>{
  const result=extended('첫사회생활');
  const composed='t͡ɕʰʌ̹t̚.s͈a̠.βwe.sʰɛ̝ŋ.hwa̠ɭ';
  assert.ok(result.layers.narrow.output_set.includes(composed),'independent ㅎ+ㅚ and coda ㄹ variants must compose');
  const variant=result.layers.narrow.variants.find(item=>item.ipa===composed);
  assert.ok(variant);
  assert.equal(variant.selected,false);
  assert.ok(variant.component_variant_ids?.length>=2);
  assert.deepEqual(validateExtendedIpaResult(result),[]);
});


test('Narrow output combinations stay local to each eojeol',()=>{
  const result=extended('첫사회생활 첫사회생활');
  const primary='t͡ɕʰʌ̹t̚.s͈a̠.ɦø̞.sʰɛ̝ŋ.hwa̠l';
  const composed='t͡ɕʰʌ̹t̚.s͈a̠.βwe.sʰɛ̝ŋ.hwa̠ɭ';
  assert.equal(result.layers.narrow.output_set_scope,'eojeol-local-evidence-group-composition-v2');
  assert.ok(result.layers.narrow.output_set.includes(composed+' '+primary));
  assert.ok(result.layers.narrow.output_set.includes(primary+' '+composed));
  assert.ok(!result.layers.narrow.output_set.includes(composed+' '+composed),'cross-eojeol Cartesian products must not be materialized');
});



test('Narrow Exact composes three independent evidence groups for compact eojeols',()=>{
  const lateralVelar=extended('월클');
  assert.ok(lateralVelar.layers.narrow.output_set.includes('wʌ̹ɭ.kxɯɭ'),
    'coda lateral, /kʰ/ frication and the coherent reference vowel profile must compose');
  assert.ok(lateralVelar.layers.narrow.output_set.length < 100);
  const hLateralSibilant=extended('훨씬');
  assert.ok(hLateralSibilant.layers.narrow.output_set.includes('ɸwʌ̹ɭ.ɕ͈in'),
    'rounded /h/, coda lateral and sibilant palatalization must compose');
  assert.ok(hLateralSibilant.layers.narrow.output_set.length < 100);
  const threeGroup = hLateralSibilant.layers.narrow.variants.find(item =>
    item.composition_kind === 'three-group-evidence-composition');
  assert.ok(threeGroup, 'the composed Narrow profile must retain inspectable three-group provenance');
  assert.equal(threeGroup.selected, false);
  assert.deepEqual(validateExtendedIpaResult(hLateralSibilant), []);
});

test('Narrow output set composes coherent evidence groups without exponential site subsets',()=>{
  const repeated=extended('크크크크크크크크퐁퐁이햄');
  const coherent='kxɯ.kxɯ.kxɯ.kxɯ.kxɯ.kxɯ.kxɯ.kxɯ.pʰo̞ŋ.pʰo̞ŋ.i.ɦɛm';
  assert.ok(repeated.layers.narrow.output_set.includes(coherent),'all occurrences of one source-scoped rule must form one coherent profile');
  assert.ok(repeated.layers.narrow.output_set.length < 500,'the output set must not enumerate every subset of repeated same-rule sites');
  const long=extended('결혼할지안할지도모르는');
  assert.ok(long.layers.narrow.output_set.length < 500,'long eojeols must remain bounded when several optional sites co-occur');
  assert.equal(long.layers.narrow.output_set_scope,'eojeol-local-evidence-group-composition-v2');
});

test('shared nucleus-conditioned vowel-quality targets are primary; cross-corpus marks remain variants', () => {
  const primaryCases = [
    ['범','pʌ̹m'], ['근데','kɯn.de̞'],
    ['아니라','a̠.ni.ɾa̠'], ['보안관','po̞.a̠n.ɡwa̠n']
  ];
  for (const [word, expected] of primaryCases) {
    const result = extended(word);
    assert.equal(result.layers.narrow.ipa, expected, word);
    assert.notEqual(result.layers.broad.ipa, expected, word + ' Narrow quality must not leak into Broad');
  }
  assert.equal(extended('요').layers.narrow.ipa, 'jo');
  assert.equal(extended('요').layers.broad.ipa, 'jo');
  for (const [word, primary, candidateIpa] of [['대','tɛ̝','tɛ'], ['외국','ø̞.ɡuk̚','e̞.ɡuk̚']]) {
    const result = extended(word);
    assert.equal(result.layers.narrow.ipa, primary, word);
    const candidate = result.layers.narrow.variants.find(item => item.ipa === candidateIpa);
    assert.ok(candidate, word);
    assert.ok([candidate.evidence_status, ...(candidate.component_evidence_statuses || [])].includes('reference-transcription-convention-candidate-only'));
    assert.equal(candidate.selected, false);
  }
});

test('repeated /a/ nuclei use the same deterministic Narrow quality rule without output-set explosion', () => {
  const result = extended('아아아아아아아아아아');
  assert.equal(result.layers.narrow.ipa, 'a̠.a̠.a̠.a̠.a̠.a̠.a̠.a̠.a̠.a̠');
  assert.ok(result.layers.narrow.output_set.length < 8);
  assert.equal(result.layers.narrow.output_set[0], result.layers.narrow.ipa);
});


test('source-scoped Korean narrow allophones cover geminate ㄹㄹ and aspirated ㅋ release contexts', () => {
  const geminate = extended('달러');
  const retroflexGeminate = geminate.layers.narrow.variants.find(
    item => item.ipa.replaceAll('.', '').includes('ɭɭ')
      && item.evidence_status === 'source-scoped-geminate-retroflex-lateral-candidate-only'
  );
  assert.ok(retroflexGeminate);
  assert.equal(retroflexGeminate.selected, false);
  assert.ok(retroflexGeminate.evidence_refs.some(ref => ref.includes('Appendix:Korean_pronunciation')));

  const velarBeforeEu = extended('크다');
  const velarFricative = velarBeforeEu.layers.narrow.variants.find(item => item.ipa.startsWith('kxɯ.'));
  assert.ok(velarFricative);
  assert.equal(velarFricative.evidence_status, 'source-scoped-velar-frication-candidate-only');
  assert.equal(velarFricative.selected, false);

  const velarBeforeI = extended('키');
  assert.equal(velarBeforeI.layers.narrow.ipa, 'kʰi');
  for (const ipa of ['cçi', 'kçi']) {
    const candidate = velarBeforeI.layers.narrow.variants.find(item => item.ipa === ipa);
    assert.ok(candidate, ipa);
    assert.equal(candidate.selected, false, ipa);
  }
  const velarBeforeJ = extended('큐');
  assert.equal(velarBeforeJ.layers.narrow.ipa, 'kʰju');
  for (const ipa of ['cçju', 'kçju']) {
    const candidate = velarBeforeJ.layers.narrow.variants.find(item => item.ipa === ipa);
    assert.ok(candidate, ipa);
    assert.equal(candidate.selected, false, ipa);
  }
});

test('source-scoped sibilant palatalization composes with the rounded-vowel glide', () => {
  const lenis = extended('쉬');
  assert.ok(lenis.layers.narrow.output_set.includes('ʃʰy'));
  assert.ok(lenis.layers.narrow.output_set.includes('ʃʰɥi'));
  const fortis = extended('쒸');
  assert.ok(fortis.layers.narrow.output_set.includes('ʃ͈y'));
  assert.ok(fortis.layers.narrow.output_set.includes('ʃ͈ɥi'));
  for (const [result, postalveolar, combined] of [
    [lenis, 'ʃʰy', 'ʃʰɥi'], [fortis, 'ʃ͈y', 'ʃ͈ɥi']
  ]) {
    const candidate = result.layers.narrow.variants.find(item => item.ipa === postalveolar);
    assert.ok(candidate);
    assert.equal(candidate.selected, false);
    assert.equal(candidate.evidence_status, 'source-scoped-postalveolar-sibilant-candidate-only');
    assert.ok(candidate.evidence_refs.some(ref => ref.includes('Appendix:Korean_pronunciation')));
    const interaction = result.layers.narrow.variants.find(item => item.ipa === combined);
    assert.ok(interaction);
    assert.equal(interaction.selected, false);
    assert.equal(interaction.evidence_status, 'source-scoped-iterative-palatalization-candidate-only');
    assert.ok(interaction.evidence_refs.some(ref => ref.includes('Appendix:Korean_pronunciation')));
    assert.ok(interaction.evidence_refs.some(ref => ref.includes('10.1017/9781108292351')));
  }
});


test('benchmark-correlated coda ㄹ before alveolopalatal affricates remains an unselected hypothesis',()=>{
 const result=extended('길잡이');
 const candidate=result.layers.narrow.variants.find(item=>
   item.evidence_status==='benchmark-correlated-coda-lateral-palatalization-hypothesis-only'
   && item.ipa.replaceAll('.','').includes('kiʎ')
 );
 assert.ok(candidate);
 assert.equal(candidate.selected,false);
 assert.ok(candidate.evidence_refs.some(ref=>ref.includes('sigmorphon')));
});


test('benchmark coda-stop unreleased-mark omission before sibilants is a notation-only Narrow candidate',()=>{
 for(const word of ['목숨','국수','없음','없어도']){
  const result=extended(word);
  const candidate=result.layers.narrow.variants.find(item=>
   item.evidence_status==='benchmark-correlated-coda-stop-release-notation-candidate-only'
   && !item.ipa.includes('̚') && item.ipa.includes('s͈')
  );
  assert.ok(candidate,word);
  assert.equal(candidate.selected,false);
 }
});


test('post-sonorant compound tensing is present as unselected context-conditioned candidates',()=>{
 const cases=[['걸작','source-scoped-compound-tensification-candidate-only'],['산과','source-scoped-compound-tensification-candidate-only'],['맞춤법','source-scoped-compound-tensification-candidate-only'],['결석','benchmark-correlated-post-sonorant-sibilant-tensing-hypothesis-only']];
 for(const [word,status] of cases){
  const result=extended(word);
  const candidate=result.layers.narrow.variants.find(item=>item.evidence_status===status);
  assert.ok(candidate,word);
  assert.equal(candidate.selected,false);
 }
});


test('word-initial ㅎ before /w/-initial rounded vowels exposes the source-scoped [ɸ] candidate',()=>{
 const result=extended('훨씬');
 const candidate=result.layers.narrow.variants.find(item=>
   item.evidence_status==='source-scoped-word-initial-rounded-vowel-allophone'
   && item.ipa.startsWith('ɸw')
 );
 assert.ok(candidate);
 assert.equal(candidate.selected,false);
});


test('same-word nasal geminate before /j/ exposes benchmark-correlated depalatalization',()=>{
 const result=extended('한녀');
 const candidate=result.layers.narrow.variants.find(item=>
   item.evidence_status==='benchmark-correlated-nasal-depalatalization-hypothesis-only'
   && item.ipa.replaceAll('.','').includes('ha̠nnj')
 );
 assert.ok(candidate);
 assert.equal(candidate.selected,false);
});


test('Narrow serializes Korean affricates with explicit tie bars without changing Broad', () => {
  const initial = extended('자');
  assert.equal(initial.layers.broad.ipa, 'tɕa');
  assert.equal(initial.layers.narrow.ipa, 't͡ɕa̠');
  assert.equal(initial.layers.narrow.profile_id, 'clippyfirst-korean-narrow-contextual-allophones-v36');
  assert.equal(initial.layers.narrow.profile_version, 36);
  const affricate = initial.layers.narrow.segments.find(item => item.kind === 'segment');
  assert.equal(affricate.ipa, 't͡ɕ');
  assert.equal(affricate.base, 'tɕ');
  assert.equal(affricate.features.manner, 'affricate');

  const medial = extended('아자');
  assert.equal(medial.layers.broad.ipa, 'a.dʑa');
  assert.equal(medial.layers.narrow.ipa, 'a̠.d͡ʑa̠');
  assert.ok(medial.layers.narrow.output_set.includes('a̠.d͡ʑa̠'));
});


test('Narrow primary applies shared reference vowel-quality targets while Broad remains unchanged', () => {
  const result = extended('가서소세야여요예');
  assert.equal(result.layers.narrow.ipa, 'ka̠.sʰʌ̹.sʰo̞.sʰe̞.ja̠.jʌ̹.jo.je̞');
  assert.equal(result.layers.broad.ipa, engine.convert('가서소세야여요예', { morphologyMode: 'strict', ipaProfile: 'clippyfirst-korean-broad-v1' }).ipa);
  assert.equal(result.layers.narrow.profile_version, 36);
  assert.equal(result.layers.narrow.profile_id, 'clippyfirst-korean-narrow-contextual-allophones-v36');
});

test('dictionary-attested long /ʌː/ keeps lexical length and the optional [ɘː] reference candidate', () => {
  const result = extended('없다');
  assert.equal(result.layers.narrow.ipa, 'ʌ̹ːp̚.t͈a̠');
  assert.ok(result.variants.some(item => item.layer === 'narrow'
    && item.ipa === 'ɘːp̚.t͈a̠'
    && item.selected === false
    && item.evidence_status === 'reference-transcription-convention-candidate-only'));
});


test('Narrow nucleus-conditioned vowel quality is visible in the Browser trace', () => {
  const result = extended('가');
  const item = result.trace.find(trace => trace.layer === 'narrow' && trace.source === '가');
  assert.ok(item.rule_ids.includes('narrow-reference-vowel-quality'));
  assert.match(item.environment, /Hangul nucleus ㅏ → \[a̠\]/);
  assert.ok(item.evidence_refs.includes('SRC-UGTPHON-EMNLP-2026'));
});


test('same-word geminate lateral selects [ʎ] before /i,j/ and preserves [lʲ] alternative', () => {
  for (const [word, primary] of [
    ['올린', 'o̞l.ʎin'],
    ['달린', 'ta̠l.ʎin'],
    ['꼴리다', 'k͈o̞l.ʎi.da̠'],
    ['달려', 'ta̠l.ʎjʌ̹']
  ]) {
    const result = extended(word);
    assert.equal(result.layers.narrow.ipa, primary, word);
    const conservative = primary.replace('ʎ', 'lʲ');
    const alternative = result.variants.find(item => item.layer === 'narrow' && item.ipa === conservative);
    assert.ok(alternative, word);
    assert.equal(alternative.selected, false);
    assert.equal(alternative.evidence_status, 'gradient-coarticulation-candidate-variant-only');
  }
  assert.equal(extended('몰라').layers.narrow.ipa, 'mo̞l.la̠');
  assert.ok(extended('라면').layers.narrow.ipa.startsWith('ɾa̠'));

  const result = extended('올린');
  const trace = result.trace.find(item => item.layer === 'narrow' && item.source === '린');
  assert.ok(trace);
  assert.equal(trace.ipa, 'ʎin');
  assert.ok(trace.rule_ids.includes('narrow-geminate-lateral-palatalization-before-high-front-vocoid'));
  assert.ok(trace.evidence_status.includes('source-supported-geminate-lateral-palatalization-profile'));
});

test('Narrow token error audit heading follows the active profile version', () => {
  const profile = {
    profile_id: 'test-narrow-contextual-allophones-v36',
    profile_version: 36,
    scored_tokens: 0,
    exact_matches: 0,
    character_error_rate: 0
  };
  const datasets = Object.fromEntries(['UGTPHON', 'SIGMORPHON'].map(name => [name, {
    extended_ipa: {
      narrow: profile,
      narrow_dot_normalized: { exact_matches: 0, character_error_rate: 0 }
    },
    records: { extended_narrow: [] }
  }]));
  const audit = summarizeNarrowTokenErrorAudit(datasets);
  assert.equal(audit.profile_id, profile.profile_id);
  assert.equal(audit.profile_version, 36);
  assert.match(narrowTokenErrorAuditMarkdown(audit), /^# Narrow v36 primary-output token error audit/m);
});


test('coda ㄴ before an affricate exposes benchmark-reference [n] without changing primary [ɲ]', () => {
  const result = extended('군주');
  assert.equal(result.layers.narrow.ipa, 'kuɲ.d͡ʑu');
  const candidate = result.layers.narrow.variants.find(item => item.ipa === 'kun.d͡ʑu');
  assert.ok(candidate);
  assert.equal(candidate.selected, false);
  assert.equal(candidate.evidence_status, 'benchmark-correlated-coda-n-depalatalization-reference-candidate-only');
  assert.equal(candidate.source_conditioning.selected_primary, 'ɲ');
  assert.equal(candidate.source_conditioning.reference_alternative, 'n');
  assert.deepEqual(candidate.source_conditioning.reference_corpora, ['UGTPHON']);
  assert.deepEqual(candidate.source_conditioning.contrasting_corpora, ['SIGMORPHON']);
});

test('post-sonorant ㅎ exposes a direct [ɦ] candidate after coda ㄹ without selecting it', () => {
  const result = extended('말하');
  assert.equal(result.layers.narrow.ipa, 'ma̠l.ha̠');
  const candidate = result.layers.narrow.variants.find(item => item.ipa === 'ma̠l.ɦa̠');
  assert.ok(candidate);
  assert.equal(candidate.selected, false);
  assert.equal(candidate.evidence_status, 'source-supported-postsonorant-h-voicing-candidate-only');
  assert.equal(candidate.source_conditioning.preceding_sonorant_place, 'lateral');
});





