# Korean reference-aware residual mismatch analysis — 2026-12-04

## Status

**PARTIAL — aggregate residual diagnostics verified; phonetic adjudication of the residual clusters remains open.** No new equivalence rule or benchmark score change is authorised by this report.

## Reproducible evidence

- Dedicated audit workflow: run [47391827628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47391827628), commit `addf54e8842ed959a4ed8e35a43a742f253f9ad9`, conclusion **success**.
- Uploaded artifact: `korean-reference-aware-residual-mismatch-audit`, artifact ID `15872241987`, SHA-256 `39af009e0df0f0def4e3caae4b263aa4830044c9e043f690fa1090a999cabd8c`.
- Independent full-matrix workflow: run [47392249242](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47392249242), commit `b77170c0ef9fe83062755ee327704725844c48d7`, conclusion **success**. Its artifact [15876926975](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47392249242) contains the same three-track diagnostic and the existing benchmark summaries.
- The diagnostic analyzer and its workflow were byte-identical at the dedicated audit commit and the successful full-matrix commit. The two independently generated diagnostic artifacts agree on Narrow v35 accepted Exact counts (337 / 141 / 118) and residual CER (29.715% / 28.625% / 28.615%). Corpus SHA-256 values also match across the independent runs. Generated report SHA-256 values differ because the reports were independently produced; do not treat them as byte-identical inputs.
- The diagnostic uses all 11 primary engine outputs per track, checks the 1,000 occurrence denominator and occurrence identity, and rebuilds Narrow v35 records from the pinned corpus. The public artifact contains aggregate counts only: no tokens, row IDs, raw IPA sequences or per-occurrence records.

## Narrow v35 residuals after the currently accepted alternatives

| Track | Scored | Accepted Exact | Residual mismatches | Strict Exact before alternatives | Additional Exact rescued | Residual CER on unmatched rows only |
|---|---:|---:|---:|---:|---:|---:|
| Seoul Corpus SLR113 | 966 | 337 | 629 | 6 | 331 | 29.72% |
| K-SPAN Modern | 994 | 141 | 853 | 0 | 141 | 28.63% |
| K-SPAN Conservative | 993 | 118 | 875 | 0 | 118 | 28.62% |

The scored denominator is the available-output denominator. The primary matrix's coverage-adjusted Exact rates remain 33.7%, 14.1%, and 11.8% respectively; do not substitute the raw scored-denominator rates above. The residual CER is calculated only over rows that remain non-exact after alternatives and is therefore not directly comparable with the full-corpus CER in the main matrix.

## Most frequent Narrow v35 residual segment substitutions

| Seoul SLR113 | Count | K-SPAN Modern | Count | K-SPAN Conservative | Count |
|---|---:|---|---:|---|---:|
| `ə→ʌ` | 292 | `ɐ→ʌ` | 484 | `ɐ→ʌ` | 453 |
| `e→ɛ` | 111 | `t→d` | 302 | `t→d` | 275 |
| `ŋ→n` | 60 | `tɕ→dʑ` | 196 | `tɕ→dʑ` | 181 |
| `u→o` | 57 | `k→ɡ` | 169 | `s→sʰ` | 172 |
| `s→sʰ` | 45 | `s→sʰ` | 145 | `k→ɡ` | 170 |
| `k͈→k` | 32 | `ɛ→e` | 109 | `p→b` | 93 |
| `ə→o` | 25 | `p→b` | 79 | `ɛ→e` | 75 |
| `t͈→t` | 24 | `ɛ→ø` | 62 | `ɛ→ø` | 56 |
| `m→n` | 18 | `h→ɦ` | 49 | `h→ɦ` | 53 |
| `ə→t` | 17 | `w→d` | 32 | `aː→a` | 48 |

These are segment-alignment edit counts, not counts of distinct words. The full artifact also records insertion/deletion types and up to thirty most frequent multi-edit signatures per engine.

## Interpretation and decision gates

