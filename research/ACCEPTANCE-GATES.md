# Current acceptance checkpoint — 2026-12-29

**Current mainline implementation/test commit:** c4ac53902270ee430d0e540c3cb68a8ba24912ab.  
**Merged change:** PR [#600](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/600), squash-merged from fix/native-narrow-functional-parity-2026-12-29.  
**PR acceptance:** Tests [52620760912](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760912), Verify [52620760984](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760984), Browser G2P [52620760943](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760943), responsive review [52620761009](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620761009) and Narrow primary Exact/CER [52620760911](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760911) PASS.  
**Post-merge mainline acceptance:** Tests [52621207589](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207589), Verify [52621207784](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207784), Pages/live practical-mode smoke [52621207763](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207763), responsive review [52621207652](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207652) and Browser G2P [52621209875](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621209875) PASS. NIKL metadata-only inventory SKIPPED by policy.
**Latest verified mainline baseline at start of the 2026-12-21 adapter audit:** `02f5ccd0fbd4611227b3dca72ddf006deffd5df8` (historical baseline; not the current implementation/test head).
**Documentation continuation:** current updates are recorded in the top of [ROADMAP](ROADMAP.md) and the [repository audit](../docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md).

| Gate | Status | Evidence / remaining acceptance |
|---|---|---|
| Native/Narrow shared detailed-analysis UI | DONE_VERIFIED | Shared input/structural analysis, Strict/Soft controls and diagnostics; profile-specific IPA traces and mapping inventories; Narrow alternatives use the typed target adapter; unresolved/provisional/Soft fallback states remain distinct and fail closed. |
| Native/Narrow Python API parity | DONE_VERIFIED | JSON request schema exposes ipa_level=broad (default) or narrow; the endpoint passes the selection into the shared transliterate_korean pipeline. Tests cover Broad default, Narrow v36, Narrow Soft, g2pK rejection, profile-independent decomposition and OpenAPI request-body schema. |
| Native/Narrow CLI and batch parity | DONE_VERIFIED | Single-input and TXT/CSV/XLSX batch entry points preserve the selected profile; TXT batch regression checks Narrow v36 metadata in serialized result_json. |
| Profile-independent structural decomposition | DONE_VERIFIED | CLI and API accept Narrow for decompose without applying an IPA profile; both call the same canonical Hangul structural analyzer. |
| Narrow browser coverage diagnostics | DONE_VERIFIED | Narrow displays candidate availability and fallback-syllable count from its own layer, explicitly labelled as availability rather than accuracy; Native coverage metrics remain profile-specific. |
| Exact-head Native/Narrow parity verification | DONE_VERIFIED | PR Tests/Verify and post-merge Tests [52621207589](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207589), Verify [52621207784](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207784), Pages/live smoke [52621207763](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207763), responsive review [52621207652](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207652) and Browser G2P [52621209875](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621209875) PASS. PR matrix includes Python 3.11/3.12/3.13; NIKL metadata-only inventory SKIPPED by policy. |
| Narrow v36 target adapter | DONE_VERIFIED | `target_compatible=true` for 57 selected phones/sequences; 111 rows in the registry (83 `model-selected`, 28 `provisional`); 36,811-input cross-runtime parity inventory. Source phonology remains `partial-research-only`. |
| K-SPAN 2.1 Key→WorldBet mapping table | DONE_VERIFIED | Official `kspan_doc.pdf` Table 1 fully asserted by regression test; all defined keystroke symbols map to their documented WorldBet strings. |
| K-SPAN source parallel-field integrity | PARTIAL / SOURCE-DATA-WARN | 22,843 mismatches (Modern 13,078; Conservative 9,765) persist after verifying the complete published mapping. Dominant signatures cluster in vowel/neutralization families; their source-stage interpretation is unresolved. Need independent source revision or author clarification; never overwrite source WorldBet fields with Key-derived forms. |
| Six-corpus Narrow v36 sampled summary | DONE_VERIFIED | Aggregate artifact in [run 50690401140](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50690401140): UGTPHON, SIGMORPHON, Seoul SLR113, K-SPAN Modern, K-SPAN Conservative and IPA-Dict Korean. K-SPAN reference-aware Exact/CER: Modern 12.07%/24.26%, Conservative 13.60%/24.62%; source layers are not independently adjudicated. |
| Software tests, build, wheel and deployment | DONE_VERIFIED | PR Tests [52620760912](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760912), PR Verify [52620760984](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760984), post-merge Tests [52621207589](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207589), Verify [52621207784](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207784), Pages/live smoke [52621207763](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207763), responsive review [52621207652](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207652) and Browser G2P [52621209875](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621209875) all passed. |
| Independent Korean broad/narrow IPA/audio adjudication | BLOCKED | Qualified independent reviewers, rights-cleared matched audio or aligned annotations, documented protocol and reviewer agreement required. |
| Ukrainian target accuracy / reader evaluation | TODO / EVIDENCE-LIMITED | Independent target references, held-out scoring and reviewer/reader agreement required. |
| Required status checks on main | BLOCKED — repository administration | Owner must configure branch protection/rulesets and verify enforcement; no external settings were changed. |
| Clean CI retrieval of K-SPAN original source | BLOCKED_EXTERNAL_SOURCE | Dataverse original-format endpoint returns HTTP 403 in current retrieval attempts; institutional mirror DNS fails. Existing source-pinned benchmark artifact is retained; no unverifiable source substitution. |
| ByT5/Charsiu inference | DEFERRED | Optional inference jobs disabled by policy. |
| Vite chunk splitting | DEFERRED | No constrained-device evidence of a material bottleneck. |

**Interpretation:** the six-corpus sampled benchmark is a verified aggregate result, not an independently adjudicated pronunciation standard. K-SPAN source-field discrepancies remain visible; Narrow source phonology remains `partial-research-only`; `target_compatible=true` applies only to its selected IPA target inventory, not measured Ukrainian accuracy. Historical checkpoints below remain archival and apply only to their named commits.

**Readiness:** Native/Narrow application feature parity is merged and post-merge software-verified. The project remains an evidence-scoped research prototype: independent source-phonology/audio adjudication and measured Ukrainian target accuracy are separate evidence tasks, not software-parity blockers.

---

# Acceptance gates

## Current acceptance status — methodology/adapter reconciliation (2026-12-21)

- **Latest verified mainline baseline at start of this audit:** `02f5ccd0fbd4611227b3dca72ddf006deffd5df8`.
- **Baseline:** main started at `02f5ccd0fbd4611227b3dca72ddf006deffd5df8`; PR [#599](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/599) merged as `045ecce9ab834bec78926a2e66d6c8dc7f13d3be`.
- **Narrow v36 target adapter:** `target_compatible=true` for 57 selected phones/sequences through 28 profile overrides and 29 inherited shared mappings; 83 rows are `model-selected`, 28 remain `provisional`.
- **Registry totals:** 111 rows in the Narrow v36 registry (83 `model-selected`, 28 `provisional`); provisional rows remain candidate-only.
- **Cross-runtime parity inventory:** 36,811 IPA inputs in the established parity fixture set; the current exact-head PR checks include Browser/Python adapter regressions.
- **Source profile boundary:** Narrow v36 remains `partial-research-only`; software adapter acceptance does not mean measured Ukrainian target accuracy or independent acoustic accuracy.
- **Current aspiration:** shared/default and Narrow [sʰ]→`с'`; shared [ɕʰ]→`ш`, Narrow [ɕʰ]→`с'ь`.
- **Current fortition:** selected targets use project doubling `кк тт пп сс чч`; it is not a claim of phonetic gemination. Alveolo-palatal affricates use [t͡ɕ]→ч, [t͡ɕ͈]→чч, [t͡ɕʰ]→ч'.
- **Methodology:** [il.k͈o]→`ілкко`; complex coda rows, profile-specific vowels, qualified palatalization and Narrow-scoped ㅎ approximations match the implementation.
- **Current paired benchmark:** run [50690401140](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50690401140) provides current Broad/Phonemic/Narrow primary Exact/CER for UGTPHON and SIGMORPHON. Standard Broad and Extended Broad are identical by contract.
- **Historical 11×6:** remains the 2026-12-07 snapshot; it is not represented as current engine performance.
- **External block:** supplemental Seoul/K-SPAN/IPA-Dict Narrow matrix is `BLOCKED_EXTERNAL_SOURCE`; K-SPAN v2.1 canonical endpoints returned HTTP 403 and the institutional mirror failed DNS. No six-corpus Narrow scores were produced.
- **Verification — DONE_VERIFIED:** exact-head Tests/Verify [50751768900](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50751768900) passed on code/test head `cfa71770c5b3a97e7c659d8f27b6e9e7e06e3985` (Python, Browser release gate, generated pages, Playwright, clean wheel and Native/shared [sʰ] distinction regression). Responsive review [50750210493](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50750210493), paired benchmark [50690401140](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50690401140) and master/research artifacts [50750210524](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50750210524) passed.
- **Release — DONE_VERIFIED:** PR #599 merged as `045ecce9ab834bec78926a2e66d6c8dc7f13d3be`; post-merge Tests/Verify [50754210356](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210356), visual review [50754210350](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210350), research artifacts [50754210354](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210354) and Pages deployment/live practical-mode smoke [50754210338](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210338) passed. Supplemental open-corpus multi-engine run [50754210347](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210347) is still in progress; prior current-code evidence records K-SPAN HTTP 403 and mirror DNS failure.

---

---

# Acceptance gates

## Historical acceptance status — comprehensive audit (2026-12-14; superseded)

- **Latest verified mainline baseline at audit start:** `c9f4327b239cc20836f0c6db34c6327f8924b13e`; PR #587 merge commit: `4806c0ba7f6d280ab76af115f5ece71d690ee628`.
- **Runtime contract:** practical conversion uses browser g2pK. Detailed analysis selects Native broad v2 or Narrow v36. The active morphology policies are Strict and Soft; Super-soft is retired.
- **Narrow v36 target adapter — DONE_VERIFIED:** 111 rows (83 `model-selected`, 28 `provisional`); all 57 selected phones/sequences are covered by 28 profile overrides and 29 inherited shared correspondences. Exact profile key: `clippyfirst-korean-narrow-contextual-allophones-v36@36:narrow`.
- **Adapter status:** `target_compatible=true` records selected-inventory target coverage; the source-phonology profile remains `partial-research-only`. Provisional mappings remain candidate-only.
- **Cross-runtime parity:** 36,811 IPA inputs have passed the Python/Browser parity suite; this verifies deterministic implementation parity, not independent phonetic accuracy.
- **Project acceptance:** source/decision provenance, stable mapping IDs, explicit statuses, finite inventory coverage, generated-data integrity, Python/Browser parity over 36,811 IPA inputs, regression tests, exact profile/version guards and fail-closed handling.
- **Current audit — DONE_VERIFIED and merged:** PR #587 is in main commit `4806c0ba7f6d280ab76af115f5ece71d690ee628`. Post-merge Tests [49277173977](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173977), Verify [49277173846](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173846), Pages/live-browser deployment [49277173878](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173878), visual review [49277173876](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173876), Narrow Exact/CER [49277173920](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173920), core multi-engine [49277173990](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173990) and MFA [49277173907](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173907) passed. The supplemental six-corpus Narrow matrix remains `BLOCKED_EXTERNAL_SOURCE`; NIKL metadata-only, ByT5 and CharsiuG2P remained SKIPPED by policy.
- **Repository protection:** `main.protected=false`; `protection.enabled=false`; no repository rulesets are configured. Required checks are not enforced until the owner configures them.
- **Seoul diagnostic — DONE_VERIFIED:** 240/240 TextGrid files parsed; 231,626 Hangul pairs and 231,625 phonemic-IPA pairs. Strict source-resolved coverage: 97.037%; Soft candidate availability: 100%, with source-resolved scoring coverage unchanged at 97.037%. Corpus-specific diagnostic only.
- **K-SPAN aggregate — BLOCKED_EXTERNAL_SOURCE:** K-SPAN v2.1 retrieval returns HTTP 403 and the institutional mirror fails DNS. No substitute data or inferred six-corpus scores are used.
- **PARTIAL:** `pipeline.py` remains 676 lines of cross-stage orchestration after extraction of structural, lexical, target-analysis, fallback, reference-variant and diagnostic modules.
- **DEFERRED:** ByT5/Charsiu comparative inference remains disabled by workflow policy; Vite chunk splitting is not justified by measured performance.
- **Readiness:** software release and public deployment are verified on main. The supplemental six-corpus source matrix remains externally blocked. No quantitative Ukrainian target-accuracy claim is made; source phonology remains `partial-research-only`.


---

# Acceptance gates

## Historical acceptance status — 2026-12-10 (superseded)

- **Runtime contract:** the public practical mode is the browser g2pK port. Detailed analysis selects ClippyFirst Native broad v2 or Narrow v36. Morphology policies are exactly Strict and Soft; legacy Super-soft and practical morphology values are retired.
- **Narrow v36 target adapter — DONE_VERIFIED (software):** the profile-isolated overlay contains 111 rows (83 model-selected, 28 provisional), covering the 57 selected phones/sequences through 28 Narrow-specific overrides and 29 inherited shared mappings. Finite closure and Python/Browser parity are recorded in the master handoff.
- **Correspondence-table documentation — DONE_VERIFIED:** separate full user-readable tables now document Native and Narrow v36: all 19 onsets, 21 vowels and 27 non-empty codas, context-conditioned sound values, IPA-to-Ukrainian output, selected sequences and candidate-only rows. See the two linked table documents and PR #558.
- **Narrow status:** the Browser UI may show an IPA-derived Ukrainian research candidate. Narrow remains `target_compatible=false`; the production-profile allowlist is empty. This is the current runtime contract, not a blocker to documenting the two correspondence systems.
- **Strict/Soft:** Strict preserves unresolved spans when evidence or licensing is insufficient. Soft preserves Strict-resolved IPA and adds typed, low-confidence fallback only to unresolved spans.
- **Project acceptance:** correspondence-table completion is assessed by alignment with the source code and registries, clear mapping status, provenance, fail-closed behavior, regression coverage and Python/Browser parity. No measured Ukrainian target-accuracy claim is made.
- **Readiness:** software-verified research prototype; production-profile compatibility remains disabled for Narrow as specified by the runtime contract.

This current summary supersedes older profile/version, target-row-count and readiness statements in the dated records below. Those records remain as historical evidence; their benchmark contracts and metrics apply only to the named snapshots.


---


## Canonical mode contract — 2026-11-29

This section supersedes every older three-mode statement below. Historical three-mode reports and statuses are retained as archival evidence only; they do not describe the current public API. The API accepts only `morphologyMode: "strict"` and `"soft"`; legacy `super-soft` and `practical` values are rejected. Practical fallback is part of Soft.

| Mode | Current meaning | Acceptance state |
|---|---|---|
| **Strict** | Evidence-backed phonological rules under their exact conditions and lexical/morphological licenses; unresolved spans remain unresolved. | DONE_VERIFIED as a diagnostic mode; rule coverage and accuracy remain separately measured |
| **Soft** | Runs Strict first, preserves all Strict-resolved IPA unchanged, and fills only Strict-unresolved spans with a typed, low-confidence nearest fallback. Target: 100% IPA output coverage. | PARTIAL until exact-head benchmarks prove monotonic Strict coverage and 100% Soft output coverage on pinned compatible splits |
| **Super-soft** | Retired; not a public mode, not a benchmark configuration, and not an acceptance target. | DEFERRED / retired |

Narrow IPA is a separate transcription-profile dimension. **Current v34 strict Exact/CER contract:** score exactly one selected primary Narrow output per token; variants never rescue a strict primary mismatch. A separate candidate-oracle diagnostic reports matches across emitted, provenance-tagged variants. A separately labelled reference-convention-tolerant Exact/CER view may accept only the selected primary plus the explicitly source-nucleus-conditioned [ɛ]/[e̞] reference alternatives. It must not be reported as strict accuracy or as source-backed phonetic-variant accuracy. No gold labels are rewritten and reference annotations never choose runtime output. The set-valued Exact/CER contract documented in the archived v27 section below is historical and does not define v34 strict scoring. This historical benchmark contract is a corpus-agreement diagnostic and is not a completion gate for the current IPA→Ukrainian correspondence tables.



## Narrow v34 — nucleus-conditioned primary vowel rules (2026-12-02)

- `ㅐ/ㅒ/ㅙ → [ɛ̝]` and `ㅚ → [ø̞]` are selected primary outputs in the research-only Narrow v34 profile, conditioned on source Hangul nuclei in Python and Browser runtimes.
- `[ɛ]` and `[e̞]` remain unselected, source-nucleus-conditioned reference-convention alternatives. Only the candidate-oracle and separately labelled reference-convention-tolerant views may accept them.
- Strict primary Exact/CER remains single-output. Candidate-oracle recall/minimum CER and reference-convention-tolerant Exact/CER are separate diagnostics.
- **DONE_VERIFIED** — v34 exact-head acceptance on code/test SHA 85299630: System Verify [46906326573](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46906326573), paired Narrow Exact/CER [46906304431](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46906304431), and clean-wheel install all PASS. Artifact 15617897680 labels the generated token audit Narrow v34 using active profile metadata; a v35 mock regression prevents hardcoded version drift. The complete six-track, ten-engine matrix [46889211871](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46889211871) completed all 25 main-job steps and uploaded aggregate artifact 15611134507; d29904c8..e518e52f is documentation-only; e518e52f..39f56bff adds Browser assertions; 39f56bff..85299630 changes only audit-generator metadata/heading and its regression test; subsequent commits are documentation/research-only. IPA runtime and benchmark scoring inputs are unchanged. Exact-doc-head rerun [46893746818](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46893746818) completed all 29 Python-job steps and uploaded aggregate artifact 15617906090. Its manifest and all non-runtime engine metrics match run 46889211871; only latency measurements differ. Duplicate run 46902260846 was cancelled before job allocation by PR concurrency, not by a benchmark failure.
- The profile choice follows corpus annotation distributions, not speaker-/dialect-/style-matched acoustic gold. Universal Seoul phonetic claims remain DEFERRED.



**Completed multi-engine matrix (run 46889211871; aggregate artifact 15611134507):** All six tracks completed using ClippyFirst Native Broad profile clippyfirst-korean-broad-v1 (unadjudicated-cross-runtime), not Narrow v34. Native Broad scored: UGTPHON 1,422/2,702 (52.6277%; CER 9.0217%); SIGMORPHON 397/998 (39.7796%; CER 13.1929%); Seoul phonemic IPA 143/966 (14.8033%; CER 39.8430%); K-SPAN Modern 108/994 (10.8652%; CER 27.7790%); K-SPAN Conservative 75/993 (7.5529%; CER 27.4537%); IPA-Dict 411/996 (41.2651%; CER 9.9335%). Native Broad is the Exact leader on SIGMORPHON and IPA-Dict; g2pk leads UGTPHON Exact by an inconclusive +0.4811 pp, while Native Broad has lower paired CER by 0.2077 pp. KoG2P leads Seoul and both K-SPAN Exact tracks. K-SPAN's 22,843 key/WorldBet differences remain WARN (Modern 13,078; Conservative 9,765). Track conventions differ; these are reference-agreement results, not acoustic accuracy.

### Contextual /h/ and aspiration acceptance — v34

- Word-medial /h/ → [ɦ] is selected only in the same-word medial context after a preceding open syllable, with following-vowel allophones [ʝ] before /i,j/, [ɣ] before /ɯ/, [β] before /o,u/, and [ɦ] elsewhere in the licensed class. Word-initial /h/ is handled separately ([ç] before /i,j/, [x] before /ɯ/, [ɸʷ] before /o,u/, otherwise [h]).
- After a nasal coda sonorant, [ɦ]/[ʝ] voicing and deletion are unselected, source-/dialect-conditioned variants. Kang & Lee (2019, DOI [10.17290/jlsk.2019..84.175](https://doi.org/10.17290/jlsk.2019..84.175)) report weakening/deletion variation across Seoul and Gwangju speakers; Um (2014, DOI [10.17959/sppm.2014.20.3.357](https://doi.org/10.17959/sppm.2014.20.3.357)) shows the preceding sonorant may shorten even when /h/ is not acoustically manifested. These sources do not license universal deterministic [ɦ] after sonorants.
- Coda ㄹ + ㅎ retains its separate, unselected liquid-interaction candidates; do not merge it with the nasal-sonorant rule.
- Aspiration ʰ → x/ç remains candidate-only notation: kʰ is primary in 크다, 키, and 큐; kx, cç, kç, cçj, and kçj are emitted only as unselected alternatives. Do not globally replace the aspiration diacritic or promote these candidates to primary.
- Regression evidence already exists in tests/test_narrow_ipa.py: intervocalic 아하/아히/으흐/오호, word-initial 하/히/후/호/흐, post-nasal-sonorant 신혼/감히/연휴/영화, coda-liquid 말하/말히, and aspirated-velar 크다/키/큐. Candidate assertions require selected=false where applicable.

### Mismatch-ledger acceptance boundary

The mismatch export and tracked-queue comparison are DONE_VERIFIED (1,280 rows; 25 unmapped Broad occurrences / 44 fragments; zero context lookup misses; unchanged 2026-11-05 queue). Exhaustive row-level review is PARTIAL because token-level CSVs and reviewer packets are intentionally CI-temp-only and not uploaded. Broad candidate sensitivity is diagnostic only; its feature losses (including 167 h-voicing and 89 h-place events) must not be treated as accuracy or used to promote Narrow rules. No post-sonorant [ɦ] primary promotion is accepted.

## Narrow v27 Exact/CER benchmark — 2026-11-29

The Narrow Exact score is set-valued, not a primary-form-only score and not a separate alternative-coverage uplift. Schema 1.3 `layers.narrow.output_set` includes the primary IPA, emitted evidence-tagged Narrow variants and compatible non-overlapping compositions within the same eojeol. Exact matches any member; CER uses the minimum edit distance over the same set. Phonetic diacritics remain significant.

Verified run [46274827808](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46274827808), artifact `15315771923`:

| Dataset | Scored | Narrow Exact | Narrow CER |
|---|---:|---:|---:|
| UGTPHON | 2,702 | 206/2,702 (7.6240%) | 19.1652% |
| SIGMORPHON | 998 | 71/998 (7.1142%) | 20.6253% |

Older 90.5625% / 70.6413% set-membership and 72.2058% / 51.3026% single-form figures used a lossy normalizer that erased phonetic diacritics; they are not current Narrow Exact. The new scores are cross-layer agreement diagnostics, not normative accuracy, because these corpora are not independently adjudicated Narrow gold.

## Narrow v29 verified — 2026-11-30

Exact-head Narrow run [46521133604](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133604), artifact `15427611738`, verified on `d34db5ec4e5afe3f22de15ce5e81055eef972d0f`:

| Dataset | Scored | Narrow Exact | Narrow CER |
|---|---:|---:|---:|
| UGTPHON | 2,702 | 2,648 (**98.0015%**) | **0.3037%** |
| SIGMORPHON | 998 | 933 (**93.4870%**) | **0.7608%** |

The score is set-valued cross-layer corpus agreement, not independent acoustic Narrow accuracy. Output-set scope remains `eojeol-local-evidence-group-composition-v2`; cardinality is UGTPHON median 4/p95 36/max 801 and SIGMORPHON median 4/p95 24/max 90. Reference-convention-only matches remain the largest provenance category.

The 39 exact optional `ɘ(ː)` and 11 additional exact optional `[V(ː)]` headword candidates remain unselected, exact-lexeme-conditioned reference conventions. The paired audit confirms 183/183 SIGMORPHON–WikiPron length-bearing rows and 11/11 optional headword records. It does not establish obligatory contemporary Seoul length or speaker-specific realization. The other 133 rows still need page-level optionality review.

System Verify [46521133350](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133350) and paired Narrow Exact/CER [46521133604](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133604) both **PASS** on the exact head. Python regression/data integrity, Browser regression/build and clean wheel installation pass. External UGTPHON, native-vs-g2pk, morphology consensus, research morphology smoke and optional g2pK diagnostics also pass. Multi-engine diagnostic [46521133227](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133227) remains pending; independent speaker-matched Narrow gold remains blocked.

| Acceptance item | Status | Evidence / remaining gate |
|---|---|---|
| 39 + 11 exact-word optional-length candidate inventory | **DONE_VERIFIED** for registered scope | Exact revisions, source audit and Python/Browser candidate tests pass |
| Python/Browser reference-quality and provenance parity | **DONE_VERIFIED** | System Verify 46521133350; Python, Browser and wheel jobs pass |
| Narrow Exact/CER v29 score | **DONE_VERIFIED** | Run 46521133604; artifact inspected for Exact, CER, errors, provenance and cardinality |
| Remaining 22 lexical-length cases | **BLOCKED / evidence-limited** | No independent exact lexical evidence |
| Other 133 WikiPron length-bearing rows | **TODO / evidence-limited** | Page/revision-level optionality review required |
| Independent speaker-matched Narrow gold | **BLOCKED** | Requires rights-cleared matched audio and independent IPA adjudication |
| Full multi-engine diagnostic | **PENDING** | Run 46521133227 |

The repository remains a research prototype, not release-ready or research-certified.

---

## Final follow-up — 2026-11-27 — explicit rule-sequence semantics

**Latest code head:** `a4aa821b1cc16b1fa755a34f3d2c89e624538401` on `feat/kozak-kim-extended-ipa-2026-11-26`; PR #509 remains Draft/Open/Unmerged.

- Fixed a subtle API bug: `rule_ids=[]` previously fell through to the default canonical rule list because the implementation used truthiness. The runtime now defaults only when `rule_ids is None`; any explicit iterable is preserved as a tuple, including an empty sequence.
- Added regression: `apply_ordered_rules(parse_syllables("낫"), [])` leaves the written coda unchanged and returns no rule traces.
- Exact-head verification on documentation head `4d990e53adc0d3064d917885de626860a804bed5`: [Tests 45905500937](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45905500937) PASS (full Python suite on 3.11/3.12/3.13, wheel install, web tests); [System Verify 45905500843](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45905500843) PASS (Python regression/data integrity and browser regression/build); [Master/research artifacts 45905501058](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45905501058) PASS. Additional exact-head diagnostics: Browser G2P 45905500860 PASS; external UGTPHON 45905500854 PASS; morphology consensus 45905500841 PASS; test-register extraction 45905500831 PASS; teacher split audit 45905500993 PASS; optional g2pK 45905500952 PASS; research morphology smoke 45905500851 PASS; editorial review 45905500835 PASS. NIKL metadata-only inventory was SKIPPED by policy.
- NIKL metadata-only inventory was SKIPPED by policy. This is not a source-validation pass.
- Multi-engine benchmark [45905265901](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45905265901) was still executing on code head `a4aa821b`; the corresponding run on the documentation head was queued as [45905500866](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45905500866) at the time of this record. No multi-engine result is claimed until that workflow completes.
- Python regression emits a diagnostic warning documenting two pre-existing Python/browser-port divergences: `넓죽하다` and `읽고`. The Python native engine agrees with g2pk and the recorded NIKL practical adapter on these cases; the raw browser JS port differs. IPA gold is not independently adjudicated. This remains a browser/Python parity TODO, not silently fixed here.
- Paired native-vs-g2pk diagnostic [45905500815](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45905500815), run on code head `a4aa821b` (the same runtime code as the current docs head), used 275 UGTPHON Korean test sentences and 2,702 paired tokens: native 1,425/2,702 exact (52.7387%), CER 0.090130; g2pk 1,435/2,703 exact (53.0892%), CER 0.092328. On the paired subset, g2pk exact rate is +0.003701 but CER is +0.002207 (worse). Diagnostic only; no rule selection or accuracy claim follows.
- Charsiu inference remained SKIPPED by the workflow condition: the workflow runs only on manual dispatch or when the PR has the `enhancement` label. No label was added and no model inference was claimed. Existing teacher candidate records remain hypotheses; no teacher-derived production rule was added.
- No local pytest/npm/build was run: local clone had previously failed because this runtime could not resolve github.com. GitHub Actions provides the exact-head verification evidence.
- No PR was merged, no branch deleted, no force-push, release or deployment occurred.

**Disposition:** deterministic rule-plan and API semantics are software-verified; overall Korean phonology remains a research prototype. Open work: typed segment-level IPA IR; full browser/Python shared analysis/parity; independent layer-matched phonetic gold; independently reviewed Ukrainian target correspondences; source-adjudicated new rule candidates. The core runtime remains neural-free.



**Benchmark status update — 2026-11-27 22:27Z:** the earlier pending multi-engine run 45904119230 was superseded/cancelled by the workflow's PR concurrency queue. The latest run for the docs checkpoint, [45904848908](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904848908), is still PENDING with no jobs started. It is not a pass and no new benchmark score is claimed.
## Execution continuation — 2026-11-27 — deterministic model-free rule engine

**Status: DONE_VERIFIED for the implemented software increments; overall engine remains a research prototype.**  
**Main baseline:** `97bb411df8b998b22cd58adda015fb941201950c`.  
**Working branch:** `feat/kozak-kim-extended-ipa-2026-11-26`, based on main and reused from the existing dedicated PR workstream.  
**Starting branch head:** `0c1cd8ef2a36f4654a7722058254964e00a49303`.  
**Verified code head:** `53a13c43954d700e3676c9c651bf0d6a7032d084`.  
**PR:** [#509](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/509), still Draft/Open/Unmerged.

### Owner-approved runtime contract

- The shipped pronunciation engine contains no neural network, inference, weights, embeddings, model API, sampling, or probability-based runtime ranking.
- The core package has no required runtime dependencies; an AST regression guard checks the main runtime modules for ML-inference imports.
- Neural teacher outputs may be studied offline as research evidence only. Candidate patterns are not production rules until manually reviewed against primary linguistic evidence and independent controls.
- No rule or IPA/UA mapping was promoted from neural-teacher outputs in this continuation.

### Implemented work

1. Added an immutable, standard-library-only rule execution plan that validates `rules.csv` against `rule_ordering.csv`. It rejects missing/unknown/duplicate IDs, duplicate or invalid preferred positions, and malformed required columns; blank CSV rows are ignored. There is no hard-coded fallback order.
2. Replaced the duplicate Python default rule list with the validated canonical CSV order. Explicit diagnostic rule sequences retain caller-supplied order.
3. Added wheel-install smoke coverage proving the canonical plan and runtime trace are available after package installation, not only from a source checkout.
4. Added model-free runtime dependency/import regression tests.
5. Improved the offline teacher-pattern miner: it attributes teacher/strict disagreements to context pairs only when explicit dot-delimited IPA syllables align one-to-one with Hangul syllables and word boundaries. Unaligned rows remain visible but are excluded from context-level candidate rates. The report schema is now 1.1. Candidate mining remains association-only and never auto-generates or promotes runtime rules.

### Task ledger

| Work item | Status | Evidence / acceptance |
|---|---|---|
| Canonical rule catalogue/order validation | DONE_VERIFIED | Full Python suite; invalid, missing, unknown, duplicate and order cases tested |
| Runtime default order sourced from canonical CSV | DONE_VERIFIED | Runtime trace order test; explicit override order test |
| Installed wheel carries and resolves rule data | DONE_VERIFIED | Wheel-install smoke PASS |
| Core runtime has no ML inference dependency/import | DONE_VERIFIED | pyproject dependency guard and runtime AST import guard PASS |
| Offline teacher pattern alignment | DONE_VERIFIED | RED test observed before implementation; aligned/unaligned/multi-eojeol tests PASS |
| New teacher-derived production rules | DEFERRED | Charsiu workflow skipped by policy; no model outputs were available; source adjudication still required |
| Typed segment-level IPA IR and Python/browser shared contract | TODO | Implement shared segment records and remove divergent browser-side phonemic adapter; preserve IPA-first target consumption |
| Independent Narrow IPA gold and Ukrainian target validation | BLOCKED | Requires qualified independent adjudication and compatible licensed evidence |

### Exact-head verification

- Tests / Python 3.11, 3.12, 3.13 / wheel install / web tests and build: PASS — [run 45904119310](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904119310).
- System Verify: PASS — [run 45904119391](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904119391).
- Browser G2P integration: PASS — [run 45904119145](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904119145).
- Master/research artifacts: PASS — [run 45904119237](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904119237).
- Exhaustive test-case register: PASS — [run 45904119295](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904119295).
- External UGTPHON diagnostic: PASS — [run 45904119312](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904119312).
- Optional g2pK integration: PASS — [run 45904119357](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904119357).
- Paired native/g2pk diagnostic: PASS — [run 45904119438](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904119438).
- Korean morphology-consensus diagnostic: PASS — [run 45904119286](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904119286).
- Research morphology adapter smoke: PASS — [run 45904119195](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904119195).
- Teacher corpus split audit: PASS — [run 45904119233](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904119233).
- Editorial visual review (no UI files changed): PASS — [run 45904119692](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904119692).
- Charsiu train/dev model-inference rule-review workflow: SKIPPED by its existing policy gate — [run 45904119457](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904119457); no teacher outputs were available or used.
- Multi-engine IPA benchmark: PENDING with no jobs started at audit time — [run 45904119230](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/45904119230). No benchmark improvement is claimed.
- Local clone and local pytest/npm were unavailable: git clone failed because this runtime could not resolve github.com. GitHub Actions supplied the executable verification evidence.

### Debugging record and scope

- The first TDD run failed because the new module/API did not yet exist; this was the expected RED state.
- An intermediate run exposed two test-contract issues: an empty ordering file was rejected before the missing-rule diagnostic, and an unknown-ID fixture simultaneously contained a missing rule. The loader was corrected to validate the intended incomplete-order case, and the fixture was isolated so each invariant is tested independently.
- The pattern-miner tests then failed before implementation because syllable-alignment metadata did not exist; the implementation added conservative alignment and fail-closed exclusion.
- No phonological rewrite semantics, rule contents, Ukrainian target correspondences, practical g2pK baseline, vendor files, UI or deployment settings were changed.
- No PR was merged, no branch deleted, no force-push and no release/deployment were performed.
- Other previously reviewed PRs #505, #506 and #507 remain untouched because their scopes overlap or are independent of this continuation.

**Readiness:** software-verified deterministic rule-execution increment; not release-ready or independently research-certified. The next real blocker is the absence of reviewed teacher-pattern outputs and typed shared IPA analysis—not a need to embed a neural model in the runtime.

---

# Current continuation — benchmark integration and research gates (2026-11-10)

**Main:** `920b6365539058b658348855c5daddc066558b15`. **Active PR #465:** `benchmark/five-dataset-matrix-reconciled-2026-11-09`.

- **DONE_VERIFIED:** full six-track, ten-engine scoring and fifteen Browser reports — [run 42785083152](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42785083152).
- **DONE_VERIFIED:** exact-head Python 3.11/3.12/3.13, Browser, wheel install and teacher-corpus audit — [run 42796414347](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42796414347).
- **DONE_VERIFIED:** System Verify — [run 42796413910](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42796413910).
- **DONE_VERIFIED:** master/research artifact generation — [run 42796414305](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42796414305).
- **DONE_VERIFIED:** exhaustive test-case register extraction — [run 42796414508](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42796414508).
- **DONE_VERIFIED:** external UGTPHON diagnostic — [run 42796413990](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42796413990).
- **PARTIAL:** exact-head aggregate-only artifact integration — [run 42796414336](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42796414336) is validating six combined engine tracks, fifteen Browser reports and the two-file artifact allow-list.
- **WARN:** K-SPAN has 22,843 parallel key/WorldBet discrepancies (Modern 13,078; Conservative 9,765); source WorldBet values drive scoring and the key fields remain independent audit metadata.
- **PARTIAL:** source register now includes the pinned SIGMORPHON 2021 Korean test split and explicit item-level Creative Commons/KOGL recognition; exact CI validation is pending.
- **SKIPPED:** ByT5/CharsiuG2P inference and NIKL metadata-only inventory; neither is a pass.

The 63,836-row K-SPAN join is complete (41,174 Hangul, 22,662 non-Hangul, zero unmatched WordNums). Earlier consolidated artifacts with row-level reports/source TSVs remain until 2026-12-08/10 unless manually deleted; see `docs/BENCHMARK-ARTIFACT-POLICY.md`.

**Readiness:** software-verified research prototype; not release-ready. Independent Korean IPA gold, independent Ukrainian target review, historical selector provenance, raw ㅠ offset validation and restricted-source permissions remain open.


---

## Current acceptance checkpoint — 2026-11-10

**Default branch:** `main` at `920b6365539058b658348855c5daddc066558b15`.  
**Active PR:** [#465](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/465), branch `benchmark/five-dataset-matrix-reconciled-2026-11-09`, head `d71ef50fdef34c86ad864adc10a50ba45d722ecf`. Not merged.

| Workstream | State | Evidence / acceptance |
|---|---|---|
| Python, Browser, wheel install, teacher-corpus audit | DONE_VERIFIED | [Tests #42775887452](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887452) PASS |
| System Verify | DONE_VERIFIED | [#42775887811](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887811) Python and Browser PASS; NIKL metadata-only SKIPPED by policy |
| Master/research artifact generation | DONE_VERIFIED | [#42775887930](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887930) PASS |
| Exhaustive test-case register extraction | DONE_VERIFIED | [#42775887402](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887402) PASS |
| External UGTPHON diagnostic | DONE_VERIFIED | [#42775887380](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887380) PASS |
| Seoul + K-SPAN + IPA-Dict matrix | PARTIAL | [d71 run #42775887397](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887397) CANCELLED, not passed. [c42 run #42775642949](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775642949) was IN_PROGRESS at last inspection; inspect its final output/artifact and schema. |
| K-SPAN source-field consistency | PARTIAL / WARN | 63,836 rows; 22,843 key/WorldBet discrepancies (Modern 13,078; Conservative 9,765). Do not describe as integrity PASS. |
| Python Super-soft fallback parity | TODO | Implement matching provenance/status and Browser/Python trace parity tests. |
| Independent Korean IPA review | BLOCKED | Qualified independent reviewer and frozen review set required. |
| Independent Ukrainian target review | BLOCKED | Separate qualified reviewer and frozen IPA inputs required. |
| Historical 236/239 membership proof | PARTIAL | Contemporaneous selector/source evidence missing. |
| Raw `ㅠ` span validation | BLOCKED | Exact source offsets need verification. |
| Restricted speech corpora | BLOCKED | Access and licence terms required. |
| Optional neural inference | DEFERRED | Remains opt-in; no weights/cache redistribution. |

### K-SPAN correction and source interpretation

The earlier full-matrix failure on commit `baa77f9` was traced to WordNum 98, ModernPhon `kanixnkwi`: the parser did not recognize WorldBet `wi`. The corrected adapter maps `wi → wi`; regression tests cover both `wi` and `kanixnkwi`. The mapping is versioned `kspan-worldbet-to-ipa-v2` and grounded in the K-SPAN 2.1 documentation plus the cited WorldBet sequence. The source `ModernPhon` / `ConservativePhon` fields drive scoring; parallel key fields are independently audited. Preserve all rows and the explicit warning counts.

### Merge gate

Merge #465 only after a successful completed full matrix on the final runtime/test head, all intended tracks and joins are present, the aggregate-only report is inspected, JSON Schema validation passes, K-SPAN warning metadata survives summarization, and exact-head CI is green. Cancelled or superseded runs do not count.

**Readiness:** software-verified, evidence-scoped research prototype; not release-ready or independently research-certified.

## Historical checkpoint — 2026-11-09 (superseded)

The current controlled implementation is PR [#465](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/465), head `253b0757f2043d9acf2ccaf191ce676e1161ee2d`, based directly on main `920b6365539058b658348855c5daddc066558b15` (9 commits ahead / 0 behind). Exact-head Tests, System Verify, master/research artifact generation, exhaustive test-case register extraction and external UGTPHON diagnostic all passed. The full matrix [42692169459](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169459) is still running.

| Track / gate | Current state | Acceptance |
|---|---|---|
| UGTPHON ten-engine Strict/Broad diagnostic | DONE_VERIFIED for current run | Exact-head matrix stage passed; retain its own occurrence denominator and diagnostic-only interpretation. |
| UGTPHON Browser Strict/Soft/Super-soft | DONE_VERIFIED for current run | Three mode reports and availability checks passed; accuracy and candidate availability remain separate. |
| Native/Browser parity | DONE_VERIFIED for current run | Parity stage passed. |
| SIGMORPHON ten-engine Strict/Broad diagnostic | DONE_VERIFIED for current run | Exact-head matrix stage passed. |
| SIGMORPHON Browser Strict/Soft/Super-soft | DONE_VERIFIED for current run | Three mode reports and Browser regression suite passed. |
| Seoul Corpus surface + phonemic IPA tracks | PARTIAL / RUNNING | Full open-matrix step must finish; validate source row counts, joins, typed outputs and separate surface/IPA denominators. |
| K-SPAN 2.1 Modern + Conservative tracks | PARTIAL / RUNNING | Full source join and both tracks must complete; preserve source warnings described below. |
| IPA-Dict Korean residual track | PARTIAL / RUNNING | Validate pinned source, licence attribution, residual-sample construction and aggregate metrics. |
| Aggregate-only summary and JSON Schema | TODO / PENDING | Inspect final artifact, verify aggregate-only redaction and validate schema. |

### K-SPAN source consistency warning

The pinned K-SPAN 2.1 source join contains 63,836 rows and reports 22,843 parallel key/WorldBet discrepancies (Modern 13,078; Conservative 9,765). The current adapter converts source `ModernPhon` / `ConservativePhon` WorldBet fields directly to IPA. `ModernKey` / `ConservativeKey` remain separate audit representations; they do not override source reference fields. Preserve the mismatch counts as `WARN` metadata. This is not a clean key/WorldBet integrity pass and does not prove semantic equivalence of the two representations.

The mapping is versioned `kspan-worldbet-to-ipa-v2`, grounded in the official K-SPAN 2.1 Table 1 and the separately cited WorldBet `wi` sequence. Unknown symbols, invalid WorldBet strings, row-count drift and missing NIKL WordNum joins must continue to fail hard.

### Merge gate

Do not merge PR #465 until the full matrix completes successfully, the aggregate artifact is inspected, schema validation passes, the warning counts survive summarization and all required exact-head checks are green. PR #463 is superseded in intended scope but remains open until #465 acceptance; PR #462 remains untouched until unique scope is reviewed. Independent Korean IPA gold, independent Ukrainian target acceptance, historical 236/239 membership proof, raw `ㅠ` offset validation and restricted-corpus access/terms remain separate blockers.

**Readiness:** PARTIAL research prototype; not release-ready or independently research-certified.


## Exact-main benchmark checkpoint — 2026-11-08

The path-filtered multi-engine workflow completed successfully on main benchmark code commit `b548436d0fce9af4672fc5902d6670cbc134bd70`: [run 42487350896](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487350896), artifact `13621335293` (SHA-256 `c286d7e4f1ee02d40e1a9977e792eeb73bce12b32b658a8b3c4166c612ccc1a8`). The run contains the 10-engine UGTPHON and SIGMORPHON reports, per-occurrence mismatch ledger, unresolved review queue, three Browser Kozak Kim mode reports, Native/Browser parity report, and readiness audit. This is the current-main benchmark code snapshot; later documentation-only main commit(s) do not change the measured runtime.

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

Evidence: [Seoul preflight, surface and phonemic-IPA benchmark run 42496539257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257), artifact `13623457737`. The artifact contains metadata and aggregate metrics only; raw word/IPA pairs remain temporary CI data.



**Candidate output availability is now reported separately from source-resolved scoring coverage.** It counts non-abstained candidate outputs (including explicitly labelled heuristic and typed fallback) and is not an accuracy metric. On the Hangul surface track, candidate output availability is Strict **224,764/231,626 (97.0375%)**, Soft **227,573/231,626 (98.2502%)**, Super-soft **231,626/231,626 (100%)**. On the phonemic-IPA track it is Strict **224,763/231,625 (97.0375%)**, Soft **227,572/231,625 (98.2502%)**, Super-soft **231,625/231,625 (100%)**. Source-resolved scored coverage remains 97.0375% / 87.0006% / 83.4924% (surface) and 97.0375% / 87.0005% / 83.4923% (IPA) for Strict / Soft / Super-soft. The additional availability comes from heuristic/fallback outputs; it does not change Exact/CER numerators or establish accuracy gains. Unresolved source passthrough is not counted as an available candidate.

### Remaining evidence limits

- The Broad sensitivity profile remains `research-only-unadjudicated`; its feature collapses are documented and are not normative IPA gold.
- UGTPHON has been inspected during project research; SIGMORPHON is a public paired lexical file with transcription-convention and possible training-overlap limitations.
- The two benchmark datasets do not validate Ukrainian target rendering.
- Neural ByT5 and CharsiuG2P jobs were skipped under the existing default-off research policy.
- Seoul Corpus has two executed three-mode diagnostic tracks in run 42496539257; KsponSpeech and NIKL 2022 remain access/terms-gated and unscored.

Reproduce from [run 42487350896](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487350896), artifact `13621335293`.

---

## 2026-11-08 current-main acceptance continuation — authoritative status

**Starting main:** e24cf7caff745fb612080aef6a33c8058f4144cc. **Latest runtime merge:** PR #461 at b014d0107a47c3117c7dcbdd8d403f7fca3c7d41. This section supersedes the 2026-11-07 snapshot below.

- **DONE_VERIFIED — current-main software CI:** tests 42464216274, system verification 42464216259, master/research artifacts 42464216261 and Pages deployment 42464216267 all succeeded on starting main.
- **DONE_VERIFIED — current Korean G2P diagnostics:** paired UGTPHON run 42414467883 and full multi-engine run 42416681855 remain the latest applicable output measurements. PR #461 only adds source-policy metadata; its multi-engine attempt was cancelled and is not a result.
- **UGTPHON:** Native 1,425/2,702 exact (52.7387%), CER 9.0130%; g2pK 1,435/2,703 exact (53.0892%), CER 9.2328%. On 2,702 shared cases g2pK leads exact match by 0.3701 pp; Native CER is lower by 0.2207 pp.
- **SIGMORPHON:** Native 359/998 exact (35.9719%), CER 14.5347%; g2pK 353/999 exact (35.3353%), CER 14.8222%. On 998 shared words Native is 359/998 (35.9719%) versus g2pK 353/998 (35.3707%); paired CER is 14.5347% versus 14.8106%. Native leads exact match by 0.6012 pp and CER by 0.2759 pp.
- **Renderer:** the IPA-to-Ukrainian target adapter is not part of the Korean G2P scoring. Its 644 canonical + 46 alternate lexical regression rows, 28 explicit overrides and Python/browser parity tests establish reproducibility, not independent Ukrainian target accuracy. The 24-form renderer holdout has no IPA or Ukrainian gold.
- **236 cases:** 15 exact standard-form runtime dispositions; 181 profile-convention decisions; 40 source-policy dispositions now integrated as metadata (12 former abstentions + 28 residual cases). These do not create speaker-specific narrow IPA gold or alter pronunciation output.
- **BLOCKED — independent Ukrainian target validation:** freeze IPA inputs and obtain independent qualified Ukrainian phonetic/orthographic review; acceptance must score target output separately from Korean G2P.
- **BLOCKED — historical cohort identity:** original 236/239 selector/member evidence is not preserved; reconstructed inventory is not historical membership proof.
- **BLOCKED — raw ㅠ span matching:** validate original raw offsets before automatic non-speech slicing; never match normalized 유.
- **DEFERRED — speaker-specific narrow IPA for 40 cases:** not required for the accepted source-based engine policy; only pursue with appropriate source context and qualified review.
- **Readiness:** software-verified bounded research prototype, not independently research-certified or release-ready.

Do not infer Native regression from one exact-match metric: UGTPHON exact match declined relative to the 2026-10-24 snapshot while CER improved; SIGMORPHON exact match and CER both improved. Historical profiles and scored counts differ, so a controlled old/new same-occurrence rerun is required to establish a code-induced regression.

---

## 2026-11-07 source-only continuation — authoritative current status

- **236-case cohort:** the historical reconstructed cohort remains 236 rows: 15 exact standard-form/runtime dispositions, 181 profile-convention decisions, 12 historical abstentions, and 28 previously unadjudicated rows. The 12+28 residual occurrences now have source-based engine-policy decisions; this does not relabel them as speaker-specific IPA gold.
- **40 residual occurrences:** 17 distinct spellings have source-backed structural/broad-profile dispositions. Conditional phrase n-insertion, non-speech ㅠ, UGC spelling, /s/ before /jʌ/, /i.i/, and vowel-quality variants are explicitly bounded. All 40 retain `UNRESOLVED_NO_AUDIO` for speaker-specific IPA gold.
- **ㅢ / liaison correction:** NIKL Rule 5 commentary excludes the post-consonantal [i] reading when the preceding coda resyllabifies into the onset. Python and Browser now preserve /ɰi/ in that context; ordinary consonant-onset ㅢ still maps to [i]. Regression tests include positive and negative controls.
- **삶의:** exact NIKL forms [살믜]/[살메] are represented as project broad IPA /sal.mɰi/ and /sal.me/. The /ɰi/ → Ukrainian ий correspondence remains provisional and candidate-only.
- **칡칡이:** the Busan volume directly attests `[철마면 민요 26] 칡칡이` at printed p. 586; `[장안읍 민요 13] 칭칭이` at p. 548 is a distinct entry with different performers/locality. Withdraw the earlier source-mismatch conclusion. Preserve the exact title; no IPA is supplied.
- **External review/audio:** no audio is requested and no external reviewer outreach or letters are made under the current user scope. Do not claim speaker-specific acoustic gold.
- **Current source register:** 226 records. The official NIKL metadata-only crawl remains skipped/blocked where the automated endpoint returns HTTP 403; a skipped job is not a successful crawl.
- **Verification:** the latest exact-head Python and Browser workflows are pending; do not mark this continuation release-ready until they complete.

# Current acceptance snapshot — 2026-11-07

**Implementation merge commit on main:** d2f942d0615df3da2a973a2709f8738f65da18d9 (PR #454 merged).

## 236-case status

| Cohort disposition | Rows | Current acceptance |
|---|---:|---|
| Exact standard-form runtime dispositions | 15 | Exact, source-scoped runtime licenses; no spelling rewrite |
| Profile-convention decisions | 181 | Bounded convention handling/non-promotion; not categorical rules or speaker IPA gold |
| Original abstentions | 12 | Engine policy decided under no-audio constraint; speaker-specific IPA unresolved |
| Residual unadjudicated cases | 28 | Engine policy decided under no-audio constraint; speaker-specific IPA unresolved |
| **Total** | **236** | Reconstructed candidate cohort; original selector membership unproven |

All 40 residual cases have explicit ENGINE_POLICY_RESOLVED_NO_AUDIO dispositions. Their separate speaker-specific IPA gold status remains UNRESOLVED_NO_AUDIO (40/40). This distinction is mandatory: policy completion is not pronunciation adjudication.

## Latest benchmark evidence

| Dataset | Engine | Scored | Exact | CER |
|---|---|---:|---:|---:|
| UGTPHON Korean test | Native | 2,701 | 1,435 (53.1285%) | 8.9418% |
| UGTPHON Korean test | g2pK 0.9.4 | 2,703 | 1,435 (53.0892%) | 9.2328% |
| SIGMORPHON 2021 Korean test | Native | 998 | 358 (35.8717%) | 14.5598% |
| SIGMORPHON 2021 Korean test | g2pK 0.9.4 | 999 | 353 (35.3353%) | 14.8222% |

These are diagnostic Korean G2P/IPA comparisons, not Ukrainian target accuracy or normative pronunciation gold. Earlier mandatory baseline multi-engine run [42226435101](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42226435101) and system verification [42226435403](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42226435403) remain historical evidence only. Optional CharsiuG2P/ByT5 and conditional live NIKL jobs are SKIPPED by policy, not passed. Multi-engine run [42292493822](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42292493822) passed; CharsiuG2P and ByT5 inference were skipped by policy. Paired UGTPHON run [42292493640](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42292493640) and system verification [42292493613](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42292493613) passed.

## Remaining acceptance boundaries

- **DONE_VERIFIED — reconstructed 239 candidate set:** independent replay of the pinned pre-C11/C12 artifact and historical Broad-only aggregate label function (C01–C07/C09/C10; C08 not encoded) produced 239 unique IDs and matched the tracked candidate snapshot 239/239.
- **PARTIAL — committed replay tooling:** compact 370-row input, hash-pinned replay script and full regression are added; exact-head CI is pending.
- **PARTIAL — original historical 236/239 identity:** the original contemporaneous selector/member snapshot is absent; the replay verifies the reconstructed candidate cohort, not that the original manual selection used precisely this operation.
- **UNRESOLVED_NO_AUDIO — 40 speaker-specific IPA claims:** no audio/speaker crosswalk; no guessed narrow IPA or Ukrainian gold.
- **PARTIAL — Ukrainian target validation:** separate target-layer validation is not measured by Korean G2P benchmarks.
- **PARTIAL — broad source-backed coverage:** continue only where the existing rule-coverage matrix identifies a gap with exact primary evidence and negative controls.
- **DEFERRED — independent research certification:** no external reviewer outreach or correspondence is being undertaken. Without independent Korean IPA and Ukrainian target validation, do not claim research certification or authoritative release readiness.
- **NOT VERIFIED — latest Pages live smoke:** confirm the current post-merge deployment and live interaction before calling deployment verified.

**Readiness:** software-verified bounded research prototype; not independently research-certified or release-ready.

---


---

# 2026-11-06 — Current acceptance snapshot after PR #443 merge

**Current `main`:** `bb972871a207b1f703503ade980a36cf3b976085`.  
**Verified PR #443 head:** `625d6e3171e30ae7a6aae525dfdd4ded2c5249f8`.

## Software and benchmark gates

| Gate | Status | Evidence / boundary |
|---|---|---|
| Browser regression + public-page build | DONE_VERIFIED | System verification [42226435403](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42226435403): tests, source-rights gate, Vite build and generated-page checks passed |
| Python regression and data integrity | DONE_VERIFIED | Same exact-head system verification run 42226435403 passed |
| Strict source redistribution gate | DONE_VERIFIED, scoped | `npm run audit:source-rights` passed in run 42226435403; zero unresolved positively recorded redistribution blockers. This is not blanket clearance for all cited sources or future reuse |
| Multi-engine IPA diagnostic | DONE_VERIFIED, mandatory steps | Run [42226435101](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42226435101): pinned comparisons, UGTPHON/SIGMORPHON validation, mismatch export, Browser same-occurrence execution, Native/Browser parity and SIGMORPHON lexical-gold steps passed |
| Optional CharsiuG2P / ByT5 inference | SKIPPED | Skipped by workflow policy; not counted as a pass or as independent IPA review |
| Conditional live NIKL crawl | SKIPPED | Conditional job not run on this branch; separate historical access/rights limitations remain |

## 236-occurrence evidence gates

| Disposition | Rows | Acceptance meaning |
|---|---:|---|
| Exact standard-form runtime dispositions | 15 | Ten new exact integrations plus five pre-existing exact licenses; runtime coverage does not establish speaker-level IPA |
| Profile-convention decisions | 181 | Reconciled as bounded profile differences; not 181 categorical Korean sound-change rules |
| Independent Korean IPA abstentions | 12 | Remain blocked pending token-specific evidence and independent review |
| Not individually adjudicated | 28 | Remain blocked pending source/token-level review |
| **Total** | **236** | Reconstructed candidate cohort; not proof of original historical sample membership |

## Remaining research/release gates

- **DEFERRED_USER_SCOPE_NO_EXTERNAL_REVIEW — independent speaker-specific Korean IPA gold:** no external reviewer outreach or letters under the user's source-only instruction. Keep speaker-specific IPA gold explicitly unresolved; do not claim acoustic gold or contact reviewers.
- **BLOCKED — Ukrainian target validation:** independent Ukrainian phonetic/orthographic review on frozen IPA inputs, with a separate target acceptance record.
- **PARTIAL — source-based policy for 40 residual occurrences:** the 12 historical abstentions + 28 unadjudicated rows now have source-only structural/broad-profile dispositions across 17 token spellings; source-ID and occurrence crosswalk checks pass, but exact-head CI is pending. See `docs/KOZAK-KIM-40-SOURCE-ONLY-ADJUDICATION-2026-11-07.md` and `research/kozak-kim-40-source-adjudication-2026-11-07.csv`. The separate 40/40 speaker-specific IPA gold status remains `UNRESOLVED_NO_AUDIO`.
- **PARTIAL — original historical cohort membership:** reconstructed candidate inventory is reproducible; original 236/239 selection predicate or original member list remains unproven.
- **BLOCKED — any additional third-party redistribution:** the strict gate covers only positively recorded retained/copied material. Before adding any source extract/data, record the exact item, source version, applicable licence/permission, attribution and retained scope. Research purpose alone is not permission.
- **PARTIAL — broader phonological coverage:** implement only gaps named by `research/RULE-COVERAGE.csv` with primary-source evidence, positive/negative controls and Python/Browser parity.
- **DEFERRED — release certification:** no public release claim of independent research certification until Korean IPA and Ukrainian target review, provenance and applicable rights gates are accepted.

**Readiness:** mandatory software and multi-engine diagnostic gates are verified on the merged PR head; the project remains a bounded research prototype, not independently research-certified or release-ready.

---

# 2026-11-05 — Current 236-candidate evidence gate (supersedes earlier interim counts)

**Working branch:** `research/236-candidate-review-2026-11-05` (single continuation branch). **Draft PR:** [#436](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/436). The historical 236-row occurrence baseline remains intact.

| Disposition | Occurrences | Meaning |
|---|---:|---|
| `RULE_CONFIRMED_STANDARD_VARIANT` | 15 | Exact official rule or lexical standard-form evidence; not speaker-specific audio |
| `PROFILE_CONVENTION_MISMATCH_CONFIRMED` | 181 | Exact bounded broad/narrow profile or documented-variation reconciliation; not speaker-specific narrow IPA |
| `ABSTAIN_PENDING_INDEPENDENT_IPA_REVIEW` | 12 | Evidence is insufficient to choose an individual IPA realization |
| `NOT_INDIVIDUALLY_ADJUDICATED` | 28 | Individual evidence review remains incomplete |
| **Total** | **236** | All rows retained for provenance |

**196/236 are dispositioned; 40/236 remain unresolved.** None of the 236 has independent speaker-level acoustic IPA gold. Do not describe the 181 profile cases as independent pronunciation confirmations. The three `연전연패` occurrences (1816/1843/1870) are one source-row/token family, not three independent speakers. The historical 236 membership is reconstructed from pinned replay, not proven original-selector membership.

**Current source register:** 230 records as of 2026-11-08. Seoul SLR113 source rows now record the verified label-only CI import and the two executed three-mode benchmark tracks; no raw corpus labels or audio are committed. Rights triage fields were not changed in this continuation (3 item-level licenses, 1 not applicable, 180 rights-review required, 23 manual-classification required; 203 remain open); recompute the full rights report before reusing these historical counts. Official negative controls remain registered for NIKL Q&A 332662 (`쇼`: no standardized foreign-word pronunciation/IPA gold) and Q&A 328785 (Rule 29 phonological shape alone does not guarantee n-insertion). Kim & Hong (2025) full-text scope remains within-word /iə~ijə/ and /oa~owa/ pairs, not the candidate's /o.ʌ/ numeral boundary.

**Evidence constraints (2026-11-07 update):** no speaker-specific IPA gold or benchmark gold was created. Source-backed broad IPA variants for 삶의/협의 were corrected in the research lexicon; the Ukrainian /ɰi/ → ий target mapping remains provisional. The generic Rule 5 resyllabified-coda exception is now implemented in both Python and Browser. IDs 643 (`홍콩영화들`) and 1805/1832/1859 (`한국여자로`) remain open because Rule 29 needs exact lexical/morphological and phrase/prosodic licensing; the official negative control says the segmental shape alone is insufficient. ID 78 (`오조오억배`) remains ABSTAIN because the full-text hiatus study does not test /o.ʌ/ or numeral compounds. ID 606 (`쇼`) remains unadjudicated because NIKL supplies no standard pronunciation entry and no narrow IPA.

**Verification on exact head `785ee15473f83de3583c1d470a4ce477bd8575ab`:** the `tests` workflow (42105728062) passed Python 3.11/3.12/3.13, web, wheel-install and teacher-corpus-audit. The system verify workflow (42105728208) passed Python regression/data integrity and browser regression/build. Master corpus generation (42105728193), exhaustive extraction/validation (42105728166), pinned UGTPHON test split (42105728184), paired native-vs-g2pk comparison (42105728267), and Kiwi/MeCab morphology consensus (42105728074) passed. The multi-engine IPA diagnostic (42105728130) is still in progress. Charsiu train-dev, ByT5/Charsiu inference, and official NIKL metadata-only jobs were skipped by workflow policy, not passed. Source-register integrity and candidate-ledger generator parity passed in Python CI. Local pytest/npm were not run.

---

## 2026-11-05 exact-head continuation — 236-candidate review and comparator status

**PR #436 head:** `169e008bd0aabee34efe05385bcc5f6179f4cc70`. The reproducible 236-row inventory and bibliographic correction are covered by exact-head regressions. Python 3.11/3.12/3.13, browser regression/build, wheel install, teacher-corpus audit, web, paired UGTPHON, pinned UGTPHON, Kiwi/MeCab morphology, corpus generation, external IPA diagnostic, research artifacts and test-case extraction passed. The multi-engine IPA comparison remains in progress. CharsiuG2P, ByT5 and official NIKL metadata-only jobs were skipped by policy; they are not passes. Local pytest/npm were not run.

**Linguistic gate remains BLOCKED:** 213 occurrences have no individual disposition; 22 have evidence-limited ABSTAIN; one occurrence (1140, `출산`) is a provisional source-backed RETAIN pending independent review. The 236 are candidate occurrences, not 236 confirmed errors. Lenis `ɕ → s` and fortis `ɕ͈ → s͈` require separate review. No production IPA or Ukrainian-target change is authorized by comparator metrics.

---

# 2026-11-05 acceptance-gate update — 236-candidate review

## 2026-11-02 acceptance-gate update — Kozak Kim only

## 2026-11-02 — Kozak Kim cross-runtime evidence and parity continuation

**Scope:** Kozak Kim only. Original g2pK code and vendor files remain unchanged. No new general phonological rule was added.

**Repository state:** branch `fix/kozak-kim-broad-version-metadata-2026-11-02`; Draft PR #421 stacked on Draft PR #420; code/test head `b4ace0eba2d1573cd78b1e6a971de5556a0bcb3c`. Starting point was PR #420 head `2db86dd97eab99fc18d5fa30c82febb76d5a4068`. No merge, release, deployment, or branch deletion.

| Work item | Status | Evidence / acceptance |
|---|---|---|
| Browser Broad IPA v2 metadata contract | DONE_VERIFIED | Browser report now keeps numeric `broad_candidate_benchmark_version: 2`; regression test covers actual `evaluateRows()` output. |
| IPA adjudication overlay in Browser runtime | DONE_VERIFIED | App and benchmark merge the existing IPA-adjudication CSV with appended metadata column preserved. `삶의` retains source-backed Hangul `살믜` / `살메`, but IPA and Ukrainian output are withheld. |
| Native R013 false abstention | DONE_VERIFIED | Exact attached `-ㄹ게` / attested `-ㄹ게요` completion gate is shared by rule and abstention logic. Internal substrings `올게이` / `할게이` remain non-R013 controls and return provisional, non-diagnostic-only project IPA. |
| Broad-profile Browser surface coda rendering | DONE_VERIFIED | Shared research profile renders representative final coda (`있다` → `읻따`); default Browser legacy profile remains `있따`. |
| Python regression/data integrity | DONE_VERIFIED | System verification run 41447654924 PASS (`python -m pytest -q`). |
| Browser regression/build | DONE_VERIFIED | System verification run 41447654924 PASS; 1,382 / 1,382 tests; `npm run build`; generated-page checks. |
| Browser/Native occurrence-level IPA parity | PARTIAL | Multi-engine run 41447654927 completed its Browser comparison and parity-audit steps successfully; exact artifact is still being assembled during the SIGMORPHON phase. Do not claim a numerical parity rate until the artifact is read. |
| Full Browser surface parity | PARTIAL | Direct Browser report 13143156104: 2,698 scored / 2,703 eligible. Preliminary comparison to the Native ledger showed 2,693 equal surfaces, four differences on morphology-abstained cases, and six missing Browser surface reconstructions. Final occurrence audit artifact is authoritative. |
| Broad v2 target thresholds | PARTIAL / NOT MET | Browser direct UGTPHON: Broad exact 86.2861%, Broad CER 2.2083%, five unresolved, zero engine errors; target 90%+ exact / CER ≤2% not met. |
| Original g2pK baseline | DONE_VERIFIED | Paired Native/g2pK diagnostic run 41447654997 PASS; no g2pK source/vendor files changed. |
| Independent IPA gold | BLOCKED | Frozen 24-item holdout and reviewer A/B packets exist; two qualified independent reviewers and adjudication are still required. |
| NIKL item-level reuse rights | BLOCKED | Official metadata inventory was SKIPPED; item-level KOGL clearance remains unverified. |
| Ukrainian target adaptation review | BLOCKED | Requires independent Ukrainian phonetic/orthographic expert review. |
| CharsiuG2P / ByT5 inference | DEFERRED | Both optional inference jobs were SKIPPED by workflow policy; no inference result is claimed. |

### Comparative results — do not mix profiles

**Native strict IPA vs original g2pK**, 2,698 paired UGTPHON occurrences:
- Kozak Native: 53.0393% strict exact; 9.0657% CER.
- g2pK: 53.1134% strict exact; 9.2304% CER.
- Kozak has lower CER; g2pK has a 0.0741 percentage-point strict-exact point edge.

**Browser legacy-default vs original g2pK**, 2,698 paired occurrences:
- Exact match tied at 53.4469%.
- Browser CER 8.0728% vs g2pK 8.2072%; paired sentence-cluster 95% CI for Browser-minus-g2pK CER delta: [−0.2246, −0.0531] percentage points.
- This is a separate legacy-default diagnostic, not the shared Broad profile.

**Browser shared Broad v2 direct UGTPHON**:
- 2,698 / 2,703 scored; 86.2861% Broad exact; 2.2083% Broad CER; five unresolved; zero engine errors.
- These corpus-relative metrics are not normative IPA accuracy. The original g2pK adapter uses the project's shared segment renderer, so it is not an independent IPA encoder.

### Exact CI commands and outcomes

- `npm install --no-audit --no-fund` — PASS.
- `npm test` → `node --experimental-strip-types --test tests/*.test.mjs` — PASS, 1,382 tests.
- `npm run build` → dictionary preparation + Vite production build — PASS.
- `test -f dist/index.html && test -f dist/system.html` — PASS.
- `python -m pip install -e ".[dev,all]"` — PASS.
- `python -m pytest -q` — PASS.
- Browser G2P integration run 41447654972 — PASS.
- Paired Native/g2pK run 41447654997 — PASS.
- External UGTPHON diagnostic run 41447654983 — PASS.
- Kiwi + MeCab-Ko morphology consensus run 41447654952 — PASS.
- Exhaustive test-case register extraction run 41447654941 — PASS; extracted classification queue still requires manual review.
- Research morphology adapter smoke run 41447655002 — PASS.
- Optional g2pK integration run 41447654921 — PASS; baseline code/vendor unchanged.
- Multi-engine run 41447654927: multi-engine comparison, Browser same-occurrence comparison, and Native/Browser parity-audit steps PASS; SIGMORPHON benchmark and artifact upload still running at this snapshot.
- NIKL metadata-only inventory — SKIPPED.
- CharsiuG2P and ByT5 inference — SKIPPED.
- Local pytest/npm were not run in this session; verification was performed by GitHub Actions.

**Readiness:** partial research prototype, not release-ready and not research-certified. The next evidence gates are the final multi-engine/SIGMORPHON artifact, independent IPA adjudication, item-level source-rights review, and independent Ukrainian target review.

## Gate decision
Software regressions/build are verified. Broad score targets remain unmet. Runtime parity audit execution passed, but its exact numerical results must be read from the final uploaded artifact before any 99.9% claim. Independent IPA gold, source-rights review, and Ukrainian target review remain blocked by external expert/evidence requirements.

---

## 2026-11-02 — Kozak Kim runtime and Broad IPA v2 gate status

| Gate | Target | Current evidence | Status |
|---|---:|---|---|
| Broad exact match (UGTPHON) | >=90% | Historical raw-artifact recomputation: Native 86.25%; current common-profile exact-head report pending | PARTIAL |
| Broad exact match (SIGMORPHON) | >=90% | Historical raw-artifact recomputation: Native 69.64%; current exact-head report pending | PARTIAL |
| Broad CER | <=2% | Historical Native: 2.22% UGTPHON; 6.23% SIGMORPHON | NOT_MET |
| Native/Browser runtime parity | >=99.9% | New benchmark selects identical `clippyfirst-korean-broad-v1` profile and compares complete surface + raw IPA; exact-head report pending | PARTIAL |
| Strict IPA preservation | No evidence-backed distinctions collapsed | Strict scoring retained; broad sensitivity losses separately reported | PARTIAL — independent convention adjudication pending |
| Independent IPA gold | Two independent reviews + adjudication | Frozen 24-item holdout and separate A/B templates prepared; no reviewer submissions yet | BLOCKED |

The Browser normal-conversion metadata path has been corrected to report the explicitly selected broad profile; a Python/JavaScript normalizer parity test now checks shared edge cases and feature-loss ledgers. Both implementations are present, but the exact-head System Verify 41843473006 passed on 2026-11-04 and these items remain PARTIAL until verified. The R013 change in this continuation is a narrowly scoped correction to the existing NIKL Q&A 330963-backed -ㄹ게 ending license, with positive and negative controls; it is not a new general phonological rule.

Do not use the old 93.81% Browser score as evidence of superiority: it came from `browser-legacy-contextual-v1`, whereas Native used `clippyfirst-korean-broad-v1`. The common-profile run is the only valid runtime comparison.

## Latest evidence snapshot — 2026-11-02 (research prototype; not release acceptance)

| Gate | Status | Evidence / reason |
|---|---|---|
| 0 — Repository integrity | PARTIAL / INSPECTED | Current main `7bbbd7e7`; verified Kozak Kim head `fb5e1686` is a descendant of main. PR #415 → #416 → #417 remains open/Draft; documentation/test PR #419 is open/Draft and stacked on #417. Exploratory PR #418 was closed unmerged after its candidate was found outside the discrepancy ledger; its branch is preserved. PRs #411/#414/#371 were inspected and left untouched as out of scope. |
| 1 — Source and licensing | PARTIAL / EVIDENCE-LIMITED | Source register: 167 rows (157 REVIEW_REQUIRED, 7 MANUAL_CLASSIFICATION_REQUIRED, 2 item-level licenses, 1 NOT_APPLICABLE). NIKL MCFAQ 5716 directly supports Hangul readings 삶의[살믜]/[살메], not IPA; project IPA candidates remain provisional. Item-level NIKL reuse terms remain unchecked. |
| 2 — Rule and data integrity | PARTIAL / EVIDENCE-LIMITED | C01–C07 profile literature and C09 length sources are recorded; C08 has eight contexts, five reconstructed because the original extraction table is missing. Two exact R013 same-eojeol licenses have full-sentence Python/browser tests. No new rule is justified for the five native abstentions: three R002 boundary cases, one R003 noisy-form case, and 삶의 pending independent IPA. `유사성` remains unresolved; no suffix-wide `-성` rule. |
| 3 — Independent evaluation corpus | PARTIAL | Seven blind C01–C07 packets contain 42 entries / 39 source rows; no independent reviewer submissions. UGTPHON and SIGMORPHON multi-engine comparisons completed, but both are diagnostic and not normative IPA gold. Training readiness remains NOT READY: zero additions explicitly marked independently adjudicated IPA gold and 24 frozen holdout cases without IPA gold. |
| 4 — Runtime correctness | PASS for verified head `fb5e1686`; broader parity PARTIAL | Run 41420395798: Python/data integrity and browser regression/build/generated-page checks PASS; browser 1,374/1,374. On continuation test head `4225cea7`, push run 41425704134 and PR run 41425711289 also PASS (Python/data, browser/build/generated pages, 1,374/1,374); extraction run 41425711296 PASS. Browser G2P 41420395791, extraction 41420395790, native pair 41420395800, UGTPHON 41420395792, morphology consensus 41420395813, adapter smoke 41420395784, multi-engine 41420395805 all PASS. NIKL metadata inventory, CharsiuG2P and ByT5 SKIPPED. Local pytest/npm not run. Added a regression guard for the four real R002/R003 native abstentions; existing `삶의` regression continues to protect the official variants and diagnostic-only IPA status. |
| 5 — Product quality | BLOCKED / EVIDENCE-LIMITED | No independent Ukrainian target review or user study. Korean IPA metrics do not validate Ukrainian orthography. |
| 6 — Release and independent review | BLOCKED | Two qualified blind IPA submissions, C08 provenance/prosody, C09 vowel quality/syllabification, C10 AP/IP contract, item-level rights and Ukrainian target review remain outstanding. |

### Latest paired evidence

- Browser UGTPHON, run [41420395792](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41420395792), artifact `13129915994`: 2,699 shared; exact match 53.4272% for both; Kozak CER 8.0794% vs g2pK 8.2138%; delta −0.1344 pp; 95% sentence-cluster CI [−0.2246, −0.0531] pp.
- Native UGTPHON, run [41420395800](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41420395800), artifact `13130305158`: 2,698 shared; Kozak exact 53.0393% / CER 9.0744%; g2pK on the same subset exact 53.1134% / CER 9.2304%. Five native abstentions; zero engine errors. g2pK has a small exact-match point edge; Kozak has lower CER.
- Ten-engine run [41420395805](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41420395805), artifact `13129993707`: UGTPHON native 2,698 scored (exact 53.0393%, CER 9.0744%, PER 9.5378%) vs g2pK 2,703 (exact 53.0892%, CER 9.2285%, PER 9.6472%); SIGMORPHON native 998 (exact 35.8717%, CER 14.6100%, PER 16.1721%) vs g2pK 999 (exact 35.3353%, CER 14.8222%, PER 16.3126%). Denominators differ; these are per-engine aggregates, not paired deltas.
- All comparisons use a shared project segment-to-IPA renderer for g2pK surface output. Results are diagnostic, not normative IPA gold, not an independent native g2pK IPA encoder, and not a Ukrainian-target evaluation.

**Disposition: research prototype; review-packet-ready, not research-certified or release-ready.**

---

# Release Acceptance Gates

A release is not accepted merely because the build succeeds or documentation describes intended behavior. Each gate requires recorded evidence. Mark each gate not_assessed, pass, fail, or blocked; link the relevant commit, report, CI run, corpus version, or deployment check.

## Gate 0 — Repository integrity
- [ ] Default branch and commit SHA recorded.
- [ ] Branches, PRs, and relevant issues inventoried; pagination limitations noted.
- [ ] Valuable unmerged work reviewed and assigned a disposition.
- [ ] No destructive cleanup without preserving useful history.

## Gate 1 — Source and licensing
- [ ] Normative claims point to exact official source passages and article identifiers.
- [ ] Source conflicts are recorded and resolved with rationale or left explicitly unresolved.
- [ ] Third-party code/data versions and licenses are recorded.
- [ ] Attribution, redistribution, and derivative-work obligations are satisfied.
- [ ] No unsupported source-completeness claim is made.

## Gate 2 — Rule and data integrity
- [ ] Every in-scope rule has a stable identifier.
- [ ] Conditions, exclusions, ordering dependencies, and exceptions are documented.
- [ ] Canonical data is identified; generated artifacts are reproducible.
- [ ] Duplicate/conflicting rules are detected and dispositioned.
- [ ] Uncertain cases remain explicitly uncertain.

## Gate 3 — Independent evaluation corpus
- [ ] Gold examples have source/provenance metadata.
- [ ] Expected values are independently reviewed or directly sourced.
- [ ] Positive, negative, boundary, interaction, and regression cases exist.
- [ ] Holdout separation and leakage risks are documented where relevant.
- [ ] Corpus coverage and blind spots are reported.

## Gate 4 — Runtime correctness
- [ ] Relevant automated tests pass with exact commands and environment recorded.
- [ ] Korean surface pronunciation and IPA are evaluated separately from Ukrainian rendering.
- [ ] Browser, Python, CLI, and API are tested independently where supported.
- [ ] Cross-runtime differences are measured and documented.
- [ ] Error handling, unsupported input, and fallback behavior are tested.
- [ ] No silent engine substitution or confidence-status loss occurs.

## Gate 5 — Product quality
- [ ] Public interface reflects the reviewed source revision.
- [ ] IPA and Ukrainian output match the documented contract.
- [ ] User-facing uncertainty and limitations are visible.
- [ ] Accessibility, responsive layout, performance, and failure states are checked.
- [ ] Documentation and examples match released behavior.

## Gate 6 — Release and independent review
- [ ] CI/build evidence is tied to the release commit.
- [ ] Deployment is verified from the public URL or equivalent evidence.
- [ ] Relevant branch changes are integrated or explicitly deferred with reasons.
- [ ] Independent review challenges source coverage, corpus quality, architecture, and completion claims.
- [ ] Remaining defects and risks are published.
- [ ] Release decision and reviewer evidence are recorded.

## Release report template
- Release/version:
- Commit SHA:
- Date:
- Gate statuses:
- Test commands and results:
- Evaluation corpus/version and metrics:
- Cross-runtime differences:
- Deployment evidence:
- Known limitations:
- Deferred issues and rationale:
- Reviewer:
- Decision: accepted / rejected / conditional

## Historical evidence snapshot — 2026-10-21 (superseded by latest snapshot above)

This status snapshot supersedes the untouched template checkboxes above for the current mainline and the follow-up branch. It is not a release acceptance decision.

| Gate | Status | Evidence / reason |
|---|---|---|
| 0 — Repository integrity | PARTIAL | Main at `a50ce37cb6052d74ea8ad34c0baf74a91bac7378` at session start; 173 branches inventoried across two API pages; zero open PRs and zero open issues at inspection. Sixteen relevant branches were compared with main. Most are heavily behind/diverged; no blind merges/cherry-picks were made. The branch inventory is a snapshot, not a deletion or cleanup pass. |
| 1 — Source and licensing | PARTIAL / BLOCKED | NIKL Standard Pronunciation Rules page and selected rule examples checked; upstream g2pK 0.9.4 and ntdgo package 1.0.1 metadata/licenses checked. Vendored Apache-2.0 notice and license exist. Repository-wide root LICENSE remains an owner decision; target-source reuse and Kovalchuk institutional-copy verification remain open. |
| 2 — Rule and data integrity | PARTIAL | The rule-coverage matrix is now populated for R001–R016 plus article inventory and IPA→Ukrainian mapping. Exact morphology licenses and generated-corpus gates exist. Productive morphology, full lexical coverage, and independent source adjudication remain incomplete. |
| 3 — Independent evaluation corpus | PARTIAL | The 18-case surface fixture now separates pinned-port outputs from normative comparators: 11 directly attested NIKL examples/Q&A and 7 rule-derived candidates. All 18 still have `ipaGoldStatus=not_independently_adjudicated`; there is no holdout accuracy estimate. See `docs/audits/SURFACE-REGRESSION-SOURCE-ADJUDICATION-2026-10-21.md`. |
| 4 — Runtime correctness | PASS for recorded mainline CI; follow-up branch pending CI | Mainline exact-head CI passed browser tests/build, Python 3.11/3.12/3.13, system verification, corpus artifacts, and Pages deployment. The follow-up branch exact-head CI passed: tests/build/Python 3.11–3.13 [39601258671](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39601258671), browser G2P integration [39601258672](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39601258672), system verification [39601258670](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39601258670), and corpus artifacts [39601258668](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39601258668). The changes are eligible for merge; scientific and owner-dependent release gates remain open. Local tests are unavailable in this API-only execution environment. |
| 5 — Product quality | PARTIAL | Public UI now states that practical mode reproduces the JS port and may differ from NIKL. A direct interactive live-site test of the full long passage, mobile/responsive behavior, and assistive-technology flow was not completed in this session. |
| 6 — Release and independent review | BLOCKED for a scientifically validated release | Mainline is a technically deployed research preview. The public HTTP and repository-fixture headless browser smokes are verified. The exact prior user-pasted passage (if different), independent IPA gold, independent Ukrainian target-policy validation, and the project-wide license decision remain unresolved. Do not label this a validated transcription standard. |

### Exact workflow evidence on the previously merged practical-mode commit

- Browser G2P integration: [39597726122](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39597726122)
- General tests / build / Python 3.11–3.13: [39597726175](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39597726175)
- System verification: [39597726128](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39597726128)
- Master table / corpus artifacts: [39597726141](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39597726141)
- Pages deployment for code merge commit: [39598199808](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39598199808)

### Follow-up branch acceptance

Branch: `fix/soft-morphology-parity-and-release-gates-2026-10-21`.

Added:
- fail-closed Python soft-liaison guard aligned with browser semantics for 어/아, ㅎ clusters, and §15-sensitive environments;
- shared cross-runtime fixture and Python/JavaScript tests;
- a source-status gate separating normative surface candidates from port expectations;
- public UI disclaimer and correction of stale manifest/status claims;
- source register and rule coverage matrix updates.

**Do not merge until CI verifies the shared parity tests and static build.** Remaining scientific and owner-dependent blockers are not merge blockers for this bounded code/docs follow-up, but they remain release blockers.


### Final exact-head CI and live browser result — 2026-10-21

Code/deployment commit `dae8ebdabb396d1be51afbe891d80c9c48a29f1c`; code-equivalent mainline docs/evidence commit `a8996112a01ec43f90b7c297b975906e4b44ab83).

- Tests/build/Python 3.11–3.13: PASS [39604039126](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39604039126).
- System verification: PASS [39604039157](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39604039157).
- Corpus generation/artifacts: PASS [39604039164](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39604039164).
- Pages deploy, public HTTP smoke and headless Chromium interaction: PASS [39604039154](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39604039154).
- The browser smoke exercised the 1,443-character repository fixture and verified non-empty Ukrainian/IPA output, the practical JS-port mode, and absence of page errors. It does not establish scientific accuracy or prove identity with the earlier user-pasted passage.


## Current native research-engine evidence snapshot — 2026-10-23

This addendum supersedes technical-gate observations from the older snapshot above; it does not change scientific/rights blockers into passes.

| Gate | Current status | Evidence / remaining acceptance criterion |
|---|---|---|
| 0 — Repository integrity | PARTIAL | PRs #257–#260 merged; exact merge commits and CI evidence are in the native-engine report and canonical handoff. Post-merge Pages deployment was not independently verified for these native-only changes. |
| 1 — Source and licensing | PARTIAL / BLOCKED | Live NIKL inventory workflow remains skipped because the source crawl is blocked (HTTP 403). Item-level KOGL markings remain unchecked for many records; project root license remains owner-dependent. |
| 2 — Rule and data integrity | PARTIAL | Raw base and every dated lexical overlay are audited for primary/alternate IPA syntax and syllable alignment. Every token must map to a core source feature vector. This does not adjudicate phonetic truth or exhaust all article subparagraphs/exceptions. |
| 3 — Independent evaluation corpus | BLOCKED_SPECIALIST_ADJUDICATION | The 20-case broad-IPA queue remains unadjudicated. Acceptance requires two distinct qualified reviewers, independent transcription/review, explicit length/boundary decisions, and documented reconciliation. Ukrainian target review is separate. |
| 4 — Runtime correctness | PARTIAL | Exact PR-head CI passed Python 3.11–3.13, web tests, system/data integrity, browser/build, generated artifacts, and optional g2pK integration. Local tests were not run in the API-only session. |
| 5 — Product / deployment | PARTIAL | Native API now retains source word/syllable boundaries and renderer preserves word spaces. Live public deployment/smoke for these specific merge commits was not checked. |
| 6 — Release / independent review | BLOCKED | Independent IPA and Ukrainian target evaluation, full rule/exception coverage, item-level rights, and source-access closure remain acceptance blockers. |

Readiness: **research preview / partial prototype**, not release-ready as a scientifically validated transcription standard. The skipped NIKL job is not a pass.


## Native empty-input fail-closed gate — 2026-10-23

| Gate | Status | Evidence / reason |
|---|---|---|
| Empty-input contract | DONE_VERIFIED at code/test head | PR #261 branch `research/native-empty-input-fail-closed-2026-10-23`; shared validation rejects empty/whitespace-only input and unsupported characters before native analysis; empty target segment lists remain unresolved. |
| Regression verification | PASS at implementation/test head `052f8ef0155be23ad86b8f58f94b8c7a5ffa3af6` | Tests/Python 3.11–3.13/web build [40006290986](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40006290986); system/browser/Python integrity [40006290971](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40006290971); corpus artifacts [40006290630](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40006290630); optional g2pK [40006292252](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40006292252). |
| Live official-source inventory | BLOCKED / skipped | The workflow's live NIKL inventory job was skipped; no pass is claimed. |
| Scientific release acceptance | BLOCKED | Independent IPA gold, Ukrainian target review, complete normative rule coverage, item-level licensing evidence, and source access remain outstanding. |
| Final PR acceptance | DONE_VERIFIED for PR #261 | PR #261 merged as `1860616a15a664ef189ffdaff50fe559aa1339a5` after final-head tests/Python 3.11–3.13/web [40006505307](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40006505307), system verification [40006505329](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40006505329), corpus artifacts [40006505319](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40006505319), and optional g2pK [40006505314](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40006505314) passed. Scientific release gates remain blocked. |


## Native IPA fortis-feature gate — 2026-10-23

| Gate | Status | Evidence / reason |
|---|---|---|
| Source fortis distinction | DONE_VERIFIED at implementation/test head | PR #262 adds `fortis` to supported source vectors and tests plain/fortis/aspirated stops and fortis affricates. |
| Registry-wide feature coverage | PASS at head `a7b159baccba147837d979e3428a6cca486662b1` | Raw base and overlay IPA audit now requires `consonantal`, `syllabic`, and `fortis`; candidate selection preserves source feature provenance. |
| Regression CI | PASS at implementation/test head | Tests/Python 3.11–3.13/web [40006952606](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40006952606); system/browser/Python integrity [40006952310](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40006952310); corpus [40006952531](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40006952531); optional g2pK [40006952377](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40006952377). |
| Ukrainian target fortis policy | PARTIAL / evidence-limited | No target-side fortis feature is defined in the reviewed Ukrainian feature schema; no ranking weight or target mapping was invented. |
| Live source inventory | BLOCKED / skipped | NIKL inventory job skipped. |
| Final PR acceptance | PENDING | Re-run exact-head CI after the documentation commits. |


## Direct IPA adapter empty-input gate — 2026-10-23

| Gate | Status | Evidence / reason |
|---|---|---|
| IPA input contract | DONE_VERIFIED at implementation/test head | PR #264 validates string input before target-inventory initialization and rejects an empty supported-token sequence. |
| Regression CI | PASS at head `4c7bda56c6feda4b82b1ffa9c9028c7fb02d8ce3` | Python 3.11–3.13/web [40007944889](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40007944889); system/browser/Python integrity [40007944954](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40007944954); corpus [40007945023](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40007945023); optional g2pK [40007945019](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40007945019). |
| Live official-source inventory | BLOCKED / skipped | NIKL inventory job skipped, not passed. |
| Scientific release acceptance | BLOCKED | Independent IPA gold, Ukrainian target review, complete normative coverage, item-level rights evidence, and permitted source access remain outstanding. |
| Final PR acceptance | DONE_VERIFIED for PR #264 | PR #264 merged as `5bb9178243604d169c2209671a953f8683b48408` after final-head tests/Python 3.11–3.13/web [40008141619](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40008141619), system verification [40008141681](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40008141681), corpus artifacts [40008141709](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40008141709), and optional g2pK [40008141856](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40008141856) passed. Scientific release gates remain blocked. |

## Current scientific release blocker snapshot — 2026-10-23

| Gate | Status | Evidence / acceptance criterion |
|---|---|---|
| Independent IPA evaluation | BLOCKED_SPECIALIST_ADJUDICATION | Existing queue: 20 cases; reviewer A 0/20, reviewer B 0/20. Requires two distinct qualified reviewers, independent transcription, and documented reconciliation. |
| Ukrainian target evaluation | BLOCKED_SPECIALIST_REVIEW | Requires separate independent review of IPA→Ukrainian mappings, ambiguity, and orthographic readability; source IPA adjudication does not close this gate. |
| Normative rule coverage | PARTIAL, finite-example coverage mapped | The dedicated article fixture maps all 30 articles: 29 `verified`, Article 1 `not-applicable`; the separate phenomenon matrix does not prove atomic exhaustive coverage of every subparagraph, exception, variant or productive environment. |
| Source rights | BLOCKED_RIGHTS_REVIEW | Current source register has 100 data rows; item-level KOGL marking and reuse scope remain unchecked for multiple records. |
| Official-source access | BLOCKED_EXTERNAL_ACCESS | Live NIKL inventory remains skipped/blocked; do not count a skipped job as a pass. |
| Pages deployment smoke | DONE_VERIFIED for main commit `dae9ed1bf5806fd8d33d86e70e0fb607b998d04e` | Post-merge Pages workflow [40009408019](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40009408019) passed Python 3.11/3.12/3.13, browser tests/build, public HTTP smoke, and live Playwright practical-mode interaction. The new regression test on PR #268 still needs exact-head CI. |
| Release readiness | BLOCKED | Research preview / partial prototype only; no scientific release claim until independent review, atomic coverage, rights, source access and deployment gates have evidence. |

## Corrected normative-coverage and rights snapshot — 2026-10-23

The dedicated `tests/fixtures/standard-pronunciation-rule-coverage.json` maps articles 1–30 in order (29 `verified`, Article 1 `not-applicable`). The CI gate verifies evidence-index integrity, including exact test-title references. This is finite normative-example coverage, not a claim of exhaustive productive or lexical/morphological coverage. `research/RULE-COVERAGE.csv` is a separate cross-runtime phenomenon matrix.

Current main `dae9ed1bf5806fd8d33d86e70e0fb607b998d04e` has 100 data rows in `research/SOURCE-REGISTER.csv`; multiple records still lack item-level KOGL marking review. The 20-case IPA queue has 0/20 independent submissions in each reviewer slot. The Pages smoke assertion fix is merged and post-merge public HTTP + Playwright smoke passed in run 40009408019. The live NIKL inventory step was skipped/blocked, not passed.

Readiness remains research preview / partial prototype, not a scientifically validated release.

## Post-merge Pages verification — 2026-10-23

Deployment verification is `DONE_VERIFIED` for main commit `dae9ed1bf5806fd8d33d86e70e0fb607b998d04e`: [run 40009408019](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40009408019) passed Python 3.11–3.13, browser tests/build, public HTTP smoke and live Playwright practical-mode interaction. This verifies the deployment workflow and tested UI path for that commit only. The live NIKL source inventory was skipped/blocked, not passed. The added smoke-contract regression test remains pending exact-head CI on PR #268.

## Follow-up branch — source-register rights audit, 2026-10-23

Main `b795575c0d8b122123561c682e510ed5c171b5cc` has passed tests, system verification, corpus artifact generation, and deployed Pages public HTTP + live Playwright smoke. These checks verify the current software/deployment path, not scientific correctness.

The new branch `research/source-rights-ledger-validator-2026-10-23` adds a read-only CSV parser/auditor and a conservative rights-review queue generated from `research/SOURCE-REGISTER.csv`. The report separates explicit unresolved status from ambiguous free-text status; it does not modify the register or infer legal permission. Exact-head CI is pending. Source-rights acceptance remains blocked until item-level evidence is reviewed.

The read-only rights triage on the current 100-row register yields 96 `REVIEW_REQUIRED`, 2 `MANUAL_CLASSIFICATION_REQUIRED`, 1 `ITEM_LEVEL_LICENSE_RECORDED`, and 1 `NOT_APPLICABLE_RECORDED`. These counts describe register wording only and do not grant reuse permission or replace item-level human review.

## Follow-up branch — blinded IPA review packet, 2026-10-23

Main `1f91d0c3817153d8a07004778ed916fda39d4ec5` passed tests, Python 3.11–3.13, browser G2P, system verification, corpus artifacts, and Pages live smoke ([run 40012122568](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40012122568)).

The new branch `research/blinded-ipa-review-packets-2026-10-23` provides a one-way, read-only projection of the canonical 20-case IPA queue for reviewer A or B. It hashes the exact queue revision and omits candidate IPA, the other reviewer’s record, reconciliation, target review, and source notes. Exact-head CI remains required; reviewer submissions themselves are external evidence and are not simulated by code.

## Current mainline status after PR #270 / #271 — 2026-10-23

Main is `df733c7f7afdf1262bea6c46d07876d6f315ccaf`. Exact-head PR #271 CI passed 1,195 Node tests (0 failures), Python 3.11–3.13, system verification, browser G2P and corpus artifacts. Post-merge main tests, system verification, browser G2P and corpus artifacts passed. Pages run [40012736801](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40012736801) completed successfully: deploy, public HTTP smoke, and live Playwright practical-mode interaction passed.

Source rights triage: 100 rows; 96 review required, 2 manual classification required, 1 item-level license recorded, 1 not applicable recorded. This is not a permission decision. IPA review tooling is ready, but independent submissions remain 0/20 in each slot. The live NIKL inventory is skipped/blocked, not passed.

## Follow-up branch — validating reviewer submissions

The branch `research/validate-ipa-review-submissions-2026-10-23` pairs the blinded packet generator with a strict returned-packet validator. The validator checks exact queue revision hash, all case IDs, unchanged source evidence, no forbidden extra fields, reviewer slot, and required review metadata/values. It does not grade IPA or assert that a reviewer is qualified. The test fixtures are synthetic only and must never be treated as linguistic evidence. Merge only after exact-head CI passes.

## Follow-up branch — NIKL article reference index

A repeatable test-reference index is proposed in `research/nikl-article-test-index-2026-10-23`. It records explicit filename and text references for articles 1–30, including missing references, without inferring unlisted range members. It is not an exhaustive coverage report. Acceptance still requires source-backed atomic rule inventory and linked positive, negative, interaction, runtime-parity, and independent-review evidence.

## Exact-main evidence checkpoint — 2026-10-23

At main snapshot `3a2052c9c27d7af6b5efa7c744d9e2ef14a70d41`, CI recorded 1205 Node tests passing with zero failures, Python 3.11/3.12/3.13 passing, browser G2P integration passing, system browser regression/build and Python integrity passing, and master table/research artifact generation passing. Pages run [40015664039](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40015664039) subsequently completed successfully, including public HTTP and live Playwright practical-mode smoke.

The official-source inventory job explicitly logged HTTP 403; its workflow handling as a nonfatal blocked dependency is not evidence that source crawling succeeded. The release gate remains blocked by independent IPA review (0/20 submissions in each slot), Ukrainian target-layer review, unproven atomic article coverage, and unresolved item-level rights (96 review-required, 2 manual classification, 1 license-recorded, 1 not applicable out of 100). The reference index is not coverage proof.


## Follow-up exact-form IPA adjudication guard — 2026-10-24

Branch: `research/native-engine-unresolved-cases-2026-10-24`; PR #281.

| Gate | Status | Evidence / acceptance criterion |
|---|---|---|
| Exact surface-Hangul evidence for 삶의 | DONE_VERIFIED | NIKL MCFAQ 5716 attests [살믜] and [살메]. These are Korean pronunciation spellings, not IPA. |
| Form-specific IPA acceptance | DONE_VERIFIED for guard behavior | The dated overlay `data/korean/lexical_additions_ipa-adjudication-2026-10-24.csv` marks the project-rendered `sal.mɰi` candidate as `diagnostic_only_unresolved_pronunciation` pending review. Native API keeps IPA inspectable, adds an `IPA_ADJUDICATION` unresolved context, and blocks Ukrainian output for this form. Regression tests cover the status and target block. |
| Runtime / data integrity | PASS at code/test state `ea14a6d9b7f332a3b88a181d841bb34841eb893d` | Tests + Python 3.11–3.13 + web build [40027594483](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40027594483); system verification [40027594485](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40027594485); corpus artifacts [40027594415](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40027594415); optional g2pK [40027594547](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40027594547); UGTPHON diagnostic [40027594361](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40027594361). |
| Live official-source inventory | BLOCKED / skipped | The official NIKL metadata-only job was skipped; do not count as pass. |
| Independent IPA gold | BLOCKED_SPECIALIST_ADJUDICATION | Two qualified reviewers must independently adjudicate IPA convention, ㅢ realization, syllable boundaries, and accepted alternatives. |
| Ukrainian target quality | BLOCKED_SPECIALIST_REVIEW | Separate review on frozen, adjudicated IPA inputs; evaluate phonetic preservation and Ukrainian reader usability separately. |
| Compact morphology | BLOCKED_INPUT_ANALYSIS | `많이본` and `좋아보인다고` remain unresolved without explicit segmentation or validated morphology/spacing analysis. |
| Scientific release | BLOCKED | Current status remains research preview / partial prototype. CI verifies implementation, not phonetic truth or target-layer quality. |

The later commits `0348043653e7489e98e0f68dc2bb9a820e9cb99a` and `baff6c24c996fc0d92a34ef808d24a4d031d06a8` are documentation-only additions after the green code/test state; the Python/CSV/test implementation did not change after the verified code/test state. Local execution was unavailable because GitHub DNS resolution failed in this environment.


### 2026-10-24 correction after completed ㅢ literature search

- **Primary candidate updated:** 삶의 [살믜] → candidate broad IPA `sal.mi`; official alternative [살메] → `sal.me`. This follows the reported general surface pattern in Park, Cho & Han (2016), DOI 10.17959/SPPM.2016.22.1.35, but the paper does not directly measure 삶의. Both remain diagnostic-only and require independent adjudication.
- **Variation representation:** the native IPA result now exposes `ipa.lexical_alternatives`; it does not silently select the alternate as a Ukrainian target.
- **Target-layer guard:** lexical target reference is provisionally aligned to `салмі`, but the transliteration API returns no Ukrainian output while the IPA adjudication gate is unresolved.
- **Independent reviewer queue:** expanded from 20 to 21 cases, adding IPA-021 for 삶의. The extra case has an official NIKL source URL and no candidate IPA; the queue remains blinded and reviewer fields remain empty. The 20-case fixed-count assumptions in packet/validator tests were replaced with canonical queue-size assertions.
- **Source registry:** added SRC-PARK-CHO-HAN-2016-UI as limited corpus/acoustic evidence; exact-form coverage and item-level reuse rights are still unverified.
- **Verification:** system verification run 40028573329 and tests run 40028573395 passed after the IPA/queue changes; the official NIKL metadata-only job was skipped. The source-register row and corresponding expected row-count/rights-triage test were updated afterward; verify the newest CI runs before marking the full current branch green.


### Final closeout — 2026-10-24

Latest executable/test changes passed all available CI at code/test commit `30f1eab3043148193a74fb5d977033b74937726c`: [tests](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40028810510), [system verification](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40028810736), [corpus artifacts](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40028810589), [g2pK integration](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40028810621), and [UGTPHON diagnostic](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40028810616). The official NIKL inventory was skipped. A subsequent source-register wording-only commit updated the queue count to 21; CSV structure remains valid (102 rows, 12 columns, no width errors).

The engine now uses `sal.mi` as the better-supported broad-surface candidate for [살믜], exposes `sal.me` as a separate alternative for [살메], marks both diagnostic-only, and blocks Ukrainian target output. The 21-case blinded reviewer queue includes IPA-021 삶의 with no candidate IPA and no reviewer data. Full scientific acceptance remains **BLOCKED_SPECIALIST_ADJUDICATION** and **BLOCKED_SPECIALIST_REVIEW**; release readiness remains research preview / partial prototype.

### NIKL inventory follow-up — actual execution evidence (2026-10-24)

The earlier status “skipped” described the ordinary PR run only. The gate was then explicitly executed on diagnostic branch `research/nikl-metadata-inventory-2026-10-24` using the existing metadata-only crawler and three official URL variants:

| Workflow run | Endpoint variant | Crawl outcome |
|---|---|---|
| [40029487614](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40029487614) | `www.korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002` | BLOCKED: HTTP 403 |
| [40029571329](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40029571329) | `www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002` | BLOCKED: HTTP 403 |
| [40029630066](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40029630066) | `korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002` | BLOCKED: HTTP 403 |

The collector's exact block reason is “Official source denied or rate-limited this request (HTTP 403); do not bypass access controls.” The workflow job can conclude success because `continue-on-error` and the classifier intentionally treat this specific block as an evidence-bearing warning. This is **not** an accepted inventory: no complete manifest was emitted. The official page is visible in public search-index results, but direct open also returns 403; indexed snippets cannot prove complete 1–30 coverage or source/article hashes. The first run's log artifact is [available here](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40029487614/artifacts/12533748777).

| Gate | Current status | Acceptance criterion |
|---|---|---|
| Official NIKL source inventory | **BLOCKED_EXTERNAL_ACCESS** | Obtain permitted direct retrieval or an official export; validate all 30 articles with zero missing/duplicate/incomplete records; emit and audit metadata-only source/article hashes and manifest. Do not bypass access controls or retain full text before terms review. |

This replaces “skipped” as the overall task status: the collector has now been attempted three times against approved official endpoints, with the access block evidenced and classified. The blocker remains external source access, not an unrun job or an untested parser.


## NIKL local HTML inventory update — 2026-10-24

This entry supersedes earlier descriptions of the technical inventory as merely skipped. The exact repository-held `한국어 어문 규범.htm` was parsed by the existing local-import route on dedicated branch `research/nikl-local-html-import-2026-10-24`.

| Gate | Status | Evidence / remaining acceptance |
|---|---|---|
| Article inventory from the committed HTML | DONE_VERIFIED | [Import run 40072018648](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40072018648), [PR-head parity tests 40072260312](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40072260312), [main schema/reproducibility run 40072283788](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40072283788), and [main tests run 40072283801](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40072283801); 30/30 articles; zero missing, duplicate, unexpected, or incomplete records; metadata-only manifest at `reports/nikl/standard-pronunciation-manifest.json`; source SHA-256 `11dccd3c6eafb5167a6f448c2ccb5fc45fd698c5b2d1570ed3d1e5c177fa7a1e`. |
| Authenticity of the local capture as a complete, unmodified official response | BLOCKED_EXTERNAL_ACCESS | Direct NIKL HTTP endpoints previously returned 403; local import records no HTTP status, retrieval timestamp, or robots decision. Acceptance requires an authorized official export/capture provenance or permitted direct retrieval. |
| Rights / terms for article text and derived redistribution | BLOCKED / not_assessed | No permission is inferred from the presence of the HTML in the repository. Review applicable source terms and item-level rights before retaining or redistributing article text. |
| Human source adjudication | PARTIAL / DONE_VERIFIED for article lead-ins | All 30 article lead-ins and their first separately labelled `해설` paragraphs are recorded independently against the committed HTML snapshot; Git blob identity is checked in CI. A 19-case native-engine regression now pins source-backed Korean surface/IPA pairs and optional-reading metadata. Full subparagraph/table/example-level independent adjudication remains open; do not promote explanatory illustrations to normative gold without source classification. See `docs/NIKL-HUMAN-REVIEW-2026-10-24.md`. |
| Scientific release acceptance | BLOCKED | Independent broad-IPA adjudication and Ukrainian target-layer review remain outstanding; source inventory completion alone is not a release gate pass. |

The importer manifest is metadata-only: per-article title, anchor, normalized character count, extraction status, and SHA-256 are retained; raw HTML and article text are not. The workflow validates the schema and requires re-generated metadata to match the committed manifest except for the naturally changing `importedAt` timestamp.


### NIKL manifest schema v2 metadata boundary — 2026-10-24

The repository-held HTML inventory and schema v2 metadata-boundary correction are `DONE_VERIFIED` for technical completeness (30/30 source blocks; source SHA-256 `11dccd3c6eafb5167a6f448c2ccb5fc45fd698c5b2d1570ed3d1e5c177fa7a1e`). PR #284 changes the article `title` to the label only, records `normativeTextSha256`/`normativeCharCount`, and explicitly labels the larger block hash as including official commentary and examples. Exact-head tests [40074199214](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40074199214), system verification [40074199217](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40074199217), NIKL schema/reproducibility [40074199284](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40074199284), and corpus artifacts [40074199207](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40074199207) all passed on the tested code snapshot. Capture authenticity, source reuse terms and human rule/example spot-check remain `BLOCKED` / evidence-limited. This is not linguistic or product-release acceptance.


## Human review of saved official NIKL HTML — 2026-10-24 (PR #286)

| Task | Status | Evidence / remaining acceptance criterion |
|---|---|---|
| Article lead-in inventory and normative/explanatory separation | DONE_VERIFIED | `tests/fixtures/nikl-article-review-1-30.json` records all 30 article lead-ins and first `해설` paragraphs separately. `tests/nikl-article-review-1-30.test.mjs` verifies ordering, anchors, exact normalized text and the saved HTML Git blob SHA. |
| Cross-rule Korean surface and broad-IPA regressions | DONE_VERIFIED at tested PR head | `tests/nikl-human-review-surface-regression.test.mjs` checks 19 source-backed cases against the native engine and lexical evidence; optional readings remain explicit. CI tests run 40075240569 passed. |
| Browser/system and Python regression verification | DONE_VERIFIED at tested PR head | System verification run 40075240571 passed browser tests/build, Python regression/data integrity, and the metadata-only NIKL inventory workflow's expected blocked-dependency classification. Corpus/artifact run 40075240593 passed. Python 3.11, 3.12 and 3.13 matrix jobs passed in run 40075240569. |
| Live NIKL retrieval | BLOCKED_EXTERNAL_ACCESS | Direct official endpoints return HTTP 403. The committed HTML was used as a reproducible snapshot; no access-control bypass was attempted and the live crawl is not marked as passed. |
| Full rule/subparagraph adjudication, independent IPA gold and Ukrainian target review | PARTIAL / BLOCKED_SPECIALIST_REVIEW | The new review does not claim exhaustive human adjudication of every table, exception, cross-reference or productive environment. IPA and Ukrainian adaptation remain separate layers; release readiness remains research preview / partial prototype. |

Merged PR: https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/286  
Merge commit: `c4efa90e1b24b33a8692c383f58b6bf966506871`.


## Follow-up branch — source-backed complex-coda regression expansion, 2026-10-24

| Task | Status | Evidence / acceptance boundary |
|---|---|---|
| Extend exact-form NIKL surface/IPA regression | DONE_VERIFIED — PR #288 merged | Cross-rule engine test covers 24 source-backed Korean surface/project-IPA pairs, including five added lexical forms: 늙고[늘꼬], 않았다[아낟따], 얇은[얄븐], 읽어[일거], 헛웃음[허두슴]. A sixth case, 긁고[글꼬], is stored in `tests/fixtures/nikl-surface-only-complex-coda.json` and guarded by `tests/nikl-surface-only-complex-coda.test.mjs`; its source is NIKL Online Q&A qna_seq=328946, https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=328946. The surface is attested, but the source supplies no IPA, so the Python pipeline's existing unresolved-status guard remains in force and the form is not added to the lexical IPA/target table. |
| IPA provenance | PARTIAL / project analysis | The cited NIKL pages attest Hangul pronunciation spellings, not IPA. Broad IPA values are explicit project analysis and must remain independently adjudicated. |
| Ukrainian target | BLOCKED_SPECIALIST_REVIEW | Target syllables remain provisional and are not normative gold labels. |
| Generalization to productive morphology / unseen compounds | BLOCKED_INPUT_ANALYSIS | Exact-form examples must not be generalized to all ㄼ/ㄺ stems or unknown compounds without evidence and morphology. |
| Release readiness | BLOCKED | Research preview / partial prototype. The independent IPA queue, Ukrainian target review, source rights and permitted live-source retrieval remain open. |

Merged PR: https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/288  
Merge commit: `94b59752ebcd9b38f0e7a537dd662e3fea1f3ac4`. Exact-head CI at PR head `57365db812f7d428ccfc6434121c2233d1f0d8db` passed: 1,213 Node tests (0 failures), Python 3.11/3.12/3.13, browser tests/build, Python regression/data integrity, and corpus artifact generation. Run links: [tests 40075912255](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40075912255), [system verification 40075912274](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40075912274), [corpus artifacts 40075912368](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40075912368). [Paired native-vs-g2pk diagnostic 40075912232](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40075912232) and [UGTPHON diagnostic 40075912262](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40075912262) passed. The multi-engine diagnostic benchmark [40075912330](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40075912330) was still running at the last check; its result is not claimed here.


The first exact-head CI run for PR #288 exposed an important acceptance failure: adding `긁고` to the lexical table changed its Python status from `unresolved` to `provisional`, even though the source only attests Hangul surface spelling and does not provide IPA. That promotion was reverted. The source is now preserved in a separate surface-only fixture with `ipa_candidate: null`, `ukrainian_target: null`, and an explicit unresolved expectation. The five other new exact-form regressions use already-existing project IPA candidates and do not claim independent IPA gold.


## Post-merge verification — complex-coda review follow-up, 2026-10-24

| Task | Status | Evidence |
|---|---|---|
| Exact-form regression expansion and surface-only guard | DONE_VERIFIED | PR #288 merged to main as `94b59752ebcd9b38f0e7a537dd662e3fea1f3ac4`; source-backed IPA candidates are regression-pinned separately from the `긁고` surface-only evidence. |
| JavaScript regression suite and production build | PASS | [Workflow 40075912255](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40075912255): 1,213 tests, 1,213 passed, 0 failed; build passed. |
| Python matrix | PASS | Python 3.11, 3.12 and 3.13 jobs passed in workflow 40075912255. |
| Browser/system verification | PASS | [Workflow 40075912274](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40075912274): browser tests/build and Python regression/data integrity passed. The metadata-only NIKL job's success is not a claim that the live crawl succeeded. |
| Generated corpus / research artifacts | PASS | [Workflow 40075912368](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40075912368). |
| Paired native-vs-g2pk and UGTPHON diagnostics | PASS | [Workflow 40075912232](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40075912232); [workflow 40075912262](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40075912262). These are diagnostics, not independent phonetic gold. |
| Multi-engine IPA benchmark | PASS as diagnostic execution | [Workflow 40075912330](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40075912330) completed and emitted artifact [12552947424](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40075912330/artifacts/12552947424). Metrics and limitations are recorded below; this is not normative gold evaluation. |
| Scientific release acceptance | BLOCKED | Independent IPA gold, Ukrainian target-layer review, full subparagraph/table adjudication, source-rights review and permitted live NIKL retrieval remain open. |


### Multi-engine benchmark outcome (2026-10-24)

Artifact: [multi-engine-korean-ipa-diagnostic.zip](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40075912330/artifacts/12552947424), benchmark `multi-engine-ipa-diagnostic-v1`. Dataset: 275 rows, 2,703 eligible Hangul token occurrences, 1,907 unique words. The reference set is the noisy user-generated UGTPHON Korean test split, not a balanced official pronunciation standard. Scores are diagnostic only; normalization preserves fortis, aspiration and length, while stripping a defined set of narrow diacritics and separators.

| Engine | Exact match | Character error rate | Coverage | Abstentions / unresolved |
|---|---:|---:|---:|---:|
| ClippyFirst native | 24.41% (95% CI 22.12–26.97%) | 17.06% | 98.22% | 48 |
| g2pk 0.9.4 | 24.97% (95% CI 22.80–27.38%) | 16.69% | 100% | 0 |
| phonemize 2.0.1 | 20.05% | 21.36% | 100% | 0 |
| hangul_to_ipa | 14.95% | 30.99% | 100% | 0 |
| KoG2P | 14.87% | 26.08% | 100% | 0 |
| eSpeak NG Korean | 8.14% | 39.05% | 100% | 0 |

**Interpretation:** the native engine's point exact-match score is slightly below g2pk on this dataset, with overlapping bootstrap intervals; it abstains on 48 token occurrences rather than forcing output. These scores do not establish which IPA is correct because UGTPHON annotations are not a fully adjudicated independent gold set, and the g2pk adapter shares parts of the project's representation layer. The benchmark does not evaluate Ukrainian adaptation. It is evidence that the diagnostic pipeline executes reproducibly, not a release-acceptance pass for linguistic correctness.


## Exact-head verification update — 2026-10-26 (research continuation)

This update supplements the older snapshot above; it does not turn historical checkboxes into a release approval.

| Gate | Current status | Evidence / remaining acceptance criterion |
|---|---|---|
| 0 — Repository integrity | PARTIAL | Default `main` remains `a452054a669de28426404d1110731715083423bb`. Research branch `research/strict-teacher-guided-rule-mining-2026-10-26` carries a large, long-lived research delta and PR #339 remains open/Draft; do not merge it wholesale merely because individual workflows pass. Isolated fixes #342 and #343 were merged into the research branch only. |
| 1 — Source and licensing | BLOCKED/PARTIAL | NIKL live source inventory remains skipped in metadata-only CI due to access restrictions; root project license is still an owner decision; IPA symbol conventions and Ukrainian target policy need independent review. Do not infer rights from third-party license notices. |
| 2 — Rule and data integrity | PARTIAL | Fail-closed, loss-preserving register generator is verified. Exact-head artifact on merged research commit `19832224daab7d17b56df75485bb5461ea3c9ef9`: 644 lexical records, 359 test files, 387 source files, 6,801 lexical-to-test text links, 34,573 source lines, 5,241 assertion/test-declaration candidates; artifact ZIP SHA-256 `28271fcbf18402e8046399721e6c6be1db42d4998e94d6f2dee7c9ca9d0b223e`. Candidate links/lines are not a semantically adjudicated case register. |
| 3 — Independent evaluation corpus | BLOCKED/PARTIAL | Scratch teacher and pinned corpus workflows are research-only. Cross-source IPA convention mapping remains unadjudicated; the 24-form holdout and native strict cases must not be used to fit rules. Acceptance requires independent source-specific IPA mapping and a truly held-out evaluation set. |
| 4 — Runtime correctness | PASS for the isolated merged research head; overall branch still under current-head verification | On merged research commit `19832224daab7d17b56df75485bb5461ea3c9ef9`, [system verification run 40408709236](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40408709236) passed browser regression/build and Python regression/data integrity; [register run 40408709171](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40408709171) passed inventory generation and stable-ID checks. The exact current research head `256b27a454c992218ca87a0fdf58ea6135071560` has a new full workflow batch in progress; do not extrapolate the prior green run to that head. |
| 5 — Product quality | PARTIAL | Passing CI does not independently verify the complete long-text UX, accessibility, mobile behavior, or public Pages deployment for the latest code. |
| 6 — Release and independent review | BLOCKED | Still a research-ready partial prototype. Release acceptance requires independent Korean phonetic adjudication, Ukrainian adaptation review, source/license resolution, current-head full CI, and public deployment confirmation. |

### Exact-head CI batch currently running

On research head `256b27a454c992218ca87a0fdf58ea6135071560`, workflow runs were observed in progress: tests `40410859903`, system verification `40410859949`, case-register extraction `40410859892`, browser G2P integration `40410859840`, UGTPHON diagnostic `40410859897`, paired native-vs-g2pk diagnostic `40410859885`, morphology consensus `40410860218`, morphology adapter smoke `40410859942`, multi-engine IPA diagnostic `40410860080`, optional g2pK integration `40410859938`, scratch teacher training `40410859771`, Charsiu comparisons `40410860096`, and corpus split audit `40410860054`. Their existence/status is not a pass; refresh exact conclusions before any promotion or merge decision.


### Latest PR #339 merge-ref CI outcome (2026-10-27)

The code/test snapshot was research head `256b27a454c992218ca87a0fdf58ea6135071560`, tested as synthetic merge commit `348a3dc18764191f68339333ce24bc0f54e2c523` into main `a452054a669de28426404d1110731715083423bb`. Subsequent continuation commits updated only the handoff, case register, and acceptance-gate documentation; they did not change the runtime/test code represented by those runs.

- PASS: test matrix [40410859903](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40410859903), including Python 3.11/3.12/3.13, wheel, web and teacher corpus audit.
- PASS: system verification [40410859949](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40410859949); browser regression/build and Python integrity passed. Official NIKL inventory was skipped, not passed.
- PASS: case-register extraction [40410859892](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40410859892); browser G2P [40410859840](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40410859840); paired native-vs-g2pk [40410859885](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40410859885); UGTPHON diagnostic [40410859897](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40410859897); morphology consensus [40410860218](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40410860218); morphology adapter smoke [40410859942](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40410859942); g2pK integration [40410859938](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40410859938); teacher split audit [40410860054](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40410860054); scratch teacher training [40410859771](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40410859771).
- PASS: multi-engine IPA comparison [40410860080](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40410860080).
- STILL RUNNING at last poll: Charsiu train/dev [40410860096](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40410860096); the log endpoint returned `BlobNotFound`, so its final result remains unknown.

The repository remains a research-ready partial prototype, not release-ready. PR #339 is still Draft/open and 566 commits ahead of main; green individual CI does not independently establish pronunciation gold, Ukrainian target correctness, licensing completeness, or semantic case-register completeness.


## IPA profile / teacher-triage continuation — 2026-10-27

- Seed portfolio failure on 4379463aab4f5a829c61ed666deb28cafffa1a6e was a hard-coded 994-pair expectation; same-seed checkpoint and prediction hashes were identical. Triage logic now validates subset membership and identical pair-ID sets across seeds without assuming a fixed number of resolved Strict cases.
- Python and browser IPA output now include versioned profile metadata fields; the shared fixture records separate runtime outputs as UNADJUDICATED and target-adapter eligibility UNVERIFIED.
- The current sibilant evidence does not justify selecting s͈ vs ɕ͈ categorically for tense ㅆ. See the updated source register and KOREAN-IPA-RUNTIME-PROFILE-CONTRACT-2026-10-27.md.
- Exact-head workflows for the updated code/tests remain QUEUED at this update; the local clone attempt is BLOCKED by DNS resolution. No test pass is claimed for the latest changes.
- Gate statuses: seed triage PARTIAL pending exact-head CI; typed IPA metadata PARTIAL pending CI and adapter eligibility enforcement; cross-runtime phonetic parity BLOCKED / UNADJUDICATED; Ukrainian target changes DEFERRED. Keep PR #339 Draft.

## Opt-in strict IPA gate implementation — 2026-10-27

- Browser API: createEngine().convert(text, {requireAdjudicatedIpaProfile:true}) and convertSurface() use the fail-closed profile adapter. Strict mode suppresses accepted Ukrainian output and removes Ukrainian target text from trace/variant fields. Regression coverage includes simple, surface-mode, and mixed-script lexical early-return input.
- Python API: transliterate_korean(..., require_adjudicated_ipa_profile=True) uses render_profiled_ipa_to_ukrainian() after unresolved-phonology and diagnostic-only guards. Broad unadjudicated and narrow partial profiles remain unavailable.
- These are opt-in migration paths only. The default browser and Python compatibility routes remain, so exclusive production routing is still TODO and the default runtime must not be described as IPA-profile-approved.
- Latest code head at gate update: 4456d47393313090cb17115494a6ce85347fa121; tests 40517742289, system verification 40517742426, and browser integration 40517742266 were QUEUED. No exact-head pass is claimed. Official NIKL live inventory remains SKIPPED; local tests remain blocked by DNS.
- Gate statuses: strict opt-in code/tests PARTIAL pending exact-head CI; exclusive production gate TODO; broad/narrow and ㅅ/ㅆ adjudication BLOCKED; target-inventory review DEFERRED; source-rights clearance PARTIAL. Keep PR #339 Draft and do not release.



## Verification refresh — unresolved strict-gate regression — 2026-10-27

- Added a Python regression for 앉어라 to assert the opt-in profile gate cannot override unresolved Korean phonology. Commit: e12746255f576dd416587ff17cb20f59fc07ecc1.
- Browser G2P integration run 40517742266 completed SUCCESS on earlier code head 4456d47393313090cb17115494a6ce85347fa121. This is valid evidence for that browser snapshot only, not for the later Python test or latest branch head.
- Python/web/wheel/teacher-corpus test matrix 40517742289 remains QUEUED; system verification 40517742426 remains QUEUED for Python regression/data integrity and browser regression/build. NIKL source inventory remains SKIPPED. Latest branch-head lookup returned no associated PR-triggered runs and no combined status entries.
- Status remains PARTIAL: exact-head verification is not complete. Do not mark the suite green or treat this as release-ready.


## Exact-head gate status refresh — 2026-10-27

Current branch state at the preceding handoff update: `ff7841d3f49ffbe910ba031647828a34e7ad5baa`; audit and handoff ledger updates have since been committed. These statuses are conservative and do not imply the current documentation-only head has been tested.

| Gate | Status | Acceptance condition |
|---|---|---|
| Browser/Python opt-in profile gate | PARTIAL | Shared negative fixture and runtime consumers exist; exact-head CI must pass. |
| Unresolved Korean phonology must abstain | PARTIAL | Regression for `앉어라` is committed; exact-head Python/system workflow must pass. |
| Exclusive default target path | TODO | Eliminate raw-IPA bypass only after approved profile and migration tests; preserve compatibility until safe. |
| Compatible IPA profile allowlist | BLOCKED | Independent broad/narrow adjudication, source-backed versioning, and cross-runtime agreement required. |
| Ukrainian target inventory | BLOCKED | Review follows accepted IPA; current mapping tests are not linguistic approval. |
| Official NIKL source inventory | BLOCKED | Current CI metadata-only job skips it; supply verifiable official local/source evidence. |
| Teacher/checkpoint and source rights | BLOCKED | Exact weights/data licensing and provenance need verification; no model use or redistribution. |
| Exact-head automated checks | PARTIAL / WAITING | Latest observed runs on prior head `650465730888a1c852f242c41d1c60b1baac3371`: tests `40520590812`, system `40520590789`, browser integration `40520590788`, and Charsiu queue `40520590865` were all QUEUED; NIKL inventory was SKIPPED. Empty combined status is not success. |
| Release gate | DEFERRED | Research-ready partial prototype only; not release-ready. |

Do not mark any gate green until evidence meets the stated acceptance condition. Do not switch the strict profile gate on by default while its allowlist is empty.


## Exact-head CI verification refresh — 2026-10-27

Current research branch head at verification: `17faadd59c3457ab7bf53ce26a86bba940403235`. All 16 discovered workflow runs on this exact SHA completed with successful workflow conclusions. Core evidence: [tests matrix](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40521287118) passed wheel-install, Python 3.11/3.12/3.13, web tests/build, and teacher corpus audit; [system verification](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40521287327) passed browser regression/build and Python regression/data integrity. The official NIKL source inventory sub-job was skipped by workflow condition, not passed. Other successful exact-head workflows covered browser G2P, optional g2pK, Charsiu train/dev research comparison, multi-engine IPA diagnostics, morphology adapter smoke, corpus split audit, master/corpus generation, teacher training/seed portfolio, case-register extraction, morphology consensus, paired native-vs-g2pk, and UGTPHON diagnostics.

| Gate | Updated status | Evidence / remaining acceptance condition |
|---|---|---|
| Opt-in browser/Python adjudicated-profile gate and negative-fixture regressions | **DONE_VERIFIED** | Exact-head test matrix and system/browser regressions passed; this verifies fail-closed behavior, not a linguistic profile approval. |
| Preserve unresolved Korean phonology before target adaptation | **DONE_VERIFIED** | Python regression for `앉어라` passed in exact-head Python/system suite. |
| Exclusive default target path; remove raw-IPA bypasses | **TODO** | Requires independently approved profile and migration tests; compatibility defaults remain intentionally unchanged. |
| Compatible IPA profile allowlist | **BLOCKED** | Independent broad/narrow adjudication, source-backed profile version, cross-runtime agreement and explicit review required; allowlist remains empty. |
| Ukrainian target inventory | **BLOCKED** | Must be reviewed only after source IPA profile acceptance; mapping tests alone do not constitute linguistic approval. |
| Official NIKL source inventory | **BLOCKED / SKIPPED** | CI job was skipped by workflow condition; verifiable official source evidence still required. |
| Teacher/checkpoint and source rights | **BLOCKED** | Checkpoint license, training-data provenance and applicable redistribution permissions remain unverified. |
| Exact-head automated verification | **DONE_VERIFIED** | Relevant workflow runs for `17faadd59c3457ab7bf53ce26a86bba940403235` completed successfully; local tests were not run due DNS. |
| Release readiness | **DEFERRED** | Research-ready partial prototype only; not release-ready. |

PR #339 remains open/Draft/unmerged. Do not enable strict mode globally while the allowlist is empty, do not infer IPA or Ukrainian gold from teacher outputs, and do not treat a skipped NIKL job or successful software tests as resolution of the evidence/licensing gates.

## Addendum — Revised Romanization feature gate (2026-10-28)

Feature status: **PARTIAL / in review**, tracked by [PR #354](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/354).

- [ ] Verify exact-head CI for `npm test`, `npm run build`, browser interaction/copy behavior, and Python/data-integrity regressions.
- [x] Keep RR as a separate diagnostic branch from resolved Hangul surface; do not route RR through IPA or Ukrainian target generation.
- [x] Add official NIKL surface-example regression cases and a structural sweep across all 11,172 modern Hangul syllables.
- [x] Fail closed in the UI when no resolved surface form is supplied.
- [ ] Build and review a full source-backed RR matrix covering consonant position/allophones, liquid conventions, phonological changes, word boundaries, capitalization, and mixed scripts.
- [ ] Compare outputs against a trusted, independently verified RR implementation or complete official examples, documenting disagreements rather than tuning against the same fixture alone.
- [ ] Confirm rendered page, mobile layout, accessibility text, and copy action in browser tests.
- [ ] Do not implement reverse romanization until a separate spec defines ambiguity, candidate enumeration, confidence/status, and unsupported input behavior.

**Evidence currently available:** isolated Node.js harness, 6/6 tests passed including the 11,172-syllable structural sweep. In addition, CI passed on code/test snapshot `0dcde24374f1a67c38f00f44687c7a1e4a024a51`: browser regression/build, Python regression/data integrity, `npm test`, `npm run build`, Python 3.11/3.12/3.13, and corpus audit jobs. See [system verification](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40680654498), [browser G2P](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40680654450), and [tests](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40680654400). Official NIKL source inventory was skipped. Later commits were documentation-only; latest-head CI is not yet confirmed. See `docs/KOREAN-ROMANIZATION-RR-2026-10-28.md` and the corresponding entry in `research/ROADMAP.md`.

**Release rule:** the feature must not be described as fully NIKL-conformant or merged solely on the basis of structural syllable coverage or the current example tests.

## Kozak Kim browser G2P / IPA-first acceptance refresh — 2026-11-01

Code-bearing head verified: `d66d02889ffcf405dc9f927a61d3da69fbfe8697`. PR #415 remains open and separate from PR #411.

| Gate | Status | Evidence / remaining acceptance |
|---|---|---|
| Pronunciation status independent from Ukrainian target availability | DONE_VERIFIED | Browser engine returns resolved IPA when only IPA→Ukrainian mapping is provisional/unavailable; composed lexical paths carry an aggregate pronunciation status. Exact-head browser/system CI passed. |
| Strict abstention for genuinely unresolved Korean morphology | DONE_VERIFIED | `읽게` regression confirms unresolved IPA is withheld. A previously used fixture `밭이` is source-backed in the lexical inventory and therefore is not a valid unresolved-morphology fixture. |
| Super-soft literal/Jamo preservation | DONE_VERIFIED | Explicit Super-soft mode preserves standalone compatibility/decomposed jamo and non-Korean literals; strict mode remains fail-closed. |
| NIKL lexical fortition exceptions | DONE_VERIFIED for two exact entries | 사건[사ː껀] and 인기[인끼] are source-backed; 인기 retains the non-fortis alternative. IPA is project-derived; Ukrainian target is provisional. No generic Sino-Korean fortition rule is introduced. |
| Browser strict UGTPHON diagnostic | DONE_VERIFIED as diagnostic | Exact head: 1,428/2,699 exact (52.9085%), CER 8.2571%, coverage 99.852%, 4 unresolved, 0 engine errors. This is not normative accuracy or an untouched holdout. |
| Broad IPA sensitivity profile | PARTIAL / RESEARCH-ONLY | 2,495/2,699 exact (92.4416%), CER 1.3562%. This profile collapses selected narrow allophones and sibilant aspiration for comparison only; it is not independently adjudicated and does not replace strict metrics. |
| Native vs g2pK comparison | DONE_VERIFIED as paired diagnostic | Common 2,698 tokens: native 53.0393% exact / 9.1351% CER; g2pK 53.1134% / 9.2304%. Small exact-match edge to g2pK, lower CER for native; no winner established. |
| Multi-engine comparison | PARTIAL / IN_PROGRESS | Workflow 41309605046 still running at this update; CharsiuG2P and ByT5 sub-jobs skipped by default-off gates. Do not claim a result for them. |
| Independent Korean IPA profile adjudication | BLOCKED | Qualified Korean phonetics reviewer and independent broad/narrow IPA gold required. |
| Ukrainian target mapping review | BLOCKED | Independent Ukrainian target gold/reviewer required; software mapping tests do not establish linguistic approval. |
| NIKL and upstream dataset licensing | BLOCKED | NIKL item-level reuse mark not checked. UGTPHON README states Korean subset Apache-2.0; IPA-Dict credits Korean data CC BY-SA. Verify provenance/compatibility before redistribution or release. |
| Sentence-context normalization of raw UGT | DEFERRED to separate stage | UGTPHON paper shows Korean benefits primarily from sentence context; do not fold canonical-form inference into phonological rules. Requires a separate specification, train-only retrieval, ambiguity/abstention policy and per-category evaluation. |
| Release readiness | DEFERRED | Research prototype / diagnostic engine only; not research-certified or release-ready. |

**Evidence:** tests [41309605110](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41309605110); browser integration [41309605037](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41309605037); system verification [41309605032](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41309605032); browser UGTPHON diagnostic [41309605083](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41309605083); paired native/g2pK diagnostic [41309605065](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41309605065). NIKL metadata-only job was skipped, not passed.



## Follow-up — source-backed G2P benchmark corrections (2026-11-01)

PR #415 continues to add exact-form evidence, but the new code is **PARTIAL pending exact-head CI**.

- Added NIKL Q&A-backed `실수[실쑤]` as one exact §26 full-form license in both browser and Python rule inventories. No productive generalization was introduced.
- Added Korean Basic Dictionary `한자[한ː짜]` as a variant-aware lexical entry, preserving the dictionary long vowel. IPA is project-derived; Ukrainian target remains provisional.
- Tightened Python's provisional lexical-target gate so no non-null Ukrainian orthography is accepted while the lexical target status is provisional, even without a reference target string.
- Source register: 139 CSV records, 12 columns each; rights classification 1 item-level license recorded, 1 not applicable, 130 review-required, 7 manual-classification-required.

**Projected benchmark effect only:** recalculation of the prior browser artifact projects strict CER 8.2571% → 8.2441%, with strict exact unchanged at 52.9085%; broad-candidate exact 92.4416% → 92.4787%. These are not new measurements. Current branch needs a new exact-head browser run.

**CI blocker:** connector-created commits have not emitted new workflow runs after the last verified d66 code head; no workflow-dispatch action is available in the connected GitHub toolset. Local GitHub access is unavailable. Require an event-capable push or manual Actions dispatch before promotion to DONE_VERIFIED.

| Gate | Status | Evidence / remaining acceptance |
|---|---|---|
| Exact NIKL §26 form 실수[실쑤] | PARTIAL | Source verified and mirrored in JS/Python; new regression tests not run at exact head. |
| Dictionary-backed 한자[한ː짜] | PARTIAL | Official dictionary form verified; long vowel preserved; JS/Python tests not run at exact head. |
| Provisional lexical target fail-closed behavior without target-reference string | PARTIAL | Python guard and regression added; needs exact-head Python suite and wheel test. |
| Updated source-register structure and rights totals | PARTIAL | CSV parsed as 139 × 12; exact-head Node/Python register gates still required. |
| New direct browser UGTPHON score | BLOCKED | Previous artifact is pre-change; projected deltas are not a benchmark run. |
| Release readiness | BLOCKED / DEFERRED | Korean IPA adjudication, Ukrainian target review, item-level source-rights checks and exact-head CI remain open. |


## Canonical IPA benchmark convention sensitivity — 2026-11-01

Direct browser artifact [41309605083](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41309605083): 2,699 tokens; strict exact 52.9085%, CER 8.2571%. Research-only broad-candidate sensitivity: exact 92.4416%, CER 1.3562%. Of 1,271 strict mismatches, 1,067 (83.95%) become exact under the broad candidate profile; 204 remain.

**Interpretation:** strict exact match is highly sensitive to IPA annotation conventions (allophones, ㅟ, vowel length, unreleased codas, sibilant aspiration). The broad profile is unadjudicated and is not a gold metric. The remaining mismatches require source-backed review, not heuristic tuning. The two new lexical corrections have only projected, not measured, deltas.


## Measured source-backed G2P correction benchmark — 2026-11-01

**DONE_VERIFIED for the direct browser diagnostic:** workflow [41311996175](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41311996175), code-bearing head \`00ac99a93c6ba8c64d66588e8a7e86aec3cfff7c\`.

- 2,703 eligible / 2,699 scored; coverage 99.852%; 4 unresolved; 0 engine errors.
- Strict exact 52.9085% unchanged; strict CER 8.2571% → **8.2441%**.
- Broad-candidate exact 92.4416% → **92.4787%**; broad-candidate CER 1.3562% → **1.3427%**.
- \`실수\` output \`ɕil.s͈u\`, broad-candidate exact; strict mismatch remains due allophone conventions. \`한자\` output \`haːn.tɕ͈a\`, strict distance 1 because gold omits the dictionary long vowel. The long vowel remains preserved and Ukrainian target is provisional.

This confirms a modest edit-distance improvement, not an exact-match increase. Broad-candidate results remain unadjudicated sensitivity analysis.

**DONE_VERIFIED as a comparison, not as a replacement decision:** paired native/g2pK run on 2,698 tokens: native 53.0393% exact / 9.1220% CER; g2pK 53.1134% / 9.2304%. The tiny exact advantage does not compensate for worse CER; keep native as default.


## Latest 한자 lexical-row regression repair (2026-11-01)

Browser regression run 41311996128 failed two new checks: target-syllable alignment (empty target field) and provisional candidate suppression (the 12-field row placed `variant-aware-research` in the wrong column). The row is corrected to 13 columns, target candidate `ган|чча`, and `input_kind=variant-aware-research`. The candidate is explicitly project-generated and provisional; it is not dictionary-sourced Ukrainian. CSV alignment is statically verified. Exact-head browser/Python tests for commit `eba968b383e1ae4ca8ebb52094c3f2d32439e315` are pending.


## Python raw-surface benchmark import repair — 2026-11-01

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Diagnose Python suite failure | DONE_VERIFIED | Actions 41313216461 and 41313216444 logs show test collection failed because `tests/test_ugtphon_surface_benchmark.py` imported missing `scripts.benchmark_ugtphon_ko_surface`. Browser build/regression passed in system run; Python job failed. |
| Restore existing benchmark implementation | PARTIAL | Restored the existing PR #411 implementation on PR #415 in commit `c069031a6cea830ad4d5f00fcf5314b5dd1e8e12`; no new prediction logic or runtime pronunciation rule added. |
| Exact-head Python/browser/system CI | TODO | Re-run on the repair commit; require Python 3.11/3.12/3.13, Node suite/build, wheel install, data-integrity and system verification. |
| Exact-head UGTPHON raw-surface and paired benchmark | TODO | Re-run against pinned train/test splits; report raw baseline, train-only retrieval, paired deltas, abstentions and false rewrites separately. |

The previous failed tests are not to be counted as passing, and the restored file is not DONE_VERIFIED until exact-head CI confirms the import and all tests. The repair changes test/benchmark availability only; it does not claim a G2P accuracy improvement.


### Follow-up: paired-metric test contract synchronized (2026-11-01)

The current-main commit `7bbbd7e7ce888a9c995bb70959e17858263c07a8` added a multi-reference regression to `tests/test_ugtphon_surface_benchmark.py`. PR #415 now carries that exact test module alongside the restored implementation. Latest PR branch code/test tip before this documentation-only update: `85facdd7d2a882da58d3b27eeab9a65c046be461`. GitHub reports the PR mergeable, but it remains one commit behind current main. Exact-head Python/browser/system CI and a fresh benchmark are still TODO; local execution remains blocked by GitHub DNS resolution.


## Latest direct browser / paired native-vs-g2pK evidence — 2026-11-01

- Direct browser benchmark [41313216356](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41313216356): 2,703 eligible / 2,699 scored; coverage 99.852%; 1,428 exact (52.9085%); coverage-adjusted exact 52.8302%; CER 8.2441%; 4 unresolved; 0 engine errors. IPA profile remains unadjudicated cross-runtime.
- Paired native/g2pK benchmark [41313216411](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41313216411): native 53.0393% exact / 9.1220% CER / 5 abstentions; g2pK 53.0892% exact / 9.2285% CER / 0 abstentions. On 2,698 common tokens, g2pK's exact delta is +0.0741 pp with 95% CI [-0.0824, +0.2840] pp (not significant); CER is worse by +0.1084 pp with 95% CI [+0.0234, +0.2038] pp. Recorded unique-word runtime: native 363 ms vs g2pK 16,733 ms, including Python adapter overhead.
- Multi-engine run [41313216374](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41313216374) confirms this pattern. Keep native Kozak Kim as default; g2pK is not a statistically convincing exact-match improvement and has worse CER/runtime. CharsiuG2P and ByT5 were skipped by default-off gates.
- Browser integration [41313216398](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41313216398) passed. Node tests passed 1,356/1,356 and browser build passed in 41313216461. Python test collection failed because the raw-surface benchmark module was missing; system verification 41313216444 failed its Python job for the same reason, while browser regression/build passed.

The benchmark results are valid for the engine code present in the run, but do not verify the later restored raw-surface benchmark module. Exact-head Python 3.11–3.13 suite, wheel test, system verification and rerun of the raw-surface benchmark remain TODO after repair commit `c069031a6cea830ad4d5f00fcf5314b5dd1e8e12`.


## 2026-11-01 — exact-head raw-surface and Python CI verification

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Restore raw-surface benchmark module and current tests | DONE_VERIFIED | PR #415 contains `scripts/benchmark_ugtphon_ko_surface.py` and its tests; exact-head Python test matrix [41325015110](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41325015110) passed on Python 3.11/3.12/3.13. |
| Fix three Python regression assertions without weakening the engine | DONE_VERIFIED | Broad IPA test now matches broad profile for `실수`; source-register word check is case-insensitive; paired raw/normalized evaluator test expects both G2P calls and asserts false-rewrite reporting. |
| Synchronize PR branch with current main | DONE_VERIFIED | Merge commit `20fec483165ea170c9944df0704f04414c5590ec` includes current main `7bbbd7e7ce888a9c995bb70959e17858263c07a8`; comparison at sync: 79 ahead / 0 behind. |
| Python regression and data-integrity suite | DONE_VERIFIED | System run [41325014981](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41325014981) PASS. |
| Python 3.11/3.12/3.13, web, wheel, teacher-corpus audit | DONE_VERIFIED | Test matrix [41325015110](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41325015110) PASS. |
| Browser tests and build | DONE_VERIFIED | System [41325014981](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41325014981) PASS; browser suite 1,356/1,356. Browser G2P integration [41325014980](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41325014980) PASS. |
| Verify pinned UGTPHON train/test inputs and Apache-2.0 declaration | DONE_VERIFIED | External benchmark run [41325015010](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41325015010) validates train 1,976 rows and test 275 rows with expected Git blob SHA-1 values. |
| Run paired raw-surface baseline and train-only retrieval | DONE_VERIFIED as research diagnostic | Artifact `13090704109`: 2,624 shared tokens; exact 51.3720% → 51.6006 (+0.2287 pp); CER 10.0783% → 9.9730 (−0.1054 pp); 6 exact improvements, 0 regressions, 15 rescued, 0 lost. |
| Promote raw-surface retriever to standard runtime | DEFERRED | Only 22/722 noncanonical tokens hit (3.0471%); exact-context hits 0. Keep separate until sentence-context model/candidate evidence and false-rewrite controls demonstrate broader utility. |
| Promote Kiwi/MeCab consensus rules | DEFERRED | Artifact `13090938199`: no exact-match gain and paired CER worsened by 0.000087; candidate morphology is not gold. |
| Independent Korean IPA adjudication | BLOCKED | Requires independent specialist review; current broad-candidate score is only sensitivity analysis. |
| Ukrainian target-layer review | BLOCKED | Requires independent Ukrainian phonetics/orthography adjudication. |
| NIKL item-level rights and IPA-Dict/UGTPHON license compatibility | BLOCKED | NIKL metadata-only inventory remains SKIPPED; verify item-level marks and all source terms before redistribution. |
| Neural Charsiu/ByT5 inference | DEFERRED / SKIPPED | Default-off gates remain; no inference result is claimed. |

**Measured canonical browser baseline:** 2,703 eligible / 2,699 scored, 99.852% coverage, 52.9085% exact, 8.2441% CER, 4 unresolved, 0 engine errors. The research-only broad-candidate profile is 92.4787% exact / 1.3427% CER and must not be represented as normative accuracy.

**Research interpretation:** the 2026 EMNLP UGTPHON Korean ablation shows a large sentence-context effect, only a small additional exact-retrieval effect, and a regression from staged decoding. Any further UGT work should use sentence-context-conditioned candidate normalization with train-only evidence, canonical controls, paired scoring and abstention; it must remain separate from canonical G2P.


## 2026-11-01 — Kozak Kim browser parity / paired g2pK gates

| Gate | Status | Evidence / acceptance condition |
|---|---|---|
| Browser broad-IPA parity for NIKL §5 exception 1 | DONE_VERIFIED | engine_convert.js mirrors the existing Python IPA behavior for ㅕ after ㅈ/ㅉ/ㅊ; explicit browser regression tests; exact-head system and test matrix pass. |
| Direct paired browser Kozak Kim vs untouched g2pK | DONE_VERIFIED as diagnostic | Run 41331679243, artifact 13093672281; 2,699 shared occurrences, shared references, 264 sentence clusters and deterministic bootstrap. g2pK source unchanged. |
| Source adjudication of paired discordant outcomes | DONE_VERIFIED for the inspected discordant cases | NIKL source records distinguish long-vowel omission (없는), optional fortition (인기), attested variants (못잃어), and clear §24 readings (닮다, 넘게). The four g2pK-only exact corpus hits are not valid source-backed wins. |
| Demonstrate a statistically robust overall Kozak Kim exact-match advantage | PARTIAL | Paired exact rates tie at 53.4272%; cluster-bootstrap exact-delta CI crosses zero. CER point estimate favours Kozak Kim by 0.078 pp, but its interval touches zero. Requires a larger independently adjudicated holdout. |
| Generalize R010/R012/R013/R028 beyond explicit source-backed forms | BLOCKED | No reliable browser morphology-boundary analyzer/lexical-class model currently establishes the required stem, adnominal and compound boundaries. Acceptance requires source-backed boundary evidence, positive/negative controls, cross-runtime parity, and held-out gains without regressions. |
| Resolve remaining four strict browser abstentions | PARTIAL | Current examples: 칡칡이, 쫒아내면, 많앗구나유유유, 무서웟어. Each needs a source-backed lexical or morphological analysis; no guessing. |
| Independent Korean IPA adjudication | BLOCKED | Requires qualified independent phonetic review of gold alternatives, allophone conventions and broad/narrow IPA distinctions. |
| Ukrainian target-layer review | BLOCKED | Requires independent Ukrainian phonetics/orthography adjudication. |
| NIKL item-level rights and dataset-license compatibility | BLOCKED | Verify item-level NIKL reuse marks and source terms before redistribution or release. |

**Exact-head verification:** system run 41331679290 PASS; test matrix 41331679310 PASS (JavaScript 1,364/1,364; Python 3.11/3.12/3.13; wheel/clean install; teacher-corpus audit); browser G2P integration 41331679270 PASS; external UGTPHON diagnostic 41331679243 PASS.

## Kozak Kim discrepancy-driven improvement snapshot — 2026-11-01

Scope: improve native Kozak Kim only; preserve original g2pK as an unchanged comparison baseline.

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Paired baseline and occurrence-level discrepancy extraction | DONE_VERIFIED as diagnostic | Run [41331679243](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41331679243), artifact 13093672281; 2,699 shared occurrences; 23 output-different occurrences; 15 lower-distance Kozak Kim / 8 lower-distance g2pK |
| Post-§27 paired browser diagnostic | DONE_VERIFIED as a diagnostic | Run 41335549779, artifact 13094763897; 2,699 shared tokens, exact tie, Kozak CER 8.1271% vs g2pK 8.2138%; only changed Kozak output is `올게이`, distance 3→1; no paired regressions. |
| Demonstrate statistically established overall Kozak Kim superiority | BLOCKED | Exact rates tie at 53.4272%; sentence-cluster bootstrap exact-delta 95% CI [-0.20697, +0.20056] pp crosses zero; independent adjudicated holdout required |
| §27 complete `-ㄹ게` boundary repair | DONE_VERIFIED | Browser test 1114 passed; paired run [41335549779](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41335549779) confirms `올게이` distance 3→1 and no other Kozak Kim output changes in 2,699 shared occurrences. |
| Source provenance for §27 ending analysis | DONE_VERIFIED for source discovery/registration | NIKL Q&A 330963 and 308180 registered as SRC-NIKL-QNA-330963 and SRC-NIKL-QNA-308180; item-level reuse mark remains unverified |
| Long-vowel and IPA annotation differences | BLOCKED / EVIDENCE-LIMITED | Reference omits length in several forms where NIKL source records length; independent IPA convention adjudication required before changing engine |
| Morphology/fortition clusters | PARTIAL | Existing §§11, 24–28 source-backed rules retained; add rule-specific contrasts and holdout validation |
| Variable phrase reading `못잃어` | PARTIAL | NIKL usage survey source records both insertion and non-insertion; variant ranking not established |
| Exact-head software verification | DONE_VERIFIED | Run [41335266673](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41335266673) and follow-up [41335549717](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41335549717) PASS: 1,365/1,365 browser tests, public-page build, generated-page verification, Python regression/data-integrity; extraction runs 41335266701 and 41335549794 PASS. Paired diagnostic [41335549779](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41335549779) PASS. |
| Release readiness | BLOCKED / DEFERRED | Exact-head verification, independent Korean IPA review, and independent Ukrainian target review remain outstanding |

The detailed methodology and occurrence ledger are:
- `docs/KOZAK-KIM-DISCREPANCY-DRIVEN-IMPROVEMENT-2026-11-01.md`
- `research/KOZAK-KIM-PAIRED-DISCREPANCY-LEDGER-2026-11-01.csv`

Do not count an authored test as passing. Do not treat g2pK as normative gold. Do not remove length or collapse allophones solely to match UGTPHON.


## Kozak Kim discrepancy-driven continuation — 2026-11-01

This is a bounded branch snapshot, not a release acceptance decision. Branch `research/kozak-kim-discrepancy-driven-improvement-2026-11-01-current`, PR #416 draft; original g2pK is an immutable comparison baseline.

| Gate | Status | Evidence / limitation |
|---|---|---|
| 0 — Repository integrity | PARTIAL | PR #416 and its stacked base inspected; no merge, branch deletion, or unrelated PR mutation. Final branch head is recorded in the PR and handoff. |
| 1 — Source and licensing | PARTIAL / BLOCKED | Official NIKL dictionary evidence checked for 출산 family and 저출산; item-level KOGL reuse mark remains unverified. |
| 2 — Rule and data integrity | PASS for original four-form §26 set; PARTIAL for `저출산` follow-up and R012 generally | Exact full-form + internal `출>산` licenses. Original 출산, 출산율, 출산하다, 비출산 controls verified in run 41336800458. Follow-up 저출산/저출고 tests are authored but await exact-head CI. Productive Sino-Korean morphology is not implemented. |
| 3 — Independent evaluation corpus | PARTIAL / EVIDENCE-LIMITED | Same 2,699 UGTPHON occurrences paired before/after; UGTPHON IPA is diagnostic and has an aspiration-vs-fortition annotation mismatch on 출산. No independent specialist gold. |
| 4 — Runtime correctness | PASS for pre-`저출산` code head; current exact head pending | Run 41336800458: Python regression/data-integrity and browser regression/build/generated-page checks PASS. Run 41336800424: paired browser benchmark and pinned-data checks PASS. New exact-head runs 41339399132/41339399053/41339399044/41339399017 were queued/in progress at handoff. No local test run is claimed. |
| 5 — Product quality | PARTIAL | This is engine-only work; no UI or deployment change. Existing release/product gates are unchanged. |
| 6 — Release and independent review | BLOCKED | No independent Korean IPA reviewers, no independent Ukrainian target review, and unresolved item-level source rights. Do not claim overall superiority or release readiness. |

### §26 paired evidence

Before artifact `13094763897`; after artifact `13095038704`. Shared subset 2,699. Exact match tied at 1,442/2,699 (53.4272%). Kozak Kim CER 8.1271% → 8.1228%; original g2pK CER 8.2138%; paired CER delta −0.08669 → −0.09102 pp; post-change sentence-cluster 95% CI [−0.17881, −0.01647] pp. `비출산` IPA distance 2→1 and surface changed to `비출싼`; `출산` surface changed to `출싼`, but IPA distance tied because UGTPHON writes [sʰ] rather than the NIKL dictionary's fortis surface. No g2pK source/output changes.


## 2026-11-01 — Kozak Kim §26 / lexical follow-up (superseding current status)

| Gate | Status | Evidence / limitation |
|---|---|---|
| Scope isolation | DONE_VERIFIED | Only Kozak Kim native modules and dated lexical additions changed; original g2pK code/output path unchanged; Browser G2P integration run 41342127246 PASS. |
| §26 exact 실시간 license | DONE_VERIFIED | NIKL Hanja source 實時間 + NIKL §26; browser/Python positive and negative controls; paired browser output distance 3→2. |
| Exact lexical 이중성 | DONE_VERIFIED for Korean surface/IPA; PARTIAL for target | NIKL Basic Dictionary directly lists [이ː중썽]; IPA-first lexical entry preserves length and fortisness; Ukrainian target remains provisional and is not accepted. |
| Remaining C08 phrase/affix cases | BLOCKED / EVIDENCE-LIMITED | 했을시 and 무고일수도있다는 lose phrase boundaries; 유사성 lacks direct exact-word pronunciation attestation. No generic -성 or unspaced phrase rule. |
| Paired browser diagnostic | DONE_VERIFIED diagnostic | Run 41342127112 artifact 13098181051; 2,699 shared tokens; exact tied at 1,442/2,699; Kozak Kim CER 8.1184%, g2pK 8.2138%; only 실시간 improved edit distance; 이중성 now follows dictionary length/fortisness despite gold omission. |
| Independent overall superiority | BLOCKED / EVIDENCE-LIMITED | Exact-rate CI crosses zero; CER interval is diagnostic on UGTPHON only; no specialist-adjudicated holdout. |
| Source rights and target review | BLOCKED | Source register 147 rows, 138 review-required; metadata-only inventory job skipped; Ukrainian target review absent. |
| Release readiness | BLOCKED | Research prototype only; no release claim. |

Software verification on code-bearing head a0e17a187ee023c84c7208bb6a1df5755ed4b226: run 41342127230 PASS (browser 1,368/1,368, build, generated pages, Python regression/data integrity); g2pK integration run 41342127246 PASS. Multi-engine diagnostic 41342127137 was still in progress at handoff. The source inventory job was skipped and is not counted as a pass.


## Kozak Kim continuation snapshot — 2026-11-01

| Gate | Current status | Evidence / blocker |
|---|---|---|
| 0 — Repository integrity | PARTIAL / VERIFIED BRANCH | Current main `7bbbd7e`; continuation branch `research/kozak-kim-independent-ipa-packets-2026-11-01`; Draft PR #417 stacks on PR #416. PRs #415/#416/#417 remain unmerged. |
| 1 — Source and licensing | PARTIAL / RIGHTS OPEN | Added NIKL Q&A 327466 and NIKL 2021 dependent-noun-`시` source records. Exact official morphology scope checked; item-level KOGL/reviewer-sharing rights remain unverified. |
| 2 — Rule and data integrity | PARTIAL | No production rule changed. C08 summary reports 8 cases, but current occurrence ledger has no C08 rows; 3 source IDs recovered and 5 remain missing. |
| 3 — Independent evaluation corpus | PARTIAL / BLOCKED | Seven source-blind C01–C07 pilot packets and a regression test exist. Full utterance context and reviewer-sharing rights are missing; no independent submissions exist. |
| 4 — Runtime correctness | PASS for recorded software gates on continuation head | Run `41346666445`: browser regression/build PASS (1,369 tests, 0 failures); Python regression/data integrity PASS. Run `41346594433` extractor PASS. NIKL metadata-only inventory SKIPPED. Multi-engine run `41344981358` completed PASS; artifact `13099523369` inspected. Neural inference jobs SKIPPED. |
| 5 — Product quality | PARTIAL | This continuation does not alter UI or Ukrainian target behavior; independent Ukrainian target review remains open. |
| 6 — Release and independent review | BLOCKED | No independent Korean IPA adjudication, no item-level source/reviewer rights clearance, five C08 occurrence IDs missing, Ukrainian target review incomplete. Research prototype only. |

This is a research continuation status, not a release acceptance decision. No claim of linguistic certification follows from CI.


## Supplementary paired benchmark — SIGMORPHON 2021 Korean lexical test (run 41344981358)

The completed multi-engine diagnostic artifact `13099523369` was downloaded and inspected. It pins g2pK 0.9.4 and compares the native Kozak Kim path with the same 998 paired word-level inputs:

| Metric | Kozak Kim (clippyfirst_native) | Original g2pK 0.9.4 | Paired delta (g2pK − Kozak) |
|---|---:|---:|---:|
| Exact match | 358/998 = 35.8717% | 353/998 = 35.3707% | −0.5010 pp |
| CER | 14.6225% | 14.8106% | +0.1881 pp |

Paired row-cluster bootstrap (1,000 replicates): exact-match delta 95% interval `[-1.0020, -0.1002]` pp; CER delta interval `[+0.0250, +0.3859]` pp. Pairwise audit: 5 native-only exact cases, 0 g2pK-only exact cases, 353 both exact, 640 both non-exact, and 1 native abstention while g2pK returned a non-exact output. This is a **small diagnostic advantage**, not proof of universal superiority.

**Mandatory limitations:** SIGMORPHON is a lexical word-level set, not a sentence-context or normative NIKL set; IPA conventions differ from the reference; g2pK outputs pass through the project's shared segment renderer, which may bias comparison; the benchmark does not score Ukrainian output. The bootstrap intervals are diagnostic uncertainty intervals, not a substitute for independent gold adjudication or a preregistered statistical claim. ByT5 and CharsiuG2P inference jobs were SKIPPED. g2pK source/version remained unchanged.


## C01–C07 source-context restoration — 2026-11-01

The earlier blocker “source utterance context unavailable” is superseded. All **39 unique source-row IDs** across the seven six-item pilot packets were matched to the official `naver-ai/UGTPHON/ko/test.json` (275-row Korean test split); every target token is present in its included raw sentence. UGTPHON's `ko/LICENSE` explicitly states Apache-2.0 for the Korean subset. Packets now include raw sentence context only, plus source-row provenance and attribution to UGTPHON, KoMultiText, and MultiLexNorm++; they exclude canonical text, phoneme annotations, IPA-Dict data, system outputs, and reference IPA.

**Updated status:** packet preparation is `DONE_VERIFIED`; the packets are `READY_FOR_INDEPENDENT_REVIEW_PILOT`. Independent reviewer assignment and first-pass submissions remain `TODO`. These six-item-per-cluster samples are not full cluster censuses. Preserve the Apache-2.0 notice and attribution; no raw gated MultiLexNorm++ files are redistributed. Upstream provenance/terms remain a documented limitation for broader reuse.


The multi-engine comparison workflow did not produce a completed score report: runs 41353171180 and 41353450707 were cancelled during the comparison step after branch updates. The partial readiness artifact 13101748305 is complete for its own audit: 644 unique lexical rows, no explicitly adjudicated IPA gold, 24 frozen holdout cases without IPA gold, no overlap. Do not train on provisional candidates or holdout data.


Exact-head verification: push run `41358504664` and PR run `41358508399` both passed on code/test head `8b22f778112442024f876061bd0e576af762e761`. Native paired diagnostic run `41357680365` is a separate runtime profile and does not establish normative IPA accuracy.


## Kozak Kim exact-head acceptance update — 2026-11-03 (PR #424)

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Source-backed lexical correction `끌다` | DONE_VERIFIED for Hangul surface/length | Official NIKL Standard Pronunciation Rule §7 lists `끌다[끌ː다]` and `끌어[끄ː러]`; Korean Basic Dictionary ParaWordNo=62281 agrees. IPA is project-derived; Ukrainian target remains provisional/withheld. |
| Rule §24 exact `굶다` | DONE_VERIFIED as rule-derived form | Official rule covers stem-final ㄴ(ㄵ), ㅁ(ㄻ) + ending-initial ㄱ/ㄷ/ㅅ/ㅈ; `굶기다` is an explicit -기- negative control. Not claimed as a direct lexical example. |
| Research candidate isolation from g2pK app adapter | DONE_VERIFIED | Both `kozak-research-only` and `variant-aware-research` are excluded from surface and IPA overrides. Test-first failure `5131e807` reproduced `못잃어 → 몬니러`; fix `2e6e739` passes. |
| Original g2pK baseline integrity | DONE_VERIFIED | No upstream/vendor file changed; raw benchmark script constructs `G2p()` directly. |
| Software verification | DONE_VERIFIED | 41637788167 / 41637795909 PASS: Browser 1,391/1,391, Python/data integrity, Vite build and generated pages. g2pK 3.11/3.12 integration 41637795791 PASS. |
| Paired and morphology diagnostics | DONE_VERIFIED | 41637795740, 41637795766, 41637795818, 41637795832, 41637795861 PASS. |
| Multi-engine rerun | PARTIAL / IN PROGRESS | 41637795800 had not completed at this update; do not claim its result. Previous raw-path artifact 13226589858 is valid for the same benchmark code path. |
| Independent Korean IPA / Ukrainian target review | BLOCKED | Need two qualified independent IPA reviewers/adjudication and independent Ukrainian phonetic/orthographic review. |
| NIKL item-level reuse rights | BLOCKED | Metadata-only inventory skipped; exact item-level KOGL/reviewer-sharing rights unresolved. |
| C12, 239 mismatches, supervised training | BLOCKED / TODO | Need exact acoustic/articulatory evidence for C12, source-context adjudication for 239 occurrences, and independently adjudicated IPA gold for holdout/training. |

**Disposition:** technically verified research prototype, not research-certified and not release-ready. CharsiuG2P, ByT5 and NIKL metadata-only inventory were SKIPPED, not passes. No merge or release.


## Exact-head acceptance update — PR #425 (2026-11-03)

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Research lexical ablation | DONE_VERIFIED | `include_research_lexical=False` excludes both research-only input kinds from surface and IPA overlays, preserves explicit exclusion traces, and leaves the default policy unchanged. System Verify 41654558006 PASS. |
| Ablation and pairwise audit helpers | DONE_VERIFIED at unit level | Multi-engine benchmark adapter tests passed in run 41654557693 before the long comparison step. Final artifact inspection remains pending. |
| System regression/build | DONE_VERIFIED | 41654558006 PASS: Python regression/data integrity; Browser 1,391/1,391; Vite build and generated pages. |
| Paired Native/g2pK | DONE_VERIFIED diagnostic | 41654557675 PASS, 2,698 paired occurrences; Native 53.0393% exact / 9.0613% CER; g2pK 53.1134% exact / 9.2304% CER. |
| External UGTPHON | DONE_VERIFIED | 41654557866 PASS. |
| Optional g2pK integration | DONE_VERIFIED | 41654557638 PASS. |
| Morphology consensus and adapter smoke | DONE_VERIFIED | 41654557961 and 41654557801 PASS. |
| Full multi-engine comparison / mismatch queue / Browser parity | IN PROGRESS | 41654557693; do not infer scores or artifact acceptance until all remaining steps finish. |
| Independent IPA review / NIKL rights / Ukrainian target review | BLOCKED | External expert adjudication, item-level permission, and independent target review remain necessary. |
| C12 / 239 mismatch cases / training | BLOCKED / TODO | Exact-context evidence, adjudication and independent IPA gold remain absent. |

**Disposition:** software regression gates are green on implementation head; research/linguistic acceptance and release gates remain open. CharsiuG2P, ByT5, Charsiu train/dev, and NIKL metadata inventory are skipped, not passes.


## Exact-head acceptance update — PR #426 continuation (2026-11-04)

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Exact-eojeol NIKL licenses in sentence context | DONE_VERIFIED on code-bearing head | PR #426 code head `074350da133b6ed654b3960879cbb7c809c0ebe1`; System Verify 41725888453 and related exact-head Native/Browser, morphology, UGTPHON and extraction checks passed. |
| Native Kozak Kim vs original g2pK 0.9.4 paired UGTPHON diagnostic | DONE_VERIFIED as diagnostic only | Run 41726881384 / artifact 13276390247; paired n=2,698; Native 1,431/2,698 exact (53.0393%), CER 8.9920%; g2pK 1,433/2,698 exact (53.1134%), CER 9.2304%; exact delta +0.0741 pp (CI crosses zero), paired CER delta +0.2384 pp (g2pK higher, CI excludes zero). Raw g2pK denominator is 2,703 and must not be substituted for the paired result. No independent IPA gold claim. |
| Checked-in unmapped mismatch review queue | PARTIAL | Current-head exporter generated 36 rows / 55 fragments, zero missing context lookups; golden `cmp` failed at byte 31,117 / line 14. Must review and refresh expected rows, then rerun exact-head gate. |
| Same-occurrence Browser comparison and parity in multi-engine workflow | TODO / BLOCKED_BY_UPSTREAM_GATE | Skipped after queue mismatch; separate Browser G2P CI passing is not a substitute for same-occurrence parity artifact. |
| SIGMORPHON portfolio on current head | TODO / BLOCKED_BY_UPSTREAM_GATE | Skipped; do not reuse older-head scores as current-head verification. |
| NIKL metadata crawl and optional neural inference | SKIPPED | Not passes; no claims of full NIKL source inventory or teacher advantage. |
| Independent Korean IPA, Ukrainian target, item-level rights, C12 and 239 mismatch adjudication | BLOCKED / TODO | Require independent reviewer submissions, rights evidence, primary phonetic evidence and exact-context adjudication. |

**Disposition:** research prototype; not research-certified or release-ready. Original g2pK remains unchanged and comparison-only.


## 2026-11-04 — mismatch-queue reconciliation gate (PR #426)

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Generated unmapped-broad queue reconciled with checked-in snapshot | DONE_VERIFIED as artifact reconciliation | Run 41794874090 / artifact 13305816579; 36 rows, 55 fragments, zero missing context lookups. Commit c0cbe3740e734c87d3202cca496b83d9603ea218 updates the snapshot from 43 to 36 rows. All 36 retained rows match the generated rows byte-for-byte by per-row hash. |
| Disposition of seven removed rows | DONE_VERIFIED as queue triage, not linguistic adjudication | Five now broad-exact (1406, 1527, 2001, 2010, 2533); 868 retains mapped C06; 2562 retains mapped C11. No claim that mapped differences are accepted pronunciation. |
| Exact-head multi-engine gate after refresh | IN_PROGRESS | Run 41797143756. Must complete exporter `cmp`, same-occurrence Browser, Native/Browser parity and SIGMORPHON portfolio, then inspect artifact. |
| Independent Korean IPA and Ukrainian target review | BLOCKED | Requires independent qualified reviewers and adjudication; corpus annotations and cluster labels are not gold. |

**Disposition:** the stale queue mismatch is reconciled; release/research certification gates remain open. Original g2pK is unchanged.

## 2026-11-04 — refreshed benchmark gate and R013 phrase extension

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Refreshed multi-engine UGTPHON, queue cmp, Browser and Native/Browser parity | DONE_VERIFIED | Run 41797276965 / artifact 13306613436; all 17 steps PASS; queue 36 rows / 55 fragments / 0 missing contexts; 2,703 surface and 2,698 IPA occurrences equal across runtimes. |
| SIGMORPHON lexical portfolio | DONE_VERIFIED as diagnostic | Same run; paired n=998, Native 358 exact and 14.5598% CER vs g2pK 353 exact and 14.8106% CER; exact McNemar p=0.0625. |
| Independent IPA holdout | BLOCKED | 24-case packets prepared for two reviewers; annotations pending. |
| R013 phrase-level `줄 것` / `많을 거` and same-eojeol phrase-mode retention | DONE_VERIFIED for software behavior | Exact pair/index licenses, negative controls and phrase-mode same-eojeol regression pass System Verify 41849672939 on head `02a72da6534b110d63810c497a6b7fba9b790a3e` (Python 652; Browser 1,396/1,396; build/generated pages PASS). Prosodic pause remains unobservable in plain text. |
| Independent Ukrainian target review, NIKL item-level rights, C12 primary evidence, historical 239-case adjudication | BLOCKED | External evidence/review remains required. |

Original g2pK 0.9.4 remains unchanged and comparison-only.

## 2026-11-04 — R013 connected-phrase follow-up and current-head evidence

R013 / NIKL §27 exact connected-phrase licenses added for `줄 것` and `많을 거`. Python phrase mode binds each license to the exact adjacent eojeol pair and syllable-pair index; Browser phrase assimilation uses the same exact pair map. Positive cases: `해 줄 것 같다`, `많을 거 같이`. Compact no-space forms remain unlicensed; Browser additionally rejects punctuation-separated pairs. No hidden spaces are reconstructed.

Phrase mode assumes connected speech. NIKL §27 says a pause blocks fortition; the text API cannot infer prosodic pauses. This is rule-derived standard-pronunciation support, not acoustic IPA attestation. Primary evidence: NIKL Standard Pronunciation Rule 27 and official Q&A 310899 for colloquial dependent noun `거`.

Exact-head System Verify [41806844422] PASS: Python regression/data integrity; Browser 1,395/1,395; Vite build. Browser G2P [41806844476], paired Native/g2pK [41806844324], UGTPHON [41806844305], morphology consensus [41806844379], extraction [41806844316], and morphology smoke [41806844503] PASS. Multi-engine run [41806844311] was still in its comparison step at this checkpoint; no pass is claimed. Last completed full comparison: [41797276965], artifact [13306613436].

Comparative diagnostic (run 41797276965): UGTPHON paired n=2,698: Kozak Kim 1,431 exact / 8.9920% CER vs original g2pK 1,433 exact / 9.2304% CER; exact difference inconclusive (95% CI −0.0824 to +0.2840 pp), Kozak Kim CER lower by 0.2384 pp. SIGMORPHON paired n=998: Kozak Kim 358 exact / 14.5598% CER vs g2pK 353 exact / 14.8106% CER; five net Kozak-only exact wins, McNemar p=0.0625. Corpus IPA labels are not normative IPA gold; neither metric measures Ukrainian target quality.

Main is `607dccb46`, advanced through merged PRs #428/#430/#431. The benchmark module restored by #428 is byte-identical on main and this branch. PR #426 remains stacked on #425; no blind rebase. The corrected 36-row queue is already in #426 at `682c3a5`, byte-identical to its generated artifact. #427/#429 closed as superseded/no-op; branches retained.

R013 phrase implementation/tests: DONE_VERIFIED. IPA/prosody adjudication: PARTIAL/BLOCKED. Overall readiness: research prototype only. Independent Korean IPA reviewers, Ukrainian target review, NIKL item-level rights, C12 primary evidence and historical 239-case adjudication remain blocked.


## 2026-11-04 — exact-head verification and discrepancy benchmark refresh

**Verified branch head:** `02a72da6534b110d63810c497a6b7fba9b790a3e` (PR #426). System Verify 41849672939 PASS; Browser G2P 41849673226, paired Native/g2pK 41849673222, UGTPHON 41849673067, morphology consensus 41849673050, morphology smoke 41849673025 and extraction 41849672945 PASS. Multi-engine 41849673041 remains in progress.

### Exact-head software and runtime verification

- System Verify [41809176725](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41809176725): **PASS** — Browser regression/build job PASS; Python regression/data-integrity job PASS. The Browser suite is 1,395/1,395 at this head. Official NIKL source inventory was **SKIPPED** (metadata-only), not passed.
- Browser G2P integration [41809183570](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41809183570): **PASS**.
- Paired Native/g2pK [41809183782](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41809183782): **PASS**.
- External UGTPHON [41809183902](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41809183902): **PASS**.
- Morphology consensus [41809183398](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41809183398), morphology adapter smoke [41809183542](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41809183542), and exhaustive test-case extraction [41809183481](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41809183481): **PASS**.
- Multi-engine benchmark [41809183760](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41809183760): **PASS**, all 17 comparison/export/runtime-parity steps passed. Artifact [13312557366](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41809183760/artifacts/13312557366), SHA-256 `c33601cf32fbe70aa4f199936eeacb749f4f305dabd574f44dc9d3da02b89315`.
- CharsiuG2P inference, ByT5 inference, and neural pairing were **SKIPPED** under the default-off policy. They are not passes and no neural result is claimed.

### Runtime parity

On the same pinned UGTPHON occurrences and shared IPA profile:
- Surface Hangul: **2,703/2,703 identical** between Native and Browser.
- Raw IPA: **2,698/2,698 identical**.
- Broad IPA: **2,698/2,698 identical**.
- Both runtimes scored the same 2,698 occurrences and abstained on the same five.

This verifies implementation parity, not independent pronunciation accuracy.

### Refreshed paired diagnostic against the unchanged original g2pK 0.9.4 baseline

**UGTPHON, 2,698 paired scored occurrences**
- Kozak Kim: 1,431 exact (**53.0393%**), CER **8.9920%**.
- Original g2pK: 1,433 exact (**53.1134%**), CER **9.2304%**.
- g2pK's exact-match point edge is **0.0741 pp**; the paired row-cluster 95% CI for g2pK-minus-Kozak exact delta is **−0.0824 to +0.2840 pp**, crossing zero.
- Kozak Kim's CER is lower by **0.2384 pp**; paired row-cluster 95% CI for g2pK-minus-Kozak CER delta is **+0.1392 to +0.3464 pp**.

**SIGMORPHON 2021, 998 paired scored occurrences**
- Kozak Kim: 358 exact (**35.8717%**), CER **14.5598%**.
- Original g2pK: 353 exact (**35.3707%**), CER **14.8222%**.
- Kozak Kim has five net exact wins (five Kozak-only exact, zero g2pK-only exact); exact two-sided McNemar **p = 0.0625**, so the exact-match result is promising but not decisive at the 0.05 threshold.
- Paired row-cluster bootstrap gives a descriptive Kozak-minus-g2pK exact delta interval of **+0.1002 to +1.0020 pp** and a CER improvement interval of **+0.0986 to +0.4444 pp**. These descriptive bootstrap intervals are not substituted for the exact McNemar test or a preregistered inference plan.
- The broad-candidate view is separately reported and is sensitivity analysis only; its normalizations remove selected IPA distinctions and do not establish normative IPA accuracy.

The two pinned corpora are diagnostic annotations, not independently adjudicated Korean IPA gold. The g2pK surface is rendered through the shared project IPA adapter, so it is not an independent IPA encoder. Neither corpus measures Ukrainian target quality. No universal engine-superiority claim is made.

### R013 phrase-boundary acceptance

**DONE_VERIFIED:** exact NIKL §27 adjacent-eojeol licenses `줄 것` and `많을 거` now have current-head Python and Browser verification. Python phrase mode records the exact adjacent pair index and trace context; Browser uses the same exact pair map. Compact no-space forms and punctuation-separated boundaries remain negative controls. Phrase mode assumes connected speech; NIKL §27 says a pause blocks fortition, and the text API does not infer pauses. This is a rule-derived surface/phonology result, not direct acoustic IPA attestation.

### Remaining blockers

- Independent Korean IPA adjudication: two qualified reviewers must annotate the frozen 24-case blind packet; no reviewer annotation is yet accepted.
- Independent Ukrainian target-layer review and reader validation.
- Item-level NIKL reuse/KOGL verification; metadata-only inventory remains skipped and the official metadata route has returned 403.
- C12 aspirated-velar coarticulation: exact-environment primary acoustic/articulatory evidence and independent item-level IPA review are missing; no `kx/kç → kʰ` production rewrite.
- Historical 239-case mismatch population: exact source/context adjudication remains incomplete. The refreshed 36-row unmapped-Broad queue is a separate generated subset (36/36 context lookups found), not a resolution of all 239 historical occurrences.
- Remaining NIKL interaction, names/loans, Hanja, and regional/style coverage remain partial or unverified.

**Readiness:** software and current branch CI are verified for this continuation; the overall system remains a **research prototype**, not research-certified or release-ready. Original g2pK 0.9.4 and vendored source remain unchanged and comparison-only.


## 2026-11-04 — C12 primary acoustic evidence refinement

A relevant peer-reviewed primary source has now been identified and reviewed: Schweizer, Ahn & Kwon (2026), *Acoustic properties of Seoul Korean stops in phrase-initial and word-medial positions*, Journal of the International Phonetic Association 56, Article e6, DOI 10.1017/S002510032510087X. Cambridge Core identifies the article as Open Access under CC BY 4.0. The source is registered as `SRC-JIPA-SCHWEIZER-AHN-KWON-2026-SEOUL-STOPS`.

The paper reports two datasets: a controlled production experiment with nine native Seoul-Gyeonggi speakers and a reading-corpus analysis of 15 female speakers from the NIKL 2005 Speech Corpus. It measures burst duration from stop release to voicing onset (or F2 onset for pre-voiced tokens), closure duration, voicing during closure, post-stop f0, F1 and H1*-H2*. It finds that the acoustic realization of the three-way stop contrast depends on prosodic position and other speaker/context factors; in word-medial contexts aspirated stops have longer release+aspiration burst durations than lax stops in the reported conditions.

**Evidence boundary:** this is direct primary acoustic evidence for the general release/aspiration behavior of Seoul Korean stops. It is *not* direct evidence for the specific narrow strings `[kx]` or `[kç]`, does not report those as target transcriptions, and does not adjudicate the 37 C12 occurrences. It therefore improves the general acoustic evidence base but does not close the C12 acceptance gate.

**Status:** PARTIAL — general acoustic evidence identified and source-registered; BLOCKED — exact [kx]/[kç] interpretation, source-audio crosswalk, dialect/prosodic conditioning and two independent Korean IPA reviews. No Kozak Kim production rule, IPA adapter, lexical entry or default profile was changed. The broad /kʰ/ category remains intact; any future [kx]/[kç] treatment must be a separately typed, evidence-backed narrow variant rather than a phonological replacement.

The secondary Wiktionary note suggesting [kx] before /ɯ/ and [cç] before /i,j/ is not accepted as primary evidence: its footnote does not resolve to a traceable source in the retrieved page. It may be retained only as a search lead, not as a rule license.


## 2026-11-04 final continuation status — Kozak Kim only

**Production-code head:** a6ac71c1f3b2c543544e8bf4331f7a6555374422. No Kozak Kim production source or benchmark implementation changed after the earlier verified code head 9803eef502ea655319954520b984fe33049ffe8e; subsequent changes are source-register, evidence, documentation and regression-test updates.

### Exact-head checks before the final C12 data-distribution assertion
- System Verify 41813316574 and 41813324446: PASS — Browser regression suite 1,395/1,395, Vite production build/generated-page checks, Python regression and data-integrity suite.
- Browser G2P 41813324361, paired Native/g2pK 41813324279, external UGTPHON 41813324358, morphology consensus 41813324282, morphology smoke 41813324356, and exhaustive test-case extraction 41813324414: PASS.
- Latest completed multi-engine comparison 41809183760: PASS, artifact 13312557366, SHA-256 c33601cf32fbe70aa4f199936eeacb749f4f305dabd574f44dc9d3da02b89315.
- The C12 occurrence-distribution assertion is added in this final documentation/test commit and must be included in the final System Verify rerun.
- NIKL metadata-only inventory, CharsiuG2P and ByT5 inference remain SKIPPED, not passed.

### Paired diagnostic against unchanged original g2pK 0.9.4
- UGTPHON paired set (n=2,698): Kozak Kim 1,431 exact (53.0393%), CER 8.9920%; g2pK 1,433 exact (53.1134%), paired CER 9.2304%. Exact-match delta is only 0.0741 pp in g2pK's favour and its paired 95% CI crosses zero (−0.0824 to +0.2840 pp). Kozak Kim CER is lower by 0.2384 pp (paired CI for g2pK-minus-Kozak CER: +0.1392 to +0.3464 pp).
- SIGMORPHON paired set (n=998): Kozak Kim 358 exact (35.8717%), CER 14.5598%; g2pK 353 exact (35.3707%), paired CER 14.8106%. Five net Kozak-only exact wins yield exact two-sided McNemar p=0.0625: promising, not decisive at 0.05. Kozak Kim CER is lower by 0.2508 pp (paired bootstrap CI +0.0986 to +0.4444 pp). The full g2pK scored-set CER is 14.8222% on 999 cases; do not confuse it with the 998-case paired CER.
- These corpora are diagnostic annotations, not independently adjudicated Korean IPA gold. g2pK's IPA is rendered through the shared project adapter; it is not an independent IPA encoder. No universal superiority claim follows.

### C12 — evidence refinement, no production rewrite
The 37 mismatch rows represent 29 unique token strings: 16 kxɯ-only, 12 kçi-only, 8 kçj-only, and one overlapping kxɯ+kçi row (키큰남). Source-row namespaces: 12 multilexnorm2026, 25 dc_inside. The fragment CSV contains text/IPA fields but no audio or speaker metadata.

Schweizer, Ahn & Kwon (2026), JIPA 56, e6, DOI 10.1017/S002510032510087X, CC-BY-4.0, is registered as contextual primary acoustic evidence. It measures burst duration (release to voicing onset; release+aspiration if any), closure duration, voicing and spectral measures. Study 1 uses following /a/; Study 2 uses /i,u,a,ʌ/. It has no /ɯ/ or /j/ target context and reports no [kx]/[kç] transcription. It cannot adjudicate the C12 tokens. Status remains PARTIAL for general acoustic evidence and BLOCKED for exact [kx]/[kç] interpretation, source-audio/annotation crosswalk and two independent Korean IPA reviews. No C12 production rule, lexical entry or narrow IPA profile was added.

### Scope and readiness
- Kozak Kim is the only engine being improved. Original g2pK 0.9.4 remains an unmodified comparison baseline; all nine vendored g2pK files are byte-identical to current main and the dependency remains pinned.
- The 36-row unmapped-Broad queue (55 fragments; 36/36 context lookups found) is not a resolution of the historical 239-case mismatch population.
- Independent Korean IPA review, Ukrainian target-layer review, item-level NIKL reuse verification, C12 audio adjudication, and names/loans/Hanja/regional-style coverage remain open.
- Readiness: research prototype; not research-certified and not release-ready.


## 2026-11-04 — final verification refresh and methodology review

**Exact verified pre-documentation head:** `8615aa8eb4195c23bc7ff0a3eac64ae122af9b46` (PR #426, still draft/open; base PR #425). The following workflows completed on this exact head:

- System Verify [41815472574](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41815472574): PASS. Python regression/data-integrity job PASS; Browser regression/build PASS, **1,395/1,395 tests, 0 failures**. Vite production build and generated-page checks passed. The Python pytest output reached 100% with no failures; pytest did emit its intentional diagnostic-only Python-vs-pinned-JS comparison warning (18/20 equal, two known port divergences where Python matches the project practical adapter). This warning is not a suite failure.
- Browser G2P [41815472566](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41815472566): PASS (25/25 tests).
- Paired Native/g2pK [41815473135](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41815473135): PASS. UGTPHON shared scored set n=2,698: Kozak Kim 1,431 exact (53.0393%), CER 8.9920%; original g2pK 1,433 exact (53.1134%), CER 9.2304%. Exact-match difference remains inconclusive; Kozak CER is lower by 0.2384 pp. g2pK's full 2,703-case denominator is not the paired denominator.
- External UGTPHON [41815472667](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41815472667), morphology consensus [41815472569](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41815472569), morphology smoke [41815472553](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41815472553), and exhaustive test-case extraction [41815472973](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41815472973): PASS. The morphology-consensus diagnostic did not improve exact matches and had slightly higher CER than strict (0.090093 vs 0.089920); it remains diagnostic-only, not a production replacement.
- Multi-engine benchmark [41815472970](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41815472970): PASS; all 17 workflow steps succeeded. Artifact [13314914671](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41815472970/artifacts/13314914671), SHA-256 `b33d8838877ef2bf89f959e920d1d4c82c831a108248fa002dbd773316e27a14`. Its multi-engine runner reports 71 Python checks and 25 Node tests passing. This is diagnostic comparison, not normative IPA adjudication.
- Official NIKL metadata-only inventory: SKIPPED. CharsiuG2P inference, ByT5 inference and neural pairing: SKIPPED. None is reported as passed.
- Non-fatal environment/build notices: Node 20 deprecation notices from upstream Actions, Node `punycode`/`url.parse` deprecations, and Vite's large-chunk warning. No failed check is attributed to these notices.

### C12 exact-data verification

The final regression assertion now validates all 37 C12 occurrence rows, 29 unique token strings, the exact pattern partition (16 `kxɯ` only, 12 `kçi` only, 8 `kçj` only, one overlapping `kxɯ+kçi` row), source namespaces (12 `multilexnorm2026`, 25 `dc_inside`), and the absence of audio/speaker columns in the fragment CSV. CI passed on this assertion. This verifies the mismatch dataset's structure, not the acoustic interpretation of the source IPA.

### Methodology review and decisions

- **Superpowers:** retain plan-first execution, one vertical slice at a time, TDD red→green, systematic diagnosis for failed checks, and a final verification gate.
- **Matt Pocock Skills:** retain public-behaviour test seams, independent expected values, one change per slice, and separate standards/spec review axes.
- **Ponytail:** retain the smallest justified change, reuse of existing Python/Browser rule maps and repository contracts, and review of surrounding callers rather than diff-only inspection.
- **Unlazy:** apply explicit acceptance gates, task decomposition, evidence fingerprints/artifact references, and re-verification of already completed checks. The repository already has canonical master plan, acceptance-gates, coverage matrix and task ledger; therefore no duplicate `GATES.md`, external skill dependency, hook, or imported script was added. Unlazy's executable checker requires local shell approval and is not available through this GitHub-only execution path.
- **Ruling:** keep the project's existing phonetic-engineering skill and canonical execution records as the source of truth; borrow compatible methods, do not wholesale vendor four agent frameworks or duplicate their overlapping ledgers. This avoids maintenance burden and preserves the user's existing architecture.

### Current task ledger

| Work item | Status | Evidence / acceptance still required |
|---|---|---|
| Current Python regression/data integrity, Browser suite/build, Browser G2P and diagnostic workflows | DONE_VERIFIED at exact head above | Re-run after this documentation-only refresh; do not transfer this exact-head claim to later code changes. |
| C12 row-count, unique-token, pattern and source-namespace integrity | DONE_VERIFIED | Regression assertion passed in System Verify. |
| C12 exact [kx]/[kç] acoustic interpretation | BLOCKED | Obtain source recordings, speaker/dialect/prosodic metadata and original annotation protocol; then two independent Korean IPA reviews. No production rewrite. |
| Independent Korean IPA blind packet (24 cases) | BLOCKED | Two qualified reviewers annotate independently, reconcile disagreements, and provide provenance. |
| Ukrainian target layer | BLOCKED | Independent Ukrainian phonetic/orthographic review and reader validation; corpus IPA metrics cannot substitute. |
| NIKL item-level reuse/KOGL permissions | BLOCKED | Item-specific source and redistribution/reviewer-sharing rights evidence; official metadata crawl currently returns 403. |
| Historical 239-case mismatch population | PARTIAL / EVIDENCE-LIMITED | Reconstruct exact source/context memberships and adjudicate every retained occurrence; the 36-row unmapped-Broad queue is not a substitute. |
| C01–C11 optional variants and profile conventions | PARTIAL / REVIEW-PENDING | Review token contexts, dialect/prosody and source transcription conventions; two independent IPA reviewers before promoting any narrow profile. |
| Names, loans, Hanja, regional/style coverage | TODO / PARTIAL | Evidence-backed scoped datasets and explicit uncertainty/abstention acceptance; Hanja and RR remain separate research modes. |
| Neural teacher evaluation | DEFERRED / SKIPPED | Only revisit with reproducible licensed model weights, independent held-out IPA gold and a demonstrated advantage; no production integration now. |
| Original g2pK 0.9.4 baseline | DONE_VERIFIED as preserved dependency | Keep pinned and unmodified; comparison output remains diagnostic and is not used as a source of production rules. |

**Readiness remains:** research prototype; software checks for the exact head are green, but research certification and release acceptance are not met.


## 2026-11-04 — R013 occurrence-scope defect found and corrected

**Code/test head:** `648949a40638a7b0d18b8c026b15de7e24a1235f`.

### Root cause and TDD evidence

A focused re-review of the R013 attached ending `-ㄹ게` found that Python accumulated the licensed syllable pair in a sentence-global `attested_l_ge_pairs` set. If one complete `-ㄹ게` ending licensed `할>게`, another identical pair inside a longer, unrelated eojeol could inherit that permission.

The minimal counterexample is `할게 할게다`:
- RED commit `34fffa593bd10a16a2d963b252cef92caa8ed7d3`, System Verify [41841891363](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41841891363): the new Python regression failed exactly as predicted: actual `할께 할께다`, expected `할께 할게다`. Browser regression/build passed on the same red commit.
- GREEN commit `3358b81492022da11154b375121bbd16e1912c13`: replaced the global pair set with an occurrence-indexed `attested_l_ge_contexts` map. R013 now authorizes the exact eligible position; unrelated same-pair positions cannot inherit the license.
- Browser parity regression commit `648949a40638a7b0d18b8c026b15de7e24a1235f`: added the same counterexample to the Browser morphology guard suite. Browser already checked the exact eojeol and correctly returns `할께 할게다`.

### Exact-head verification

- System Verify [41842288415](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41842288415): PASS on the code/test head; Python regression/data integrity PASS; Browser **1,396/1,396**, 0 failures; production build/generated-page checks PASS. The new Browser counterexample is test 1,148 and passed.
- Browser G2P [41842288550](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41842288550): PASS.
- Paired Native/g2pK [41842288377](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41842288377), external UGTPHON [41842288200](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41842288200), morphology consensus [41842288389](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41842288389), research morphology smoke [41842288230](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41842288230), and test-case extraction [41842288344](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41842288344): PASS.
- Multi-engine benchmark [41842288431](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41842288431): IN PROGRESS at this ledger update. Its 12 setup/validation/adapter/holdout steps have passed; the multi-engine comparison is running, and queue export, same-occurrence Browser, runtime parity, SIGMORPHON and artifact upload have not yet been verified on this head. Do not infer a final result.
- Official NIKL metadata-only inventory: SKIPPED, not passed. Neural inference: SKIPPED.
- All nine vendored `src/vendor/g2pk/` blobs are SHA-identical to current `main`; no vendored g2pK file changed.

### Review correction

The earlier self-review entry stating that no Important defect was identified is superseded for this area: the earlier review did not include this sentence-level repeated-pair counterexample. The focused re-review found one Important correctness defect, reproduced it with a red test, fixed it, and verified both runtimes. This remains an author self-review, not independent human review; PR #426 has no submitted reviews or inline review threads.

### Updated task disposition

| Task | Status | Evidence / remaining acceptance |
|---|---|---|
| R013 `-ㄹ게` license must remain inside the exact eligible occurrence | DONE_VERIFIED | Red failure 41841891363; occurrence-indexed fix 3358b814; phrase-mode same-eojeol regression added test-first (red 41848156604 on 873a8e980acc5e4a16d5c0d2c34afe8999f0fc6c); final fix on 02a72da6534b110d63810c497a6b7fba9b790a3e; System Verify 41849672939 PASS. |
| R013 exact phrase and same-eojeol licenses in phrase mode | DONE_VERIFIED for software behavior | System Verify 41849672939 PASS on 02a72da6534b110d63810c497a6b7fba9b790a3e; exact adjacent eojeol and same-eojeol licenses both retained, with compact/punctuation negatives. Pause/cohesion still conditional. |
| Multi-engine benchmark on current Kozak Kim head | PARTIAL / IN_PROGRESS | Completed artifact from 41843472619 (artifact 13330749031, SHA-256 4c0b22df3e964b6483c098b066497dbe5518ed13e6a55af919e41a1d8cbb357d); current exact-head rerun 41849673041 remains at step 13. |
| Independent Korean IPA / Ukrainian target review | BLOCKED | Human reviewers and adjudication still absent. |
| C12 acoustic interpretation and NIKL item-level rights | BLOCKED | Source audio/metadata and item-specific rights evidence remain unavailable. |

No g2pK source, dependency pin, or vendor blob was modified. PR #426 remains Draft/open, stacked on PR #425. No merge, release, deployment, force-push or branch deletion. Readiness remains research prototype, not research-certified or release-ready.


## 2026-11-04 exact-head continuation — benchmark refresh and NIKL length adjudication

**Latest verified code/test baseline before this evidence-only patch:** `3a262b317a6ec5ffa49a11ebd46926be2d5a1a72`. The current evidence-only branch head includes a test-first RED checkpoint described below; no production engine code changed in this continuation.

### Test-first evidence update

- RED commit `e11be81d5a2db517aa808a12f6eb31264fb492ef`; System Verify [41869617954](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41869617954) failed only in Python data-integrity because the newly added test correctly found the missing source-register key `SRC-NIKL-KRDICT-89917`. The Browser regression/build job passed; official NIKL metadata-only inventory was skipped.
- The failure was the expected missing evidence record, not a Kozak Kim pronunciation defect. The implementation response is source-register/catalog/ledger addition only; production IPA remains unchanged.
- The new test asserts the official dictionary's Hangul form `없는[엄ː는]` and separately checks the project's current broad IPA `ʌːm.nɯn`. It explicitly does not claim that the dictionary supplies IPA.

### Current exact-head verification (before this evidence-only patch)

- System Verify [41851913461](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41851913461): PASS — Python regression/data integrity and Browser regression/build jobs succeeded; official NIKL metadata-only inventory was skipped.
- Multi-engine Korean IPA diagnostic [41851913351](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41851913351): PASS. Artifact 13337845603; SHA-256 `7c0dce9cada1c15a22f99f18bea048b75f2df9b0133d9e87fcda3f95b82a484c`.
- External UGTPHON [41851913522], paired Native/g2pK [41851913346], Browser G2P [41851913352], exhaustive test-case extraction [41851913799], morphology consensus [41851913516], and real-engine morphology smoke [41851913585]: PASS.
- Multi-engine neural inference jobs (CharsiuG2P, ByT5 and pairing neural outputs): SKIPPED, not passed. Official NIKL metadata-only inventory: SKIPPED, not passed.

### Paired diagnostic against unchanged original g2pK 0.9.4

- UGTPHON paired set (n=2,698): Kozak Kim 1,431 exact (53.0393%), CER 8.9920%; g2pK 1,433 exact (53.1134%), paired CER 9.2304%. Exact-match delta is 0.0741 percentage points in g2pK's favour, with paired row-cluster 95% CI −0.0824 to +0.2840 pp (crosses zero). Kozak Kim CER is lower by 0.2384 pp; paired CI for g2pK-minus-Kozak CER is +0.1392 to +0.3464 pp.
- SIGMORPHON paired set (n=998): Kozak Kim 358 exact (35.8717%), CER 14.5598%; g2pK 353 exact (35.3707%), paired CER 14.8106%. Five net Kozak-only exact wins; exact two-sided McNemar p=0.0625 (promising, not decisive at 0.05). Kozak Kim CER is lower by 0.2508 pp; paired bootstrap CI +0.0986 to +0.4444 pp.
- Broad-candidate sensitivity is higher for Kozak on both sets (UGTPHON 86.47% vs 85.69%; SIGMORPHON 69.74% vs 68.74%), but the profile removes selected IPA distinctions and is research-only/unadjudicated. Do not report these as normative accuracy.
- The two corpora are diagnostic annotations, not independently adjudicated Korean IPA gold. g2pK is rendered through the shared project IPA adapter. No universal superiority claim follows.

### Native/Browser parity

On the 2,703 eligible UGTPHON occurrences, Native and Browser surface Hangul are identical (2,703/2,703); on 2,698 scored IPA occurrences, raw IPA is identical (2,698/2,698). Both runtimes abstain on the same five cases. This verifies cross-runtime parity, not linguistic correctness.

### C13 — source-attested length in 없는

The four UGTPHON cases (`dc_inside_2035`, `dc_inside_2108`, `dc_inside_2212`, `dc_inside_2269`) all show Kozak `/ʌːm.nɯn/`, g2pK `/ʌm.nɯn/`, corpus `/ʌ̹mnɯn/`. NIKL Korean Basic Dictionary entry 89917 directly lists `없는[엄ː는]`. The corpus omits the long mark, so g2pK's exact match is not the stronger source-backed reading. Kozak's output is preserved; no production change and no benchmark reference rewrite. Source row `SRC-NIKL-KRDICT-89917`, catalog row `S026`, C13 cluster and four paired occurrence rows record the adjudication. The official source supplies Hangul, not IPA; the project's broad IPA is derived. Item-level KOGL status remains unchecked.

### Methodology applied from the four referenced engineering repositories

- **Superpowers:** red/green discipline and systematic root-cause investigation. The new test was observed failing for the expected missing evidence key before the source/catalog records were added.
- **Matt Pocock skills:** small composable engineering checks; preserve the existing task contract rather than replacing it with a new process.
- **Ponytail:** minimal-change discipline; this finding did not justify modifying phonological production code.
- **unlazy:** explicit acceptance evidence and re-verification; runnable checks are reported separately from skipped/manual gates.

These methods are used as engineering practices, not vendored dependencies or new production packages.

### Remaining blockers and readiness

Independent Korean IPA adjudication (24-case blind packet), independent Ukrainian target review, item-level NIKL/KOGL permissions, C12 source audio and speaker/prosodic crosswalk, historical 239-case adjudication, and broad NIKL/names/loans/Hanja/regional-style coverage remain open. Neural teacher inference remains deferred/skipped. Original g2pK 0.9.4 and all vendored g2pK files remain unchanged.

Readiness: **research prototype**, not research-certified or release-ready.


## 2026-11-04 final verification checkpoint — evidence-only NIKL length adjudication

**Branch head entering this checkpoint:** `9b81a412d733b61ddd0782920ef727291cd1a374`. The C13 continuation changes only source metadata, discrepancy evidence, tests, and documentation; Kozak Kim production code and the pinned g2pK baseline are unchanged.

### Red/green and exact-head verification

- Test-first RED: `e11be81d5a2db517aa808a12f6eb31264fb492ef`; System Verify [41869617954](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41869617954) failed exactly because `SRC-NIKL-KRDICT-89917` had not yet been registered. The Browser suite passed at this RED checkpoint.
- Evidence GREEN: `00aa0b6ebb1c4dfae906d4661cb88d8b8d0876a9` added the NIKL source to the research register and source catalog, C13 and four paired occurrence rows, and the test asserting the source-backed length and the existing Kozak IPA.
- Follow-up test correction: `9b81a412d733b61ddd0782920ef727291cd1a374` updated the Browser source-rights audit's expected register count from 176 to 177 and REVIEW_REQUIRED from 164 to 165, and explicitly checks the new source remains unresolved for item-level rights. This was a stale fixed-count assertion caused by the new source record, not a browser-engine regression.
- Exact-head System Verify [41870455925](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41870455925): PASS — Python regression/data integrity PASS; Browser **1,396/1,396**, 0 failures; Vite build (55 modules) and generated-page checks PASS. A duplicate exact-head verify [41870442892](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41870442892) also PASS.
- Browser G2P [41870455567], paired Native/g2pK [41870455546], external UGTPHON [41870455517], morphology consensus [41870455515], morphology adapter smoke [41870455495], and exhaustive extraction [41870455600]: PASS.
- Multi-engine rerun [41870455614] is still in progress at the multi-engine comparison step as of this checkpoint. Do not claim a result from that run until it completes. The latest completed exact production-code benchmark remains [41851913351], artifact 13337845603, SHA-256 `7c0dce9cada1c15a22f99f18bea048b75f2df9b0133d9e87fcda3f95b82a484c`; production code is unchanged since that benchmark.
- Official NIKL metadata-only inventory: SKIPPED, not passed. CharsiuG2P and ByT5 inference: SKIPPED, not passed.

### C13 source adjudication: 없는

The four UGTPHON occurrences (`dc_inside_2035`, `dc_inside_2108`, `dc_inside_2212`, `dc_inside_2269`) all have Kozak `/ʌːm.nɯn/`, original g2pK `/ʌm.nɯn/`, and corpus reference `/ʌ̹mnɯn/`. NIKL Korean Basic Dictionary entry 89917 directly lists `없는[엄ː는]`. This supports the long vowel at the Hangul surface level; it does not supply IPA. The project's `/ʌːm.nɯn/` is the derived broad-IPA rendering. The corpus annotation omits length, so g2pK's exact string match is not the stronger source-backed reading. Preserve Kozak's existing output; do not shorten it or rewrite the raw corpus reference.

Source register: `SRC-NIKL-KRDICT-89917`; catalog: `S026`; mass cluster: C13; paired ledger: occurrence IDs 893, 1145, 1621, 2290. The new Python regression passed on the exact verified head. Item-level KOGL marking remains unchecked.

### Existing source-backed comparative wins retained

- `인기`: NIKL Q&A 331569 explicitly gives optional `인기[인끼]`; the existing `variant-aware-research` row preserves the non-fortis alternative. The current paired occurrence is native exact and g2pK non-exact. This is a lexical optional variant, not a productive ㄴ+ㄱ or all-`氣` rule.
- `못잃어`: the existing `variant-aware-research` entry keeps both `몬니러` and `모시러` candidates. NIKL's 2022 usage survey discusses both n-insertion and non-insertion for `못 잃어`, but the percentages in the surfaced table belong to `못 잇는다` and must not be transferred. The primary candidate is not a normative ranking. The paired occurrence is native exact and g2pK non-exact.
- These existing rows are preserved; no new productive rule or production override was introduced in this checkpoint.

### Readiness and handoff

- Original g2pK 0.9.4 remains pinned and unchanged; no vendor file was touched.
- PR #426 remains Draft/open, based on PR #425; it is a stacked change and must not be merged independently. No merge, release, deployment, force-push, or branch deletion.
- Independent Korean IPA review, independent Ukrainian target review, item-level NIKL rights, C12 source audio/speaker/prosodic crosswalk, historical 239-case adjudication, and names/loans/Hanja/regional-style coverage remain open.
- Research-only neural inference remains deferred/skipped.
- Readiness remains **research prototype**, not research-certified or release-ready.


### 2026-11-04 status correction — multi-engine rerun

The first attempt of multi-engine workflow run [41870455614](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41870455614) was **cancelled** while the `Run multi-engine comparison` step was active. It produced no final artifact and no new benchmark score. A rerun of the failed/cancelled multi-engine job (job ID `126716565928`) was requested; attempt 2 was pending/queued at the latest status check. Until that rerun completes, use the latest completed benchmark artifact from run `41851913351` (artifact `13337845603`, SHA-256 `7c0dce9cada1c15a22f99f18bea048b75f2df9b0133d9e87fcda3f95b82a484c`). The production engine has not changed since that completed artifact; do not claim the cancelled attempt passed.


### Final status correction — multi-engine run attempts

Run `41870455614` was cancelled twice: attempt 1 while `Run multi-engine comparison` was active; attempt 2 during `Install the native engine, comparison dependencies, and eSpeak NG`. Neither attempt produced a final benchmark artifact. No new score is claimed. No further rerun was started because the repository already has a completed reproducible multi-engine artifact (`41851913351`, artifact `13337845603`, SHA-256 `7c0dce9cada1c15a22f99f18bea048b75f2df9b0133d9e87fcda3f95b82a484c`) on unchanged Kozak Kim production code. If a fresh comparison is needed, the next acceptance step is to diagnose why the Actions job is cancelled and then obtain a complete artifact; do not treat cancellation as a benchmark failure or success.


## 2026-11-04 exact-head continuation — final multi-engine evidence

**Branch / PR:** `fix/kozak-kim-water-price-lexical-exception-2026-11-03`, PR #426 Draft/open, stacked on PR #425. Exact head: `e2131ad93dd58049aa68ccf1b88563acfe185ef5`. The benchmark artifact is from this exact head: [workflow 41872601963](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41872601963), artifact 13347030495, SHA-256 `aacf63f6b68a717bc13922160195d7d7d55d639ec12cdec9906669666e781812`.

### Exact-head verification
- System Verify 41872601794: PASS — Browser regression 1,396/1,396; Python regression/data-integrity command exited successfully; Vite production build and generated-page checks passed. Hanja build generated 184,079 word readings in 19 lazy chunks plus 555 single-syllable readings (4,067,901 generated bytes).
- Browser G2P 41872601768, Native-vs-original-g2pK 41872601752, external UGTPHON 41872601829, morphology consensus 41872601855, morphology adapter smoke 41872601866, and exhaustive test-case extraction 41872601824: PASS.
- Multi-engine UGTPHON + SIGMORPHON run 41872601963: PASS; artifact above. All 10 pinned engine entries produced scored tokens on both splits, including original g2pK 0.9.4. CharsiuG2P inference, ByT5 inference, and neural pairing were SKIPPED, not passed.
- NIKL metadata-only inventory remained SKIPPED. No independent IPA or Ukrainian review is implied by these software checks.

### Paired diagnostic against unchanged original g2pK 0.9.4

**UGTPHON Korean test split:** 275 source rows, 2,703 eligible occurrences, 1,907 unique Hangul words; 2,698 paired scored occurrences (five Kozak abstentions).
- Kozak Kim Native: 1,431/2,698 exact (53.0393%), CER 8.9920%.
- g2pK paired subset: 1,433/2,698 exact (53.1134%), CER 9.2304%.
- g2pK-minus-Kozak exact delta +0.0741 percentage points; paired row-cluster 95% CI [−0.0824,+0.2840] pp crosses zero.
- g2pK-minus-Kozak CER delta +0.2384 pp; paired row-cluster 95% CI [+0.1392,+0.3464] pp. Lower CER favours Kozak.
- Broad-candidate sensitivity only: Kozak 2,333/2,698 exact (86.4715%), CER 2.1317%; g2pK 2,312/2,698 exact (85.6931%), CER 2.3751%. This normalization is explicitly research-only/unadjudicated and is not a new normative score.

**SIGMORPHON 2021 Korean public lexical test:** 1,000 file rows, 999 eligible Hangul occurrences, 999 unique words; 998 paired scored occurrences (one Kozak abstention).
- Kozak Kim Native: 358/998 exact (35.8717%), CER 14.5598%.
- g2pK paired subset: 353/998 exact (35.3707%), CER 14.8106%.
- g2pK-minus-Kozak exact delta −0.5010 pp; paired row-cluster 95% CI [−1.0020,−0.1002] pp.
- g2pK-minus-Kozak CER delta +0.2508 pp; paired row-cluster 95% CI [+0.0986,+0.4444] pp.
- The full g2pK run scores 999 cases; its full-set CER 14.8222% must not be substituted for the 998-case paired CER. SIGMORPHON README format notes differ from the pinned TSV contents; the workflow validates the actual pinned file and row count.

**Interpretation:** on both diagnostic splits Kozak Kim has lower CER than original g2pK. On SIGMORPHON it also has a higher paired exact-match rate; on UGTPHON the exact-match point estimate is two tokens lower and the paired interval crosses zero. These are corpus-relative results, not independent normative IPA gold and not Ukrainian-target validation. Do not claim universal superiority.

### Python / Browser parity — verified for the pinned UGTPHON split
- Surface Hangul: 2,703/2,703 identical.
- Scored raw IPA: 2,698/2,698 identical; five shared unresolved/abstained occurrences.
- Both runtimes use `clippyfirst-korean-broad-v1`, version 1, broad level, status `unadjudicated-cross-runtime`.
- This closes parity for this pinned occurrence set only; it does not adjudicate whether the shared profile is phonetically normative.

### Mismatch queue and C12 recheck
- Generated unresolved Broad queue: 36 ordered, unique occurrence IDs; all remain `UNADJUDICATED_DIAGNOSTIC` / `NO_CHANGE_PENDING_SOURCE_AND_IPA_REVIEW`. The tracked queue has the same 36 occurrence IDs (blob `fc331b42bbfd31700892d1f7df04dcb8578461f5`). No queue item is promoted to a phonological correction.
- Generated mismatch-fragment ledger: 1,267 rows. C12 remains 37 occurrences / 29 unique token strings: 16 `kxɯ` only, 12 `kçi` only, 8 `kçj` only, one `kxɯ+kçi` overlap; 12 source-row IDs are `multilexnorm2026`, 25 are `dc_inside`.
- The fragment schema still contains no linked audio or speaker metadata. The acoustic paper does not represent following /ɯ/ or /j/ and does not report [kx]/[kç]. C12 remains evidence-limited; no production rule, lexical entry, or narrow profile was added.

### Training readiness and scope
- Training audit: 644 lexical rows, 46 addition rows, 24 frozen holdout cases, zero addition rows explicitly marked as independently adjudicated IPA, and zero holdout forms with IPA gold. Supervised IPA training is **not ready**.
- Reviewer A/B holdout packets were generated without engine outputs; they remain awaiting independent annotation/adjudication. C01–C07 blind packets contain token/source-row IDs but lack licensed source utterance context and reviewer-sharing rights, so they are not yet ready for external scoring/dispatch. Issue #337 remains open without qualified submissions.
- Original g2pK 0.9.4 remains pinned and unmodified. No g2pK vendor file or external baseline was changed.
- Research readiness: comparative diagnostic evidence is materially stronger; independent IPA gold, independent Ukrainian target review, item-level NIKL reuse verification, C12 audio/prosody crosswalk, historical 239-case adjudication, and names/loans/Hanja/regional-style coverage remain open.
- Release status: **research prototype**, not research-certified and not release-ready.


## 2026-11-04 paired-discordance and abstention drill-down

### Where the paired engines actually differ

**UGTPHON (2,698 paired scored occurrences):** both exact 1,429; both non-exact 1,263; g2pK-only exact 4; Kozak-only exact 2; Kozak abstained on 5. All four g2pK-only exact occurrences are the same token `없는` repeated in the corpus. The two Kozak-only exact cases are `못잃어` and `인기`. The five abstentions are `칡칡이`, `쫒아내면`, `많앗구나유유유`, `삶의`, and `무서웟어`. Thus the four g2pK-only wins are not four independent lexical phenomena; they are a repeated annotation/convention case. No change to the native vowel-length or source-IPA policy is justified by these rows alone.

**SIGMORPHON (998 paired scored occurrences):** both exact 353; both non-exact 640; Kozak-only exact 5; g2pK-only exact 0; one additional Kozak abstention on the 999-token eligible set. The five Kozak-only exact cases are `값어치`, `놓치다`, `많다`, `맛없다`, and `인기`. The single abstention is `중심닮음`, unresolved at R002 boundary `닮>음` pending exact morphological evidence.

### `중심닮음` — researched, not promoted

A secondary Wiktionary entry decomposes `중심닮음` as `중심 + 닮- + -음`, classifies it as a North Korean mathematical noun, and gives an IPA labelled SK Standard/Seoul that exactly matches the SIGMORPHON gold. Its page is user-edited and licensed CC BY-SA 4.0. Because the IPA exactly matches the test gold, it is not independent corroboration; the North Korean classification also leaves dialect/scope unresolved. NIKL §14 supports the general complex-coda resyllabification pattern when the vowel-initial ending/suffix boundary is established, but does not independently attest this exact term. The source is registered as secondary/research-only. Keep the production R002 abstention; no lexical row or exact production license is added.

### Morphology consensus — no production promotion

On the 1,907 unique UGTPHON words, Kiwi and MeCab-Ko have 80.5978% exact boundary-set agreement. Across 217 common observed rule events their boundary-presence agreement is 94.0092%. The two-analyzer consensus changes three unique words versus strict, newly resolves one (`칡칡이`), and withholds 24 unspaced phrase-boundary cases. It does not improve the diagnostic gold score: strict 53.0393% exact / 8.9920% CER; consensus 53.0196% exact / 9.0086% CER. Treat this as diagnostic morphology evidence, not production accuracy or gold segmentation. Keep exact licenses fail-closed.

No production code change was justified by this drill-down. The next legitimate acceptance step is independent Korean morphological/IPA adjudication for the exact abstention and for the residual queue, not an engine-specific guess.


## 2026-11-04 focused status reconciliation — five owner-requested findings

This dated addendum supersedes earlier shorthand where the current repository evidence is more precise. It does not alter historical rows or mark unresolved research gates as passed.

| Finding | Current status | Evidence / acceptance criterion |
|---|---|---|
| Root project license | **DONE_VERIFIED — owner-selected custom policy documented** | Root `LICENSE` and `docs/LICENSING-AND-PERMISSIONS.md` define ClippyFirst's 2026 purpose-limited permissions. Scientific use of public-service results and the Korean→Ukrainian table is allowed with attribution; technical reuse requires prior written permission. This is not OSI-approved/open source. Third-party rights remain separate; legal enforceability and jurisdiction-specific application have not been independently reviewed. |
| Browser/Python versions | **DONE_VERIFIED — policy documented** | Private browser app `package.json` 1.0.0 and installable Python distribution `pyproject.toml` 0.6.0 are separate artifacts. Independent version streams are documented in `docs/VERSIONING-POLICY.md` and DEC-2026-006; no version values changed. |
| Korean IPA and Ukrainian adaptation | **BLOCKED — independent expert evidence** | Two independent qualified Korean IPA reviewers and separate Ukrainian target-layer review remain required. Existing packets/tests validate workflow, not phonetic correctness. |
| NIKL rights | **PARTIAL — site policy verified, item-level status open** | NIKL's official policy page states website materials may be reused under Copyright Act Article 24-2 unless a separate KOGL type is displayed. Current Article 24-2 text and its scope/exceptions are linked from the audit. The Standard Pronunciation Rules page remains inaccessible to the automated retrieval environment (HTTP 403); page-specific KOGL status is not established. Q&A item-level marks also require an explicit source-record decision. Keep the source register review status open. |
| Legacy 239 mismatch cases | **PARTIAL / EVIDENCE-LIMITED** | The 239 count is a historical population, not the current 36-row unmapped-Broad queue. Current diagnostic ledgers have distinct grains: 1,267 mismatch-fragment rows (all unadjudicated), 36 unmapped-Broad rows (all unadjudicated), 13 cluster rows, and 38 selected paired-discrepancy rows. Recover the exact 239 occurrence/source identities and reconcile them against current artifacts before adjudication; no guessed repairs. |

### Rights and mismatch acceptance

- NIKL: check each retained source page for a specific KOGL badge; record the item type, attribution requirement, derivative/commercial restrictions and whether the content is actually NIKL-authored or includes third-party material. A site-wide policy statement does not justify bulk-clearing uninspected items.
- Mismatches: produce a versioned, hash-pinned 239-occurrence crosswalk with source-row ID, token/context, dataset/profile/engine versions, reference convention and cluster assignment. If an original occurrence cannot be recovered, mark it explicitly unrecoverable with evidence; do not silently drop it.
- Only source-supported, independently adjudicated corrections may enter production, with positive/negative controls and exact-head regression evidence.

**Readiness:** partial research prototype. Software/documentation CI cannot close expert-review, legal-rights or historical evidence gates.


## 2026-11-05 — PR #434 merge and project-level disposition

PR #434 merged into `main` at `56318e8a293d6f92dc307256430279d386a77d33`. The owner-approved custom ClippyFirst licence, documentation map, repository audit and versioning policy are now integrated. This closes the root-license owner-decision gate and documentation discoverability work; it does not alter the linguistic or data-rights gates.

The exact PR head `fbfe7f481fa0ac35264bf060fc8170d7310f3176` passed Python 3.11/3.12/3.13, teacher-corpus audit, browser regression/build, wheel-install checks, System Verify and generated master-table/research-corpus checks. NIKL metadata-only inventory was skipped, not passed. No post-merge workflow result was returned for the merge commit, so none is claimed.

**Current project disposition: partial research prototype; not research-certified and not release-ready.** Remaining gates: independent Korean IPA gold/adjudication; independent Ukrainian target review; NIKL item-level KOGL/source-rights review; C12 audio/speaker/prosody crosswalk; hash-pinned reconciliation/adjudication of the historical 239 mismatch occurrences; remaining names/loanwords/Hanja/regional-style coverage; full cross-runtime parity where the rule-coverage matrix remains incomplete. Neural training remains deferred until independently adjudicated IPA gold exists.

The custom licence is purpose-limited and not OSI-approved/open source. Scientific use of public-service results and the Korean→Ukrainian correspondence table is permitted with attribution; technical reuse requires prior written permission. Third-party terms remain separate. See root `LICENSE`, `docs/LICENSING-AND-PERMISSIONS.md`, and DEC-2026-007.


## 2026-11-05 — whole-repository audit and current NIKL/Pages evidence

**Snapshot:** main `c1feae5fcc9e743ac7fba660221ad229b4ccf2ff`; see [repository audit addendum](../docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-04.md) and [structure guide](../docs/REPOSITORY-STRUCTURE.md).

### Current exact-head software checks
- Tests workflow [41924144853](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41924144853): PASS.
- System verification [41924144998](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41924144998): PASS.
- Master table/research artifacts [41924144992](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41924144992): PASS.
- Pages deployment [41924144861](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41924144861): FAIL at deploy. Python matrix and browser tests/build passed; the deployment status remained `updating_pages` for about eight minutes, then timed out and cancelled. No successful deployment or public smoke test is claimed for this run. The observed fault is in the Pages deployment wait; root platform cause remains unconfirmed.
- No local npm/pytest commands were executed in the audit session.

### NIKL status split — do not collapse into one gate
- **Local metadata inventory: DONE_VERIFIED.** `한국어 어문 규범.htm` parses the 30 articles of `제2부 표준 발음법`; manifest inventory is 30/30 with no missing/duplicate/unexpected/incomplete records. Local inventory run [40072018648](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40072018648) and schema/reproducibility run [40072283788](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40072283788) passed.
- **Capture authenticity: PARTIAL.** The saved HTML contains a `deepl-input-controller` node after `</body>` and references 17 relative assets not stored in the repository. Preserve this artifact; obtain a separate clean recapture with extensions disabled and compare exact-byte hashes.
- **Live HTTP/robots: BLOCKED / NOT CLAIMED.** Manifest is `local-html-import`; HTTP status/retrieval time are null and robots is `not_checked_local_import`.
- **Page/item reuse rights: BLOCKED/PENDING.** The site-wide NIKL Article 24-2 policy is registered, but page-specific KOGL markings and item-level Q&A/dictionary terms remain unverified. Do not treat public accessibility or the local file as permission to redistribute source text.
- **Linguistic review: PARTIAL.** A 30-article inventory is not expert adjudication of every clause, subparagraph, example, commentary passage, Korean surface reading, IPA or Ukrainian target.

### Repository governance
- Main is reported as unprotected by repository metadata; no external setting was changed. Decide whether to configure branch protection/rulesets.
- A stale merged docs branch remains 14 commits behind and 0 ahead; no branch deletion action was available. No new branch was created for the documentation pass.
- Issue #337 remains open for independent Korean phonetics reviewer recruitment.

**Readiness:** partial research prototype; not research-certified or release-ready. Software automation passes do not close independent Korean IPA review, Ukrainian target review, source rights, C12 acoustic/context evidence or historical mismatch reconciliation.


## 2026-11-05 — final exact-head verification at d7c4c539

The documentation/source-register corrections are now verified on `main` at `d7c4c539ae751ee9feda2aba9c5806cc6968ce55`.

- Browser tests: 1,396/1,396 PASS; Python 3.11/3.12/3.13 PASS; wheel install and teacher-corpus audit PASS ([tests workflow](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41985911802)).
- System Verify PASS ([run 41985911475](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41985911475)); live NIKL source-inventory job skipped by workflow config and not counted as a pass.
- Master table/research artifact generation PASS ([run 41985911482](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41985911482)).
- GitHub Pages deployment and post-deploy HTTP/Playwright smoke PASS ([run 41985911844](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41985911844)).
- Source register now parses as 178 records with exactly 12 fields each. A transient malformed-CSV change and a tested-status enum mismatch were both caught by CI and corrected before this final green head.
- Local NIKL HTML inventory remains 30/30; this does not close clean-capture authenticity, live HTTP/robots or page/item-level rights.

**Project readiness remains partial research prototype.** Passing build, test and deployment checks do not close independent Korean IPA gold, Ukrainian target review, NIKL item-level rights, C12 acoustic/context evidence, historical mismatch reconciliation or coverage/parity gates.


## 2026-11-05 — NIKL scope isolation and historical 239-case gate

**Verified implementation/test head:** `1869b8936c17077ac4fde308644d8588c132404c`.

| Gate | Status | Evidence / remaining acceptance |
|---|---|---|
| NIKL rule ownership | DONE_VERIFIED | R001–R016 remain in Kozak Kim. Browser and Python g2pK adapters preserve raw g2pK surfaces and do not consume NIKL surface/IPA/lexical overlays. |
| Engine-separation regressions | DONE_VERIFIED | Browser suite 1,393/1,393 PASS; Python 3.11/3.12/3.13 PASS; wheel install and teacher-corpus audit PASS. See runs 41988633305, 41988633224 and 41988508104. |
| Master/research artifact generation | DONE_VERIFIED | Run 41988633308 PASS. |
| Live NIKL inventory | SKIPPED / BLOCKED | The current System Verify run skips the live metadata-only inventory. The existing local HTML inventory remains 30/30; no new NIKL snapshot was created. Item-level KOGL rights and pristine capture authenticity remain unresolved. |
| Historical 239 Broad-v2 mismatches | PARTIAL / EVIDENCE-LIMITED | The 239 historical occurrence population is not a set of 239 confirmed defects. The 36-row queue and 1,266-row fragment export are different grains. Acceptance requires a hash-pinned occurrence ledger with full source context, profile/version provenance, expert adjudication, and an explicit fix/retain/abstain decision for every occurrence. |
| Independent Korean IPA gold | BLOCKED | Two qualified independent reviewers and adjudication are still required. |
| Ukrainian target review | BLOCKED | Independent Ukrainian phonetic/orthographic review remains required. |
| C12 context and source rights | BLOCKED | Reconstruct speaker/context/acoustic crosswalk and complete item-level source-rights review. |

**Readiness:** partial research prototype. Green software CI and engine-isolation tests do not certify pronunciation accuracy or release readiness.


## 2026-11-05 follow-up — historical mismatch work

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Four context-restored NIKL §27 forms | DONE_VERIFIED | Exact-form licenses for `해줄것`, `많을거같이`, `내릴수있는`, `존중시킬수도있지만`; Python, browser, full-context and negative-control tests pass on `be65ee7`. |
| g2pK isolation for new forms | DONE_VERIFIED | Browser raw-port parity and Python pass-through tests confirm no Kozak Kim NIKL overlay enters either g2pK adapter. |
| `출산` mismatch | PARTIAL / RETAIN | Existing R012 / NIKL §26 fortis license retained; UGTPHON broad comparator omits fortis. Independent Korean review required before final adjudication. |
| Current 36-row queue | PARTIAL | Four exact-form corrections, one provisional retain, 31 rows not individually adjudicated in this pass. |
| Historical 239 occurrences | PARTIAL / EVIDENCE-LIMITED | 239 was the historical pre-C11/C12 population relative to C01–C10, not the current open-defect count. Complete occurrence-level context ledger is still missing. |
| Full post-fix UGTPHON benchmark | BLOCKED / NOT RUN | Historical 2,703-record report is pre-fix. Re-run the complete benchmark on the new code before reporting updated rates. |
| Python per-occurrence license provenance | PARTIAL | `RuleTrace.license_context` is scalar per rule pass; a multi-license sentence can retain only the last context. Add per-occurrence context arrays before treating sentence-level trace as exhaustive. |

**Readiness remains partial research prototype.** Passing regression tests and applying four exact rule corrections do not establish independent IPA gold or release readiness.


## 2026-11-05 follow-up — 31 row-level abstentions and Python trace provenance

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Current 36-row Broad queue dispositions | PARTIAL / ROW-LEVEL DISPOSITIONS RECORDED | Four exact R013 corrections, one provisional R012 retain, and 31 individually recorded `ABSTAIN` decisions in [the 31-row register](kozak-kim-31-row-individual-abstentions-2026-11-05.csv). The abstentions are evidence-status decisions, not expert phonetic judgments. |
| 31-row queue membership and pinning | DONE_VERIFIED (register integrity) | Register is a one-to-one subset of the pinned 36-row queue; it records source row IDs, UGTPHON commit, queue blob SHA, Broad-v2 comparator, project broad profile, and explicitly marks unrecovered historical engine/normalizer versions. |
| Python per-occurrence RuleTrace | DONE_VERIFIED (software provenance contract) | RuleTrace retains backward-compatible scalar `license_context` and adds `license_contexts` plus `applied_occurrences` with source span, pair, eojeol, syllable index, matched license, before/after state, rule citation, confidence and status. Sentence-level R013 cases with multiple licenses are tested. |
| Complete historical 239-occurrence ledger | BLOCKED / EVIDENCE-LIMITED | The tracked 1,267-row fragment export, 36-row Broad queue, 13 clusters and 38 paired rows do not encode the exact historical 239 membership. The historical engine commit, normalizer version and full contexts for every occurrence are not recoverable from these artifacts alone. Acceptance requires the original 2026-11-02 benchmark occurrence artifact or an equivalent reproducible reconstruction pinned to its original report, source split and runner. No synthetic 239-row ledger has been created. |

**Interpretation:** all 36 rows in the current narrow queue now have a recorded disposition (four fixes, one provisional retain, 31 abstentions). This does **not** complete or stand in for the separate historical 239-occurrence population, and it does not constitute independent Korean IPA adjudication.


## 2026-11-05 follow-up — historical benchmark artifact recovery

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Recover original historical benchmark artifact | DONE_VERIFIED | Run 41471244424, head `4f3f307c5bb056bce3b0aedc8ab07e0010eaa695`, artifact 13156351613, SHA-256 `749ac9a2b9db96c1e27828919afe05ef4320e35ca6a91ab2038c1ff3e9d04c69`; report contains 2,703 occurrences × 10 engines and the pinned source/profile/normalizer metadata. See `kozak-kim-historical-239-recovery-manifest-2026-11-05.md`. |
| Reconstruct exact 239-member population | BLOCKED / PREDICATE NOT REPRODUCED | The artifact and 1,267-row mismatch export do not carry the stable 239-member flag or complete fragment-to-C01–C10 assignment snapshot. Acceptance: reproduce exactly 239 stable IDs from the pinned artifact using the historical executable selection predicate; only then join context and adjudicate. |

### 2026-11-05 — exact historical-239 selection remains blocked

The recovered ZIP artifact `13156351613` has verified SHA-256 `749ac9a2b9db96c1e27828919afe05ef4320e35ca6a91ab2038c1ff3e9d04c69` and contains 2,703 occurrence records for each of ten engine ledgers. The historical exporter (run-head `4f3f307c5bb056bce3b0aedc8ab07e0010eaa695`) assigns only an occurrence-level union over strict plus Broad mismatch fragments. It does not retain per-fragment Broad C01–C10 labels. The pinned export has 1,267 rows, 370 Broad mismatches, 3 rows with union label exactly `UNMAPPED_REQUIRES_REVIEW`, and 12 Broad mismatches with no C01–C10 union label. Neither count reconstructs the historical 239; rows containing both mapped and unmapped edits cannot be distinguished from the stored union. Acceptance remains blocked until the original per-fragment assignment snapshot or exact executable selection predicate yields exactly 239 stable IDs.

### 2026-11-06 — 236-candidate engine integration and evidence gate

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Integrate 15 rule-confirmed standard-variant occurrences | PARTIAL | 14 have runtime coverage (9 new occurrence-level licenses across 7 exact eojeol families; 5 preserved baseline cases). Occurrence 2490 `머리속에` remains BLOCKED because spelling/semantic normalization is outside phonological conversion. |
| Keep 181 profile-convention mismatches out of categorical rules | DONE_VERIFIED | No runtime rule added; broad/narrow profile differences remain separately classified. |
| Preserve 12 ABSTAIN and 28 UNADJUDICATED cases without invented IPA | DONE_VERIFIED | Candidate ledger remains unchanged except evidence-basis enrichment for phrase-level Rule 29 cases; no production rules added for these 40. |
| Rule 29 phrase-level cases `한국여자로` / `홍콩영화들` | BLOCKED | NIKL Q&A 330322 confirms the conditional two-word connected-phrase scope, but no audio or prosodic boundary establishes that condition. Acceptance requires token-level audio or independent IPA adjudication. |
| Preserve dictionary length in IPA for `유사성[유ː사썽]` | DONE_VERIFIED | Exact NIKL dictionary-backed long ㅠ is emitted as `juː`; the dedicated seven-form browser/Python parity test checks identical IPA and the adapter retains length as a feature without adding a Ukrainian length grapheme. No token-specific acoustic IPA gold is claimed. |
| Browser/Python parity for the exact 236 integrations | DONE_VERIFIED | tests/test_kozak_236_engine_integration.py::test_browser_python_surface_and_ipa_parity_for_236_exact_forms compares surface Hangul and broad IPA for all seven exact forms; exact code-head Tests run [42180312303](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312303) passed. This verifies implementation parity, not independent pronunciation accuracy. |

The 236 cohort is not 236 independent phonological rules: 181 are profile-convention differences, and the remaining 40 are evidence-limited. No automatic generalization is authorized from these counts.


**Exact code-head verification snapshot — 8a5e6b83f7b6b1377200be3c4bdb330dc4d16de0:** System Verify [42180312202](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312202) PASS (Python regression/data integrity; Browser regression/build 1,398/1,398); Tests [42180312303](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312303) PASS (web, Python 3.11/3.12/3.13, wheel-install, teacher-corpus audit); Browser G2P [42180312258](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312258), master artifacts [42180312182](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312182), exhaustive register [42180312181](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312181), external UGTPHON [42180312221](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312221), paired native/g2pk [42180312228](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312228), morphology consensus [42180312341](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312341), and morphology adapter smoke [42180312291](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312291) PASS. Official NIKL metadata inventory and Charsiu train-dev queue were SKIPPED; neural Charsiu/ByT5 inference was SKIPPED by workflow policy. Multi-engine diagnostic [42180312294](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312294) was IN_PROGRESS at this snapshot. Paired native/g2pk: native 2,698 scored, exact 0.530764, CER 0.089530, 5 unresolved; g2pk 2,703 scored, exact 0.530892, CER 0.092328, 0 unresolved; diagnostic only, differing coverage. Morphology-consensus ablation: 2,698 paired; exact-rate delta 0, CER worsened by 0.000173, two higher edit distances; no analyzer-consensus behavior was promoted to production.

### 2026-11-06 — exact engine integration and derived queue refresh

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Integrate source-confirmed 236-cohort standard variants | PARTIAL | 14/15 occurrences have runtime coverage: nine newly integrated exact licenses and five preserved baseline licenses. `머리속에` remains blocked pending a separate spelling/semantic-normalization contract. |
| Keep profile-convention differences and evidence-limited cases out of production rules | DONE_VERIFIED | 181 profile-convention rows and 40 abstained/unadjudicated rows have no new production rules; no IPA is fabricated. |
| Refresh the derived unmapped-Broad queue after runtime changes | PARTIAL / exact-head CI pending | Tracked queue is 26 rows; six newly covered occurrence IDs were removed and row 341 was updated for the principal `/ɰi/` output. Row-by-row hashes match the generated artifact. Exact-head workflow 42185403748 is still running the export/cmp and downstream benchmark steps. |
| Browser/Python parity for seven exact integrated forms | DONE_VERIFIED | Dedicated exact-form parity test passed in exact-head Tests run 42185403733; this is software parity, not independent pronunciation validation. |
| Independent speaker-level IPA / Ukrainian target validation | BLOCKED | Requires qualified Korean reviewers/audio and independent Ukrainian-reader review; corpus comparators are not gold. |


## 2026-11-06 — 236-cohort residual evidence review

The 12 abstentions and 28 unadjudicated rows have received a focused evidence pass. The 28 now have row-level reviewed evidence in `kozak-kim-236-residual-review-2026-11-06.csv`, and the 236-case generator projects this evidence into the occurrence ledger. This does not close the pronunciation gate: no source audio/speaker crosswalk or independent Korean IPA gold is available. Keep all 40 out of production rules and Ukrainian-target gold until two qualified reviewers independently annotate and reconcile the tokens. Lee (2023), DOI 10.17959/sppm.2023.29.2.193, additionally shows that Seoul /ɛ/–/e/ merger is incomplete and position-sensitive; retain the existing research-only optional variant without selecting a speaker-specific long vowel.


Additional regression scope: the native Python and browser shared-Broad profiles must keep /s/ canonical and omit [ɕ] variants for `쇼`, `모션어디서`, `뿌셔우우`, `뿌셔우우우`, `아끼셔` and `포지션을`. For `대한민국`, the research-only [ɛ]~[e] candidate must preserve the existing length mark and cite Lee (2023); it does not select a speaker-specific realization. The browser legacy profile remains a separate compatibility contract.


### 2026-11-07 — UGTPHON Korean-subset rights and 236-case reviewer boundary

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Verify the pinned UGTPHON Korean-subset licence declaration | DONE_VERIFIED | Exact upstream `ko/LICENSE` at commit `ef0d5a09c2ea1874c7206020f875cbd9cfea2f54` declares Apache-2.0; full licence text and source notice are retained in `licenses/`. |
| Keep the internal 236-case research ledger distinct from external reviewer packets | DONE_VERIFIED | The audit documents the richer internal ledger fields; the packet builder omits source phoneme/IPA annotations, comparator IPA, engine outputs and prior dispositions. |
| Validate exact source provenance before licensed external packet generation | DONE_VERIFIED | Builder checks pinned source path, commit, blob and declared licence for every row, plus the canonical source-register entry and accompanying notices. |
| Conduct independent 236-case review and Ukrainian target review | TODO / BLOCKED | No reviewer annotations or packets have been supplied/generated. Acceptance requires two independent qualified Korean IPA passes, blind reconciliation, and a separate Ukrainian-reader target review. |
| Resolve original 236/239 selector membership and source post chain-of-title uncertainty | BLOCKED | The historical selector/member snapshot and per-post copyright authority are not independently established; disclose both limitations and do not claim legal certainty. |

## 2026-11-08 — separate Kozak Kim mode benchmark acceptance

**Mode contract:** Strict, Soft, and Super-soft are three operating policies of the same Kozak Kim engine. They are separate evaluation subjects; none may inherit another mode's benchmark score.

| Mode | Current status | Evidence / next acceptance condition |
|---|---|---|
| Strict | DONE_VERIFIED as a diagnostic benchmark | Current-main ten-engine UGTPHON/SIGMORPHON measurements are Strict-path results. Preserve coverage/abstention denominators and label them corpus-convention diagnostics, not independent normative IPA gold. |
| Soft | PARTIAL — UGTPHON diagnostic measured; broader corpus suite incomplete | Exact-main run [42487169477](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487169477), artifact `13620331011`: 2,703/2,703 coverage, 1,425 exact (52.7192%), CER 9.0123%. Paired with Strict on 2,702 common occurrences: no Exact/CER delta; one additional occurrence resolved; three unique-word IPA/status changes. Next: score Soft on SIGMORPHON and the eligible 236 cohort, retaining same-profile/variant and occurrence-level paired denominators. Keep analyzer-consensus and boundary-gated counterfactuals separate. |
| Super-soft | PARTIAL — UGTPHON Browser diagnostic measured; broader acceptance incomplete | Exact-main run [42487350896](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487350896), artifact `13621335293`: 2,239/2,703 source-resolved scored (82.834% coverage), 1,258 exact (56.1858% scored-only; 46.5409% coverage-adjusted), CER 7.8191%; 464 heuristic rows, zero typed fallback rows. This is a distinct profile from Strict; scored-only gains do not establish accuracy improvement. Next: score compatible strata on SIGMORPHON and the eligible 236 cohort, retain fallback types separately, and obtain independent review of the profile. |

### Required common evaluation for the 236-candidate cohort

- Run all three modes on the same pinned 236 occurrence IDs, with the same input text, reference selection, IPA profile, and scoring denominator policy. Preserve row-level predictions and provenance.
- Keep the cohort strata separate: 15 exact standard-form runtime dispositions; 181 profile-convention cases; 40 source-based engine-policy cases. This cohort is not 236 independent IPA gold labels. Do not score a row as gold merely because its engine policy is resolved.
- Produce Strict-reference and broad-profile sensitivity views. Broad normalization must use the versioned, loss-audited operations; no blanket diacritic deletion, no collapsing /s/, /ɕ/, and /ʃ/, and no converting unresolved speaker-specific IPA into a selected variant.
- For each mode report attempted/eligible/scored, coverage, unresolved, partial, heuristic, typed-fallback, runtime errors, Exact, CER, and paired per-occurrence Exact wins/losses and CER deltas. CER must use one fixed reference variant and character denominator across paired modes.
- Super-soft typed fallback must never be included in the source-resolved IPA accuracy numerator. Publish its coverage and fallback-type counts separately.
- Run the same three-mode matrix on the pinned UGTPHON and SIGMORPHON sets where compatible; do not compare different denominators without a paired subset report.
- Evaluate IPA-to-Ukrainian target rendering separately on frozen IPA inputs with independent Ukrainian target references; Korean G2P scores do not validate target quality.

**Current disposition:** Strict benchmark = DONE_VERIFIED diagnostic; Soft benchmark = PARTIAL; Super-soft benchmark = PARTIAL as an UGTPHON diagnostic but not accepted for accuracy claims; unified three-mode 236-case evaluation = TODO. This is an explicit research/benchmark gate, not a blocker to the already accepted source-based engine-policy dispositions.


## 2026-11-08 — five-dataset G2P benchmark portfolio

**Portfolio target:** five distinct Korean pronunciation-reference datasets are now registered in `docs/KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md`: UGTPHON, SIGMORPHON 2021, Seoul Corpus SLR113, KsponSpeech, and NIKL Daily Conversation Speech Corpus 2022.

| Dataset | Current acceptance status | Next acceptance criterion |
|---|---|---|
| UGTPHON Korean test | DONE_VERIFIED historically; current-main rerun queued/in progress under run 42487094098 | Inspect exact-head artifact and per-engine ledger; keep strict and broad sensitivity metrics separate. |
| SIGMORPHON 2021 Korean public paired file | DONE_VERIFIED historically; current-main rerun queued/in progress under run 42487094098 | Inspect exact-head artifact; preserve README/file-schema caveat and eligible denominator. |
| Seoul Corpus SLR113 | DONE_VERIFIED diagnostic; specialist acceptance PARTIAL | 240/240 TextGrids parsed; 231,626 Hangul surface pairs and 231,625 phonemic IPA pairs scored in all three modes. 36-symbol Table 3 adapter versioned. Independent Korean phonetics review remains required; phonemic reference is not narrow IPA. Run 42496539257, artifact 13623457737. |
| KsponSpeech | BLOCKED — access and original dataset terms | Obtain via AIHub under verified terms; confirm dual orthography/pronunciation files and exclude uncertain/noise annotations. Benchmark surface pronunciation separately from IPA. Hugging Face mirror's empty license field is not a licence. |
| NIKL Daily Conversation Speech Corpus 2022 | BLOCKED — portal access and corpus-specific terms | Apply through the official NIKL corpus portal; verify v1.0 files and terms; use the pronunciation transcription tier as Hangul surface gold with speaker/region strata. The 630-hour construction report describes double orthographic/pronunciation transcription and manual full inspection; the 54,536-utterance coda-cluster subset is a strong focused evaluation set. Audio is not mandatory if transcription tiers suffice. |

Do not count portfolio membership as completed evaluation. The current target is two executable IPA corpora plus three independently useful, source-verified candidate datasets with explicit access gates. No raw restricted dataset is to be committed to the repository.

**Mode requirement:** on every compatible dataset, Kozak Kim Strict, Soft, and Super-soft remain separate configurations. For surface-pronunciation corpora, score each mode's typed output only against a compatible representation; never relabel Hangul surface CER as IPA accuracy. Super-soft typed fallback coverage is not source-resolved IPA accuracy.


## 2026-11-10 — five-dataset benchmark integration acceptance update

PR #465 is merged into `main` (merge `e8ebed5b9ccb67255209ccb20efa45ae0236bcbe`). Exact PR-head verification passed: tests 42810042726, Verify 42810042823, master artifacts 42810042775, exhaustive register 42810043038, UGTPHON diagnostic 42810042906, and full matrix 42810042908.

| Gate | State | Evidence / remaining criterion |
|---|---|---|
| UGTPHON + SIGMORPHON ten-engine Strict/Broad | DONE_VERIFIED | Included in six-track full matrix. |
| Seoul phonemic IPA ten-engine sample | DONE_VERIFIED | Included in full matrix; phonemic reference is not narrow IPA. |
| K-SPAN Modern + Conservative ten-engine tracks | DONE_VERIFIED | 1,000 occurrences each; 63,836-row source join and zero unmatched WordNums. |
| IPA-Dict residual sample | DONE_VERIFIED | 1,000 occurrences; Wiktionary lineage shared with SIGMORPHON, not an independent holdout. |
| Browser Strict/Soft/Super-soft | DONE_VERIFIED | Fifteen reports across five dataset tracks; Super-soft candidate availability 100%, not accuracy. |
| Native/Browser parity | DONE_VERIFIED | Exact workflow step passed; scope remains the measured tested fixtures/dataset. |
| Aggregate schema + redacted artifact | DONE_VERIFIED | Schema validation passed; artifact 13766007256 inspected, exactly two files and no row-level records. |
| K-SPAN key/WorldBet equality | WARN | 22,843 differences remain (Modern 13,078; Conservative 9,765); no silent rewriting or dropping. |
| Independent Korean IPA gold | BLOCKED | Requires qualified independent phonetic annotation/adjudication. |
| Independent Ukrainian target gold | BLOCKED | Requires separate target-language review and accepted gold. |
| Historical 236/239 membership / raw ㅠ offsets | BLOCKED / PARTIAL | Original selector/run metadata and raw offset evidence absent. |
| KsponSpeech / NIKL Daily Conversation | BLOCKED | Authorized acquisition and exact corpus terms required. |
| ByT5 / CharsiuG2P inference | DEFERRED | Explicit opt-in and model/data rights/overlap review; optional to deterministic matrix. |
| Final post-merge main CI | TODO / PENDING | Must pass after final docs update; PR-head PASS is not a substitute. |
| Legacy artifact cleanup | BLOCKED | Older artifacts remain until expiry/manual owner action; connector cannot delete them. |

The benchmark integration is software-verified, not independent linguistic certification and not release approval. Overall readiness remains a research prototype.

## Final mainline verification update — 2026-11-10

The final documentation/contract-test main commit at this checkpoint is `b75d36387b089e3e72a54bdc92f28b12f0fbac4c`. Post-merge GitHub Actions on this exact main SHA:

- Tests [42829722954](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42829722954): **PASS** — Python 3.11/3.12/3.13, Browser/web, wheel installation and teacher-corpus audit.
- System Verify [42829722907](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42829722907): **PASS** — Python regression/data integrity and Browser regression/build. Official NIKL metadata-only inventory: **SKIPPED**.
- Master/research artifacts [42829723048](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42829723048): **PASS**.
- GitHub Pages deployment [42829722877](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42829722877): **PENDING**, not PASS. An earlier Pages run [42829130839](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42829130839) remains in progress on an older documentation commit and the latest deployment has not started. No deployment failure is recorded; do not claim live deployment on the final docs SHA until this run completes.

These are GitHub Actions results; no local npm/pytest execution is claimed. The next documentation commit will itself receive a new exact-head CI run. The final repository state is software-verified for tests, system verification and research artifact generation; Pages deployment remains the only observed post-merge workflow still pending.


## Three-tier research-mode refactor — 2026-11-10 (PR #466)

The browser research engine now distinguishes three levels by confidence/coverage:

- **Strict:** unchanged evidence-gated path; unresolved morphology still fails closed.
- **Soft:** inherits the former Super-soft maximum-coverage heuristic path (formal morphology, broader practical heuristics and typed IPA fallback). Candidate spans remain explicitly low-confidence.
- **Super-soft:** new grapheme-only IPA fallback. It decomposes modern Hangul syllable blocks into onset/vowel/coda Jamo, constructs an underlying IPA candidate without inferring contextual assimilation, liaison, fortition, palatalization or morphology, then uses the existing IPA → Ukrainian adapter. Exact source-backed lexical readings remain available.

**Exact-head verification:** PR #466 head 7ee23c8ab1984e7ae156c4a25360a0d167ea6ef7; Verify workflow [42843823095](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42843823095) **PASS** — Python regression/data integrity, full browser regression suite, source redistribution rights gate, Vite build and generated-page checks. The new Super-soft regression exercises all 11,172 modern Hangul syllable blocks through IPA → Ukrainian mapping; existing Soft coverage/adversarial tests preserve the former broad heuristic behavior. NIKL metadata-only inventory remains **SKIPPED**.

**Evidence boundary:** 100% Super-soft coverage is availability of a typed grapheme-derived candidate, not 100% correct Korean pronunciation. Earlier benchmark reports predate this mode reassignment and must not be relabelled as measurements of the new Soft/Super-soft definitions. Rerun the full benchmark matrix against the merged exact main commit before publishing updated comparative scores. GitHub Pages deployment is also pending until the PR is merged and the main-branch Pages workflow completes.


## PR #466 merged and Pages publication — 2026-11-10

- **Default branch:** `main`; merge commit `fa2998acaa0fdd154c9b4d3c1927778f77bac199`.
- **Modes deployed:** Strict unchanged; Soft inherits the former broad heuristic/maximum-coverage path; Super-soft is the new grapheme-only Jamo → underlying IPA → Ukrainian fallback.
- **Coverage contract:** exhaustive technical test across all 11,172 modern precomposed Hangul syllable blocks. This is candidate availability, not pronunciation accuracy.
- **PR #466 exact-head checks:** Verify, tests, Browser G2P, UGTPHON diagnostic, exhaustive test register and master/research artifacts all **PASS**. Optional neural inference and NIKL metadata-only inventory were **SKIPPED** by policy.
- **Mainline Pages run [42858765455](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42858765455):** Python 3.11/3.12/3.13, browser regression/build, deployment and public-page smoke test **PASS**. The final live adversarial practical-mode browser smoke is still running; do not claim the whole Pages workflow complete until it finishes.
- **Fresh three-mode benchmark [42858765799](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42858765799):** still running at this checkpoint. Historical Soft/Super-soft figures must not be presented as results for the new definitions. Reconcile benchmark outputs and generated artifacts after completion.
- **Source/documentation note:** benchmark scores are not updated by this documentation checkpoint. No local npm/pytest execution is claimed; results above are GitHub Actions evidence.


## Extended IPA acceptance gates — 2026-11-26

**Feature:** Kozak Kim Extended IPA research mode  
**Issue:** #508  
**Draft PR:** #509  
**Branch:** feat/kozak-kim-extended-ipa-2026-11-26

- **PARTIAL:** versioned typed result schema and Python/browser validators implemented; exact-head schema and contract verification pending.
- **PARTIAL:** Python phonemic/broad/narrow layers are exposed without replacing the legacy ipa field; Python CI pending.
- **PARTIAL:** browser panel exposes phonemic, broad and partial narrow IPA, variants and layer-typed trace. The browser phonemic adapter now maps the underlying Hangul onset–nucleus–coda inventory, preserves complex coda components and an existing source-specific length exception, and abstains on unsupported characters; exhaustive Python/browser parity and independent adjudication remain pending.
- **PARTIAL:** narrow profile v6 removes unsupported categorical post-sonorant [ɦ] and records /h/ weakening/deletion as unresolved variation.
- **PARTIAL:** first-pass evidence review covers laryngeal/prosodic cues, sibilant coarticulation, ultrasound palatalization, /h/ variation and corpus rights.
- **PARTIAL:** schema v1.1 and Python/browser trace-layer validators are implemented; representative runtime fixtures record the known broad-layer difference for 시 (Python si vs browser ɕi). **TODO:** exhaustive exact parity or explicitly justified and reviewed profile differences.
- **PARTIAL:** typed nullable speaker/prosody context and provenance-gated acoustic annotation records are in schema v1.1; text-only mode correctly leaves them empty. **TODO:** implement and independently validate audio measurement/annotation workflow on rights-cleared recordings.
- **BLOCKED:** independent Korean narrow-IPA adjudication; no speaker-level IPA gold currently established.
- **BLOCKED:** NIKL/AI Hub speech-corpus access pending a documented use agreement; Seoul Corpus redistribution/derived-label rights require review.
- **BLOCKED:** narrow IPA target compatibility pending independent phonetic adjudication and Ukrainian target review.
- **TODO:** same-split speaker/source-separated benchmark diagnostics; benchmark scores cannot define profile semantics.
- **NOT RELEASE-READY:** do not merge, publish or describe the Extended IPA mode as complete until all scientific, rights, parity and CI gates pass.


## Evidence review addendum — typed acoustic context

The Extended IPA result contract now has nullable context fields for pseudonymous speaker ID, dialect, age group, speech style, speech rate, focus, prosodic position and recording conditions. It also has a separate acoustic_annotations array for measured/derived/unavailable/hypothesized values such as VOT, burst duration, closure duration/voicing, post-stop F0, H1*-H2*, H1*-A1*, CPP, spectral centroid and formants.

These fields are not inferred from Hangul. Text-only conversion leaves speaker/prosody metadata null and the acoustic array empty. A measurement marked measured requires a source span, measurement method and evidence reference. The IPA segmental layers remain separate from these acoustic annotations.


- **BLOCKED:** KsponSpeech/AI Hub integration until the dataset-specific rights-holder terms and user agreement are inspected and an authorized access record exists. General AI Hub policy permits commercial use of derivative outputs with attribution but prohibits redistribution of original data and simple modified copies; this does not override dataset-specific restrictions.


## Browser phonemic candidate gate — 2026-11-26

The browser panel now uses a dedicated deterministic underlying Hangul phonemic adapter rather than the super-soft grapheme fallback. It maps onset–nucleus–coda inventory and does not apply surface phonology, productive morphology, speaker-conditioned realization or acoustic inference. It is not independently adjudicated phonemic gold. Representative cases are covered, but exhaustive Python/browser parity and independent phonetic review remain TODO; the result must not be used as benchmark gold.

## Exact-head CI failure triage — 2026-11-26

The initial Extended IPA branch verification completed with failures on the preceding tip. Log review identified incorrect test expectations rather than a demonstrated runtime defect:

- `값` is ㄱ + ㅏ + ㅄ; the current underlying inventory decomposition is /k/ + /a/ + /p/ + /s/, i.e. `kaps`. Python and browser tests incorrectly asserted `paps`; corrected to `kaps`.
- The responsive-layout test expected `grid-template-columns` immediately after the CSS block opener, but the valid stylesheet places `display:grid` first. The assertion now permits preceding declarations and still checks the three-column layout.
- The CLI source-register test expected 247 records, while the pinned CSV and a separate assertion establish 248. The stale expected count was corrected to 248.

Correction commits: `b38a11dca4204dbfc5f22162be8d46c9212d4150`, `c4bae1fc64ebc6c5bdd4f8f0dbdb17525f3d8e5c`, `a64c9da07b8d0657a5fdbec341aaab32d403e76b`, `94de598c9e36a657b3ea20da0d678eafc4b3263d`.

The failed runs are historical evidence for the preceding tip, not the corrected tip. Exact-head CI must be rerun and inspected before marking the implementation/test gate DONE_VERIFIED. No local test/build command was run. The known Python/browser broad-layer difference for 시 remains open; these test-oracle corrections do not constitute phonetic adjudication.

| Gate | Current state | Acceptance evidence |
|---|---|---|
| Test-oracle corrections for 값, CSS declaration order and source-register count | DONE implementation / pending exact-head verification | Corrected test assertions; exact-head CI still required |
| Extended IPA exact-head tests and build | TODO / PENDING | Verify, Browser G2P and tests must pass on the same final SHA |
| Python/browser broad IPA parity for 시 | PARTIAL | Resolve with documented phonetic convention/source review, not a benchmark-driven assertion |
| Independent Korean phonetic adjudication and narrow IPA gold | BLOCKED | Qualified independent review and speaker-/dialect-conditioned evidence |
| Rights-cleared acoustic annotation pilot | BLOCKED | Authorized corpus/audio access plus reproducible measurement protocol and independent validation |
| Ukrainian target compatibility for Extended IPA | BLOCKED | Independent Ukrainian target-layer review on frozen IPA inputs |

Overall status remains **research preview / partial prototype; not release-ready**.

## Shared broad-IPA reconciliation — 2026-11-26

**Evidence-based profile decision:** keep canonical broad /s/ in the shared broad profile and expose [ɕ] before the source-scoped /i, ye, ya/ environments as an optional, unselected research variant. Kang (2010), DOI `10.17959/sppm.2010.16.1.3`, reports acoustic coarticulation/palatalization before these high-front segments; a Seoul Korean sibilant study describes [ɕ] as a palatalized allophone of phonemic /s/ before /i/. Neither source justifies forcing [ɕ] as the only broad output for every speaker/token.

The Extended IPA browser panel previously consumed the legacy browser-contextual renderer, which promoted [ɕ] to the broad output for `시`, unlike Python's shared broad profile. The panel now explicitly calls the existing strict `clippyfirst-korean-broad-v1` profile and retains the [ɕ] candidate in the variants list. This is independent of the selected Soft/Super-soft coverage mode; those modes and the ordinary main output path are unchanged. The partial narrow profile remains separately labelled and target-incompatible.

- **PARTIAL — implementation committed, exact-head verification pending:** shared broad profile wiring, browser optional [ɕ] variant and updated parity fixture.
- **Acceptance:** exact-head Browser G2P, Verify, and tests matrix must pass; then confirm Python/browser outputs and optional variant agree for the representative fixture. Broader exhaustive parity and independent Korean phonetic adjudication remain separate gates.
- **Evidence:** https://doi.org/10.17959/sppm.2010.16.1.3; https://www.eksss.org/archive/view_article?pid=pss-13-1-37.
- **No claim:** this change does not establish universal [ɕ], independent phonetic gold, benchmark uplift, or Ukrainian target compatibility.

### Python variant-schema assertion correction — 2026-11-26

The first Python 3.13 test run after the shared broad-profile reconciliation failed because the new regression asserted `variant["note"]`, while the Extended IPA result contract exposes the same note as `variant["environment"]`. The implementation already emits the note under the schema-defined `environment` field. Corrected the assertion in commit `7a56963d7a2996066a15aa9baf594d13beaf0d09`.

- Failed historical run: tests `45880894598`, Python 3.13 job `140119675948`.
- **TODO:** rerun tests, Verify and Browser G2P on the corrected exact head; the failed/cancelled matrix is not a pass.

### Source-aligned optional [ɕ] variant — 2026-11-26

The browser optional [ɕ] broad variant now carries `syllable_indices`, allowing the Extended IPA adapter to produce a source span rather than `null`. Regression coverage checks the exact source span for `시`. Python already emits the corresponding index. Implementation/test commits: `0ca374140606cd8fead7398ca957c5871aa57102`, `bd7fc7acfd4a9d17b8cc98da70e7a1bed49f2489`.

The prior Python 3.13 test failure was a schema-field mismatch (`note` vs `environment`), corrected in `7a56963d7a2996066a15aa9baf594d13beaf0d09`. **TODO:** exact-head tests, Verify and Browser G2P must pass for the combined correction before this gate is marked DONE_VERIFIED.

### CI status reconciliation — 2026-11-26

- **DONE_VERIFIED:** the initial test-oracle fixes (`kaps`, responsive CSS assertion, 248-row source register) passed exact checkpoint `b2f18a9c6f8f35dc24c4c7d5d1c4d5f01b5fa461`: Verify `45880257988`, tests `45880257939` (Python 3.11/3.12/3.13, web, wheel install, teacher audit), Browser G2P `45880258014`. NIKL metadata-only inventory was skipped by condition.
- **PARTIAL:** shared broad-profile reconciliation; Python 3.13 and Browser G2P passed on intermediate code checkpoint `7a56963d7a2996066a15aa9baf594d13beaf0d09` after correcting the schema assertion to `environment`, but other jobs were still queued.
- **TODO:** final source-span change checkpoint `bd7fc7acfd4a9d17b8cc98da70e7a1bed49f2489` needs tests `45881234764`, Verify `45881234504`, Browser G2P `45881234519` and rendered review `45881234502` to complete successfully. At last poll these primary jobs were queued; register extraction, UGTPHON diagnostic and paired Native/g2pK diagnostic were in progress.
- Final docs branch head at this reconciliation: `0bb220d159852654f425cfadeef8267190128145`; no final-head CI pass is claimed.

### Variant source-span safety — 2026-11-26

Browser variant syllable indices are token-local. Extended IPA now emits a source span only for a single Hangul eojeol where direct mapping is valid; multiword/mixed inputs retain `null` rather than an incorrect span. Single-word and multiword regression controls were added. Commits: `28fc58aa21a07cfbc8e8b03a0d468695e6c433c8`, `47e8162ca8557e269b6a337416a802a5048ba39a`. **TODO:** verify on exact latest head.

### Exact-head CI reconciliation — 2026-11-26

The previous TODO entries above refer to historical checkpoints and are superseded for software CI by the successful exact-head matrix on `a3fb2ec8a962ffd37d202eab95c99387d0d83638`:

- **DONE_VERIFIED:** Node/browser suite 1,483/1,483; Python 3.11, 3.12, 3.13; wheel-install; teacher-corpus audit; Verify; Browser G2P; rendered desktop/tablet/mobile review; UGTPHON; morphology consensus; paired native/g2pk; g2pK integration; research morphology smoke; test-register extraction; master research artifacts.
- **IN PROGRESS:** multi-engine IPA comparison benchmark run `45882049729`; its Python 3.12 job is still running. No benchmark uplift is claimed.
- **SKIPPED:** optional Charsiu train/dev review queue and optional ByT5/Charsiu inference, by workflow policy. These are not successful model comparisons.
- **PARTIAL:** broad cross-runtime parity and phonetic adjudication; narrow IPA adjudication; acoustic annotation workflow; target compatibility.
- **BLOCKED:** rights-cleared audio/corpus access, independent Korean phonetic reviewers and independent Ukrainian target-layer review.

Historical exact-head test-oracle failures were corrected: `값` expected value is `kaps` (underlying grapheme-derived inventory, not phonetic gold); CSS test now accepts actual declaration formatting; source-register row count is 248. Current CI green does not close independent linguistic or licensing gates.

**Release decision:** software verification is green on the named head; the feature remains a research preview and is not release-ready.


## Completed multi-engine benchmark gate — 2026-11-26

**DONE_VERIFIED (diagnostic workflow only):** run `45882049729`, exact code head `a3fb2ec8a962ffd37d202eab95c99387d0d83638`, main job `140131796752`, artifact `15150473046` (`multi-engine-korean-ipa-diagnostic`). UGTPHON, SIGMORPHON, Seoul, K-SPAN Modern/Conservative and IPA-Dict aggregate tracks completed, as did Native/Browser comparison and Strict/Soft/Super-soft browser mode scoring. Optional ByT5/Charsiu jobs were skipped, not passed.

**Selected strict broad-profile Native results (exact match / CER):**
- UGTPHON: 52.74% / 9.01%; g2pk 53.09% / 9.23%.
- SIGMORPHON: 35.97% / 14.53%; g2pk 35.34% / 14.82%.
- IPA-Dict Korean: 41.27% / 9.93%; g2pk 41.10% / 10.04%.
These are close comparisons with overlapping bootstrap 95% intervals, not established statistical wins.

**Research-only candidate normalization:** Native reaches 86.23% on UGTPHON, 69.84% on SIGMORPHON and 86.14% on IPA-Dict, narrowly above g2pk on these tracks. This normalization intentionally collapses several phonetic distinctions (stress, selected diacritics, fricative aspiration after sibilants, lateral/nasal place distinctions and multiple h-like realizations). It is unadjudicated sensitivity analysis, not narrow IPA accuracy or a replacement for strict scoring.

**Browser mode coverage:** Soft reaches 56.19% conditional exact match on UGTPHON but covers 82.83% and uses 464 heuristic tokens. Super-soft covers only 2.03% on UGTPHON, 1.50% on SIGMORPHON and 0.3–0.4% on K-SPAN/IPA-Dict; its conditional exact-match percentages are not representative. Strict remains the high-coverage baseline.

**Dataset caveats / acceptance consequences:**
- K-SPAN: after overlap exclusion only 4 eligible word types remain per track, despite 1,000 sampled occurrences; source key/WorldBet cross-check has 22,843 mismatches among 63,836 rows. **BLOCKED for generalizable evaluation** until a broad, integrity-checked holdout is produced.
- Seoul: phonemic word-level gold, not narrow phonetic gold; current broad surface IPA comparison is layer-mismatched. **PARTIAL** until scoring is aligned to a comparable phonemic output or independent layer-specific gold.
- IPA-Dict is Wiktionary-derived and not independent of SIGMORPHON lineage.
- Several competing outputs pass through the project IPA renderer; this is not a fully independent encoder comparison.
- No Ukrainian adaptation scoring and no independently adjudicated narrow IPA/audio measurements are included.

**Updated acceptance status:**
- **DONE_VERIFIED:** benchmark workflow and aggregate-only artifact produced.
- **PARTIAL:** current broad profile is competitive with g2pk on UGTPHON, SIGMORPHON and IPA-Dict; close confidence intervals and convention/adapter caveats remain.
- **PARTIAL:** Soft/Strict coverage trade-off quantified; Super-soft unsuitable as a headline accuracy mode at current coverage.
- **BLOCKED:** independent Korean broad/narrow IPA adjudication, rights-cleared acoustic validation and Ukrainian target-layer review.
- **TODO:** repair K-SPAN eligibility/integrity, align Seoul scoring layer, add feature-level independently adjudicated narrow-IPA evaluation.
- **NOT RELEASE-READY:** benchmark success is diagnostic software/research evidence, not a release gate for scientific validity.


## Paired standard-vs-Extended IPA benchmark — 2026-11-26

- **DONE implementation / PENDING execution:** added `scripts/benchmark_extended_ipa_ab.mjs` and `tests/benchmark-extended-ipa-ab.test.mjs`. The workflow runs the same pinned UGTPHON and SIGMORPHON rows through standard strict IPA and Extended phonemic, broad and narrow layers, then uploads a separate per-occurrence artifact.
- **Critical design fact:** Extended broad is constructed from the same strict broad engine result as standard IPA. The benchmark asserts occurrence-by-occurrence identity; it is not an independent algorithm and must not be reported as an accuracy uplift.
- **Layer interpretation:** phonemic and narrow metrics are reported as reference-string agreement diagnostics. They are not valid accuracy claims unless the reference layer is independently confirmed to match the tested layer. UGTPHON/SIGMORPHON references are not certified narrow-IPA gold.
- **Acceptance:** exact-head workflow must pass the new Node regression and produce the `standard-vs-extended-ipa-ab` artifact. Inspect coverage, exact match and CER separately for each layer; compare broad directly and label phonemic/narrow cross-layer scores cautiously.
- **Current workflow:** `45893331177` was pending at documentation update; no A/B benchmark result is claimed yet.
- **Scope:** Kozak Kim only. No second Korean engine or repository is changed.


### Paired benchmark run reconciliation — 2026-11-26

- Final benchmark code checkpoint: `f377f16048035918f0bd50a50d5394ac1737e408`.
- Run `45893480948` was created for this checkpoint and remained **PENDING** at the last poll; it had no job records yet. Earlier runs on intermediate rapid-update commits were cancelled before jobs started and are not evidence.
- The regression test and benchmark script have been committed, but **no pass/fail or A/B metric is claimed** until run `45893480948` completes and its artifact is inspected.
## 2026-11-26 — Extended IPA exact-head verification closeout

Exact code head: d19c5686ef8031cdcbfc2be10e1a0fe0c30ee33e on feat/kozak-kim-extended-ipa-2026-11-26, PR #509, based on main 97bb411df8b998b22cd58adda015fb941201950c.

| Gate | Status | Evidence / acceptance |
|---|---|---|
| Python 3.11/3.12/3.13, wheel install, web tests and teacher audit | DONE_VERIFIED | Tests run 45893570996; all six jobs successful |
| Browser regression/build and Python regression/data integrity | DONE_VERIFIED | Verify 45893570785; NIKL metadata-only job skipped by policy |
| Browser G2P, rendered review, research artifacts, test-register extraction | DONE_VERIFIED | Runs 45893570769, 45893570937, 45893570751, 45893567090, 45893570926 |
| External UGTPHON, paired native-vs-g2pk, morphology consensus and adapter smoke | DONE_VERIFIED | Runs 45893570755, 45893570887, 45893570790, 45893570788 |
| Multi-engine benchmark and paired standard-vs-Extended layer diagnostic | DONE_VERIFIED | Run 45893570737; artifact 15153601014 downloaded and inspected |
| Standard IPA vs Extended broad equality | DONE_VERIFIED (equality only) | UGTPHON: 2,703 paired rows, zero output/status differences; SIGMORPHON: 999 paired rows, zero output/status differences. Equality is by design, not improvement |
| Phonemic/narrow accuracy against independent gold | BLOCKED | Existing benchmark gold is not independently layer-adjudicated phonemic/narrow gold; requires separate frozen layer-specific gold and human adjudication |
| Browser/Python phonemic parity | PARTIAL | Browser adapter deterministically maps Hangul onset–nucleus–coda inventory; Python uses underlying syllable parse. Requires exhaustive frozen-inventory and mixed-input/source-span parity |
| Independent Korean phonetic adjudication | BLOCKED | Qualified independent reviewers, two blind labels, adjudication and per-process/context agreement |
| Rights-cleared acoustic annotation | BLOCKED | Dataset-specific terms or written agreement, permitted purpose, annotation protocol and derived-label redistribution rights |
| Extended IPA → Ukrainian target adapter | BLOCKED (correctly fail-closed) | Extended profiles remain target-incompatible; allowlist is empty. Requires independent IPA adjudication plus Ukrainian target review and profile-specific correspondence map. No Extended target output is currently claimed |
| Manual accessibility / assistive-technology review | TODO | Keyboard-only, screen-reader and zoom review beyond CI rendered screenshot checks |
| Speaker/source-separated layer-aligned benchmark | TODO | Pinned splits with speaker/source lineage, layer-matched gold, coverage/abstention, exact match, CER/PER and per-condition error reporting |

**Paired diagnostic results (not accuracy claims):**
- UGTPHON: Standard/Extended broad 52.7387% exact, 9.013% CER; phonemic cross-layer agreement 20.2073% exact; narrow cross-layer agreement 55.8845% exact.
- SIGMORPHON: Standard/Extended broad 35.8717% exact, 14.5598% CER; phonemic cross-layer agreement 12.9259% exact; narrow cross-layer agreement 39.6794% exact.
- References are not independently adjudicated phonemic or narrow gold. These numbers are reference-string agreement diagnostics only; no Ukrainian adaptation metric was run.
- Neural ByT5/Charsiu jobs and NIKL metadata-only inventory were skipped by workflow policy, not passed.

Disposition: PR #509 remains open/unmerged. Extended IPA remains a research preview, not beta-/production-ready. Green software CI verifies the implementation contract and regressions; it does not certify Korean phonetic accuracy, dataset rights, browser/Python parity or Ukrainian target suitability.
| Segment-level typed IPA representation | PARTIAL | Current schema stores IPA strings plus syllable/rule traces; requires explicit segment objects, feature bundles, segment-local spans, diacritic/length fields and per-segment provenance. Acceptance requires Unicode-safe tokenization and Python/Browser round-trip parity fixtures |



## Extended IPA segment IR — 2026-11-27

- [ ] Verify Python and browser segment tokenization parity for affricates, Unicode combining marks, modifiers, boundaries and unknown code points on exact PR #510 head.
- [ ] Verify per-layer segment arrays carry IPA offsets, honest syllable-level source spans and trace-derived rule/evidence provenance.
- [ ] Verify schema v1.1 segment token definitions, Python/browser validators, wheel installation, full tests and build.
- [ ] Independently adjudicate narrow allophones before promoting any source-scoped candidate to a categorical default.
- [ ] Do not emit [ɦ] as a universal post-sonorant /h/ realization: available Um (2014) evidence describes residual effects on the preceding sonorant even when /h/ is not acoustically manifested.
- Ukrainian target adaptation remains outside this phase and the Extended IPA target profile remains fail-closed.


## Extended IPA segment IR and cross-runtime parity — 2026-11-27

- [ ] Exact-head Python parser, browser parser, schema v1.2, wheel-install and browser build checks must pass before the segment IR is DONE_VERIFIED.
- [ ] Exact-head 11,172-entry modern Hangul phonemic parity test must pass; any mismatches require a source-backed correction, not fixture suppression.
- [ ] Verify Unicode code-point IPA offsets, tied affricates, combining marks, aspiration, length, fortisness, unreleased codas, unknown-symbol retention, source syllable spans, trace provenance and unique token IDs.
- [ ] Independently adjudicate broad/narrow IPA and context-conditioned variants before claiming phonetic accuracy.
- [ ] Human keyboard-only, screen-reader and zoom acceptance remains required.
- [ ] Rights-cleared acoustic data remains a separate gate.
- Extended IPA target adaptation remains deferred and fail-closed.


## Segment IR v1.2 and phonemic runtime parity — 2026-11-27

- [ ] Exact-head Python segment parser/validator, schema, wheel-install and Python 3.11/3.12/3.13 tests pass.
- [ ] Exact-head browser segment parser/validator, all Node tests, browser G2P and production build pass.
- [ ] Full 11,172-entry modern Hangul phonemic parity test passes across Python and browser runtimes.
- [ ] IPA code-point offsets, tied affricates, combining marks, aspiration, length, fortisness, unreleased codas, unknown-symbol preservation, boundary tokens, source spans, provenance and unique IDs pass.
- [ ] Independently adjudicate broad/narrow phonetic rules before claiming phonetic accuracy.
- [ ] Complete human keyboard-only, screen-reader and zoom acceptance.
- [ ] Establish rights-cleared acoustic annotation data.
- Extended IPA target adaptation remains deferred and fail-closed.


## Current segment IR gate reconciliation — 2026-11-27

This is the authoritative current status for the segment-IR increment; earlier v1.1 TODO notes are historical and describe the pre-PR #510 state.

| Gate | Status | Acceptance / blocker |
|---|---|---|
| Python and browser segment parsers | PARTIAL | Implemented on PR #510; exact-head Tests and Verify pending |
| Three IPA layer segment arrays | PARTIAL | Implemented; Verify and Browser G2P pending |
| Schema v1.2 and Python/browser validators | PARTIAL | Implemented; exact-head schema/contract checks pending |
| Unicode offsets, affricates, modifiers, boundaries and unknown retention | PARTIAL | Fixtures authored; exact-head tests pending |
| Exhaustive 11,172 modern Hangul phonemic parity | PARTIAL | Test/exporter added; exact-head execution pending |
| Independent broad/narrow Korean phonetic gold | BLOCKED | Qualified independent adjudication and layer-matched reference set required |
| Rights-cleared acoustic corpus and labels | BLOCKED | Dataset-specific permission and derived-label rights not established |
| Human keyboard/screen-reader/zoom review | TODO | Manual accessibility acceptance required |
| Extended IPA Ukrainian target mapping | DEFERRED | Outside current scope; adapter remains fail-closed |

Exact-head runs currently queued: Tests `45972689269`, Verify `45972689301`, Browser G2P `45972689642`, master/research artifacts `45972689334`. A queued or skipped workflow is not a successful acceptance result. Charsiu review was skipped by policy. Local test/build execution was unavailable because github.com DNS resolution failed.

PR #510 is correctly stacked on PR #509 (65 commits ahead, 0 behind, 16 changed files). The result schema on the segment-IR branch is v1.2; v1.1 refers to the earlier PR #509 contract. No benchmark uplift or phonetic certification is claimed.


### Test-oracle correction — 2026-11-27

A source-level review found two new parser tests treating ASCII `?` as an unknown phone even though both runtimes intentionally classify Unicode punctuation as boundary tokens. Corrected the fixtures to use the non-punctuation unknown code point `😀`, preserving the separate punctuation-boundary tests. This is a test-only correction; no production parser behavior changed. The corrected tests have not yet been executed locally (GitHub DNS failure) or confirmed by CI; keep the gate PARTIAL until exact-head workflows pass.


A second test-oracle defect was found during review: the browser test destructured the third token as the unknown token even though the fixture contains a later segment and word boundary before the unknown emoji. It now selects tokens by their explicit `kind`. This correction is test-only and awaits exact-head CI.


### PR/CI topology update — 2026-11-27

PR #510 currently targets `main` temporarily so the repository's mainline pull-request verification workflows can run. The incremental implementation itself remains a clean stack on PR #509: comparing #509's head `6b473a18e3f4e7f971398272ff0ef0e7f1be6abe` to this branch gives 73 commits ahead, 0 behind, and 16 changed files. Once exact-head CI has completed and its logs/artifacts have been inspected, retarget PR #510 to PR #509's branch to restore the compact stacked diff. Current branch head at this note: `a0498f51a0d185be6a9d4271e352b187712ecba9`.


## Exact-head verification update — 2026-11-27 10:12 UTC

Current PR #510 head: `a7116388d9c6ed592f4a1a94ea77436b16994737` on `feat/korean-extended-ipa-segment-ir-2026-11-27`. The preceding head `08feed20a54187ebc1c35f211801e9c7e5c85632` had one failing browser fixture: ASCII `?` was expected to be `unknown`, but punctuation is correctly tokenized as `boundary`. Replaced that fixture with `😀`; production code was not changed.

### Exact-head results

| Gate | Status | Evidence |
|---|---|---|
| Python tests, Python 3.11 / 3.12 / 3.13 | DONE_VERIFIED | Tests workflow `45979820107`, all three matrix jobs successful |
| Python regression and data integrity | DONE_VERIFIED | Verify workflow `45979820187`, Python job successful |
| JavaScript suite | DONE_VERIFIED | Tests workflow web job: 1,497 passed, 0 failed |
| Browser G2P suite | DONE_VERIFIED | Browser G2P workflow `45979819931`: 1,497 passed, 0 failed |
| Browser regression and production build | DONE_VERIFIED | Verify workflow `45979820187`: 1,497 passed, 0 failed; Vite build completed |
| Python/browser phonemic parity over 11,172 modern Hangul syllables | DONE_VERIFIED | Node test #135 passed; exporter and browser adapter matched every item |
| Segment IR fixtures, provenance, offsets and layer integration | DONE_VERIFIED | Node tests #150–158 passed, including the corrected unknown-codepoint fixture |
| Clean wheel install | DONE_VERIFIED | Tests workflow wheel-install job successful |
| Teacher corpus split audit | DONE_VERIFIED | Tests workflow and dedicated audit successful |
| Browser visual review | DONE_VERIFIED | Desktop/tablet/mobile editorial review successful |
| Morphology adapter smoke (Kiwi and MeCab-Ko) | DONE_VERIFIED | All real-engine and native strict/soft jobs successful |
| Rule-license consensus, external UGTPHON comparison, corpus artifacts and test-register extraction | DONE_VERIFIED | Runs `45979819855`, `45979819908`, `45979820161`, `45979819995`, `45979820101` successful |
| Multi-engine IPA benchmark | PARTIAL | Current-head run `45979819893` pending behind earlier run `45973857624`; do not infer a current-head benchmark result |
| CharsiuG2P and ByT5 inference | DEFERRED / SKIPPED | Optional jobs skipped by workflow policy; not a pass |
| Independent narrow/broad phonetic adjudication and rights-cleared audio review | BLOCKED | Requires qualified independent reviewers and approved audio/data rights |
| Human keyboard/screen-reader/zoom acceptance | TODO | Automated viewport review is not a substitute for human accessibility acceptance |
| Extended IPA → Ukrainian adapter | DEFERRED | Outside this implementation increment; existing fail-closed adapter preserved |

### Diagnostic findings (not normative accuracy)

- Previous pinned diagnostic on superseded code head `08feed20`: native engine scored 2,702/2,703 UGTPHON occurrences, exact match 52.7387%, CER 9.0130%; g2pk scored 2,703, exact match 53.0892%, CER 9.2328%. On paired cases, g2pk exact-match delta was +0.3701 percentage points but CER worsened by 0.2207 percentage points. This is a trade-off, not a winner or a release accuracy claim.
- Morphology-consensus diagnostic on the same superseded head: exact-match remained 52.7192%; CER worsened from 9.0130% to 9.0303%. It did not demonstrate a gain.
- UGTPHON normalization diagnostic: 2,627 paired tokens; exact match 51.2752% vs raw baseline 51.0468%, CER 9.8637% vs 9.9689%; 15 tokens rescued, 0 lost. Small diagnostic improvement only.
- Python g2pk differential warning: 18/20 surface forms equal. Two JS-port mismatches remain: `넓죽하다` (raw JS `널쭈카다` vs Python/practical adapter `넙쭈카다`) and `읽고` (raw JS `익꼬` vs Python/practical adapter `일꼬`). IPA gold is not independently adjudicated; track these as a separate browser-port discrepancy, not as evidence of IPA accuracy.
- The full adversarial NIKL passage audit still reports 13 morphology-sensitive unresolved forms. Strict whole-text rendering remains fail-closed; do not fill these gaps with guessed outputs.

### Next actions

1. Let the current-head multi-engine benchmark finish and inspect its artifacts, especially the paired standard-vs-Extended IPA report.
2. Update the task ledger again with exact benchmark outcome and any genuine failure.
3. Once all exact-head evidence is inspected, retarget PR #510 from `main` to PR #509's branch to restore the intended stack. Do not merge or release.
4. Keep scientific adjudication, audio rights, and human accessibility as explicit external blockers.


## UGTPHON paired comparison update — 2026-11-27 10:16 UTC

The exact-branch external UGTPHON comparison job `45980290133` completed successfully. It compares the deterministic browser Kozak-Kim engine with the untouched vendored g2pK JavaScript port on 2,702 paired Hangul tokens (275 rows; 264 sentence/utterance clusters; 2,000 cluster-bootstrap resamples).

- Kozak-Kim: 1,436 exact matches; exact-match rate 53.1458%; CER 8.0222%.
- g2pK: 1,444 exact matches; exact-match rate 53.4419%; CER 8.2125%.
- Paired exact-match delta (Kozak-Kim minus g2pK): −0.2961 percentage points; 95% cluster-bootstrap CI [−1.1473, +0.2369] pp, which crosses zero.
- Paired CER delta (Kozak-Kim minus g2pK): −0.1904 percentage points; 95% cluster-bootstrap CI [−0.3320, −0.0430] pp, favoring Kozak-Kim on this metric.
- 2,487/2,702 surfaces were identical; 215 differed. Both paths had zero engine errors.

Interpretation: exact-match rate slightly favors g2pK but the confidence interval includes no difference; CER favors Kozak-Kim on this particular test split. This is a diagnostic comparison against UGTPHON's references, not independent phonetic adjudication, not a Ukrainian target benchmark, and not proof of universal superiority. Do not collapse the two metrics into a single winner.

The paired native-engine/g2pK job `45980290331` also passed. It reports native exact-match 52.7387%, CER 9.0130%; g2pK exact-match 53.0892%, CER 9.2328%; paired exact delta +0.3701 pp for g2pK and CER delta +0.2207 pp against g2pK. This is a different native-vs-vendored comparison from the browser Kozak-Kim comparison above; keep the two protocols separate.

Current-head full multi-engine benchmark `45980290275` remains pending behind an earlier long-running benchmark `45973857624`. The current-head benchmark has not produced the paired standard-versus-Extended IPA report yet. The Charsiu inference queue remains skipped by workflow policy.


## Task-ledger reconciliation after exact code CI — 2026-11-27 10:18 UTC

Current PR #510 head is `61b8161fc5535eeab5d0bdd282be2e752e946874`. The implementation code and test fixture were verified on `a7116388d9c6ed592f4a1a94ea77436b16994737`; subsequent commits changed only the three status/handoff documents and PR metadata.

The previous PARTIAL labels for the technical segment-IR acceptance gates are superseded by this reconciliation:

| Work item | Reconciled status | Evidence |
|---|---|---|
| Python Unicode-aware segment parser and validator | DONE_VERIFIED | Python 3.11/3.12/3.13 test jobs passed; Verify Python regression/data-integrity passed |
| Browser JavaScript segment parser and validator | DONE_VERIFIED | Node 1,497/1,497 passed; Browser G2P 1,497/1,497 passed |
| Phonemic/broad/narrow segment arrays, spans, provenance, boundaries and unknown retention | DONE_VERIFIED | Node tests #150–158 and Python segment-IR tests passed |
| Schema v1.2 and runtime contract checks | DONE_VERIFIED | Python regression/data-integrity, browser regression and schema tests passed |
| Exhaustive 11,172-Hangul Python/browser phonemic parity | DONE_VERIFIED | Node test #135 passed; zero mismatches |
| Clean wheel install and production build | DONE_VERIFIED | wheel-install job and Vite production build successful |
| Current multi-engine benchmark and paired standard-vs-Extended IPA comparison | PARTIAL | Latest benchmark workflows pending/queued behind an older long-running job; no uplift claim |
| Independent broad/narrow phonetic validation | BLOCKED | No independent layer-aligned Korean phonetic gold/adjudication |
| Rights-cleared acoustic review | BLOCKED | No approved audio/data rights path |
| Human accessibility acceptance | TODO | Automated viewport checks passed; keyboard/screen-reader/zoom review remains |
| IPA-to-Ukrainian adapter changes | DEFERRED | Out of scope; current fail-closed adapter unchanged |

Core implementation acceptance is therefore technically verified, but the overall Extended IPA research workstream is not release-ready. The benchmark comparison is still pending, and linguistic/audio/accessibility evidence remains open. Do not infer accuracy improvement from parser coverage or cross-runtime parity.


## Paired Extended IPA artifact inspection and liquid-rule correction — 2026-11-27

Artifact `standard-vs-extended-ipa-ab-45973857624` (artifact 15188603961; code head `08feed20`) was downloaded and inspected directly. It is a pre-correction browser-engine diagnostic, and its dataset metadata explicitly says the references are not independently adjudicated for phonemic/narrow IPA.

- UGTPHON: standard/broad 52.7387% exact, CER 9.0130%; narrow 55.8845% exact, CER 7.2217%; phonemic 20.2073% exact, CER 23.4737%.
- SIGMORPHON: standard/broad 35.8717% exact, CER 14.5598%; narrow 39.6794% exact, CER 12.6912%; phonemic 12.9259% exact, CER 26.6742%.
- Standard IPA and Extended broad were identical by contract for all 2,703 UGTPHON and 999 SIGMORPHON occurrences. No broad-layer uplift exists.
- Narrow is a different layer, so its higher cross-layer string agreement is not a narrow-IPA accuracy result. The corpora do not provide independently adjudicated narrow-IPA gold.

The artifact exposed a concentrated error: [ɭ] occurred in 489 UGTPHON and 152 SIGMORPHON narrow predictions; it co-occurred with 284/288 UGTPHON exact-match losses and all 67 SIGMORPHON exact-match losses. Crosby & Dalola (2021), a 12-speaker Standard Korean study (CC BY 4.0; DOI 10.3765/plsa.v6i1.5002), found 99.3% intervocalic taps [ɾ] and associated retroflex lateral realizations primarily with pre-pausal and preconsonantal contexts. The old text-only onset rule was therefore overgeneralized and misattributed to Lee (1993).

**Correction committed in this increment:** narrow profile v7 removes automatic [ɭ] from intervocalic and front-vowel onset ㄹ; [ɾ] is retained in those contexts. The parser still represents [ɭ]. Normative ㄹ-coda + ㄹ-onset assimilation is preserved and now cites the NIKL standard rule separately. Source/evidence registries and narrow-profile version IDs are updated. Re-run the A/B benchmark on the corrected code before interpreting narrow metrics.

The artifact's narrow/phonemic figures are retained only as historical pre-correction cross-layer diagnostics. They are not current-head metrics and do not establish accuracy. The exact-head multi-engine workflow remains the next executable benchmark gate; independent layer-matched phonetic gold and audio review remain blocked by missing adjudication/rights.


## Evidence reconciliation — Korean liquid [ɾ] / [ɭ] — 2026-11-27

A primary-source recheck corrects the previous note that Lee (1993) did not support intervocalic [ɭ]. Lee (1993, p.31; DOI 10.1017/S0025100300004758) explicitly describes Seoul /l/ as [ɭ] intervocalically and before /i,j/. Crosby & Dalola (2021; DOI 10.3765/plsa.v6i1.5002), in a 12-speaker Standard Korean sample, found 422/425 intervocalic liquids were taps (99.3%) and retroflex laterals were strongly associated with pre-pausal and preconsonantal contexts. These are conflicting source descriptions, not grounds for a universal rule.

Narrow profile v7 now keeps [ɾ] as the primary intervocalic onset ㄹ result and exposes [ɭ] only as a separate unselected narrow-layer variant, with both citations and evidence status conflicting-source-descriptions-variant-only. The segment parser continues to recognize [ɭ]. The variant is not selected for a speaker without speaker/dialect/prosodic/audio context and is not passed to Ukrainian adaptation.

The pre-correction A/B artifact measured [ɭ] as primary; its [ɭ]-associated losses motivated this correction but its narrow metrics are not v7 metrics. A fresh v7 benchmark is required. Do not report the historical narrow score as a current uplift.


## Multi-engine benchmark results inspected — 2026-11-27

The prior multi-engine run 45973857624 completed successfully and its aggregate artifact 15190546061 was downloaded and inspected. It ran 1,000-item samples per track (eligible counts vary after exclusions). The broad engine code is unchanged by narrow-profile v7, so these are historical broad-profile diagnostics, not v7 narrow results.

Raw strict IPA comparison (exact match / CER):
- UGTPHON, 2,702 scored: ClippyFirst 52.7387% / 9.0130%; g2pk 53.0892% / 9.2328%; g2p-ko 52.4602% / 9.3928%. Native CER is lower than g2pk, while exact match is 0.35 pp lower; cluster-bootstrap intervals overlap.
- SIGMORPHON, 998 scored: ClippyFirst 35.9719% / 14.5347%; g2pk 35.3353% / 14.8222%; g2p-ko 35.6356% / 14.6970%. Native is modestly ahead on both metrics; intervals overlap.
- IPA-Dict Korean, 996 scored: ClippyFirst 41.2651% / 9.9335%; g2pk 41.1000% / 10.0412%; g2p-ko 40.9409% / 10.0154%. Small differences; this source is Wiktionary-derived and not independent of SIGMORPHON lineage.
- Seoul Corpus phonemic gold: ClippyFirst 14.8033% / 39.8430%; g2pk 15.7000% / 39.5789%. This is an underlying phonemic reference, not broad surface gold, so do not use it as a direct surface-G2P ranking.
- K-SPAN modern: ClippyFirst 10.8652% / 27.7790%; g2pk 10.9000% / 27.7325%. K-SPAN conservative: ClippyFirst 7.5529% / 27.4537%; g2pk 7.5000% / 27.4913%. These are effectively tied and the K-SPAN mapping carries a substantial independent-key/WorldBet integrity warning.

A lossy broad-candidate sensitivity normalization yields higher agreement (ClippyFirst vs g2pk: UGTPHON 86.23% vs 85.72%, SIGMORPHON 69.84% vs 68.67%, IPA-Dict 86.14% vs 85.70%). It collapses or removes meaningful contrasts (including [ɭ]→[l], [ɲ]→[n], h-like allophones, separators, selected diacritics and stress). These are sensitivity scores, not the engine's actual output or evidence of narrow accuracy.

Browser strict/soft policy: strict mode has 100% UGTPHON coverage, 99.9% SIGMORPHON, 99.4% K-SPAN modern, 99.3% K-SPAN conservative, and 99.6% IPA-Dict; it has zero engine errors and no heuristic or typed-fallback tokens. Soft mode raises conditional exact match on UGTPHON to 56.19% but drops coverage to 82.8%, reducing coverage-adjusted exact match to 46.54% (below strict 52.72%). Soft also lowers coverage-adjusted exact match on SIGMORPHON, K-SPAN and IPA-Dict. Super-soft coverage is only 0.3–2.0%, with negligible coverage-adjusted scores. Strict remains the preferred deterministic default; soft is not a net gain when abstentions are counted.

Data/evaluation caveats: UGTPHON is user-generated/noisy; SIGMORPHON and IPA-Dict conventions are not identical; IPA-Dict shares Wiktionary lineage; Seoul Corpus labels are phonemic; K-SPAN key-vs-WorldBet integrity reports 22,843 mismatches across 41,174 matched rows, chiefly systematic vowel-symbol differences, and its source WorldBet fields are used without overriding them from the key. No result measures Ukrainian adaptation quality.

The current v7 benchmark run 45983709835 is in progress. Its paired standard-vs-Extended IPA artifact is still required to evaluate the corrected primary [ɾ] plus optional [ɭ] variant. Do not carry forward the pre-correction v6 narrow metrics as v7 evidence.


### Feature-level comparison from the pre-correction A/B artifact

On the same reference split, the narrow layer's exact-match gains were concentrated in aspirated /s/ [sʰ] (243 UGTPHON and 67 SIGMORPHON gains), palatalized [ɕ] (82 and 14), palatal nasal [ɲ] (44 and 13), and [ç] (28 and 0). Examples include 가슴 (broad ka.sɯm → narrow ka.sʰɯm against gold ka̠sʰɯm), 그냥 (kɯ.njaŋ → kɯ.ɲjaŋ against kɯɲja̠ŋ), and 고시엔 (ko.si.en → ko.ɕʰi.en against ko̞ɕʰie̞n). These are useful signs that the allophonic rules can move outputs toward the corpus conventions, but they remain corpus-string diagnostics, not independently adjudicated narrow-IPA accuracy.

The dominant losses were not spread evenly across the profile: [ɭ] co-occurred with 284/288 UGTPHON and 67/67 SIGMORPHON exact losses, and with 382/388 and 116/117 distance-worsening cases. Example: 다리 had gold ta̠ɾi, standard ta.ɾi, but pre-correction narrow ta.ɭi. This motivated v7's [ɾ] primary + optional [ɭ] variant policy. The hypothesis is that v7 preserves the aspiration/palatalization gains while avoiding the overgeneralized [ɭ] losses; only the new v7 A/B artifact can confirm or reject that hypothesis.


## Standard vs Extended IPA paired benchmark — artifact inspection, 2026-11-27

Inspected the uploaded `standard-vs-extended-ipa-ab` artifact (workflow run `45973857624`, artifact `15188603961`; benchmark script `scripts/benchmark_extended_ipa_ab.mjs`; engine `Kozak Kim deterministic browser engine`; strict morphology). The benchmark uses the same source rows, token order, eligibility and gold strings for standard and Extended IPA passes. Reference layers are explicitly `reference-layer-not-independently-adjudicated-here`.

| Dataset | Layer | Exact match | CER | Coverage |
|---|---|---:|---:|---:|
| UGTPHON (2,703 occurrences; 2,702 scored) | Standard strict broad | 52.7387% | 9.0130% | 99.963% |
| UGTPHON | Extended broad | 52.7387% | 9.0130% | 99.963% |
| UGTPHON | Extended phonemic | 20.2073% | 23.4737% | 99.963% |
| UGTPHON | Extended narrow | 55.8845% | 7.2217% | 99.963% |
| SIGMORPHON (999 occurrences; 998 scored) | Standard strict broad | 35.8717% | 14.5598% | 99.900% |
| SIGMORPHON | Extended broad | 35.8717% | 14.5598% | 99.900% |
| SIGMORPHON | Extended phonemic | 12.9259% | 26.6742% | 99.900% |
| SIGMORPHON | Extended narrow | 39.6794% | 12.6912% | 99.900% |

### Interpretation and limits

- Standard broad and Extended broad are identical by contract: zero prediction differences and zero status differences on all 2,703 UGTPHON and 999 SIGMORPHON occurrences. This is expected because Extended broad wraps the existing strict broad output; the segment IR is a structured representation boundary, not a new G2P predictor. There is no measured broad accuracy uplift.
- Extended narrow has numerically higher exact match and lower CER against these stored references (+3.1458 pp exact / -1.7913 pp CER on UGTPHON; +3.8077 pp / -1.8686 pp on SIGMORPHON). However, neither corpus reference layer was independently adjudicated as narrow IPA in this benchmark. The report explicitly says narrow scores are cross-layer string agreement only, not narrow-IPA accuracy. Do not present these deltas as verified phonetic improvement.
- Extended phonemic scores poorly against these same broad/mixed references (UGTPHON 20.2073% exact, 23.4737% CER; SIGMORPHON 12.9259%, 26.6742%). The report says this comparison is meaningful only if the gold is phonemic and uses compatible inventory/segmentation. It is not a fair phonemic accuracy score.
- No benchmark here measures Ukrainian target transcription accuracy, rule accuracy, or the quality of an IPA-to-Ukrainian adapter.
- Therefore: technical Extended IPA IR is implemented and verified; standard-vs-Extended broad prediction accuracy is unchanged; narrow accuracy remains unproven pending layer-aligned independent gold.

The separate multi-engine artifact from the same run is aggregate-only and is not an A/B of Extended IPA. Its strict native results are UGTPHON 52.7387% exact / 9.0130% CER (2,702 scored of 2,703), SIGMORPHON 35.9719% / 14.5347% (998/999), and Seoul phoneme-tier 14.8033% / 39.8430% (966/1,000). The separate paired UGTPHON engine comparison reports native 52.7387% / 9.0130% vs g2pk 53.0892% / 9.2328% on 2,702 paired occurrences; g2pk gains +0.3701 pp exact but worsens CER by +0.2207 pp. These are diagnostic comparisons across engines, not Extended-IPA gains or adjudicated gold accuracy.

The A/B artifact was produced on implementation commit `08feed20a54187ebc1c35f211801e9c7e5c85632`; the subsequent `a7116388` change only corrected a test fixture (no production parser/IPA output change), and documentation-only commits followed. The current-head benchmark workflow was cancelled before producing its own artifact; this prior artifact remains the inspected diagnostic evidence, not an exact-current-head rerun.


## Extended Narrow coverage continuation — 2026-11-27 — profile v9

**Branch:** `feat/korean-narrow-phonetics-coverage-2026-11-27` (stacked on PR #510). **Base:** PR #510 head `e5d70f373c3603a9c573080eee0df7e19199f067`. **Scope:** research-grounded Narrow allophony; Standard/Broad and Ukrainian adaptation remain unchanged.

### Literature-to-runtime coverage map

| Phenomenon | Existing implementation | Narrow status / boundary |
|---|---|---|
| Three-way lenis/aspirated/fortis stop contrast | Underlying inventory and broad IPA; broad inter-sonorant voicing | No invented VOT/F0/voice-quality diacritics. 2020/2026 studies show prosodic-position, focus, age and vowel-conditioned cue reweighting; acoustic values require audio. |
| Lenis /s/ and sibilant coarticulation | Narrow [sʰ], restricted [ɕʰ] before ㅣ/ㅖ/ㅑ | Partial, context-scoped; no blanket palatalization of all /j/ vowels or fortis /s͈/. |
| Nasal palatalization | [ɲ] before selected /j/-initial nuclei | Research-only generalization; /i/ excluded; primary-source review still required. |
| /h/ allophony | [ç] before selected high-front/glide nuclei, [x] before ㅜ, [ɸ] in same-word intervocalic position | Source-scoped descriptions; post-sonorant weakening/deletion remains unresolved, not forced to [ɦ]. |
| Lenis stop voicing | Broad [b d ɡ dʑ] in the supported inter-sonorant contexts | Already represented; further phonetic gradience is not inferred without measurements. |
| Liquid tap/lateral and assimilation | [ɾ] singleton onset; [l] coda/geminate; normative ㄹ+ㄹ assimilation | Intervocalic [ɾ] remains primary; conflicting onset [ɭ] is unselected. |
| Coda lateral retroflexion | **New v8:** optional [ɭ] variants for word-final coda ㄹ and coda ㄹ before same-word ㅎ | Unselected sociophonetic alternatives based on Crosby (2024), with dialect/gender/age/style caveats; canonical [l] is unchanged. |
| Geminate liquid before high-front vocoids | **New v10:** optional unselected [lʲ] candidate, primary [l] unchanged; Crosby & Dalola (2021) measured F2 elevation (~254.49 Hz) | Gradient coarticulation only; categorical [ʎ] is not inferred. Nasalized/intermediate laterals and speaker-conditioned tap/lateral probabilities remain TODO. |
| Coda neutralization/release, nasalization, palatalization, aspiration, fortition, n-insertion, liaison, morphology and boundary interactions | Existing Standard/NIKL rule engine and adversarial cases | Broad phonological rules remain separate from Narrow phonetic detail; gradient rates are not collapsed into categorical outputs. |
| Vowel quality, ㅢ, diphthongs/glides and hiatus | Existing broad realizations and optional ㅢ/ㅚ/ㅟ/ㅖ/ㅐ variants | Narrow formant/coarticulation/reduction is incomplete; no speaker-specific vowel quality inferred from text. |
| Prosody, focus, phrase boundaries, speech rate | Nullable context fields and separate acoustic annotation contract | Text-only context stays null. F0, VOT, closure voicing, H1*-H2*, H1*-A1*, CPP and formants require measured audio and method provenance. |

### v8 implementation

- Added a source-backed, **unselected** coda [ɭ] variant when ㄹ is word-final or precedes same-word ㅎ. Evidence: Crosby (2024), 23 speakers across Central, Gyeongsangdo and Jeollado; word-final position OR 2.516 and pre-/h/ OR 3.056 versus geminate reference; substantial dialect/gender/age/style effects. The article only analyzes tokens classified as lateral, so it does not imply that every written coda ㄹ is realized as a lateral.
- Kept primary coda [l] and all Broad/Standard outputs unchanged. No speakerless probability or dialect guessing was added.
- Added source S038 to `data/korean/sources.csv` and `SRC-KOREAN-LIQUID-RETROFLEX-2024` to `research/SOURCE-REGISTER.csv`; no audio or corpus annotations were imported.
- Python and browser Extended IPA now use narrow profile v9; added tests for word-final and pre-/h/ candidates and a negative control for a non-triggering vowel-following context.

### Benchmark interpretation and open gates

- Historical paired A/B artifact run 45973857624: Standard Broad = Extended Broad by contract; Narrow cross-layer string agreement was 55.8845% exact / 7.2217% CER on UGTPHON and 39.6794% / 12.6912% on SIGMORPHON. These are **not narrow accuracy scores**: the stored references were not independently adjudicated as narrow IPA, and the artifact predates the v7 [ɾ]-primary correction and v8 coda variants.
- The 2024 coda [ɭ] variants do not alter primary IPA and are not expected to change Exact Match/CER. Their acceptance criterion is correct variant eligibility, provenance, and cross-runtime parity, not score uplift.
- TODO: exact-head CI and rerun paired v8 A/B; inspect per-feature additions/omissions and paired wins/losses. BLOCKED: independent layer-matched narrow IPA gold, rights-cleared audio, and qualified phonetic adjudication. A high score against Broad or mixed references cannot clear this gate.
- No F0/VOT/voice-quality realization, dialect choice, speaker choice, or phrase structure is guessed from text. No Ukrainian target adapter change.

**Readiness:** research prototype. Software verification is pending on this branch; no linguistic certification or narrow accuracy gain is claimed.


### Additional literature synthesis — 2026-11-27

The completed Undermind review returned 177 relevant papers (summary is abstract/metadata-level unless individually opened). Its central implementation recommendation is to separate normative categorical phonology from narrow phonetic realization and only emit narrow detail when supported by audio or a declared, validated speaker/prosody profile. Research workspace: [Korean phonetic phenomena review](https://app.undermind.ai/projects/de353992-202a-4b09-bf19-47932f80e426?path=%2Frepository-continuation%2FKorean%20phonetic%20phenomena%20implementation%20coverage%20and%20benchmark%20design%202026-11-27).

Newly registered sources:
- Schweizer, Ahn & Kwon (2026), DOI 10.1017/S002510032510087X: Seoul lenis/aspirated/fortis stop cues differ between IP-initial, AP-initial and word-medial positions. IP/AP-initial distinction uses burst duration and post-stop F0, with H1*-H2* also separating tense from non-tense; word-medial cues include closure duration and voicing during closure. This supports a prosody-aware acoustic annotation layer, not deterministic IPA changes from orthography.
- Jun (2021), DOI 10.5334/GJGL.1401: n-insertion is gradient, with morphology, etymology, component length, segmental environment and dialect interacting. Do not make a binary rule universal or select it from spelling alone.
- Lee (2023), DOI 10.17959/sppm.2023.29.2.193, and Chung (2022), DOI 10.18855/lisoko.2022.47.4.009: the /e–ɛ/ merger is age-, gender- and position-sensitive; phonemic identity and measured vowel target are not the same thing.
- Kang & Kong (2016), DOI 10.13064/KSSS.2016.8.4.039: /o/-raising and /u, ɨ/ fronting vary across speaker cohorts; do not substitute one assumed narrow vowel target for all Seoul speakers.

The review also flags: variable /h/-deletion with residual effects on the preceding sonorant; optional/gradient aspiration merger; lenition and inter-sonorant voicing; compound tensification; coronal place assimilation; liquid assimilation and non-categorical nasal–liquid outcomes; initial denasalization; vowel nasalization/coarticulation; /ɨi/ monophthongization and glide/hiatus behavior; reduction and speech-rate effects; focus and prosodic-boundary strengthening. These require separate rule/variant/acoustic evidence rather than a single global narrow transcription rule.

### Benchmark and corpus design corrections

- Seoul Corpus contains phrasal-word/utterance boundaries and phonemic labels; it is useful for prosody-aware segmentation and phonemic G2P checks, **not** a narrow-phone gold set. OpenSLR SLR113 declares CC BY-NC 2.0, but original upstream rights and derived-label redistribution still require review.
- KsponSpeech pronunciation transcripts are not equivalent to time-aligned narrow IPA. Do not relabel orthographic or pronunciation text as acoustic IPA gold.
- Separate four acceptance dimensions: (1) categorical standard-rule correctness on NIKL cases, (2) optional-variant coverage/provenance and abstention, (3) narrow acoustic accuracy on rights-cleared, independently annotated audio with inter-annotator agreement, and (4) runtime determinism/parity. Keep exact match, CER/PER, feature-weighted distance, coverage-adjusted score, and per-rule false-addition/omission counts separate.
- For stop contrast, evaluate IP/AP/word-medial separately and retain F0/VOT/closure/voice-quality measurements with Praat method, time window, source span and speaker metadata. For vowel and liquid allophones, stratify by dialect, age, gender, style, prosodic position and relevant preceding/following segments. A broad reference cannot certify a narrow output.


## Narrow profile v9 — preconsonantal liquid detail — 2026-11-27

- Expanded the v8 coda [ɭ] candidate eligibility to include same-word preconsonantal coda ㄹ, not only pre-/h/ and word-final contexts. Crosby & Dalola (2021) found retroflex laterals 3.204 times more likely preconsonantally and 6.972 times more likely before /h/ than in their word-initial reference; their 12-speaker sample also found 99.3% intervocalic taps. These are relative effects, not universal categorical rules.
- Python and browser profile identifiers are now `clippyfirst-korean-narrow-contextual-allophones-v9`. Primary IPA remains unchanged; [ɭ] is an unselected alternative with evidence and uncertainty attached.
- The same study found coarticulatory palatalization before high-front vocoids (mean F2 about 255 Hz higher), but this is a gradient acoustic effect; no categorical [ʎ] substitution is added without a more precise validated environment/profile. This remains an evidence-gated TODO.
- Explicit pre-pausal selection remains unimplemented in the Python text-only path because orthographic punctuation/word boundaries are not reliable measurements of actual pause or prosodic boundary. A future audio/prosody input may support it; text-only output must not assume it.
- Tests added for preconsonantal `물론` → primary `mul.lon` plus unselected `muɭ.lon`; browser/Python parity required. v9 remains research-only and not target-compatible.


## Narrow profile v10 — geminate liquid coarticulation — 2026-11-27

- Added an unselected [lʲ] candidate for a geminate ㄹㄹ lateral before high-front vocoids /i,j/ (e.g. the /ll/ sequence in `빨리`). Crosby & Dalola (2021) measured mean F2 approximately 254.49 Hz higher for laterals before high-front vocoids and interpret this as coarticulatory palatalization; they also cite Kang (2017) for a palatal-lateral description before /i,j/.
- The runtime does **not** replace the primary [l] and does not emit categorical [ʎ]. [lʲ] is a project-level candidate notation for gradient coarticulation, not a phone directly labeled in the study.
- Python/browser implementations and tests are aligned; Narrow profile id/version is now `clippyfirst-korean-narrow-contextual-allophones-v10` / 10.
- Remaining liquid TODOs: independent evidence for [ʎ] versus [lʲ] in specific lexical/morphological environments; nasalized/intermediate laterals; speaker-conditioned tap/lateral probability; actual pause/prosodic-boundary detection. The current text-only path must not infer these from spaces or spelling.


## Verification ledger — code head 3f903696e64ea3f07fc9cfc280a86be2aa035030 — 2026-11-27

| Task | Status | Evidence / acceptance boundary |
|---|---|---|
| Literature inventory and phenomenon coverage matrix | DONE_VERIFIED | Undermind review returned 177 relevant papers; primary source records and DOI evidence added/linked; scope and uncertainty are explicit. Review depth is mixed: several sources were inspected at article-text level, the broad inventory includes abstract/metadata synthesis. |
| Narrow v10 deterministic variant layer | DONE_VERIFIED | Python and browser code aligned; coda [ɭ] variants and geminate [lʲ] candidate are optional/unselected; primary Broad/Narrow IPA strings unchanged by candidate generation. |
| Python regression/data integrity | DONE_VERIFIED | Verify run 45993974610: Python regression and data integrity job success. |
| Browser regression and production build | DONE_VERIFIED | Verify run 45993974610: 1,501 tests passed, 0 failed; Vite production build succeeded. |
| Source register and test-case register extraction | DONE_VERIFIED | Exhaustive test-case register extraction run 45993974642 succeeded; source-register count/rights audit is covered by Python/JS regression job. |
| Broad native-vs-g2pk diagnostic | DONE_VERIFIED (diagnostic only) | Run 45993974826, UGTPHON test split: 275 sentences / 2,702 paired tokens; native exact 52.7387%, CER 9.0130%; g2pk exact 53.0892%, CER 9.2328%. g2pk gains 0.3701 pp exact but CER worsens 0.2207 pp. This is broad/native-vs-g2pk, not Standard-vs-Narrow. |
| External UGTPHON normalization diagnostic | DONE_VERIFIED (diagnostic only) | Run 45993974603: 2,627 paired tokens; exact 51.0468% → 51.2752%, CER 9.9689% → 9.8637%; 15 rescued, 0 lost. This is normalization retrieval, not Narrow IPA accuracy. |
| Exact-head Standard vs Extended IPA A/B report | TODO / RUN_PENDING | Multi-engine workflow run 45995864350 is pending in GitHub Actions queue. No v10 A/B scores claimed yet. When available, interpret narrow exact/CER only as cross-layer agreement because the corpora are not narrow-IPA adjudicated. |
| Morphology-consensus diagnostic | TODO / RUN_PENDING | Run 45993974781 still in progress; no result claimed. |
| Independent narrow gold, rights-cleared audio, expert phonetic adjudication | BLOCKED | User cannot provide audio/expert labels; no independently adjudicated layer-matched narrow IPA gold or rights-cleared aligned audio in the current project. Acceptance requires speaker/dialect metadata, inter-annotator agreement, and separate broad/narrow labels. |
| Prosody-conditioned F0/VOT/voice-quality and gradient vowel targets | BLOCKED / EVIDENCE_LIMITED | Text-only input cannot infer acoustic measurements or phrase boundaries. Keep these as audio/context-conditioned annotations; do not hallucinate deterministic IPA symbols. |
| Ukrainian adapter changes | DEFERRED | Explicitly outside this Narrow IPA task; no adapter behavior changed. |
| CharsiuG2P and NIKL metadata inventory optional jobs | DEFERRED / SKIPPED_BY_POLICY | Workflows skipped these jobs by policy; they were not passed. |

**Verification scope:** Python/browser jobs above validate code integrity and parity, not phonetic truth. The [ɭ]/[lʲ] candidates are research-only and unselected. Standard/Broad IPA and Ukrainian adaptation remain unchanged. PR #511 is draft and stacked on PR #510; neither is merged. **Readiness: research prototype, not release-ready and not independently phonetic-certified.**


## Benchmark variant-coverage instrumentation — 2026-11-27

- Updated `scripts/benchmark_extended_ipa_ab.mjs` to emit `narrow_variant_diagnostics` separately from the layer's exact-match/CER report: eligible tokens, tokens with candidates, candidate coverage, total and mean candidate count, selected-candidate count, primary-IPA-difference count, counts by environment/evidence status, and inspectable examples.
- This is explicitly **coverage/provenance telemetry, not an accuracy metric**. It prevents new unselected candidates [ɭ]/[lʲ] from being invisible to the benchmark while avoiding false claims that more variants mean more correct IPA.
- Added `tests/benchmark_extended_ipa_ab.test.mjs` for candidate coverage, environment counts and zero selected candidates.
- Current code verification: Python regression/data integrity passed; browser suite **1,501 passed / 0 failed**; Vite build passed. Verify run 45995863825 (and duplicate PR event run 45995851384) succeeded. Test-case register extraction 45995864170, external UGTPHON diagnostic 45995863818, paired native-vs-g2pk 45995864068, morphology-consensus 45995863822 and master artifacts 45995851438 succeeded.
- Exact-head Standard-vs-Extended A/B workflow run **45995864350** remains pending with no jobs assigned as of 2026-11-27 12:07 UTC. Earlier queued A/B runs were cancelled by newer PR revisions. No v10 A/B scores are claimed. The latest code head tested is `a352dc1c64b60e245de0efe9e5cf7e50cc1e20a0`; subsequent handoff-only edits do not alter runtime code.

## Narrow v11 — benchmark-driven /h/ correction — 2026-11-27

**Code head at implementation:** `65e29f65574f4d8aaf09f9e7998f7c46831047fb`. **Profile:** `clippyfirst-korean-narrow-contextual-allophones-v11`. **Scope:** Narrow only; Broad/Standard and Ukrainian target adaptation remain unchanged.

### Error analysis and correction

- Inspected the paired Standard/Extended IPA artifact from run `45996355780` rather than treating the overall score as an opaque number. On the prior v10 output, UGTPHON Narrow was 69.5781% exact / 5.0063% CER (2,702 scored of 2,703); SIGMORPHON was 48.6974% exact / 10.7349% CER (998/999). These are cross-layer agreement diagnostics, not adjudicated Narrow accuracy.
- Mismatch analysis exposed a high-impact systematic error: same-word intervocalic onset ㅎ was emitted as [ɸ] nearly regardless of the following vowel; medial ㅎ before /i,j/ was also left voiceless [ç]. The implementation conflated word-initial and word-medial allophones.
- Corrected both Python and browser implementations: after a same-word open syllable, medial /h/ now uses [ʝ] before /i,j/, [ɣ] before /ɯ/, [β] before /o,u/, and [ɦ] before other vowels, following the page-77 contextual description in Shin, Kiaer & Cha (2012). Word-initial [ç]/[x] remains a separate branch. Post-sonorant weakening/deletion remains variable and is not collapsed to a single selected phone.
- Added source-register row `SRC-SHIN-KIAER-CHA-2012`, Python and browser positive/negative tests, and bumped the Narrow profile to v11. Broad/Standard code paths are untouched.

### Counterfactual replay (not yet CI acceptance evidence)

Replayed the v11 contextual mapping against the saved v10 paired artifact, preserving all other predictions and corpus rows. This is a deterministic counterfactual over the existing report, not a fresh run and not independent gold adjudication:

| Dataset | v10 exact (coverage-adjusted) | Simulated v11 exact (coverage-adjusted) | v10 CER | Simulated v11 CER |
|---|---:|---:|---:|---:|
| UGTPHON | 69.5523% | 71.8831% | 5.0063% | 4.6471% |
| SIGMORPHON | 48.6486% | 50.2503% | 10.7349% | 10.2207% |

The replay changes 94 scored UGTPHON tokens and 50 scored SIGMORPHON tokens. The exact-head v11 benchmark must reproduce the direction and actual metrics before this uplift is accepted. Corpus IPA conventions differ, so the result remains cross-layer agreement rather than proof of narrow phonetic truth.

### Verification and blockers

- v11 multi-engine benchmark run `46002146555` is pending/queued; no v11 CI scores claimed yet.
- v11 verification run `46002146570` is queued; Python/browser tests and build remain pending.
- Prior open Korean benchmark matrix run `45996355780` failed only when downloading K-SPAN v2.1 from Dataverse: both versioned bundle and pinned file endpoints returned HTTP 403 after retries. Earlier UGTPHON and SIGMORPHON benchmark tracks completed successfully. This is an external data-host access blocker, not an engine test failure.
- Independent layer-matched Narrow IPA gold, rights-cleared audio and qualified speaker/dialect annotation remain BLOCKED. Do not tune on the held-out test references or claim linguistic certification.
- PR #511 remains draft/open/stacked; no merge or release.

**Next acceptance:** v11 Python/browser parity and regression pass; exact-head paired A/B artifact confirms actual scores; Broad unchanged; no regressions on existing negative controls. Then continue by ranking per-rule errors and validating candidate fixes on non-test/dev evidence before changing primary outputs.

## Benchmark diagnostics and CI trigger correction — 2026-11-27

- Added `summarizeNarrowErrorPatterns` to `scripts/benchmark_extended_ipa_ab.mjs`. The report now emits top normalized Unicode-codepoint substitutions, insertions and deletions, with token-level examples, separately from exact/CER and candidate-coverage summaries.
- This is intentionally codepoint Levenshtein attribution, **not** a phonological-feature classifier. Combining marks and source-specific IPA conventions can create multiple codepoint edits; use the output to locate hypotheses for review, not as linguistic adjudication.
- Added regression coverage for recurrent lateral [l]→[ɭ], medial [ɸ]→[ɦ], and length-mark insertion patterns.
- Corrected the multi-engine workflow path filters so PR changes to `src/app/extended_ipa.js`, `scripts/benchmark_extended_ipa_ab.mjs`, and their dedicated Narrow tests trigger the paired A/B benchmark. Previously these browser-only Narrow and report changes could be missed by the PR path filter.
- The first v11 run `46002146555` was cancelled before jobs were assigned; it is superseded by exact-head run `46002598778` (pending as of 2026-11-27 12:55 UTC). Verification run `46002598827` is queued. No v11 CI scores are claimed yet.
- Current PR head: `da56c8c928cdcd40f1cddd3cf3e0c5e7c2ba8132`.

## Current verification checkpoint — Narrow v11 — 2026-11-27

**Latest code head:** `a6e9f3a8feace70566688a08ab3f14ba26095b0d`. **PR:** [#511](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/511), draft/open, stacked on #510.

- Narrow profile v11 is implemented in both Python and browser runtime. The medial /h/ mapping derives the word-medial voiced counterparts in Shin, Kiaer & Cha (2012, Table 4.6, p.77) by pairing them with the word-initial vowel contexts in that table; this is an evidence-scoped deterministic mapping, not token-level acoustic measurement. Word-initial [ç]/[x] remains distinct; post-sonorant weakening remains unresolved.
- Benchmark runner now emits top codepoint-level Levenshtein substitutions/insertions/deletions with examples. These are symbol-confusion diagnostics, not phonological-feature judgments.
- Workflow path filters now include the browser Narrow runtime and paired Narrow A/B script/tests, so changes to those paths trigger the benchmark.
- **Exact-head verification run 46003794829: Python regression/data integrity PASS; browser regression 1,503 passed / 0 failed; Vite production build PASS.** The NIKL metadata-only job was skipped by policy, not passed.
- Exact-head v11 A/B run **46003794854** is still pending with no jobs assigned. Do not promote the counterfactual preview to a measured benchmark result.
- Counterfactual replay over the saved v10 paired artifact estimates UGTPHON coverage-adjusted exact 69.5523% → 71.8831%, CER 5.0063% → 4.6471%; SIGMORPHON coverage-adjusted exact 48.6486% → 50.2503%, CER 10.7349% → 10.2207%. This is a saved-artifact simulation, not a fresh A/B run.
- The open K-SPAN matrix remains BLOCKED: Dataverse v2.1 bundle and pinned file endpoints both returned HTTP 403 after retries. Other independent UGTPHON/SIGMORPHON diagnostics completed; no K-SPAN result is claimed.
- Independent layer-matched Narrow IPA gold, rights-cleared audio and expert speaker/dialect adjudication remain BLOCKED. **Readiness remains research prototype, not release-ready or phonetic-certified.**

## Current-head verification refresh — 2026-11-27 13:13 UTC

**Current head:** `c068aa338b24fe338f1f8c2ae34c1a849bfd7161`.

- Python regression/data-integrity job `140525476954`: **success**.
- Browser test/build job `140525477259`: **success**, 1,503 tests passed, 0 failed; Vite production build completed and generated `dist/index.html` and `dist/system.html`.
- UGTPHON pinned test split job `140525477215`: **success**, pinned 275-row test split and 1,976-row train split validated.
- Paired native-vs-g2pk job `140525476998`: **success**; UGTPHON test 2,702 paired tokens: native exact 52.7387%, CER 9.0130%; g2pk exact 53.0892%, CER 9.2328%. Diagnostic only, not Narrow score.
- Morphology-consensus job `140525476956`: **success**; strict exact 52.7387%, CER 9.0130%; consensus coverage 100%, exact 52.7192%, CER 9.0296%. One unique unresolved word resolved, three unique words changed; paired exact delta 0.0000, CER delta +0.000173 (worse). Keep consensus diagnostic-only; do not promote it into production.
- Test-case register extraction job `140525482452`: **success**.
- External UGTPHON Narrow A/B workflow `46004893594`: still pending with no job assigned as of 13:13 UTC. No v11 Narrow A/B result is available yet.
- K-SPAN v2.1 Dataverse 403 blocker and absence of layer-matched independently adjudicated Narrow IPA/audio gold remain unchanged.

The earlier verification attempt `46003159398` failed on stale test expectations and test-loader errors; the current-head verification supersedes it and is green. The source-register test now reflects 252 actual rows. Do not count the skipped official NIKL metadata inventory or Charsiu train-dev review as passes.

## Current benchmark/verification refresh — 2026-11-27 18:55 UTC

**Runtime + benchmark code head:** `9c03fd3b37834f5b347b4ff9f4ec4403548b32fd`. **Workflow path-filter follow-up:** `a5b0834ce709f9a8545c1bed9333dbea7387ca59`. PR #511 remains draft/open.

- Exact-head verification run `46052641603`: Python regression/data integrity **PASS**; browser **1,505 passed / 0 failed**; Vite production build **PASS**; generated `dist/index.html` and `dist/system.html` checked. Official NIKL metadata-only job skipped by policy.
- UGTPHON test split run `46052641446`: **PASS**, 275 test rows and 1,976 train rows validated.
- Native-vs-g2pk paired diagnostic `46052641464`: **PASS**, 2,702 paired tokens. Native exact 52.7387%, CER 9.0130%; g2pk exact 53.0892%, CER 9.2328%. Exact +0.3701 pp for g2pk, but CER worsens +0.2207 pp. This is broad/native diagnostic, not Narrow accuracy.
- Morphology-consensus diagnostic `46052641488`: **PASS**, strict and analyzer consensus coverage-adjusted exact both 52.7192%; strict CER 9.0130%, consensus CER 9.0303% on paired rows (delta +0.0173 pp, worse). One unresolved word resolved, three changed; zero exact wins, two higher-edit-distance outcomes. Keep diagnostic-only; do not promote.
- Test-case register extraction `46052641452`: **PASS**.
- The paired v11 Narrow A/B workflow `46052642003` was cancelled when a new branch revision arrived before jobs were assigned; it produced no score. The replacement exact-head run `46052932943` is pending, with no job assigned yet. No v11 score uplift is claimed.
- A/B workflow filter review found that Narrow runtime/report/test paths had been added to the push filter but were missing from the pull-request filter. Added them to the PR filter and deduplicated the push list. Latest workflow-only head is `a5b0834ce709f9a8545c1bed9333dbea7387ca59`; new verification run `46052926139` is in progress and replacement benchmark `46052932943` is pending.
- Prior head `fa43efed0fd7e822d2616fc3b5cd189f55fd3a28` failed verification due to an unmatched brace/syntax error in the browser Narrow /h/ branch and a brittle source-register row-count constant. The browser branch was rebuilt to match the Python context logic; the row-count test now derives the count from the canonical CSV rather than hard-coding it. Do not cite the failed run `46007932275` as an engine failure or successful verification.
- K-SPAN v2.1 Dataverse HTTP 403 and absence of independent layer-matched Narrow IPA gold/audio/expert speaker annotation remain BLOCKED. Research-prototype status unchanged.

## V10 artifact error review and candidate-oracle diagnostic — 2026-11-27 19:00 UTC

Inspected the saved v10 A/B JSON artifact `standard-vs-extended-ipa-ab-45996355780` directly (2,703 UGTPHON occurrences; 999 SIGMORPHON occurrences). A Unicode-codepoint Levenshtein replay over the scored records surfaced the following largest symbol mismatches:

- **UGTPHON:** `l → ɭ` 543 edits; `h → ɦ` 96; `ɸ → ɦ` 71; `s → ɕ` 62; then `l → ʎ` 33, `ʰ → x` 24, `ʰ → ç` 21, `ç → ʝ` 19.
- **SIGMORPHON:** `l → ɭ` 189; length-mark insertion `∅ → ː` 131; `l → ʎ` 53; `n → ɲ` 41; `h → ɦ` 33; `ʌ → ː` 39 and `∅ → ɘ` 39; `ɸ → ɦ` 31.

These are cross-layer string mismatches, **not** adjudicated phonetic errors. They show the biggest areas for investigation: coda lateral realization/IPA convention, word-medial /h/ voicing, vowel length/transcription conventions, and high-front lateral/nasal symbols. Do not select [ɭ], lengthen vowels, or alter /n,s/ based only on these held-out labels.

V10 candidate diagnostics already had unselected [ɭ]/[lʲ] candidates on 901/2,703 UGTPHON tokens (33.33%; 1,073 candidates) and 332/999 SIGMORPHON tokens (33.23%; 390 candidates); zero candidates were selected. The high `l → ɭ` counts therefore motivate measuring candidate coverage rather than automatically promoting a speaker-/dialect-conditioned variant.

Added `candidate_oracle_*` fields to the Narrow variant diagnostic. It counts how many scored tokens have an unselected candidate that exactly matches one corpus IPA variant, and reports the rescue count by environment. This is an **offline oracle upper bound only**, not accuracy or a runtime selection mechanism. A regression fixture verifies the oracle stays diagnostic-only. The current active multi-engine job predates this report extension; exact-head A/B run `46053424508` is queued to include it after the prior long benchmark finishes.

Also aligned word-initial ㅎ rounded-vowel mapping with Shin, Kiaer & Cha (2012), Table 4.6: [ɸʷ] before /o,u/ (e.g. 후, 호), [x] before /ɯ/, [ç] before /i,j/, and [h] elsewhere; word-medial voiced counterparts remain separately mapped. These initial/medial branches have positive and negative Python/browser regression tests.

## Candidate-oracle implementation verification and queued A/B correction — 2026-11-27 19:01 UTC

- The new candidate-oracle diagnostic and regression test are present on code head `4acbec41a527f119eff9c9d19bd851504b0f52a2`.
- Verification run `46053432498`: Python regression/data integrity **PASS**; browser **1,505 passed / 0 failed**; Vite production build **PASS**; `dist/index.html` and `dist/system.html` verified. NIKL metadata-only job skipped by policy.
- The earlier replacement benchmark `46053424508` was cancelled before job assignment as a newer revision arrived. The currently active long multi-engine comparison `46052610441` runs the v11 runtime but predates the candidate-oracle report extension. Exact-head benchmark `46053548883` is pending and will include the candidate-oracle report once the active run releases the workflow concurrency slot.
- Do not infer an A/B uplift from the v10 error replay or candidate-oracle metric. Wait for a completed paired v11 A/B artifact and inspect both datasets and per-symbol errors.

## Version label correction and measured Narrow v12 benchmark — 2026-11-27 19:05 UTC

Correction to earlier handoff/PR wording: the runtime code exercised by paired A/B run `46052610441` is **Narrow profile v12**, not v11. The Python registry and browser result both declare `clippyfirst-korean-narrow-contextual-allophones-v12`, `profile_version: 12`. Earlier messages called it v11 because the /h/ correction was first discussed under that working label; use the repository's actual v12 registry as canonical.

Measured v12 paired result (same frozen rows as v10):
- UGTPHON: 2,702 scored; Standard/Broad exact 52.7387%; Extended Narrow exact 72.2058%; Narrow CER 4.5519%. Relative to v10 Narrow exact 69.5781%: **+2.6277 pp**; CER 5.0063% → 4.5519% (**−0.4544 pp**).
- SIGMORPHON: 998 scored; Standard/Broad exact 35.8717%; Extended Narrow exact 51.3026%; Narrow CER 9.9824%. Relative to v10 Narrow exact 48.6974%: **+2.6052 pp**; CER 10.7349% → 9.9824% (**−0.7525 pp**).
- Paired exact outcomes: UGTPHON 71 improved / 0 regressed; SIGMORPHON 26 improved / 0 regressed. Per-token edit distance improved on 96 and 51 tokens respectively; no edit-distance regressions.
- Standard/Broad vs Extended/Broad had zero prediction/status differences by contract. These metrics remain cross-layer corpus agreement, not independently adjudicated narrow phonetic accuracy.

The paired A/B step and artifact upload succeeded in run `46052610441`; the overall long multi-engine workflow was still completing SIGMORPHON/open-matrix tracks at last check. Exact-head candidate-oracle A/B run `46053826131` is pending; it includes the new candidate-oracle diagnostic. Do not claim its output until it completes.

## Narrow v13 candidate expansion and current-head verification — 2026-11-27 19:22 UTC

**Current PR head:** `58fd71223ed311d50a49f7d18fd352c20339ca4c`. **Runtime profile:** `clippyfirst-korean-narrow-contextual-allophones-v13` in both Python and browser. PR #511 remains draft/open.

- v13 adds only **unselected** same-word coda ㄴ candidates [ɲ] and [nj] before ㅈ/ㅉ/ㅊ, grounded as a secondary-description hypothesis from Lee (1996) as summarized by Kim (2011, p.23). The primary IPA string is unchanged; no coda-nasal candidate is selected at runtime. This remains evidence-limited because the cited passage is secondary and does not directly measure the exact coda-before-affricate environment.
- The Python regression initially exposed a test typo: implementation and source describe [ɲ]/[nj], while one assertion attempted to retrieve [nʲ]. The test now checks the actually emitted [nj] candidate; runtime behavior was not weakened or changed.
- A CSV integrity check found an unquoted comma-separated clause in the UCL thesis source-register row (14 fields instead of 12). The row was re-quoted; Python's source-register integrity test now passes.
- Browser regression/build verification run `46055990603`: **1,506 passed, 0 failed**; Vite 8.3.1 production build **PASS**; generated `dist/index.html` and `dist/system.html` verified. Python regression/data-integrity job **PASS**. Official NIKL metadata-only job was skipped by policy, not passed.
- UGTPHON split validation run `46055990649`: **PASS** (275 test rows, 1,976 train rows). Test-case register extraction run `46055990698`: **PASS**.
- Native-vs-g2pk diagnostic run `46055990615`: 2,702 paired UGTPHON tokens; native exact 52.7387%, CER 9.0130%; g2pk exact 53.0892%, CER 9.2328%. This is the broad/native comparison, not a Narrow score.
- Morphology-consensus diagnostic run `46055990654`: coverage-adjusted exact unchanged at 52.7192%; CER worsened from 9.0130% to 9.0303%; one unique word resolved, three changed, zero exact wins and two higher-edit-distance outcomes. Keep analyzer consensus diagnostic-only.
- Exact v13 paired multi-engine/A-B workflow `46055641802` is active at the multi-engine comparison stage (UGTPHON/SIGMORPHON engine portfolio, then paired Standard-vs-Extended IPA, then open matrix and aggregate report). It runs Narrow v13 code at head `61bfaee9443b4639ceceb525354f1f8087ea50b8`; later commits up to `58fd712` changed only the CSV quoting and tests, not runtime or benchmark logic. **No v13 A/B scores are available yet.** Candidate-oracle metrics, when produced, are an offline upper bound against corpus labels, not accuracy and not a runtime selection mechanism.
- The earlier v12 paired result remains the latest measured primary Narrow result until v13 A/B completes: UGTPHON 72.2058% exact / 4.5519% CER (2,702 scored); SIGMORPHON 51.3026% exact / 9.9824% CER (998 scored). v13's candidate-only change should not alter those primary scores.
- K-SPAN v2.1 Dataverse 403 access blocker and lack of independent layer-matched Narrow IPA/audio gold and expert speaker/dialect adjudication remain BLOCKED. Status remains research prototype; not release-ready or phonetic-certified.

## v13 paired benchmark completed; v14 release-variation candidate — 2026-11-27

### v13 exact-head paired A/B evidence

Run `46055641802` completed the paired Standard-vs-Extended IPA report and uploaded artifact `standard-vs-extended-ipa-ab-46055641802` (artifact ID `15226349068`). The overall workflow concluded **failure** only at the later open Korean benchmark matrix (K-SPAN Dataverse HTTP 403); do not label the entire workflow successful.

| Dataset | Standard/Broad exact | Extended Narrow exact | Narrow CER | Coverage |
|---|---:|---:|---:|---:|
| UGTPHON | 52.7387% | 72.2058% | 4.5519% | 2,702 / 2,703 |
| SIGMORPHON | 35.8717% | 51.3026% | 9.9824% | 998 / 999 |

Extended Broad equals Standard by design and was asserted. Extended Narrow is still **cross-layer agreement**, not measured narrow-IPA accuracy: neither corpus supplies independent layer-matched narrow gold.

Unselected candidate diagnostics:
- UGTPHON: 996/2,703 tokens (36.85%) with candidates; 1,309 candidates; candidate-oracle exact 84.715% versus primary 72.2058%, 338 tokens rescued.
- SIGMORPHON: 362/999 (36.24%) with candidates; 476 candidates; candidate-oracle exact 63.0261% versus primary 51.3026%, 117 rescued.
- Zero candidates were selected. The oracle is only an offline upper bound against corpus IPA labels, not accuracy and not a runtime selection policy.
- UGTPHON oracle rescues were coda ㄹ before same-word consonants (130) and word-final coda ㄹ (208). SIGMORPHON rescues were coda ㄹ before consonants (45), word-final coda ㄹ (47), and coda ㄴ before alveopalatal affricates (25). The latter candidate had no UGTPHON oracle rescues, reinforcing corpus/convention dependence.
- Top normalized codepoint mismatches included `l → ɭ` (543 UGTPHON; 189 SIGMORPHON), `h → ɦ` (96; 33), `s → ɕ` (62; 12), and SIGMORPHON `n → ɲ` (41). These are edit diagnostics, not phonological-feature adjudications. The source-backed coda [ɭ] alternatives remain unselected because speaker/dialect/style are unknown.

### v13 workflow acceptance and blocker

- Multi-engine comparison, per-fragment mismatch ledger, Browser Kozak Kim UGTPHON, paired Standard-vs-Extended IPA report, mode availability, native/browser parity, SIGMORPHON engine portfolio, SIGMORPHON Browser three-mode benchmark and regression suite: **PASS**.
- Open matrix step `Run open Korean benchmark matrix (Seoul, K-SPAN, IPA-Dict)` failed before processing the matrix because Dataverse returned HTTP 403 for K-SPAN metadata after retries. Seoul/K-SPAN/IPA-Dict scores were therefore not produced; aggregate summary was skipped. Artifact upload of the already-completed A/B report succeeded.
- No external engine was promoted into runtime; comparisons remain diagnostics.

### Narrow v14 implementation — optional coda release alternatives

- v13 mismatch attribution showed recurring deletion of the unreleased diacritic `̚`, but inspected examples were mainly preconsonantal. We deliberately did **not** generalize release alternatives to those contexts.
- v14 adds optional, unselected released [p,t,k] alternatives only for word-final codas whose primary broad-derived output is [p̚,t̚,k̚]. This preserves the existing primary output and does not claim every token is released.
- Evidence: Lee (1993, p.31) illustrates unreleased coda stops; Kim & Jongman (1996) found a brief burst after 83% of word-final stops in a four-speaker sample; Cha (2026) reports task/place-dependent production traces but no burst frequency. Thus the candidate is deliberately limited and never selected from spelling alone.
- The source register now includes Kim & Jongman (1996) and Cha (2026), and tests cover ㄱ/ㄲ/ㅋ, ㄷ/ㅅ and ㅂ codas plus complex ㄺ/ㅄ codas, with a nonfinal negative control.
- Current runtime profile is `clippyfirst-korean-narrow-contextual-allophones-v14`. Current code head when this note was prepared: `53ae4a48a2893f944e320bb08a1d3e625cfb1ca6`. v14 verification run `46058419570` completed: Python regression/data integrity **PASS**, browser suite **1,507/1,507 PASS**, source redistribution-rights gate **PASS**, production build and generated-page verification **PASS**. Source register has 255 structurally valid rows. Exact v14 paired multi-engine/A-B run `46058419641` remains pending; no v14 score is claimed yet.


## Benchmark-led interaction correction — 2026-11-27

**Scope:** exact, evidence-backed Korean phonological interaction discovered in the v14 UGTPHON/SIGMORPHON mismatch review. This is a core surface-phonology correction; it does not select any speaker-conditioned Narrow variant.

- The paired mismatch ledger contains the token 물고기 with the current output lacking both the corpus-labelled coda-lateral detail and the fortis onset: the reference form includes [ɭ] and [k͈]. The codepoint edits are diagnostic, not a declaration that the corpus label is Narrow IPA gold.
- NIKL Online Q&A qna_seq=335858 (answer 2026-09-16) explicitly explains 물고기[물꼬기] as a §28 compound-fortition case. Added only the exact 물>고 license to Python R014 and browser NIKL_28_COMPOUND_FORTITION_FORMS; no productive ㄹ+ㄱ rule was added.
- Added cross-engine interaction regressions: §28 changes 물고기 to 물꼬기 / mul.k͈o.ɡi; the separate [ɭ] coda remains an unselected speaker-conditioned Narrow candidate (muɭ.k͈o.ɡi). The lookalike/verb-form control 물고 remains untensed.
- Registered the exact NIKL Q&A in data/korean/sources.csv and research/SOURCE-REGISTER.csv. It is citation-only; item-level KOGL marking is not verified and no source text/data was copied.
- **Verification status at commit creation:** tests and paired A/B are queued for exact-head GitHub Actions. No benchmark uplift is claimed until the same pinned UGTPHON/SIGMORPHON occurrences complete and the artifact is inspected. The independent Narrow-gold limitation remains unchanged.

**Acceptance:** Python/browser rule parity; positive and negative exact-form controls; Narrow candidate remains unselected; source-register integrity; full Python/browser/build checks; same-split paired A/B with per-occurrence changes and no regressions outside the licensed context.


## Narrow v15: position-conditioned ㅟ and /swi/ interaction — 2026-11-27

- The exact-head v14 mismatch ledger shows repeated `ㅟ` disagreements (`y` vs `ɥi`) across UGTPHON and SIGMORPHON, including 귀엽냐, 분위기, 뒤로, 취조, 위도, and 따위. The compound example 아쉽네유 also changes both the onset sibilant and the ㅟ nucleus: corpus label [ɕʰɥi] vs primary [sʰy]. These are diagnostic corpus labels, not adjudicated Narrow gold.
- Kim-Renaud (2022), *The Cambridge Handbook of Korean Linguistics*, chapter 2, describes position-conditioned [wi]/[ɥi] realizations for ㅟ and iterative palatalization in /swi/ before /i/. Added source S045 / SRC-KIM-RENAUD-2022-ROUNDED-GLIDE-INTERACTION as citation-only; no chapter text or data copied.
- Python and browser Narrow v15 now retain [y] as the primary output and expose only unselected variants: [wi] for word-initial onsetless ㅟ, [ɥi] for non-initial/postconsonantal ㅟ, and a combined [ɕʰɥi] candidate for onset ㅅ+ㅟ. The [ʰ] portion is inherited from the existing partial profile; the new source supports the palatalization/glide interaction, not aspiration.
- Browser variant replacement now supports multi-code-point edits, so the combined `sʰy` → `ɕʰɥi` candidate is represented as one inspectable interaction rather than two unrelated single-character edits. Python and browser regressions cover 위, 귀 and 쉽다.
- Narrow primary IPA is unchanged by these candidate-only additions. Therefore no primary Exact/CER uplift is claimed; the next pinned A/B artifact must report candidate diagnostics separately from selected-output accuracy.
- First exact-head verification surfaced two test-only defects: the browser negative control assumed an unsupported input would return `surfaceHangul`, and the Python source assertion was case-sensitive. The browser control now checks that 물고 remains untensed in IPA/trace; the source assertion normalizes case. Rerun is pending on the updated head.

**Acceptance:** profile v15 identity matches in Python/browser; identical primary Narrow strings; identical candidate IPA/evidence/source spans; all candidates remain unselected; positive/negative compound fortition interaction; source-register count and rights gate; full Python/browser/build checks; same-split benchmark with candidate-only diagnostics.


## Narrow v16: lateral interaction and exact Rule 26 licenses — 2026-11-27

- Benchmark occurrence review shows a recurring interaction in forms such as `올린`, `달린`, and `관리자`: the reference can encode coda retroflexion and a palatal lateral in the following geminate sequence. Existing independent candidates were not enough for the candidate oracle to represent the combined form.
- Narrow v16 retains the primary lateral output and adds an optional cited [ʎ] candidate for geminate /l/ before /i,j/, plus a combined `[ɭ.ʎ]` candidate when same-word coda ㄹ + onset ㄹ precedes /i,j/. The combined form is explicitly `source-scoped-interaction-hypothesis-only`: Crosby & Dalola (2021) and Crosby (2024) describe the component tendencies, but do not directly adjudicate this exact combined sequence. It is not selected.
- The source-backed Rule 26 exact-form map now includes `솔직 → 솔찍` (NIKL Q&A 327592, which infers the bare form from `솔직하다[솔찍하다]`) and `일제 → 일쩨` (NIKL Basic Dictionary entry ParaWordNo=72394). Both are exact lexical licenses only; no productive ㄹ+ㅈ generalization was introduced.
- Added source IDs S046/S047 and registry records SRC-NIKL-QNA-327592 / SRC-NIKL-KRDICT-72394. Rights remain citation-only; no source text or data copied and item-level KOGL markings remain unverified.
- Profile identity is now `clippyfirst-korean-narrow-contextual-allophones-v16` in Python and browser. Existing [y], [wi]/[ɥi], [ɕʰɥi], [lʲ], [ɭ], and [ʎ] alternatives remain unselected; no speaker/audio adjudication is implied.
- The exact A/B run for v15 is still queued behind the previous open-corpus matrix run. v16 system verification and A/B are pending; no v16 benchmark uplift is claimed.

**Acceptance:** Python/browser profile identity v16; parity for primary and candidate variants including combined source spans; exact R012 forms and negative control; 259-row source-register/rights gate; Python regression, browser regression, production build, generated pages; same-split A/B with candidate-oracle reported separately from selected-output accuracy.



## Cross-dataset and morphology findings — verified snapshot 2026-11-28

**Important version boundary:** the six-track multi-engine aggregate below was produced by run `46073769132` at code SHA `743b61243149b866359dd6598d4e347c3d03488c`, before Narrow v15/v16. It is an engine-family baseline, not a v16 benchmark.

| Dataset / reference layer | Native exact | g2pk exact | Native CER | g2pk CER |
|---|---:|---:|---:|---:|
| UGTPHON, noisy user-generated | 52.74% | 53.11% | 9.01% | 9.23% |
| SIGMORPHON 2021, lexical | 35.97% | 35.34% | 14.51% | 14.82% |
| Seoul Corpus, phonemic | 14.80% | 15.70% | 39.84% | 39.58% |
| K-SPAN Modern, surface phonetic | 10.87% | 10.90% | 27.78% | 27.73% |
| K-SPAN Conservative, surface phonetic | 7.55% | 7.50% | 27.45% | 27.49% |
| IPA-Dict residual lexical | 41.27% | 41.10% | 9.93% | 10.04% |

The native engine is close to g2pk on the two lexical/noisy tracks: on UGTPHON it has slightly lower CER but slightly lower exact match; on SIGMORPHON it is slightly ahead on both. These deltas are small and require paired confidence intervals before calling one engine superior. The low Seoul/K-SPAN exact scores are cross-layer comparisons, not evidence of poor Narrow IPA: Seoul is phonemic; K-SPAN is surface-phonetic and its annotation conventions differ substantially from the engine's broad output.

K-SPAN integrity audit: 22,843 rows differ between the independent key field and WorldBet field (Modern 13,078; Conservative 9,765). Scoring uses the source-designated ModernPhon/ConservativePhon WorldBet fields; key fields are retained only as a warning/cross-check and never override source labels. This integrity warning must accompany any use of K-SPAN scores.

### Morphology ablation (same UGTPHON occurrences)

Kiwi + MeCab-Ko consensus changed only 3 unique words among 1,907 and did not improve exact match; CER worsened by 0.000173 on the paired subset. Soft mode also yielded no exact uplift. Therefore analyzer consensus remains diagnostic-only. Do not enable analyzer-driven rules globally; a morphology adapter must require shared analyzer boundaries, formal POS evidence, exact licensed forms, and per-rule positive/negative tests. The tiny sample of changes is insufficient to support broad productive morphology claims.

### Narrow A/B baseline (same earlier code snapshot, no independent Narrow gold)

| Dataset | Standard / Extended Broad exact | Extended Narrow exact | Narrow CER | Candidate-oracle exact |
|---|---:|---:|---:|---:|
| UGTPHON (2,702 scored) | 52.74% | 72.21% | 4.55% | 84.72% |
| SIGMORPHON (998 scored) | 35.87% | 51.30% | 9.96% | 63.13% |

Standard and Extended Broad are identical by contract (zero paired prediction differences). The Narrow column is cross-layer agreement against corpus IPA labels, not validated Narrow accuracy. Candidate-oracle is an offline upper bound using unselected candidates and corpus labels that are not layer-matched Narrow gold; it is neither an engine prediction nor a target to optimize blindly. Selected optional variants remained zero. Earlier candidate coverage was 1,094/2,703 UGTPHON and 451/999 SIGMORPHON tokens.

### Error-pattern implications and priorities

- The earlier mismatch attribution repeatedly found `l→ɭ`, then `h→ɦ`, `s→ɕ`, `y→i`, `l→ʎ`; SIGMORPHON also showed many length/quality differences (`ʌ→ː`, `ø→e`, insertions of `ː` and `ɘ`). These are transcription-style/cross-layer signals as well as possible phonetic differences; they must not be blindly converted into deterministic rules.
- Geminate lateral interactions are now represented in v16 by optional [ʎ] and composed [ɭ.ʎ] candidates, but their exact-head A/B has not completed. No uplift is claimed.
- The next high-value work is an error ledger stratified by process and reference layer: (1) lexical Rule 26/28 and exact morphology; (2) ㅟ glide/sibilant interactions; (3) coda lateral and geminate-lateral interactions; (4) nasal palatalization before affricates; (5) /h/ allophony and labialization; (6) vowel quality/length. For each, report primary-output change, candidate-only oracle rescue, paired CER/exact deltas, confidence intervals, and negative controls separately.
- Do not optimize length, stress, [β]/[ɸ]/[ʝ], or other corpus-specific narrow symbols until an independent, layer-matched reference or acoustic/speaker metadata establishes their target scope. Keep source-backed alternatives unselected where speaker/dialect/style are unknown.

### Exact-head v16 verification status

- Head `371c6225d4b1ab71c4db5c42dc4ce0395bf61ef0`: Python regression/data integrity **PASS**; browser regression/build **PASS**; source-register/rights tests are included in Python PASS. NIKL metadata-only inventory **SKIPPED by policy**, not passed.
- The one initial Python failure was an assertion wording mismatch (test expected “unrelated homographs”; source record said “unrelated readings”); corrected in commit `371c6225d4b1ab71c4db5c42dc4ce0395bf61ef0`, then full Python/browser verification passed.
- Exact-head v16 A/B run `46076643385` is queued behind multi-engine run `46076417414`. The latter has completed external fetches and is currently at the multi-engine comparison step; no exact-head v16 Narrow uplift is available yet.
- CharsiuG2P and ByT5 inference were skipped by workflow conditions. No neural inference results exist and they must not be reported as passing.



## Narrow v17: liquid-assimilation × geminate-palatalization interaction — 2026-11-28

- The SIGMORPHON mismatch ledger contains `관리자` with reference `[kwa̠ʎʎid͡ʑa̠]` versus primary `kwal.li.dʑa`. This is not a single isolated /l/ allophone: NIKL R006 (§§19–20) first maps coda ㄴ + onset ㄹ to a geminate lateral; the second lateral then precedes high-front /i/.
- v16's geminate candidate logic was limited to an orthographic preceding coda ㄹ and did not explicitly model the interaction for an /n+l/ sequence after R006. v17 adds an optional `[ʎ.ʎ]` candidate for the resulting same-word geminate before /i,j/. It composes the normative R006 surface step with the source-described palatal-lateral tendency. No source directly establishes categorical [ʎʎ] for every geminate or speaker, so this is explicitly `source-scoped-geminate-palatalization-interaction-hypothesis-only`, never selected.
- The candidate preserves both syllables and their combined source span in the browser output. Python and browser tests assert primary output remains `kwal.li.dʑa`, candidate is `kwaʎ.ʎi.dʑa`, evidence provenance includes NIKL R006 and Crosby & Dalola (2021), and `selected=false`.
- Narrow profile identity is now `clippyfirst-korean-narrow-contextual-allophones-v17` in Python and browser. No Broad/Standard output or default Ukrainian target behavior changes.
- Exact-head verification run `46078277421` for head `1fb6aefd3d9e7af92c210ac027591aeee71405ce`: Python regression/data integrity **PASS**; browser regression **PASS**; source redistribution-rights gate **PASS**; production build **PASS**; generated-page verification **PASS**. Official NIKL metadata-only inventory **SKIPPED by policy** (not passed). The v17-specific positive interaction tests pass.
- Earlier intermediate v17 attempts caught and corrected two implementation/test defects before the passing head: the Python coda replacement initially overwrote the preceding syllable's onset+nucleus; the browser candidate initially used only the current syllable's source span. The final implementation preserves the preceding syllable's onset+nucleus and unions both syllable spans. A further test caught missing explicit NIKL URL provenance in the Python candidate; that reference is now attached.
- The earlier exact-head v17 multi-engine run was delayed behind older jobs; it was superseded by the completed final-head run 46081938091 on 9ea66677e1a70ddf87d7dbcc43a770e1e18d0622. See the 2026-11-28 final verification record below.

**Acceptance:** Python/browser profile identity v17; same primary Broad/Narrow strings as before; [ʎ.ʎ] candidate only for same-word R006 liquid-assimilated geminate before /i,j/; combined source span; NIKL and acoustic-literature provenance; no default selection; Python/browser/build/generated-page/rights gates; exact-head paired A/B and candidate-oracle separately reported.


## Narrow v17 exact-head benchmark result and supplemental CI blocker handling — 2026-11-28

### Paired A/B result (run 46078477552; artifact 15237510607; head eac0cca48dad06ee0971d6c7972c7be2670bb1fd)

| Dataset | Standard / Extended Broad exact | Extended Narrow exact | Narrow CER | Candidate-oracle exact | Candidate rescues |
|---|---:|---:|---:|---:|---:|
| UGTPHON (2,702 scored) | 52.7387% | 72.2058% | 4.5519% | 86.7135% | 392 |
| SIGMORPHON (998 scored) | 35.8717% | 51.3026% | 9.8821% | 66.3327% | 150 |

- Primary Narrow metrics are unchanged from v16: this v17 change adds only an unselected candidate for the R006 liquid-assimilation × geminate-palatalization interaction. No primary-score uplift is claimed.
- Compared with the v16 artifact (run 46076417414), v17 increases candidate count by 33 on UGTPHON (1,532→1,565) and 22 on SIGMORPHON (665→687). The candidate oracle is unchanged on UGTPHON (86.7135%, 392 rescues) and improves on SIGMORPHON from 64.3287% / 130 rescues to 66.3327% / 150 rescues (+20 corpus-label rescues). This is an offline candidate-coverage diagnostic, not accuracy and not a runtime selection rule.
- Standard and Extended Broad remain identical by contract. Candidate selection remains zero. These exact rates are corpus-label agreement only; neither corpus is independently adjudicated narrow-IPA gold.

### Why the v17 workflow showed failure, and correction

- Run 46078477552 completed all preceding steps successfully: engine comparison, mismatch ledger, Browser UGTPHON, paired Standard/Extended A/B, mode-availability checks, Native/Browser parity, SIGMORPHON engine portfolio, Browser three-mode suite (33/33 tests). The only failed step was the supplemental open Korean matrix, before corpus processing, because Dataverse returned HTTP 403 for its K-SPAN metadata landing page after three attempts. Consequently Seoul/K-SPAN/IPA-Dict scores were not produced; no result should be inferred for those tracks.
- The 403 is an external host-access restriction, not a code/test or IPA-engine failure. The previous script treated this optional supplemental matrix outage as fatal to the entire workflow despite the already-uploaded core A/B artifact.
- Follow-up commits b63967aec77d70a4efefcdd83b58b1fa50381334, b29d0269be58d4e18f223f1ebdf351fa31f93b29, c690b308830ab9ebb7957e02b0b565de2e8b7b8a, and 874f3353c944cc91197673a28113b0fde2066ceb classify public-source HTTP 403/429/5xx as ExternalSourceUnavailable, write an explicit open-korean-benchmark-status.json with BLOCKED_EXTERNAL_SOURCE, and allow the core workflow to complete without fabricating supplemental scores. The workflow prints and uploads the blocker status; it does not call the optional matrix passed.
- A focused regression test covers HTTP 403 classification and confirms no destination file is written. Exact-head CI for the final correction is pending; do not mark the correction DONE_VERIFIED until the new workflow run and Python test pass.

**Current classification:** v17 implementation and paired A/B evidence = DONE_VERIFIED for the candidate-only behavior; optional Seoul/K-SPAN/IPA-Dict matrix = BLOCKED_EXTERNAL_SOURCE (no scores); final blocker-handling patch = PARTIAL pending exact-head CI. Project remains a research prototype, not Narrow-IPA-certified or release-ready.



## Final-head verification after supplemental-source failure repair — 2026-11-28

**Final branch HEAD:** `9ea66677e1a70ddf87d7dbcc43a770e1e18d0622`  
**PR:** #511, still draft/open, stacked on #510. No merge or release performed.

### Exact-head CI: PASS

- [Multi-engine Korean IPA diagnostic](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46081938091): **SUCCESS**. Every step passed, including paired Standard/Extended A/B, Native/Browser parity, SIGMORPHON, Browser three-mode regression, the open Korean benchmark matrix (Seoul, K-SPAN, IPA-Dict), aggregate summary generation and artifact upload.
- [System verification](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46081938068): **SUCCESS**. Python regression/data integrity and Browser regression/build passed. Official NIKL metadata-only inventory was **SKIPPED by policy**, not passed.
- [Exhaustive test-case register extraction](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46081938034): **SUCCESS**.
- [Master table and research corpus artifacts](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46081930726): **SUCCESS**.
- Native-vs-g2pk diagnostic, morphology-consensus diagnostic, research morphology adapter smoke and external UGTPHON diagnostic: **SUCCESS**.
- Optional neural inference and Charsiu rule-review jobs: **SKIPPED** by workflow conditions; no neural results are claimed.

The earlier Dataverse HTTP 403 was transient/source-host access failure. The repaired workflow's final-head rerun subsequently fetched and validated the supplemental sources and completed all matrix and aggregate steps. Thus Seoul/K-SPAN/IPA-Dict are no longer blocked for this run. The fallback remains important: if a public host again returns HTTP 403/429/5xx, it is explicitly recorded as `BLOCKED_EXTERNAL_SOURCE` and must not be misreported as a successful score.

### Paired Standard / Extended IPA A/B (artifact 15238494535)

| Dataset | Standard / Extended Broad exact | Extended Narrow exact | Narrow CER | Candidate-oracle exact | Candidate rescues |
|---|---:|---:|---:|---:|---:|
| UGTPHON (2,702 scored) | 52.7387% | 72.2058% | 4.5519% | 86.7135% | 392 |
| SIGMORPHON (998 scored) | 35.8717% | 51.3026% | 9.8821% | 66.3327% | 150 |

- v17's primary Narrow values are unchanged from v16: the new [ʎ.ʎ] candidate is optional and unselected. No primary exact/CER uplift is claimed.
- Candidate count increases by 33 on UGTPHON (1,532→1,565) and 22 on SIGMORPHON (665→687). SIGMORPHON candidate-oracle rescues increase 130→150. This oracle is corpus-label candidate coverage only, not accuracy, a runtime prediction, or independent narrow-IPA gold.
- Standard and Extended Broad are identical by contract; zero optional candidates are selected at runtime.

### Supplemental multi-engine tracks (artifact 15240140302)

Ten pinned engines were compared on the supplemental samples. The table below reports ClippyFirst native strict output; corpus conventions and scopes differ, so these are not directly comparable as a single leaderboard.

| Track | Scored | Native exact | Native CER | Coverage |
|---|---:|---:|---:|---:|
| Seoul Corpus phonemic sample | 1,000 | 14.80% | 39.84% | 96.60% |
| K-SPAN Modern | 1,000 | 10.87% | 27.78% | 99.40% |
| K-SPAN Conservative | 1,000 | 7.55% | 27.45% | 99.30% |
| IPA-Dict Korean residual sample | 1,000 | 41.27% | 9.93% | 99.60% |

Interpretation limits:
- Seoul labels are phonemic and word-aligned, not narrow phonetic gold; its low exact score cannot be read as a narrow-acoustic accuracy result.
- K-SPAN Modern and Conservative are separate reference tracks from one lexical surface-phonetic database, not independent datasets. The source-field-to-IPA conversion is the scoring input. An independent key/WorldBet cross-check produced **WARN: 22,843 mismatches** (13,078 Modern; 9,765 Conservative), mainly symbol differences such as `e→E`, `we→wE`, and `y→wi`. This warning is preserved; key fields do not override the documented source reference fields. The mapping and mismatch list require further audit before treating K-SPAN as clean gold.
- IPA-Dict is Wiktionary-derived and not independent of SIGMORPHON; orthographic overlap was excluded. It is supplementary lexical evidence, not an independent holdout.
- None of these tracks measures Ukrainian target orthography or IPA-to-Ukrainian adapter consistency.

### Other diagnostic findings

- On UGTPHON, paired native-vs-g2pk comparison (2,702 shared occurrences): native 52.7387% exact / 9.0130% CER; g2pk 53.1088% / 9.2337%. g2pk has a +0.3701 percentage-point exact advantage but worse CER by 0.2207 points. Neither dominates both metrics.
- Kiwi + MeCab-Ko consensus changed only 3 of 1,907 unique words; exact rate did not improve and paired CER worsened by 0.000173. Morphology remains diagnostic-only and must not be used as a blanket IPA override.
- Kiwi/MeCab-Ko exact boundary-set agreement is 80.65%; native soft-rule boundary agreement is 94.01% on 217 shared rule events. These are analyzer-agreement diagnostics, not segmentation gold or proof of phonological rule licensing.

### Final classification

- v17 candidate-only implementation and Python/browser parity: **DONE_VERIFIED**.
- Final-head CI and generated artifacts listed above: **DONE_VERIFIED**.
- Supplemental corpus preparation and matrix: **DONE_VERIFIED for this run**, with K-SPAN key-field cross-check warning retained as an evidence-quality issue.
- K-SPAN WorldBet key-field mapping audit: **PARTIAL**; acceptance requires resolving/documenting all 22,843 cross-check mismatches or establishing a source-backed explanation per symbol mapping.
- Independent, layer-matched Narrow IPA/audio gold and expert speaker/dialect adjudication: **BLOCKED**; acceptance requires licensed audio or independently reviewed speaker-labelled narrow IPA annotations.
- Neural comparison: **DEFERRED/SKIPPED** by workflow conditions; no model outputs were used.
- Release readiness: **not release-ready / research prototype**. Passing software CI does not certify phonetic correctness, narrow IPA accuracy, or Ukrainian target quality.



### Supplemental blocker fallback regression added and verified — 2026-11-28

- Added an end-to-end unit test for `run_open_korean_benchmark_ci.main()`: when the optional supplemental matrix raises `ExternalSourceUnavailable(HTTP 403)`, the runner writes a machine-readable `BLOCKED_EXTERNAL_SOURCE` status, records that no supplemental scores were produced, and exits successfully so already-completed core benchmarks remain valid.
- Exact code/test head `cf1d7a1e8e34401b452c0a58146b1db06265d35e`, system verification run [46127584454](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46127584454): Python regression/data integrity **PASS** (including the new end-to-end test); Browser regression, source redistribution-rights gate, production build and generated-page verification **PASS**. Official NIKL metadata-only inventory **SKIPPED by policy**.
- The multi-engine benchmark rerun on this test-only head was queued behind the prior long-running comparison. The benchmark itself already completed successfully on source-identical head `9ea66677e1a70ddf87d7dbcc43a770e1e18d0622` (run 46081938091). No engine source changed in `cf1d7a1`; it adds test coverage only.
- Current branch status: implementation/tests verified; supplemental K-SPAN key-vs-WorldBet audit remains evidence-limited as described above; audio-backed Narrow IPA adjudication remains blocked.


## Current compositional Narrow Exact acceptance — 2026-11-29

**Active scoring contract:** `set-valued-narrow-exact-v1` and `set-valued-narrow-cer-v1`, with `narrow-diacritic-preserving-segment-normalization-v1`. The score is computed over the primary IPA plus every emitted Narrow variant and every compatible composition of non-overlapping variant sites inside the same eojeol. `output_set_scope` is `eojeol-local-compositional-closure`. There is no separate alternative-coverage acceptance metric; all such forms are part of Narrow Exact/CER.

| Dataset | Scored | Narrow Exact | Narrow CER | Evidence |
|---|---:|---:|---:|---|
| UGTPHON | 2,702 | **7.6240%** (205) | **19.1652%** | Run 46272187711, artifact 15314432896 |
| SIGMORPHON | 998 | **7.1142%** (71) | **20.6253%** | Run 46272187711, artifact 15314432896 |

- Exact-head Browser G2P [46272187633](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46272187633): PASS, 1,537/1,537.
- Exact-head System Verify [46272187620](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46272187620): PASS — Python regression/data integrity, clean wheel, Browser regression/build, rights gate and generated pages. NIKL metadata-only inventory skipped by policy.
- Earlier 90.5625% / 70.6413% candidate-set rates and 72.2058% / 51.3026% primary rates used lossy pre-diacritic normalization; they are superseded historical diagnostics and must not be reported as current Narrow Exact.
- The largest current discrepancies are systematic vowel-quality/diacritic mismatches (`a/a̠`, `ʌ/ʌ̹`, `o/o̞`, `ɛ/ɛ̝`, `e/e̞`). Do not promote these from gold-label coincidence. Require independent phonetic evidence with dialect, speaker, context and scope.
- Neither lexical corpus is independently adjudicated Narrow gold. Narrow Exact/CER are strict cross-layer agreement diagnostics, not acoustic accuracy.
- The exact-head multi-engine Strict/Soft comparison [46272187601](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46272187601) is queued behind run 46269579361; no new paired Strict/Soft result is accepted until that artifact completes and is inspected.

**Status:** set-valued compositional Narrow Exact implementation and CI = DONE_VERIFIED; independent Narrow accuracy = BLOCKED by gold/audio adjudication; paired multi-engine Strict/Soft = TODO / concurrency wait; release readiness = research prototype, not release-ready.


## Narrow v35 — contextual coda-n and post-sonorant h candidates (2026-12-02)

- Preserve v34 selected `[ɛ̝]` and `[ø̞]` nucleus targets and their `[ɛ]`/`[e̞]` unselected reference alternatives.
- **PARTIAL** — coda `ㄴ` before `ㅈ/ㅉ/ㅊ` preserves selected `[ɲ]` and exposes benchmark-correlated `[n]` as an unselected reference notation alternative; `[nj]` remains separately available.
- **PARTIAL** — post-sonorant `ㅎ` after same-word coda `ㄹ` now exposes `[ɦ]` (or compositional `[ʝ]` after `[ç]`) without selecting it; primary `[h]/[ç]` remains unchanged.
- **DONE_VERIFIED (existing exact-lexeme scope)** — `[ɘː]` notation remains limited to the pinned 39-word optional-length subset or dictionary-attested lexical-length candidates. Do not lengthen arbitrary short `[ʌ̹]`.
- **DONE_VERIFIED** — exact-head v35 System Verify and paired UGTPHON/SIGMORPHON Narrow scoring are recorded below; six-corpus v35 scoring completed in run [46966030176](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46966030176), step 24, with all six dataset keys and zero engine errors. Strict primary-only and dot-only metrics are recorded in [the six-corpus result note](../docs/NARROW-V35-SIX-CORPUS-BENCHMARK-2026-12-02.md).
- Independent speaker-matched acoustic adjudication remains a research blocker; benchmark notation alternatives must not be described as verified acoustic allophones.

See [Narrow v35 six-corpus benchmark note](../docs/NARROW-V35-SIX-CORPUS-BENCHMARK-2026-12-02.md).


## v35 acceptance result — 2026-12-02

- **DONE_VERIFIED** — v35 profile metadata, Python and Browser implementation parity, regression suites, clean-wheel install, redistribution gate and generated-page verification (System Verify `46959447761`).
- **DONE_VERIFIED** — pinned UGTPHON/SIGMORPHON Narrow primary Exact/CER and dot-normalized diagnostic; optional-length audit and full token-error audit (run `46959447672`).
- **DONE_VERIFIED** — dot-normalized primary results: UGTPHON 68.43% Exact / 3.90% CER; SIGMORPHON 58.12% Exact / 6.61% CER; zero engine errors.
- **DONE_VERIFIED** — six-corpus Narrow v35 primary Exact/CER and dot-only diagnostics completed in run `46966030176` (exact head `0a7b86956e2b01b87718b2efc670ce1dd06295b3`); step 24 passed for UGTPHON, SIGMORPHON, Seoul phonemic IPA, K-SPAN Modern, K-SPAN Conservative and IPA-Dict Korean. Zero Narrow engine errors. See the six-corpus result note for exact counts and metrics.
- **PARTIAL / CI pending** — PR [#531](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/531) adds a separate Narrow primary-only diagnostic using the same IPA normalizer as Native and external engines. It leaves strict and dot-only metrics unchanged; exact-head multi-engine run `46982291248` is still in progress. Do not report shared-normalization scores until that run and its artifact pass.
- **DONE_VERIFIED (diagnostic scope)** — the existing eojeol-local, context-composed Narrow output-set oracle has been scored for Seoul and both K-SPAN tracks in successful six-corpus run [46966030176](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46966030176), step 24. Results and provenance breakdown are recorded in [the v35 six-corpus note](../docs/NARROW-V35-SIX-CORPUS-BENCHMARK-2026-12-02.md). This is a best-of-set oracle diagnostic, not primary-output accuracy or independently adjudicated Narrow accuracy; candidate precision and research-hypothesis matches remain explicit.
- **DONE_VERIFIED (code/test gates)** — PR #531 exact-head System Verify [46987278424](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987278424) and paired Narrow scoring/tests [46987278257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987278257) passed on code/test head `6c32c25b99a0b848d9174dd05e13290252ddbce8`.
- **PARTIAL (durable artifact retention)** — PR [#531](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/531) adds aggregate-only set-valued Exact/CER, candidate precision, cardinality and provenance for Seoul/K-SPAN to the retained six-corpus summary. Multi-engine run [46987278241](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987278241) was cancelled while queued after the PR head advanced; an exact-final-head rerun and artifact inspection remain required. Do not use all 12,677/3,566 historical candidate forms as a generic oracle.
- **BLOCKED** — independent speaker-matched audio adjudication for post-sonorant voicing, coda nasal realization and vowel-length conventions.


## 2026-12-03 — Reference-aware Narrow v35 primary score

- **DONE_VERIFIED (implementation)** — primary-only reference-aware scorer integrated into the Narrow v35 six-corpus diagnostic for Seoul and both K-SPAN tracks. It preserves strict Exact/CER and candidate-oracle scoring as separate metrics.
- **DONE_VERIFIED (focused tests)** — synthetic rule tests cover contextual lenis voicing/affricate voicing, intervocalic liquid allophony, coda release, vowel-quality marks, retained aspiration/place/length contrasts, and aggregate-only output.
- **PARTIAL (corpus evidence)** — exact-head multi-engine rerun and schema-v4 Narrow summary inspection remain required before reporting alternative-aware percentages.
- **BLOCKED (acoustic validity)** — speaker-/dialect-matched, rights-cleared audio and qualified expert adjudication are required to establish that accepted narrow variants are acoustically closer to the original speaker.
- Contract: [Reference-aware Narrow v35 scoring](../docs/REFERENCE-AWARE-IPA-SCORING-2026-12-03.md).

- **DONE_VERIFIED (exact-head code/test gates)** — PR #531 head 8fa6b9fbfdde5e676b5f44d7400f09c124a6e82c passed System Verify [47196736451](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47196736451) and the Narrow IPA primary Exact/CER workflow [47196736558](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47196736558), including the Narrow scoring contract tests and paired UGTPHON/SIGMORPHON benchmark.
- **DONE_VERIFIED (exact-head test gates)** — head `0d94b381c31027656bd56b0eab6bb67535759a8c`: System Verify passed; Browser regression **1,716/1,716 PASS, 0 FAIL**; Narrow IPA primary Exact/CER workflow passed; exhaustive test-case register extraction passed.
- **PARTIAL (six-corpus reference-aware evidence)** — exact-head multi-engine workflow [47198989661](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47198989661) is still running at the multi-engine comparison stage. Seoul/K-SPAN reference-aware percentages and the schema-v4 artifact remain unverified.


## 2026-12-09 — Narrow v36 IPA-to-Ukrainian adapter acceptance

- **DONE_VERIFIED — implementation coverage:** 57/57 selected Narrow v36 phones/sequences resolve through 28 profile-specific override keys and 29 inherited shared mappings (12 direct/near-exact; 17 nearest/compositional).
- **DONE_VERIFIED — registry/generation:** 104 unique Narrow rows, 77 model-selected and 27 provisional; Browser projection is generated from the CSV source of truth; parser accepts 59 base symbols and 21 modifiers.
- **DONE_VERIFIED — runtime isolation:** typed Narrow candidates require exact profile ID, version 36 and level `narrow`; missing registry, mismatched metadata and unknown IPA fail closed. Native/default mappings are unchanged. All 27 provisional rows are candidate-only by default.
- **DONE_VERIFIED — software checks on implementation head `a05a120bc87287a7ee875b76392b2c1ea49b45d8`:** System Verify [48395469289](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469289), Tests [48395469643](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469643), Narrow Exact/CER [48395469357](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469357), artifact generation [48395469278](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469278), and editorial review [48395469439](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469439) passed. The official NIKL metadata-only job was skipped by policy.
- **PARTIAL — target accuracy:** no versioned Ukrainian target gold set exists; model-selected mappings are authored nearest-target choices, not independently measured target accuracy.
- **BLOCKED — release acceptance:** independent Korean Narrow IPA/audio gold and Ukrainian target review/reader evaluation remain required for accuracy certification and production release claims.
- **DEFERRED:** arbitrary IPA strings and every theoretical modifier combination outside the actual v36 selected inventory and explicitly exposed optional variants.
- **Production status:** the adapter-compatible IPA profile allowlist remains empty; Narrow v36 output remains a research candidate, not accepted production output.

Overall readiness remains a software-verified research prototype, not release-ready or independently linguistically certified.


## 2026-12-10 — Narrow v36 finite combination and diacritic acceptance

- **DONE_VERIFIED:** seven palatal-nasal/vowel mappings added to close all nine selected vowel combinations after [ɲ]; six are model-selected project conventions and [ɲɯ]→ньи remains provisional.
- **DONE_VERIFIED:** all 333 CV pairs and exhaustive CVC closure over 37 consonant phone units × 9 nuclei × 37 consonant phone units: 12,321/12,321 complete traces in both Browser and Python; 296 outputs contain provisional components and are withheld by default.
- **DONE_VERIFIED:** all 20 non-tie IPA modifiers tested singly and in every ordered pair over all 57 selected v36 units (37 consonants, 9 nuclei, 11 glide–vowel sequences): 1,140 single-mark and 22,800 ordered-pair cases; unsupported stacks fail closed.
- **DONE_VERIFIED:** vowel length marker validation; ː is allowed only after a vowel, while consonant-final/misplaced/duplicate markers are rejected.
- **DONE_VERIFIED:** six above/below tie-bar affricate forms parse atomically; unsupported tie-bar sequences remain unknown.
- **PARTIAL:** this proves renderer closure, not Korean phonotactic legality or independent Ukrainian target accuracy.
- **Current overlay count:** 111 rows (83 model-selected, 28 provisional).



### Final exact-head software verification — 2026-12-10

- Tests [48512537898](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512537898): PASS — Browser 1,843/1,843; Python 3.11/3.12/3.13; clean wheel install.
- System Verify [48512538068](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512538068): PASS — Browser, Python, clean wheel, generated IPA target data and source-rights checks.
- Narrow Exact/CER [48512537793](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512537793), master/research artifacts [48512537746](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512537746), editorial review [48512537838](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512537838) and Pages deployment [48512537836](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512537836): PASS.
- Multi-engine diagnostic [48512537934](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512537934): pending/no jobs assigned at the time of verification.
- NIKL metadata-only inventory: SKIPPED by policy.
- Runtime corrections: length-only input is unavailable, length markers are validated before syllable splitting, and dictionary-derived [한ː게] IPA is corrected to [haːn|ɡe].

Software closure does not prove phonotactic legality or independent target accuracy; the gold/reviewer gate remains open.


---

## 2026-12-13 — Narrow v36 target adapter acceptance gate

### Project acceptance

Internal acceptance uses source-backed project decisions, traceable mapping IDs and provenance, explicit `model-selected` / `provisional` statuses, finite inventory coverage, Python/Browser parity, fail-closed behavior, regression tests and exact-head CI.

### Narrow v36 target adapter

- **Project-approved profile key:** `clippyfirst-korean-narrow-contextual-allophones-v36@36:narrow`.
- **Selected inventory:** 57 phones/sequences; 28 Narrow overrides and 29 inherited shared mappings.
- **Registry:** 111 rows: 83 `model-selected`, 28 `provisional`.
- **Compatibility meaning:** `target_compatible=true` means every declared selected IPA phone/sequence has a project-defined IPA→Ukrainian correspondence. The source profile remains `partial-research-only`; these properties describe separate pipeline stages.
- **Python:** normal Narrow `transliterate_korean(..., ipa_level="narrow")` uses the typed target adapter.
- **Browser:** the Narrow selector uses the same exact typed profile/version/level allowlist. Strict and resolved Soft results render; Soft fallback and provisional rows remain clearly marked candidates.
- **Default mapping policy:** model-selected correspondences render. Provisional rows remain candidate-only. Unknown IPA, diagnostic-only IPA, unresolved source phonology and mismatched profile metadata fail closed.
- **Native isolation:** Native/default target mappings are unchanged.
- **Strict opt-in:** `require_adjudicated_ipa_profile=True` remains a stricter optional source-profile gate; it is not the default Narrow acceptance path.

### Exact-head acceptance

Head `25993de0063702ca1ee9ad4abab23fbee9386c8d` passed:
- Tests [49133216216](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216216).
- Verify [49133216148](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216148).
- Rendered desktop/tablet/mobile review [49133216100](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216100).
- Browser G2P [49133216211](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216211).
- Narrow Exact/CER [49133216246](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216246).

The release gate, Python 3.11–3.13, browser tests/build, clean wheel and teacher-corpus audit passed. Conditional Charsiu work was skipped and is not counted as a pass.

### Remaining engineering gates

- **DONE_VERIFIED:** committed npm-generated lockfile v3; clean `npm ci` and CI lockfile usage pass on exact head.
- **DONE_VERIFIED:** runtime-specific Python locks install and regenerate without drift on Python 3.11–3.13.
- **BLOCKED:** required Verify/deployment status checks configured by the repository owner.
- **TODO:** mobile/network performance baseline before Vite chunk splitting.
- **DEFERRED:** staged `pipeline.py` extraction until local parity testing is available.

PR #576 remains open and unmerged. The code is verified on the exact head above.


### 2026-12-13 — final PR-head verification follow-up

- Runtime implementation commit: `25993de0063702ca1ee9ad4abab23fbee9386c8d`.
- Follow-up test-contract correction: `7551feefe34c2fcb6d1325db93d6b7e34f6784e3`; no runtime code changed after the verified implementation commit.
- Tests on the follow-up head [49134157354](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49134157354) — PASS.
- Verify on the follow-up head [49134157394](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49134157394) — PASS.
- Rendered desktop/tablet/mobile review [49134157360](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49134157360) — PASS.
- PR #576 remains open and unmerged; the branch is 62 commits ahead and 0 behind `main` at this checkpoint.


### 2026-12-13 — reproducible dependency locks and latest exact-head verification

Current branch head: `c83264161c58c6eebf7099633de5fb3b9c79be9b`; comparison with `main` (`9064f3b536a826039f3a19b568ed9104a60d3e26`) is 82 commits ahead, 0 behind.

- `package-lock.json` is committed (lockfile v3). The test workflow installs with `npm ci --no-audit --no-fund`; Verify and Pages deployment also use the committed lockfile.
- Python lock inputs and runtime-specific locks are committed: `requirements-ci.in`, `requirements-ci-py3.11.lock`, `requirements-ci-py3.12.lock`, and `requirements-ci-py3.13.lock`.
- The test workflow installs each runtime lock on Python 3.11/3.12/3.13 and regenerates each lock with pinned `pip-tools==7.5.1`, checking `git diff --exit-code` for drift.
- Exact-head Tests [49138534416](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534416) — PASS: web `npm ci`, browser tests/build, Python 3.11/3.12/3.13, all three Python lock freshness checks, clean wheel and teacher-corpus audit.
- Exact-head Verify [49138534372](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534372) — PASS: canonical release gate, Python regression/data integrity and clean wheel. Conditional official NIKL metadata-only job was SKIPPED by policy.
- Exact-head desktop/tablet/mobile rendered review [49138534410](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534410) — PASS.
- Exact-head Browser G2P [49138534426](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534426), Narrow Exact/CER [49138534602](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534602), paired Native-vs-g2pK [49138534411](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534411), morphology consensus [49138534597](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534597), UGTPHON [49138534399](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534399), research morphology smoke [49138534477](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534477), teacher corpus [49138534605](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534605), holdout [49138534467](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534467), local NIKL inventory [49138534428](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534428), research artifacts [49138534532](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534532), and scratch teacher training [49138534796](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534796) — PASS.
- Multi-engine IPA diagnostic [49138534370](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534370): pinned Python engine comparison PASS; optional CharsiuG2P and ByT5 inference jobs SKIPPED by their configured conditions. Seed portfolio [49138534396](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534396) — PASS.
- Charsiu rule-review queue [49138534529](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49138534529) — SKIPPED by condition; not counted as a pass.

### Corrected task ledger

| Task | Status | Acceptance / remaining work |
|---|---|---|
| npm lockfile and clean `npm ci` | DONE_VERIFIED | Committed npm lockfile v3; exact-head CI clean install passes. |
| Python dependency locks | DONE_VERIFIED | Three runtime-specific pip-tools locks; exact-head install, `pip check`, and lock-regeneration drift checks pass on Python 3.11–3.13. |
| Narrow v36 selected-inventory IPA→Ukrainian adapter | DONE_VERIFIED | Exact typed adapter, selected/provisional separation, fail-closed guards and Python/Browser tests pass. |
| Required checks on `main` | BLOCKED — repository administration | Repository owner must configure stable Verify/deployment status checks; no settings changed. |
| Vite chunk/performance optimization | TODO — measurement required | Capture reproducible mobile/network performance baseline before selecting split points. |
| 2,426-line Python pipeline extraction | DEFERRED | Stage only with local full-parity execution. |
| Browser/Python g2pK differences | DONE_VERIFIED as documented engine boundary | Preserve the distinct runtime contracts and regression fixtures. |



### 2026-12-13 — manual screenshot inspection and browser build baseline

- Downloaded and manually inspected the exact-head rendered artifact [16688477716](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49143265451/artifacts/16688477716) from visual run [49143265451](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49143265451).
- Inspected service and methodology screenshots at desktop (1440 px), mobile (390 px), and narrow mobile (320 px). The methodology's long tables remain inside horizontal-scroll containers; the document viewport stays at 390/320 px without page-level horizontal overflow. Text blocks, nested rows and table content do not overlap adjacent sections in the reviewed captures.
- The automated visual run checked 10 page/viewport combinations and the service's practical, Native/Narrow research, Strict/Soft states at five widths; all passed. Methodology sizing checks passed at desktop, laptop, tablet, mobile and narrow-mobile.
- Exact production-build baseline from Verify: main app JS 626.73 kB (137.83 kB gzip); index/system CSS 108.63/107.43 kB (18.24/18.00 kB gzip); Hanja dictionary is emitted as 19 lazy-loaded groups, with the largest at 652.00 kB (282.07 kB gzip). The Vite build completed in 382 ms on the CI runner. These are bundle/build measurements, not real-device timing. The Hanja shards are loaded only for groups represented in the input; further splitting is deferred until a throttled mobile run demonstrates an actual bottleneck.


## 2026-12-13 — continued repository remediation and verified pipeline extraction

### Project acceptance

- Narrow v36 selected IPA→Ukrainian adaptation is accepted under DEC-2026-014 and the internal criteria in `research/ACCEPTANCE-GATES.md`: source/decision provenance, stable mapping IDs, explicit statuses, finite selected-inventory coverage, selected/provisional separation, exact profile/version/level guard, generated-data integrity, Python/Browser parity, regression tests and fail-closed handling.
- The accepted inventory remains 57 IPA phones/sequences, covered by 28 Narrow-specific overrides and 29 inherited correspondences. The 111-row registry contains 83 `model-selected` and 28 `provisional` rows.
- The adapter's acceptance is a project convention. A separate target gold set is needed only for a quantitative target-accuracy claim; it is not an implementation or acceptance gate.

### Python module boundaries

- Extracted 442 lines of IPA feature/target analysis into `target_analysis.py`, 135 lines of typed Soft fallback handling into `soft_fallbacks.py`, and 79 lines of lexical loading/overlay logic into `lexical_pronunciations.py`.
- `pipeline.py` is now 1,800 lines (from 2,426 at the start of this technical-debt batch). Existing pipeline-level names remain available through compatibility imports/wrappers.
- The lexical loader wrapper preserves historical `pipeline._LEXICON_PATH` and `pipeline._INSTALLED_LEXICON_PATH` override behavior. Added module-boundary tests for the three extracted components.
- Further decomposition remains PARTIAL and can proceed in small cohesive stages. It does not block the currently verified software release gate.

### Exact-head verification

Code head: `7a4153cd6b0df11aaeeef35f81996d285e232bc3`.

- Tests [49170299495](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299495) — PASS: Browser tests/build, Python 3.11/3.12/3.13, all three dependency-lock regeneration checks, clean wheel installation and teacher-corpus audit.
- Verify [49170299412](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299412) — PASS: canonical browser release gate, Python regression/data integrity and clean wheel. Conditional NIKL metadata-only step SKIPPED by policy.
- Rendered desktop/tablet/mobile review [49170299443](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299443) — PASS, including refreshed constrained-mobile performance capture.
- Browser G2P [49170299491](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299491), Narrow Exact/CER [49170299440](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299440), Native-vs-g2pK [49170299395](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299395), UGTPHON [49170299422](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299422), g2pK integration [49170299442](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299442), morphology smoke [49170299431](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299431), holdout integrity [49170299405](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299405), teacher split [49170299475](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299475), source inventory [49170299417](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299417), artifacts [49170299410](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299410), scratch teacher [49170299477](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299477), and exhaustive test register [49170299488](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299488) — PASS.
- Charsiu queue [49170299470](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299470) — SKIPPED by configured condition; not counted as a pass.
- Optional neural seed portfolio [49170299453](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299453) was still running and the multi-engine diagnostic [49170299566](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49170299566) was pending at this checkpoint. They are optional research jobs, not software release-gate prerequisites.

### Current task ledger

| Task | Status | Remaining acceptance |
|---|---|---|
| Narrow v36 selected-inventory IPA→Ukrainian adapter | DONE_VERIFIED | Exact profile, finite selected inventory, status separation, parity and exact-head CI pass. |
| npm lockfile and clean `npm ci` | DONE_VERIFIED | Exact-head Tests/Verify pass. |
| Python 3.11–3.13 locks and `pip check` | DONE_VERIFIED | Install and lock-regeneration checks pass on all supported runtimes. |
| Browser release gate, source-rights audit, generated target-data check, production build | DONE_VERIFIED | Exact-head Verify pass. |
| Responsive methodology and performance baseline | DONE_VERIFIED | Rendered desktop/tablet/mobile review and constrained-mobile capture pass. |
| Pipeline decomposition | PARTIAL | Three cohesive modules extracted; 1,800-line pipeline remains for later parity-tested stages. |
| Required checks on `main` | BLOCKED — repository administration | The available branch-protection/ruleset endpoint returns HTTP 403; owner configuration is required. |
| Vite chunk splitting | DEFERRED | Current measured baseline does not justify a split-point change. |

PR #576 remains the only open PR at this checkpoint. It is mergeable, based on current `main` with zero commits behind. No repository settings or release configuration were changed.


## 2026-12-13 — final mainline and public deployment closeout

- PR [#576](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/576) was squash-merged as **8958468fffdf9ba4d3bc1dd7c13e0a77c033bfd9**.
- PR [#577](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/577) was squash-merged as **8f0576f545a4097cf7e1b78b9f58367e43aa6c39**; it aligns the live Narrow Soft smoke expectation with the correct low-confidence research-result label. Narrow Strict selected mappings continue to show the accepted Ukrainian transcription label.
- Current main: **8f0576f545a4097cf7e1b78b9f58367e43aa6c39**.
- No open pull requests or issues remain.

### Final mainline evidence

- Tests [49171885367](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49171885367) — PASS: Browser regression/build, Python 3.11/3.12/3.13, all three lock-regeneration checks, clean wheel installation and teacher-corpus audit.
- Verify [49171885305](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49171885305) — PASS: canonical browser release gate, Python regression/data integrity and clean wheel. The conditional NIKL metadata-only step was SKIPPED by policy.
- Responsive/performance review [49171885335](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49171885335) — PASS.
- GitHub Pages deployment [49171885412](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49171885412) — PASS: build, public-page smoke, and live Playwright browser smoke using an adversarial Korean passage. The updated live check also verifies the Narrow Soft fallback label.

### Final task ledger

| Task | Status | Result |
|---|---|---|
| Narrow v36 selected-inventory IPA→Ukrainian adapter | DONE_VERIFIED | Accepted under DEC-2026-014 and covered by exact profile, status separation, generated-data validation, Python/Browser parity and regression gates. |
| npm lockfile, clean npm ci, high-severity audit | DONE_VERIFIED | Mainline release gate passes. |
| Python 3.11–3.13 dependency locks and pip check | DONE_VERIFIED | All runtime locks, regeneration checks, test suites and clean wheel pass. |
| Browser release gate, source-rights audit, IPA target-data freshness and production build | DONE_VERIFIED | Mainline Verify passes. |
| Responsive methodology and constrained-mobile performance baseline | DONE_VERIFIED | Rendered review passes; measurements do not justify Vite split-point changes. |
| Live GitHub Pages deployment and browser smoke | DONE_VERIFIED | Deployment and live adversarial browser smoke pass. |
| Python pipeline decomposition | PARTIAL | target_analysis.py, soft_fallbacks.py and lexical_pronunciations.py extracted; pipeline.py remains 1,800 lines for future staged work. |
| Required status checks on main | BLOCKED — repository administration | Available branch-protection/ruleset access returns HTTP 403; repository owner configuration is required. |
| Vite chunk splitting | DEFERRED | Current measured performance baseline provides no reason to change chunk boundaries. |

**Readiness:** the software and deployment pipeline are verified on main and the public site is deployed. The linguistic engine remains a research prototype: the Narrow v36 source-phonology profile retains its explicit partial/research status, while the selected IPA→Ukrainian adapter is accepted under the project's internal convention. Software test success is not presented as a phonetic-accuracy score.


## 2026-12-14 — structural analysis module extraction

- Extracted Korean input validation, orthographic decomposition, canonical syllable parsing and mutable surface-Hangul rendering into src/korean_ukrainian/structural_analysis.py.
- pipeline.py imports and re-exports the same four callables, preserving existing public and internal import paths. Existing pipeline consumers require no migration.
- Added tests/test_structural_analysis_module.py covering module-boundary identity, Hangul decomposition, mixed-script rejection and rendering from mutated phonological fields.
- The test-first commit initially failed at module import as expected. After extraction, an assertion fixture was corrected to the actual Hangul composition 국깝; the final exact-head test matrix passes.
- Current pipeline.py: 1,763 lines (previous checkpoint: 1,800); extracted structural module: 56 lines.

### Exact-head evidence

Branch head: febc1b56a1cc1832d883de4e7441313a644fd49b.
- Tests [49173359402](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359402) — PASS: Browser tests/build; Python 3.11, 3.12 and 3.13; three runtime lock-regeneration checks; clean wheel installation; teacher-corpus audit.
- Verify [49173359368](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359368) — PASS: Browser release gate, Python regression/data integrity and clean wheel. Conditional NIKL metadata-only job SKIPPED by policy.
- Rendered desktop/tablet/mobile review [49173359464](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359464) — PASS.
- Narrow Exact/CER [49173359337](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359337), Native-vs-g2pK [49173359336](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359336), UGTPHON [49173359347](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359347), optional g2pK [49173359403](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359403), holdout integrity [49173359411](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359411), research corpus artifacts [49173359384](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359384), test-case register [49173359412](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359412), morphology consensus [49173359484](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359484) and scratch teacher training [49173359335](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359335) — PASS.
- Charsiu queue [49173359338](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359338) — SKIPPED by configured condition. Multi-engine diagnostic [49173359499](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359499) and research morphology smoke [49173359540](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49173359540) were still pending/in progress at this checkpoint; neither is a release-gate prerequisite.

### Updated task ledger

| Task | Status | Result |
|---|---|---|
| Narrow v36 selected-inventory target adapter | DONE_VERIFIED | DEC-2026-014 acceptance and exact-head release gates remain green. |
| npm lockfile and clean install | DONE_VERIFIED | Mainline release gate passes. |
| Python 3.11–3.13 locks and consistency checks | DONE_VERIFIED | Runtime lock regeneration, pip check, tests and clean wheel pass. |
| Browser release gate and live Pages deployment | DONE_VERIFIED | Mainline Verify and Pages smoke pass. |
| Responsive methodology and constrained-mobile baseline | DONE_VERIFIED | Rendered review and performance capture pass. |
| Structural analysis module extraction | DONE_VERIFIED | Compatibility exports and four module-boundary regressions pass on Python 3.11–3.13. |
| Further pipeline decomposition | PARTIAL | target_analysis.py, soft_fallbacks.py, lexical_pronunciations.py and structural_analysis.py are separate modules; pipeline.py remains 1,763 lines for subsequent cohesive extractions. |
| Required status checks on main | BLOCKED — repository administration | Branch-protection/ruleset API returns HTTP 403; requires owner-level configuration. |
| Vite chunk splitting | DEFERRED | Measured baseline does not justify changing split points. |

PR [#579](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/579) contains this extraction and is ready for integration after exact-head checks. No repository settings or release configuration were changed.


## 2026-12-14 — lexical IPA and Narrow reference-variant extraction

- Moved the three lexical IPA overlay stages into lexical_pronunciations.py: broad lexical IPA replacement, dictionary-attested Narrow length carry-over and exact dictionary-listed Narrow alternatives. pipeline.py keeps identity-preserving compatibility exports.
- Moved the Narrow source-nucleus-conditioned reference candidate generator and its profile-scoped inventories into narrow_reference_variants.py. pipeline.py keeps the existing constants and functions available through compatibility imports.
- Added module-boundary tests for both extractions and a behavior test confirming that source Hangul nucleus ㅏ conditions the expected [a̠] transformation.
- The test-first commits produced the expected missing-module/attribute failures before implementation. After extraction, the full exact-head matrix passed.
- Current sizes: pipeline.py 773 lines; lexical_pronunciations.py 289 lines; structural_analysis.py 56 lines; narrow_reference_variants.py 819 lines. Four major responsibilities now have dedicated modules and existing pipeline imports remain compatible.

### Exact-head verification

Implementation head: 00a98771352463682f2124350f6e9db3f161355d.
- Tests [49174372570](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174372570) — PASS: Browser tests/build, Python 3.11/3.12/3.13, all runtime lock-regeneration checks, clean wheel installation and teacher-corpus audit.
- Verify [49174372615](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174372615) — PASS: Browser release gate, Python regression/data integrity and clean wheel. Conditional NIKL metadata-only job SKIPPED by policy.
- Rendered desktop/tablet/mobile review [49174372821](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174372821) — PASS.
- Narrow Exact/CER [49174372537](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174372537), Native-vs-g2pK [49174372714](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174372714), UGTPHON [49174372515](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174372515), optional g2pK [49174372820](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174372820), holdout integrity [49174372816](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174372816), research corpus artifacts [49174372610](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174372610) and test-case register [49174372549](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174372549) — PASS.
- Charsiu queue [49174372505](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174372505) — SKIPPED by configured condition. Optional morphology-consensus and research morphology smoke runs were still in progress at the time of this checkpoint; neither is required by the software release gate.

### Updated decomposition ledger

| Component | Status | Responsibility |
|---|---|---|
| target_analysis.py | DONE_VERIFIED | IPA feature extraction, target ranking and IPA→Ukrainian analysis. |
| soft_fallbacks.py | DONE_VERIFIED | Soft-mode fallback generation and trace handling. |
| lexical_pronunciations.py | DONE_VERIFIED | Lexicon loading, source-scoped surface overrides, IPA overlays, Narrow length and alternate forms. |
| structural_analysis.py | DONE_VERIFIED | Input validation, Hangul decomposition, canonical syllable parsing and surface composition. |
| narrow_reference_variants.py | DONE_VERIFIED | Source-nucleus-conditioned Narrow reference/corpus notation candidate generation. |
| pipeline.py | PARTIAL | 773-line orchestration and remaining cross-stage coordination; further extraction should follow dependency boundaries. |
| Required status checks on main | BLOCKED — repository administration | Branch-protection/ruleset API returns HTTP 403; requires owner-level configuration. |

PR [#579](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/579) now includes both extraction stages, tests and updated project records. Exact-head Tests, Verify and responsive review are green. No repository settings or release configuration were changed.


## 2026-12-14 — merged mainline closeout

- PR [#579](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/579) was squash-merged as 050273a5a0d199e89f1d9b881838fec9b8720553. This is the current main head.
- The merge adds structural_analysis.py, moves lexical IPA overlays into lexical_pronunciations.py, adds narrow_reference_variants.py and reduces pipeline.py to 773 lines. Compatibility imports are preserved.
- The master handoff, repository audit, acceptance gates, roadmap and README now record the merged state.

### Mainline verification after merge

- Tests [49174850507](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174850507) — PASS: Browser tests/build, Python 3.11/3.12/3.13, dependency-lock regeneration, clean wheel and teacher-corpus audit.
- Verify [49174850451](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174850451) — PASS: browser release gate, Python regression/data integrity and clean wheel. Conditional NIKL metadata-only job SKIPPED by policy.
- GitHub Pages deployment [49174850542](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174850542) — PASS: deploy, public-page smoke and live Playwright practical-mode smoke with an adversarial Korean passage.
- Rendered desktop/tablet/mobile review [49174850525](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174850525) — PASS.
- Narrow Exact/CER [49174850471](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174850471) and morphology-consensus diagnostic [49174850496](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174850496) — PASS.
- Multi-engine comparison [49174850543](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174850543) was still executing its comparison stage at this checkpoint. Its ByT5 and Charsiu inference subjobs were skipped by configured policy; do not treat those as passes.

### Final repository ledger

| Task | Status | Result |
|---|---|---|
| Release gate, npm audit, source-rights and generated IPA target data | DONE_VERIFIED | Mainline Verify passes. |
| Python 3.11–3.13 locks, pip checks and clean wheel | DONE_VERIFIED | Mainline Tests/Verify pass. |
| Browser regression, static build and live Pages smoke | DONE_VERIFIED | Tests, Verify and deployment pass. |
| Responsive layout and constrained-mobile performance review | DONE_VERIFIED | Mainline rendered review passes. |
| Structural, lexical IPA and Narrow reference module extraction | DONE_VERIFIED | Module-boundary tests and full exact-head CI pass; pipeline.py is 773 lines. |
| PR and issue backlog | DONE_VERIFIED | PR #579 merged; no open PRs or issues remain. |
| Required status checks on main | BLOCKED — repository administration | Branch-protection/ruleset API returns HTTP 403. Repository owner must configure the required checks. |
| Further pipeline extraction | PARTIAL | Remaining 773 lines are the cross-stage orchestration; next extraction should isolate a stable boundary with existing behavior tests. |

**Readiness:** software release and public deployment are verified on main. The linguistic engine remains a research prototype with explicit source-profile status; software CI does not claim speaker-level phonetic accuracy. No repository settings were changed.


## 2026-12-14 — multi-engine research run closeout

- Multi-engine workflow [49174850543](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49174850543) completed successfully (31 steps). The core UGTPHON/SIGMORPHON standard-versus-Extended report was produced; the paired report artifact is 16701970690.
- The run's supplemental Seoul/K-SPAN/IPA-Dict matrix did not produce six-corpus Narrow scores. Its status artifact 16700689984 records BLOCKED_EXTERNAL_SOURCE: K-SPAN v2.1 bundle and pinned file requests returned HTTP 403; the DOI-versioned institutional mirror could not resolve its host. This is a source-access blocker, not a benchmark pass. Retry when DataverseNO or the mirror is reachable from the runner.
- The official K-SPAN landing page identifies version 2.1 and CC0 1.0; the CI failure is at data transfer, not a missing public dataset record. No data were substituted or scores inferred.
- The ByT5 and Charsiu comparative-only subjobs were skipped by configured workflow policy and are not counted as completed runs.

### Final mainline checkpoint

- Current main after the two merged PRs: 8b0aa6d02980b9c8491926d571bf0ff3a87e55d8.
- Tests [49175471634](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49175471634) — PASS: Python 3.11/3.12/3.13, Browser tests/build, lock checks, clean wheel and teacher corpus.
- Verify [49175471614](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49175471614) — PASS: browser release gate, Python regression/data integrity and clean wheel.
- Pages [49175471606](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49175471606) — PASS: production build and live deployment smoke.
- Visual review [49175471601](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49175471601) — PASS: desktop/tablet/mobile, responsive sizing and performance baseline.
- PRs #579 and #580 are merged; open PR and issue counts are both zero.

### Remaining ledger

| Item | Status | Acceptance / next action |
|---|---|---|
| Application software and public deployment | DONE_VERIFIED | Mainline Tests, Verify, Pages and visual review pass. |
| Python module decomposition | PARTIAL | Four dedicated modules; pipeline.py is 773 lines of remaining orchestration. Continue only at stable stage boundaries with parity tests. |
| Supplemental Seoul/K-SPAN/IPA-Dict benchmark | BLOCKED_EXTERNAL_SOURCE | Retry K-SPAN v2.1 source download; then require all six corpus preparations and matrix reports before producing scores. |
| Required checks on main | BLOCKED — repository administration | Branch protection/ruleset endpoint returns HTTP 403; repository owner must configure required status checks. |
| ByT5/Charsiu comparative jobs | DEFERRED by workflow policy | Not required for current software release gate. |

No benchmark scores were produced for the blocked supplemental matrix. The core report artifact is retained for inspection; its diagnostics remain distinct from target-transcription claims.


## 2026-12-14 — one-pass repository closeout after PR #582

### Acceptance policy

DEC-2026-014 is the controlling decision for Narrow v36 target adaptation. Internal acceptance uses the project's documented criteria: source and decision provenance, stable mapping IDs, explicit mapping status, complete coverage of the declared selected inventory, selected/provisional separation, exact profile/version/level checks, generated-data integrity, Python/Browser parity, regression tests and fail-closed handling. A separate reference set is useful for quantitative target-accuracy reporting; it is not a prerequisite for implementation, internal acceptance or software release. This supersedes older dated entries that treated such a set as a prerequisite for enabling the selected target mappings.

The selected Narrow v36 inventory contains 57 IPA phones/sequences (28 profile overrides plus 29 inherited shared correspondences). The registry has 83 model-selected and 28 provisional rows. The selected mappings are accepted project decisions. Provisional rows remain candidate-only according to their explicit mapping status. The source profile remains `partial-research-only`; this does not revoke the accepted target adapter for its declared selected inventory.

### Work completed in this continuation

- PR [#581](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/581) merged as `a33bb0e49596f5998b6ab529991e69482f1ad2ec`; it records the completed core UGTPHON/SIGMORPHON report and the exact status of the optional six-corpus source aggregation.
- Exact-main multi-engine run [49232919470](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49232919470) completed its workflow successfully and produced the core UGTPHON/SIGMORPHON report (artifact `16724918669`). Its supplemental status artifact `16725739495` marks only the Seoul/K-SPAN/IPA-Dict six-corpus aggregation as `BLOCKED_EXTERNAL_SOURCE`: K-SPAN v2.1 requests returned HTTP 403 and the institutional mirror failed DNS. No six-corpus Narrow scores were produced; ByT5/Charsiu jobs were skipped by policy.
- PR [#582](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/582) merged as `93a066868d883c6ac58b6d5d57f106cc559311db`. It extracts the morphophonological unresolved-context diagnostic into `pronunciation_diagnostics.py`, preserves the pipeline-level compatibility import and adds focused module tests. `pipeline.py` is reduced from 773 to 676 lines; the remaining file is cross-stage orchestration.
- The new diagnostic module is covered by tests for exact unresolved-pair reporting, suppression by an exact lexical IPA entry and the compatibility export.
- Desktop/tablet/mobile layout and cold-load performance baselines are captured. Current measurements do not justify Vite chunk splitting; keep it deferred.
- PRs #576, #579, #580, #581 and #582 are merged. Open PR count: zero. Open issue count: zero.

### Exact-head verification

Implementation head: `93a066868d883c6ac58b6d5d57f106cc559311db`.

- Tests [49232919587](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49232919587) — PASS: Browser tests/build, Python 3.11–3.13, lock checks, clean wheel and teacher-corpus audit.
- Verify [49232919514](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49232919514) — PASS: canonical browser release gate, Python regression/data integrity and clean wheel.
- GitHub Pages [49232919515](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49232919515) — PASS: production build and live deployment smoke.
- Rendered desktop/tablet/mobile review [49232919477](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49232919477) — PASS.
- Narrow Exact/CER [49232919450](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49232919450) — PASS.
- Master table and research corpus artifacts [49232919541](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49232919541) — PASS.
- Morphology-consensus diagnostic [49232919457](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49232919457) — PASS.
- The exact PR #582 head also passed Tests [49232670349](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49232670349), Verify [49232670477](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49232670477), responsive review [49232670365](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49232670365) and Narrow Exact/CER [49232670361](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49232670361).
- ByT5 and Charsiu inference jobs were skipped by configured policy; they are not counted as passed.

### Current task ledger

| Task | Status | Result / remaining acceptance |
|---|---|---|
| Release gate, npm audit, source-rights and generated IPA target data | DONE_VERIFIED | Exact-main Verify passes. |
| npm lockfile, Python 3.11–3.13 locks, pip checks and clean wheel | DONE_VERIFIED | Exact-main Tests/Verify pass. |
| Browser regression, static build and live Pages smoke | DONE_VERIFIED | Exact-main Tests, Verify and deployment pass. |
| Responsive methodology and cold-load performance baseline | DONE_VERIFIED | Desktop/tablet/mobile review and baseline capture pass; no bundle split is justified. |
| Narrow v36 selected IPA→Ukrainian adapter | DONE_VERIFIED | Accepted under DEC-2026-014 for all 57 selected IPA phones/sequences. |
| Selected/provisional target mapping policy | DONE_VERIFIED | 83 selected rows render; 28 provisional rows remain candidate-only. |
| Pronunciation diagnostic module extraction | DONE_VERIFIED | New module, compatibility export and focused tests pass on exact head. |
| Overall pipeline decomposition | PARTIAL | `pipeline.py` is 676 lines of cross-stage orchestration; further extraction is not required for the verified software release and should follow another cohesive boundary. |
| Supplemental Seoul/K-SPAN/IPA-Dict six-corpus aggregation | BLOCKED_EXTERNAL_SOURCE | K-SPAN v2.1 file retrieval returned HTTP 403 and the institutional mirror DNS lookup failed. This blocks that optional aggregate only; no substitute data or inferred scores are used. |
| Required status checks on `main` | BLOCKED — repository administration | Branch-protection/ruleset endpoint returns HTTP 403; owner-level configuration is required. |
| ByT5/Charsiu comparative inference | DEFERRED | Disabled by configured workflow policy; not a software release prerequisite. |

**Readiness:** software release and public deployment are verified on main. The linguistic system remains an evidence-scoped research implementation with explicit source-profile and per-mapping statuses. The accepted Narrow v36 target adapter is enabled for its selected inventory. Quantitative speaker-level or target-accuracy claims are outside the evidence established by these software checks.


## 2026-12-29 — Native/Narrow analysis-surface parity

Implementation head `9a178377042ccb124ae48a8aae822a8bc919485b` (starting main `d16203d24a760967a866b5f09546edbf0c4d1664`). The repository's AGENTS.md explicitly designates main as its integration branch; no task branch was created. Zero open PRs; historical branches were preserved.

### Verified software work

- Shared detailed-analysis panels use the selected profile's own trace and IPA mapping inventory. Narrow alternatives pass through the typed Narrow target adapter. Unresolved source segments, provisional mappings and Soft fallbacks retain their distinct status. Native mappings and the phonological models were not changed.
- Browser suite: **1,906/1,906 passed**. Exact-head Tests [52600306153](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52600306153) passed Python 3.11/3.12/3.13, lock checks, clean wheel install and teacher-corpus audit.
- Exact-head Verify [52600306053](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52600306053) passed browser release gate, generated pages, Playwright public-page/viewport smoke, Python regression/data integrity and clean wheel. Official NIKL metadata-only inventory was SKIPPED by policy.
- Pages deployment/live browser smoke [52600305959](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52600305959), strict master corpus/artifact generation [52600305931](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52600305931), and rendered responsive visual review/performance baseline [52600305920](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52600305920) passed.
- Release gate commands included `npm test`, `npm run audit:dependencies`, `npm run audit:source-rights`, `npm run check:ipa-target-data`, and `npm run build`. Hosted CI is the verification evidence; local execution was unavailable through the current GitHub-DNS-limited environment.

### Current task ledger

| Item | Status | Acceptance / next action |
|---|---|---|
| Shared Native/Narrow analysis trace, profile-specific IPA mapping, alternatives and uncertainty states | DONE_VERIFIED | Exact-head Browser tests, Verify, Pages/live Playwright and visual review pass. |
| Native/Narrow phonological model equivalence | DEFERRED | Separate profiles are intentionally distinct; shared UI does not imply equal models or evidence. |
| Supplemental six-corpus/K-SPAN reconciliation | PARTIAL / EVIDENCE-LIMITED | Retain the 22,843 ModernKey/ConservativeKey vs WorldBet discrepancies as WARN until source documentation or independent export reconciles them. Do not infer or publish new scores. |
| Independent Korean broad/narrow IPA adjudication and matched audio | BLOCKED | Requires qualified independent speaker-/dialect-/style-matched review and rights-cleared audio or layer-aligned reference annotations; record protocol, provenance, agreement and held-out evaluation. |
| Ukrainian target accuracy and reader evaluation | TODO / EVIDENCE-LIMITED | Requires an independently sourced/versioned target reference set, scoring protocol, qualified review and held-out reader evaluation. |
| Required status checks on main | BLOCKED — repository administration | Rulesets collection is empty; owner must enable and verify required-check enforcement. No settings changed. |
| ByT5/Charsiu inference | DEFERRED by workflow policy | Optional neural jobs remain disabled; no inference result is claimed. |
| Further pipeline decomposition | PARTIAL / DEFERRED | pipeline.py is 457 lines of cross-stage orchestration. Extract only at a cohesive boundary with local parity tests. |
| Vite chunk optimization | DEFERRED | Large lazy Hanja chunks trigger a build warning; current baseline does not establish a real-device bottleneck. Require throttled device/network evidence and measured improvement before changing split points. |

**Readiness:** application software, clean install, browser release gate, responsive review and public deployment are verified. The overall programme remains an evidence-scoped research implementation, not a scientifically accuracy-certified transcription standard. The oversized master handoff is preserved unchanged; the current audit continuation supersedes its stale pending-CI checkpoint.
