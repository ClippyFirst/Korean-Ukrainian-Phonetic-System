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
