# Korean Narrow IPA: Candidate-oracle and word-context analysis

**Date:** 2026-11-28  
**Branch:** `feat/narrow-postsonorant-h-lenition-v21-verified-2026-11-28`  
**Verified implementation head at audit:** `8df943ca1b8fb0bd67815637b92aa1ccb7381ba3`  
**Core paired A/B:** workflow `46180199631`, artifact `15278687067`  
**Aggregate open-corpus matrix:** workflow `46180199631`, artifact `15279646280`

## 1. Purpose and interpretation

This audit asks whether the large gap between primary Extended Narrow exact match and candidate-oracle exact match is caused by missing phonetic alternatives, bad candidate selection, or mismatched reference layers. It also inspects the Hangul words surrounding the segment edits rather than treating IPA symbols as context-free substitutions.

**Candidate-oracle exact is an offline upper bound, not model accuracy.** It credits a token whenever any unselected candidate matches a corpus IPA alternative. The reference label is therefore used to choose the candidate during scoring. No candidate is selected at runtime by this diagnostic.

The corpus IPA labels are not independently adjudicated Narrow phonetic gold. Token spelling does not reveal speaker, dialect, prosodic phrasing, pause, morphology, or lexical style. The correlations below are useful for candidate generation and test design, not sufficient evidence for promoting a candidate to primary output.

## 2. Paired A/B baseline

| Metric | UGTPHON | SIGMORPHON |
|---|---:|---:|
| Eligible occurrences | 2,703 | 999 |
| Standard exact | 52.7387% | 35.8717% |
| Standard CER | 9.0130% | 14.4595% |
| Extended Narrow exact | 72.2058% | 51.3026% |
| Extended Narrow CER | 4.5519% | 9.8821% |
| Candidate-oracle exact | 89.8224% | 68.5371% |
| Candidate-oracle whole-token rescues | 476 | 172 |
| Candidate coverage | 1,189/2,703 (43.9882%) | 503/999 (50.3504%) |
| Candidate count | 1,841 | 795 |

The oracle gap is 17.6166 percentage points for UGTPHON and 17.2345 points for SIGMORPHON. Primary Narrow exact/CER did not change from v20/v21. The v22 non-word-initial `늬` candidate does not occur in either benchmark's word list and therefore does not change these scores.

## 3. Segment substitutions and word contexts

Counts below are IPA segment edit operations, not unique words. Token-type counts are shown separately.

| Substitution | UGTPHON occurrences / types | SIGMORPHON occurrences / types |
|---|---:|---:|
| `l → ɭ` | 543 / 372 | 192 / 158 |
| `h → ɦ` | 96 / 86 | 33 / 33 |
| `y → i` | 37 / 34 | 20 / 20 |
| `l → ʎ` | 33 / 33 | 57 / 35 |
| `s͈ → ɕ͈` | 32 / 25 | 7 / 7 |
| `sʰ → ɕʰ` | 28 / 7 | 1 / 1 |
| `l → ɾ` | 12 / 12 | 8 / 8 |
| `n → ɲ` | 0 / 0 | 43 / 42 |

### 3.1 Coda ㄹ: [l] versus [ɭ]

- 491/543 UGTPHON and 165/192 SIGMORPHON `l → ɭ` edits align to a Hangul coda ㄹ.
- The preceding nucleus is a back vowel in 380/543 and 121/192 edits respectively.
- Position split: word-final 240/66; preconsonantal 204/78; geminate 47/21 (UGTPHON/SIGMORPHON).
- Within preconsonantal cases, following place is distributed rather than concentrated in one class: UGTPHON labial 59, alveolar 56, velar 50, post-alveolar 23, glottal 16; SIGMORPHON labial 36, alveolar 21, velar 21.

**Decision:** retain the existing context-conditioned [ɭ] alternatives. Do not make every word-final ㄹ retroflex: spelling cannot tell whether a prosodic pause follows. The model should continue to record previous-vowel class, following-consonant place, word position, and gemination separately.

### 3.2 Onset ㄹ: [l] versus [ʎ]

All mapped `l → ʎ` substitutions occur on an onset ㄹ. In UGTPHON all 33/33 are in a same-word coda ㄴ/ㄹ + onset ㄹ context before high-front/glide nuclei. In SIGMORPHON 22/57 meet that same context; the remaining cases include word-initial or non-matching vowel contexts and should not be generalized from the geminate candidate.

