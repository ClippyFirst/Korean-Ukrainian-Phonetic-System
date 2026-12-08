# SIGMORPHON 39 optional-length cases: source-pipeline audit

**Date:** 2026-11-29  
**Scope:** Korean medium SIGMORPHON test split; WikiPron Korean narrow IPA source  
**Status:** source provenance verified; strict benchmark scoring retained

## Executive finding

The 39 SIGMORPHON rows containing first-syllable `ɘː` are not 39 independent attestations of obligatory lexical length.

All 39 word forms were matched to the pinned 2021 WikiPron Korean narrow TSV, with identical phone sequences. All 39 corresponding English Wiktionary Korean entries were inspected: the first-syllable vowel is written with optional length, `ɘ(ː)`, and the entries state that although length remains prescribed in Standard Korean, most speakers in both Koreas no longer distinguish it.

The pinned WikiPron README documents its default scrape behavior: parentheses are removed while their contents are retained. Consequently, an input such as `ɘ(ː)` becomes `ɘː` in the extracted TSV. That is the mechanism that makes optional source notation look obligatory in the SIGMORPHON gold column.

**Decision:** do not add a generic `/ʌ/ → /ʌː/` rule and do not create 39 lexical overrides. Keep strict Narrow Exact scoring unchanged. Add only exact lexical length entries supported independently by NIKL or a specific normative source.

## Reproducible source chain

