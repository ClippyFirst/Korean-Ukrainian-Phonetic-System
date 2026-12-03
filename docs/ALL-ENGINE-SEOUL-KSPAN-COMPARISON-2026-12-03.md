# Full engine comparison: Seoul SLR113 and K-SPAN Modern / Conservative

**Prepared:** 2026-12-03  
**Scope:** all ten baseline engines in the repository multi-engine portfolio plus ClippyFirst Narrow v35, evaluated separately on the three requested reference tracks. This measures Korean IPA reference agreement, not Ukrainian target accuracy or universal phonetic quality.

## Executive result

**KoG2P 2019 leads all 11 compared profiles on all three tracks by both Exact and CER.** ClippyFirst Native is ahead of Narrow v35 on every track. Narrow ranks **9th/11 on Seoul Exact, 10th/11 on both K-SPAN Exact tracks, and 9th/11 by CER on all three tracks** under the shared comparison normalization.

| Track | Best engine | Best Exact | Best CER | Native Exact / CER | Narrow v35 Exact / CER |
|---|---|---:|---:|---:|---:|
| Seoul SLR113 phonemic IPA | KoG2P 2019 | 21.20% | 32.02% | 14.30% / 39.84% | 12.80% / 43.47% |
| K-SPAN Modern | KoG2P 2019 | 25.00% | 15.65% | 10.80% / 27.78% | 6.00% / 33.22% |
| K-SPAN Conservative | KoG2P 2019 | 18.80% | 16.15% | 7.50% / 27.45% | 3.90% / 33.58% |

Exact is coverage-adjusted: exact matches divided by all 1,000 eligible sampled occurrences/types. CER is calculated on scored rows; therefore CER denominators differ where an engine abstains. Rank columns use competition ranking (ties share a rank) and rank Exact high-to-low, CER low-to-high.

## Seoul SLR113 — 1,000 sampled occurrences

Reference: word-level **phonemic** IPA from the Seoul SLR113 phoneme tier, not narrow acoustic gold.

| Engine | Exact / 1,000 eligible | CER / scored | Exact rank / CER rank |
|---|---:|---:|---:|
| KoG2P 2019 | 21.20% | 32.02% | 1 / 1 |
| Hama 1.7.0 | 17.90% | 38.22% | 2 / 3 |
| KokoroG2P 0.9.15 | 16.70% | 36.55% | 3 / 2 |
| KoG2P Advanced 2022 | 16.30% | 38.69% | 4 / 4 |
| G2P-KO 1.0.0 | 15.80% | 39.56% | 5 / 5 |
| G2PK 0.9.4 | 15.70% | 39.58% | 6 / 6 |
| ClippyFirst Native | 14.30% | 39.84% | 7 / 7 |
| phonemize 2.0.1 | 14.00% | 42.41% | 8 / 8 |
| **ClippyFirst Narrow v35** | **12.80%** | **43.47%** | 9 / 9 |
| eSpeak NG Korean | 5.50% | 60.65% | 10 / 11 |
| hangul-to-ipa 2026 | 1.80% | 51.61% | 11 / 10 |

Narrow and Native each scored 966/1,000 rows (34 unresolved); all external baselines scored 1,000. Narrow is 9th/11 by both Exact and CER. Native is 7th/11 by both. KoG2P leads Native by 6.90 Exact points and 7.82 CER points; it leads Narrow by 8.40 Exact points and 11.44 CER points.

## K-SPAN Modern — 1,000 sampled word types

Reference: K-SPAN 2.1 `ModernPhon` WorldBet field converted to IPA. `ModernKey` is an integrity cross-check, not an alternative gold label.

