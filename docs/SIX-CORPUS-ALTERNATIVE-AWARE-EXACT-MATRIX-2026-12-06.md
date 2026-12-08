# Six-corpus 11×6 Alternative-aware Exact matrix — 2026-12-07

**Status: DONE_VERIFIED — exact-head matrix artifact downloaded, hashed and compared against both the immediately preceding normalized run and the pre-change baseline.**  
**Implementation branch:** `fix/reference-aware-prediction-diacritics-2026-12-07`  
**Exact-head matrix workflow:** [47853915868](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915868) — SUCCESS on `195c6ab5df0fb70a6f21110e3c91f2e216e33823`.  
**Artifact:** `multi-engine-korean-ipa-diagnostic`, ID `16078073276`, SHA-256 `d167d00663058c33f6044c1ef37ad6db3bcd49303f3d10402500361faa7c798d`.  
**Exact-head Verify:** [47853915876](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915876) — SUCCESS.  
**Exhaustive register extraction:** [47853915860](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915860) — SUCCESS.

This is the authoritative **Alternative-aware Exact** matrix: 11 engine outputs × 6 benchmark tracks = 66 cells. The authoritative score is `multi_engine_tracks[*].reference_aware_engine_matrix` in the aggregate artifact. Do **not** use the sibling `dotless_engine_matrix` as the headline: it is a separately labelled primary-output dot-policy diagnostic.

## Historical Native UGTPHON score discrepancy — paired replay

The historical 52.7387% Native Broad result and current 3.3309% result share the same UGTPHON cohort (2,703 eligible occurrences; 2,702 scored, one unresolved), but not the same scoring contract. The historical artifact 13621335293 preserves all raw Native IPA predictions and gold rows. Re-scoring those exact historical predictions with the current prediction-only normalization produces **90/2,702 Exact**, matching the current artifact 16078073276. On that saved output, prediction-side quality-mark and tie-bar removal adds zero further Exact rows; the 90 already arise from Native dot removal.

The old scorer normalized both predictions and gold, removing selected quality marks, tie bars, dots and whitespace. Sequentially applying those old symmetric operations to the saved historical outputs yields 36 raw Exact → 90 after periods → 930 after the four selected quality diacritics → 1,423 after tie bars → 1,425 after whitespace. The 1,335 extra historical Exact rows therefore depended on lossy gold-side normalization; they were not valid matches under the current immutable-gold contract.

This ladder is now executable as an explicitly **diagnostic-only** replay: extract `multi-engine-ipa-report.json` from historical artifact `13621335293`, then run `node scripts/replay_legacy_native_normalization_ladder.mjs --input multi-engine-ipa-report.json --output native-normalization-ladder.json`. The script validates the 2,703-row occurrence ledger, reports both 2,702-scored and 2,703-eligible denominators, and records the occurrence IDs newly counted at each cumulative stage. It does not modify or feed the production reference-aware scorer; symmetric gold normalization is retained only to reproduce and explain the legacy result.

The Native profile metadata also changed from `clippyfirst-korean-broad-v1` to `clippyfirst-korean-broad-v2`. Since the current artifact is aggregate-only and contains no raw IPA or occurrence ledger, a possible generator-output change cannot yet be isolated. Full paired engine attribution requires a current token-level Native IPA export on the same pinned UGTPHON cohort. See the detailed evidence and worked examples in the [benchmark suite register](KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md).

## Immutable-gold scoring contract

- Remove only U+031D, U+0339, U+031E and U+0320 from captured predictions for all 11 engine identities, wherever they occur.
- Never remove these marks from gold IPA. Gold dots, tie bars and every phonetic distinction remain intact.
- Preserve every other combining mark, vowel length, aspiration, fortisness, unreleased-stop detail, tone and segmental contrast.
- Additional Narrow Type 1 allowances remain Narrow-only; Type 2 notation crosswalks remain profile-scoped; Type 3/4 changes remain research-only.
- Remove U+002E only from ClippyFirst Native and Narrow predictions. Preserve all external-engine prediction dots and all gold dots.
- Strict Exact remains separately reported. Alternative-aware Exact is accepted matches divided by all eligible occurrences; missing predictions count as non-exact. CER is calculated over successfully scored outputs only and must be read alongside coverage.