1. **Do not collapse K-SPAN stop voicing globally.** The repeated `t→d`, `tɕ→dʑ`, `k→ɡ`, and `p→b` patterns are large enough to merit contextual inspection, but K-SPAN's declared profile preserves voicing, aspiration and fortis contrasts outside explicit accepted classes. Any extension must be environment-licensed and checked against negative controls.
2. **Do not broaden /s/ aspiration from frequency alone.** `s→sʰ` is prominent in both K-SPAN tracks and also appears in Seoul. The existing lax-/s/ notation alternative is restricted by source and vowel environment; residual counts may include contexts outside that rule, tense `ㅆ`, or a transcription convention difference. Separate these before changing the accepted class.
3. **Investigate vowel correspondences as profile-specific questions.** `ɐ↔ʌ`, `ə↔ʌ`, `ɛ↔e`, `ɛ↔ø`, and Seoul `e↔ɛ` may reflect distinct phonetic targets, broad transcription conventions, or actual lexical/phonemic differences. The existing `[ɛ̝]→[ɛ]` correction must remain intact; do not conflate vowel-quality diacritics with different vowel phonemes.
4. **Preserve length pending source-level evidence.** Conservative residuals include `aː→a`, `ɐː→ʌ`, `oː→o`, `iː→i`, `uː→u`, and `ɛː→ɛ/e/ø`. These cannot be normalised away without checking the K-SPAN reference convention and lexical/speaker scope.
5. **Treat nasal and liquid patterns narrowly.** `ŋ→n`, `n→ɲ`, `l→ɾ`, and `l→ʎ` require exact coda/onset and vowel conditioning. Existing context-specific rules should not be generalised to word-final or unrelated positions.
6. **Do not interpret context-presence counts as alignment.** The first diagnostic records whether a Hangul feature occurs anywhere in a mismatching token. This is a screening statistic only; it does not establish that the feature caused a particular IPA edit. A follow-up analyzer revision adds pattern-by-context co-occurrence counts, but these also remain non-causal until the edit is aligned to a specific Hangul syllable or morpheme.

## Next acceptance criteria

- Complete the enhanced pattern × Hangul-context aggregate cross-tab on the current PR head and inspect its artifact.
- For the high-frequency clusters above, retrieve occurrence-level examples inside CI only and align each IPA edit to the relevant Hangul syllable/phonological environment. Export only aggregate counts and anonymised pattern labels.
- Verify each candidate against primary descriptions of the relevant Seoul/K-SPAN transcription profile, including counterexamples and explicit negative environments.
- Add a new accepted alternative only if its conditioning is identifiable from the benchmark's available context, it is symmetric across prediction/reference sides, it does not collapse a phonemic contrast, and regression tests cover positive and negative cases.
- Re-run all three tracks and the full matrix after any scorer change; compare strict Exact, reference-aware Exact, CER, coverage and baseline rankings.

## Task ledger

- **DONE_VERIFIED** — aggregate-only analyzer implementation; source-ledger identity and denominator checks; 3 × 11 engine diagnostic; artifact privacy contract; independent artifact reproducibility of the baseline diagnostic counts; successful full-matrix workflow on `b77170c`.
- **PARTIAL** — enhanced pattern × Hangul-context cross-tab and tests are committed on the current PR branch; exact-head workflow/artifact verification is pending.
- **TODO** — occurrence-level phonetic adjudication of the residual clusters and evidence-backed negative controls.
- **BLOCKED** — independent matched-audio adjudication and an independently prepared Ukrainian target gold set are not available in this benchmark workflow.
- **DEFERRED** — model-based ByT5/CharsiuG2P scoring remains governed by the existing workflow policy and is not required to accept these phonetic alternatives.

The repository remains a research prototype, not release-ready.



## Evidence gate: K-SPAN lenis voicing and sibilant aspiration