| Engine | Exact / 1,000 eligible | CER / scored | Exact rank / CER rank |
|---|---:|---:|---:|
| KoG2P 2019 | 25.00% | 15.65% | 1 / 1 |
| KokoroG2P 0.9.15 | 20.50% | 24.90% | 2 / 3 |
| G2PK 0.9.4 | 10.90% | 27.73% | 3 / 4 |
| ClippyFirst Native | 10.80% | 27.78% | 4 / 5 |
| G2P-KO 1.0.0 | 10.80% | 27.80% | 4 / 6 |
| phonemize 2.0.1 | 9.80% | 30.04% | 6 / 8 |
| KoG2P Advanced 2022 | 9.30% | 29.69% | 7 / 7 |
| Hama 1.7.0 | 8.70% | 23.70% | 8 / 2 |
| hangul-to-ipa 2026 | 6.40% | 36.06% | 9 / 10 |
| **ClippyFirst Narrow v35** | **6.00%** | **33.22%** | 10 / 9 |
| eSpeak NG Korean | 1.30% | 50.43% | 11 / 11 |

Narrow and Native each scored 994/1,000 rows (6 unresolved); all external baselines scored 1,000. Narrow is 10th/11 by Exact and 9th/11 by CER. Native is tied at 10.80% Exact and is 5th by CER. KoG2P leads Native by 14.20 Exact points and 12.13 CER points; it leads Narrow by 19.00 Exact points and 17.57 CER points.

## K-SPAN Conservative — 1,000 sampled word types

Reference: K-SPAN 2.1 `ConservativePhon` WorldBet field converted to IPA. `ConservativeKey` is an integrity cross-check, not an alternative gold label.

| Engine | Exact / 1,000 eligible | CER / scored | Exact rank / CER rank |
|---|---:|---:|---:|
| KoG2P 2019 | 18.80% | 16.15% | 1 / 1 |
| KokoroG2P 0.9.15 | 16.00% | 24.87% | 2 / 3 |
| Hama 1.7.0 | 8.30% | 24.04% | 3 / 2 |
| ClippyFirst Native | 7.50% | 27.45% | 4 / 4 |
| G2PK 0.9.4 | 7.50% | 27.49% | 4 / 5 |
| G2P-KO 1.0.0 | 7.50% | 27.49% | 4 / 5 |
| KoG2P Advanced 2022 | 6.20% | 30.40% | 7 / 8 |
| phonemize 2.0.1 | 5.80% | 30.10% | 8 / 7 |
| hangul-to-ipa 2026 | 5.10% | 35.86% | 9 / 10 |
| **ClippyFirst Narrow v35** | **3.90%** | **33.58%** | 10 / 9 |
| eSpeak NG Korean | 0.60% | 49.23% | 11 / 11 |

Narrow and Native each scored 993/1,000 rows (7 unresolved); all external baselines scored 1,000. Narrow is 10th/11 by Exact and 9th/11 by CER. Native ties at 7.50% Exact with G2PK and G2P-KO and is 4th by CER. KoG2P leads Native by 11.30 Exact points and 11.30 CER points; it leads Narrow by 14.90 Exact points and 17.43 CER points.

## Comparison contract and provenance

