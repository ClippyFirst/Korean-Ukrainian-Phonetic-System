# Narrow IPA v21: contextual error analysis

Date: 2026-11-29  
Scope: the paired v21 UGTPHON/SIGMORPHON artifact (run 46185200181; artifact 15278869634), inspected as a diagnostic reference. The corpus IPA layers are not independently adjudicated Narrow gold. Edit counts are occurrence-weighted Unicode-segment diagnostics, not phonological rule counts.

## Findings by reported substitution

| Reported edit | UGTPHON | SIGMORPHON | Context found in word forms | Engine disposition |
|---|---:|---:|---|---|
| [l] → [ɭ] | 543 (491 coda) | 190 (165 coda) | Strongly concentrated in syllable-coda ㄹ before a same-word consonant and in word-final coda ㄹ. Preceding vowel quality, following consonant place, word length and pause/prosodic position modulate the acoustic result. | Existing optional [ɭ] candidate is correctly restricted to coda contexts; keep unselected without speaker/audio/prosodic evidence. |
| [l] → [ʎ] | 33 | 55 | SIGMORPHON examples split into liquid-geminate contexts (ㄴ+ㄹ/ㄹ+ㄹ, often before /i,j/) and coda ㄹ before ㅈ/ㅉ/ㅊ. These are not one process. | Existing geminate [ʎ] candidate remains. The coda-ㄹ-before-affricate cluster is recorded as an evidence-limited coarticulation hypothesis; no categorical [ʎ] rule is added without direct acoustic evidence. |
| [n] → [ɲ] | 0 | 41 | SIGMORPHON cases are coda ㄴ immediately before same-word alveolopalatal affricates ㅈ/ㅉ/ㅊ. This is distinct from onset ㄴ before /j/-initial nuclei. | Existing optional coda-before-affricate [ɲ]/[nj] candidates cover the observed environment; no word-wide or general /n/ palatalization is inferred. |
| [ʌ] → [ː] | 0 | 39 | Segment alignment shows the actual discrepancy is [ʌ] → [ɘː] (quality plus length), not a bare length insertion. All 39 SIGMORPHON examples place the long vowel in the first syllable of the word. | Do not lengthen every initial ㅓ. Length is lexical; Korean descriptions say it is usually initial but can occur in the first syllable of a compound's second element, and is receding among younger Seoul speakers. Require a dictionary/lexical entry or audio before selecting it. |
| [h] → [ɦ] | 96 | 33 | Primarily same-word onset ㅎ after a voiced/sonorant segment: coda ㄴ/ㅁ/ㅇ + ㅎ, plus coda ㄹ + ㅎ with possible liquid resyllabification. Morphological affiliation, dialect, speech rate and Accentual Phrase position matter. | Existing optional [ɦ], [ɾɦ]/[ɾʝ], and deletion/weakening candidates remain context-scoped and unselected. The benchmark is eojeol-level and does not test cross-word sandhi. |
| [y] → [i] | 37 | 20 | This is usually not a simple [y]→[i] replacement: alignment also inserts [ɥ], yielding [ɥi], or [w], yielding [wi]. It corresponds to ㅟ diphthongization/variation, with different word-initial and postconsonantal descriptions. | Existing postconsonantal [ɥi] and word-initial [wi] candidates retained. v26 additionally exposes word-initial [ɥi] as a separate unselected variant because the UCL thesis describes /wi/ as variably [ɥi], [ø] or [y]. |
| [ø] → [e] | 0 | 17 | The examples are ㅚ: the alignment also inserts [w], yielding [we] (often with ㅎ changing to [β] or a word-initial rounded [ɸ] candidate). This is diphthongization, not a general unrounding rule [ø]→[e]. | Existing [we] and same-word-medial [βwe] candidates retained. v26 adds word-initial ㅎ+ㅚ [ɸwe] as an unselected compositional candidate; [ø] remains primary. |

## Important distinctions

1. **Coda ㄹ has more than one conditioning system.** Retroflexion [ɭ] is a sociophonetic coda variant whose rates vary with preceding vowel, following place, word length, pause and speaker. Palatal [ʎ] in liquid geminates is a separate high-front-vocoid/coarticulation issue. The SIGMORPHON coda ㄹ + ㅈ/ㅉ/ㅊ examples are a third cluster; current sources do not directly establish categorical [ʎ] there.
2. **Coda ㄴ + affricate is not onset ㄴ + /j/.** The 41 SIGMORPHON edits map to the coda-before-ㅈ/ㅉ/ㅊ environment. Do not merge this with the separate onset palatalization rule.
3. **Length is not recoverable from the grapheme alone.** The 39 [ɘː] examples all being word-initial is a useful diagnostic correlation, not a productive lengthening rule. Lexical identity and compound structure are required.
4. **ㅎ is morphologically and prosodically sensitive.** Word-internal adjacency alone is insufficient to choose [ɦ], [β], [ɸ], deletion or retained [h]. The source descriptions distinguish stem-final and non-stem-final /h/; orthography-only input does not always expose that affiliation.
5. **The v21 artifact is a hypothesis generator, not gold.** It supports identifying where the engine should expose candidates, but cannot by itself promote a candidate to the primary Narrow output.