The repeated K-SPAN residual pairs `t→d`, `tɕ→dʑ`, `k→ɡ` and `p→b` are consistent with a difference in how lenis onsets are rendered. They are not automatically accepted as alternatives. The current K-SPAN contract treats WorldBet as a surface-phonetic reference and preserves stop voicing, aspiration and fortisness outside explicit classes. The Seoul phonemic profile's lenis-voicing crosswalk is already restricted to between-voiced-segment contexts and is not inherited by K-SPAN.

The repository's evidence review records an important limitation: Choi, Kim & Cho (2020; source S029) found IP-medial lenis closure voicing in 93% of unfocused tokens but 7% of focused tokens in their Seoul sample; cue weighting also varied by age, gender and prosodic position. Schweizer, Ahn & Kwon (2026; S028) likewise report that word-medial stop cues differ from phrase-initial cues and depend on prosodic/vowel context. These are Seoul studies, not direct K-SPAN adjudication, but they show why a Hangul-only deterministic `t↔d` equivalence is not justified when focus, prosodic position and matched audio are unavailable. Keep these K-SPAN pairs as residual errors pending token-level evidence, not as accepted alternatives.

Likewise, do not globally collapse `s` and `sʰ`. The source register's Holliday (2012; `SRC-HOLLIDAY-2012-SEOUL-DAEGU-SIBILANTS`) concerns a lenis-aspirated /sʰ/ versus fortis /s*/ contrast across vowels; it is not evidence that aspiration is merely a notation choice in every onset. The enhanced diagnostic now distinguishes Hangul onset ㅅ from ㅆ and records the following vowel in pattern-context co-occurrence tables. These tables can identify whether a residual edit tends to co-occur with a licensed orthographic environment, but they do not identify which IPA edit belongs to which syllable.

**Decision:** no new K-SPAN stop-voicing or sibilant-aspiration alternative is added in this continuation. This is an evidence-limited decision, not a claim that the observed surface phones are impossible. A future rule would need source-profile evidence plus matched token audio or speaker/prosodic metadata and explicit negative controls.



## Exact source-syllable provenance alignment — implementation in CI

The analyzer now reuses the existing `Extended IPA` Narrow segment IR (`layers.narrow.segments`) and its `source_span` values. For each residual Narrow edit, it maps the predicted IPA segment index to the source Hangul syllable only when the normalized predicted IPA token count and the traced segment count agree. It exports aggregate edit-pattern × source-syllable-context counts (onset, nucleus, coda, word position, preceding coda and following onset), not the syllable text or row-level spans.

Fail-closed rules: if normalization changes segment count, trace coverage is incomplete, or a segment's source span covers more than one Hangul syllable, the edit is not assigned a source-syllable context. Gold-side deletions are mapped only when adjacent predicted segments resolve to the same source syllable (or the deletion is at a word edge); otherwise they remain unmapped. This is syllable-level provenance, not a claim that the edit is aligned to a sub-syllabic phone or articulatory gesture. Baseline engines have no equivalent Narrow trace and are not given fabricated source spans.

Regression coverage now includes exact syllable mapping, count-mismatch fail-closed behavior, multi-syllable-span rejection, and aggregate privacy. Official Verify [47403236191](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47403236191) passed **1,751/1,751 Browser tests**, Python regression/data integrity, and clean wheel installation on commit `3b71ce2`. The exact-head three-track artifact workflow [47403236157](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47403236157) is still running; no source-aligned residual totals are claimed until its output is inspected.


## 2026-12-04 exact source-syllable artifact — baseline before Modern vowel-rule correction

Dedicated run [47414985095](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47414985095) passed on code commit `e3627649`; aggregate-only artifact `15883444029` (SHA-256 `d0e3e341b43012bbe6f102396e7ef9f85b65c3d00b58bcc5e99dfd6f08e0319b`) was downloaded and inspected. This run verifies the actual `layer_segment_ir` provenance path. Every residual Narrow row with a trace was segment-aligned (Seoul 629/629, Modern 853/853, Conservative 875/875). Source-span-bearing rows were 505, 466 and 518 respectively; source-syllable-aligned edit operations were 927/1,163 (79.7%), 996/2,056 (48.4%) and 1,185/2,083 (56.9%). Remaining operations are unmapped where source spans are absent or deletion boundaries cannot be assigned without ambiguity; no flattened IPA-to-Hangul guess is used.

