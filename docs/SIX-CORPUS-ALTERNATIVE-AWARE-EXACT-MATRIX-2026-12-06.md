# Six-corpus 11×6 Alternative-aware Exact matrix — 2026-12-06

**Status: DONE_VERIFIED** for the primary multi-engine benchmark job on exact head `b313bfe4f05f60cec2a944a61a779b7a84a841d9`.

- Workflow: [run 47684211050](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47684211050)
- Artifact: `multi-engine-korean-ipa-diagnostic` (artifact ID `16003449243`; SHA-256 `7b2da74c85a62e1f9c86fddb794686f6a307593406c26dcd64c32a395e3ec57b`)
- Workflow job: “Pinned multi-engine IPA comparison (Python 3.12)” — SUCCESS; all 26 substantive steps completed.
- The ByT5 and CharsiuG2P optional jobs and their dependent pairing job were SKIPPED by workflow conditions; they are not represented as passed or as columns.
- The artifact's aggregate JSON was downloaded and parsed. All six track records expose the same 11-engine order and the expected reference-aware matrix. This table is computed from each engine's `exact_matches`, `scored_tokens`, and `character_error_rate` fields.

## Primary Alternative-aware Exact (11 engines × 6 tracks)

Each cell gives Exact percentage (numerator/denominator) and CER. Percentages are rounded to two decimals; numerators and denominators are from the aggregate artifact.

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
- The UGTPHON, SIGMORPHON and IPA-Dict generic single-reference profiles do not import Seoul/K-SPAN phonological mergers. IPA-Dict's scored cohort excludes multi-pronunciation entries rather than choosing one variant.
- Seoul is phonemic word-level IPA, not narrow phonetic gold. K-SPAN Modern and Conservative are separate tracks from the same lexical database, not independent corpora. K-SPAN key/WorldBet cross-check has a recorded WARN (22,843 mismatches); direct source WorldBet fields remain the IPA reference source.
- This benchmark measures Korean IPA agreement only. It does not validate Ukrainian IPA-to-orthography adaptation or independently adjudicated speaker-matched narrow phonetic accuracy.

## Verification and remaining limits

- Run conclusion: SUCCESS; all 26 main job steps completed, including all six reference-aware scoring tracks and aggregate summary generation.
- Artifact inspected: six track objects × eleven engines = 66 cells; denominators range from 943 to 2,703 according to corpus eligibility and engine abstentions.
- Main regression/build/clean-install gates were reported successful in the PR workflow context; this report does not relabel skipped optional jobs as successful.
- Repository readiness remains **research-stage partial prototype**, not release-ready: Ukrainian target adaptation, independent acoustic adjudication, and unresolved corpus/reference limitations remain outside this benchmark.