## Artifact-to-artifact comparison

Three artifacts were downloaded and compared, rather than treating a successful rerun as a new score:

- **Pre-change baseline:** artifact `16014754320`, SHA-256 `6752b94ce2c9f54bbb7298a130d3e1eb1e6076784f49370d4b267af290b7bca7`.
- **First prediction-only four-mark matrix:** artifact `16075370583`, SHA-256 `36916dbf1ced7a077fcd84e27eb75505a40695814f466f29fa5bc89158ba04ae`.
- **Exact-head rerun:** artifact `16078073276`, SHA-256 `d167d00663058c33f6044c1ef37ad6db3bcd49303f3d10402500361faa7c798d`.

The six `reference_aware_engine_matrix` objects in artifacts `16075370583` and `16078073276` are value-identical across all 66 cells. The latest run therefore confirms reproducibility; its runtime diagnostics changed, not its accuracy scores.

Compared with the pre-change artifact `16014754320`, only three of 66 cells have any headline metric difference:

| Cell | Pre-change | Four-mark policy | Net change |
|---|---:|---:|---:|
| Narrow v36 — SIGMORPHON Exact | 589/999 (58.96%) | 590/999 (59.06%) | +1 |
| Narrow v36 — Seoul Exact | 320/1,000 (32.00%) | 306/1,000 (30.60%) | −14 |
| Narrow v36 — K-SPAN Conservative CER | 24.6268% | 24.6162% | −0.0106 pp |

The other 63 cells have unchanged Exact, coverage-adjusted Exact and CER. In particular, Native and all nine external engines have no newly accepted Exact match attributed to the selected-mark family in these six samples. This does **not** prove that their raw predictions contain no such marks; the aggregate-only artifact does not retain token-level IPA needed to count every occurrence.

The current artifact attributes prediction-only selected-mark Exact enrichment to Narrow v36 as follows: SIGMORPHON 1, Seoul 144, K-SPAN Modern 110, K-SPAN Conservative 123, UGTPHON 0 and IPA-Dict 0. These are family-attributed accepted Exact rows, not score deltas to add to the matrix. The Seoul net Exact reduction is intentional: the pre-change Narrow Type 1 path erased every combining mark on a vowel when one selected mark was present; the corrected policy removes only U+031D, U+0339, U+031E and U+0320. The previous broad family attribution counted 157 Seoul rows; the corrected four-mark family counts 144. No row-level source IPA is present in the aggregate artifact, so the 14 lost Exact outcomes cannot be individually assigned to a specific mark from this evidence alone.



**Historical comparability warning:** the old Native Broad 52.7387% result is not valid under this contract. At historical code head `a4aa821b1cc16b1fa755a34f3d2c89e624538401`, `normalize_ipa()` always removed selected diacritics, tie bars and dots; `_gold_variants()` called the same function on gold. Thus the historical score erased gold-side distinctions. It must not be presented as a like-for-like baseline or as evidence of a 15× engine regression.

The exact-head matrix run [47853915868](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915868) completed successfully on `195c6ab5df0fb70a6f21110e3c91f2e216e33823`; its artifact `16078073276` was downloaded and compared. The six reference-aware matrices are value-identical to artifact `16075370583`; this is an exact-head reproducibility confirmation, not a new accuracy result. Exact-head Verify [47853915876](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915876) and register extraction [47853915860](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915860) also succeeded. The explicit gold-side `normalizePredictionQualityDiacritics: false` guard is covered by regression tests.


# Six-corpus 11×6 Alternative-aware Exact matrix — 2026-12-07