The aligned K-SPAN Modern vowel residuals expose a concrete missing profile convention: `ɛ→e` aligns to Hangul ㅔ in 35 operations, ㅖ in 14 and ㅞ in 3; `ɛ→ø` aligns to ㅚ in 30 operations. The corresponding Conservative residuals also occur (40 aligned `ɛ→e` operations across ㅔ/ㅖ/ㅞ and 45 `ɛ→ø` operations on ㅚ), but these must remain errors there because Conservative preserves the distinctions. This directly supports adding the source-defined Modern-only merger, not a global vowel collapse. The previous Modern residual had 109 `ɛ→e` and 62 `ɛ→ø` substitutions overall; aligned counts are subsets, not unique word counts.

The same baseline artifact shows no Modern vowel-length edit involving ː in substitution, insertion or deletion totals, so K-SPAN Modern length neutralization is required for profile completeness but is not expected to rescue current Narrow tokens in this sample. The refreshed post-rule matrix is running separately; these baseline counts must not be mixed with its future results.



## 2026-12-04 exact-head refresh — current residuals and scorer-ordering defect

The full three-track audit was rerun on commit `d34fcd8e9c2fec8b78e958ae6699b53312ce5f2a`. Dedicated audit run [47419613962](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47419613962) completed **success**; aggregate-only artifact `15889370590`, SHA-256 `7aa22efdf8ea77c2331f683427a022687f4c5d1c6f677def0b0c01df32589428`. The independent full matrix run [47419627247](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47419627247) also completed **success**; artifact `15890796112` contains the refreshed primary matrix and the same diagnostic.

### Refreshed Narrow v35 primary scores

| Track | Scored / eligible | Accepted Exact | Coverage-adjusted Exact | Full-track CER | Residual mismatch rows | Residual-only CER |
|---|---:|---:|---:|---:|---:|---:|
| Seoul Corpus SLR113 | 966 / 1,000 | 337 | 33.7% | 21.54% | 629 | 29.72% |
| K-SPAN Modern | 994 / 1,000 | 264 | 26.4% | 18.50% | 730 | 24.19% |
| K-SPAN Conservative | 993 / 1,000 | 227 | 22.7% | 19.41% | 766 | 24.26% |

The scored denominators are available Narrow outputs; the coverage-adjusted Exact column uses the full 1,000 eligible occurrences. Residual-only CER is calculated over non-exact rows after accepted alternatives and must not be compared directly with full-track CER. Best baseline Exact remains KoG2Padvanced 38.5% for Seoul and KoG2P 2019 at 45.7% / 33.8% for K-SPAN Modern / Conservative. Narrow therefore remains behind the best baseline in all three tracks.

### Current largest residual segment substitutions

| Seoul SLR113 | Count | K-SPAN Modern | Count | K-SPAN Conservative | Count |
|---|---:|---|---:|---|---:|
| `ə→ʌ` | 292 | `ɐ→ʌ` | 484 | `ɐ→ʌ` | 453 |
| `e→ɛ` | 111 | `tɕ→dʑ` | 159 | `s→sʰ` | 172 |
| `ŋ→n` | 60 | `s→sʰ` | 145 | `tɕ→dʑ` | 158 |
| `u→o` | 57 | `ɛ→e` | 109 | `ɛ→e` | 75 |
| `s→sʰ` | 45 | `ɛ→ø` | 63 | `ɛ→ø` | 56 |
| `k͈→k` | 32 | `h→ɦ` | 49 | `h→ɦ` | 53 |
| `ə→o` | 25 | `tɕ→t` | 37 | `aː→a` | 48 |
| `t͈→t` | 24 | `n→ɲ` | 28 | `ɐː→ʌ` | 36 |
| `m→n` | 18 | `k͈→k` | 22 | `oː→o` | 34 |
| `ə→t` | 17 | `l→ɾ` | 22 | `iː→i` | 29 |

