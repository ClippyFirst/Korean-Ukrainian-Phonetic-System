## 2026-12-08 — five-stage symmetric source-alternative Exact diagnostic (PARTIAL)

Implementation: [PR #544](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/544), branch `feat/five-stage-normalization-matrices-2026-12-08`, latest code head `4ec5d554a7c1424d6e49a1b182aa904b7228dac6`.

The requested output is five cumulative matrices, each 11 engines × 6 benchmark tracks (66 cells; 330 total stage-cells):
1. NFD + canonical IPA `g→ɡ`, retaining phonetic distinctions;
2. also remove periods;
3. also remove U+031D/U+0339/U+031E/U+0320;
4. also remove U+0361/U+035C affricate tie bars;
5. also remove Unicode whitespace.

Each stage transforms the raw primary prediction and every comma-separated source-listed gold alternative symmetrically. The prepared SIGMORPHON gold includes its 52 source-audited optional-length alternatives; IPA-Dict retains source-listed pronunciation alternatives. Unresolved/missing/error predictions count as non-Exact against the eligible denominator.

This is a diagnostic source-alternative Exact contract, not the production reference-aware matrix: profile-specific phonological crosswalks, Narrow Type 1 allowances and output-set oracles are excluded. Stages 2–5 intentionally erase distinctions and must not be used for production ranking.

**Implementation evidence:** generator and three focused tests are present. The initial integration run [47933177289](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47933177289) passed the adapter test step (new suite 3/3; existing reference-aware scoring regression suite 13/13), pinned UGTPHON/SIGMORPHON engine passes, and Browser Strict/Soft regression; it remains in the Seoul/K-SPAN/IPA-Dict preparation/scoring step, so it has not yet produced the five matrices. Verify [47935763303](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47935763303), register extraction [47935763388](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47935763388), and master-table generation [47935759486](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47935759486) passed on an earlier implementation head. Latest-head Verify [47936320008](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47936320008) and register extraction [47936320013](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47936320013) are in progress; current-head full matrix run [47936320046](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47936320046) is pending behind the active long benchmark.

Status remains **PARTIAL** until a current-head aggregate artifact is inspected and proves five complete 11×6 matrices (330 cells), valid shared denominators, source-alternative Exact, and monotonic stage counts. Raw token-level IPA/gold records are not uploaded in the current implementation. Do not infer numeric scores from the historical Native-only replay or from the production Alternative-aware matrix.

---

## 2026-12-07 paired historical replay — Native UGTPHON 52.74% vs 3.33%

**Status: DONE_VERIFIED for the scoring-contract attribution on the preserved historical Native output; engine-output delta remains PARTIAL because the current artifact is aggregate-only.**

The two runs use the same pinned source and cohort: `naver-ai/UGTPHON@ef0d5a09c2ea1874c7206020f875cbd9cfea2f54:ko/test.json`, 275 dataset rows, 2,703 eligible token occurrences and 1,907 unique Hangul words. Both artifacts report 2,702 scored Native occurrences and one unresolved/abstained occurrence. Therefore the denominator/coverage change does **not** explain the Exact gap.

| Run | Native profile | Exact (scored-only) | Coverage-adjusted Exact |
|---|---|---:|---:|
| Historical artifact 13621335293 (2026-11-08) | `clippyfirst-korean-broad-v1` | 1,425/2,702 = **52.7387%** | 1,425/2,703 = **52.7192%** |
| Current artifact 16078073276 (2026-12-07) | `clippyfirst-korean-broad-v2` | 90/2,702 = **3.3309%** | 90/2,703 = **3.3296%** |

The historical ZIP preserves all 2,703 per-occurrence records, including raw Native `ipa` and source `gold`. Replaying those same historical raw predictions under the current prediction-only contract yields **90 Exact**, exactly the current artifact's Native Exact numerator. On that saved output, prediction-side quality-mark and tie-bar removal adds zero further Exact rows; dot removal alone already yields 90. Current normalization canonicalizes NFD and `g→ɡ`, removes the four selected quality marks and the affricate tie bar from predictions only, and removes dots only from Native/Narrow predictions. Gold retains its diacritics, tie bars and dots.

The historical `normalize_ipa()` instead applied the same lossy normalization to prediction **and gold**: NFD, `g→ɡ`, removal of tie bars, U+031D/U+0339/U+031E/U+0320, whitespace and periods. On the historical raw records, a sequential cumulative replay gives:

| Cumulative scoring rule applied symmetrically to prediction and gold | Exact |
|---|---:|
| No lossy normalization (canonical IPA only) | 36/2,702 |
| Remove periods | 90/2,702 |
| Also remove the four selected quality diacritics | 930/2,702 |
| Also remove affricate tie bars | 1,423/2,702 |
| Also remove whitespace | 1,425/2,702 |

Thus the historical gold-side erasure accounts for the 1,335 additional historical Exact rows relative to the current 90 when replayed in this fixed operation order: +840 after quality-mark erasure, +493 after tie-bar erasure, and +2 after whitespace erasure. These are **sequential, order-dependent increments**, not independent causal buckets. NFD canonicalization and `g→ɡ` changed no Exact count in this replay. The calculation is reproducible with `node scripts/replay_legacy_native_normalization_ladder.mjs --input multi-engine-ipa-report.json --output native-normalization-ladder.json` after extracting the report JSON from artifact `13621335293`. The diagnostic validates all 2,703 Native occurrence rows, excludes the one abstention from scored-only Exact, preserves the full eligible denominator separately, and exports per-stage occurrence IDs. It is deliberately isolated from production ranking because stages 3–5 erase distinctions in gold.

Examples of historical false Exact under the old symmetric policy:
- `대`: Native `tɛ`, gold `tɛ̝` — counted Exact only after the gold quality mark was erased.
- `총잡이`: Native `tɕʰoŋ.dʑa.bi`, gold `t͡ɕʰo̞ŋd͡ʑa̠bi` — counted Exact after gold-side quality marks/tie bars and separators were erased.
- `반반`: Native `pan.ban`, gold `pa̠n ba̠n` — counted Exact after gold-side quality marks and whitespace were erased.

**Important remaining limitation:** the Native profile identifier also changed from Broad v1 to Broad v2. The current artifact explicitly omits token IDs and raw IPA sequences, so it cannot establish whether the engine's generated IPA changed between the two commits. The paired replay proves that the scoring-contract change alone is sufficient to reduce the old saved predictions from 1,425 to 90 Exact; it does not prove that the current engine emits byte-identical predictions. A current token-level Native IPA export (same pinned cohort) is required to isolate any additional engine-output change. Do not describe 52.74%→3.33% as a measured 15× engine regression.

---
## 2026-12-07 correction — prediction-only ignorable diacritics; historical score comparability

**Status: DONE_VERIFIED — exact-head 11×6 matrix regenerated, downloaded, hashed and compared against the previous normalized run and pre-change baseline.** Exact-head matrix workflow [47853915868](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915868) succeeded on `195c6ab5df0fb70a6f21110e3c91f2e216e33823`; artifact `16078073276`, SHA-256 `d167d00663058c33f6044c1ef37ad6db3bcd49303f3d10402500361faa7c798d`. Exact-head Verify [47853915876](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915876) and register extraction [47853915860](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915860) succeeded.

- The reference-aware scorer removes only U+031D, U+0339, U+031E and U+0320 from captured predictions for all 11 engine identities. Gold is never normalized; the gold path explicitly sets `normalizePredictionQualityDiacritics: false`.
- All other combining marks, vowel length, aspiration, fortisness, unreleased-stop detail, tone and segmental contrasts remain significant. Other Narrow Type 1 allowances remain Narrow-only.
- The dot contract is unchanged: remove U+002E only from Native/Narrow predictions; external predictions and every gold dot remain intact.
- Historical Native Broad 52.7387% is not comparable. At commit `a4aa821b1cc16b1fa755a34f3d2c89e624538401`, `normalize_ipa()` always removed the selected diacritics, tie bars and dots; `_gold_variants()` called the same function on gold, erasing gold-side distinctions. Do not call the current 3.33% a 15× engine regression.
- Exact-head matrix workflow [47853915868](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915868): **SUCCESS**; artifact `multi-engine-korean-ipa-diagnostic`, ID `16078073276`, SHA-256 `d167d00663058c33f6044c1ef37ad6db3bcd49303f3d10402500361faa7c798d`. The authoritative report contains 66 cells and the `prediction-only-vowel-quality-diacritics-v1` contract.
- Exact-head Verify [47853915876](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915876): **SUCCESS** on the same tested SHA as the matrix workflow. Official NIKL metadata-only inventory remains skipped by policy.
- Exact-head matrix run [47853915868](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915868): **SUCCESS**; artifact 16078073276 was inspected. Its six reference-aware matrices exactly reproduce artifact 16075370583.
- Implementation and report are on Draft PR [#543](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/543), stacked on PR #542. No merge or release was performed.

---
---

## 2026-12-07 correction — full-cohort Exact denominator

The first reader-facing 11×6 table incorrectly displayed `exact_match_rate` (matches divided by outputs successfully scored). That omitted unresolved/abstained rows from the denominator and overstated Exact for engines with incomplete output. The scorer artifact already contains `coverage_adjusted_exact_match_rate`; this was a presentation/metric-selection defect, not a source-alternative, gold-normalization, or prediction-normalization defect.

**Correct headline contract:** Alternative-aware Exact = accepted Exact matches / all eligible token occurrences. Missing predictions count as non-exact. Within each corpus, every engine now shares the same denominator: UGTPHON 2,703; SIGMORPHON 999; Seoul 1,000; K-SPAN Modern 1,000; K-SPAN Conservative 1,000; IPA-Dict 1,000. CER remains calculated over successfully scored outputs only and must be read alongside output coverage.

Corrected notable values in the current matrix: Native/Narrow Seoul 29.00%/30.60%; Native/Narrow K-SPAN Modern 13.40%/12.00%; Native/Narrow K-SPAN Conservative 11.40%/13.50%; Narrow UGTPHON 68.52%; Narrow SIGMORPHON 59.06%; Narrow IPA-Dict 59.10%. The complete corrected table and coverage matrix are in [the authoritative six-corpus report](SIX-CORPUS-ALTERNATIVE-AWARE-EXACT-MATRIX-2026-12-06.md).

Coverage is below 100% for Native and Narrow on all tracks (most notably Seoul 96.60%), and for g2p-ko on IPA-Dict (99.90%). All source-listed alternatives, Alternative-aware match numerators, and the agreed prediction-only dot policy are unchanged. The superseded per-scored-token percentages must not be quoted as the headline comparison.

---

# Latest benchmark correction — complete all-source-alternatives 11×6 matrix (2026-12-07)

**Status: DONE_VERIFIED.** This section supersedes the older 2026-12-06 checkpoint below wherever it says the six-corpus matrix is pending, that IPA-Dict multi-pronunciation tokens are excluded, or that only a primary-reference score is available.

- Branch: `feat/full-six-corpus-reference-aware-matrix-2026-12-06`; verified code head `df121dfbf4790136b35307033960c6c37d19ba81`.
- Multi-engine workflow [47712942670](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47712942670): SUCCESS; artifact `multi-engine-korean-ipa-diagnostic`, ID `16014754320`, SHA-256 `6752b94ce2c9f54bbb7298a130d3e1eb1e6076784f49370d4b267af290b7bca7`.
- Verify [47712942673](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47712942673): PASS — Python regression/data integrity, clean wheel install, Browser regression/build. Official NIKL metadata-only inventory skipped by policy.
- Narrow Exact/CER [47712942717](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47712942717): PASS.
- Artifact parsed: six `reference_aware_engine_matrix` tracks × eleven engines = 66 Alternative-aware Exact/CER cells. The authoritative table is `multi_engine_tracks[*].reference_aware_engine_matrix`; the sibling `dotless_engine_matrix` is not the Alternative-aware headline.
- Source alternatives: SIGMORPHON 52 audited optional-length forms; IPA-Dict 54 multi-pronunciation tokens with every source-listed form retained. UGTPHON has zero multi-IPA alternatives among eligible Hangul tokens; its 103 comma-delimited groups are non-Hangul/multi-orthographic records. Seoul annotations are retained per occurrence; no cross-speaker variants are synthesized. K-SPAN Modern/Conservative each retain their own WorldBet source reference; Key fields are integrity checks, not alternate gold.
- Same accepted reference set is used for all 11 engines per corpus. Strict Exact is separately reported. U+002E is removed only from Native/Narrow predictions; external predictions and all gold dots/phonetic detail remain intact.
- Full exact values, numerators/denominators, CER, and `additional_matches_vs_strict` are in [the authoritative matrix report](SIX-CORPUS-ALTERNATIVE-AWARE-EXACT-MATRIX-2026-12-06.md).
- Optional ByT5/CharsiuG2P and paired neural jobs skipped by workflow conditions. Repository remains research-stage partial prototype, not release-ready; Ukrainian target adaptation and independent narrow acoustic adjudication are not measured.

---

## Current execution checkpoint — 2026-12-06 (11 engine/mode outputs × six tracks)

**Requested comparison:** 11 engine/mode outputs × six benchmark tracks. The 11 outputs are the ten-engine shared portfolio (ClippyFirst Native plus nine packaged external engines) and ClippyFirst Narrow v36. Tracks: UGTPHON; SIGMORPHON 2021 Korean; Seoul Corpus SLR113; K-SPAN Modern; K-SPAN Conservative; IPA-Dict Korean. This is distinct from the historical five-track/ten-engine snapshot below.

**Immutable scoring contract:**
- Remove U+002E only from ClippyFirst Native and ClippyFirst Narrow v36 predictions.
- Preserve all nine packaged external-engine predictions and their dot positions.
- Preserve every gold-reference dot and all phonetic detail: tie bars, length, tone and diacritics. No gold-side normalization.
- Reference-aware context processing may temporarily omit dot tokens, but must restore original boundaries before Exact/CER.
- Prediction-only selected quality-diacritic normalization remains a separate Broad IPA v3 diagnostic.
- Strict Narrow Exact/CER is a separate primary-output metric; candidate-oracle, reference-convention, and dot-only diagnostics must remain distinctly labelled.

**Implementation:** PARTIAL pending full matrix evidence. The prediction-only dot contract is implemented across the Python multi-engine scorer, JavaScript reference-aware scorer, Native UGTPHON/surface and paired Native-g2pk paths, Browser Native/g2pk scoring, and Narrow dot-only/shared diagnostics. The Narrow dot contract is `engine-owned-prediction-only-syllable-dot-v2`; regression tests cover gold immutability, external dot-position preservation, Native/Narrow prediction-only removal, and dot restoration after tie-bar normalization. The 11×6 aggregate builder now enforces exactly 11 outputs × six tracks, identical denominators, dot-policy metadata, and no gold-side normalization.

**Branch / PR:** `feat/native-nasal-palatalization-ipa-v36-2026-12-05`; code/test head `1f7c88e886a3e6866290c02f299ef4ec37d2f289`; latest PR #540 head `5f49a30d9a35b904783a0beeadd1a0878bb70043` after documentation-only updates. PR #540 remains open/draft, stacked on PR #539. No merge, rebase, release or deployment.

**Actions evidence on the code/test head:**
- Verify 47659600935: **PASS** — Python regression/data integrity, Browser regression/build, clean wheel.
- Duplicate push Verify 47659596726: **PASS**.
- Master table/research corpus generation 47659596748: **PASS**.
- Auxiliary Narrow Exact/CER workflow 47659600878: **PASS**.
- Paired Native/g2pk diagnostic 47659600877: **PASS**.
- Full 11×6 multi-engine run 47659600882: **IN_PROGRESS**; last observed at the open Korean benchmark matrix stage (Seoul, K-SPAN, IPA-Dict). It must finish the six-corpus Narrow v36 scoring and aggregate schema gate before any matrix is certified.

**K-SPAN v2.1 retrieval correction:** Run 47658653484 failed because the default Dataverse tabular endpoint returned the archival `.tab` representation, while the pinned checksum belongs to the uploaded original `kspan_base.csv`. Official Dataverse file metadata identifies file 1010 as archival `kspan_base.tab` with original filename `kspan_base.csv`; the Data Access API documents `format=original` for retrieving the saved original. The canonical CSV URL now explicitly uses `?format=original`. The institutional mirror fallback is DOI/version-addressed; numeric file IDs are installation-local and are no longer reused across hosts. Exact MD5 pins remain mandatory. The corrected source adapter and tests are on code/test head 1f7c88e; run 47659600882 is the validation attempt. Older run 47657276911 uses superseded download code and is not accepted.

**Historical score comparability:** Older results that normalized gold-side phonetic detail are not comparable to this immutable-gold contract and must not be reused as current scores. Candidate-oracle or multi-output-set percentages must not be presented as single-primary-output Exact. Only the aggregate artifact from the corrected run can certify the requested dot-policy matrix.

**Acceptance still pending:** complete run 47659600882; download and inspect its aggregate artifact for all 66 cells, valid denominators, engine/mode identity, dot-only Exact/CER, all six tracks, and K-SPAN v2.1 MD5 validation. If K-SPAN remains inaccessible, mark both K-SPAN tracks BLOCKED_EXTERNAL_SOURCE and do not claim a complete 11×6 matrix. No substitute data or invented scores.


---

## Exact-main benchmark checkpoint — 2026-11-08

**Reader-facing consolidated tables:** [Korean benchmark results dashboard](BENCHMARK-RESULTS-2026-11-08.md). This dashboard is a navigation/presentation layer; this register remains the detailed canonical history and evidence record.

The path-filtered multi-engine workflow completed successfully on main benchmark code commit `b548436d0fce9af4672fc5902d6670cbc134bd70`: [run 42487350896](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487350896), artifact `13621335293` (SHA-256 `c286d7e4f1ee02d40e1a9977e792eeb73bce12b32b658a8b3c4166c612ccc1a8`). The run contains the 10-engine UGTPHON and SIGMORPHON reports, per-occurrence mismatch ledger, unresolved review queue, three Browser Kozak Kim mode reports, Native/Browser parity report, and readiness audit. This is the current-main benchmark code snapshot; later documentation-only main commit(s) do not change the measured runtime.

### Five executable benchmark tracks

These are **five evaluation tracks across three datasets**, not five independent corpora:

| Track | Dataset | Evaluation | Status |
|---|---|---|---|
| 1 | UGTPHON | 10-engine Strict IPA and Broad-profile sensitivity | Executed |
| 2 | SIGMORPHON 2021 Korean | 10-engine Strict IPA and Broad-profile sensitivity | Executed |
| 3 | UGTPHON | Kozak Kim Browser Strict / Soft / Super-soft | Executed |
| 4 | Seoul Corpus SLR113 | Kozak Kim three-mode Hangul surface pronunciation | Executed; no audio |
| 5 | Seoul Corpus SLR113 | Kozak Kim three-mode phonemic IPA via the versioned 36-symbol adapter | Executed; no audio |

KsponSpeech and NIKL 2022 remain additional candidate datasets, but access/terms have not been cleared and they are not scored. The five-track count must not be represented as five independent corpora or five independently adjudicated gold standards.

### Ten-engine Strict IPA results

| Engine | UGTPHON exact | UGTPHON CER | SIGMORPHON exact | SIGMORPHON CER |
|---|---:|---:|---:|---:|
| ClippyFirst Native | 52.7387% (1,425/2,702) | 9.0130% | 35.9719% (359/998) | 14.5347% |
| g2pK 0.9.4 | 53.0892% (1,435/2,703) | 9.2328% | 35.3353% (353/999) | 14.8222% |
| g2p-ko 1.0.0 | 52.4602% (1,418/2,703) | 9.3928% | 35.6356% (356/999) | 14.6970% |
| KoG2Padvanced 2022 | 47.3178% (1,279/2,703) | 10.6815% | 32.6326% (326/999) | 15.8237% |
| phonemize 2.0.1 | 42.5453% (1,150/2,703) | 14.3531% | 28.9289% (289/999) | 17.4387% |
| KoG2P 2019 | 27.3030% (738/2,703) | 19.5122% | 18.7187% (187/999) | 21.8327% |
| kokorog2p 0.9.15 | 18.3130% (495/2,703) | 26.5352% | 9.6096% (96/999) | 30.7336% |
| HAMA 1.7.0 | 16.9071% (457/2,703) | 25.1081% | 12.7127% (127/999) | 27.6164% |
| hangul_to_ipa 2026 | 16.2412% (439/2,703) | 24.8054% | 8.9089% (89/999) | 29.8448% |
| eSpeak NG Korean | 8.1391% (220/2,703) | 33.6101% | 4.3043% (43/999) | 40.7236% |

The Native path abstained on one eligible occurrence in each dataset (2,702/2,703 UGTPHON; 998/999 SIGMORPHON); all other engines scored all eligible occurrences. On UGTPHON, g2pK has a marginally higher scored-only Exact rate, while Native has lower CER. On SIGMORPHON, Native leads both Exact and CER. This is not a universal winner claim. Broad-profile sensitivity results are separately recorded in the README and full artifact; the profile is research-only and deliberately lossy.

### Three Browser Kozak Kim modes — same 2,703 UGTPHON occurrences

| Mode | IPA profile | Source-resolved scored | Coverage | Exact (scored-only) | Coverage-adjusted Exact | CER | Heuristic rows | Typed fallback rows |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Strict | clippyfirst-korean-broad-v1 | 2,702 | 99.963% | 52.7387% | 52.7192% | 9.0130% | 0 | 0 |
| Soft | browser-legacy-contextual-v1 | 2,423 | 89.641% | 54.7668% | 49.0936% | 7.8785% | 280 | 0 |
| Super-soft | browser-super-soft-maximum-coverage-v1 | 2,239 | 82.834% | 56.1858% | 46.5409% | 7.8191% | 464 | 0 |

Important interpretation: these are three separate runtime policies and three different IPA profile IDs. The Soft/Super-soft scored-only Exact and CER are calculated only on their source-resolved rows; their coverage-adjusted Exact makes the abstention/heuristic trade-off visible. Soft and Super-soft's higher scored-only Exact must not be read as accuracy improvement: they score fewer source-resolved rows and have 280/464 heuristic rows, respectively. No typed fallback was emitted in this particular UGTPHON run. The earlier morphology-consensus Soft result (100% coverage on its separate harness) is a different benchmark protocol and must not be substituted for this Browser mode-specific report.

### Native/Browser parity

The exact-head parity report matched all 2,703 occurrence identities and all 2,703 surface-Hangul outputs. On the 2,702 resolved occurrences, raw IPA and broad IPA matched 2,702/2,702 (100%); coverage/abstention states also matched. Both sides declared `clippyfirst-korean-broad-v1`, version 1, with the same profile contract. This establishes measured parity for the strict configuration on this dataset, not universal parity across every rule/input or the Soft/Super-soft modes.

### Seoul Corpus: third executable dataset and word-surface benchmark

The OpenSLR SLR113 label archive was downloaded in CI and parsed without downloading audio. Archive SHA-256: `63c3f8ffa6976307a732689d6c5be7b2db4ec20f14bf276faf98c886add0d24b`. The archive is licensed CC BY-NC 2.0; no corpus labels or audio are committed or included in the benchmark artifact.

- 240/240 TextGrid files parsed; 1,680 interval tiers and 2,671,221 interval annotations.
- Tier inventory: 480 `pWord.ortho.`, 480 `pWord.prono.`, 240 `phoneme`, 240 `utt.ortho.`, and 240 `utt.prono.` tiers. Duplicate tier names are preserved and paired by occurrence order.
- 604,576 paired word-tier interval slots; 604,564 have matching start/end boundaries within 0.1 ms. The 12 boundary mismatches are excluded.
- **231,626 aligned Hangul-only orthography→pronunciation word occurrences**, 54,868 unique source/reference pairs and 37,749 unique source forms.
- Audio was not used. This is a Hangul surface-pronunciation benchmark, not IPA Exact/CER and not Ukrainian target validation.

| Kozak Kim mode | Source-resolved scored | Coverage | Exact scored-only | Exact coverage-adjusted | CER scored-only | Heuristic | Typed fallback | Unresolved |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Strict | 224,764 / 231,626 | 97.0375% | 57.1537% | 55.4605% | 24.5421% | 0 | 0 | 6,862 |
| Soft | 201,516 / 231,626 | 87.0006% | 56.2055% | 48.8991% | 26.3641% | 26,057 | 0 | 4,053 |
| Super-soft | 193,390 / 231,626 | 83.4924% | 56.8509% | 47.4662% | 26.3118% | 38,207 | 29 | 0 |

Paired mode deltas on common source-resolved occurrences:
- Strict vs Soft: 201,516 common; 8,031 outputs changed; Strict had 778 exact wins, Soft had 0.
- Strict vs Super-soft: 193,390 common; 7,553 outputs changed; Strict had 771 exact wins, Super-soft had 0.
- Soft vs Super-soft: 193,390 common; **zero output changes**. Super-soft changes status/fallback classification, not the source-resolved surface predictions in this common set.

Interpretation: Strict has the best coverage-adjusted Exact and the lowest CER on this corpus. Soft and Super-soft do not improve Exact on the common scored subsets; they introduce heuristic/fallback strata and lower source-resolved coverage. The corpus is spontaneous speech and its transcription conventions differ from the project’s rule-based canonical profile, so these are diagnostic results—not an independently adjudicated universal accuracy claim. Do not tune rules on this corpus and then call it a sealed holdout.

#### Phonemic IPA benchmark from the `phoneme` tier

The primary annotation paper documents the phoneme inventory and IPA correspondence in Table 3 (Yun et al., 2015, DOI `10.13064/KSSS.2015.7.2.103`). A versioned adapter, `data/korean/ipa/seoul-corpus-phonemic-ipa-v1.json`, maps all 36 observed phone symbols. It explicitly expands the paper's `ʨ` affricate notation to `tɕ` and its asterisk fortis notation to the IPA combining mark `͈`; non-speech/unmapped labels are excluded rather than guessed.

- 1,134,781 phone intervals map through the 36-symbol adapter.
- 70,660 non-phone or unmapped intervals are excluded; their raw labels are not exported.
- **231,625 word-level IPA pairs** are aligned to the Hangul `pWord.ortho.` tier. Six words with cross-boundary phone intervals and one word containing a non-phone/unmapped label are excluded.
- This is phonemic IPA, not narrow phonetic gold. It does not encode context-conditioned voicing, release detail, speaker-specific variation or every allophonic place change.

| Kozak Kim mode | Source-resolved scored | Coverage | Exact scored-only | Exact coverage-adjusted | CER scored-only | Broad candidate Exact | Broad candidate CER | Heuristic | Typed fallback |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Strict | 224,763 / 231,625 | 97.0375% | 14.1166% | 13.6984% | 39.9210% | 14.1224% | 40.1832% | 0 | 0 |
| Soft | 201,515 / 231,625 | 87.0005% | 14.7969% | 12.8734% | 40.8696% | 14.8034% | 41.1359% | 26,057 | 0 |
| Super-soft | 193,389 / 231,625 | 83.4923% | 15.3788% | 12.8402% | 40.4053% | 15.3856% | 40.6759% | 38,207 | 29 |

Paired comparisons: Strict vs Soft has 201,515 common scored occurrences, 6,481 output changes, 793 Strict exact wins and zero Soft exact wins. Strict vs Super-soft has 193,389 common, 5,837 changes, 788 Strict exact wins and zero Super-soft exact wins. Soft and Super-soft produce identical source-resolved IPA outputs on all 193,389 common occurrences; Super-soft changes only the status/fallback classification there.

Interpretation: Strict has the best coverage-adjusted Exact and lowest CER in this phonemic reference. The higher scored-only Exact of Soft/Super-soft is a selection effect: they score fewer source-resolved occurrences and classify more cases as heuristic. Because this gold is phonemic while the engine profiles retain phonetic/allophonic detail, raw Exact/CER are diagnostic and must not be presented as narrow-IPA acceptance. This benchmark is not Ukrainian target validation.

Evidence: [Seoul preflight, surface and phonemic-IPA benchmark run 42496539257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257), artifact `13623457737`. The corrected artifact contains metadata and aggregate metrics only; raw word/IPA pairs remain temporary CI data. A follow-up scorer correction made heuristic and typed-fallback strata mutually exclusive (38,207 heuristic + 29 typed-fallback rows); Exact/CER and coverage values are unchanged.



**Candidate output availability is now reported separately from source-resolved scoring coverage.** It counts non-abstained candidate outputs (including explicitly labelled heuristic and typed fallback) and is not an accuracy metric. On the Hangul surface track, candidate output availability is Strict **224,764/231,626 (97.0375%)**, Soft **227,573/231,626 (98.2502%)**, Super-soft **231,626/231,626 (100%)**. On the phonemic-IPA track it is Strict **224,763/231,625 (97.0375%)**, Soft **227,572/231,625 (98.2502%)**, Super-soft **231,625/231,625 (100%)**. Source-resolved scored coverage remains 97.0375% / 87.0006% / 83.4924% (surface) and 97.0375% / 87.0005% / 83.4923% (IPA) for Strict / Soft / Super-soft. The additional availability comes from heuristic/fallback outputs; it does not change Exact/CER numerators or establish accuracy gains. Unresolved source passthrough is not counted as an available candidate.

### Remaining evidence limits

- The Broad sensitivity profile remains `research-only-unadjudicated`; its feature collapses are documented and are not normative IPA gold.
- UGTPHON has been inspected during project research; SIGMORPHON is a public paired lexical file with transcription-convention and possible training-overlap limitations.
- The two benchmark datasets do not validate Ukrainian target rendering.
- Neural ByT5 and CharsiuG2P jobs were skipped under the existing default-off research policy.
- Seoul Corpus is now executed in two three-mode tracks (Hangul surface and phonemic IPA) from the label-only archive; KsponSpeech and NIKL 2022 remain access/terms-gated and unscored.

Reproduce from [run 42487350896](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487350896), artifact `13621335293`.

---

## 2026-11-02 continuation — Broad IPA benchmark v2 and same-profile runtime audit

PR [#420](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/420) adds a versioned 'broad-candidate-ipa-v2' scoring contract to the existing 10-engine benchmark. The normalization profile itself remains 'korean-broad-candidate-sensitivity-v1' (profile version 1); benchmark version 2 adds occurrence-level feature-loss/serialization-loss reporting, explicit coverage-adjusted exact match, and a Native-vs-Browser same-occurrence audit. Strict IPA exact/CER remain separate.

**Runtime profile contract:** Python Native uses 'clippyfirst-korean-broad-v1'. The Browser benchmark now explicitly requests that same profile; its previous 'browser-legacy-contextual-v1' remains the default for normal callers. The old Browser 93.81% Broad score is therefore not comparable with Native 86.25%; the 7.56 pp gap was mainly the 's' vs 'ɕ' profile difference (231/232 raw IPA mismatches in the old paired artifact), plus one '올게이' R013 boundary false positive now fixed. Exact-head runtime parity must be read from the new workflow artifact; no 99.9% claim is made yet.

**Historical recomputation from raw artifact 13129993707** (pre-R013-fix; research-only, not the v2 exact-head artifact):

| Engine | UGTPHON Broad exact | UGTPHON CER | SIGMORPHON Broad exact | SIGMORPHON CER |
|---|---:|---:|---:|---:|
| Kozak Kim Native | 2327/2698 (86.25%) | 2.22% | 695/998 (69.64%) | 6.23% |
| g2pK 0.9.4 | 2317/2703 (85.72%) | 2.37% | 686/999 (68.67%) | 6.46% |
| g2p-ko 1.0.0 | 2293/2703 (84.83%) | 2.54% | 690/999 (69.07%) | 6.31% |
| KoG2Padvanced | 1900/2703 (70.29%) | 4.92% | 597/999 (59.76%) | 8.78% |
| phonemize | 1901/2703 (70.33%) | 7.73% | 582/999 (58.26%) | 9.31% |
| KoG2P 2019 | 1102/2703 (40.77%) | 13.35% | 345/999 (34.53%) | 14.39% |
| kokorog2p | 770/2703 (28.49%) | 20.39% | 204/999 (20.42%) | 23.18% |
| hama | 765/2703 (28.30%) | 18.98% | 275/999 (27.53%) | 19.99% |
| hangul_to_ipa | 696/2703 (25.75%) | 19.61% | 172/999 (17.22%) | 23.48% |
| espeak-ng | 326/2703 (12.06%) | 29.92% | 67/999 (6.71%) | 36.33% |

Native coverage was 2698/2703 on UGTPHON and 998/999 on SIGMORPHON; coverage-adjusted exact was 86.09% and 69.57%. These historical results show a small Broad exact lead over original g2pK (+0.56 pp on paired UGTPHON; +0.90 pp on paired SIGMORPHON) and g2p-ko (+1.41 pp and +0.50 pp paired), but they do **not** meet the 90% exact / <=2% CER targets. The broad normalizer intentionally removes selected narrow distinctions and is research-only, not normative IPA gold.

The current exact-head workflow run for commit 'a921f268c9f19ae3f19ad3c7b134fdc0aff78c2e' is queued: system verification '41440127701', multi-engine benchmark '41440127807', and external UGTPHON '41440127686'. No current-head pass is claimed until those jobs finish and their artifacts are inspected.

## Integration checkpoint — corrected 10-engine benchmark integrated and validated (2026-10-31)

PR [#399](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/399) added schema-v1 occurrence ledgers; PR [#401](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/401) integrated the corrected extended benchmark into main as `eb8e1f100e8aca377aef05a2aa896756c909ec5c`. The corrected implementation uses nearest-rank p95, independently selects the best IPA gold alternative per metric, validates ledger identity/order/score fields, and exposes CER, broad-IPA segment PER, and the project-defined feature-weighted proxy.

The final exact-code-equivalent rerun [41141286672](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41141286672) passed and uploaded artifact `13019822857`. It contains 10 engine ledgers × 2,703 UGTPHON occurrences and 10 × 999 SIGMORPHON occurrences — **37,020 occurrence records**. Independent inspection verified ordered IDs, identical source identity triples across engines, and recomputation of scored/exact aggregate counts. All aggregate metric values match the earlier inspected artifact `13018218724`.

Current native/g2pK exact-match values are diagnostic, not normative: UGTPHON native 1,430/2,698 scored = 53.0022% (5 abstentions), g2pK 1,435/2,703 = 53.0892%; SIGMORPHON native 357/998 = 35.7715% (1 abstention), g2pK 353/999 = 35.3353%. Paired exact-classification McNemar exact two-sided p=0.125 on both datasets; no statistically convincing universal winner is established. The feature-weighted proxy is not a standardized metric.

Public/technical disclosures were refreshed through PRs [#402](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/402), [#403](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/403), and [#404](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/404). The claim-to-evidence register and structured review record were added through PR [#405](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/405).

**Neural scope limit:** CharsiuG2P inference, ByT5 inference, and joined neural pairing were **SKIPPED** under the default-off research opt-in. Historical Charsiu scores are not current corrected-benchmark results. Charsiu checkpoint training overlap/weights licensing and KoG2Padvanced upstream licensing remain unresolved.

PR #371 remains open and divergent; useful scoring/workflow corrections were selectively ported into #401, but the branch is not merged wholesale. PR #398 was closed as superseded after its useful evidence-register/review documents were rewritten and ported via #405; its source branch was preserved.
 
# Korean engine benchmark suite register — 2026-10-24

## Purpose and rules

This register separates pronunciation quality, output coverage, software parity, and the Ukrainian adaptation layer. A suite is not considered complete merely because a script or fixture exists. Report the dataset/version, licensing/provenance, denominator, abstentions, runtime errors, exact match, CER, confidence intervals where sampling supports them, and known limitations. Do not turn diagnostic corpora into normative acceptance gates.

### Latest engine-error finding (2026-10-24)

PR #298 is merged at 468ac8a690812e455eef1437ecf4b91ea67bdc75 and fixes R002 dropping coda ㅇ (/ŋ/) during liaison. PR #299 is merged at f1267f700b2a7ff726765fc17b6d2fa093561dfb and fixes broad-IPA /j/ retention after ㅈ/ㅉ/ㅊ + ㅕ under NIKL Standard Pronunciation Rule 5, exception 1. PR #297 is merged at 2f7b58f0b7d976b9d660f21a739145ce19c533ab; it added source-backed exact-form R010 (§24) licenses for 닮다 and 넘게, with native Python and browser-engine regressions.

Latest complete six-engine run: [40092929978](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40092929978), artifact [12559692692](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40092929978/artifacts/12559692692). On revised broad-IPA normalization, native UGTPHON exact match is 1,412/2,655 (53.1827%), CER 9.1883%; paired g2pk is 1,416/2,655 exact (53.3333%), CER 9.2414%. The remaining four g2pk-only exact occurrences are repeated instances of 없는, where the NIKL-attested long vowel is absent from the corpus reference. The two morphology-rule gaps 닮다 and 넘게 were fixed with exact-form R010 licenses, not a blanket heuristic.

On SIGMORPHON, native is 357/997 exact (35.8074%) versus g2pk 353/997 on the same scored subset (35.4062%); g2pk's paired exact delta is −0.4012 pp (95% CI −0.8024 to −0.1003). The two datasets do not support a universal g2pk advantage. All 48 UGTPHON abstention occurrences and both SIGMORPHON abstentions are present in the complete schema-v4 pairwise artifact.

## Teacher corpus split and leakage audit — 2026-10-26

Automated exact-head audit passed in [run 40290981510](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40290981510); metadata-only report [12635583549](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40290981510/artifacts/12635583549). The pinned files verified and row counts were UGTPHON 1,976/246/275, SIGMORPHON 8,000/1,000/1,000, and Charsiu repository Korean data 62,126 train (61,900 unique forms; 226 duplicate-form rows), 50 dev, 500 test.

Critical overlap warnings: 508 unique UGTPHON test token forms intersect Charsiu repository train; 237 UGTPHON test forms intersect SIGMORPHON train; 729 SIGMORPHON test forms intersect Charsiu repository train. These counts do not prove the exact Hugging Face checkpoint saw each item, but its training manifest is unavailable, so neither public test set can be claimed as guaranteed independent evaluation for this teacher. Keep both test splits sealed for tuning. The 24-form NIKL set is also sealed and has no IPA gold pending independent annotation.

**Training decision:** train/dev partitions are source-available candidates, not permission to fine-tune. The selected Charsiu checkpoint still has no verified explicit weight license/model card, and its original training overlap is unknown. No teacher inference, fine-tuning, or production rule changes were performed. Use disagreements only as a review queue; require primary-source phonology evidence, positive/negative controls, and a separate eligible dev improvement before implementing a Strict rule.

## Eight complementary benchmark suites

| # | Suite | Primary question and metrics | Current state | Acceptance evidence still required |
|---:|---|---|---|---|
| 1 | External broad-IPA comparison (UGTPHON) and public paired lexical file (SIGMORPHON) | Multi-engine exact match, CER, coverage, abstention, engine errors, paired differences and uncertainty intervals | **DONE_VERIFIED for post-fix diagnostic execution and full pairwise error ledger** — run 40092929978 and artifact 12559692692 contain six engines on both pinned datasets, all 48 UGTPHON abstentions, both SIGMORPHON abstentions, and complete native-vs-g2pk occurrence categories. The report is post-R002, post-yod, and post-R010 fixes. | Keep datasets separate; rerun when engine/rules or normalization changes. Do not promote these scores to normative accuracy or Ukrainian-rendering claims. |
| 2 | Official NIKL rule examples (items 1–30) | Rule-environment correctness against official Korean orthography/pronunciation standards; per-item pass/fail and cited rule provenance | **PARTIAL — DONE_VERIFIED for the existing native-engine finite normative regression suite; not yet a multi-engine score benchmark.** The repository contains 한국어 어문 규범.htm and a 30-article coverage ledger (29 verified, Article 1 correctly marked not-applicable as a standalone rewrite). The current CI verification passed 1,213 browser tests and the Python regression job. | Preserve this source-backed native regression gate. For external-engine comparison, create an independently reviewed per-example IPA gold file with precise article/subparagraph provenance; do not treat native output as independent gold. |
| 3 | Rule-phenomenon challenge set | Isolate liaison, nasalization, lateralization, aspiration, fortition, ㄴ-insertion, palatalization, coda neutralization, irregulars, and interactions; per phenomenon and interaction-level accuracy | **PARTIAL** — existing article-specific and adversarial regression tests cover many phenomena, but they are not yet one stratified, cross-engine scoring dataset with independent IPA gold. | Consolidate source-backed minimal/near-minimal examples into a balanced benchmark, preserve rule/subparagraph provenance, and split by lexical item to avoid leakage. |
| 4 | Morphology and boundary sensitivity | Compare strict/soft and analyzer hypotheses only where the relevant rule environment is licensed; report segmentation agreement separately from pronunciation accuracy | **PARTIAL — research ablation exists** (40087193870). Existing boundary gates are naive and do not establish rule licensing. | Gold morpheme boundaries plus rule-specific morphosyntactic labels reviewed by a Korean-language expert; evaluate held-out words and interactions. |
| 5 | Python ↔ browser parity | Ensure runtimes return the same structured result, IPA, status, and target rendering for identical inputs; exact parity and categorized divergence count | **PARTIAL** — the prior differential was 18/20 equal (넓죽하다, 읽고). This branch adds source-backed R010 parity for 닮다 and 넘게; the latest cross-runtime rerun is pending. | Resolve each against the exact official rule environment, then expand fixtures across all supported rules and malformed/unresolved states. |
| 6 | IPA → Ukrainian target rendering | Score only the target adapter: independently approved Ukrainian practical forms from a fixed source IPA sequence; character/word accuracy and uncertainty handling | **TODO** — no independently adjudicated full-system Ukrainian gold corpus is established in the reviewed benchmark report. | Build a separate IPA-to-Ukrainian corpus reviewed by Ukrainian transcription specialists; include contrasts, syllable boundaries, punctuation, length/tone policy, and unsupported IPA. |
| 7 | Robustness, abstention, and fail-closed behavior | Ensure unsupported/ambiguous input never silently becomes a confident guess; report abstention precision/recall, malformed-input handling, and runtime errors | **DONE_VERIFIED for audit emission; PARTIAL for resolution of abstentions** — schema v4 records every native abstention and the complete native-vs-g2pk ledger. 19 abstentions coincide with g2pk exact matches and 29 do not; each remaining case still requires source-backed morphology/IPA adjudication. | Run v2 workflow; assert every unresolved occurrence has reason/context; test empty, mixed-script, punctuation, unknown symbols, malformed IPA, and missing word-level analyses. |
| 8 | Regression, contamination, and release reproducibility | Detect regressions by commit; verify deterministic outputs, data/source pins, clean-install behavior, artifact drift, and no train/test overlap | **PARTIAL** — Python/browser CI and build passed on the reviewed executable source, but benchmark workflows were not rerun on the merge commit. | Re-run on current main; archive commit SHA and dependency/source pins; validate deterministic report schema and clean install; separate development examples from holdout. |

## External benchmark and corpus candidates found during research

These are candidates for ingestion or derived, provenance-preserving fixtures, not automatically approved gold data. Validate exact files, pronunciation convention, split, license, and source version before use.

| Candidate | What it adds | Decision |
|---|---|---|
| SIGMORPHON 2021 Korean G2P / WikiPron (`kor`) | Published word-level G2P dataset; the pinned public kor_test.tsv has 1,000 word/IPA pairs and complements noisy UGTPHON with a lexical test. Note: the upstream README describes test input as word-only, whereas the pinned file actually contains labels. | **IMPLEMENTED — awaiting workflow results** in scripts/convert_sigmorphon_ko.py + the multi-engine workflow. Uses pinned source commit 821bcdece5a47820872215969f275004b0abe80c; verifies the upstream README’s CC BY-SA 3.0 data terms; does not vendor corpus data. Scores the same native and external engine portfolio as UGTPHON in a separate report. Source: https://github.com/sigmorphon/2021-task1 |
| Mun, Kim & Ko (2022), “A proposal to improve on existing Grapheme-to-Phoneme conversion models informed by linguistics” | Reports a manually phonetic-transcribed golden corpus and per-phenomenon comparison of g2pk and KoG2P; highlights /h/ deletion, 의 variation, place assimilation, rule ordering, and prosodic boundaries. | **FOUND — 130 annotated rows across 14 phenomenon labels in `seongmin-mun/KoG2Padvanced/Test set/G2P_golden_standard.txt` (10 rows each for most labels; h-neutralization and th-neutralization have 5 each).** This matches the paper-associated repository and includes rule, source ID, underlying text, surface form, target underlying and target surface. **BLOCKED for formal benchmark execution pending explicit dataset reuse license/permission**: the repository tree and README expose no data license. Do not vendor it or publish derived result artifacts until terms are confirmed. Do not recreate unseen gold labels from paper summaries. DOI: https://doi.org/10.29403/LI.26.2.2 ; full text: https://seongmin-mun.github.io/MyWebsite/Seongmin/Resources/2.Publicated%20Papers/KCI/The%20Korean%20Society%20for%20Language%20and%20Information/A%20proposal%20to%20improve%20on%20existing%20Grapheme-to-Phoneme%20conversion%20models%20informed%20by%20linguistics/KCI_FI002922160.pdf |
| NIKL dictionaries (한국어기초사전 / 표준국어대사전 / 우리말샘) | Potential lexical headwords and pronunciation fields, depending on which downloadable dataset exposes the needed fields. Third-party mirrored XML is not proof of NIKL endorsement. | **HIGH PRIORITY to inspect primary NIKL downloads and applicable license/terms**. Preserve pronunciation records and source identifiers; do not assume every entry is an IPA transcription. Dataset mirror: https://github.com/spellcheck-ko/korean-dict-nikl |
| CJKI Korean Phonetic Database (KPD) | Vendor describes 120,000+ Korean entries with IPA, POS, and phonological attributes. | **BLOCKED pending commercial access and written reuse terms**; do not copy/vendor its data absent permission. https://www.cjk.org/data/korean/nlp/korean-phonetic-database/ |
| Nexdata Korean Pronunciation Dictionary | Public GitHub landing page describes 444,202 linguist-produced word/pronunciation entries, but explicitly labels the dataset commercial. | **BLOCKED pending license/access**; the GitHub README is not an open data license. https://github.com/Nexdata-AI/444202-Korean-Pronunciation-Dictionary |
| KoBALT-700 | Expert-authored linguistic questions, including phonetics/phonology and morphology. | Use as a **source for designing challenge categories**, not as direct G2P gold; its multiple-choice tasks are not word-to-IPA pairs. https://knlp.snu.ac.kr/research/benchmarks |
| Seoul Corpus / OpenSLR SLR113 | 240 TextGrid files, 2,671,221 intervals, 231,626 aligned Hangul orthography→pronunciation word pairs; 54,868 unique source/reference pairs. CC BY-NC 2.0. | **EXECUTED — two three-mode diagnostic tracks**. Exact-head run [42496539257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257), artifact `13623457737`; 231,626 Hangul surface pairs and 231,625 phonemic IPA pairs. Label-only, no audio, no raw corpus files committed. The phonemic reference is not narrow IPA. Source: https://openslr.org/113/ |

### Recommended benchmark portfolio

1. Keep UGTPHON for noisy user-generated text.
2. Run SIGMORPHON/WikiPron as a separate 1,000-item lexical benchmark; the adapter and workflow are implemented, but results are not accepted until CI finishes and the generated report is inspected.
3. Reconstruct NIKL items 1–30 as a normative rule suite directly from the repository's official source file; this remains a distinct acceptance gate.
4. Obtain and verify the 2022 paper's manual gold corpus if the authors' release is available.
5. Keep morphology, Python/browser parity, IPA-to-Ukrainian rendering, abstention robustness, and regression/reproducibility as separate suites.

Do not combine scores from these sets into one headline number: they test different input domains and pronunciation conventions. Report per-suite results and a separately labelled macro-summary only if the metric and normalization are defensible.

## Current evidence snapshot

Latest post-fix run 40092929978 scored 2,655/2,703 native occurrences (98.2242% coverage) and 2,703/2,703 g2pk occurrences (100%). Native exact match is 53.1827% with CER 9.1883%; g2pk is 53.0892% over its full denominator with CER 9.2285%. On the fairer 2,655 shared scored occurrences, g2pk has four more exact matches (+0.1506 percentage points; 95% paired row-cluster interval +0.0351 to +0.3243 pp), but its CER difference crosses zero. The four remaining exact-match disagreements are all repeated instances of 없는 where the source-backed long vowel is missing from the UGTPHON reference.

The SIGMORPHON public paired file points the other way: native exact match is 357/997 (35.8074%) versus g2pk 353/997 (35.4062%) on the shared scored set. Native abstains on 48 UGTPHON occurrences across 47 unique words; the full artifact shows 19 of those are g2pk-exact and 29 are not. This is a noisy-corpus diagnostic, not a normative rule-quality ranking.

The g2pk comparison is not fully independent at the representation layer: the benchmark takes g2pk's Hangul surface output and sends it through ClippyFirst's IPA segment renderer. The native phonological rules are not rerun on g2pk output, but the renderer is shared.

## Current task ledger

- **PARTIAL on PR #310** — a core-owned IPA-to-Ukrainian renderer is proposed on `fix/clippyfirst-core-ipa-target-2026-10-24`; it is not yet merged or accepted. Latest-head Python/browser/wheel and integration checks must pass before marking implementation `DONE_VERIFIED`. Independent target accuracy remains `TODO` regardless of CI.
- **DONE_VERIFIED** — post-fix multi-engine benchmark on two pinned diagnostic datasets; complete native-abstention and native-vs-g2pk occurrence-level ledgers emitted and inspected in artifact 12559692692.
- **DONE_VERIFIED** — coda-ㅇ loss fixed in PR #298; broad-IPA glide absorption after palatal affricates fixed in PR #299. Both have regression tests and post-fix benchmark evidence.
- **DONE_VERIFIED** — Python/browser exact-form R010 (§24) licenses for 닮다 and 넘게 passed code-equivalent PR #300 checks (40092757353, 40092757419, 40092757409), and post-merge mainline tests 40093211039, system verification 40093211139, and master-table/research-artifact validation 40093211099 all passed on merge commit 2f7b58f0b7d976b9d660f21a739145ce19c533ab. The rule remains closed-world and does not become a productive morphology guess; Pages deployment 40093211042 subsequently completed successfully.
- **PARTIAL** — 48 native abstentions remain; 19 coincide with g2pk exact matches and 29 do not. Review each against NIKL and the actual morphology context before licensing it.
- **TODO** — complete suites 2, 3, and 6 with source-grounded, independently reviewed expected outcomes.
- **PARTIAL** — expand suites 5, 7, and 8; retain suite 4 as research-only until morphology labels and licensing are independently reviewed.
- **BLOCKED** — normative accuracy claims remain blocked until a source-grounded, adjudicated NIKL holdout and a separately reviewed Ukrainian rendering gold set exist.
- **DEFERRED** — treating any one external engine as production authority solely because it has 100% output coverage.

## Reproduction and source links

- Multi-engine diagnostic run: https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40087193952
- Morphology research ablation: https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40087193870
- Main-commit tests/build: https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40087346890
- Main-commit system verification: https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40087346894
- Benchmark driver: https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/blob/main/scripts/benchmark_multi_engine_ko.py


## Execution update — paper-associated gold corpus discovery (2026-10-24)

- Inspected the paper-associated `seongmin-mun/KoG2Padvanced` repository and found `Test set/G2P_golden_standard.txt`: 130 six-column TSV rows, 14 phenomenon labels, no malformed rows in the pinned current file. The row distribution is coda neutralization 10, coda cluster simplification 10, h-deletion 10, aspiration 10, palatalization 10, h-neutralization 5, th-neutralization 5, n-insertion 10, nasalization 10, lateralization 10, post-obstruent tensing 10, ui 10, liaison 10, place assimilation 10.
- **BLOCKED from being run as a formal/reproducible benchmark** because no license or reuse terms were found in the repository README/tree. Public visibility is not a reuse license. Next acceptance criterion: obtain explicit compatible terms from the authors or locate a separately licensed release; then pin the commit, inspect all six fields, and evaluate underlying→surface as an orthographic-surface task separately from IPA metrics.

## Execution update — SIGMORPHON lexical suite (2026-10-24)

- **IMPLEMENTED / CI PENDING** — added a converter for the pinned SIGMORPHON 2021 Korean kor_test.tsv file and extended the multi-engine workflow to run the same engine portfolio separately on this lexical gold split.
- Upstream source pin: sigmorphon/2021-task1@821bcdece5a47820872215969f275004b0abe80c; test file data/medium/kor_test.tsv; expected 1,000 unique word/IPA pairs. The upstream README declares the dataset under CC BY-SA 3.0 inherited from Wiktionary. The benchmark downloads the test data in CI and does not commit a copy.
- The converter rejects malformed TSV, missing phones, duplicate words, and row-count drift. The shared driver records the dataset name/source in the JSON report and keeps abstention and engine errors separate from scored outputs. Because the upstream README format description conflicts with the actual pinned file schema, this is explicitly a public paired-file diagnostic, not a reproduction of the hidden-label shared-task evaluation or a directly comparable leaderboard score. The report is still valid as an independently labelled lexical comparison, subject to external-model contamination risks.
- The official test TSV includes some non-standard Hangul code points outside the engine's current syllable-token contract; those are intentionally excluded by the shared engine scorer rather than guessed or silently normalized. The report's eligible denominator must be read alongside the 1,000 source rows.
- **Not yet verified** — benchmark results are pending the new GitHub Actions run. Do not treat converter tests or workflow definition alone as successful engine execution.
- **PARTIAL** — NIKL rules 1–30 already have a passing native-engine regression gate and a 30-article evidence ledger (29 verified, Article 1 not applicable as a standalone rewrite); a cross-engine score still needs independent IPA gold. The 2022 paper's item-level golden corpus needs author/source verification; commercial CJKI and Nexdata data remain excluded without explicit reuse permission.


## Verified multi-engine results (2026-10-24)

Successful post-fix run: [40092929978](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40092929978); artifact [12559692692](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40092929978/artifacts/12559692692). Values use the revised broad-IPA normalization profile. These are diagnostics, not normative NIKL accuracy.

| Dataset | Engine | Coverage | Exact match | CER |
|---|---|---:|---:|---:|
| UGTPHON (2,703 eligible occurrences) | ClippyFirst native, post-fix | 98.2242% | 53.1827% | 9.1883% |
| UGTPHON | g2pk 0.9.4 + ClippyFirst renderer | 100% | 53.0892% | 9.2285% |
| UGTPHON | phonemize 2.0.1 | 100% | 42.5453% | 14.3531% |
| UGTPHON | KoG2P 2019 | 100% | 27.3030% | 19.5122% |
| UGTPHON | hangul_to_ipa | 100% | 16.2412% | 24.8054% |
| UGTPHON | eSpeak NG | 100% | 8.1391% | 33.6101% |
| SIGMORPHON public paired file (999 eligible words) | ClippyFirst native | 99.7998% | 35.8074% | 14.7037% |
| SIGMORPHON public paired file | g2pk 0.9.4 + ClippyFirst renderer | 100% | 35.3353% | 14.8222% |
| SIGMORPHON public paired file | phonemize 2.0.1 | 100% | 28.9289% | 17.4387% |
| SIGMORPHON public paired file | KoG2P 2019 | 100% | 18.7187% | 21.8327% |
| SIGMORPHON public paired file | hangul_to_ipa | 100% | 8.9089% | 29.8448% |
| SIGMORPHON public paired file | eSpeak NG | 100% | 4.3043% | 40.7236% |

Paired g2pk-minus-native exact delta is +0.1506 pp (95% CI +0.0351 to +0.3243) on UGTPHON, with CER delta +0.0531 pp (95% CI −0.0139 to +0.1302; crosses zero). On SIGMORPHON the paired exact delta is −0.4012 pp (95% CI −0.8024 to −0.1003), favoring native, while CER delta +0.1130 pp (95% CI −0.0250 to +0.2732) crosses zero. The SIGMORPHON README/file-schema mismatch means this is a public paired-file diagnostic, not a leaderboard reproduction. g2pk uses the project's segment renderer, so it is not a fully independent IPA stack.

## Execution update — target abstention diagnostics (2026-10-24)

PR [#306](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/306) was merged as `d12b41b1440de27f54a7ff63340e164d7759b024`; the tested code head was `2f12ec34daa7a595d7bd411ab3d268294fbb71fb`.

- **DONE_VERIFIED:** shared renderer per-word and per-segment abstention reasons; native target failure diagnostics; aggregate reason list; fail-closed whole-output contract.
- **DONE_VERIFIED:** all eight PR-triggered workflows passed on the tested code head: Python tests, browser tests/build and system regression/data integrity, generated corpus artifacts, optional g2pK integration, external UGTPHON diagnostic, paired native-vs-g2pK diagnostic, morphology adapter smoke, and multi-engine IPA diagnostic. Evidence run IDs: 40126739786, 40126739821, 40126739758, 40126739753, 40126739791, 40126739773, 40126739772, 40126739752. NIKL live metadata is a separate known skipped step and is not represented as passed by this statement.
- **TODO:** commit and reconcile the exact frozen 24-form fixture. The exact form list was not found in the reviewed tracked fixtures; no inputs have been guessed or reconstructed. Acceptance: fixture provenance + stable input membership + deterministic per-form status/reason report.
- **BLOCKED_SPECIALIST_ADJUDICATION:** 7 unresolved native strict phonology cases need source-grounded Korean rule-environment adjudication and independent pronunciation review where sources do not decide them.
- **PARTIAL_TARGET_COVERAGE / BLOCKED_SPECIALIST_REVIEW:** the historical 17 target-layer cases must be re-run against the verified original 24-form fixture and the local ClippyFirst renderer. UPI 0.8.0 is now diagnostic-only for practical output; its absence is not itself an output blocker. Missing IPA correspondence, mapping conflict, unknown IPA and independent Ukrainian-review gaps remain distinct blockers; do not collapse them into one “phonology error”.
- **Scope:** this PR improves observability only. It does not repair phonological coverage, certify Ukrainian orthography, or justify guessed mappings. The multi-engine IPA benchmark is diagnostic and is not a Korean→Ukrainian target-accuracy score.
- **Release status:** research preview / partial prototype; not release-ready until the target layer is independently evaluated and unresolved source/target evidence gates are closed.


### Core-owned Python IPA target renderer — PR #310 (2026-10-24)

- Branch: `fix/clippyfirst-core-ipa-target-2026-10-24`; current PR: [#310](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/310).
- Implementation routes native and G2P-derived Python output through `src/korean_ukrainian/ipa_target_renderer.py`, consuming IPA only and using local canonical correspondences plus explicit overrides. UPI candidate ranking is diagnostic-only, not output authority.
- Regression scope includes 643 canonical lexical rows, 45 declared alternates, length-marker traces, unknown IPA fail-closed behavior, mapping provenance, and explicit provisional status.
- **Status remains PARTIAL until latest-head CI passes.** The original 24-form list remains unverified and is not included as gold. A passing internal corpus reproduction test is not independent target accuracy.


### Final-head CI triage for native IPA target renderer — 2026-10-24

- Run [40131875165](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40131875165) on `94631cc169d74146d12cb0c70b004288523775ab` failed: browser tests found stale assertions for the newly detailed vowel-length trace and a deep-equality snapshot that rejected added provenance/status fields; Python tests found a `ROOT`/ `root` NameError in the new cross-runtime parity test.
- Browser assertions were updated to the explicit feature/status schema; the invariant test now verifies the legacy output fields plus the detailed status contract; Python subprocess cwd now uses the defined lowercase `root` path. Browser suite passed on intermediate run [40132583499](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132583499), but Python remained red there because the root-variable correction had not yet reached that run.
- Final known code correction: `317f0f106d230b10bbc42219ca1f9c3e5a369aa2`. Exact-head workflows were triggered; do not count any intermediate success as final verification.
- The diagnostic-only Python/G2P report continues to show two known JS-port differences against recorded normative surface expectations: `넓죽하다` and `읽고`. The report explicitly says IPA comparison was not performed and gold was not independently adjudicated. These are linguistic regression-review items, not failures to be hidden by changing the benchmark labels.
- The official NIKL metadata-only inventory remains blocked by HTTP 403, and the original 24-form source manifest remains unverified. Neither is a successful benchmark or a gold set.


### Verification closeout after IPA target regression fixes — 2026-10-24

- System verification [40132735568](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132735568) passed Python regression/data integrity and browser regression/build on `e462d15d9d31d4889ad562095ecb93f39247e8fe`. The official NIKL metadata job was skipped and is not a pass.
- Focused tests [40132671600](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132671600) passed on code head `317f0f106d230b10bbc42219ca1f9c3e5a369aa2`; the later `e462d15` change was documentation-only.
- Generated master table/corpus [40132738836](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132738836), paired native-vs-g2pK [40132738928](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132738928), external UGTPHON [40132738858](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132738858), and browser G2P [40132738885](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132738885) passed on `e462d15`.
- Optional g2pK integration, morphology adapter smoke, and multi-engine diagnostic were still in progress at the last poll. Their outcomes must be refreshed.
- Known differential warnings remain: `넓죽하다` and `읽고` differ between browser native surface and Python/g2pK recorded expectations. This is reported as a source/engine discrepancy with IPA gold not independently adjudicated; do not silently rewrite expected outputs to remove it.
- The reconstructed 24-form fixture remains unverified; no target accuracy score can be inferred from these checks.


### Final exact-head workflow outcomes — 2026-10-24

All relevant workflow families passed on implementation head `a80cacf0f2c36c40a172ea24aad5a67bb9ba5756`: system verification [40132976136](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132976136), focused tests [40132976087](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132976087), generated artifacts [40132976175](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132976175), optional g2pK [40132976258](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132976258), browser G2P [40132976122](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132976122), paired native/g2pK [40132976161](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132976161), UGTPHON [40132976197](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132976197), multi-engine benchmark [40132976215](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132976215), and morphology adapter smoke [40132976263](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40132976263). The last four are diagnostic/adapter validation, not independent Korean IPA or Ukrainian target gold. NIKL live inventory was skipped; original 24-form source remains unverified. PR #307/#310 stay open pending owner-level convergence; their shared Python renderer/pipeline blobs match, but #307 additionally carries the quarantined candidate fixture and provenance audit.

### Target correctness gate added — 2026-10-25

The strict IPA→Ukrainian renderer and direct browser target adapter abstain by default whenever any mapping is `provisional`; the research pipeline/UI explicitly opt in to show a candidate with provisional status and trace. Tests verify strict abstention, candidate traceability, explicit research opt-in, and Python/browser parity. Do not score candidate-only outputs as successful exact matches in a production accuracy benchmark.


### Final exact-head verification — 2026-10-25

Verified on code head `4f65943b514992b89ce31df5db2d4e971dc0b6a9`. System verification, focused tests/wheel install, browser G2P, optional g2pK, generated master table/research corpus, paired native-vs-g2pK, UGTPHON, morphology adapter smoke, and multi-engine IPA comparison all passed (runs 40135565733, 40135565670, 40135565682, 40135565680, 40135565706, 40135565751, 40135565684, 40135565675, 40135565671). NIKL live inventory was skipped, not passed.

Strict IPA→Ukrainian adapters abstain on `provisional` mappings by default and return a separate candidate with trace. Research UI/pipeline explicitly opts in to display candidate output with provisional status. Candidate-only matches must not count as verified accuracy. The original 24-form source, independent Korean IPA gold, and independent Ukrainian target gold remain blockers; release status remains `PARTIAL / NOT RELEASE-READY`.


### Benchmark outcome and interpretation — exact code head `4f65943` (verified 2026-10-25)

The multi-engine workflow passed and produced these **Korean IPA** diagnostic results; they are not Ukrainian-target accuracy scores:

| Dataset | ClippyFirst native | g2pK 0.9.4 | Interpretation |
|---|---|---|---|
| UGTPHON Korean test, 275 rows / 2,703 token occurrences | 2,655 scored; 98.22% coverage; 1,412 exact; exact rate 53.18% (bootstrap 95% CI 48.49–58.20%); CER 9.19%; 48 abstentions; 0 runtime errors | 2,703 scored; 100% coverage; 1,435 exact; exact rate 53.09%; CER 9.23%; 0 runtime errors | Near parity on paired examples; native is more conservative. |
| SIGMORPHON 2021 Korean lexical test, 1,000 rows / 999 token occurrences | 997 scored; 99.80% coverage; 357 exact; exact rate 35.81%; CER 14.70%; 2 abstentions; 0 runtime errors | 999 scored; 100% coverage; 353 exact; exact rate 35.34%; CER 14.82%; 0 runtime errors | Small paired advantage to native on this pinned lexical split. |

These exact-match rates are **not 90–95%**. The reference sets use IPA conventions that are not identical to the project's broad IPA (including phonetic diacritics and segment/annotation differences); normalization removes only selected convention differences. The corpora also have scope/annotation limitations. The 9.19% and 14.70% character error rates show substantially closer sequences than exact-match rates alone suggest, but neither metric proves normative correctness. Some differences may be real phonological errors; do not attribute all to notation. The next benchmark improvement must come from categorized mismatch review against independently adjudicated IPA, not from relaxing normalization until the score rises.

Most native abstentions on UGTPHON are deliberate unresolved morphophonological contexts: 25 R002 liaison/neutralization cases, 20 R003 ㅎ deletion cases, 2 R007 palatalization cases, and 1 each for R004 aspiration and IPA adjudication. These are coverage limitations, not runtime exceptions. This benchmark does not measure IPA→Ukrainian mapping accuracy.


### Verification update — 2026-10-25

Provisional IPA→Ukrainian candidates are now visibly labelled in the browser research workbench, including the primary result label and copy action; the Python renderer and public pipeline remain strict by default and expose provisional spellings only as separate candidates. The system verification and browser integration passed at code head `5ccb880d0c0611efa1f7ef8ffd00a0d303778410`: browser suite 1,220/1,220 passed; Python regression/data-integrity passed; dedicated test workflow passed. See runs 40177877602, 40177877624, 40177877599. NIKL live inventory was skipped. The g2pK differential diagnostic reports 18/20 surface matches and two unresolved disagreements (`넓죽하다`, `읽고`); this is not an IPA accuracy score. Original 24-form provenance and independent IPA/target adjudication remain blocked. Do not interpret these software passes as linguistic gold validation.


### PR #307/#310 convergence status correction — 2026-10-25

The earlier note that the Python renderer/pipeline blobs matched was true only for an earlier snapshot. PR #310 now has the strict provisional target gate and Python pipeline abstention behavior; those blobs diverge from PR #307. PR #307 remains valuable for the quarantined unverified 24-form fixture/provenance audit. Both PRs remain open and mergeable; no blind merge or closure. Reconcile current diffs before any integration.


### Exact-head verification — 2026-10-25

Implementation head `b41da53614f660d7f4b71fc9613730661715262b` passed system verification (40178373051), browser G2P with 1,220/1,220 tests (40178373030), dedicated web/Python 3.11–3.13/wheel tests (40178373064), generated artifacts (40178373059), optional g2pK (40178373090), paired native/g2pK diagnostic (40178373033), UGTPHON diagnostic (40178373035), multi-engine benchmark (40178373027), and morphology adapter smoke (40178373061). NIKL live inventory was skipped. Python G2P surface differential is 18/20 with unresolved disagreements `넓죽하다` and `읽고`; no independently adjudicated IPA gold was used. Original holdout provenance and independent target review remain blocked.


### Exact-head correctness hardening — 2026-10-25

**Code under verification:** `b55df50cbc806497055c81cd29d309dc849ff9b2` on `fix/clippyfirst-core-ipa-target-2026-10-24`.

This pass closes a user-facing correctness gap: a `provisional` IPA→Ukrainian correspondence is no longer exposed as accepted `ukrainian` output. The Python renderer returns `ukrainian_orthography: null` plus a separate `candidate_orthography`; the browser native engine and practical g2pK adapter now withhold the complete accepted result if a provisional target occurs, retain a full `candidate_ukrainian`, label the candidate in the UI, and copy the candidate rather than an empty result. This applies to multiword input as well as single tokens. Korean phonology status remains separate from target-layer status; a target-layer uncertainty does not falsely relabel resolved IPA as unresolved Korean phonology.

Regression updates explicitly distinguish accepted orthography from candidate text and verify the IPA adapter reproduces candidate mappings in research opt-in mode. Verification on code head `b55df50cbc806497055c81cd29d309dc849ff9b2`:
- System verification: pass — [40183597497](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183597497); Python regression/data integrity and browser regression/build passed.
- Browser G2P: pass — [40183601946](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601946).
- Dedicated tests: pass — [40183601969](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601969): 1,220/1,220 web tests; Python 3.11, 3.12, 3.13 and wheel installation passed.
- Master table/research artifacts [40183601984](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601984), optional g2pK [40183601959](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601959), paired native/g2pK diagnostic [40183601967](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601967), UGTPHON diagnostic [40183601986](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601986), multi-engine diagnostic benchmark [40183601966](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601966), and morphology adapters [40183601968](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601968): all passed.
- Official live NIKL inventory remains **skipped**, not passed. This is an external-access/source-verification blocker.
- No independent Korean IPA gold or independent Ukrainian target gold was used. These software tests establish deterministic implementation behavior and parity, not linguistic accuracy.
- The original ordered source manifest for the 24-form holdout is still unverified; the reconstructed fixture remains quarantined and must not be described as restored from the original source.

Readiness: **software-verified research prototype; not release-ready** until source provenance and independent linguistic/target adjudication gates are closed.


### Final source-head acceptance update — 2026-10-25

The phrase-level fail-closed regression was added and verified on source/test commit `4686fd7119fe85043c4e6b32199188bd23487a1c`. The dedicated suite passed **1,221/1,221 browser tests**, Python 3.11/3.12/3.13, and clean wheel installation ([tests 40183919607](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919607)). System verification passed ([40183915965](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183915965)); browser G2P ([40183919654](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919654)), optional g2pK ([40183919624](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919624)), generated master table/research artifacts ([40183919655](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919655)), paired native/g2pK ([40183919614](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919614)), external UGTPHON ([40183919696](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919696)), multi-engine IPA diagnostic benchmark ([40183919643](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919643)), and morphology adapter smoke ([40183919637](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919637)) also passed. Official live NIKL inventory was skipped, so source-level acceptance remains open.

A subsequent documentation-only commit records this status; it does not change the implementation tested above. The repository remains a software-verified **partial research prototype**, not release-ready. Original 24-form manifest provenance, independent Korean IPA adjudication, independent Ukrainian target gold, and authorized live NIKL access remain acceptance blockers.


## Final pinned benchmark results — 2026-10-25

Exact-head run: [40189298339](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40189298339), success. Source snapshots are pinned in workflow configuration; UGTPHON Korean split is 275 rows (Apache-2.0), and SIGMORPHON 2021 Korean lexical test split is 1,000 unique word/IPA pairs (CC BY-SA 3.0). These evaluate Korean pronunciation/IPA engines, not Ukrainian target adaptation.

| Dataset | Engine | Eligible occurrences | Coverage | Exact match | CER | Abstentions | Engine errors |
|---|---|---:|---:|---:|---:|---:|---:|
| UGTPHON Korean test | ClippyFirst native | 2,703 | 98.22% | 53.18% | 9.19% | 48 | 0 |
| UGTPHON Korean test | g2pk 0.9.4 | 2,703 | 100% | 53.09% | 9.23% | 0 | 0 |
| SIGMORPHON 2021 Korean test | ClippyFirst native | 999 | 99.80% | 35.81% | 14.70% | 2 | 0 |
| SIGMORPHON 2021 Korean test | g2pk 0.9.4 | 999 | 100% | 35.34% | 14.82% | 0 | 0 |

Interpretation: native ClippyFirst slightly exceeds g2pk on exact match in these pinned splits while abstaining on unresolved cases. The exact-match rate and CER still show substantial pronunciation errors; zero engine errors means no runtime exceptions, not zero linguistic errors. These metrics must not be reused as Ukrainian transcription accuracy.


### Current renderer branch: 24-form candidate audit and exact-head verification — 2026-10-25

The candidate fixture, provenance audit, regression guard and report runner from PR #307 are now present on `fix/clippyfirst-core-ipa-target-2026-10-24` (code/evidence head `aca93752c5d059300baf33bd576a5a0fea8fa4fa`). The fixture is intentionally still `reconstructed_unverified`; its IPA and Ukrainian gold statuses remain `not_available`.

The g2pK integration report was generated successfully on Python 3.11 and 3.12: **18/24 accepted native outputs + 1 candidate** and **23/24 accepted g2pK outputs + 1 candidate**. Five native forms abstained; these are coverage counts, not an accuracy result. No target accuracy is computable without independently adjudicated Ukrainian labels.

Exact-head evidence:
- [Tests and browser build — 40191515088](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40191515088): success; **1,231 browser tests passed**.
- [System verification — 40191515073](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40191515073): success; official NIKL live inventory skipped.
- [g2pK + 24-form diagnostic report — 40191515065](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40191515065): success, Python 3.11/3.12; **20 targeted tests passed per runtime**, report artifacts uploaded.
- [Browser G2P — 40191515045](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40191515045), [UGTPHON — 40191515110](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40191515110), [native/g2pK — 40191515125](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40191515125), [multi-engine benchmark — 40191515023](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40191515023), [morphology smoke — 40191515056](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40191515056), and [master/research artifacts — 40191515019](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40191515019): all success.

The external Korean IPA benchmark remains diagnostic rather than a Ukrainian target evaluation. Independent IPA and target gold, verified holdout provenance, and live NIKL evidence remain blockers; disposition: **not release-ready**.

### Additional licensed G2P candidate — Montreal Forced Aligner Korean (Jamo) v3.0.0

The official MFA model documentation lists a Korean (Jamo) Phonetisaurus G2P model, model version v3.0.0, compatible with MFA v3.0.0, with the MFA phone set and a **CC BY 4.0** license; it reports 49,655 training words and a 5,518-word evaluation set. Sources: [official model card](https://mfa-models.readthedocs.io/en/latest/g2p/Korean/Korean%20(Jamo)%20MFA%20G2P%20model%20v3_0_0.html) and [official Korean model index](https://mfa-models.readthedocs.io/en/latest/g2p/Korean/index.html).

**Status: CANDIDATE / NOT YET SCORED.** This is a promising alternative to the unresolved Charsiu checkpoint rights, but it is not yet a verified IPA teacher. The declared MFA phone set is not automatically IPA, so it needs a pinned, explicit phone-set-to-IPA adapter that preserves distinctions and documents unmapped phones. Also, the published model page reports WER 100.00% and PER 100.00% on 5,518 words; this result is suspicious and must be independently explained or reproduced before treating the model as useful. No MFA model was downloaded or run in this continuation, and no performance claim is made. Next acceptance gate: pin the release artifact and checksum, inspect the complete phone inventory and upstream dictionary/data terms, explain the reported metrics, validate a reversible/explicit phone mapping, then benchmark only on eligible train/dev material while leaving all project test/holdout sets sealed.



## Train/dev corpus preparation and scratch teacher continuation — 2026-10-26

- **Pinned source preparation:** SIGMORPHON 2021 medium Korean produces 8,000 train / 1,000 dev rows with zero source-form overlap across its three pinned splits; test rows are never exported.
- **UGTPHON token-level subset:** 13,271 train and 1,897 dev eligible token occurrences; 8,753 / 1,629 unique forms. Eligibility is conservative: canonical exact-surface tokens only, no multiword expansions, missing phonemes, comma variants, or placeholders. Test examples are never exported. Token forms recur across sentence splits (538 train/dev, 510 train/test, 228 dev/test), so these are not novel-word-only partitions.
- **Cross-corpus audit:** CI [40296047955](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40296047955) passed source verification, both builders, overlap audit, mismatch categorization, and artifact upload. Artifact includes separate train/dev JSONL, manifests, and metadata-only compatibility report.
- **Source-form intersections:** SIGMORPHON train vs UGTPHON train 1,084; train vs dev 257; dev vs train 140; dev vs dev 33. After removing only SIGMORPHON whitespace token separators, 718/1,084 train/train shared forms have matching target strings; among the 366 remaining mismatches, 151 differ only under a length-mark-removal diagnostic and 215 differ in other symbols/features. No target normalization was applied to the data.
- **Representation status:** SIGMORPHON tokenized IPA and UGTPHON token-level IPA remain distinct target types. These comparisons do not establish ClippyFirst broad-IPA equivalence. Do not merge corpora or compare their outputs directly until an explicit, reviewed adapter is implemented.
- **Scratch teacher:** added a CPU-only, from-scratch GRU/attention research model using SIGMORPHON train and dev-only model selection. It does not load pretrained weights, use test data, or enter runtime. The first scratch-training run passed in CI [40296516593](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40296516593), artifact [12638806286](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40296516593/artifacts/12638806286): best epoch 11; dev exact match 60.2%, token error rate 12.72%, compact-character error rate 12.18%. An initial independent check found 107/398 non-exact dev examples differing only by length marks (80 underpredicted, 27 overpredicted). Training is DONE_VERIFIED as a research experiment; automated dev error analysis remains pending exact-head CI.
- **Status:** corpus builders and cross-corpus audit are DONE_VERIFIED on successful workflow evidence; scratch teacher training is PARTIAL pending its own CI run and dev metrics. No production rule change or accuracy gain is claimed.


### Scratch-teacher error analysis — 2026-10-26

CI [40296965071](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40296965071) passed training and automated dev error analysis; artifact [12638313059](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40296965071/artifacts/12638313059). Dev results: exact token sequence 60.2%; token error rate 12.72%; compact-character error rate 12.18%. Error categories: 602 exact, 107 length-mark-only, 291 other; among length-only errors, 80 underpredicted and 27 overpredicted length marks.

The analyzer's source-shape table shows lower exact match for three-/four-Hangul-character words with final codas than for corresponding no-coda groups, but the groups are not balanced and larger-word buckets are small. Treat this as a diagnostic lead only. No test examples were read, no IPA symbols were normalized for scoring, and no production rule was added. Corpus preparation, cross-source audit, scratch training, and automated dev error analysis are now DONE_VERIFIED; common IPA representation mapping and independent rule adjudication remain TODO.


## 2026-10-26 — source convention review and adjudication queue

- Primary source review: [KOREAN-IPA-CONVENTION-REVIEW-2026-10-26.md](KOREAN-IPA-CONVENTION-REVIEW-2026-10-26.md). SIGMORPHON 2021 target format and preprocessing are not equivalent by default to UGTPHON's IPA-Dict-derived Korean token annotations.
- Executable queue: `scripts/build_korean_ipa_adjudication_queue.py`, tested by `tests/test_build_korean_ipa_adjudication_queue.py` and run in the existing teacher-corpus workflow. It queues only train/train conflicts and preserves raw candidates, provenance, and Unicode code-point inventories. It does not claim phoneme segmentation.
- Acceptance status: queue implementation is separate from annotation adjudication. The 366 target conflicts are still unadjudicated; no broad-IPA adapter, neural-versus-Strict comparison, or production-rule promotion is claimed until a reviewed source-specific mapping is available.
## 2026-10-26: controlled teacher profile comparison and verified rule parity additions

The first completed train/dev Charsiu artifact is available at [run 40334001997](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40334001997). Its initial broad/narrow comparison is not a valid controlled profile delta because the broad baseline included lexical IPA overrides while the narrow path bypassed them and did not preserve the production unresolved-pronunciation gate. The apparent narrow-profile improvement in that artifact is superseded and must not be used as evidence of a rule gain.

The runner now produces a separate controlled profile-sensitivity report: broad and narrow are rendered from the same post-rule syllable analysis, lexical IPA overrides are excluded from both, and unresolved pronunciation contexts abstain in both. The full production baseline remains separate. Raw per-occurrence output is preserved; no rule is promoted automatically. Corrected run [40338691112](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40338691112) was queued at this update and has no final result yet.

The source-backed rule parity batch also added/mirrored:
- R011 / NIKL §25: exact 넓다, 넓고, 넓지, 훑다, 훑고, 훑지.
- R012 / NIKL §26: exact 갈등, 발동, 절도, 말살, 일시, 갈증, 물질, 발전, 몰상식, 불세출; sense-dependent 불소 is excluded.
- R013 / NIKL §27: attached -ㄹ게 fortition, with a same-word boundary guard.
- R014 / NIKL §28: full exact-compound table mirrored into browser runtime, plus official Q&A forms 물가[물까], 봄비[봄삐].
- R015 / NIKL §30: exact saisiot forms mirrored from the Python inventory, with unadjudicated compounds still withheld.

All results remain diagnostic because the corpus IPA convention has not been independently mapped to ClippyFirst broad IPA. This benchmark register records workflow state, not a claim of model-to-rule accuracy improvement.
## 2026-10-26 rule inventory parity addendum

A direct Python/browser comparison found additional exact-form gaps beyond R011/R012/R014/R015:
- R002 formal-liaison table now includes the Python exact forms 앉아라 and 없어도.
- R009 / §29 now has the same 29 exact word-internal n-insertion licenses in the browser as in Python. Python phrase-boundary mode also has the same nine R013 phrase licenses as browser JavaScript.
- An automated parity test compares source-backed Python/JS map values and phrase-license sets.

Audited map counts match for R002 formal (33), R002 substantive (5), R003 (18), R004 (1), R007 (2), R009 word (29), R010 (2), R011 (6), R012 (10), R014 (20), R015 (15), R016 (3), R013 phrases (9), and R009 phrases (6).

The corrected Charsiu workflow [40340319150](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40340319150) and full tests [40340319366](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40340319366) were queued. The earlier uncontrolled narrow-score delta remains superseded. No model-to-rule accuracy gain is claimed.

## Evaluation-integrity correction: UGTPHON test case used to prioritize R014 (2026-10-26)

The historical UGTPHON test artifact [40328909490](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40328909490), artifact [12654815334](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40328909490/artifacts/12654815334), contains token `물가로` at row `dc_inside_2261`, occurrence `2001`. The model/native mismatch on this test token was explicitly used to prioritize review of compound fortition; official NIKL Q&A 316282 was then checked and confirms `물가[물까]` and `봄비[봄삐]`.

The resulting R014 rule is source-backed, but the specific `물가로` test case is **not an untouched holdout**. Keep the historical report intact, but do not use that occurrence as independent final-evaluation evidence. The aggregate UGTPHON test metrics are still useful as historical diagnostics; they must not be described as fully independent after this test-informed rule selection. A replacement holdout or a separately reported exclusion is required before making a final accuracy claim.

## Productive morphology-consensus licensing (implementation pending exact-head CI)

The research-only morphology license adapter now supports:
- R002/R003/R007 formal morpheme boundaries when two analyzer results agree on exact source-aligned spans;
- R010/R011/R016 verb/adjective stem + ending contexts when both analyses agree on the boundary and tag families;
- extension of already registered R012/R014/R015 lexical roots across an attached particle/ending when the root and grammatical boundary are both verified.

The rules remain exact-form licensed after expansion, carry low-confidence morphology provenance, and force IPA to diagnostic-only. No default strict/browser output changes. New tests include `읽고`, `넓고`, `많다`, `물가로`, `봄비가`, `냇가에`, `갈등이`, and negative controls `닭고기` and `물가공`. These tests are authored but are **not yet marked verified**; exact-head Actions evidence is pending.

## Final status of this continuation batch

- Latest executable code/test head: `e14b4b026738755dbee1c819da8635aec4f6c0f7`.
- Latest visible test matrix [40343059002](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40343059002), system verification [40343058844](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40343058844), and corrected Charsiu train/dev [40343058866](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40343058866) remain queued on the preceding code/test head; no exact-head pass is claimed.
- The new morphology-consensus tests and fail-closed source-alignment test are authored but not verified. Do not interpret their existence as a pass.
- The UGTPHON test token `물가로` is test-informed and must be excluded from any independent final accuracy claim or replaced by a fresh holdout.

## Superseding executable-head status — 2026-10-26

The latest executable code/test head is `36b8e909d65ebf0e69af22f6183155853f34ae14`. The additional guard requires agreement on particle-versus-ending family before extending R012/R014/R015 lexical roots, with a negative regression case. Exact-head test matrix [40344662542](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40344662542), system verification [40344662684](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40344662684), real morphology smoke [40344662799](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40344662799), and Charsiu train/dev [40344662592](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40344662592) are queued. They are not passes.

## Latest code/test delta — provenance trace

Latest executable code/test head: `d09a739b2269298ffc2ef8941d0cf564a91f642d`. The morphology audit now records each lexical-root extension's registered root, internal source-backed pair, and full-form license as separate fields. The added provenance regression is pending exact-head CI; no pass is claimed.



## Mainline consolidation checkpoint — 2026-10-27

The current mainline first received the exact-form R002/R016 source-backed rules through PR #341 (`1def51dd9f88364891ff0051e9aadb5900f2e42c`). The consolidation snapshot carries the research branch's benchmark tools and pinned comparison portfolio forward. This is an implementation/reproducibility consolidation, not a benchmark score claim: noisy/public reference corpora remain diagnostic, broad/narrow dev profile selection is contaminated for independent evaluation, and no independent Ukrainian target gold is available. Exact-head workflows on the consolidation PR determine software verification status.


## Final mainline consolidation — 2026-10-27

The best verified implementation/research tree is now on `main` via PR #348 merge commit `72d2a785160382ffbfdce4f5654afb9671d957f9`, after source-backed R002/R016 integration in `1def51dd9f88364891ff0051e9aadb5900f2e42c`. Multi-engine UGTPHON and SIGMORPHON diagnostics both passed on the consolidated code head (run 40585528130); current benchmark values are UGTPHON native 53.0022% exact / 9.1697% CER (2,698 scored, five abstentions) and SIGMORPHON native 35.8074% exact / 14.7037% CER (997 scored, two abstentions). g2pK 0.9.4 remains near-native on these diagnostics. These are not normative IPA gold scores and do not score Ukrainian adaptation. The standalone cross-version test/wheel matrix and some post-merge main workflows were still queued at the last poll; do not record them as passed until completed. Charsiu and ByT5 inference remain skipped research opt-ins; NIKL live inventory is skipped/blocked, not passed.


## Corrected per-metric scoring + occurrence-ledger run (2026-10-30; PR #401)

**DONE_VERIFIED — executable baseline benchmark.** Exact benchmark job [41138727409](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41138727409) passed for both pinned corpora and uploaded artifact `13018218724` (`multi-engine-korean-ipa-diagnostic`). The workflow validates schema-v1 ordered occurrence ledgers for all 10 engines: 2,703 UGTPHON occurrences and 999 SIGMORPHON occurrences.

Correctness deltas in this port:
- Nearest-rank p95 preserves the upper tail (regression fixture `[1, 2, 3, 100]` yields 100 at p95).
- Exact/CER, segment PER, and feature-weighted proxy each choose their own best IPA gold alternative; their reference denominators are metric-specific.
- CharsiuG2P scoring follows the same metric-specific gold selection.
- Ledger records retain occurrence identity, engine result/status, IPA and scoring fields for reproducible paired comparisons.

Corrected diagnostic snapshot (exact rate / CER / PER / feature proxy):
| Engine | UGTPHON (2,703) | SIGMORPHON (999) |
|---|---:|---:|
| ClippyFirst native | 53.0022% / 9.1697% / 9.6139% / 4.8765% | 35.7715% / 14.6978% / 16.2343% / 7.5491% |
| g2pk 0.9.4 | 53.0892% / 9.2285% / 9.6472% / 4.8952% | 35.3353% / 14.8222% / 16.3126% / 7.5990% |
| g2p-ko 1.0.0 | 52.4602% / 9.3885% / 9.8446% / 4.9779% | 35.6356% / 14.6970% / 16.2351% / 7.5524% |
| KoG2Padvanced 2022 | 47.3178% / 10.6772% / 11.3378% / 6.1562% | 32.6326% / 15.8237% / 17.5531% / 9.0979% |
| phonemize 2.0.1 | 42.5453% / 14.3531% / 14.2582% / 7.7056% | 28.9289% / 17.4387% / 18.2664% / 8.4616% |

Rates are proportions ×100; table values rounded to four decimals for exact rate and four decimals for error rates. The workflow log/artifact is authoritative for all 10 engines and unrounded values. Native coverage is 99.8150% (5 abstentions) on UGTPHON and 99.8999% (1 abstention) on SIGMORPHON; other rows above had full coverage.

**Evidence limitations:** These remain diagnostic results, not independent adjudicated Korean IPA gold; UGTPHON includes test-informed material. The SIGMORPHON set is a public paired lexical test file, not a validated Ukrainian target set. Tiny rank differences among native/g2pk/g2p-ko must not be presented as decisive without paired uncertainty analysis. The workflow's CharsiuG2P, ByT5, and paired neural jobs were **SKIPPED** under the default-off manual opt-in. KoG2Padvanced's upstream license is undeclared; Charsiu checkpoint license and training overlap remain unresolved. No weights/source were vendored.

**Next:** the final artifact `13019822857` has been inspected and its paired occurrence ledgers validated; corrected PER/PFER and exact-rate disclosures are now in the public and technical methodology. Remaining acceptance gates are independent Korean IPA adjudication, independent Ukrainian target review, and licensing/training-manifest resolution.


### Artifact-level integrity verification — 2026-10-31

Downloaded and inspected GitHub artifact `13018218724` (10 files; ZIP archive). Independently parsed both report JSON files:
- UGTPHON: all 10 engine ledgers have exactly 2,703 ordered occurrence IDs; source identity triples (row_id, token, gold) are identical across engines; each engine's recomputed scored/exact counts match the aggregate report.
- SIGMORPHON: all 10 engine ledgers have exactly 999 ordered occurrence IDs; source identity triples align across engines; recomputed scored/exact counts match aggregates.
- The native-vs-g2pk occurrence audit is complete: UGTPHON counts 1,429 both-exact, 1,264 both-not-exact, 4 g2pk-only exact, 1 native-only exact, and 5 native abstentions (2 where g2pk is exact); SIGMORPHON counts 353 both-exact, 641 both-not-exact, 4 native-only exact, and 1 native abstention where g2pk is not exact. These are comparisons to the corpus annotation, explicitly not normative gold.
- Report supplemental status confirms rule accuracy and Ukrainian target metrics are NOT_MEASURED; output determinism is not asserted; comparable peak RSS is not measured. PER is a broad-IPA segment metric; feature-weighted error is a project-defined proxy, not a standardized universal PFER.
- Artifact integrity assertions executed in the analysis runtime: **PASS** (ledger ordering/count, cross-engine source identity alignment, recomputed scored/exact totals for both datasets).

This validates internal report consistency, not corpus validity or linguistic correctness. Public methodology score publication still requires review of the exact artifact-derived tables and caveats; no new accuracy claim is authorized by this consistency check.


## Mainline integration and public metric refresh — 2026-10-31

PR [#401](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/401) merged to `main` as `eb8e1f100e8aca377aef05a2aa896756c909ec5c`. Benchmark run [41138727409](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41138727409) passed on benchmark code commit `e27725c62ee02b00fda6d6e76f178d0479609bf9`; the four subsequent commits to the merged PR head were documentation-only, verified by GitHub compare. The redundant documentation-head benchmark run [41141286672](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41141286672) was still in progress at merge time and is not counted as passed.

Post-merge mainline checks:
- Browser tests/build + Python regression/data integrity: **PASS**, run [41142749793](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41142749793).
- Python 3.11/3.12/3.13, web tests/build, clean wheel install, teacher-corpus audit: **PASS**, run [41142749808](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41142749808).
- Master/research artifact generation: **PASS**, run [41142749796](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41142749796).
- Pages deployment run [41142749819](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41142749819): **PASS**; Python regression/corpus checks, browser tests, static build, Pages deploy, HTTP smoke, and live Playwright practical-mode smoke all passed. NIKL metadata-only inventory was **SKIPPED**.

The public methodology and technical methodology now use the corrected values from artifact `13019822857` (matching the earlier artifact `13018218724`). Reported rates use each engine's own scored denominator; coverage and abstentions remain separate. These are diagnostic Korean IPA metrics, not independent adjudicated gold and not Ukrainian-target accuracy. The feature-weighted metric remains a project-defined proxy.


## PR #402 mainline integration and current CI — 2026-10-31

PR [#402](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/402) merged to `main` as `17ed09fd96ea5883172c4a5f908177535ef4ed29`. The public and technical methodology now use the corrected artifact-inspected PR #401 metrics, with per-engine scored denominators, coverage, and abstentions separated.

Post-merge exact-main verification:
- [41143243310](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41143243310): **PASS**, 1,340/1,340 browser tests, Python regression/data integrity, Vite build.
- [41143243218](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41143243218): **PASS**, Python 3.11/3.12/3.13, web tests/build, clean wheel install, teacher-corpus audit.
- [41143243251](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41143243251): **PASS**, master table and strict corpus artifact generation.
- [41143243225](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41143243225): **PASS**, Pages deployment, HTTP smoke, and live Playwright practical-mode smoke on an adversarial Korean passage.
- NIKL metadata-only inventory: **SKIPPED**.

The current follow-up branch `docs/refresh-methodology-ci-evidence-2026-10-31` updates the public methodology's CI section to this exact mainline evidence and adjusts the methodology contract test. Its latest exact-head run remains pending.


## Final exact-head benchmark artifact validation and rate correction — 2026-10-31

The rerun [41141286672](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41141286672) completed **PASS** on code-equivalent head `104a49c04e2ecc6f613fc60cc44101fc1f85474e`; artifact `13019822857` was downloaded and independently inspected. All 10 ordered occurrence ledgers for each dataset (2,703 UGTPHON; 999 SIGMORPHON) passed occurrence-ID ordering, cross-engine source identity alignment, and aggregate scored/exact recomputation. All aggregate metric values match artifact `13018218724`.

A precision correction was made consistently: SIGMORPHON native exact match is 357/998 = 0.357715, or **35.7715%** to four decimal places. The previously displayed 35.7715% was a rounding typo, not a changed count or benchmark result.

CharsiuG2P inference, ByT5 inference, and neural pairing remain **SKIPPED** under default-off opt-in; their absence is not a pass. Independent linguistic gold and unresolved licensing/training-overlap issues remain open.


## PR #403 integration and final benchmark rerun — 2026-10-31

PR [#403](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/403) merged as `f2e870eb45edc821af712c243774baa549e2ded1`. Exact-head verification [41143561334](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41143561334) passed. Post-merge main checks passed: system [41143654455](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41143654455), Python/web/wheel/teacher audit [41143653449](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41143653449), artifacts [41143653435](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41143653435), and Pages deploy/live smoke [41143653453](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41143653453). NIKL metadata-only inventory remains **SKIPPED**.

The documentation-head benchmark rerun [41141286672](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41141286672) completed **PASS** and uploaded artifact `13019822857`. Independent artifact checks passed for all 10 ordered ledgers on both datasets, occurrence IDs, source identity alignment, and recomputed scored/exact totals. Aggregate metric values are unchanged from artifact `13018218724`. The SIGMORPHON native exact rate is correctly rounded to **35.7715%** (357/998 = 0.357715); all active docs and contract assertions now use that value.


## Methodology claim register and adjudication record — 2026-10-31

Two complementary evidence documents were selectively ported from PR #398 after updating their statuses and figures to current main:
- `docs/METHODOLOGY-CLAIMS-AND-EVIDENCE-REGISTER-2026-10-30.md` maps public claims to code, tests, sources and artifacts.
- `docs/METHODOLOGY-DEBATE-REVIEW-2026-10-30.md` records structured academic/evidence/engineering review lenses and adjudication rules.

The review record explicitly distinguishes structured analytical perspectives from independent human expert review. The claim register uses the corrected SIGMORPHON native exact rate of 35.7715%, reports paired exact-classification McNemar p=0.125, marks historical Charsiu results as historical, and preserves unresolved licensing, training-overlap, Korean IPA gold and Ukrainian target gold gates. The new docs are linked from README and covered by methodology contract tests.


## PR #415 — raw-surface train-only retrieval benchmark (2026-11-01)

The exact pinned UGTPHON train/test inputs are now both fetched and verified in external benchmark workflow [41325015010](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41325015010): Korean train 1,976 rows, test 275 rows, Git blob SHA-1 values match `prepare_ugtphon_korean_corpus.py`, and the upstream Apache-2.0 declaration is checked. No external corpus file is committed.

Artifact `13090704109` evaluates `token.text` without reading test `canonical` labels. On 3,140 attempted token occurrences, raw G2P scores 2,624/3,140 (83.5669% coverage), 1,348 exact (51.3720%), CER 10.0783%. Train-only normalization scores 2,639/3,140 (84.0446%), 1,363 exact (51.6484%), CER 9.9753%. Use the paired subset for comparison: 2,624 common tokens, exact 51.3720% → 51.6006% (+0.2287 pp), CER 10.0783% → 9.9730% (−0.1054 pp), 6 exact improvements, 0 exact regressions, 15 rescued, 0 lost.

Retrieval yielded 22 hits among 722 noncanonical tokens (3.0471%): 15 exact-surface, 7 B1 lengthening-signature, 0 exact-context; 0 canonical hits and 0 measured canonical false rewrites. A1 and B1 show the clearest benefit; B2 remains largely ambiguous/unsupported. This is a modest high-precision research diagnostic, not a runtime feature or a broad UGT accuracy claim.

Kiwi/MeCab consensus artifact `13090938199` changed 4 unique forms; exact match was unchanged and CER worsened by 0.000087. Do not promote analyzer-derived candidate licenses.

The 2026 EMNLP paper's Korean ablation reports PERnc 47.5 Word→Word, 28.1 Sent→Word, 27.7 Sent→Word+retrieval, 33.1 Sent→Word+staged decoding and 32.0 with both. Sentence context is the dominant lever; retrieval adds little after context and staged decoding hurts Korean. See [ACL paper](https://aclanthology.org/2026.findings-emnlp.1020/) and [PDF](https://aclanthology.org/2026.findings-emnlp.1020.pdf).


## 2026-11-08 — long-term five-corpus acquisition portfolio

This dated portfolio records five long-term source selections for broad domain coverage; it is **not** the same entity as the executable five-dataset matrix added on 2026-11-09 below. UGTPHON, SIGMORPHON 2021 and Seoul Corpus have executed tracks. KsponSpeech and NIKL Daily Conversation 2022 remain access/terms-gated acquisition candidates and are not part of the current executable matrix. Preserve this historical decision record; use the 2026-11-09 matrix as the current benchmark target.

| # | Dataset / source | Gold/reference type and value | License/access status | Benchmark decision and present status |
|---:|---|---|---|---|
| 1 | **UGTPHON Korean test** — `naver-ai/UGTPHON@ef0d5a09c2ea1874c7206020f875cbd9cfea2f54`, `ko/test.json` | 275 sentence rows; 2,703 eligible Korean token occurrences; aligned canonical form and IPA annotations. Designed for non-canonical/user-generated text. | Apache-2.0 is verified by the pinned workflow. | **RUNNABLE / EXISTING MULTI-ENGINE DIAGNOSTIC.** Keep separate from lexical and normative suites. Re-run on current `main` and archive its exact-head artifact. |
| 2 | **SIGMORPHON 2021 Korean public paired lexical file** — `sigmorphon/2021-task1@821bcdece5a47820872215969f275004b0abe80c`, `data/medium/kor_test.tsv` | 1,000 public word/IPA rows; 999 eligible under current Hangul token contract. Lexical rather than noisy sentence domain. | CC BY-SA 3.0 declared upstream; pinned workflow checks the source README. | **RUNNABLE / EXISTING MULTI-ENGINE DIAGNOSTIC.** Label as a public paired-file diagnostic, not a reproduction of hidden-label shared-task evaluation; README schema description differs from the pinned file. Re-run on current `main`. |
| 3 | **Seoul Corpus (OpenSLR SLR113)** — [OpenSLR resource 113](https://openslr.org/113/) | Spontaneous Seoul Korean; Praat TextGrid phone-level labels. OpenSLR describes the data as phonetically labelled and distributes a 57 MB `label.tgz` separately from 2.5 GB audio. The published phone set is described as more phonemic than narrow phonetic, with hand-corrected alignments; the paper reports 40 speakers, approximately 220,000 phrasal words and 1,135,263 phone tokens. | CC BY-NC 2.0. The label archive is publicly downloadable; non-commercial restriction must be preserved. | **EXECUTED — two three-mode diagnostic tracks.** The 240-file label archive was parsed; 231,626 Hangul surface pairs and 231,625 phonemic IPA pairs were scored. The 36-symbol Table 3 adapter is versioned. No audio or raw labels are committed. See run 42496539257, artifact 13623457737. CC BY-NC 2.0 and phonemic-vs-narrow-IPA limitations remain. |
| 4 | **KsponSpeech** — [AIHub dataset 123](https://www.aihub.or.kr/aihubdata/data/view.do?currMenu=115&topMenu=100&aihubDataSe=realm&dataSetSn=123), Bang et al. 2020 | 969 hours / 622,545 utterances according to the paper; dual orthographic and pronunciation transcription, including disfluency notation and ambiguous-pronunciation markers. Suitable for a spontaneous-speech surface-pronunciation track, not automatically IPA gold. | AIHub account/manual download. The Hugging Face mirror's dataset card has an empty license field and exposes only text in its documented sample; its presence is not permission to reuse the original corpus. Obtain and archive AIHub terms before ingesting. | **SELECTED / ACCESS + LICENSE GATE.** Once lawfully obtained, compare Hangul pronunciation surface forms first (surface CER/WER and coverage); only derive IPA scores through a separately validated adapter. Exclude `*`, `u/`, non-speech, and other uncertain labels from exact gold, but count them. |
| 5 | **NIKL Daily Conversation Speech Corpus 2022 (v1.0)** — [NIKL corpus request portal](https://kli.korean.go.kr/corpus/request/corpusRegist.do) | Official construction report describes 630+ hours, 2,000+ speakers, and dual spelling/pronunciation transcription with manual full inspection. A [2026 peer-reviewed study](https://www.eksss.org/archive/view_article?pid=pss-18-1-55) uses a 54,536-intonation-phrase subset focused on coda clusters. This provides an independent spontaneous-speech Hangul pronunciation tier, not IPA. | NIKL portal application required; corpus-specific reuse terms and redistribution permission not yet verified. The construction report says participant copyright-use agreements were obtained; that is not itself a blanket public reuse licence. | **SELECTED / ACCESS + TERMS GATE.** Apply through the official NIKL portal, verify the exact v1.0 package and its terms, then score the pronunciation tier as Hangul surface CER/WER with dialect/speaker strata. Audio is not mandatory if the released transcription tier suffices. |

### Long-term five-corpus execution policy

- Run the full available engine set on each dataset only where the input/output representation is supported. Keep unsupported engines as `NOT_RUN` with reason; never convert missing output to a score of zero.
- Keep two result tracks separate: **IPA-native** (UGTPHON, SIGMORPHON, and Seoul after audited phone-to-IPA mapping) and **Hangul pronunciation surface** (KsponSpeech). LDC pronunciation symbols form a third lexical track unless verified to be IPA-compatible.
- For each dataset and engine publish attempted/eligible/scored counts, coverage, abstentions, partial/heuristic/fallback outputs, runtime errors, Exact, CER/PER where meaningful, and a row-level prediction ledger. Use identical occurrence IDs and a fixed reference/denominator for paired comparisons.
- Keep Kozak Kim Strict, Soft and Super-soft as separate configurations on every compatible dataset. Strict scores must not be reused for Soft or Super-soft. Super-soft fallback coverage must not enter source-resolved IPA accuracy.
- Do not pool scores across the five datasets into one leaderboard: spontaneous speech, noisy UGT, lexical dictionaries, and normative standard examples are different tasks. A macro-average is allowed only as a clearly secondary statistic after per-dataset results and coverage are shown.
- Preserve source data outside the repository unless the applicable licence explicitly permits redistribution. Store source pins, checksums, parsing manifests and derived prediction ledgers, not raw restricted corpora.

### Additional candidates not included in the long-term acquisition portfolio

- Mun, Kim & Ko (2022) paper-associated 130-row hand-transcribed G2P gold corpus: valuable rule-phenomenon challenge set, but the upstream repository does not expose a reuse licence; remains blocked pending written permission or a separately licensed release.
- LDC2003L02 Korean Telephone Conversations Lexicon: 25,251 lexical entries with Hangul, Yale, pronunciation, frequency and morphology fields; useful alternate sixth candidate, but access is governed by the LDC User Agreement for Non-Members and requires a paid licence.
- CJKI Korean Phonetic Database (120,000+ IPA entries) and Nexdata Korean Pronunciation Dictionary (444,202 entries): commercial products; not included without an appropriate licence.
- Seoul Corpus label-only archive is acquired and parsed; two three-mode diagnostic tracks (Hangul surface and phonemic IPA) are complete. Its phonemic adapter remains research-only pending independent Korean phonetics review. KsponSpeech and NIKL 2022 remain access/terms-gated.


## 2026-11-09 — executable five-dataset Korean G2P matrix

The current executable target matrix follows the user's five-dataset scope: **UGTPHON, SIGMORPHON 2021 Korean, Seoul Corpus SLR113, K-SPAN 2.1, and IPA-Dict Korean**. This is distinct from the earlier long-term acquisition portfolio above, whose KsponSpeech and NIKL Daily Conversation entries remain access/terms-gated future candidates.

| Dataset | Reference tracks | Source / rights | Execution boundary and current state |
|---|---|---|---|
| **UGTPHON Korean test** | 2,703 eligible token occurrences; IPA reference | Pinned `naver-ai/UGTPHON@ef0d5a09c2ea1874c7206020f875cbd9cfea2f54`; Apache-2.0 | Existing 10-engine Strict/Broad and Browser Strict/Soft/Super-soft evidence. The current consolidated workflow re-runs the pinned split and parity checks. |
| **SIGMORPHON 2021 Korean** | 999 eligible Hangul word/IPA pairs from 1,000 raw rows | Pinned `sigmorphon/2021-task1@821bcdece5a47820872215969f275004b0abe80c`; CC BY-SA 3.0 | Existing 10-engine Strict/Broad evidence. Browser three-mode validation is in the consolidated run; the prior gate failed because the Hangul eligibility regex was double-escaped. Both workflow occurrences were corrected on PR #463; see run [42576636761](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42576636761). |
| **Seoul Corpus / OpenSLR SLR113** | Hangul surface and phonemic-IPA word tracks; 231,626 / 231,625 full aligned pairs; 1,000-occurrence 10-engine diagnostic sample | Label archive SHA-256 `63c3f8ffa6976307a732689d6c5be7b2db4ec20f14bf276faf98c886add0d24b`; CC BY-NC 2.0 | Existing Browser three-mode full-corpus tracks; new 10-engine sample and aggregate-only output are part of the consolidated run. Phonemic labels are not narrow-phonetic gold; no audio or raw labels are uploaded. |
| **K-SPAN 2.1** | Modern and Conservative tracks, 1,000 sampled word types each; both tracks belong to one dataset | Dataverse DOI `10.18710/TWM79F`; CC0 1.0; source CSV and official documentation are hash-pinned in the run manifest. NIKL MKUFS2 word-index data are used only for WordNum joining under KOGL Type 1 attribution; this does not add NIKL speech as a scored dataset. | The workflow verifies all 63,836 source rows against the published Worldbet field, uses an explicit key→Worldbet→IPA map, rejects unknown keys, excludes overlap, and checks all ten engines plus three Browser modes. Results pending run [42576636761](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42576636761). |
| **IPA-Dict Korean** | 1,000-word residual lexical sample after exact orthographic overlap exclusion | Pinned `open-dict-data/ipa-dict@972cd67dd5f96bc5660e28070cde26e3928abcd7`; Korean source CC BY-SA 4.0; Wiktionary lineage | Supplementary lexical IPA, not an independent holdout from SIGMORPHON. Exact overlaps with UGTPHON, SIGMORPHON and K-SPAN are excluded. Aggregate-only reporting; results pending run [42576636761](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42576636761). |

**Counting and scoring rules**

- There are five distinct datasets and seven reference tracks: UGTPHON (1), SIGMORPHON (1), Seoul (2), K-SPAN Modern/Conservative (2), IPA-Dict (1). K-SPAN Modern and Conservative are not two datasets.
- The ten external engines are compared only in the supported common Strict-IPA and Broad diagnostic profiles. Strict/Soft/Super-soft are Kozak Kim policies and must not be attributed to external engines.
- ClippyFirst Browser must be tested in Strict, Soft and Super-soft on every compatible reference track. Candidate availability is reported separately from source-resolved IPA coverage and accuracy.
- Candidate availability must be monotonic Strict ≤ Soft ≤ Super-soft; Super-soft must return an actual typed candidate for 100% of eligible inputs. This is not a 100% accuracy requirement.
- IPA-Dict's residual sample is not independent gold because the underlying source shares Wiktionary lineage with SIGMORPHON. Excluding exact overlaps reduces contamination but does not create independent provenance.
- KsponSpeech and NIKL Daily Conversation Speech Corpus 2022 remain future access/terms-gated candidates, not members of this executable five-dataset matrix. LDC remains a licensed alternative.
- Raw Seoul labels, audio, restricted corpus text and token-level source/IPA rows stay out of committed and uploaded artifacts. The consolidated workflow emits aggregate-only reports and source hashes.

**Execution status at this register update:** PR [#463](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/463) is open; the corrected multi-engine workflow [42576636761](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42576636761) is still running. Do not mark K-SPAN or IPA-Dict executed, or claim the full five-dataset matrix passed, until the exact run completes steps 19–21, validates all summaries and uploads the aggregate artifact. The 2026-11-08 failure run [42526972593](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42526972593) is historical and must remain recorded as a failed gate, not overwritten.

## 2026-11-08 mode-completeness addendum

The five previously executed tracks remain historical completed evidence. A sixth mode-specific SIGMORPHON track is now automated but awaits exact-main verification. The complete Kozak Kim mode matrix is UGTPHON IPA (3 modes), SIGMORPHON IPA (3 modes), Seoul Hangul surface (3 modes), and Seoul phonemic IPA (3 modes). The 10-engine comparisons on UGTPHON/SIGMORPHON remain Strict-compatible external baselines; they do not have Kozak Kim Soft/Super-soft policies. The morphology-consensus Strict/Soft harness is separately labelled and is not a substitute for the Browser three-mode results.

Acceptance metrics are explicitly split:
- candidate_output_availability_rate: non-empty typed candidate outputs / all eligible occurrences; includes actual heuristic and typed fallback candidates, excludes unresolved passthrough and errors.
- source_resolved_coverage_rate: source-resolved IPA outputs / all eligible occurrences; only these feed source-resolved Exact/CER.
- Exact scored-only, coverage-adjusted Exact, CER scored-only, and status-stratum counts must be reported together.

Required invariant: candidate availability must be monotonic Strict ≤ Soft ≤ Super-soft, with Super-soft exactly 100% on every compatible benchmark. This is an output-availability requirement, not a correctness requirement. No excluded row may be removed from the denominator to satisfy it. The reconstructed 236-case cohort remains non-gold and is not eligible for accuracy scoring.

Implementation paths and pending verification are recorded in [methodology](methodology.md#mode-coverage-and-output-availability-contract-2026-11-08). Do not count the new SIGMORPHON three-mode track as executed until its exact-main artifact passes the new gates.


## 2026-11-08 — external benchmark discoveries: expanded register

This section records external resources discovered outside the long-term five-corpus acquisition portfolio above. They must remain visible in the project register even when they are not yet admissible as scored gold. **The long-term five-corpus acquisition portfolio and eight complementary internal suites are not an exhaustive list of external benchmark resources.** External published metrics are reference claims, not ClippyFirst run results.

| External resource | What was verified | Suitability | State / next acceptance gate |
|---|---|---|---|
| [Montreal Forced Aligner — Korean G2P v2.0.0](https://mfa-models.readthedocs.io/en/latest/g2p/Korean/Korean%20MFA%20G2P%20model%20v2_0_0.html) | Published model card: Pynini G2P, 48,665 training words, 5,407 held-out dictionary words, 56 phones, CC BY 4.0; reported WER 10.25%, PER 2.26%. | **High-priority executable external baseline.** Direct Hangul grapheme inventory (2,059 graphemes); output is MFA phone set, so a versioned phone→IPA adapter and exact model/dictionary pin are required. Its own random dictionary holdout is not an independent corpus comparison against our test sets. | **TODO — adapter and reproducible CI run.** Download the pinned model and dictionary, inspect package checksums and dictionary terms, normalize Hangul to NFC, map MFA phones to IPA without guessing, then run against the same eligible UGTPHON/SIGMORPHON and/or a disjoint dictionary holdout. Publish coverage, Exact, CER/PER and unsupported symbols separately. |
| [MFA Korean (Jamo) G2P v2.0.0](https://mfa-models.readthedocs.io/en/latest/g2p/Korean/Korean%20%28Jamo%29%20MFA%20G2P%20model%20v2_0_0.html) | Published model card: Pynini, 48,682 training words, 5,409 held-out words, 56 phones, CC BY 4.0; reported WER 3.90%, PER 0.64%. | **Secondary MFA-family baseline**, not independent from the Hangul MFA model. Requires explicit Hangul→Jamo normalization and phone→IPA mapping; compare only after checking that its dictionary/test split is not duplicated with the Hangul model. | **TODO — same adapter and leakage audit.** Keep this as a separate model variant, not a separate independent dataset or independent vendor family. |
| [kr-MATAGI/IPA_G2P-Testing](https://github.com/kr-MATAGI/IPA_G2P-Testing) | Repository README describes Korean G2P evaluation and lists SIGMORPHON/WikiPron, IPA-Dict and additional resources; its summary table reports g2pk WER 4.7 and PER 0.74 on SIGMORPHON 2021, with other model rows. | **Secondary benchmark catalogue / reproducibility lead**, not a clean gold dataset or independent engine. The README does not establish the exact test file, split, normalization, scoring code, or an explicit repository data/code licence in the inspected material. Its reported scores are not comparable to this repository's Exact/CER until protocol parity is proven. | **PARTIAL — indexed, not imported or scored.** Inspect prepare_proj/data, scoring scripts, model pins, dependency licenses and dataset lineage; reconcile its g2pk result against our pinned SIGMORPHON file before citing it as comparable. No files or outputs copied. |
| [SIGMORPHON 2024 G2P Shared Task](https://github.com/sigmorphon/2024G2PST) | Upstream describes WikiPron-derived multilingual data, GPT-augmented IPA validated by organizers, NFC graphemes, 80/10/10 splits and CC BY-SA 3.0 data terms. The documented task groups orthographies as Latin, Cyrillic and abjad; the Korean Hangul set is not part of those task groupings. | **Not a Korean benchmark under the documented 2024 task definition.** Potentially useful as a general multilingual G2P methodology reference, but not to be mixed into Korean scores or treated as a second Korean SIGMORPHON test set. | **DEFERRED for this Korean repository.** Revisit only if an upstream Hangul-specific language file is independently verified; do not infer Korean coverage from the shared-task title. |
| [Mun, Kim & Ko (2022) hand-transcribed gold corpus](https://doi.org/10.29403/LI.26.2.2) and associated 130-row G2P golden standard | Existing repository review identified 130 manually transcribed rows across 14 phenomenon labels in the paper-associated code repository. | **Highest-value rule-phenomenon gold candidate** because it was designed to compare Korean G2P systems by phonological rule; distinct from dictionary-only and UGT tests. | **BLOCKED — explicit data reuse permission/licence absent.** Existing candidate remains registered; obtain written permission or a separately licensed release before copying, deriving a public benchmark artifact, or publishing row-level results. Do not recreate labels from the paper abstract. |

### External-resource accounting rules

- Keep benchmark suites, datasets, engines, model variants, and literature/catalogue references as separate entity types. Adding a resource does not automatically add a completed benchmark suite.
- The MFA model-card metrics above are publisher-reported internal held-out-dictionary results, not reproduced ClippyFirst measurements. They are not directly comparable with UGTPHON, SIGMORPHON 2021, Seoul, or the project’s normative examples.
- Do not count the two MFA model variants as independent engines or datasets until dictionary lineage and split overlap are checked.
- IPA_G2P-Testing's published g2pk figures materially differ from this repository's own g2pk results; preserve the discrepancy as an investigation item, not as a replacement score.
- SIGMORPHON 2024 is recorded to prevent a false inference: its listed orthography families do not establish a Korean Hangul evaluation set.
- No external resource in this addendum is marked executed by this documentation update. Existing exact-head run 42507786037 remains in progress at the time of this register change; its artifacts must be inspected separately.


### Additional external lexical and speech-corpus resources verified on 2026-11-08

| Resource | Verified facts | Correct role and caveat | State |
|---|---|---|---|
| [Korean Word-IPA Dictionary](https://github.com/uniglot/korean-word-ipa-dictionary) / Korean subset distributed by [IPA-Dict](https://github.com/open-dict-data/ipa-dict) | The uniglot project says its Hangul word/IPA pairs were crawled from the Korean Wiktionary dump; data are CC BY-SA, scripts MIT. IPA-Dict credits its Korean data to this source; the catalogue reports 62,676 Korean entries. The executable workflow pins `open-dict-data/ipa-dict@972cd67dd5f96bc5660e28070cde26e3928abcd7`. | **Supplementary lexical IPA sample** in the current five-dataset matrix; not independent from WikiPron/SIGMORPHON's Wiktionary lineage. Exact orthographic overlap with UGTPHON, SIGMORPHON and K-SPAN is excluded; attribution/share-alike and variant limitations remain. Do not assume expert adjudication. | **INTEGRATED / CI-VERIFICATION PENDING.** The 1,000-word residual sample is prepared in CI and reported only as aggregate metrics; do not treat it as an independent holdout or pool its scores with SIGMORPHON. |
| [Zeroth-Korean / OpenSLR SLR40](https://openslr.org/40/) | OpenSLR declares CC BY 4.0; published catalogue describes 51.6 hours of training speech (22,263 utterances, 105 speakers) and 1.2 hours of test speech (457 utterances, 10 speakers), plus a lexicon and language-model assets. MFA's corpus catalogue reports 52.87 hours, 22,720 utterances and 115 speakers for its Zeroth package. | **Adjacent speech/lexicon resource, not automatically a G2P gold set.** ASR transcripts are not necessarily pronunciation-form references; the lexicon's phone symbols and provenance need inspection. Audio is optional and is not a prerequisite for registering the text/lexicon resource. | **PARTIAL — source and licence identified, schema not audited.** Inspect the lexicon and test transcript package; if it contains usable Hangul→pronunciation entries, benchmark those as a separate lexicon/surface track. Otherwise keep it as ASR-domain robustness context, not G2P accuracy gold. |

The Korean Word-IPA Dictionary, IPA-Dict Korean subset, and SIGMORPHON WikiPron-derived file must be treated as a potentially overlapping Wiktionary lineage. They are not three independent gold datasets. The current executable matrix admits only a residual IPA-Dict sample after exact orthographic overlap exclusion; this does not make its source lineage independent. Zeroth is a separate speech corpus lineage, but its ASR transcript text must not be mistaken for phonetic pronunciation labels.


## 2026-11-08 — MFA Korean G2P v2.0.0 diagnostic execution

**Status: DONE_VERIFIED for the external diagnostic benchmark track.** Corrected workflow [run 42513951588](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42513951588) completed successfully on code head `23d62390242e2f6a8bfffe07de0f4c7b0672c88a`; aggregate reports are available as [artifact 13630946780](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42513951588/artifacts/13630946780), SHA-256 `469ffb31f9721afa2272454e9854fb6453de9e213e19def78549db2a7ba16b32`. The earlier run 42512114864 failed only because the validation expected 1,000 SIGMORPHON eligible occurrences instead of the 999 admitted by the shared scorer; this was corrected and the full rerun passed. Both official CC BY 4.0 v2.0.0 model archives were downloaded at runtime, SHA-256 checked, and not committed. MFA 2.0.0 and `jamo==0.4.1` were pinned in the isolated benchmark environment. The adapter accepts only the published 56-phone inventory and fails closed on unknown symbols; outputs remain comparison-only IPA and are not fed into ClippyFirst's production pipeline.

### Observed results (run 42512114864)

| Dataset | MFA model | Eligible occurrences | Candidate availability | Exact (scored-only) | CER | PER | Feature-weighted error rate | Engine errors |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| UGTPHON test | Hangul | 2,703 | 99.0381% (2,677) | 15.1289% | 27.3038% | 28.5421% | 9.7728% | 0 |
| UGTPHON test | Jamo | 2,703 | 100% (2,703) | 16.0562% | 24.5200% | 25.5353% | 6.3079% | 0 |
| SIGMORPHON 2021 Korean test | Hangul | 999 | 99.8999% (998) | 24.6493% | 17.3079% | 20.6270% | 4.2841% | 0 |
| SIGMORPHON 2021 Korean test | Jamo | 999 | 100% (999) | 24.8248% | 17.1632% | 20.4528% | 4.0951% | 0 |

The pinned SIGMORPHON TSV contains 1,000 paired rows; the shared benchmark loader admits 999 occurrences under its Hangul-token and usable-gold eligibility filters. The workflow validates the 1,000-row source file separately from the 999 eligible scoring occurrences. The corrected denominator gate passed, all four report schemas and model checksums validated, and the aggregate artifact uploaded successfully. No score is computed for the one excluded raw row.

The observed project scores are not comparable to model-card WER/PER without matching their held-out data, normalization and metric definitions. MFA Hangul/Jamo are two model variants from one family, not independent engines or datasets. Jamo has better observed scores on both diagnostic sets in this run, but this is not evidence to promote it into production. Remaining research gates: model/dictionary training-lineage and overlap review; independent validation of the 56-symbol identity-to-IPA assumption. These do not block use as an external diagnostic comparison, but do block claims of independent data provenance or production promotion.


## 2026-11-10 — completed five-dataset matrix and artifact-policy correction

**Scoring evidence:** [consolidated run 42785083152](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42785083152) completed the six 10-engine reference tracks (UGTPHON, SIGMORPHON, Seoul phonemic IPA, K-SPAN Modern, K-SPAN Conservative, IPA-Dict) and fifteen Browser reports (Strict/Soft/Super-soft across UGTPHON, SIGMORPHON, K-SPAN Modern/Conservative and IPA-Dict). Seoul's two full-corpus Browser tracks remain separately evidenced by [run 42496539257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257).

**Open-track top Exact results:** Seoul IPA 21.2% (KoG2P 2019); K-SPAN Modern 25.0% (KoG2P 2019); K-SPAN Conservative 18.8% (KoG2P 2019); IPA-Dict Korean 41.265% (Native, 411/996). These are per-track diagnostics, not a blended leaderboard. One external g2p_ko engine error was retained on IPA-Dict; Native and Browser engines had no runtime errors.

**K-SPAN source status:** all 63,836 source rows were validated and joined to the NIKL MKUFS2 orthographic index (41,174 Hangul rows, 22,662 non-Hangul rows, zero unmatched WordNums). The official WorldBet-to-IPA adapter drives scoring. The parallel key fields still differ in 22,843 cases (Modern 13,078; Conservative 9,765), retained as **WARN**. Do not describe this as an integrity PASS or rewrite either source representation.

**Browser availability:** Super-soft supplied a candidate for 100% of eligible inputs on all five Browser-tested datasets. Source-resolved scoring coverage is lower because heuristic/fallback candidates are not source-resolved gold comparisons. Candidate availability must never be reported as accuracy.

**Artifact policy correction:** the consolidated workflow artifacts [13621335293](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487350896), [13749341395](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42778967197) and [13750158865](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42785083152) contained per-occurrence reports and/or source TSV/reviewer files; artifact 13749341395 additionally contained the raw preparation manifest with ten K-SPAN key/WorldBet examples. Their expiries are 2026-12-08 and 2026-12-10. The workflow now builds a combined aggregate-only summary (six multi-engine tracks, fifteen Browser reports), strips occurrence-level data and manifest examples, validates the JSON Schema and uploads only that summary plus source checksums. Exact-head integration and artifact inspection are pending [run 42796414336](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System). The available GitHub integration has no artifact-delete action; manual cleanup or automatic expiry is required for the legacy bundles.

**Readiness:** benchmark scoring is completed as software diagnostics. The repository remains a research prototype, not release-ready or independently research-certified. Independent Korean IPA gold, independent Ukrainian target review, the historical 236/239 selector proof, raw ㅠ offset validation, and restricted-corpus access/terms remain separate gates. Optional ByT5 and CharsiuG2P inference were skipped, not passed.




## 2026-12-02 — Narrow v35 six-corpus primary-only benchmark

**Execution:** [multi-engine run 46966030176](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46966030176), exact head `0a7b86956e2b01b87718b2efc670ce1dd06295b3`. The six-corpus Narrow v35 scoring step 24 passed; profile `clippyfirst-korean-narrow-contextual-allophones-v35`, version 35; zero engine errors. All six prepared tracks were scored: UGTPHON, SIGMORPHON 2021 Korean, Seoul Corpus SLR113 phonemic IPA, K-SPAN Modern, K-SPAN Conservative, and IPA-Dict Korean.

| Track | Eligible / scored | Strict primary Exact | Strict CER | Dot-only Exact | Dot-only CER |
|---|---:|---:|---:|---:|---:|
| UGTPHON | 2,703 / 2,702 | 7.2909% | 23.6498% | 68.4308% | 3.8957% |
| SIGMORPHON 2021 | 999 / 998 | 0.0000% | 22.8801% | 58.1162% | 6.6131% |
| Seoul Corpus SLR113 | 1,000 / 966 | 0.6211% | 96.1689% | 0.6211% | 72.9583% |
| K-SPAN Modern | 1,000 / 994 | 0.0000% | 85.4414% | 0.6036% | 61.4397% |
| K-SPAN Conservative | 1,000 / 993 | 0.0000% | 81.1964% | 0.6042% | 58.5707% |
| IPA-Dict Korean | 946 / 943 | 1.4846% | 23.4459% | 58.5366% | 4.6362% |

The strict contract uses NFC only. The dot-only diagnostic removes exactly the literal syllable separator after NFC and preserves all other distinctions. These are primary-only corpus-agreement diagnostics; no unselected variant can rescue a score.

**Interpretation:** Seoul's reference is phonemic word-level IPA, not Narrow phonetic gold. The other corpus annotations are not independently adjudicated speaker-matched Narrow gold. IPA-Dict excludes 54 multi-pronunciation tokens rather than selecting an arbitrary reading. The low Seoul/K-SPAN dot-only agreement is a measured result under this contract, not a claim of acoustic Narrow error. None of these scores measures Ukrainian target quality.

**Cross-engine normalization:** Native and external engines in the six-track multi-engine report use the shared legacy IPA normalizer, while the above dot-only Narrow diagnostic does not. Therefore these dot-only values must not be used as a final three-engine leaderboard. PR [#531](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/531) adds a separately labelled Narrow primary-only diagnostic using the multi-engine normalizer; its exact-head CI run [46982291248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46982291248) is pending at this register update. Preserve strict and dot-only metrics unchanged and do not publish shared-normalization values until the exact-head run and artifact are inspected.

Full method, reference-layer statuses, exact counts and comparison caveats: [Narrow v35 six-corpus benchmark note](NARROW-V35-SIX-CORPUS-BENCHMARK-2026-12-02.md).


## 2026-12-03 — Narrow v35 set-valued oracle view for Seoul and K-SPAN

The six-corpus v35 report already computes a separate best-of-output-set diagnostic over the eojeol-local, context-composed Narrow output set. The diagnostic is now being retained in the aggregate-only six-corpus summary by PR [#531](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/531); it does not replace or alter primary-only Exact/CER.

| Track | Scored | Primary Exact / CER | Set-valued oracle Exact / CER | Candidate forms exact / total | Form precision |
|---|---:|---:|---:|---:|---:|
| Seoul SLR113 | 966 | 0.6211% / 96.1689% | 1.8634% / 85.5541% | 18 / 2,784 | 0.6466% |
| K-SPAN Modern | 994 | 0.0000% / 85.4414% | 0.0000% / 73.8830% | 0 / 5,724 | 0.0000% |
| K-SPAN Conservative | 993 | 0.0000% / 81.1964% | 0.4028% / 70.6407% | 4 / 5,800 | 0.0690% |

Exact-match provenance (primary / source-backed phonetic variant / reference-convention variant / research hypothesis): Seoul 6/2/0/10; K-SPAN Modern 0/0/0/0; K-SPAN Conservative 0/3/1/0.

**Interpretation:** these are oracle upper-bound diagnostics because the reference selects the best emitted candidate. They are not primary-output accuracy and not independent acoustic Narrow accuracy. Seoul remains phonemic word-level gold; K-SPAN remains non-adjudicated surface-phonetic reference with the existing 22,843 key/WorldBet discrepancy warning. Prepared Seoul/K-SPAN rows provide one canonical reference per occurrence, not multiple gold IPA alternatives.

Evidence: successful six-corpus v35 run [46966030176](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46966030176), step 24. PR #531 exact-head System Verify [46987278424](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987278424) and paired Narrow tests [46987278257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987278257) passed. The multi-engine rerun [46987278241](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987278241) was cancelled while queued after the branch advanced; rerun and aggregate artifact inspection remain required before durable metric retention is marked DONE_VERIFIED.

See [Narrow v35 six-corpus benchmark note](NARROW-V35-SIX-CORPUS-BENCHMARK-2026-12-02.md) for method and limitations.


## 2026-12-03 — Narrow v35 primary reference-aware scoring

Added a separate primary-only reference-aware Exact/CER for Seoul SLR113 and K-SPAN Modern/Conservative. It is not the candidate-set oracle and does not modify strict primary Exact/CER. The accepted correspondence rules are profile-aware and context-conditioned; the full contract is in [Reference-aware Narrow v35 scoring](REFERENCE-AWARE-IPA-SCORING-2026-12-03.md). The six-corpus summary now validates and retains aggregate-only fields under schema version 4. Status: **PARTIAL** pending exact-head CI and artifact inspection; no corpus percentages are claimed yet.


## 2026-12-04 — all-engine symmetric scoring / reference-source reconciliation

Prepared Seoul SLR113 and K-SPAN Modern/Conservative inputs each carry one canonical source reference per occurrence, not serialized multiple-gold lists. Seoul derives from the SLR113 phoneme tier; K-SPAN derives from ModernPhon / ConservativePhon WorldBet. ModernKey / ConservativeKey remain integrity checks only. IPA-Dict's comma-separated variants are out of scope for these three tracks. The scoring therefore applies evidence-bounded profile equivalences symmetrically to all ten baseline engines plus Narrow v35. Narrow's best-of-output-set diagnostic is reported separately from its primary output and is explicitly optimistic, not a rankable engine score. PR #536 implements this on the correct v35 base; exact-head verification and full corpus artifact inspection remain pending.


## 2026-12-04 — completed symmetric 11-engine reference-aware run (exact PR head)

Exact-head multi-engine run [47297323757](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47297323757) completed successfully on `faf2ea714402c015968d705ed8b555d0e4066191`; aggregate artifact `multi-engine-korean-ipa-diagnostic` was downloaded and inspected. System Verify [47297323661](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47297323661) and exhaustive register extraction [47297323628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47297323628) also passed.

Reference-aware primary metrics (same profile-scoped normalization/equivalences applied to all eleven engines; percentages below are coverage-adjusted Exact / CER):

| Track | Narrow v35 | Best baseline | Interpretation |
|---|---:|---:|---|
| Seoul SLR113 | 33.6% / 21.72% | KoG2Padvanced 37.7% / 19.41% | Narrow remains behind by 4.1 pp Exact and 2.31 pp CER |
| K-SPAN Modern | 8.9% / 29.99% | KoG2P 2019 37.1% / 10.60% | Large compatibility gap remains |
| K-SPAN Conservative | 8.3% / 30.06% | KoG2P 2019 33.8% / 11.00% | Large compatibility gap remains |

Narrow primary scored 966/1000 Seoul, 994/1000 Modern and 993/1000 Conservative. The raw scored-token Exact rates are 34.78%, 8.95%, and 8.36%, respectively; coverage-adjusted rates above use all 1,000 eligible occurrences. Dots, whitespace and affricate tie bars are serialization-normalized. These remain compatibility diagnostics: Seoul gold is phonemic, K-SPAN WorldBet is not independently adjudicated, and none measures Ukrainian target quality or independent narrow acoustic accuracy.

**Set-valued oracle is not accepted as a final metric yet.** The new scorer's best-of-`layers.narrow.output_set` exact counts (377 Seoul / 134 Modern / 117 Conservative) do not reconcile with the existing provenance-audited six-corpus oracle (18 / 0 / 4). The output-set scope includes declared variants with mixed evidence status. Keep these new oracle values quarantined; investigate provenance filtering and exact contract before using or ranking them. This does not invalidate the primary-only 11-engine matrix.

Optional ByT5 and Charsiu inference jobs were skipped by the workflow configuration; the completed 11-engine matrix consists of ten baseline engines plus Narrow v35. Acoustic adjudication and Ukrainian target evaluation remain BLOCKED pending matched, rights-cleared recordings/expert review and independent Ukrainian gold.


## 2026-12-04 — accepted-alternative score semantics

For Seoul SLR113, K-SPAN Modern and K-SPAN Conservative, the primary engine comparison is the accepted-alternative Exact/CER matrix, not literal strict Exact. The same documented, context-restricted correspondences are accepted for all engine primary outputs. Strict Exact remains a secondary audit. The scorer now reports strict-to-alternative uplift explicitly and attributes alternative families from both prediction and selected gold. Updated exact-head verification and a full three-track run are pending; prior percentages remain the last verified corpus values until the new artifact is inspected.


## 2026-12-04 scoring contract update

The three comparison tracks now use Hangul-conditioned reference alternatives in the primary accepted-alternative Exact/CER score. The matrix receives the aligned Hangul token for every occurrence and applies the same profile-aware rules to all baseline engines and Narrow v35 primary output.

The expanded rule inventory includes coda nasal palatalization before affricates, restricted coda lateral retroflexion, coda lateral tap before /h/, geminate lateral palatalization before high-front nuclei, ㅟ [y]/[wi]/[ɥi] variation, Seoul /h/ allophones, and Seoul lax /s/ palatal place variation. Seoul-only coda obstruent neutralization is restricted to non-prevocalic codas and neutralizes coda laryngeal/manner distinctions, including any coda fortis marking; onset fortis remains contrastive. K-SPAN retains contrastive stop voicing, stop aspiration and sibilant place outside the explicitly accepted context classes.

Vowel normalization now preserves /ɛ/ versus /e/: [ɛ̝] → [ɛ], not [e]. No updated Seoul/K-SPAN percentages or family subtotals are published until the exact-head full benchmark artifact is available and audited.


Coda-release guardrail: the unreleased marker is removed without discarding aspiration, length or labialization. K-SPAN accepts [pʰ̚]~[pʰ], not [pʰ̚]~[p]; Seoul coda neutralization is a separate, profile-scoped rule. Synthetic negative tests cover these distinctions.


R006 liquid-assimilation correction: uniqueness is evaluated on the actual IPA coda–onset match, not by requiring the entire word to contain exactly one lateral. The prior whole-word lateral-count guard incorrectly rejected `설날` (`sʌlnal`~`sʌllal`) because a separate final /l/ is present. The scorer now permits unrelated laterals elsewhere in the same word while still requiring exactly one matching R006 coda–onset sequence; the existing regression test covers this case. Same-word Hangul boundary checks remain mandatory.


R008 accepted-alternative update: Seoul phonemic scoring now accepts post-coda fortition [k͈/t͈/p͈/s͈/tɕ͈] against the corresponding lenis onset only when the same-word Hangul coda has representative ㄱ/ㄷ/ㅂ. Exact NIKL §23 ㄼ exceptions are respected; ㄺ-before-ㄱ remains blocked by the R016 morphology exception. This is not applied to K-SPAN surface-phonetic references or to onset fortisness without the coda trigger. Regression tests cover 학교, 국밥, 밟고, negative 넓고, word-boundary and K-SPAN controls.


Lax-/s/ aspiration evidence correction: the earlier DOI attribution to Holliday & Reidy was wrong (that DOI belongs to an unrelated speaker-verification paper). The repository already contains the actual 2016 LabPhon 15 workshop poster as source S016; evidence row EV-HOLLIDAY-REIDY-LAX-S-ASPIRATION-2016 now records its preliminary six-speaker result. The scorer ignores [ʰ] only for onset ㅅ before the directly tested ㅏ/ㅐ/ㅓ/ㅗ contexts, not before ㅣ/ㅡ/ㅜ. This remains preliminary and does not establish a WorldBet-wide transcription policy.


Rounded-vowel accepted alternatives: the scoring inventory now includes source-attested ㅟ [y]~[wi]~[ɥi]~[ø] (Kim 2011, S020/E083) and ㅚ [ø]~[we] (Oh 2012, S060/E030; Eychenne & Jang 2015, S061/E031). They are Hangul-conditioned and require the number of IPA candidate patterns to match the corresponding Hangul nuclei. Because [ø] is shared by the two vowel classes, a mixed ㅟ+ㅚ word fails closed when [ø] cannot be assigned unambiguously. The primary [y] and [ø] outputs are not replaced globally.

## 2026-12-04 — symmetric reference-aware matrix and summary-context correction

Verified 11-engine accepted-alternative matrix on commit `63a19c2abe09ad9fb6a5a5c6b12a8f6768cc239e`: multi-engine workflow [47339795116](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47339795116), artifact `15849246536` (`multi-engine-korean-ipa-diagnostic`). The aggregate artifact was downloaded and inspected. Each track has 1,000 eligible occurrences; ten baselines and Narrow v35 primary output share the same Hangul-conditioned, profile-scoped accepted-reference scorer.

| Track | Narrow v35 accepted Exact / coverage | Narrow CER | Best baseline | Baseline accepted Exact | Baseline CER |
|---|---:|---:|---|---:|---:|
| Seoul SLR113 phonemic IPA | 337/1,000 (33.7%); 966/1,000 scored | 21.5399% | KoG2Padvanced 2022 | 38.5% | 19.2178% |
| K-SPAN Modern | 141/1,000 (14.1%); 994/1,000 scored | 25.4520% | KoG2P 2019 | 37.1% | 11.3189% |
| K-SPAN Conservative | 118/1,000 (11.8%); 993/1,000 scored | 25.8434% | KoG2P 2019 | 33.8% | 11.7845% |

Coverage-adjusted Exact uses all 1,000 eligible occurrences; CER is computed on source-resolved scored rows. The matrix's Narrow raw scored-only Exact rates are 34.886%, 14.185% and 11.883%, respectively. These results show a substantial reference-compatibility gap versus the strongest baseline on both K-SPAN tracks and a smaller but clear gap on Seoul. They are not independent acoustic accuracy or Ukrainian-target scores: Seoul gold is phonemic, K-SPAN WorldBet has unresolved Key/WorldBet semantic discrepancies, and no independent speaker-matched acoustic adjudication was performed.

**Reporting inconsistency found and fixed:** the older six-corpus Narrow summary reported 309/1,000 Seoul, 111/1,000 Modern and 102/1,000 Conservative accepted Exact, with higher CER. Its `benchmark_extended_ipa_ab.mjs` path omitted the aligned Hangul token when building `referenceAwareRecords`; context-dependent rules therefore did not run there, while the 11-engine matrix correctly passed Hangul context. A new regression test for `군주` failed before the fix (18/19 tests; expected 1, got 0). The summary now passes `token: canonical` to the same scorer. The test passes after the fix.

Exact-head commit: `f3e4d23a8d7ef24966d431fcd16df0bf1b1c4e77`. System Verify [47367718818](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47367718818), Narrow IPA primary Exact/CER [47367718826](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47367718826), exhaustive test-case register extraction [47367732559](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47367732559), external UGTPHON diagnostic [47367732388](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47367732388), and paired Native/g2pk diagnostic [47367732395](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47367732395) passed. The exact-head full multi-engine rerun is still in progress (push run [47367718803](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47367718803); PR run [47367732357](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47367732357)); therefore the refreshed six-corpus summary/artifact is not yet marked DONE_VERIFIED.

The best-of-`output_set` oracle remains a separate optimistic diagnostic and is not used to rank engines. Optional ByT5/Charsiu neural jobs were skipped by workflow policy. PR #536 remains draft and stacked on PR #531's Narrow v35 dependency; neither is merged. PR #535 remains closed as superseded.

**Task ledger:** DONE_VERIFIED — 11-engine primary accepted-alternative matrix on commit 63a19c2; scorer synthetic/context regression; exact-head System Verify, Narrow benchmark and register extraction on f3e4d23. PARTIAL — refreshed six-corpus aggregate artifact pending exact-head multi-engine completion and inspection. BLOCKED — independent matched-audio phonetic adjudication and Ukrainian target gold; neural inference/weights licensing remain outside the enabled workflow. Repository remains a partial research prototype, not release-ready.

### Metric-contract reconciliation with PR #532

PR #532's 2026-12-03 all-engine report is a separate shared-normalization result (`multi-engine-legacy-ipa-normalization-v1` for baseline engines plus Narrow's `shared_normalized` diagnostic). Its claim that KoG2P 2019 leads all three tracks is correct only under that earlier contract. The current symmetric accepted-alternative matrix applies Hangul-conditioned equivalence classes to every engine primary output and therefore can change ranks: KoG2Padvanced 2022 leads Seoul under the accepted-alternative contract; KoG2P 2019 leads both K-SPAN tracks. The two sets of scores/rankings must not be combined or compared as if they were the same metric. PR #532 is a separate open draft based on main; it was inspected and left untouched.



## 2026-12-04 — residual mismatch analysis instrumentation

Added an aggregate-only residual mismatch analyzer for Seoul SLR113, K-SPAN Modern and K-SPAN Conservative. It evaluates every baseline primary output and Narrow v35 primary output with the same context-aware scorer, verifies the occurrence ledgers and denominators, then reports all observed codepoint substitution/insertion/deletion pairs, up to thirty most common combined error signatures, accepted-alternative families on rescued rows, and Hangul-context presence counts. The diagnostic is not an alternate score and does not itself authorize any new equivalence rule.

Privacy/data contract: raw occurrence ledgers remain in runner temporary storage; the uploaded diagnostic contains no Hangul tokens, row IDs, raw IPA sequences or occurrence records. Context counts indicate only that a Hangul feature occurs somewhere in an unmatched word; they are not site-aligned causal evidence. The new file is `korean-reference-aware-mismatch-diagnostic.json`; artifact allow-list is now four files including the checksum manifest. Implementation branch: `research/reference-aware-mismatch-audit-2026-12-04`. Status: **PARTIAL** pending exact-head multi-engine completion and inspection of the uploaded diagnostic artifact. No scoring changes or new percentages are claimed.



Verification update: official System Verify [47385060713](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47385060713) passed on code head `7d622acf38594bdbd70edb520ccb5fe490a49281`; Browser regression 1,743/1,743, Python regression/data integrity PASS, clean wheel installation PASS. Full exact-code multi-engine rerun [47385060710](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47385060710) remains queued. Status stays **PARTIAL** until the artifact is downloaded, checked for the four allowed files, and its three residual tracks are inspected.



A focused workflow `.github/workflows/reference-aware-mismatch-audit.yml` now runs the open Seoul/K-SPAN matrix and aggregate mismatch analyzer without the longer UGTPHON/SIGMORPHON benchmark stages. It uploads only `korean-reference-aware-mismatch-diagnostic.json` under artifact `korean-reference-aware-residual-mismatch-audit`, with 30-day retention and no row-level content. Run [47386259144](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47386259144) is in progress on code commit `d7f27def0989cad6a1021d7eb3e0aa367ade2613`; no residual totals are claimed until it completes and the artifact is inspected.



## 2026-12-04 — residual mismatch artifact inspected; cross-tab enhancement pending

The prior note stating that no residual totals were yet available is superseded. Dedicated residual workflow [47391827628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47391827628) succeeded on `addf54e`; its one-file aggregate-only artifact `15872241987` was downloaded and inspected. The consolidated multi-engine workflow [47392249242](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47392249242) succeeded on `b77170c`; artifact `15876926975` was inspected and contains exactly the four files allowed by the consolidated artifact policy. Its residual diagnostic reproduces the dedicated workflow's Narrow counts and residual CER; the corpus hashes match across runs.

Narrow v35: Seoul 337/966 scored Exact, Modern 141/994, Conservative 118/993; strict Exact before alternatives 6/0/0 and rescues 331/141/118. Residual CER calculated only on unmatched rows is 29.72%/28.63%/28.62%. The top residual segment pairs are recorded in `docs/KOREAN-REFERENCE-AWARE-RESIDUAL-MISMATCH-ANALYSIS-2026-12-04.md`. No new alternatives or revised score have been accepted.

PR #537 adds a pattern × Hangul-context co-occurrence cross-tab to guide the next audit; exact-head CI and its aggregate artifact remain pending. Co-occurrence must not be described as edit-site alignment or causal evidence.


Enhanced analyzer regression verification: official System Verify [47399346342](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47399346342) on code commit `9afba0c` passed **1,746/1,746 Browser regression tests**, including both new pattern × Hangul-context co-occurrence tests. Python regression/data integrity and clean wheel installation also passed. Dedicated three-track artifact run [47399346381](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47399346381) is still in progress; do not mark the enhanced diagnostic complete until its aggregate-only artifact is inspected.


Correction to the preceding 1,746-test note: after adding explicit Hangul onset labels (including separate ㅅ/ㅆ) and preventing diagnostic contexts from crossing eojeol/punctuation boundaries, official Verify [47400914668](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47400914668) passed **1,748/1,748 Browser regression tests**, plus Python regression/data integrity and clean wheel installation, on code commit `75c49e1`. The exact-head enhanced three-track diagnostic [47400914761](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47400914761) is still running; the cross-tab artifact is not yet verified.


Source-syllable alignment continuation: Narrow v35 residual analysis now reuses the existing `Extended IPA` segment IR's `source_span` to map each predicted IPA edit to its generating Hangul syllable when segment counts align. It emits only aggregate pattern × source-syllable context counts; it does not export syllable text, IPA strings or row IDs. Multi-syllable spans, count mismatches and ambiguous deletion boundaries fail closed. Official Verify [47403236191](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47403236191) passed 1,751/1,751 Browser tests plus Python and clean-wheel checks on `3b71ce2`. Dedicated artifact run [47403236157](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47403236157) is in progress; source-aligned totals remain PARTIAL pending artifact inspection.

Continuation status (2026-12-04): residual source-alignment diagnostics now report operation-level alignment rate and aggregate reasons for failed provenance mapping. System Verify [47438668268](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47438668268) passed on `2c184287` (1,758 Browser tests, Python 8/8, clean install 9/9). The refreshed three-track residual artifact [47438657031](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47438657031) and independent 11-engine matrix [47438668248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47438668248) are still in progress; current published counts remain the prior verified snapshot until both artifacts are inspected. No new alternatives or score changes are authorized by instrumentation changes alone.


## 2026-12-05 — directional phonetic enrichment metric

The shared reference-aware scorer now reports whether an accepted engine output contains more context-supported phonetic detail than the benchmark reference. This is necessary because a phonemic/broad reference can omit an allophone or a narrow vowel-quality mark that an engine legitimately emits.

New per-track aggregate fields:
- strict_exact_matches
- phonetic_alternative_exact_matches
- prediction_enrichment_exact_matches and prediction_enrichment_rate
- prediction_enrichment_families
- reference_more_detailed_exact_matches and reference_more_detailed_families

These are a decomposition of accepted Exact, not additional credit. The invariant is:
exact_matches = strict_exact_matches + phonetic_alternative_exact_matches.
Prediction enrichment is a subset of the non-strict accepted Exact count; reverse-direction reference detail is reported separately. CER, coverage, denominators and the symmetric accepted-alternative acceptance contract are unchanged.

Official Verify [47504631762](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47504631762) passed on f0fc247, including Browser tests/build, Python regression/data integrity and clean wheel installation. The exact-head full matrix [47504726799](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47504726799) and residual audit [47504731220](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47504731220) were queued when this register entry was written. Do not publish directional counts or refreshed engine rankings until their artifacts are inspected.


### Conservative directionality correction (2026-12-05)

A follow-up review tightened the enrichment classifier: it now labels direction only when exactly one side needed any documented normalization. If both prediction and reference needed different normalizations, the pair remains an accepted phonetic variant but receives no directional enrichment label. This avoids inferring comparative detail from different family names without token-level alignment. A regression fixture covers that ambiguous case. The final branch commit is recorded by the PR head; refreshed matrix and residual artifacts must be from that exact head before score reporting.


### Final exact-head verification update (2026-12-05)

Official Verify [47504916863](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47504916863) succeeded on documentation/workflow head 69bc895; the conservative directionality implementation and ambiguous-direction regression test are included in its tree. The prior exact-code Verify [47504903651](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47504903651) also succeeded on 189c54f. Browser regression/build, Python regression/data integrity and clean wheel installation passed; optional metadata-only NIKL inventory was skipped. Full multi-engine run 47504887980 and residual audit 47504887982 use code head 51d202d (same scorer/tests; subsequent commits are documentation-only) and remain pending/in progress. No enrichment totals are asserted until their artifacts are inspected.


Additional conservative guard: a literal serialization-normalized match to any member of a comma-separated gold alternative set takes precedence over enrichment. The scorer will not label a prediction as more detailed when the benchmark already contains that exact variant. Added a dedicated regression fixture.


Targeted Seoul fortition enrichment fixtures were expanded: [k͈], [p͈], [s͈] and [tɕ͈] are explicitly classified as prediction enrichment only for R008-licensed post-coda contexts (학교, 국밥, 국수, 옷장, 밟고). Negative controls continue to reject onset fortis contrasts without the trigger and K-SPAN fortis collapse. This changes tests only, not acceptance rules.


Additional enrichment fixtures now cover Hangul-conditioned coda [ɲ] vs broad [n] and K-SPAN Modern [e] vs its merged [ɛ] reference for ㅔ/ㅐ; Conservative K-SPAN is a negative control and retains the contrast. These classifications measure relative reference detail only, not acoustic superiority.


Expanded enrichment fixtures exact-code verification: official Verify [47505428716](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47505428716) succeeded on scorer/test commit 5240b5e. Browser regression/build passed **1,766/1,766**; Python regression/data integrity and clean wheel installation passed. This includes the explicit Seoul post-coda fortition, coda nasal [ɲ] and K-SPAN Modern [e] enrichment direction fixtures. Optional metadata-only NIKL inventory was skipped. The full matrix and dedicated residual audit for this latest metric are still pending.


### External-source blocker and workflow correction (2026-12-05)

The dedicated residual audit successfully installed dependencies and ran its benchmark command, but K-SPAN 2.1 retrieval was denied by Dataverse with HTTP 403 from both the versioned bundle endpoint and pinned individual file endpoint (1010). The benchmark runner correctly wrote BLOCKED_EXTERNAL_SOURCE and did not fabricate a matrix. The workflow's subsequent validation incorrectly treated the absent diagnostic JSON as a test failure. Fixed the audit workflow to recognize and preserve the explicit blocker status artifact, while still enforcing the full aggregate-only diagnostic schema whenever source retrieval succeeds. This is a CI-control correction, not a benchmark pass; K-SPAN residual totals remain unavailable until the pinned source can be fetched.


### K-SPAN source fallback and latest verification (2026-12-05)

The Dataverse 403 blocker prompted a checksum-pinned fallback to the institutional UiT Open Research Data host (opendata.uit.no), which the K-SPAN paper itself names as the TROLLing archive. The canonical DataverseNO URLs remain first choice; the alternate host is attempted only after an explicit external-access failure. Both data and documentation files must still match the published K-SPAN v2.1 MD5 pins before use. Unit tests cover both successful fallback and the all-endpoints-blocked path.

Official Verify [47505888942](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47505888942) succeeded on code/test head eb8a950: Browser tests/build, Python regression/data integrity (including fallback tests), and clean wheel installation passed. Optional metadata-only NIKL inventory was skipped. The dedicated residual audit [47505864404](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47505864404) is testing the institutional endpoint; do not claim it worked until the audit artifact/status is inspected. The full multi-engine matrix [47505888674](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47505888674) is queued behind an older long-running benchmark job. No refreshed enrichment counts are available yet.


## 2026-12-05 — completed six-track / ten-engine matrix (run 47532480822)

The exact-head workflow completed successfully and its aggregate artifact was downloaded and inspected: `multi-engine-korean-ipa-diagnostic.zip`. The artifact contains the six-track multi-engine summary, six-corpus Narrow v35 summary, aggregate-only reference-aware residual diagnostic, source checksums, and Browser-mode parity tracks. The matrix run is [47532480822](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47532480822); exact-head Verify [47532484742](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47532484742) also passed.

### Strict raw-reference exact match (10 engines × 6 benchmark tracks)

Values are exact matches / scored occurrences (rate). This is the strict serialization-normalized engine matrix, not the reference-aware accepted-alternative result.

| Engine | UGTPHON | SIGMORPHON | Seoul SLR113 | K-SPAN Modern | K-SPAN Conservative | IPA-Dict Korean |
|---|---:|---:|---:|---:|---:|---:|
| ClippyFirst Native | 1422/2702 (52.6%) | 397/998 (39.8%) | 143/966 (14.8%) | 144/994 (14.5%) | 124/993 (12.5%) | 411/996 (41.3%) |
| g2pk 0.9.4 | 1435/2703 (53.1%) | 353/999 (35.3%) | 157/1000 (15.7%) | 147/1000 (14.7%) | 125/1000 (12.5%) | 411/1000 (41.1%) |
| g2p_ko 1.0.0 | 1418/2703 (52.5%) | 356/999 (35.6%) | 158/1000 (15.8%) | 146/1000 (14.6%) | 125/1000 (12.5%) | 409/999 (40.9%) |
| KoG2P 2019 | 738/2703 (27.3%) | 187/999 (18.7%) | 212/1000 (21.2%) | 371/1000 (37.1%) | 307/1000 (30.7%) | 144/1000 (14.4%) |
| Hama 1.7.0 | 457/2703 (16.9%) | 127/999 (12.7%) | 179/1000 (17.9%) | 144/1000 (14.4%) | 139/1000 (13.9%) | 88/1000 (8.8%) |
| KokoroG2P 0.9.15 | 495/2703 (18.3%) | 96/999 (9.6%) | 167/1000 (16.7%) | 290/1000 (29.0%) | 249/1000 (24.9%) | 66/1000 (6.6%) |
| KoG2Padvanced 2022 | 1279/2703 (47.3%) | 326/999 (32.6%) | 163/1000 (16.3%) | 127/1000 (12.7%) | 96/1000 (9.6%) | 358/1000 (35.8%) |
| hangul_to_ipa 2026 | 439/2703 (16.2%) | 89/999 (8.9%) | 18/1000 (1.8%) | 98/1000 (9.8%) | 92/1000 (9.2%) | 79/1000 (7.9%) |
| eSpeak NG Korean | 220/2703 (8.1%) | 43/999 (4.3%) | 55/1000 (5.5%) | 18/1000 (1.8%) | 20/1000 (2.0%) | 40/1000 (4.0%) |
| phonemize 2.0.1 | 1150/2703 (42.5%) | 289/999 (28.9%) | 140/1000 (14.0%) | 127/1000 (12.7%) | 103/1000 (10.3%) | 282/1000 (28.2%) |

### Character error rate (CER)

| Engine | UGTPHON | SIGMORPHON | Seoul SLR113 | K-SPAN Modern | K-SPAN Conservative | IPA-Dict Korean |
|---|---:|---:|---:|---:|---:|---:|
| ClippyFirst Native | 9.0% | 13.2% | 39.8% | 22.4% | 22.3% | 9.9% |
| g2pk 0.9.4 | 9.2% | 14.8% | 39.6% | 22.3% | 22.3% | 10.0% |
| g2p_ko 1.0.0 | 9.4% | 14.7% | 39.6% | 22.4% | 22.3% | 10.0% |
| KoG2P 2019 | 19.5% | 21.8% | 32.0% | 10.2% | 10.9% | 22.1% |
| Hama 1.7.0 | 25.1% | 27.6% | 38.2% | 18.3% | 18.8% | 27.4% |
| KokoroG2P 0.9.15 | 26.5% | 30.7% | 36.6% | 19.5% | 19.6% | 28.8% |
| KoG2Padvanced 2022 | 10.7% | 15.8% | 38.7% | 24.3% | 25.2% | 11.2% |
| hangul_to_ipa 2026 | 24.8% | 29.8% | 51.6% | 30.6% | 30.6% | 29.0% |
| eSpeak NG Korean | 33.6% | 40.7% | 60.7% | 45.0% | 44.0% | 40.5% |
| phonemize 2.0.1 | 14.4% | 17.4% | 42.4% | 24.6% | 24.9% | 15.0% |

### Six-corpus Narrow v35 and reference-aware comparison

The same artifact's `narrow-v35-six-corpus-summary.json` contains strict, dot-normalized, shared-normalized, reference-aware and set-valued-oracle results for all six tracks. Reference-aware three-track engine totals are recorded above in the preceding audit section; those are accepted Exact under context-limited phonetic alternatives and must not be conflated with the strict matrix above. In particular, the reference-aware accepted Exact leaders are KoG2Padvanced on Seoul (594/1000, 59.4%) and KoG2P on K-SPAN Modern (724/1000, 72.4%) and Conservative (567/1000, 56.7%); Narrow v35 is 519/966 (53.7%), 536/994 (53.9%) and 417/993 (42.0%) respectively.

The broad-candidate sensitivity profile is research-only, unadjudicated, and not a replacement headline score. On UGTPHON it raises Native to 2328/2702 (86.2%), g2pk to 2317/2703 (85.7%), and g2p_ko to 2293/2703 (84.8%); on SIGMORPHON Native is 768/998 (77.0%). The candidate profile does not alter Seoul or either K-SPAN strict scores in this run. It relaxes selected phonetic detail and therefore measures sensitivity to reference granularity, not independent evidence of correctness.

### Browser runtime Strict/Soft parity

Browser-mode artifact rows are available for UGTPHON, SIGMORPHON, K-SPAN Modern, K-SPAN Conservative and IPA-Dict Korean. Strict and Soft have identical source-resolved Exact and CER on each track:
- UGTPHON: 1422/2702 (52.63%), CER 9.02%; Soft adds 2 fallback-covered Hangul units and 1 heuristic token.
- SIGMORPHON: 396/998 (39.68%), CER 13.22%; Soft adds 2 fallback-covered units and 1 heuristic token.
- K-SPAN Modern: 144/994 (14.49%), CER 22.43%; Soft adds 12 fallback-covered units and 6 heuristic tokens.
- K-SPAN Conservative: 124/993 (12.49%), CER 22.28%; Soft adds 14 fallback-covered units and 7 heuristic tokens.
- IPA-Dict Korean: 411/996 (41.27%), CER 9.93%; Soft adds 10 fallback-covered units, 4 heuristic tokens and 1 typed-fallback token.

Soft fallback/heuristic output is coverage only, not source-resolved IPA accuracy. Seoul is not part of this Browser parity artifact. The selected broad IPA profile remains `unadjudicated-cross-runtime`; a high score is not proof of normative IPA correctness.

### Interpretation and scope limits

- Strict winners by track: g2pk (UGTPHON, 53.1%); ClippyFirst Native (SIGMORPHON, 39.8%); KoG2P (Seoul, 21.2%; K-SPAN Modern, 37.1%; K-SPAN Conservative, 30.7%); Native (IPA-Dict, 41.3%, narrowly ahead of g2pk at 41.1%).
- The three-track reference-aware view changes the ranking substantially: KoG2Padvanced leads Seoul; KoG2P leads both K-SPAN profiles. This is expected because the reference-aware metric admits documented, source-conditioned phonetic variants.
- Six tracks are not six independent corpora: K-SPAN Modern and Conservative are two profiles of one dataset. IPA-Dict Korean is Wiktionary-derived and not independent of SIGMORPHON; orthographic overlap was excluded. Seoul SLR113 is phonemic word-level IPA, not narrow phonetic gold.
- Denominators differ: Native scored 2702/2703 UGTPHON, 998/999 SIGMORPHON, 966/1000 Seoul, 994/1000 Modern, 993/1000 Conservative and 996/1000 IPA-Dict. External engine counts also vary slightly where adapter output was unavailable; always display numerator/denominator.
- Rule accuracy was not measured: there are no independently adjudicated per-token rule-application labels. Ukrainian target exact/CER was not measured: no independently adjudicated Korean→Ukrainian target gold exists. This workflow measures source-side IPA only.
- CharsiuG2P and ByT5 were skipped by workflow policy; they were not run and are neither passes nor failures.
- Runtime numbers are diagnostic and not directly comparable across per-word, batched, subprocess and model-initializing adapters.

Task ledger update:
- Six-track, ten-engine strict matrix: DONE_VERIFIED (run 47532480822; aggregate artifact inspected).
- Six-track Narrow v35 multi-metric comparison: DONE_VERIFIED (same artifact; all six summary tracks inspected).
- Browser Strict/Soft parity on five available tracks: DONE_VERIFIED (same artifact; no accuracy delta; fallback remains coverage-only).
- Three-track 11-engine reference-aware residual comparison: DONE_VERIFIED (run 47532413354 and artifact inspected).
- Independent acoustic/normative IPA adjudication: BLOCKED by absence of matched audio and speaker metadata.
- Korean→Ukrainian target-gold benchmark and target CER/exact: BLOCKED by absence of independently adjudicated target references.
- Rule-level accuracy: BLOCKED by absence of independent per-token rule labels.
- CharsiuG2P / ByT5 comparison: DEFERRED by workflow policy.
- Release readiness: PARTIAL RESEARCH PROTOTYPE, not release-ready. The benchmark execution layer is complete for the configured tracks; linguistic validation and target-side validation remain open.


### Narrow v35 — exact six-track metric ledger

The six-corpus summary is not just one score. The following are Narrow v35 exact-match counts/rates under three distinct contracts; reference-aware Exact is available only where a source-conditioned alternative map was configured. The CER column is deliberately omitted here because the three normalization contracts transform the sequence differently and their CERs must be read from the same artifact fields, not mixed across contracts.

| Track | Strict Exact | Dot-normalized Exact | Shared-normalized Exact | Reference-aware Exact |
|---|---:|---:|---:|---:|
| UGTPHON | 197/2702 (7.29%) | 1849/2702 (68.43%) | 1851/2702 (68.50%) | n/a |
| SIGMORPHON | 0/998 (0.00%) | 580/998 (58.12%) | 591/998 (59.22%) | n/a |
| Seoul SLR113 | 6/966 (0.62%) | 6/966 (0.62%) | 128/966 (13.25%) | 519/966 (53.73%) |
| K-SPAN Modern | 0/994 (0.00%) | 6/994 (0.60%) | 75/994 (7.55%) | 536/994 (53.92%) |
| K-SPAN Conservative | 0/993 (0.00%) | 6/993 (0.60%) | 65/993 (6.55%) | 417/993 (41.99%) |
| IPA-Dict Korean | 14/943 (1.48%) | 552/943 (58.54%) | 552/943 (58.54%) | n/a |

For auditability, the artifact also records CER for every one of the strict, dot-normalized and shared-normalized contracts. In track order UGTPHON / SIGMORPHON / Seoul / Modern / Conservative / IPA-Dict, those CERs are:
- Strict: 23.65% / 22.88% / 96.17% / 80.08% / 76.02% / 23.45%.
- Dot-normalized: 3.90% / 6.61% / 72.96% / 56.19% / 53.46% / 4.64%.
- Shared-normalized: 4.93% / 7.90% / 43.47% / 27.85% / 28.46% / 5.88%.

The reference-aware CERs in the Narrow six-track summary are 13.86% Seoul, 7.65% Modern and 11.21% Conservative. These are distinct from the residual CERs in the 11-engine residual-audit artifact (25.87%, 16.01%, 18.61%), because that audit uses its own residual-mismatch evaluation contract. Do not merge those CER series or describe them as the same denominator/metric.

### 2026-12-05 — strict dot-only engine scoring implementation

A separate dot-only Exact/CER metric is now calculated from each engine's raw IPA prediction and each comma-separated gold alternative. Its normalization contract is **NFC, then remove literal U+002E only**. It preserves whitespace inside IPA strings, tie bars, aspiration, fortis, unreleased-stop marks, length, tone and all diacritics. This is not the existing strict serialization normalization and is not the broad-candidate sensitivity profile. The metric is added to each engine's aggregate report for the same scored occurrences and denominator; raw occurrence ledgers remain in CI temporary storage and are not uploaded.

Implementation commits: `92eb0ca` (runner), `35179f9` (regression tests), `51c95dd` (aggregate export). Official Verify `47538591209` passed on `51c95dd`: Python regression/data integrity, Browser regression/build (**1,767/1,767**), and clean wheel installation succeeded; metadata-only NIKL inventory was skipped by workflow policy.

The 10-engine × six-track dot-only matrix is **PARTIAL** pending inspection of the refreshed aggregate artifact from benchmark run `47538591212` (currently queued). Do not infer those values from strict, shared-normalized or broad-candidate scores. The separate Narrow v35 six-track dot-only row remains DONE_VERIFIED from artifact run `47532480822` and must remain a separate row from ClippyFirst Native.

Task ledger:
- Dot-only scoring contract and runner implementation: DONE_VERIFIED (Verify `47538591209`).
- Dot-only regression coverage: DONE_VERIFIED (same Verify run).
- 10-engine × six-track dot-only aggregate results: PARTIAL (run `47538591212` queued; artifact not yet available for inspection).
- Narrow v35 six-track dot-only results: DONE_VERIFIED (run `47532480822`; artifact inspected).
- Combined 11-row × six-track table: PARTIAL until the refreshed external-engine artifact is inspected.

## 2026-12-05 — final dot-only six-track matrix (supersedes pending status above)

The refreshed full matrix workflow 47538828446 completed successfully; artifact 15942925999 (multi-engine-korean-ipa-diagnostic) was downloaded and inspected. It contains aggregate dot-only metrics for all 10 engine implementations on all six tracks. The 11th row, Narrow v35, is from the separately verified six-corpus summary in the same artifact. This section supersedes the earlier PARTIAL/queued statements above.

Contract: NFC normalization followed by removal of literal U+002E only (nfc-remove-literal-syllable-dot-only-v1). Spaces, tie bars, aspiration, fortis, unreleased stops, length, tone and all diacritics are retained. For comma-separated gold alternatives, each prediction is compared against all alternatives and the best dot-only match is used. Counts below are exact matches / scored tokens (rate); denominators can differ because unresolved Native outputs are excluded from scored tokens.

| Engine | UGTPHON | SIGMORPHON | Seoul SLR113 | K-SPAN Modern | K-SPAN Conservative | IPA-Dict Korean |
|---|---:|---:|---:|---:|---:|---:|
| **ClippyFirst Native** | 88/2702 (3.26%) | 27/998 (2.71%) | 143/966 (14.80%) | 144/994 (14.49%) | 124/993 (12.49%) | 21/996 (2.11%) |
| **G2PK 0.9.4** | 89/2703 (3.29%) | 20/999 (2.00%) | 157/1000 (15.70%) | 147/1000 (14.70%) | 125/1000 (12.50%) | 21/1000 (2.10%) |
| **G2P-KO 1.0.0** | 89/2703 (3.29%) | 20/999 (2.00%) | 158/1000 (15.80%) | 146/1000 (14.60%) | 125/1000 (12.50%) | 21/999 (2.10%) |
| **KoG2P 2019** | 86/2703 (3.18%) | 14/999 (1.40%) | 212/1000 (21.20%) | 371/1000 (37.10%) | 307/1000 (30.70%) | 12/1000 (1.20%) |
| **Hama 1.7.0** | 47/2703 (1.74%) | 7/999 (0.70%) | 144/1000 (14.40%) | 81/1000 (8.10%) | 75/1000 (7.50%) | 9/1000 (0.90%) |
| **KokoroG2P 0.9.15** | 75/2703 (2.77%) | 8/999 (0.80%) | 167/1000 (16.70%) | 290/1000 (29.00%) | 249/1000 (24.90%) | 8/1000 (0.80%) |
| **KoG2P Advanced 2022** | 86/2703 (3.18%) | 17/999 (1.70%) | 163/1000 (16.30%) | 127/1000 (12.70%) | 96/1000 (9.60%) | 15/1000 (1.50%) |
| **hangul_to_ipa 2026** | 69/2703 (2.55%) | 16/999 (1.60%) | 18/1000 (1.80%) | 98/1000 (9.80%) | 92/1000 (9.20%) | 10/1000 (1.00%) |
| **eSpeak NG Korean** | 56/2703 (2.07%) | 7/999 (0.70%) | 55/1000 (5.50%) | 18/1000 (1.80%) | 20/1000 (2.00%) | 8/1000 (0.80%) |
| **phonemize 2.0.1** | 64/2703 (2.37%) | 18/999 (1.80%) | 140/1000 (14.00%) | 127/1000 (12.70%) | 103/1000 (10.30%) | 12/1000 (1.20%) |
| **Narrow v35** | 1849/2702 (68.43%) | 580/998 (58.12%) | 6/966 (0.62%) | 6/994 (0.60%) | 6/993 (0.60%) | 552/943 (58.54%) |

Dot-only exact leaders among the 10 engine implementations: UGTPHON — G2PK 0.9.4 and G2P-KO 1.0.0 tie at 89/2703 (3.29%); SIGMORPHON — ClippyFirst Native 27/998 (2.71%); Seoul — KoG2P 2019 212/1000 (21.20%); K-SPAN Modern — KoG2P 2019 371/1000 (37.10%); K-SPAN Conservative — KoG2P 2019 307/1000 (30.70%); IPA-Dict Korean — ClippyFirst Native 21/996 (2.11%). Narrow v35 is a distinct system row and leads UGTPHON, SIGMORPHON and IPA-Dict under this exact narrow comparison; it is not interchangeable with Native.

The lowest dot-only CER follows the same engine leaders per track except UGTPHON, SIGMORPHON and IPA-Dict, where Native has the lowest CER (28.37%, 30.53%, 29.11%, respectively); KoG2P 2019 leads Seoul (32.02%), K-SPAN Modern (10.23%) and Conservative (10.91%). Exact and CER are distinct metrics and should both remain visible.

Official Verify 47538828494 on PR head 9d65692b83dc35aa7f46821459565de960f357dc passed Python regression/data integrity, Browser regression/build (1,767/1,767) and clean wheel installation. Metadata-only NIKL inventory was skipped by workflow policy. Benchmark run 47538828446 completed; optional ByT5 and CharsiuG2P jobs were skipped by policy, not measured. PR #538 remains open, Draft, unmerged, on branch research/enrichment-aware-korean-benchmark-2026-12-05.

Task ledger: dot-only implementation/tests/export — DONE_VERIFIED; 10-engine × six-track matrix — DONE_VERIFIED (artifact inspected); Narrow v35 six-track row — DONE_VERIFIED; combined 11×6 matrix — DONE_VERIFIED; optional neural engine comparisons — DEFERRED/SKIPPED_BY_POLICY. The project remains a research prototype, not release-ready: independent acoustic/normative IPA adjudication with matched audio and speaker metadata, independently adjudicated Korean→Ukrainian target gold, and per-token rule adjudication remain unavailable.

## 2026-12-05 — correction: remove syllable dots only from ClippyFirst engines

The all-engine dot-only matrix recorded immediately above is superseded as a primary comparison because it erased syllable dots from external predictions as well as the two mutable ClippyFirst outputs. The corrected scoring policy removes U+002E only from **ClippyFirst Native** and **ClippyFirst Narrow v35**. It preserves dots emitted by all nine packaged external engines and normalizes gold-reference dots separately. Reference-aware scoring retains external dot counts as Exact/CER errors without letting them break phonological-context matching.

Code branch: fix/engine-aware-dot-normalization-2026-12-05 (continuation of PR #538's enrichment-aware branch). Synthetic regression fixtures are committed; full CI and the corrected 11×6 artifact are pending. Status: implementation **PARTIAL**, tests **PARTIAL pending CI**, corrected 66-cell matrix **TODO**. Do not reuse the previous all-engine dot-erasure rates or rankings. Replace the matrix only after the exact-head full benchmark artifact and Narrow v35 six-corpus summary have been inspected.


## 2026-12-05 — IPA profile update: Native/Narrow nasal distinction

The Native broad and Narrow profiles now select `[ɲ]` for two strictly scoped Hangul contexts: onset `ㄴ` before `ㅑ/ㅒ/ㅕ/ㅖ/ㅛ/ㅠ`, and coda `ㄴ` before same-word onset `ㅈ/ㅉ/ㅊ`. The phonemic layer retains `/n/`; `ㄴ + ㅣ`, other coda contexts and cross-word sequences are not generalized. Narrow retains the separate `[nj]` alternative and its own phonetic detail. External g2pK is isolated from the ClippyFirst overlay.

Profile IDs: Native broad v2; Narrow v36. See [the decision record](KOREAN-NASAL-PALATALIZATION-DECISION-2026-12-05.md) and source-register entry `SRC-UCL-KOREAN-PHONETICS-THESIS`.

**Benchmark status:** the previous six-track results measure the earlier Native/Narrow IPA profiles and must not be relabelled as v2/v36 results. Regenerate the 11-engine × 6-track matrix and the Narrow six-corpus diagnostics before publishing updated rankings.

**Scoring-policy reconciliation required:** Type 1 phonetic detail is Narrow-only; Type 2 reference notation crosswalks remain accepted alternatives; Type 3 contextual sound changes and Type 4 mergers/neutralizations are research-only pending further adjudication. Type 1 phonetic-detail normalization is now restricted to the Narrow engine; the coda `n/ɲ` family has been removed from accepted Exact scoring so the segmental distinction is preserved. Type 2 notation crosswalks remain accepted. The remaining Type 3/4 families still require a complete scorer policy pass; no revised scores are claimed.

Status: Native/Narrow implementation **PARTIAL pending exact-head CI**; scorer reconciliation **TODO**; benchmark regeneration **TODO**.

## 2026-12-05 — Narrow v36 / Native v2 supersedes prior profile rows for current evaluation

The six-track table above is historical evidence for the earlier Native/Narrow profiles; its Narrow v35 row must not be presented as a v36 result. PR #540 updates Native broad to v2 and Narrow to v36 and changes the accepted reference-aware equivalence contract: Type 1 phonetic detail is Narrow-only; Type 2 notation crosswalks remain accepted; Type 3 contextual sound changes and Type 4 mergers/neutralizations are research-only by default. The previous accepted coda n/ɲ equivalence remains removed.

The first exact-head CI exposed stale clippyfirst_narrow_v35 references in the matrix scorer and regression fixtures that still expected the earlier equivalence policy. A repair batch updates the engine ID/profile version, scorer gates and tests. Its CI runs are pending; no v36 six-track scores are claimed. Regenerate all 11 engines × six benchmark tracks and the Narrow six-corpus diagnostics only after exact-head Verify and scorer tests pass.

## 2026-12-05 — latest CI repair checkpoint

A multi-engine workflow attempt failed because the residual mismatch-analysis script still imported the removed `buildNarrowV35Records` export. The current branch changes this to `buildNarrowV36Records` and makes the mismatch report explicitly opt into research-only Type 3/4 equivalences. This is a diagnostic-only path; default ranking and Exact/CER scoring remain limited to Type 1 Narrow detail and Type 2 notation crosswalks. The Browser Extended Narrow regression's stale v35 profile expectation has also been corrected.

Current PR-head Verify run `47573614532` is queued; master-table/research corpus generation run `47573614552` completed its `generate-corpus` job successfully. Full multi-engine v36 results remain unverified; do not publish or reuse prior profile scores as v36.

## 2026-12-05 — scorer isolation regression

Added a test proving that Type 3 contextual changes remain excluded from default pair scoring while the separate residual mismatch diagnostic may opt into them explicitly. This is diagnostic evidence only and does not alter primary engine rankings. PR #540 head at this checkpoint is `8ddbbb89a4b6ad99ab684648fd56950e51017c33`; exact-head multi-engine run `47573810355`, Verify run `47573810356`, and artifact run `47573810438` are pending/queued. No v36 scores are yet certified.

## 2026-12-05 — expanded default scorer regression coverage

The reference-aware scorer tests now exercise a wider set of Type 3 contextual families and Type 4 mergers/neutralizations as rejected by default, while retaining Type 2 notation crosswalks and Narrow-only Type 1 detail. Narrow vowel-quality, unreleased-stop and Seoul aspiration-notation fixtures explicitly carry `clippyfirst_narrow_v36`; Native and external engine rows do not receive that tolerance.

Current PR #540 head observed: `ebdce53aa0250b2c0e0ea339993307211bfd7f5c`. Verify `47574892671`, Narrow Exact/CER `47574892686`, and multi-engine `47574892694` are queued/pending; no v36 scores are certified.


## 2026-12-06 — PR #540 Native v2 / Narrow v36 verification checkpoint

- Exact-head Verify `47576265503`: **PASS** — Python regression/data integrity; Browser 1,772/1,772; Browser build; public pages; redistribution rights gate; clean-wheel v36 installation. NIKL metadata-only inventory skipped by policy.
- Narrow Exact/CER `47576265531`: **PASS** — schema v6, Narrow v36. UGTPHON 2,702 scored / 2,703 eligible, 197 exact, CER 23.6498%; SIGMORPHON 998 / 999, 0 exact, CER 22.8801%; zero engine errors. Artifact `15955954595` inspected.
- External UGTPHON, paired Native/g2pK, morphology consensus, morphology adapter smoke, and exhaustive test-case extraction: **PASS** (runs `47576265497`, `47576265496`, `47576265511`, `47576265498`, `47576265552`). Morphology boundary agreement is diagnostic, not gold.
- Full 11-engine × six-track matrix `47576265505`: **IN_PROGRESS**. The standard-vs-Extended-IPA report is not the aggregate matrix. Final rankings remain TODO until all 66 cells, engine identities, denominators, Exact and CER are validated from the aggregate artifact.
- Type 1 remains Narrow-only; Type 2 notation crosswalks remain accepted; Type 3/4 remain research-only by default. Coda `ㄴ → [ɲ]` before affricates remains evidence-limited pending direct matched acoustic/token evidence. Ukrainian target mapping is unchanged.


## 2026-12-06 — prediction-only Type 1 IPA normalization correction

The Type 1 scoring allowance is one-sided. Only the captured prediction/sample from a declared ClippyFirst Narrow engine may have the approved vowel-quality, unreleased-coda and Seoul lax-/s/ notation detail simplified. Gold IPA is never passed through those Type 1 transformations; its diacritics remain significant. Native and packaged external engines do not receive this allowance. No runtime engine files are changed by this correction; the separate Native v2 / Narrow v36 `n/ɲ` implementation remains intact.

Regression contract: prediction `[a̠]` against gold `[a]` may be accepted for Narrow, while prediction `[a]` against gold `[a̠]` must remain a mismatch; equivalent directional checks cover `[k̚]` and the documented `[sʰ]` notation. Focused and exact-head CI evidence is pending for scorer commit `d77bb1c100a0d12849f9bc1166526c9151d43b25` plus test commit `dc4da3ff44d34c69464caf42fbe76e23e723a116`. Status: implementation **PARTIAL pending exact-head CI**; regenerated 11×6 matrix **TODO**. Prior symmetric gold/prediction Type 1 scores are superseded and must not be reported as valid.


## 2026-12-06 — prediction-only Type 1 normalization: exact-head QA

Final tested PR #540 head `2446a777a10b2e9b4ef3fd00727a700457e46cbb` passes exact-head Verify [47628238453](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628238453): Browser 1,773/1,773; Python regression/data integrity; clean wheel/v36 installation; source redistribution rights; public-page build and generated-page verification all PASS. Master-table and strict corpus generation [47628238459](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628238459) also PASS. NIKL metadata-only inventory was skipped by policy.

A first attempt exposed stale symmetric assumptions in three engine-matrix test cases; the tests were corrected to retain the original gold identity and exercise prediction-side detail. The final exact-head Verify passes. The 11-engine × six-track matrix [47628238628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628238628), Narrow primary Exact/CER [47628245678](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628245678), and exhaustive test-case extraction [47628245614](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628245614) are still in progress at this checkpoint. No new 66-cell scores are claimed. The one-sided Type 1 implementation and core Verify gates are **DONE_VERIFIED**; final six-track matrix impact remains **PARTIAL** pending aggregate artifact inspection.


## 2026-12-06 — Narrow v36 strict benchmark and exhaustive register artifacts

- Narrow primary Exact/CER run [47628245678](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628245678): **PASS**, artifact `15978512075` inspected. UGTPHON 197/2,702 Exact (7.29%), CER 23.6498%; SIGMORPHON 0/998 Exact, CER 22.8801%; zero engine errors. These strict primary metrics are separate from all diagnostics.
- Exhaustive test-case extraction [47628245614](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628245614): **PASS**, artifact `15978289389` inspected. 740 lexical-base rows, 7,511 lexical-test links, 55,162 Hangul literal candidates, 50,886 source-line records and 10,722 assertion/classification rows; every classification row remains marked for manual review, and no observed result was inferred.
- Final-head 11-engine × six-track matrix [47628238628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628238628) remains **IN_PROGRESS**. The paired standard/Extended IPA artifact does not substitute for the aggregate 66-cell matrix. Do not publish rankings until aggregate artifact validation completes.


## 2026-12-06 correction — all shared diagnostics preserve gold diacritics

The first correction covered only `reference_aware_ipa_scoring.mjs`; an audit of the legacy shared normalizer found that `benchmark_ugtphon_ko.py`, `benchmark_multi_engine_ko.py` and `benchmark_native_vs_g2pk_ko.py` also stripped selected quality marks from both predictions and gold. These call sites are now one-sided: approved selected quality marks may be removed from captured prediction samples, while gold references preserve them. The broad-candidate diagnostic now has an explicit prediction-only diacritic-removal option. Strict Narrow Exact/CER and dot-only metrics remain separate and do not inherit this allowance. No engine runtime source is modified.

New directional regressions exercise shared scoring, broad-candidate scoring and Native/g2pk pairing. The new exact-head Verify and corrected 11×6 matrix are pending; earlier matrix runs before this legacy-normalizer correction are superseded. Status: code **PARTIAL pending exact-head CI and aggregate artifact**.


## 2026-12-06 — broad-candidate v3 uses prediction-only normalization

The broad-candidate profile previously transformed both prediction and gold, including collapsing palatal nasal `ɲ`, lateral distinctions and aspiration. It now applies the profile only to prediction samples; gold alternatives are preserved after NFC only. `reference_feature_loss_counts` is empty by design. The profile metadata explicitly declares prediction-only application and NFC-only gold; `BROAD_CANDIDATE_BENCHMARK_VERSION` is now 3 and the aggregate multi-engine diagnostic version is v7. Directional tests verify `ɲ` prediction → `n` gold may match in this research-only diagnostic, but `n` prediction → `ɲ` gold does not. The strict/shared/reference-aware contracts remain separate.

Latest scoring code head `b3ba6a58667db99e6ee4fa87b0655067e7938e98`; exact-head Verify and corrected 11×6 aggregate matrix are pending. Prior matrix runs predate this correction and are superseded.


## 2026-12-06 — browser evaluator and Narrow shared diagnostic policy

The browser evaluator and Narrow shared-normalized diagnostic are now aligned with the Python one-sided contract. `normalizeIpa` preserves selected marks by default; only prediction call sites opt into removal. `normalizeIpaNarrow` remains strict NFC-only. Browser broad-candidate scoring applies its profile to predictions only and preserves gold alternatives after NFC. The Narrow shared-normalized diagnostic uses prediction-only quality-mark normalization. Cross-runtime tests now compare both prediction and gold-preserving modes.

Latest exact-head Verify and corrected 11×6 matrix are queued on code head `469bfb8c2422c5b0b80bdb0a47674a26aa62a602`. The previous 11×6 runs predate the complete shared/browser correction and are superseded; K-SPAN download availability remains the known external blocker.


## 2026-12-06 tie-bar directionality correction

Affricate tie bars were also removed symmetrically by the legacy normalizers. They are now preserved on gold/reference paths and may be removed only from captured prediction samples. This applies to Python, browser, Narrow shared-normalized, multi-engine, paired Native/g2pk and reference-aware scoring. Strict Narrow Exact/CER preserves tie bars. Reference-aware strict_exact also preserves them; the diagnostic prediction path records `affricate_tie_bar_notation` when it removes one. Directional tests cover both comparison directions.

Normalization contract: `multi-engine-prediction-only-diacritic-normalization-v3`; broad-candidate benchmark v3; aggregate multi-engine diagnostic v7. Exact-head Verify and corrected matrix are queued on `2b0d9fbf4a4386e65ed6df4fc000b8610b287ea8`. K-SPAN API 403 / institutional fallback DNS failure remains the external blocker for six-track completion.


## 2026-12-06 final expanded QA checkpoint

Final scoring/test code head `2b0d9fbf4a4386e65ed6df4fc000b8610b287ea8`; docs-only PR head `cdae2b60d3c0100ee36f20e9a8a97766673a0763`. Exact-head Verify runs `47630500607` and `47630503615`, corrected 11×6 matrix `47630503616`, external UGTPHON `47630503745`, paired Native/g2pk `47630503609` and exhaustive register extraction `47630503667` are all **QUEUED**. Earlier Verify PASS predates the final browser/shared/tie-bar changes and is not final-head evidence. Earlier matrix run `47628238628` failed K-SPAN download (HTTP 403; institutional mirror DNS failure); intermediate run `47629494939` failed stale browser/Python parity tests which have since been corrected. No current 66-cell matrix is certified. Acceptance requires final-head Verify PASS, official K-SPAN source retrieval/hash verification, successful six-track run and aggregate artifact inspection.


## 2026-12-06 — post-CI test repair and exact-head queue

The browser regression on the intermediate evaluator head exposed one stale assertion that still expected the old symmetric quality-mark removal. The assertion was corrected: prediction `a` against gold `a̠` is now a mismatch, and the selected mark remains visible in the gold-side normalized reference. This is a test expectation correction, not a change to scoring or engine behavior. The unified normalization contract is v3 and covers prediction-only removal of the selected quality marks and affricate tie bars; gold preserves all present marks/tie bars. Strict Narrow Exact/CER remains NFC-only.

Code/test head: `f92978f5549869557be29da8997da1bcfc66b900`. The earlier failing Narrow test was run `47630183703` (19/20 browser tests; only the stale symmetric-expectation assertion failed). The fix is in `b2d8352828acfb4da07a70d3b0f98e3c6d55b12e`; the Narrow shared diagnostic metadata was aligned to v3 in `f92978f5549869557be29da8997da1bcfc66b900`.

Exact-head CI for the latest code is not yet complete: Verify push `47630718185` is queued; Verify PR `47630722051` is queued; multi-engine matrix push `47630718202` is pending; Narrow primary Exact/CER push `47630718194` is pending. Duplicate PR-triggered matrix/Narrow runs `47630722042` and `47630722063` were cancelled while the push-triggered counterparts remain pending. No current 11×6 scores or ranking are certified. The previously observed K-SPAN v2.1 retrieval failure remains: pinned Dataverse API HTTP 403 and institutional mirror DNS failure; no substitute data is permitted.


## 2026-12-06 — full Browser regression audit after gold-side protection

An intermediate Browser Verify (`47630440993`, code head before the final test-only corrections) completed Python regression/data integrity and clean wheel installation successfully, but Browser regression exposed seven stale expectations in legacy tests. These were not reasons to relax the scoring contract. The tests were corrected to match the implementation:

- U+031D is represented by `a̝` in the gold-preservation assertion (not `a̠`).
- `normalizeIpa` defaults to preserving affricate tie bars; tests now opt into tie-bar removal only for prediction-side diagnostics.
- Broad-candidate helper tests explicitly request selected-diacritic removal when modelling predictions; default helper calls preserve those marks.
- Broad-candidate gold feature-loss totals are expected to be empty; prediction feature loss remains separately exposed.
- The expected broad-candidate exact uplift is now 1 rather than 2 because gold no longer receives the broad profile.
- The browser report's numeric broad-candidate version expectation is v3.

Test corrections are in `0a98f85c8ba77de188a3c6845649e5778a0b5de7`, `76130828b4d3712cca0aa2db8ec9752d10813bf9`, and `ec18765beeab04e3ec02900b75eac54677375c0c`. Latest code/test head is `ec18765beeab04e3ec02900b75eac54677375c0c`; the unified prediction-only mark contract is v3. Exact-head Verify push `47631241170` and PR `47631246694` are queued; Narrow primary Exact/CER `47631246757` and multi-engine matrix `47631246806` are pending. No current 11×6 result is certified until those runs complete and the aggregate artifact is inspected. Python regression and clean-wheel success on the intermediate head are not represented as final-head verification.


## 2026-12-06 — latest regression fixtures and final queued head

One additional directional assertion now verifies the exact broad-candidate record: prediction is `saːk͈ʌn`, gold remains `ˈsʰa̠ːk͈ʌn`, and the aggregate gold feature-loss map is empty. This guards against a future implementation silently normalizing the reference while still producing a plausible aggregate. Latest scoring implementation head remains `f92978f5549869557be29da8997da1bcfc66b900`; latest test head is `8e9459402412848c97aa1964259ff30b297c3c71`.

Exact-head runs for the latest test head are still waiting for GitHub Actions: Verify push `47631355059` and PR `47631358604` are queued; Narrow primary Exact/CER `47631358623` is queued; multi-engine matrix `47631358615` is pending. The run on the immediately preceding test head (`ec18765beeab04e3ec02900b75eac54677375c0c`) also remains queued. Do not infer success from the older intermediate Verify that passed Python and wheel checks but failed seven stale Browser expectations; those tests have been updated but the latest run has not yet executed. No final 11×6 matrix, rank or corrected Exact/CER headline is available until current Actions finish and artifacts are inspected.


## 2026-12-06 — corrected Native v2 / Narrow v36 11 × 6 dot-only matrix (verified aggregate)

The corrected full matrix completed successfully on workflow run [47666547070](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47666547070), artifact **15995975196** (`multi-engine-korean-ipa-diagnostic`). The artifact ZIP was downloaded and inspected. It contains the aggregate summary, six-corpus Narrow v36 summary, aggregate-only reference-aware mismatch diagnostic, and source SHA-256 manifest; no token-level predictions, IPA rows, row IDs or occurrence ledgers were uploaded.

The artifact's `dotless_engine_matrix` validates exactly **11 engines × 6 tracks = 66 cells**. Track order and eligible denominators: UGTPHON (2,703), SIGMORPHON (999), Seoul Corpus SLR113 (1,000), K-SPAN Modern (1,000), K-SPAN Conservative (1,000), IPA-Dict Korean (946). All ten baseline-engine reports have zero engine errors on all six tracks. Narrow v36 is joined to each same occurrence cohort; the summary builder rejects denominator or IPA-Dict filter mismatches.

**Scoring contract:** `engine-owned-prediction-only-syllable-dot-v2`. Apply NFC and remove literal U+002E only from `clippyfirst_native` and `clippyfirst_narrow_v36` predictions. Preserve exact U+002E positions in all nine packaged external-engine predictions and in every gold alternative. No gold-side dot, diacritic, tie-bar, aspiration, length, tone or segment normalization is applied. The table reports exact matches / scored occurrences (Exact rate) and CER, each computed on that engine's scored occurrences; denominators therefore vary where an engine abstains.

| Engine | UGTPHON (n=2,703) | SIGMORPHON (n=999) | Seoul SLR113 (n=1,000) | K-SPAN Modern (n=1,000) | K-SPAN Conservative (n=1,000) | IPA-Dict (n=946) |
|---|---:|---:|---:|---:|---:|---:|
| **ClippyFirst Native v2** | 90/2702 (3.33%) · 28.53% | 28/998 (2.81%) · 29.87% | 140/966 (14.49%) · 40.42% | 134/994 (13.48%) · 23.34% | 114/993 (11.48%) · 23.12% | 22/943 (2.33%) · 29.13% |
| g2pk 0.9.4 | 36/2703 (1.33%) · 39.40% | 0/999 (0.00%) · 40.14% | 114/1000 (11.40%) · 63.48% | 2/1000 (0.20%) · 46.23% | 3/1000 (0.30%) · 43.89% | 2/946 (0.21%) · 39.54% |
| g2p_ko 1.0.0 | 36/2703 (1.33%) · 39.52% | 0/999 (0.00%) · 40.06% | 114/1000 (11.40%) · 63.46% | 2/1000 (0.20%) · 46.26% | 3/1000 (0.30%) · 43.89% | 2/945 (0.21%) · 39.52% |
| KoG2P 2019 | 86/2703 (3.18%) · 36.41% | 14/999 (1.40%) · 37.34% | 212/1000 (21.20%) · 32.02% | 371/1000 (37.10%) · 10.23% | 307/1000 (30.70%) · 10.91% | 12/946 (1.27%) · 38.26% |
| hama 1.7.0 | 47/2703 (1.74%) · 39.69% | 7/999 (0.70%) · 39.69% | 144/1000 (14.40%) · 43.01% | 81/1000 (8.10%) · 23.96% | 75/1000 (7.50%) · 24.02% | 9/946 (0.95%) · 41.28% |
| kokorog2p 0.9.15 | 75/2703 (2.77%) · 42.17% | 8/999 (0.80%) · 44.54% | 167/1000 (16.70%) · 36.55% | 290/1000 (29.00%) · 19.50% | 249/1000 (24.90%) · 19.63% | 8/946 (0.85%) · 43.77% |
| KoG2Padvanced 2022 | 36/2703 (1.33%) · 39.72% | 0/999 (0.00%) · 40.25% | 114/1000 (11.40%) · 62.44% | 2/1000 (0.20%) · 47.06% | 3/1000 (0.30%) · 45.38% | 2/946 (0.21%) · 39.35% |
| hangul_to_ipa 2026 | 69/2703 (2.55%) · 40.66% | 16/999 (1.60%) · 43.84% | 18/1000 (1.80%) · 51.61% | 98/1000 (9.80%) · 30.65% | 92/1000 (9.20%) · 30.62% | 10/946 (1.06%) · 43.81% |
| eSpeak NG Korean | 56/2703 (2.07%) · 47.49% | 7/999 (0.70%) · 52.54% | 55/1000 (5.50%) · 60.65% | 18/1000 (1.80%) · 45.03% | 20/1000 (2.00%) · 44.00% | 8/946 (0.85%) · 53.18% |
| phonemize 2.0.1 | 64/2703 (2.37%) · 32.43% | 18/999 (1.80%) · 33.92% | 140/1000 (14.00%) · 42.41% | 127/1000 (12.70%) · 24.64% | 103/1000 (10.30%) · 24.86% | 12/946 (1.27%) · 32.86% |
| **ClippyFirst Narrow v36** | 1849/2702 (68.43%) · 3.90% | 580/998 (58.12%) · 6.61% | 6/966 (0.62%) · 72.96% | 6/994 (0.60%) · 56.19% | 6/993 (0.60%) · 53.46% | 552/943 (58.54%) · 4.64% |

**Interpretation and caveats**
- The best strict dot-only Exact/CER compatibility varies by reference track. Narrow v36 leads UGTPHON, SIGMORPHON and IPA-Dict; KoG2P 2019 leads Seoul and both K-SPAN tracks. Native is distinct from Narrow and must not be merged with it.
- Seoul gold is phonemic word-level IPA, not narrow phonetic gold. Narrow's low literal Exact and higher CER on Seoul/K-SPAN therefore measure strict representation compatibility, not independently adjudicated acoustic accuracy.
- K-SPAN v2.1 was retrieved successfully in this run and both source files passed their pinned checksums. The source still carries a material key-vs-WorldBet discrepancy warning: 22,843 rows (Modern 13,078; Conservative 9,765). Scoring uses the source's `ModernPhon`/`ConservativePhon` fields; parallel key fields remain an independent cross-check and do not override them.
- K-SPAN Modern and Conservative are two profiles of one corpus, not independent corpora. IPA-Dict Korean is Wiktionary-derived and not independent of SIGMORPHON; orthographic overlap was excluded. IPA-Dict's final eligible cohort is 946 after single-reference and overlap filters.
- This is source-side IPA Exact/CER only. It does not measure Ukrainian target orthography accuracy, rule accuracy against independently adjudicated rule labels, or independent acoustic truth.

**Exact-head reconciliation:** the artifact-producing run used code/test head `fd3cb5fb36c61cb406dea9761b35f980c5f7a78b`. Comparing it with the current branch head `8a725f03236bc1461f12aac449e819797051d933` shows only two later changes: the explicit `remove_dots=False` argument in the separate UGTPHON surface-retrieval diagnostic and handoff documentation. The 11×6 scoring paths, corpus preparation, Narrow v36 scorer and aggregate builder are unchanged. Latest-head Verify [47667230966](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47667230966), Narrow Exact/CER [47667230940](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47667230940), master table/research corpus [47667224992](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47667224992), and companion diagnostics all passed. A redundant latest-head multi-engine rerun [47667230952](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47667230952) is running; the already-inspected artifact is valid for the unchanged 11×6 scoring paths.

**Task ledger:** DONE_VERIFIED — prediction-only syllable-dot policy; immutable gold dot/diacritic/tie-bar handling; 11×6 aggregate with all 66 cells; six-corpus Narrow v36 dot-only row; schema/cohort/denominator validation; latest-head Verify. PARTIAL — redundant exact-head matrix rerun is still running. BLOCKED — independent matched-audio adjudication and independently adjudicated Korean→Ukrainian target gold are not present; the K-SPAN key/WorldBet semantic discrepancy remains a documented source limitation. Repository remains a research prototype, not release-ready.


---

## Exact-head six-corpus Alternative-aware Exact matrix — 2026-12-06

**DONE_VERIFIED:** [run 47684211050](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47684211050), exact benchmark head `b313bfe4f05f60cec2a944a61a779b7a84a841d9`, completed successfully. The primary multi-engine job completed all 26 substantive steps. Artifact `16003449243` (`multi-engine-korean-ipa-diagnostic`, SHA-256 `7b2da74c85a62e1f9c86fddb794686f6a307593406c26dcd64c32a395e3ec57b`) was downloaded and inspected. It contains all six reference-aware tracks and all eleven engines (66 cells).

The canonical reader-facing table, with exact numerators/denominators and CER alongside each Exact rate, is [SIX-CORPUS-ALTERNATIVE-AWARE-EXACT-MATRIX-2026-12-06.md](SIX-CORPUS-ALTERNATIVE-AWARE-EXACT-MATRIX-2026-12-06.md). Do not conflate this primary Alternative-aware Exact with strict-only, dot-only, shared-normalized, Broad sensitivity, or set-valued oracle metrics.

The scorer contract now preserves strict Exact as a floor: profile-aware accepted alternatives add matches but cannot remove strict identity. Prediction-side tie-bar handling is tested against immutable gold-side tie bars. Optional ByT5 and CharsiuG2P jobs were SKIPPED, not passed. Seoul is phonemic rather than narrow phonetic gold; K-SPAN remains subject to the recorded key/WorldBet integrity warning. Ukrainian target adaptation and independent narrow acoustic adjudication remain outside this benchmark.

## 2026-12-07 correction — source-reference alternatives (PARTIAL)

The prior six-corpus matrix is historical, not the final all-alternatives result. The corrected implementation retains all source-listed IPA-Dict variants (CI expects 54 sampled multi-pronunciation tokens and excludes none) and adds only the 52 SIGMORPHON optional first-syllable-length variants verified against pinned WikiPron/Wiktionary evidence (39 ɘː-lineage entries plus 13 headword-audited entries). The primary source form remains immutable and secondary accepted forms are separately counted.

The scorer applies the same complete accepted-reference set to every engine occurrence: all 10 packaged baseline engines plus Native/Narrow policy handling, including ClippyFirst Narrow v36. Only Native/Narrow prediction syllable dots are removed; external prediction dots and all gold dots remain unchanged. Strict primary-reference Exact remains separate from Alternative-aware Exact.

Evidence on the expanded 52-form code head `a21684994acf016a83e911c3e12bfa167de161c3`:
- Verify workflow [47709798584](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47709798584): PASS (Python regression/data integrity, clean wheel install, browser regression/build); NIKL metadata-only inventory skipped by policy.
- Earlier Narrow workflow [47709803171](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47709803171): PASS for 39 + 11. Expanded Narrow workflow [47710947956](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47710947956): FAIL on the newly added ɛ/ɛ̝ adapter boundary; corrected in current code, rerun [47711286467](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47711286467) is in progress.
- Exhaustive register extraction [47709803300](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47709803300): PASS.
- First corrected 11×6 run [47709803222](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47709803222): cancelled. Run [47709010066](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47709010066): failed at aggregate metadata validation because the Narrow report still described IPA-Dict as single-reference. This is fixed in the current code. Latest 11×6 run [47711286463](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47711286463): pending behind an older non-cancelling benchmark; no corrected percentages may be claimed until its artifact is available.

Acceptance criterion remains a successful 11-engine × 6-track artifact with 66 cells, each scored against every accepted source reference, plus the strict-primary secondary audit. Do not reuse the old score table as the corrected result.


---

## 2026-12-08 — completed six-corpus Native/Narrow Soft coverage and five-stage symmetric matrices

**DONE_VERIFIED:** exact-head multi-engine workflow [48033959247](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48033959247) completed SUCCESS on benchmark code head `8eca6d7193526a620a654406caa3673d0ef697ea`. Its primary job completed all 27 substantive steps. Downloaded artifact `multi-engine-korean-ipa-diagnostic`, ID `16159420865`, SHA-256 `74d8d4e6e570bedb248a2d3e7accd95116f56c9970875893118d93a32e90a734`.

### Soft candidate availability (not pronunciation accuracy)

Both Native Soft and Narrow v36 Soft achieved 100% candidate-output availability on all six tracks; Narrow Soft token availability was 100% on every track; engine errors = 0; the artifact explicitly sets `accuracy_claim=false`.

| Track | Eligible syllables | Native Soft rule-resolved | Native Soft fallback | Narrow v36 Soft fallback |
|---|---:|---:|---:|---:|
| UGTPHON | 8,546 | 8,544 | 2 | 2 |
| SIGMORPHON | 2,691 | 2,689 | 2 | 2 |
| Seoul Corpus SLR113 | 2,347 | 2,276 | 71 | 71 |
| K-SPAN Modern | 3,289 | 3,277 | 12 | 12 |
| K-SPAN Conservative | 3,231 | 3,217 | 14 | 14 |
| IPA-Dict Korean | 3,504 | 3,494 | 10 | 10 |
| **Total** | **23,608** | **23,497** | **111** | **111** |

Both modes emit candidates for all 23,608 eligible syllables. Aggregate fallback share is 111/23,608 = 0.4702%; Seoul contributes 71 fallback syllables and remains a material low-confidence stratum. Fallback availability is not source-resolved coverage, not pronunciation accuracy, and not a basis for inventing new phonological rules.

### Five-stage symmetric normalization matrix artifact

The same artifact includes `five-stage-symmetric-normalization-matrices.json` and `.md`: exactly five matrices × 11 engines × 6 tracks = 330 cell-stage results, with 66 cells in each stage and complete engine/track order.

1. `phonetic_distinctions_preserved`: NFD + canonical g→ɡ only.
2. `remove_periods`: additionally remove periods symmetrically from predictions and all source-listed gold alternatives.
3. `remove_four_quality_diacritics`: additionally remove U+031D, U+0339, U+031E and U+0320 symmetrically.
4. `remove_affricate_tie_bars`: additionally remove U+0361 and U+035C symmetrically.
5. `remove_whitespace`: additionally remove Unicode whitespace symmetrically.

Stages 2–5 are diagnostic-only and erase serialization/phonetic distinctions; they never replace primary reference-aware Exact/CER. The ZIP also contains the six-corpus Narrow v36 summary, aggregate-only mismatch diagnostic and pinned source checksums.

**Evidence limits remain:** Seoul is phonemic rather than narrow phonetic gold; K-SPAN Modern/Conservative are two tracks from one source and its key-vs-WorldBet integrity warning remains 22,843 mismatches; IPA-Dict is Wiktionary-derived and not independent of SIGMORPHON. Optional CharsiuG2P/ByT5 inference and dependent pairing were SKIPPED, not passed. Independent matched-audio narrow adjudication remains BLOCKED; Ukrainian IPA-to-orthography validation remains DEFERRED. Narrow v36 remains `target_compatible=false`.

PR #545 remains OPEN/DRAFT, stacked on OPEN/DRAFT PR #544. No merge or release was performed. Repository remains a research-stage partial prototype, not release-ready.