**Status: DONE_VERIFIED — corrected all-source-alternatives matrix, using the full eligible-token denominator, generated and independently rechecked.**  
**Branch:** `feat/full-six-corpus-reference-aware-matrix-2026-12-06`  
**Exact code head:** `df121dfbf4790136b35307033960c6c37d19ba81`  
**Workflow:** [47712942670](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47712942670) — SUCCESS.  
**Artifact:** `multi-engine-korean-ipa-diagnostic`, ID `16014754320`, SHA-256 `6752b94ce2c9f54bbb7298a130d3e1eb1e6076784f49370d4b267af290b7bca7`.

This is the requested **Alternative-aware Exact** matrix: 11 engine outputs × 6 benchmark tracks = 66 cells. The authoritative score is `multi_engine_tracks[*].reference_aware_engine_matrix` in the aggregate artifact. Do **not** use the sibling `dotless_engine_matrix` as the headline: it is a separately labelled primary-output dot-policy diagnostic, not the Alternative-aware score. Each reference-aware matrix reports the same 11 engines and uses the same accepted reference set for every engine within its corpus.

## Authoritative Alternative-aware Exact / CER matrix

Each Exact cell reports **coverage-adjusted Alternative-aware Exact = accepted matches / all eligible token occurrences**. Every engine therefore has the same denominator within a corpus; missing, abstained, or unresolved predictions count as non-exact rather than disappearing from the denominator. CER is computed over successfully scored outputs only, so read it together with the coverage table below. Exact is scored against the complete corpus-scoped accepted reference/equivalence set; strict primary-reference Exact remains separately available.

| Engine | UGTPHON | SIGMORPHON | Seoul | K-SPAN Modern | K-SPAN Conservative | IPA-Dict Korean |
|---|---:|---:|---:|---:|---:|---:|
| ClippyFirst Native | 3.33% (90/2703); CER 28.52% | 2.90% (29/999); CER 29.62% | 29.00% (290/1000); CER 26.20% | 13.40% (134/1000); CER 23.34% | 11.40% (114/1000); CER 23.12% | 2.20% (22/1000); CER 29.13% |
| g2pk 0.9.4 | 1.33% (36/2703); CER 39.41% | 0.00% (0/999); CER 39.98% | 18.70% (187/1000); CER 49.61% | 0.20% (2/1000); CER 46.23% | 0.30% (3/1000); CER 43.89% | 0.20% (2/1000); CER 39.56% |
| g2p-ko 1.0.0 | 1.33% (36/2703); CER 39.52% | 0.00% (0/999); CER 39.90% | 18.70% (187/1000); CER 49.59% | 0.20% (2/1000); CER 46.26% | 0.30% (3/1000); CER 43.89% | 0.20% (2/1000); CER 39.54% |
| KoG2P 2019 | 3.18% (86/2703); CER 36.41% | 1.50% (15/999); CER 37.03% | 44.60% (446/1000); CER 18.05% | 37.10% (371/1000); CER 10.23% | 30.70% (307/1000); CER 10.91% | 1.20% (12/1000); CER 38.45% |
| HAMA 1.7.0 | 2.00% (54/2703); CER 37.25% | 1.00% (10/999); CER 38.01% | 27.20% (272/1000); CER 26.31% | 14.40% (144/1000); CER 18.29% | 13.90% (139/1000); CER 18.80% | 1.40% (14/1000); CER 39.29% |
| kokorog2p 0.9.15 | 2.77% (75/2703); CER 42.17% | 0.90% (9/999); CER 44.25% | 40.80% (408/1000); CER 22.63% | 29.00% (290/1000); CER 19.50% | 24.90% (249/1000); CER 19.63% | 0.80% (8/1000); CER 43.91% |
| KoG2Padvanced 2022 | 1.33% (36/2703); CER 39.72% | 0.00% (0/999); CER 40.11% | 18.70% (187/1000); CER 48.57% | 0.20% (2/1000); CER 47.06% | 0.30% (3/1000); CER 45.38% | 0.20% (2/1000); CER 39.35% |
| hangul_to_ipa 2026 | 2.55% (69/2703); CER 40.65% | 1.70% (17/999); CER 43.55% | 13.00% (130/1000); CER 37.63% | 9.80% (98/1000); CER 30.65% | 9.20% (92/1000); CER 30.62% | 1.00% (10/1000); CER 44.06% |
| eSpeak NG Korean | 2.07% (56/2703); CER 47.49% | 0.70% (7/999); CER 52.29% | 10.30% (103/1000); CER 46.78% | 1.80% (18/1000); CER 45.03% | 2.00% (20/1000); CER 44.00% | 0.80% (8/1000); CER 53.10% |
| phonemize 2.0.1 | 2.37% (64/2703); CER 32.39% | 1.90% (19/999); CER 33.54% | 30.00% (300/1000); CER 28.45% | 12.70% (127/1000); CER 24.64% | 10.30% (103/1000); CER 24.86% | 1.20% (12/1000); CER 32.90% |
| ClippyFirst Narrow v36 | 68.52% (1852/2703); CER 3.89% | 59.06% (590/999); CER 6.48% | 30.60% (306/1000); CER 25.60% | 12.00% (120/1000); CER 24.26% | 13.50% (135/1000); CER 24.62% | 59.10% (591/1000); CER 4.51% |