## v26 implementation changes

- Python and browser runtimes now expose both [wi] and [ɥi] as unselected word-initial ㅟ alternatives, preserving primary [y].
- Python and browser runtimes now expose word-initial ㅎ+ㅚ [ɸwe] as an unselected composed candidate, based on Chung (2007)'s [h~ɸ] before round vowels and Oh (2012)'s [ø]/[we] alternatives.
- No automatic [ɘː] rule, no general [n]→[ɲ], and no categorical coda [ʎ] before affricates were added.
- Profile metadata is bumped to Narrow v26. Python/browser parity tests cover both new candidates.

## Evidence / follow-up

- UCL thesis, Kim (2011), Chapter 2 pp. 22–24: /wi/ may be transcribed as [ɥi], [ø] or [y]; long vowels are usually word-initial but can occur in the first syllable of a compound's second element; length is receding among younger Seoul speakers.
- Chung (2007), Chapter 2 §4 pp. 27–31: word-initial /h/ has [h~ɸ] before a round vowel, [ç] before /i/, and [x] before /ɯ/.
- Crosby & Dalola (2021), Crosby (2024), and Crosby & Seo (2025): coda-lateral variation is gradient and speaker-/context-conditioned; do not choose [ɭ] from spelling alone.
- Lee (1996), as summarized by Kim (2011), provides secondary support for [nj]/[ɲ] before /i,j,tɕ,tɕ͈,tɕʰ/; the current coda-before-affricate variant remains optional pending primary acoustic review.

Acceptance for the next benchmark: report exact and partial segment gain separately for each corpus, split by the environments above, and show regressions as well as rescues. Do not score candidate-oracle matches as Narrow accuracy.


## v27: expanded coronal palatalization environments — 2026-11-29

Chung (2007), Chapter 2 §4, pp. 27–31, explicitly describes /s, s', n, l, r/ as alveolo-palatal before /i, y, ɨ/, giving [ɕ, ɕ', ɲ, ʎ, rʲ]. The same passage distinguishes onset rhoticization of /l/ and coda [l], and the following page describes /h/ allophones by vowel context. This is a more direct basis for the segmental palatalization candidates than the earlier narrow onset-/j/ and secondary coda-before-affricate descriptions.

### v27 engine additions

- Python and browser runtimes now expose unselected, source-linked variants for onset ㄴ before ㅣ/ㅟ/ㅡ ([ɲ]), onset ㄹ before ㅣ/ㅟ/ㅡ ([ɾʲ]), and ㅅ/ㅆ before ㅟ/ㅡ ([ɕʰ]/[ɕ͈]).
- The existing liquid-geminate [lʲ]/[ʎ] candidate now also recognizes ㅟ and ㅡ, the source-described /y, ɨ/ nuclei.
- Primary Narrow strings remain unchanged. This is deliberate: Chung's phonological generalization is not token-level acoustic adjudication for these corpus examples, and the current data lack speaker/dialect/style metadata.
- No new coda ㄹ→[ʎ] rule before ㅈ/ㅉ/ㅊ was added: the corpus cluster is real in the diagnostic alignment, but this source does not directly establish that environment.
- No productive [ʌ]→[ɘː] rule was added. Length remains lexical and speaker-dependent.
- Narrow profile metadata is now v27. The source register and sources.csv scope for S057 were expanded. New Python and browser regression cases cover 니/느/뉘, 리/르, 쉬/스 and 쒸.

### v27 Narrow Exact — verified set-valued score

The v27 paired artifact [run 46274827808](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46274827808), artifact `15315771923`, uses the schema-1.3 set-valued contract. The primary Narrow form, all emitted evidence-tagged Narrow variants, and compatible non-overlapping within-eojeol compositions are scored together as the one Narrow Exact output set. Narrow CER is the minimum edit distance over the same set.

| Dataset | Scored | Narrow Exact | Narrow CER |
|---|---:|---:|---:|
| UGTPHON | 2,702 | 206/2,702 · 7.6240% | 19.1652% |
| SIGMORPHON | 998 | 71/998 · 7.1142% | 20.6253% |

These are diacritic-preserving Narrow scores. Earlier 72.21% / 51.30% single-form values and 90.56% / 70.64% set-membership values used a lossy normalizer and are invalid as current Narrow Exact. They remain historical diagnostics only; do not restore the feature-collapsing normalizer.