These are segment edit operations, not unique words. The segment tokenizer now treats alveolo-palatal affricates atomically; the earlier split-looking `t→d` counts must not be carried forward as if they were independent stop substitutions.

### Source-syllable coverage

| Track | Residual rows with trace | Rows with any source span | Residual edit operations | Operations mapped to a Hangul syllable |
|---|---:|---:|---:|---:|
| Seoul | 629 / 629 | 505 | 1,163 | 927 (79.7%) |
| K-SPAN Modern | 730 / 730 | 375 | 1,491 | 676 (45.3%) |
| K-SPAN Conservative | 766 / 766 | 433 | 1,530 | 820 (53.6%) |

The mapping is to a source syllable, not a phone-level articulatory alignment. Unmapped operations remain explicitly unclassified. In particular, the large `tɕ→dʑ` residuals do not currently have edit-to-syllable source alignment in the aggregate artifact.

### What the refreshed residuals do and do not license

- **K-SPAN affricate voicing is not an accepted alternative.** The K-SPAN paper's footnote 4 omits predictable *lenis-stop* voicing between voiced segments and /s/ palatalization before /i,j/; it does not document a general `tɕ↔dʑ` correspondence. The 159 Modern and 158 Conservative residual substitutions therefore remain errors pending explicit source evidence. Co-occurrence with Hangul ㅈ or a post-sonorant context in the same token is not edit-to-syllable alignment.
- **Do not broaden lax-/s/ aspiration.** Among source-mapped `s→sʰ` residual operations, the three tracks contain 40 / 101 / 120 respectively. For K-SPAN, 18/101 Modern and 30/120 Conservative are both word-initial and before one of the directly studied high nuclei ㅣ/ㅡ/ㅜ; only 6/101 and 13/120 are word-initial before the source-described low/mid set ㅏ/ㅐ/ㅓ/ㅗ. The rest are medial/final or other nuclei. This is not evidence for a broader alternative.
- **The `ɐ→ʌ` residuals are the largest remaining vowel issue.** Source-syllable contexts concentrate on Hangul ㅓ/ㅕ/ㅝ, but the two symbols encode different vowel qualities. No global symbol collapse is justified by the benchmark counts alone.
- **K-SPAN Modern `ɛ→e` and `ɛ→ø` residuals exposed a scorer bug.** Narrow v35 emits narrow `[ɛ̝]` and `[ø̞]`; the scorer was checking Modern /e~ɛ/, /je~jɛ/ and /ø~wɛ/ pattern counts before removing vowel-quality marks. The marks were removed later, so the profile-specific rules could miss otherwise licensed Modern correspondences. The residuals in the table above are therefore a pre-fix baseline, not evidence that every such token is a genuine phonetic disagreement.
- **Conservative remains contrast-preserving.** The Modern-only mergers must not leak into K-SPAN Conservative or Seoul.

### Scorer correction now implemented; exact-head verification pending

On the continuation branch, commit `aa41fee5be4ac6bc551cc59d43fd194437f47495` moves removal of narrow vowel-quality marks before profile-specific vowel-merger checks. It preserves the base vowel identity (`[ɛ̝]→[ɛ]`, never `[e]`) and records `narrow_vowel_quality_diacritic` attribution. Regression tests added in commit `a2bf3481f3b2f624c2cd16cce5d16e26ed198f6f` cover:
- `[ɛ̝]↔[e]` for K-SPAN Modern ㅔ;
- `[jɛ̝]↔[je]` for K-SPAN Modern ㅖ;
- `[ø̞]↔[wɛ]` for K-SPAN Modern ㅚ;
- negative controls proving Conservative and Seoul do not inherit those Modern mergers.