## Prediction coverage by corpus

Coverage is the number of engine outputs successfully scored divided by all eligible occurrences. This is not an alternative score; it makes missing outputs visible while the headline Exact table above already counts them as non-exact.

| Engine | UGTPHON | SIGMORPHON | Seoul | K-SPAN Modern | K-SPAN Conservative | IPA-Dict Korean |
|---|---:|---:|---:|---:|---:|---:|
| ClippyFirst Native | 2702/2703 (99.96%) | 998/999 (99.90%) | 966/1000 (96.60%) | 994/1000 (99.40%) | 993/1000 (99.30%) | 996/1000 (99.60%) |
| g2pk 0.9.4 | 2703/2703 (100.00%) | 999/999 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) |
| g2p-ko 1.0.0 | 2703/2703 (100.00%) | 999/999 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 999/1000 (99.90%) |
| KoG2P 2019 | 2703/2703 (100.00%) | 999/999 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) |
| HAMA 1.7.0 | 2703/2703 (100.00%) | 999/999 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) |
| kokorog2p 0.9.15 | 2703/2703 (100.00%) | 999/999 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) |
| KoG2Padvanced 2022 | 2703/2703 (100.00%) | 999/999 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) |
| hangul_to_ipa 2026 | 2703/2703 (100.00%) | 999/999 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) |
| eSpeak NG Korean | 2703/2703 (100.00%) | 999/999 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) |
| phonemize 2.0.1 | 2703/2703 (100.00%) | 999/999 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) | 1000/1000 (100.00%) |
| ClippyFirst Narrow v36 | 2702/2703 (99.96%) | 998/999 (99.90%) | 966/1000 (96.60%) | 994/1000 (99.40%) | 993/1000 (99.30%) | 996/1000 (99.60%) |

## How many matches come specifically from accepted alternatives

The following counts are `additional_matches_vs_strict`: accepted Alternative-aware Exact matches beyond strict primary-reference identity. They are included in, not added on top of, the Exact numerator above.

| Engine | UGTPHON | SIGMORPHON | Seoul | K-SPAN Modern | K-SPAN Conservative | IPA-Dict Korean |
|---|---:|---:|---:|---:|---:|---:|
| Native | 0 | 1 | 150 | 0 | 0 | 0 |
| g2pk 0.9.4 | 0 | 0 | 73 | 0 | 0 | 0 |
| g2p-ko 1.0.0 | 0 | 0 | 73 | 0 | 0 | 0 |
| KoG2P 2019 | 0 | 1 | 234 | 0 | 0 | 0 |
| HAMA 1.7.0 | 0 | 0 | 128 | 63 | 64 | 0 |
| kokorog2p 0.9.15 | 0 | 1 | 241 | 0 | 0 | 0 |
| KoG2Padvanced 2022 | 0 | 0 | 73 | 0 | 0 | 0 |
| hangul_to_ipa 2026 | 0 | 1 | 112 | 0 | 0 | 0 |
| eSpeak NG Korean | 0 | 0 | 48 | 0 | 0 | 0 |
| phonemize 2.0.1 | 0 | 1 | 160 | 0 | 0 | 0 |
| Narrow v36 | 1 | 10 | 300 | 114 | 129 | 11 |