The v27 changes expand the engine-declared set, but the primary metric is already the set-valued Narrow Exact. There is no separate alternative-coverage uplift metric to optimize. The low current Exact scores show that the remaining work is substantive IPA correspondence, not coverage reporting. Corpus labels are not independently adjudicated speaker-/dialect-/style-matched Narrow gold, so this remains cross-layer agreement rather than normative phonetic accuracy.

## Diacritic-preserving Narrow Exact vowel mismatch review — 2026-11-29

The current set-valued Narrow Exact artifact (run 46274827808, artifact 15315771923) reports 7.6240% UGTPHON Exact / 19.1652% CER and 7.1142% SIGMORPHON Exact / 20.6253% CER. The dominant symbol-level mismatch families include `a/a̠`, `ʌ/ʌ̹`, `o/o̞`, `ɛ/ɛ̝` and `e/e̞`. These are not automatically productive orthography-conditioned allophones.

New source review added S062–S065 and evidence E032–E035:

- Lee (2023), S062/E032, finds /e/–/ɛ/ realization differences by syllable position and speaker group; word-final position shows the greatest confusion, while F2 differences remain. This supports position-/speaker-aware analysis, not a universal [e̞] or [ɛ̝] rewrite.
- Lee (2025), S063/E033, reports /o/–/u/ overlap conditioned by word position, morpheme type, age and gender; younger speakers show more overlap, and female speakers show /o/-raising. This is not evidence for a blanket [o̞] output.
- Lee & Cho (2021), S064/E034, report an age-/gender-conditioned /e/–/ɛ/ merger across 66 speakers and 1,056 vowel tokens; the merger diffused across gender groups over generations.
- Chung (2022), S065/E035, argues the modern Seoul /e/–/ɛ/ merger remains incomplete and discusses contextual allophony and neutralization; the abstract does not supply an exact narrow-phone rule.

**Implementation decision:** no global vowel diacritic substitutions were added. The reviewed studies establish variation and conditioning, but the available abstract-level evidence does not provide a deterministic mapping from Hangul position to the exact reference symbols. The UGTPHON/SIGMORPHON IPA labels are not speaker-/dialect-/style-adjudicated Narrow gold. Adding `a̠`, `ʌ̹`, `o̞`, `ɛ̝` or `e̞` everywhere would overfit corpus conventions and conflate sociophonetic variation with phonological rules.

**Acceptance blocker:** to promote a vowel rule, obtain full-text primary acoustic evidence with exact segmental context and speaker metadata, or licensed matched audio with independently adjudicated IPA. Keep the current alternatives source-scoped, unselected and inside the compositional Narrow Exact output set only when independently licensed.


### Segment-level mismatch audit on the verified v27 artifact

The artifact's segment-token alignment (schema 2; affricates tokenized as units and modifiers attached to their segments) shows that the dominant Exact disagreements are vowel-quality diacritics, not missing consonant-rule coverage:

| Segment substitution | UGTPHON occurrences | SIGMORPHON occurrences |
|---|---:|---:|
| `a → a̠` | 2,060 | 771 |
| `ʌ → ʌ̹` | 1,267 | 364 |
| `o → o̞` | 897 | 291 |
| `ɛ → ɛ̝` | 465 | — |
| `e → e̞` | 436 | 110 |

These five substitutions alone account for 5,125 of 5,403 UGTPHON segment substitutions and 1,536 of 1,842 SIGMORPHON substitutions. Counts are occurrence-weighted and represent alignment differences against the supplied reference IPA, not independently validated production errors.

**Source cross-check:** Lee (2025; S063/E033) reports Seoul /o/-raising and overlap with /u/ that varies by word position, morpheme type, age and gender. This does not support a blanket `o → o̞` lowering rule; the direction in the corpus labels is opposite to the reported /o/-raising, and the study does not supply a deterministic per-Hangul narrow-phone mapping. Lee (2023; S062/E032) and Chung (2022; S065/E035) support position-/speaker-sensitive /e/–/ɛ/ variation and contextual allophony, but their surfaced evidence does not adjudicate the exact [e̞]/[ɛ̝] tokens in these corpora. No inspected primary source currently licenses a global `a̠` or `ʌ̹` mapping for the unknown speakers represented here.

**Decision:** no global vowel variants or primary substitutions were added. Do not optimize Narrow Exact by copying corpus diacritics into every context. The next admissible step is token-/environment-level analysis backed by full acoustic tables or licensed audio and speaker/dialect/style metadata. Until then, these are evidence-limited transcription-convention mismatches, not productive orthography-conditioned rules.