1. [SIGMORPHON 2021 task README, pinned commit](https://github.com/sigmorphon/2021-task1/blob/821bcdece5a47820872215969f275004b0abe80c/README.md) identifies the Korean data as Wiktionary-derived and CC BY-SA 3.0.
2. [SIGMORPHON Korean test TSV, pinned commit](https://github.com/sigmorphon/2021-task1/blob/821bcdece5a47820872215969f275004b0abe80c/data/medium/kor_test.tsv) contains 1,000 paired word/phone rows in the pinned repository snapshot.
3. [WikiPron README, pinned 2021 commit](https://github.com/kylebgorman/wikipron/blob/eedd3facdc121110d087e55cda936be16bbd5166/README.md) documents that the default scrape discards parentheses but retains their contents.
4. [WikiPron Korean narrow TSV, same pinned commit](https://github.com/kylebgorman/wikipron/blob/eedd3facdc121110d087e55cda936be16bbd5166/data/scrape/tsv/kor_hang_narrow.tsv) contains the exact same 39 word/phone pairs.
5. Representative Wiktionary entries: [건물](https://en.wiktionary.org/wiki/건물), [벌이다](https://en.wiktionary.org/wiki/벌이다), [연예인](https://en.wiktionary.org/wiki/연예인), [정리하다](https://en.wiktionary.org/wiki/정리하다), [전어](https://en.wiktionary.org/wiki/전어), [전철](https://en.wiktionary.org/wiki/전철). The same optional-length notation and merger note were checked across all 39 entries.

The new `scripts/audit_sigmorphon_wikipron_optional_length.py` performs the machine-checkable part of this chain in CI: it requires the exact 39-word set and compares each SIGMORPHON phone sequence with the pinned WikiPron row. It emits only aggregate provenance data and the word list, not the source IPA corpus.

## Affected 39 words

`건물`, `건축학`, `검증`, `경마`, `경상북도`, `경찰관`, `권총`, `널빤지`, `면역`, `명령`, `명명`, `벌이다`, `범어`, `변화하다`, `별자리`, `서사시`, `서식지`, `섣달`, `성감`, `성자`, `성체`, `성탄절`, `어른`, `어학`, `연골`, `연예인`, `연출`, `염세관`, `영원`, `영원하다`, `전당포`, `전략`, `전사`, `전어`, `전철`, `정리하다`, `정석`, `처녀성`, `천식`.

## Engine consequences

- The 39 long marks are a source-serialization artifact where Wiktionary used optional `(ː)`; they are not evidence that every token must be long in contemporary Seoul Korean.
- The SIGMORPHON `ɘ` versus the engine's `ʌ` remains a separate IPA transcription-convention difference. Removing `ː` alone does not resolve vowel-quality mismatches.
- Strict Narrow Exact and CER continue to use the original reference strings. No gold normalization, denominator change, or alternative-only coverage score is introduced.
- The current v27 shared lexicon now has 17 independently sourced NIKL length entries among these 39: the 12 existing entries `건물`, `검증`, `경상북도`, `경찰관`, `면역`, `성자`, `어른`, `영원`, `연출`, `전당포`, `전사`, `전철`, plus `벌이다`, `연예인`, `정리하다`, `전략`, and `권총` [권ː총] (NIKL entry 37397). The `전사` and `전철` readings remain unselected where the source is sense-dependent.
- Four further exact NIKL entries are now encoded in the shared lexicon: `벌이다` [버ː리다], `연예인` [여ː녜인], `정리하다` [정ː니하다], and `전략` [절ː략]. The source Hangul is directly attested; IPA and Ukrainian adaptation are project-derived. Ukrainian targets remain provisional.
- The two additional source-backed entries `대한민국` [대ː한민국] and `항로` [항ː노] are also encoded; `항로` is directly given as an example in Korean Standard Pronunciation Rule §19.

The remaining 22 words are not promoted from WikiPron alone: `건축학`, `경마`, `널빤지`, `명령`, `명명`, `범어`, `변화하다`, `별자리`, `서사시`, `서식지`, `섣달`, `성감`, `성체`, `성탄절`, `어학`, `연골`, `염세관`, `영원하다`, `전어`, `정석`, `처녀성`, `천식`. Some have derivative, compound, or homonymous evidence, but no exact unambiguous NIKL entry was verified in this pass. Their acceptance criterion is an exact dictionary entry, a source-scoped derivational analysis, or speaker/audio evidence—not similarity to a Wiktionary optional-length form.

## Rights and reproducibility

The 39-word [ɘ(ː)] evidence is WikiPron/SIGMORPHON-derived under the respective source terms; the 11 additional headword revisions are Wiktionary CC BY-SA 4.0 pages. The repository records source metadata and immutable revisions only; it does not vendor the WikiPron TSV or redistribute Wiktionary IPA text. Source rights and citation-only use are recorded in `research/SOURCE-REGISTER.csv`.

**Benchmark note:** the starting PR #518 branch baseline recorded 73/998 SIGMORPHON Narrow Exact matches (7.3146%) and 20.5628% CER. Post-change benchmark results are recorded in the PR workflow artifact and the master handoff; this audit itself does not alter the scoring contract.


The pinned Korean pronunciation appendix (revision 80470052, notes 5–8 and 14) independently documents the source transcription conventions used for contextual /kʰ/, sibilant and lateral candidates. Its note 14 also cautions that Seoul vowel length is no longer realized by most speakers, except some older speakers. This supports keeping all length-derived variants unselected unless exact lexical or speaker evidence is available.

## 2026-11-30 full length-mark lineage audit: 183 rows

A second, broader source check found **183** SIGMORPHON test rows containing a length mark. All **183/183** word/phone sequences exactly match a row in the pinned WikiPron Korean narrow TSV. The distribution by vowel base is: `a̠ː` 46, `ɘː` 39, `ɛː` 22, `o̞ː` 21, `iː` 18, `e̞ː` 15, `uː` 13, `oː` 5, and `ɯː` 4.

This establishes a shared source lineage for all 183 length-bearing rows. It does **not** establish that all 183 marks were optional in the corresponding Wiktionary revision or that they represent obligatory contemporary speaker length. The original 39 `ɘː` entries remain the only subset for which every Wiktionary entry was individually checked for optional `ɘ(ː)` notation. A cross-vowel review has now pinned **11 exact Wiktionary headword revisions** for additional SIGMORPHON tokens. Each page shows optional first-syllable `[V(ː)]` notation, and its long IPA string matches the corresponding pinned SIGMORPHON and WikiPron rows:

| Word | First-syllable notation | Wiktionary revision |
|---|---|---:|
| `반주` | `a̠(ː)` | 44668468 |
| `사실상` | `a̠(ː)` | 89967057 |
| `산과` | `a̠(ː)` | 61308985 |
| `구전` | `u(ː)` | 61139673 |
| `모국어` | `o̞(ː)` | 66053723 |
| `비번` | `i(ː)` | 68847896 |
| `굶다` | `u(ː)` | 83384181 |
| `보장` | `o̞(ː)` | 44256751 |
| `미신` | `i(ː)` | 62195431 |
| `곰쥐` | `o̞(ː)` | 81884582 |
| `문의` | `u(ː)` | 66073146 |

The immutable page revisions and citation-only use are registered as `SRC-WIKTIONARY-OPTIONAL-LENGTH-HEADWORDS-11`; the evidence row is `EV-WIKTIONARY-OPTIONAL-FIRST-SYLLABLE-LENGTH-11`. This is an exact, manually reviewed subset, not a generalization to the other 133 length-bearing rows without page-level optionality review.

The audit script `scripts/audit_sigmorphon_wikipron_optional_length.py` now checks three layers: exact WikiPron lineage for all 183 length-bearing rows, optional Wiktionary notation for the independently reviewed 39 `ɘ(ː)` rows, and the 11 additional exact first-syllable [V(ː)] headword revisions. It emits the matching IPA strings in the aggregate report but does not vendor or redistribute the source TSVs. Lineage alone is not treated as proof of optionality.

**Engine decision:** do not insert length generically and do not create 133 lexical overrides from the benchmark gold. Add length only when an exact independent lexical source or a page/revision-level optionality record supports the exact item. The remaining 133 rows are an evidence-review queue, not a rule.


## 2026-11-30 v29 engine decision — optional source notation inside Narrow Exact

The 39 individually reviewed Wiktionary ɘ(ː) entries and the 11 additional exact Wiktionary [V(ː)] headword revisions now contribute explicit, exact-word-conditioned length candidates to the same Browser/Python Narrow output set. All remain reference-transcription-convention candidates with exact source conditioning and selected=false. They are not lexical overrides, productive length rules, or claims about obligatory contemporary Seoul length. The primary IPA remains unchanged unless a separate exact NIKL lexical record supports length.

The v28 output-set counterfactual indicated 24 matches within the 39-word [ɘ(ː)] subset, 23 of them newly exact on SIGMORPHON. That is an analysis of the old artifact, not a v29 benchmark score. The 11 new [V(ː)] entries are now included in the same Narrow output set as unselected, exact-lexeme candidates. They do not change primary IPA or the selected NIKL lexical layer. The remaining page-unverified length rows are still excluded from lexical-length inference.

A second source-conditioned change covers sibilants before consonant-initial ㅢ (read [i] under NIKL Rule 5) and the resyllabified ㅅ component of coda ㅄ before vowel-initial ㅣ. In the v28 UGTPHON output set, these environments account for five exact-match opportunities across four token types. Candidates remain unselected because the reference corpora are not speaker-matched Narrow gold.

The shared lexicon also adds NIKL entry 37397, 권총[권ː총], as an exact first-syllable lexical-length attestation. Project IPA /kwʌːn.tɕʰoŋ/ and Ukrainian target are derived; the target remains provisional. The other 22 words in the 39-word subset are not inferred from this entry or from spelling.

**v29 acceptance:** profile version 29, the 39-word [ɘ(ː)] candidates, the 11 exact [V(ː)] candidates, and Python/Browser composition changes are committed. Exact-head CI and the paired benchmark are still pending at this checkpoint; keep the v28 verified metrics as the last published score until a v29 artifact reports both datasets, CER, engine errors and output-set cardinality.

## Addendum — exhaustive 1,000-headword cross-check (2026-12-07)

The pinned SIGMORPHON Korean test split was compared against every headword in the pinned WikiPron Korean narrow TSV, not only the original 39-word ɘː subset. All 1,000 SIGMORPHON headwords had a WikiPron match. Three headwords had a second distinct WikiPron pronunciation:
- **개장** — accepted short first-syllable form is explicitly supported by Wiktionary Etymology 2 optional [ɛ(ː)] notation, immutable revision 61829025.
- **깨다** — accepted short first-syllable form is explicitly supported by Wiktionary Etymology 1 optional [ɛ(ː)] notation, immutable revision 62230018 (2021-03-22, predating the pinned WikiPron TSV commit 2021-04-25).
- **바닥** — the extra form [pɐdɐk̚] is explicitly labeled Busan, while the SIGMORPHON primary is Standard Seoul [pa̠da̠k̚]. It is therefore not an accepted alternative for this standard-Korean track and is retained as an audited exclusion, not silently credited.

The SIGMORPHON accepted alternative inventory is therefore **52 forms**: 39 source-serialized [ɘ(ː)] forms plus 13 individually reviewed optional [V(ː)] headwords. The audit, converter, Python Narrow adapter, and tests now share the same 13-headword inventory. No generic vowel-length equivalence is introduced.

The audit also confirmed that UGTPHON's 103 comma-separated phoneme records in the pinned test JSON all belong to multi-orthographic/non-Hangul token groups; **zero eligible Hangul-only tokens** have comma-separated IPA alternatives. IPA-Dict's 54 multi-pronunciation tokens remain retained as accepted source references. Corpus-specific source references remain distinct from inferred phonetic mergers.