Separately from the broader `additional_matches_vs_strict` totals in the table above, the four-mark prediction-only family is attributed to these Narrow v36 accepted Exact rows: SIGMORPHON 1, Seoul 144, K-SPAN Modern 110, K-SPAN Conservative 123, UGTPHON 0 and IPA-Dict 0. Native and the nine external engines have no additional Exact match attributed to this family in these six samples. These are family-attributed Exact rows, not net score deltas to add to the Exact numerator. Relative to the pre-change artifact, Narrow Seoul Exact is down 14 because the former Narrow normalizer removed a broader set of vowel combining marks than the four marks now permitted.

## Accepted-reference coverage by benchmark

| Benchmark | Eligible occurrences | Accepted reference forms | Occurrences with multiple source references | Profile |
|---|---:|---:|---:|---|
| UGTPHON | 2,703 | 2,703 | 0 | `ugtphon-single-reference-v1` |
| SIGMORPHON | 999 | 1,051 | 52 | `sigmorphon-wikipron-optional-length-v2` |
| Seoul | 1,000 | 1,000 | 0 | `seoul-phonemic-v1` |
| K-SPAN Modern | 1,000 | 1,000 | 0 | `kspan-modern-worldbet-v1` |
| K-SPAN Conservative | 1,000 | 1,000 | 0 | `kspan-conservative-worldbet-v1` |
| IPA-Dict Korean | 1,000 | 1,056 | 54 | `ipa-dict-source-pronunciation-alternatives-v2` |

Source-alternative accounting:
- **SIGMORPHON:** 52 individually source-audited optional first-syllable-length forms: 39 WikiPron/Wiktionary `ɘ(ː)` serialization cases plus 13 exact Wiktionary `[V(ː)]` headwords. Primary TSV IPA remains unchanged. The separate Busan `바닥` form is excluded from the Standard Seoul track.
- **IPA-Dict:** all 54 sampled tokens with multiple comma-separated source pronunciations retain every listed pronunciation; no token is dropped or collapsed to one selected variant.
- **UGTPHON:** 103 comma-separated source records are multi-orthographic/non-Hangul groups; zero eligible Hangul-only tokens have comma-separated IPA alternatives.
- **Seoul:** per-occurrence phonemic IPA is retained. No second same-occurrence annotation was found in the 240 TextGrid files; pronunciations from different speakers are not combined into synthetic references.
- **K-SPAN Modern / Conservative:** separate source tracks, one WorldBet reference per WordNum. Key fields are integrity cross-checks, not alternative gold.

## Scoring and normalization contract

- Alternative-aware Exact is the union of strict primary-reference identity and explicitly accepted source/profile alternatives. Strict Exact remains separately reported; an alternative match does not reduce or veto it.
- The same corpus-scoped accepted-reference set is applied to all 11 engine outputs. Type 1 Narrow phonetic-detail alternatives and Type 2 notation crosswalks are accepted only in declared contexts. Type 3 contextual changes and Type 4 mergers/neutralizations remain research-only and disabled in ranking.
- CER is minimum edit distance to the accepted reference equivalence class; strict CER remains available as a separate legacy audit.
- Remove literal U+002E only from ClippyFirst Native and Narrow v36 predictions. Preserve syllable dots in all nine packaged external-engine predictions and in every gold reference.
- Whitespace and affricate tie bars are serialization-only. Gold dots, tie bars, length, tone, and phonetic diacritics are never normalized away.
- Corpus-scoped profiles are not mixed: UGTPHON, SIGMORPHON and IPA-Dict do not import Seoul/K-SPAN mergers.
- The artifact's sibling `dotless_engine_matrix` is a distinct diagnostic; it is not the Alternative-aware headline table.

## Verification and limitations