- Ten baseline engines: ClippyFirst Native, G2PK 0.9.4, G2P-KO 1.0.0, KoG2P 2019, Hama 1.7.0, KokoroG2P 0.9.15, KoG2P Advanced 2022, hangul-to-ipa 2026, eSpeak NG Korean and phonemize 2.0.1. Narrow v35 is the 11th profile, taken from its separate profile-v35 summary.
- Baseline Exact uses `coverage_adjusted_exact_match_rate`; CER is scored-row `character_error_rate`. Narrow Exact is its shared-normalization exact count divided by 1,000 eligible rows; Narrow CER uses the same shared-normalization contract on its scored rows.
- Shared normalization: NFD canonicalization; `g` → `ɡ`; remove tie bars and selected narrow diacritics including retraction; remove spaces and syllable periods; retain stress, length, aspiration, fortisness and unreleased-coda marking. This is a cross-engine comparison normalization, not Narrow's strict production contract.
- Exact-head baseline artifact: [PR #532 workflow run 47162507506](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47162507506), **PASS**, artifact `15758676097`, generated at implementation head `95519de25a471089e13f6430bbda2ae58c9fb095`. It contains aggregate metrics, not row-level predictions or IPA labels.
- Narrow v35 summary: profile `narrow-v35`, version 35, from [PR #531 run 46987726118](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987726118), artifact `15665044955`. It records 966/994/993 scored rows and 6/60/39 shared-normalization exact matches for Seoul/Modern/Conservative. The source-checksum file in both artifacts is byte-identical; all ten baseline engines' Exact/CER/PER/feature-proxy/coverage values on these three tracks are identical between the PR #531 and exact-head PR #532 artifacts. The PR #532 run does not emit the Narrow-specific summary, so Narrow metrics remain sourced from the pinned v35 artifact.
- Samples: 1,000 eligible occurrences/types per track, seed 20261108. Seoul is sampled from 231,625 eligible phonemic word-level pairs. K-SPAN Modern and Conservative are separate samples/tracks.
- K-SPAN source integrity: 22,843 Key/WorldBet mismatches (Modern 13,078; Conservative 9,765). Key values were not substituted for WorldBet and are not scored as extra gold alternatives.
- Seoul archive inventory: 240/240 TextGrid files parsed and exactly 240 phoneme tiers found (one per file); no second same-occurrence phoneme annotation was found.

## Narrow v35 strict and candidate diagnostics — separate metrics

| Track | Strict primary Exact / CER | Dot-only Exact / CER | Shared-normalized Exact / CER |
|---|---:|---:|---:|
| Seoul | 0.62% / 96.17% | 0.62% / 72.96% | 12.80% / 43.47% |
| K-SPAN Modern | 0.00% / 85.44% | 0.60% / 61.44% | 6.00% / 33.22% |
| K-SPAN Conservative | 0.00% / 81.20% | 0.60% / 58.57% | 3.90% / 33.58% |

Narrow's prediction-side output-set oracle (Seoul 1.86%, Modern 0.00%, Conservative 0.40%) is not primary-output accuracy and not gold-side multi-reference scoring.

## Interpretation and limits

1. On these samples, KoG2P 2019 is the clear leader among the 11 compared profiles on all three tracks by both headline metrics.
2. ClippyFirst Native consistently exceeds Narrow v35 on the requested tracks. Narrow's strength on UGTPHON/SIGMORPHON must not be generalized to Seoul/K-SPAN.
3. Seoul is phonemic word-level gold, while K-SPAN is lexical surface-phonetic WorldBet. These are distinct reference layers; scores measure agreement with those annotations, not independently adjudicated pronunciation truth.
4. K-SPAN Modern and Conservative are separate tracks, not alternate references for one token. Key/WorldBet discrepancies are warnings, not permission to create alternative gold labels.
5. Gold-side multi-reference scoring is not justified: Seoul has one phoneme tier per file, and K-SPAN provides one WorldBet reference per WordNum per track.
6. No Ukrainian target Exact/CER is computed. That requires an independently adjudicated Ukrainian gold set and a validated IPA → Ukrainian evaluation path.
7. These are sampled, single-run comparisons. They support a scoped result for the pinned samples and declared normalization, not a universal ranking across dialects, speakers, domains or styles.

## Acceptance status

- All ten baseline engines on Seoul, K-SPAN Modern and K-SPAN Conservative: **DONE_VERIFIED** from exact-head PR #532 run 47162507506 (PASS), artifact 15758676097.
- Narrow v35 on the same tracks: **DONE_VERIFIED** from the profile-v35 aggregate artifact under the same shared normalization; source checksums match the exact-head PR #532 artifact.
- Full 11-profile comparison: **calculated** above.
- Gold-side multi-reference Exact/CER: **BLOCKED** — no independently annotated, same-occurrence additional references.
- Ukrainian target accuracy: **BLOCKED** — no independently adjudicated Ukrainian target gold set.
- Independent phonetic/research certification: **not achieved**.


## Supplementary benchmark metrics: PER, feature-error proxy and coverage

The aggregate multi-engine artifact also reports phoneme error rate (PER), a phonological-feature error-rate proxy, and coverage for the ten baseline engines. These are included here because they are part of the repository's multi-engine output. Lower PER/feature error is better; higher coverage is better.

**Narrow v35 limitation:** the available profile-v35 summary calculates strict, dot-only and shared-normalized Exact/CER, but does not calculate PER or the feature-error proxy. Narrow coverage is shown from its scored/eligible denominator. Do not interpret missing PER/feature values as zero or compare them as if computed.

### Seoul SLR113

| Engine | PER | Feature-error proxy | Coverage |
|---|---:|---:|---:|
| ClippyFirst Native | 41.64% | 13.02% | 96.60% |
| ClippyFirst Narrow v35 | N/A | N/A | 96.60% |
| G2PK 0.9.4 | 41.45% | 13.02% | 100.00% |
| G2P-KO 1.0.0 | 41.43% | 13.00% | 100.00% |
| KoG2P 2019 | 34.32% | 12.16% | 100.00% |
| Hama 1.7.0 | 41.68% | 13.81% | 100.00% |
| KokoroG2P 0.9.15 | 35.15% | 15.59% | 100.00% |
| KoG2P Advanced 2022 | 40.43% | 12.29% | 100.00% |
| hangul-to-ipa 2026 | 60.50% | 19.26% | 100.00% |
| eSpeak NG Korean | 68.04% | 21.98% | 100.00% |
| phonemize 2.0.1 | 45.08% | 15.34% | 100.00% |

### K-SPAN Modern

| Engine | PER | Feature-error proxy | Coverage |
|---|---:|---:|---:|
| ClippyFirst Native | 28.16% | 6.46% | 99.40% |
| ClippyFirst Narrow v35 | N/A | N/A | 99.40% |
| G2PK 0.9.4 | 28.13% | 6.39% | 100.00% |
| G2P-KO 1.0.0 | 28.20% | 6.44% | 100.00% |
| KoG2P 2019 | 17.55% | 3.68% | 100.00% |
| Hama 1.7.0 | 27.18% | 5.56% | 100.00% |
| KokoroG2P 0.9.15 | 22.34% | 10.54% | 100.00% |
| KoG2P Advanced 2022 | 30.29% | 7.62% | 100.00% |
| hangul-to-ipa 2026 | 41.72% | 11.84% | 100.00% |
| eSpeak NG Korean | 57.74% | 17.53% | 100.00% |
| phonemize 2.0.1 | 30.44% | 6.71% | 100.00% |

### K-SPAN Conservative

| Engine | PER | Feature-error proxy | Coverage |
|---|---:|---:|---:|
| ClippyFirst Native | 28.36% | 5.23% | 99.30% |
| ClippyFirst Narrow v35 | N/A | N/A | 99.30% |
| G2PK 0.9.4 | 28.41% | 5.22% | 100.00% |
| G2P-KO 1.0.0 | 28.41% | 5.22% | 100.00% |
| KoG2P 2019 | 18.41% | 2.65% | 100.00% |
| Hama 1.7.0 | 27.35% | 4.63% | 100.00% |
| KokoroG2P 0.9.15 | 22.81% | 9.08% | 100.00% |
| KoG2P Advanced 2022 | 31.78% | 7.76% | 100.00% |
| hangul-to-ipa 2026 | 41.31% | 11.30% | 100.00% |
| eSpeak NG Korean | 56.16% | 16.19% | 100.00% |
| phonemize 2.0.1 | 30.87% | 5.62% | 100.00% |

PER, feature-error proxy and Exact/CER can rank systems differently because PER and feature proxy use their own metric-specific matching against the corpus's comma-separated IPA alternatives. They are supplementary reference-agreement diagnostics, not independently adjudicated phonetic truth.

Runtime is not ranked here: the aggregate has incomplete per-engine per-word timing availability and records a single measured repetition, so it is not a complete, robust latency comparison.


## Reference-aware alternative scoring — implementation pending corpus CI

The strict table above is retained unchanged. A second metric now accepts only documented, context-conditioned narrow-vs-reference correspondences: vowel-quality diacritics, coda release detail, intervocalic liquid realization, and Seoul-phonemic lenis voicing / [ɨ]~[ɯ] notation. K-SPAN's surface-phonetic profile does not collapse voicing contrasts. The scoring rules and limitations are documented in [Reference-aware IPA scoring](REFERENCE-AWARE-IPA-SCORING-2026-12-03.md). Focused synthetic tests pass 7/7; corpus-level percentages will be added only after the updated aggregate-only CI artifacts complete. Strict scores above are not retroactively re-labelled.