The new benchmark, audit and Verify workflows must complete on the **current branch head** before corrected scores are published. Do not reuse the pre-fix counts as final K-SPAN Modern metrics.


### Additional provenance defect found after the refreshed artifact

The same audit exposed a second concrete instrumentation defect. Narrow serializes internal affricates such as `tɕ` as tied `t͡ɕ` in the final public IPA string, but `segmentsForLayer` previously searched for the internal untied trace string by literal substring. A single mismatch caused the segment IR to fail closed for the whole row, leaving all its source spans unavailable. This explains why the pre-fix artifact had no source-syllable alignment for the largest K-SPAN `tɕ→dʑ` residual class.

The segment builder now matches trace and final IPA with affricate tie bars ignored for alignment only, then parses the actual serialized substring so IPA spans and displayed tie bars remain intact. New regression test: `tests/extended-ipa-segments.test.mjs`, “browser Extended IPA retains syllable provenance across tied-affricate serialization”; it checks that `자나` maps the tied affricate to source span 0–1 and the following syllable to 1–2. The updated audit artifact must be inspected before replacing the previous source-span totals or claiming edit-to-syllable coverage for affricate residuals.

## Continuation: provenance coverage instrumentation (2026-12-04)

The earlier source-alignment percentages were not sufficient to explain why some residual edits could not be assigned to a Hangul syllable. The analyzer now emits aggregate-only failure categories:

- `no_trace`
- `invalid_trace_segment`
- `non_single_token_trace_segment`
- `raw_prediction_trace_count_mismatch`
- `raw_prediction_trace_token_mismatch`
- `normalized_prediction_trace_count_mismatch`
- `aligned`

It also reports `source_alignment_rate`, the fraction of residual edit operations that can be assigned to a single source syllable. This is deliberately stricter than the fraction of rows containing segment data. Multi-syllable source spans and ambiguous deletion boundaries remain unmapped.

A direct flattened-trace shortcut was considered and rejected because contextual edits and serialized affricate tie bars can make a flattened sequence differ from the final output. The Extended IPA segment IR remains the authority; it fails closed when its sequence cannot be reconciled with the serialized prediction.

System Verify [47438668268](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47438668268) passed on `2c184287c8e401f62732213d5e44a5e8463a930a`: **1,758/1,758 Browser tests**, **8/8** Python regression/data-integrity checks, and **9/9** clean wheel-install checks. The dedicated aggregate audit [47438657031](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47438657031) and independent full matrix [47438668248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47438668248) are still running. Their results must be downloaded and inspected before replacing the earlier residual tables or changing any benchmark scores.


## 2026-12-05 — K-SPAN WorldBet conversion defect discovered

The pre-correction residual profile must not be interpreted as a phonetic mismatch for /ɐ/ versus /ʌ/. K-SPAN states that its ModernPhon and ConservativePhon forms use WorldBet (Hieronymus 1994). In the cited WorldBet inventory, ASCII `^` represents IPA /ʌ/; K-SPAN Table 5 independently lists /ʌ/ in both reference tracks. The adapter incorrectly converted `^` to /ɐ/, and `j^`/`w^` to /jɐ/ and /wɐ/.

The source adapter is corrected to `^`→/ʌ/, `j^`→/jʌ/, and `w^`→/wʌ/. This is a reference serialization fix, not a new accepted alternative. The old source-aligned diagnostic contained 462 Modern and 453 Conservative /ɐ/→/ʌ/ segment-edit operations; these counts are not unique word occurrences and must not be added directly to Exact matches.

Verification on code head `c7a071d9f84898dd6661eb5c8faca613799a614f`: System Verify [47492959623](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47492959623) passed (Python regression/data integrity, Browser regression/build, clean wheel installation); Narrow Exact/CER [47492959534](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47492959534) passed. The full 11-engine matrix [47492959554](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47492959554) remains in progress. Corrected Seoul/K-SPAN Exact, CER and residual tables remain pending artifact inspection.