- Multi-engine workflow [47712942670](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47712942670): **SUCCESS** on exact head `df121dfbf4790136b35307033960c6c37d19ba81`; pinned multi-engine comparison job passed all substantive steps.
- Artifact ID `16014754320` downloaded and parsed; all six `reference_aware_engine_matrix` objects contain the same 11-engine order (66 engine/track cells). All six profile IDs, accepted-reference counts, strict counts, alternative increments, denominators and CER values were inspected.
- Verify workflow [47712942673](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47712942673): **SUCCESS** on the same head.
- Narrow workflow [47712942717](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47712942717): **SUCCESS** on the same head.
- Optional licensed ByT5 and CharsiuG2P inference and their dependent pairing job were skipped by workflow conditions; they are not scored and are not represented as passed.
- K-SPAN Key/WorldBet integrity warning remains: 22,843 mismatches (Modern 13,078; Conservative 9,765). WorldBet source fields remain the scored reference; Key fields do not overwrite them.
- Seoul references are phonemic word-level IPA, not narrow acoustic gold. This benchmark does not validate Ukrainian IPA-to-orthography adaptation or independent speaker-matched narrow phonetic accuracy.
- Repository status: **research-stage partial prototype**, not release-ready. The matrix requirement is complete; broader product and linguistic validation remains.

## Historical baseline — superseded; not the corrected matrix

**Important correction (2026-12-07):** the first published version of the table above used the per-engine `scored_tokens` denominator. That overstated Exact whenever an engine had unresolved/abstained rows. The corrected headline above uses the common `eligible_tokens` denominator for every engine in each corpus. The underlying artifact already contained `coverage_adjusted_exact_match_rate`; this was a report-presentation error, not a change to source gold, accepted alternatives, prediction normalization, or the scorer's exact-match numerator. The historical table below is retained only to document the superseded presentation and must not be used for comparisons.

The following cells are from the prior run and predate complete source-alternative retention. They are included for reproducibility only, not as corrected Alternative-aware scores.

| Engine | UGTPHON | SIGMORPHON | Seoul | K-SPAN Modern | K-SPAN Conservative | IPA-Dict Korean |
|---|---:|---:|---:|---:|---:|---:|
| Native | 3.33% (90/2702); CER 28.52% | 2.81% (28/998); CER 29.87% | 30.02% (290/966); CER 26.20% | 13.48% (134/994); CER 23.34% | 11.48% (114/993); CER 23.12% | 2.33% (22/943); CER 29.13% |
| g2pk 0.9.4 | 1.33% (36/2703); CER 39.41% | 0.00% (0/999); CER 40.14% | 18.70% (187/1000); CER 49.61% | 0.20% (2/1000); CER 46.23% | 0.30% (3/1000); CER 43.89% | 0.21% (2/946); CER 39.54% |
| g2p-ko 1.0.0 | 1.33% (36/2703); CER 39.52% | 0.00% (0/999); CER 40.06% | 18.70% (187/1000); CER 49.59% | 0.20% (2/1000); CER 46.26% | 0.30% (3/1000); CER 43.89% | 0.21% (2/945); CER 39.52% |
| KoG2P 2019 | 3.18% (86/2703); CER 36.41% | 1.40% (14/999); CER 37.34% | 44.60% (446/1000); CER 18.05% | 37.10% (371/1000); CER 10.23% | 30.70% (307/1000); CER 10.91% | 1.27% (12/946); CER 38.26% |
| HAMA 1.7.0 | 2.00% (54/2703); CER 37.25% | 1.00% (10/999); CER 38.33% | 27.20% (272/1000); CER 26.31% | 14.40% (144/1000); CER 18.29% | 13.90% (139/1000); CER 18.80% | 1.48% (14/946); CER 39.30% |
| kokorog2p 0.9.15 | 2.77% (75/2703); CER 42.17% | 0.80% (8/999); CER 44.54% | 40.80% (408/1000); CER 22.63% | 29.00% (290/1000); CER 19.50% | 24.90% (249/1000); CER 19.63% | 0.85% (8/946); CER 43.77% |
| KoG2Padvanced 2022 | 1.33% (36/2703); CER 39.72% | 0.00% (0/999); CER 40.25% | 18.70% (187/1000); CER 48.57% | 0.20% (2/1000); CER 47.06% | 0.30% (3/1000); CER 45.38% | 0.21% (2/946); CER 39.35% |
| hangul_to_ipa 2026 | 2.55% (69/2703); CER 40.65% | 1.60% (16/999); CER 43.84% | 13.00% (130/1000); CER 37.63% | 9.80% (98/1000); CER 30.65% | 9.20% (92/1000); CER 30.62% | 1.06% (10/946); CER 43.81% |
| eSpeak NG Korean | 2.07% (56/2703); CER 47.49% | 0.70% (7/999); CER 52.54% | 10.30% (103/1000); CER 46.78% | 1.80% (18/1000); CER 45.03% | 2.00% (20/1000); CER 44.00% | 0.85% (8/946); CER 53.18% |
| phonemize 2.0.1 | 2.37% (64/2703); CER 32.39% | 1.80% (18/999); CER 33.88% | 30.00% (300/1000); CER 28.45% | 12.70% (127/1000); CER 24.64% | 10.30% (103/1000); CER 24.86% | 1.27% (12/946); CER 32.82% |
| Narrow v36 | 68.54% (1852/2702); CER 3.89% | 58.22% (581/998); CER 6.59% | 33.13% (320/966); CER 25.25% | 12.07% (120/994); CER 24.26% | 13.60% (135/993); CER 24.63% | 58.54% (552/943); CER 4.62% |

