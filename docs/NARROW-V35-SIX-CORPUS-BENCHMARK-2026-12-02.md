# Narrow v35 — six-corpus benchmark results (2026-12-02)

## Execution evidence

- Benchmark run: [46966030176](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46966030176)
- Exact code head: `0a7b86956e2b01b87718b2efc670ce1dd06295b3`
- Branch: `fix/narrow-v35-six-corpus-version-gate-2026-12-02` (stacked PR #529, based on v35 feature PR #528)
- Primary job: **SUCCESS**; all 26 main steps completed successfully.
- Step 24, “Score Narrow v35 primary Exact/CER and dot-only diagnostic on all six prepared corpora”: **SUCCESS**.
- Step 25 aggregate builder: **SUCCESS**; six multi-engine tracks and ten Browser mode reports were summarized.
- Narrow profile: `clippyfirst-korean-narrow-contextual-allophones-v35`, version 35.
- Engine errors: **0** on all six Narrow tracks.

This is an exact-head CI result, not a locally rerun benchmark. The workflow prepared the six repository tracks: UGTPHON, SIGMORPHON 2021 Korean, Seoul Corpus SLR113 phonemic IPA, K-SPAN Modern, K-SPAN Conservative, and IPA-Dict Korean.

## Narrow v35 primary-only scores

The Narrow scorer compares exactly one deterministic primary IPA output against one canonical reference. Unselected variants do not rescue Exact/CER.

| Track | Eligible | Scored | Strict Exact | Strict CER | Dot-only Exact | Dot-only CER |
|---|---:|---:|---:|---:|---:|---:|
| UGTPHON | 2,703 | 2,702 | 7.2909% | 23.6498% | **68.4308%** | **3.8957%** |
| SIGMORPHON 2021 | 999 | 998 | 0.0000% | 22.8801% | **58.1162%** | **6.6131%** |
| Seoul Corpus SLR113 | 1,000 | 966 | 0.6211% | 96.1689% | 0.6211% | 72.9583% |
| K-SPAN Modern | 1,000 | 994 | 0.0000% | 85.4414% | 0.6036% | 61.4397% |
| K-SPAN Conservative | 1,000 | 993 | 0.0000% | 81.1964% | 0.6042% | 58.5707% |
| IPA-Dict Korean | 946 | 943 | 1.4846% | 23.4459% | **58.5366%** | **4.6362%** |

**Strict contract:** NFC only; preserve syllable dots, tie bars, diacritics, length and tone.  
**Dot-only diagnostic:** NFC, then remove only literal syllable dots. All other symbols remain significant. CER uses reference-character count and Unicode-codepoint Levenshtein distance.

## Set-valued Narrow alternative diagnostic — Seoul and K-SPAN (2026-12-03)

The existing Narrow v35 report also evaluates the declared eojeol-local output set (primary plus context-composed variants) against each occurrence's corpus reference. This is a **best-of-set oracle diagnostic**, not primary-output accuracy: it allows the reference to select the closest emitted candidate. The primary-only strict Exact/CER above remains unchanged.

| Track | Scored | Primary strict Exact / CER | Set-valued oracle Exact / CER | Exact provenance: primary / source-backed / reference-convention / hypothesis | Candidate forms: total / exact (form precision) |
|---|---:|---:|---:|---:|---:|
| Seoul | 966 | 0.6211% / 96.1689% | **1.8634% / 85.5541%** | 6 / 2 / 0 / 10 | 2,784 / 18 (0.6466%) |
| K-SPAN Modern | 994 | 0.0000% / 85.4414% | **0.0000% / 73.8830%** | 0 / 0 / 0 / 0 | 5,724 / 0 (0.0000%) |
| K-SPAN Conservative | 993 | 0.0000% / 81.1964% | **0.4028% / 70.6407%** | 0 / 3 / 1 / 0 | 5,800 / 4 (0.0690%) |

Output-set cardinality (including the primary): Seoul mean 2.784 / median 2 / p95 8 / max 50; K-SPAN Modern mean 5.724 / median 4 / p95 18 / max 108; K-SPAN Conservative mean 5.800 / median 4 / p95 19 / max 160.

The oracle CER is the minimum Unicode-codepoint edit distance over the declared output set for each scored occurrence, divided by the same reference-character denominator. It is not the sum of errors across candidate forms. Candidate-form precision is exact matching forms divided by the per-occurrence de-duplicated normalized forms accumulated across the scored corpus; it exposes the cost of a large candidate set.

**Provenance matters:** Seoul's 12 variant-only exact rescues consist of 2 source-backed phonetic candidates and 10 research-hypothesis candidates. K-SPAN Modern has no exact match in its declared output sets. K-SPAN Conservative has 3 source-backed phonetic matches and 1 explicit reference-convention match. These categories must not be collapsed into one claim of verified acoustic accuracy.

The prepared Seoul and K-SPAN rows contain one canonical IPA reference per scored occurrence; they do not supply a list of multiple gold pronunciations for each occurrence. Therefore this evaluation is multi-output Narrow versus the corpus's single reference, not invented multi-reference gold. Seoul's reference remains phonemic word-level IPA rather than Narrow phonetic gold; K-SPAN remains surface-phonetic but not independently speaker-matched/adjudicated Narrow gold. The K-SPAN key/WorldBet source discrepancy warning is unchanged.

These values were extracted from the successful v35 six-corpus CI run [46966030176](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46966030176), step 24's narrow_variant_diagnostics. PR [#531](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/531) now adds these three tracks' aggregate-only oracle metrics to the retained summary artifact; exact-head verification of that retention change is pending. No source corpora, gold annotations, primary IPA, or scoring denominators are changed.

## Context against Native and KoG2P

The following Native and KoG2P scores come from the same multi-engine run and its shared legacy IPA normalization. They are shown beside Narrow's dot-only values to expose the corpus pattern, **not as a final apples-to-apples ranking**: Narrow's dot-only diagnostic uses a stricter, different normalization contract and IPA-Dict uses a smaller single-reference cohort.

| Track | Native Exact / CER | KoG2P 2019 Exact / CER | Narrow v35 dot-only Exact / CER |
|---|---:|---:|---:|
| UGTPHON | 52.63% / 9.02% | 27.30% / 19.51% | **68.43% / 3.90%** |
| SIGMORPHON 2021 | 39.78% / 13.19% | 18.72% / 21.83% | **58.12% / 6.61%** |
| Seoul phonemic IPA | 14.80% / 39.84% | **21.20% / 32.02%** | 0.62% / 72.96% |
| K-SPAN Modern | 10.87% / 27.78% | **25.00% / 15.65%** | 0.60% / 61.44% |
| K-SPAN Conservative | 7.55% / 27.45% | **18.80% / 16.15%** | 0.60% / 58.57% |
| IPA-Dict Korean | 41.27% / 9.93% | 14.40% / 22.07% | **58.54% / 4.64%** |

### Interpretation limits

- Seoul's IPA reference is explicitly **phonemic word-level reference, not Narrow phonetic gold**. Its low Narrow agreement must not be described as measured narrow-acoustic accuracy.
- K-SPAN Modern and Conservative are surface-phonetic tracks, but their annotations are not independently adjudicated speaker-matched Narrow gold. Their source join also retains the repository's separate 22,843 key/WorldBet discrepancy warning.
- UGTPHON, SIGMORPHON and IPA-Dict references are corpus annotations, not independent acoustic adjudication of v35 allophones.
- IPA-Dict excludes 54 multi-pronunciation tokens instead of selecting an arbitrary pronunciation; 943 of 946 retained tokens were scored.
- These are Korean IPA agreement diagnostics. They do not measure Ukrainian target-transcription quality.

## Comparable-normalization follow-up

The dot-only values are not directly comparable with Native/KoG2P because the latter use the legacy shared IPA normalizer (NFD canonicalization, `g → ɡ`, removal of tie bars, spaces, syllable dots and four selected narrow diacritics).

PR [#531](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/531) adds a third Narrow diagnostic that applies that exact shared normalizer to the same Narrow primary-only scored rows, while preserving the strict and dot-only metrics unchanged. Exact-head multi-engine run [46982291248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46982291248) is **IN_PROGRESS** at the time of this note; no shared-normalization Narrow values are claimed here. Even after normalization parity, the Narrow reference policy and scored cohort remain narrower on IPA-Dict, and the reference-layer limitations above remain.

## Status

- Six-corpus Narrow v35 execution and strict/dot-only score generation: **DONE_VERIFIED**.
- Shared-normalization comparison view: **PARTIAL / multi-engine exact-head rerun pending** in PR #531; the code path and regression/build gates pass, but no new shared-normalization scores are claimed until the six-corpus run and artifact are inspected.
- Set-valued Seoul/K-SPAN oracle calculation: **DONE_VERIFIED** in run [46966030176](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46966030176), step 24; aggregate-only retention is **PARTIAL** pending the updated multi-engine artifact.
- PR #531 exact-head System Verify [46987278424](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987278424) and paired Narrow scoring/tests [46987278257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987278257) passed on code/test head `6c32c25b99a0b848d9174dd05e13290252ddbce8`.
- Independent speaker-/dialect-/style-matched Narrow IPA gold: **BLOCKED** pending qualified acoustic/source adjudication.
- Ukrainian target quality: **not measured by these benchmarks**.


## Reference-aware primary score added — 2026-12-03

A separate reference-aware Exact/CER is now being added for the **Narrow v35 primary output** on Seoul SLR113, K-SPAN Modern and K-SPAN Conservative. It does not select candidate variants and does not replace strict, dot-only or shared-normalization metrics. The accepted mappings are explicitly profile- and context-conditioned: selected narrow vowel-quality marks, unreleased coda stops, intervocalic [ɾ]/[l], and (Seoul phonemic only) contextual lenis voicing plus [ɨ]/[ɯ] notation. Aspiration, sibilant place, vowel length and unconditioned voicing remain contrasts.

The new metric is calculated in-memory in scripts/benchmark_extended_ipa_ab.mjs and retained as aggregate-only fields by the step-24 workflow summary (schema version 4). It is separate from the existing best-of-output-set candidate oracle and source-nucleus reference-convention candidate diagnostic. Full scoring contract: [Reference-aware Narrow v35 scoring](REFERENCE-AWARE-IPA-SCORING-2026-12-03.md).

Status: **PARTIAL** — scorer and tests are implemented; exact-head CI and aggregate artifact inspection are pending. Do not quote corpus percentages until the new six-corpus run completes. Acoustic confirmation remains **BLOCKED** pending matched, rights-cleared audio and expert adjudication.


Exact-head follow-up evidence (head 8fa6b9fbfdde5e676b5f44d7400f09c124a6e82c): PR #531 System Verify [47196736451](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47196736451) passed; the Narrow IPA primary Exact/CER workflow [47196736558](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47196736558) passed all steps, including Narrow scoring contract tests and paired UGTPHON/SIGMORPHON scoring. The first full multi-engine run [47196736636](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47196736636) was cancelled by subsequent commits. A fresh exact-head run on `0d94b381c31027656bd56b0eab6bb67535759a8c` is active: [47198989661](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47198989661). It has passed setup, dependency/license checks, UGTPHON and SIGMORPHON input validation, adapter tests, training-readiness audit, holdout packet generation and the paired standard-vs-Extended IPA benchmark. Its multi-engine comparison step is still running; the Seoul/K-SPAN reference-aware scores and schema-v4 aggregate artifact are not yet verified.