### v27 sibilant interaction added to Narrow Exact

Chung (2007, ch. 2 §4, pp. 27–31) describes coronal non-stop palatalization before /i, y, ɨ/. The implementation now exposes source-scoped unselected candidates for ㅅ/ㅆ before /j/-initial nuclei and for a post-coda-fortis allophone of ㅅ before /i/ or a /j/-initial nucleus. This composes the already-realized fortis output with palatalization; it does not rewrite the primary IPA. The candidates are part of the same Narrow `output_set` used by Exact/CER.

The regression fixtures cover 쇼 → [ɕʰjo], 쑈 → [ɕ͈jo] and 랍시고 with post-coda fortition plus [ɕ͈i]. On the paired test splits this changed UGTPHON Exact from 205 to 206 (7.6240%) and CER from 19.2958% to 19.1652%; SIGMORPHON Exact remained 71/998 (7.1142%) while CER improved from 20.7400% to 20.6253%. Latest artifact: run 46274827808, artifact 15315771923. No broad generalization or primary-form selection is made.

## Latest Narrow reference-layer audit and NIKL length correction — 2026-11-29

The latest verified set-valued Narrow artifact is run 46283854547 (artifact 15319471155). The primary metric remains diacritic-preserving and set-valued:

| Dataset | Scored | Narrow Exact | Narrow CER |
|---|---:|---:|---:|
| UGTPHON | 2,702 | 206/2,702 · 7.6240% | 19.1616% |
| SIGMORPHON | 998 | 73/998 · 7.3146% | 20.5003% |

The exact counts did not change. SIGMORPHON CER improved from 20.5628% to 20.5003% after exact lexical length was restored for NIKL-attested forms. UGTPHON CER remained 19.1616%.

### Reference convention decomposition (diagnostic only)

The current artifact has the following high-frequency substitutions:

| Reference difference | UGTPHON | SIGMORPHON |
|---|---:|---:|
| a → a̠ | 2,061 | 771 |
| ʌ → ʌ̹ | 1,267 | 364 |
| o → o̞ | 897 | 292 |
| ɛ → ɛ̝ | 464 | — |
| e → e̞ | 436 | 110 |

These five families account for 5,125/5,366 (95.5%) of UGTPHON segment substitutions and 1,537/1,830 (84.0%) of SIGMORPHON segment substitutions.

A counterfactual diagnostic removes only the four vowel-quality marks ̠, ̹, ̞, ̝ from vowel symbols and compares the result against the same engine-declared Narrow output set. It produces 2,517/2,702 (93.15%) for UGTPHON and 729/998 (73.05%) for SIGMORPHON. It preserves length and consonant distinctions. This is not an accuracy metric, not the public Exact score, and not a normalization applied by the engine. It demonstrates that much of the low strict Exact score is due to mismatched vowel-quality transcription conventions.

After this quality-mark-only neutralization, 185/2,702 UGTPHON tokens and 269/998 SIGMORPHON tokens still differ. The most frequent remaining SIGMORPHON edits include missing ː (134), missing ɘ (39), ʌ → ː (39), l → ɭ (24), unreleased-stop mark loss (15), aspirated-to-fortis marking (14), l → ʎ (11) and h → ɸ (11). These are character-alignment diagnostics, not phonological event counts.

### Evidence-backed engine correction

NIKL dictionary entries and the NIKL Standard Pronunciation Rule 19 example support exact lexical length for:

- 대한민국 [대ː한민국]
- 다하다 [다ː하다]
- 대형 [대ː형]
- 돌다 [돌ː다]
- 매번 [매ː번]
- 말씀하다 [말ː씀하다]
- 항로 [항ː노]

The Python and Browser runtimes now apply these only to the first syllable of the exact lexical item. A regression exposed and fixed a previous repeated-syllable bug in which a later identical syllable could also be lengthened. 개장 is a deliberate negative control: NIKL gives [개장], so no long-vowel override is applied despite the SIGMORPHON label.

No generic a̠, ʌ̹, o̞, e̞, ɘː, ɭ or ɸ rule was promoted. The corpus labels do not establish speaker-, dialect-, style- and context-matched narrow phones. Without licensed matched audio or independent IPA adjudication, these remain reference-convention or evidence-limited differences. No audio or expert IPA labels were required for the NIKL lexical-length software correction.

### Verification

- Narrow Exact/CER: run 46283854547, artifact 15319471155 — PASS.
- System Verify: run 46283854662 — Python regression/data integrity PASS; clean wheel PASS; Browser 1,544/1,544 PASS; rights gate and production build PASS.
- Official NIKL metadata-only inventory was skipped by workflow policy; no pass claimed.
- Full multi-engine run 46283854608 remained pending/no jobs at last inspection.