## Interpretation and contract

- Alternative-aware Exact is the union of strict identity and explicitly accepted source/profile-aware alternatives. Strict matches are retained; the alternative route cannot reduce them.
- The tie-bar regression specifically verifies that a strict gold-preserving match remains Exact and that prediction-side tie-bar normalization cannot erase a gold-side tie bar.
- Gold references remain immutable: no gold-side removal of dots, tie bars, length, tone, or phonetic diacritics. Prediction-only transformations remain limited by engine and profile policy.
- For Native and Narrow, engine-owned syllable dots are removed from predictions only. External engine prediction dots are preserved.
- Corpus-scoped phonetic equivalence profiles remain isolated: UGTPHON, SIGMORPHON and IPA-Dict do not import Seoul/K-SPAN phonological mergers. Source-listed alternatives are distinct from inferred phonetic equivalences and are retained for every engine.
- Seoul is phonemic word-level IPA, not narrow phonetic gold. K-SPAN Modern and Conservative are separate tracks from the same lexical database, not independent corpora. K-SPAN key/WorldBet cross-check has a recorded WARN (22,843 mismatches); direct source WorldBet fields remain the IPA reference source.
- This benchmark measures Korean IPA agreement only. It does not validate Ukrainian IPA-to-orthography adaptation or independently adjudicated speaker-matched narrow phonetic accuracy.

## Verification and remaining limits

- Historical run conclusion: SUCCESS; all 26 main job steps completed on the earlier head. Its 66 cells are now superseded because the IPA-Dict and SIGMORPHON source-alternative sets were incomplete.
- Earlier Verify run [47709798584](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47709798584) passed Python regression/data integrity, clean wheel installation, and browser regression/build; metadata-only NIKL inventory was skipped by policy.
- Narrow run [47710947956](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47710947956) exposed the source-vowel `ɛ` versus Narrow-profile `ɛ̝` mismatch for the two new headwords. The adapter now stores both explicitly; rerun [47711286467](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47711286467) is in progress.
- Current-head Verify [47711286480](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47711286480) is queued. The complete-reference 11×6 rerun [47711286463](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47711286463) is pending behind an older non-cancelling run.
- Main regression/build/clean-install gates were reported successful in the PR workflow context; this report does not relabel skipped optional jobs as successful.
- Repository readiness remains **research-stage partial prototype**, not release-ready: Ukrainian target adaptation, independent acoustic adjudication, and unresolved corpus/reference limitations remain outside this benchmark.