The current optional coarticulatory candidate is therefore useful in the source-supported context, but the corpus does not justify categorical [ʎ] in all onset ㄹ positions. Crosby & Dalola (2021) report an F2 increase of 254.49 Hz before high-front vocoids (`p < .001`) in a 12-speaker, 74-word study. This supports coarticulatory [lʲ], not a deterministic [ʎ] mapping. See [Crosby & Dalola 2021](https://doi.org/10.3765/plsa.v6i1.5002).

### 3.3 Coda ㄴ before affricates: [n] versus [ɲ]

All 43 SIGMORPHON `n → ɲ` edits (42 word types) map to coda ㄴ before ㅈ/ㅉ/ㅊ. UGTPHON has no corresponding cluster. The existing scoped candidate produces 25 whole-token oracle rescues in SIGMORPHON.

**Decision:** retain the coda-before-affricate candidate; do not generalize it to onset /n/ before every front vowel.

### 3.4 Post-sonorant ㅎ: [h] versus [ɦ]/[ʝ]

There are 96/86 UGTPHON and 33/33 SIGMORPHON `h → ɦ` edits. Word alignment places these after coda nasals (ㄴ/ㅁ/ㅇ) and, separately, after coda ㄹ. Existing optional voiced/lenited candidates account for 61 and 19 whole-token rescues in the nasal-coda environment; separate coda ㄹ+ㅎ alternatives account for additional rescues. /h/-deletion candidates produce zero whole-token oracle rescues.

**Decision:** keep [ɦ]/[ʝ] and deletion optional and unselected. The word-level context is informative, but pause, dialect, morphology, and prosody remain unknown.

### 3.5 Coda ㄹ before ㅎ: [l] versus [ɾ]

All mapped `l → ɾ` edits occur in coda ㄹ before onset ㅎ. The engine already exposes dedicated coda ㄹ+ㅎ alternatives. This is not evidence for a general intervocalic or word-medial /l/→[ɾ] change.

### 3.6 ㅟ and glide-related variants

The `y → i` cluster maps to ㅟ contexts. Existing [ɥi]/[wi] alternatives account for 26/12 whole-token rescues, with additional initial ㅅ+ㅟ rescues 1/3. These candidates remain optional; a corpus match does not establish which realization a particular speaker produced.

### 3.7 Sibilants: avoid learning from repeated or unsupported contexts

- UGTPHON has 28 `sʰ → ɕʰ` operations but only 7 token types; 22 operations are repeated occurrences of one token type (`아끼셔`). SIGMORPHON has one occurrence. This is not a robust basis for a general palatalization rule.
- `s͈ → ɕ͈` occurs 32 times/25 types in UGTPHON and 7/7 in SIGMORPHON, mostly around ㅆ+ㅣ. Current evidence does not support categorical palatalization or automatic selection.

**Decision:** do not expand sibilant palatalization beyond the directly supported environments. Repeated occurrences of one lexical item must not be mistaken for broad lexical coverage.

### 3.8 Vowel length

SIGMORPHON has 164 vowel-quality/length substitutions across seven vowel qualities and 164 token types in this sample. Hangul spelling does not encode the required lexical length choice, and contemporary Seoul speakers vary in length realization.

**Decision:** no generic length insertion rule. A future lexical candidate requires a licensed pronunciation dictionary and a defined speaker/reference convention.

## 4. Candidate-oracle rescues by environment

| Candidate environment | UGTPHON whole-token rescues | SIGMORPHON whole-token rescues |
|---|---:|---:|
| Coda ㄹ before consonants [ɭ] | 130 | 46 |
| Coda ㄹ word-final [ɭ] | 208 | 47 |
| Coda ㄴ/ㅁ/ㅇ + onset ㅎ [ɦ]/[ʝ] | 61 | 19 |
| Coda ㄴ/ㄹ + onset ㄹ, composite geminate lateral | 27 | 20 |
| Coda ㄹ + ㅎ joint [ɭ.ɦ] | 13 | — |
| Coda ㄹ + ㅎ tap [ɾ] / deletion alternative | 10 | — |
| ㅟ [ɥi] | 26 | 12 |
| Initial ㅅ+ㅟ [ɕʰɥi] | 1 | 3 |
| Coda ㄴ before affricate [ɲ] | — | 25 |
| **Total** | **476** | **172** |

These are oracle rescues, not real-world accuracy. The candidate set is not selected at runtime. The v22 `늬` candidate is source-supported but absent from these two benchmark lists.

## 5. v22 addition: non-word-initial ㄴ+ㅢ (늬)

Choi & Oh (2014) report two production experiments in which non-word-initial `늬` /nɨy/ is realized with [ɲi] after /ɨy/ monophthongization to [i]. See [Choi & Oh 2014](https://doi.org/10.17959/sppm.2014.20.2.229).

The engine now preserves original source syllables alongside surface-rule output. This matters because the surface pipeline may already rewrite ㅢ to ㅣ before IPA candidate generation; without source provenance, the original ㄴ+ㅢ context is lost. The optional candidate is limited to same-word non-word-initial ㄴ+ㅢ. Primary `무늬` remains `mu.ni`; [ɲi] is unselected. `늬` word-initial, `니`, and cross-word `무 늬` are excluded.

## 6. Segment-aware diagnostics and coverage trade-offs

Benchmark diagnostic schema v2 now tokenizes IPA segments rather than treating each Unicode code point as a phone. Affricates use longest-match tokens; combining diacritics and length/aspiration/fortis modifiers stay attached to their base segment. It reports segment-level substitutions and how much the best unselected candidate reduces segment edit distance, even when the whole word remains non-exact.

The previous codepoint diagnostic could misreport a combined vowel-quality/length difference such as `ʌ → ɘː` as a misleading edit involving the length mark alone.

Browser-mode results also show why conditional exact must be paired with coverage. UGTPHON soft mode has 56.1858% exact among scored outputs but only 82.8339% source-resolved coverage and 46.5409% coverage-adjusted exact; super-soft coverage is 2.0348%. SIGMORPHON soft coverage is 94.2943% with 33.7337% adjusted exact; super-soft coverage is 1.5015%. Higher conditional exact under a more permissive mode is not automatically an improvement.

The updated paired schema-v2 segment-gain workflow `46189174139` was still running when this memo was first written. Its exact partial-gain totals must be appended from the uploaded artifact; do not infer them from candidate-oracle exact.

## 7. Supplemental corpus caveats

The aggregate-only matrix (artifact `15279646280`) completed for UGTPHON, SIGMORPHON, Seoul Corpus, K-SPAN Modern/Conservative, and residual IPA-Dict Korean samples.

- Seoul Corpus labels are phonemic and word-aligned, not Narrow phonetic gold.
- K-SPAN Modern and Conservative are separate reference tracks, not independent datasets. The key-vs-WorldBet cross-check warns on 22,843/41,174 matched rows; WorldBet source fields are used as primary and key fields as an independent check.
- IPA-Dict Korean is Wiktionary-derived and not independent of SIGMORPHON; orthographic overlap was excluded.
- Seoul Corpus is CC BY-NC 2.0; only aggregate output is retained. K-SPAN is CC0 1.0; the joined NIKL MKUFS2 data is KOGL Type 1 attribution. No source corpus or model weights were redistributed.

## 8. Decision and next blocker

The large candidate-oracle gap does not mean that every remaining error needs a new IPA symbol. The major error clusters already have context-conditioned candidates. The next genuine improvement is evidence-backed candidate selection and better alignment between the benchmark's reference layer and the engine's declared Narrow layer.

Do not select [ɭ], [ʎ], [ɦ]/[ʝ], [ɲ], or length variants as primary output based solely on these corpus correlations. Independent audio-backed, speaker/task-matched Narrow labels or expert acoustic review are still unavailable. CharsiuG2P/ByT5 inference remains skipped until exact model-weight licensing is resolved.

**Disposition:** research-ready, not release-ready. Primary output remains unchanged and candidate selection remains fail-closed.


## 9. v23: word-medial /h/ × rounding interaction and residual lateral contexts

The paired A/B artifact 15278687067 contains a consistent word-internal pattern that was not represented by the v22 candidate inventory:

| Corpus | Gold [β] rows missed by primary | Distinct word forms | Rows in same-word medial ㅎ + rounded-vowel/glide environment | One-segment counterfactual exact matches |
|---|---:|---:|---:|---:|
| UGTPHON | 24 | 20 | 24 | 11 |
| SIGMORPHON | 18 | 18 | 18 | 6 |

All 42 missed [β] rows are in the same structural environment: word-medial onset ㅎ after a vowel or sonorant coda, before ㅗ/ㅜ or a /w/-initial nucleus (ㅘ, ㅙ, ㅚ, ㅝ, ㅞ, ㅟ). Examples include 문화, 만화, 영화, 선호, 탕후루, 계획, 교회 and 사회. A one-segment counterfactual substitution of the ㅎ onset with [β] matches the artifact's normalized reference for 11 UGTPHON and 6 SIGMORPHON rows. This is an offline diagnostic over the saved v22 predictions, not a new benchmark score and not evidence that [β] should be selected for those speakers.

The two SIGMORPHON forms 결혼식 and 질환 additionally combine coda ㄹ before ㅎ with the [β] environment; their references contain [ɾβ]. v23 therefore adds an explicit composed [ɾβ] candidate as well as the general optional [β] candidate. Both are unselected. The composition draws on separate sources: variable pre-/h/ tap/lateral behavior (Crosby & Dalola 2021) and the word-medial voiced /h/ allophone inventory (Shin, Kiaer & Cha 2012, Table 4.6, p.77; Procházka 2020). The exact post-coda and /w/-glide combinations are not directly adjudicated token by token; see E027/S056.

### Residual [l] → [ʎ] mismatch audit

The SIGMORPHON narrow diagnostic contains 35 unique [l] → [ʎ] mismatch word types: 22 are geminate/coda-ㄹ + onset-ㄹ contexts already represented by v20/v22 candidates; the remaining 13 are coda ㄹ immediately before ㅈ/ㅉ/ㅊ, including 걸작, 길잡이, 돌잔치, 발짝, 버들치, 별자리, 불치다, 살짝, 솔직, 슬쩍, 일제, 탈주병 and 발전소. The sources reviewed for this project describe [ʎ] after a preceding lateral and before high-front vocoids, but do not establish categorical coda-ㄹ palatalization before alveolopalatal affricates. In these 13 forms the following affricate distribution is 8×ㅈ, 3×ㅉ and 2×ㅊ; only 4/13 are followed by /i/ or /e/. Thus the cluster is not reducible to a simple high-front-vowel palatalization rule. Lee & Sohn (2025) supports following-consonant manner/place and speaker conditioning of coda /l/, but its abstract does not supply the affricate-specific direction or a [ʎ] phone label. Treat these 13 as corpus-layer or speaker-specific residuals; do not add a new deterministic rule from these labels alone.

### v23 implementation boundary

- Python and browser engines now expose optional, unselected [β] candidates for same-word medial ㅎ after a vowel/sonorant coda before rounded vowels and /w/-initial nuclei.
- Coda ㄹ + ㅎ + rounded context also exposes a composed [ɾβ] candidate.
- Primary Narrow IPA remains unchanged; the candidate does not alter default results or Ukrainian adaptation.
- Profile metadata is v23; E027 points to S056. The clean-wheel v23 check passed on the first v23 code commit; a stale v22 assertion in tests/test_ipa.py was then corrected. Current full System Verify rerun is workflow 46191817032; earlier run 46191613570 failed only the browser test for the composed [ɾβ] evidence-status assertion, corrected in commit 61acb5b33eb057c36665bf65abf0795c40536086.



## 10. v22 partial segment-gain results — core paired run completed

The paired schema-v2 benchmark run 46189174139 completed its core UGTPHON/SIGMORPHON comparisons and uploaded artifact 15282005148. The workflow's later open-corpus matrix step failed because K-SPAN Dataverse returned HTTP 403 for both the versioned bundle and pinned individual file endpoints; the aggregate-summary step was therefore skipped. The earlier aggregate-only open-corpus matrix artifact 15279646280 remains the available completed cross-corpus result.

| Corpus | Primary IPA-segment error units | Best unselected candidate error units | Reduction | Tokens with any segment improvement | Unique word types improved |
|---|---:|---:|---:|---:|---:|
| UGTPHON | 1,063 | 372 | 691 (65.0%) | 595 / 2,703 (22.0%) | 473 |
| SIGMORPHON | 718 | 399 | 319 (44.4%) | 275 / 999 (27.5%) | 275 |

These are oracle-style partial-gain diagnostics: for each scored token the benchmark finds the unselected candidate that most reduces IPA segment edit distance to at least one reference variant. They are not accuracy, do not mean the best candidate is correct for a real speaker, and do not change runtime output. Whole-token candidate-oracle exact remains 89.82% UGTPHON and 68.54% SIGMORPHON, also an upper bound rather than accuracy.

Largest segment-error reductions by environment were coda ㄹ before same-word consonants (245 units UGTPHON; 97 SIGMORPHON), word-final coda ㄹ (240; 66), postsonorant nasal ㅎ voicing candidates (79; 34), coda ㄴ before alveolopalatal affricates (42 SIGMORPHON), and geminate-lateral candidates (33 UGTPHON; 22 SIGMORPHON). The ㅟ glide candidates also improve segment distance (66 units UGTPHON and 34 SIGMORPHON), illustrating why whole-word exact-match alone hides partial gains.

**Version boundary:** artifact 15282005148 benchmarks v22 candidates. The new v23 [β]/[ɾβ] candidates were added afterwards and have no measured v23 uplift yet. The v23 benchmark run 46192165745 is in progress on the source/data commit; no v23 uplift is claimed until its artifact is inspected.


## 12. Lee & Sohn (2025): context- and speaker-conditioned coda /l/

A newly located peer-reviewed 40-speaker study (Lee & Sohn 2025; S059/E028) reports that following-consonant manner/place conditions coda-/l/ velarization and retroflexion, with age and gender interactions. Its abstract describes stronger generational effects for female speakers and more restricted contextual effects for male speakers. This is directly relevant to the unresolved 13 SIGMORPHON coda ㄹ-before-affricate [ʎ] forms, but the abstract does not report affricate-specific effect sizes or classify [ʎ]. It therefore supports adding contextual/speaker variables to future error analysis, not a new deterministic IPA rule. Full-text review and matched audio remain necessary.


## v23 external diagnostic check

The v23 primary output remains unchanged by design. External UGTPHON diagnostic run 46192165787 scored 2,702 tokens: 52.7387% exact and 9.0130% CER, with one unresolved lexical/morphological token (칡칡이) and no engine errors. These figures match the prior Standard baseline; the new [β]/[ɾβ] alternatives are unselected and do not change primary output. Morphology-consensus run 46192165736 and native Korean engine vs g2pk run 46192165755 both completed successfully as diagnostics only. The v23 paired multi-engine benchmark run 46192165745 is still in progress; no v23 candidate uplift is claimed until its artifact is inspected.


## 13. Fortis sibilant palatalization: word-position interaction and abstention

The v22 segment-token alignment reports `s͈ → ɕ͈` in UGTPHON (32 operations / 25 word types) and SIGMORPHON (7 / 7). The error is not a single uniform environment: aligned UGTPHON substitutions include word-initial ㅆ+ㅣ (7), non-initial ㅆ+ㅣ (7), ㅆ+ㅣ after coda ㄹ (6), ㅅ+ㅣ after coda ㄹ (3), and smaller clusters after coda ㅂ/ㄱ; one `ㅆ+ㅛ` and several `ㅆ+ㅢ` cases remain outside the /i/ evidence. SIGMORPHON's seven substitutions are all ㅅ/ㅆ+ㅣ contexts, several following a coda.

Holliday & Reidy (2016) mention that /s*/ is sometimes palatalized before /i/, but their preliminary production subset is only six female speakers and 18 word-initial CV tokens; the poster does not provide a quantified token-level fortis result. Kong & Kang (2021), with 39 Seoul adults, report age/gender-conditioned spectral fronting of young female word-initial /s*i/, but describe it as closer to alveolar [s] than post-alveolar [ɕ]. Thus the benchmark's [ɕ͈] references cannot be generalized to all medial or tensified contexts.

**Bounded implementation decision (v24):** expose an optional, unselected `[ɕ͈]` candidate only for word-initial ㅆ+ㅣ. Primary `[s͈]` remains unchanged. No candidate is generated for medial ㅆ+ㅣ, ㅆ+ㅢ, ㅆ+ㅛ, or ㅅ made fortis by coda tensification. This is a research-only candidate, not a selected output or a claim of narrow IPA accuracy.

## 2026-11-30: post-coda ㅢ is a reference-style pattern, not a new phonological rule

The v28.1 UGTPHON residuals show a compact position-conditioned cluster: 20 tokens have non-initial ㅢ after a preceding coda; 16 are not matched by the current Narrow output set. Fifteen references use [i] in four lexical forms (`대황본의`, `염전의`, `대한민국의`, `삶의`); one uses [e] in `그놈의`. The [e] case is supported separately by NIKL Rule 5 / Q&A. The [i] pattern is a benchmark-correlated reference transcription convention, not an independently established allophone and not a blanket application of NIKL Rule 5.

The engine now exposes the post-coda [i] as a **candidate-only** Narrow variant with UGTPHON provenance, keeps the NIKL [e] variant separately rule-tagged, and does not select either automatically. This positional candidate is intended to bring the reference convention into the one Narrow Exact output set; it must not be described as a new mandatory pronunciation rule. Exact-head CI and paired benchmark are pending.
