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
- Shared-normalization comparison view: **PARTIAL / CI pending** in PR #531.
- Independent speaker-/dialect-/style-matched Narrow IPA gold: **BLOCKED** pending qualified acoustic/source adjudication.
- Ukrainian target quality: **not measured by these benchmarks**.
