## Current verified status — 2026-12-29 Native/Narrow functional parity

- **Starting default branch:** main at 2722dd4a1a3b199222065465fad97592fa9a5765; the starting mainline commit series after the prior implementation head was documentation-only.
- **Audit baseline main:** 02f5ccd0fbd4611227b3dca72ddf006deffd5df8 (the 2026-12-21 adapter-audit baseline; historical, not the current implementation/test commit).
- **Main branch administration:** protected: false; rulesets: none. Required status checks remain an owner-level configuration task.
- **Core implementation head:** c4ac53902270ee430d0e540c3cb68a8ba24912ab on main; PR #600 merged from fix/native-narrow-functional-parity-2026-12-29.
- **Final mainline test-strengthening head:** 1113934380fba85f8b2b8cbb00571eb9f0db25e9; PR #602 merged.
- **PR acceptance:** Tests [52620760912](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760912), Verify [52620760984](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760984), Browser G2P [52620760943](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760943), responsive review [52620761009](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620761009) and Narrow primary Exact/CER [52620760911](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760911) PASS.
- **Post-merge mainline:** Tests [52621207589](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207589), Verify [52621207784](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207784), Pages/live browser smoke [52621207763](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207763), responsive review [52621207652](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207652) and Browser G2P [52621209875](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621209875) PASS. NIKL metadata-only inventory SKIPPED by policy.
- **Open PRs at task start:** none. Recent merged PRs #596, #597, #599, #600 and #602 were inspected and preserved; #602 adds regression coverage only and changes no runtime behavior.
- **Narrow v36 target adapter:** target_compatible=true for 57 selected phones/sequences; 111 registry rows (83 model-selected, 28 provisional); source phonology remains partial/research-only.
- **Dependency integrity:** package-lock.json clean-install/dependency checks — DONE_VERIFIED on the verified release baseline; requirements-ci Python 3.11/3.12/3.13 lock checks — DONE_VERIFIED on the verified release baseline.
- **Capability finding:** Native and Narrow already shared the core browser analysis path, Python IPA pipeline, profile-specific IPA traces, Strict/Soft morphology, and typed Ukrainian target adaptation. The missing parity was at application boundaries: FastAPI did not expose ipa_level; FastAPI's deferred annotation of its local request model prevented correct JSON request-body schema generation; CLI/API decomposition artificially rejected Narrow; and the browser hid Narrow diagnostics and replaced shared structural analysis with a mode-specific placeholder.
- **API changes:** AnalyzeRequest now exposes ipa_level=broad|narrow (default broad); the selected value reaches transliterate_korean. The local Pydantic request model is resolved by FastAPI so OpenAPI publishes the JSON body schema. Narrow remains unavailable for the separate g2pK provider; unknown profile values are rejected.
- **CLI changes:** profile-independent structural decomposition no longer rejects Narrow. Batch processing retains the selected Narrow v36 profile in serialized result objects.
- **Browser changes:** Narrow displays the same structural analysis as Native and its own candidate-availability/fallback diagnostics. The metric explicitly disclaims accuracy; Native keeps its existing rule/target/fallback/trace coverage.
- **Tests added:** API defaults and Narrow v36 selection; both `/v1/analyze` and `/v1/transliterate` route coverage; Narrow Soft fallback contract; g2pK/Narrow rejection; unknown profile rejection; OpenAPI request schema; identical Broad/Narrow API decomposition; CLI single-input parser/execution; CLI TXT and CSV batch profile propagation; browser shared-analysis and Narrow diagnostics contract.
- **PR #602 exact-head verification:** Tests [52626592655](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626592655), Verify [52626592577](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626592577), responsive review [52626592631](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626592631), exhaustive register [52626592600](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626592600) and artifacts [52626592671](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626592671) PASS.
- **Post-merge mainline verification:** Tests [52626921759](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921759), Verify [52626921636](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921636), Pages/live adversarial smoke [52626921681](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921681), responsive review [52626921633](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921633) and artifacts [52626921654](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921654) PASS. NIKL metadata-only inventory SKIPPED by policy.
- **Task ledger:** Native/Narrow capability comparison — DONE_VERIFIED; API profile selection and JSON schema — DONE_VERIFIED; CLI single/batch parity — DONE_VERIFIED; structural decomposition parity — DONE_VERIFIED; browser diagnostics parity — DONE_VERIFIED; exact-head Python/Browser/wheel verification — DONE_VERIFIED; PR #600/#602 merge and post-merge mainline checks — DONE_VERIFIED; independent acoustic/Narrow adjudication — BLOCKED / EVIDENCE-LIMITED; measured Ukrainian target accuracy — TODO / EVIDENCE-LIMITED.
- **Preserved boundaries:** no source-phonology rules, IPA gold, target mappings, benchmark inputs/scores, source licenses or repository settings changed. Narrow v36 source phonology remains partial/research-only; its selected target adapter status does not establish measured Ukrainian accuracy.
- **Local verification limitation:** a local repository checkout could not be established because the execution environment could not resolve github.com. All reported test results come from GitHub Actions on the exact branch head; no local test command is claimed.
- **Remaining acceptance:** no application-level Native/Narrow implementation or integration task remains open. The remaining blockers are independent Narrow source-phonology/audio adjudication, measured Ukrainian target accuracy, K-SPAN clean-source retrieval and owner-level main branch protection configuration.

---

## Prior verified checkpoint — 2026-12-29 K-SPAN and six-corpus reconciliation (before Native/Narrow functional-parity continuation)

- **Implementation/test head:** `1e0f5c4568f7f20d74b9da5b3128bbb398f1cafa` on `main`. This adds an exhaustive regression assertion for the official K-SPAN 2.1 Key→WorldBet Table 1; the source conversion code itself was not changed.
- **Audit baseline main:** `02f5ccd0fbd4611227b3dca72ddf006deffd5df8` (verified mainline baseline at start of the 2026-12-21 adapter audit; historical, not the current head).
- **Dependency integrity:** `package-lock.json` clean-install/dependency checks — DONE_VERIFIED on the verified release baseline; `requirements-ci` Python 3.11/3.12/3.13 lock checks — DONE_VERIFIED on the verified release baseline.
- **Narrow v36 target adapter:** `target_compatible=true` for the selected 57 IPA phones/sequences; 111 registry rows (83 `model-selected`, 28 `provisional`), with 36,811 cross-runtime IPA parity inputs. Source phonology remains `partial-research-only`.
- **Repository protection:** `main.protected: false`; `rulesets: none`. Required status checks remain owner-configured; no repository settings were changed.
- **Documentation commits in this continuation:** `8229d379f44573a73d905ac5e72756ba04cb5097` (roadmap), `983fd225e48793b2517a89156c6d70ffb5780829` (acceptance gates), `a2d33106b15b6d6249831e4093ebe0aa87082699` (docs index), `3439e581208656a844cc44e14c563a2d85af35f2` (repository structure), `9009b1c1ffc940b48c752257089d8c991a372daa`, `55b0b0d8a4edcd2b3b4f14ebe3aaa48acea16e1b`, `61388ef67fca7aab0b25da4bcc016bec98fcea77`, `6555f7bfcd8ffd426c6fdf768af2ae92609471e6`, `43d08a7aa9f071d463820dab593f7ca5368584a5`, `073f58b0d1823a191a6e6c04ed0991fe6d9520fe`, `ea3323445d3e85ecd6ec2872a9a43f965a610d53`, and `921eebf9491ee0bf5126ebbb73863741cac1b2a4`, `90a6c765eda739200818bf1eb7ac15eff85000b5` (audit summary), `d74c8a1235c831c473ea0fe012a7c49529f7e532` and `fe52a087962633d12652727af9f07806f666c707` (root README current-state and baseline corrections), `26757df71ee8c0d446a11d2be4d0d3c04f37bbfe` (K-SPAN mismatch-shape analysis), and `fe1885c3d667b4a2511fdd21018ae1fb551185a5` (acceptance wording correction), plus the final audit update. This audit continuation is the current canonical record; the master handoff remains unchanged because the repository instructions reserve it as a large historical document.
- **Documentation-only validation:** current docs head before this final audit note was `fe1885c3d667b4a2511fdd21018ae1fb551185a5`. Docs-only commits did not produce a new workflow run; the current-status test contract was therefore replayed against the live repository files through the GitHub API. All checks passed: current baseline labels and SHA in README/roadmap/acceptance/structure/audit, absence of stale parent SHA, docs-index DEC-2026-014 markers and Strict/Soft contract, Narrow `target_compatible=true` plus 111/83/28/36,811 inventory, dependency lock status, and unprotected-main/ruleset status. This manual check is not represented as a full CI rerun.
- **Latest multi-engine run:** [52607917376](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52607917376) had completed steps 1–22 successfully; step 23 (open Korean benchmark matrix: Seoul/K-SPAN/IPA-Dict) remained in progress when this audit note was updated. Optional ByT5/Charsiu jobs were skipped by policy.
- **Native/Narrow implementation:** DONE_VERIFIED on `ad03154`; profile-specific traces/mappings, typed Narrow alternatives and fail-closed status distinctions are preserved. Exact-head implementation workflows passed: Tests [52603426790](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52603426790), Verify [52603426639](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52603426639), Pages [52603426753](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52603426753), artifacts [52603426760](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52603426760), responsive review [52603426946](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52603426946); Browser suite 1,906/1,906.
- **K-SPAN source documentation:** DONE_VERIFIED. DataverseNO v2.1 landing page records 63,836 observations, 19 variables and CC0 1.0; the official `kspan_doc.pdf` (file ID 1009, MD5 `2bf63cc0704a2fe3b4c40445192af77f`) distinguishes `ModernKey`/`ConservativeKey` keystroke fields from `ModernPhon`/`ConservativePhon` WorldBet fields and defines the complete Table 1 mapping. Holliday et al. (2017) also states that both pronunciation tracks are rendered in WorldBet and a separate one-character segment encoding. Sources: [Dataverse dataset](https://dataverse.no/dataset.xhtml?persistentId=doi%3A10.18710%2FTWM79F), [official documentation file](https://dataverse.no/file.xhtml?fileId=1009&version=2.1), [Holliday et al. paper](https://jjholliday.github.io/files/Holliday%2C%20Turnbull%20%26%20Eychenne%202017%20%28BRM%29.pdf).
- **Mapping regression:** DONE_VERIFIED on test head `1e0f5c4`; the complete official Table 1 key sequence and WorldBet expansion are now asserted in `tests/test_korean_open_benchmarks.py`. Tests [52607917481](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52607917481), Verify [52607917348](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52607917348), Pages [52607917372](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52607917372), research artifacts [52607917552](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52607917552) and responsive review [52607917419](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52607917419) passed. Multi-engine diagnostic [52607917376](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52607917376) was pending at this record's creation.
- **K-SPAN source-data discrepancy:** PARTIAL / SOURCE-DATA-WARN. The pinned full join reports 22,843 Key→WorldBet disagreements (Modern 13,078; Conservative 9,765). The official mapping table is now verified; these mismatches therefore remain contradictory source-field values, not a missing mapping-table row. The loader continues to convert source WorldBet fields directly and records the Key fields as a cross-check. No row is rewritten. Acceptance requires source-author clarification or an independently verified source revision with row-level provenance.
- **Mismatch shape:** Modern signatures are `e>E` 10,458; `we>wE` 2,900; `y>wi` 1,007; `je>jE` 295. Conservative signatures are `e>E` 6,814; `7>wE` 2,673; `y>wi` 1,017; `we>wE` 156; `je>jE` 13. The paper describes modern neutralizations including /e~ɛ/→/e/, /y/→/wi/, /ø~we/→/we/ and related /je~jɛ/, /we~wɛ/ cases. The overlap suggests a representation-stage or convention mismatch between parallel fields, but does not identify which stored field should be preferred. This remains a hypothesis, not a correction; source-author clarification or independently adjudicated row-level provenance is still required. [Holliday et al. (2017)](https://jjholliday.github.io/files/Holliday%2C%20Turnbull%20%26%20Eychenne%202017%20%28BRM%29.pdf).
- **Six-corpus Narrow v36 benchmark:** DONE_VERIFIED as an aggregate sampled artifact. The completed [run 50690401140](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50690401140) contains `narrow-v36-six-corpus-summary.json` across UGTPHON (2,703 eligible), SIGMORPHON (999), Seoul SLR113 (1,000), K-SPAN Modern (1,000), K-SPAN Conservative (1,000) and IPA-Dict Korean (1,000). Reference-aware primary results: Seoul 306/966 Exact (31.68%), CER 25.60%; K-SPAN Modern 120/994 (12.07%), CER 24.26%; K-SPAN Conservative 135/993 (13.60%), CER 24.62%. Strict results: UGTPHON 197/2,702 (7.29%), CER 23.65%; SIGMORPHON 0/998, CER 22.88%; IPA-Dict 14/996 (1.41%), CER 23.47%. Reference layers are explicitly `not-independently-adjudicated-here`; these figures are corpus agreement under different reference contracts, not directly rank-comparable or speaker-level acoustic accuracy.
- **Source retrieval:** PARTIAL / BLOCKED_EXTERNAL_SOURCE for clean reruns. The Dataverse original-format API endpoint returned HTTP 403 in current retrieval attempts; the accessible default archival tabular representation could be read through the web retrieval layer but not obtained as byte-exact original CSV with its published MD5. The CI's canonical original-file retrieval has returned HTTP 403 and the institutional mirror failed DNS. No unverified alternate data was substituted. Existing source-pinned artifacts remain evidence for their recorded run.
- **Other research ledger:** independent Korean broad/narrow IPA/audio adjudication BLOCKED pending qualified reviewers and rights-cleared matched recordings or aligned annotations; Ukrainian target accuracy/reader evaluation TODO/EVIDENCE-LIMITED pending independent target references and held-out evaluation; required status checks on `main` BLOCKED pending owner configuration (no settings changed); ByT5/Charsiu and Vite chunk splitting DEFERRED.
- **Branch/PR reconciliation:** no open PRs at the preceding repository check; historical branches were left untouched. `main` remains the repository's documented integration branch.
- **Preserved boundaries:** IPA-first processing, source phonology, target registry, provenance and license boundaries; no source pronunciation, benchmark gold, target mapping or licensing status was fabricated or rewritten.

**Readiness:** software checks and the six-corpus sampled artifact are verified within their documented contracts. The project remains an evidence-scoped research implementation, not an independently phonetic-certified transcription standard. Research gold, Ukrainian target accuracy, clean source retrieval and branch-protection enforcement remain open.

---

# Current remediation status — methodology/adapter alignment (2026-12-21)

## Baseline and working branch

- **Audit baseline main:** `02f5ccd0fbd4611227b3dca72ddf006deffd5df8`.
- **Merged PR:** [#599](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/599), squash merge `045ecce9ab834bec78926a2e66d6c8dc7f13d3be` on `main`.
- **Scope:** align the public methodology and linked correspondence tables with the active shared/default and Narrow v36 IPA→Ukrainian adapters.
- **Adapter status:** `target_compatible=true` for 57 selected Narrow v36 phones/sequences (28 profile overrides + 29 inherited shared mappings); source phonology remains `partial-research-only`.
- **Preserved dependency gates:** `package-lock.json` clean-install/dependency checks — DONE_VERIFIED on the prior exact-main baseline; `requirements-ci` Python 3.11/3.12/3.13 lock checks — DONE_VERIFIED on the prior exact-main baseline.
- **Repository protection:** `main.protected=false`; no repository rulesets. Owner-level settings were not changed.

## Task ledger

| Task | Status | Evidence / acceptance |
|---|---|---|
| Shared/default [sʰ]→с' | DONE_VERIFIED on code head | Shared registry, generated Browser projection and Python/Browser expectations updated; provenance-specific tests added. |
| Worked example and coda rows | DONE_VERIFIED on code head | [il.k͈o]→ілкко; ㄳ [k̚]→к, ㄷ [t̚]→т, ㅄ [p̚]→п; methodology assertions added. |
| Fortition and affricates | DONE_VERIFIED on code head | Selected fortis targets кк, тт, пп, сс, чч; [t͡ɕ]→ч, [t͡ɕ͈]→чч, [t͡ɕʰ]→ч'. Doubling is not described as phonetic gemination. |
| [sʰ]/[ɕʰ] profile distinction | DONE_VERIFIED on code head | Shared [sʰ]→с', [ɕʰ]→ш; Narrow [sʰ]→с', [ɕʰ]→с'ь. |
| ㅎ, vowels and palatalization | DONE_VERIFIED on code head | ㅎ is scoped to the partial Narrow model; target approximations and vowel/profile statuses are explicit; palatalization is limited to licensed /i/-initial morphology. |
| Linked documentation | DONE_VERIFIED on code head | Native/Narrow printable tables, target-layer contract, evidence register, docs index, roadmap and master handoff updated. |
| Current paired benchmark section | DONE_VERIFIED | Current Broad/Phonemic/Narrow primary metrics for UGTPHON/SIGMORPHON are in §09; historical 11×6 matrix remains labelled historical; supplemental six-corpus block is explicit. |
| Regression and release gates | DONE_VERIFIED on verified code/test head | Exact-head Tests/Verify [50751768900](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50751768900) passed Python regression/data integrity, Browser release gate, generated-page verification, Playwright smoke and clean wheel installation, including the Native/shared [sʰ] distinction test. |
| Merge and deployment | DONE_VERIFIED | PR #599 merged as `045ecce9ab834bec78926a2e66d6c8dc7f13d3be`; post-merge Tests/Verify [50754210356](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210356), visual review [50754210350](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210350), research artifacts [50754210354](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210354) and Pages/live practical-mode smoke [50754210338](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210338) passed. |

## Preserved boundaries and remaining evidence limits

- Korean source-phonology engines were not broadened or rewritten in this documentation/adapter correction.
- IPA remains the sole target-adapter input; source IPA, modifiers, tie bars, trace IDs, provenance and selected/provisional states remain inspectable.
- Narrow v36 remains `partial-research-only`. Independent speaker/audio validation and independent Ukrainian target-accuracy measurement remain open; neither is a prerequisite for the declared adapter software acceptance.
- Current paired benchmark run [50690401140](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50690401140) completed core UGTPHON/SIGMORPHON comparisons. Its supplemental Seoul/K-SPAN/IPA-Dict Narrow matrix is `BLOCKED_EXTERNAL_SOURCE`: K-SPAN v2.1 canonical retrieval returns HTTP 403 and the institutional mirror fails DNS. No six-corpus scores were produced.
- Exact-head CI on code/test head `93ce225b8e944bd7286890ef10a77b96c5ef1227` passed Tests [50690401227](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50690401227), Verify [50690401122](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50690401122), responsive review [50690401144](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50690401144), multi-engine [50690401140](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50690401140), and research artifacts [50690401235](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50690401235). The newest benchmark-display/test edits require a final exact-head rerun.
- Local clone and npm/pytest execution remain unavailable because this environment cannot resolve `github.com`; hosted CI is the verification path.

**Readiness:** implementation is merged and deployed; exact-head software gates, post-merge Tests/Verify and live Pages practical-mode smoke passed. The current open-corpus diagnostic is still running; K-SPAN retrieval remains externally blocked in the prior completed run. No independent acoustic-accuracy or Ukrainian target-accuracy claim is made.
---

# Historical remediation status — comprehensive repository audit (2026-12-14; superseded)

## Baseline and working branch

- **Audit baseline main:** `c9f4327b239cc20836f0c6db34c6327f8924b13e`.
- **Working branch:** `audit/comprehensive-repository-correction-2026-12-14`; [PR #587](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/587), merged as `4806c0ba7f6d280ab76af115f5ece71d690ee628`.
- Previous mainline closeout PRs #584, #585 and #586 are merged. There were no open PRs or issues immediately before PR #587.
- GitHub branch metadata reports `protected: false` and `protection.enabled: false`; repository `rulesets: none`. Required status checks are not enforced. The settings change is owner-controlled and was not attempted.

## Current remediation ledger

| Task | Status | Evidence / acceptance |
|---|---|---|
| npm `package-lock.json`, clean installs, dependency audit and source-rights gate | DONE_VERIFIED | Mainline Tests/Verify/Pages passed; `npm run check:release` is the canonical gate. |
| Python `requirements-ci` lockfiles for 3.11/3.12/3.13 | DONE_VERIFIED | Runtime-specific lock freshness checks and `pip check` passed on the mainline baseline. |
| Python 3.11/3.12/3.13 locks and dependency consistency | DONE_VERIFIED | All three lock checks and `pip check` passed on mainline. |
| Narrow v36 target adapter | DONE_VERIFIED | DEC-2026-014; 57 selected phones/sequences covered by 28 profile overrides and 29 inherited mappings; 83 model-selected and 28 provisional registry rows. |
| Seoul corpus TextGrid inventory and Strict/Soft diagnostics | DONE_VERIFIED | 240/240 files parsed; 231,626 Hangul pairs and 231,625 phonemic-IPA pairs; no audio. |
| Current documentation and status ledger | DONE_VERIFIED | PR #587 reconciles stale baseline SHAs, run IDs, retired-mode requirements and DEC-2026-014 Narrow status; exact-head documentation tests passed. |
| Node 24 action runtime migration | DONE_VERIFIED | All 23 workflow files reviewed; remaining teacher-workflow artifact actions upgraded to v7; exact-head runtime-contract and workflow checks passed. |
| Wide methodology table accessibility | DONE_VERIFIED | 25 scrollable wrappers receive keyboard focus, accessible labels and a visible mobile scroll cue; rendered review passed at five widths. |
| Python distribution license metadata | DONE_VERIFIED | PEP 639 `LicenseRef` and LICENSE inclusion declared; exact-head and post-merge clean wheel metadata and installation checks passed. |
| MFA Hangul/Jamo external benchmark | DONE_VERIFIED | Post-merge run 49277173907 passed pinned UGTPHON/SIGMORPHON inference, CC BY 4.0 model-license checks, schema/denominator validation and aggregate artifact upload. |
| Core multi-engine benchmark | DONE_VERIFIED | Post-merge run 49277173990 passed core UGTPHON/SIGMORPHON comparisons, Browser parity and diagnostic exports; the separate six-corpus Narrow report is explicitly blocked. |
| Python pipeline extraction | PARTIAL | Structural, lexical, target-analysis, fallback, Narrow-reference and diagnostic modules exist; 676-line `pipeline.py` remains. |
| K-SPAN v2.1 six-corpus aggregate | BLOCKED_EXTERNAL_SOURCE | Official transfer HTTP 403; institutional mirror DNS failure. No substitute corpus or inferred scores. |
| Required status checks on main | BLOCKED — repository administration | `protected=false`, no rulesets; owner-level configuration required. |
| ByT5/Charsiu inference | DEFERRED | Disabled by workflow policy. |
| Vite chunk splitting | DEFERRED | Performance measurements do not justify a split-point change. |

## Exact-head verification — audit branch 2026-12-14

**Verified code/test head:** `91ad7979b7c9806d3ba90293ef243d9eeee50165` (14 commits ahead, 0 behind the audit baseline `c9f4327b239cc20836f0c6db34c6327f8924b13e`); PR #587).

**Documentation closeout head:** `45d0e3578ebdf8fcfaac249a6d02d351a961f306` (docs-only updates to the canonical registers). Exact-head Tests [49276035541](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49276035541), Verify [49276035404](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49276035404), rendered review [49276035587](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49276035587) and Narrow Exact/CER [49276035401](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49276035401) passed on this documentation head; the source-code tree is unchanged from the verified code/test head above.

- Tests [49274850084](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49274850084) — **PASS**: 1,887/1,887 Browser tests; Python 3.11, 3.12 and 3.13; all three Python lock-freshness checks; clean wheel; teacher-corpus audit.
- Verify [49274850083](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49274850083) — **PASS**: canonical `npm run check:release`, Python regression/data integrity and clean wheel. The conditional NIKL metadata-only job was **SKIPPED**, not passed.
- Editorial visual review [49274850062](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49274850062) — **PASS**: rendered review at 1440, 1024, 768, 390 and 320 px; practical mode, Native and Narrow v36 profiles, and Strict/Soft choices. The methodology review confirms keyboard-focusable, labelled horizontal-scroll wrappers and visible mobile scroll cues; the 320 px document remains 320 px wide while wide tables scroll inside their wrappers. Screenshot artifact: 16745085343; performance baseline artifact: 16743059423.
- Narrow IPA primary Exact/CER [49274850123](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49274850123) — **PASS**.
- Browser G2P [49274850057](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49274850057), optional g2pK [49274850156](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49274850156), research morphology smoke [49274850259](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49274850259), teacher-corpus split audit [49274850095](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49274850095), research artifacts [49274850110](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49274850110), exhaustive case-register extraction [49274850085](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49274850085), scratch-teacher training [49274850066](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49274850066), and the three-seed neural teacher portfolio [49274850036](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49274850036) — **PASS**.
- Multi-engine diagnostic [49274414815](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49274414815) — **PASS** on earlier PR head `12a76c135e426548d208e41a19ea22997b608844`; the later exact-code-head rerun [49274850073](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49274850073) also passed. Post-merge mainline multi-engine [49277173990](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173990) passed its core comparisons and artifact generation; the supplemental six-corpus Narrow matrix remains `BLOCKED_EXTERNAL_SOURCE`.
- ByT5, CharsiuG2P and NIKL metadata-only jobs were skipped by their configured conditions/policy. No scores or source inventory are inferred from those skips.

The Node 24 migration audit covered all 23 workflow files. The new regression test surfaced one remaining `upload-artifact@v4` reference in the teacher-portfolio workflow; a full workflow scan found a second in the teacher-training workflow. Both were upgraded to `v7`. The runtime-contract test now checks scoped action identifiers, Pages configuration and MFA setup.

## Post-merge verification — main 2026-12-14

**PR #587 merge commit:** `4806c0ba7f6d280ab76af115f5ece71d690ee628`; it was squash-merged into `main`; no open PRs or issues remained at this closeout checkpoint.

- Tests [49277173977](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173977) — **PASS**: 1,887/1,887 browser tests; Python 3.11, 3.12 and 3.13; all runtime lock checks; clean wheel; teacher-corpus audit.
- Verify [49277173846](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173846) — **PASS**: browser release gate, Python regression/data integrity and clean wheel. NIKL metadata-only remained **SKIPPED** by policy.
- GitHub Pages [49277173878](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173878) — **PASS**: production deployment, public index/methodology/linked-document HTTP smoke and live browser smoke. The live browser exercised a 1,443-character Korean input, produced a 2,982-character inline candidate and 3,714-character IPA output, and passed Hanja chunk loading, result announcement, mode disclosure, clipboard-denial fallback, 390/320 px trace labels and methodology navigation.
- Editorial visual review [49277173876](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173876) — **PASS** at 1440, 1024, 768, 390 and 320 px.
- Narrow IPA Exact/CER [49277173920](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173920), Seoul corpus preflight [49277173909](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173909) and master/research artifact generation [49277173910](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173910) — **PASS**.
- Multi-engine diagnostic [49277173990](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173990) — **PASS** for core UGTPHON/SIGMORPHON comparisons, mismatch/review exports, Browser parity, normalization diagnostics and artifact upload. Its supplemental Seoul/K-SPAN/IPA-Dict six-corpus Narrow report explicitly remains **BLOCKED_EXTERNAL_SOURCE**: K-SPAN v2.1 canonical endpoints returned HTTP 403 and the institutional mirror failed DNS. The status artifact records that no six-corpus Narrow scores were produced.
- MFA Hangul/Jamo benchmark [49277173907](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173907) — **PASS**: pinned UGTPHON and SIGMORPHON inputs, CC BY 4.0 model-license checks, report-schema/denominator validation, fail-closed phone adapters and aggregate report upload. Artifact: 16747945449.
- ByT5 and CharsiuG2P inference remained **SKIPPED** by policy; NIKL metadata-only inventory remained **SKIPPED**. None is counted as passed.

The Pages deployment no longer reports the Node 20-era action-runtime warning. One separate upstream Node deprecation warning remains for `punycode` (`DEP0040`); it did not affect deployment or live smoke. The repository's `main` branch still reports `protected=false` with no rulesets; configuring required status checks remains an owner-level settings task.

## Latest verified mainline baseline at audit start

- Tests [49240074346](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49240074346) — PASS on main baseline: Browser suite, Python 3.11–3.13, lock freshness, clean wheel and teacher-corpus audit.
- Verify [49240074318](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49240074318) — PASS: browser release gate, Python regression/data integrity and clean wheel; NIKL metadata-only job SKIPPED by policy.
- Pages [49240074337](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49240074337) — PASS: production deploy, public-page smoke and live browser smoke.
- Responsive review [49240074326](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49240074326) — PASS at the time; this audit adds a separate visible/keyboard table-scroll affordance.
- Research artifacts [49240074245](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49240074245) — PASS.
- Seoul corpus benchmark [49238905227](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49238905227), artifact 16728542303 — PASS: 240/240 TextGrid files parsed; 231,626 Hangul pairs and 231,625 phonemic-IPA pairs; Strict source-resolved coverage 97.037%; Soft candidate availability 100% while source-resolved scoring coverage remains 97.037%. Corpus-specific diagnostic only.

## Current acceptance policy

The Narrow v36 target adapter is accepted under the project's internal criteria: traceable project decisions, stable mapping IDs and provenance, explicit statuses, finite selected-inventory coverage, selected/provisional separation, exact profile/version/level guards, generated-data integrity, Python/Browser parity, regression tests and fail-closed handling. `target_compatible=true` covers only the declared 57 selected IPA phones/sequences; the source-phonology profile remains `partial-research-only`. No quantitative Ukrainian target-accuracy claim is made.

**Readiness:** PR #587 is merged and deployed. Post-merge Tests, Verify, Pages/live-browser smoke, visual review, Narrow Exact/CER, core multi-engine and MFA gates passed. The software release is verified; the supplemental six-corpus matrix remains externally blocked, and the language engine remains an evidence-scoped research implementation.


## Prior exact-head verification observed (before PR #584 and #585)

Prior fully verified PR code/test head: `24888c0cdc39ca5eccbb8f1116d6510c5ffd686f`.

- Tests [49167467922](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467922) — PASS: browser tests/build; Python 3.11, 3.12 and 3.13; three Python lock freshness checks; clean wheel; teacher-corpus audit.
- Verify [49167467862](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467862) — PASS: complete browser release gate, Python regression/data integrity and clean wheel. The conditional NIKL metadata-only step was SKIPPED.
- Rendered desktop/tablet/mobile review with performance baseline [49167467955](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467955) — PASS.
- Browser G2P [49167467817](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467817), Narrow Exact/CER [49167467930](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467930), paired Native-vs-g2pK [49167467861](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467861), morphology consensus [49167467869](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467869), UGTPHON [49167467911](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467911), research morphology smoke [49167467902](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467902), optional g2pK [49167467872](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467872), teacher corpus [49167467871](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467871), holdout integrity [49167467860](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467860), NIKL local inventory [49167467898](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467898), research artifacts [49167467849](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467849), scratch teacher training [49167467837](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467837), and test-case register [49167467830](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467830) — PASS.
- Korean G2P neural teacher seed portfolio [49167467951](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467951) was still running; multi-engine diagnostic [49167467952](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467952) was pending at this checkpoint. Neither is a required release gate.
- Charsiu queue [49167467917](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467917) was SKIPPED by its configured condition; not counted as a pass.
- The new current-status documentation contract passed as part of Tests. Its test-first RED run [49162854542](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49162854542) correctly exposed the stale current summaries before they were reconciled.
- No local shell commands are claimed; this session used the GitHub connector. CI results above are the actual verification evidence.

## Acceptance policy

The Narrow v36 target adapter is accepted under the project's internal criteria: traceable project decisions, mapping IDs and provenance, explicit statuses, finite selected-inventory coverage, selected/provisional separation, exact profile/version/level guard, generated-data integrity, Python/Browser parity, regression tests and fail-closed handling. `target_compatible=true` records complete target-adapter coverage for the 57 selected IPA phones/sequences; the source-phonology profile remains `partial-research-only`. No quantitative target-accuracy claim is made.

**Historical readiness at the 2026-12-13 checkpoint:** PR #576 was open at that time and was subsequently merged before the 2026-12-14 mainline closeout. The current branch-protection state is recorded at the top of this audit.

The current task ledger and acceptance policy above govern this continuation. Older dated sections below are retained as historical audit snapshots.

---

Final remediation status — 2026-12-13

# Superseded remediation snapshot — 2026-12-13 (before lockfiles and Narrow adapter enablement)

This is a superseded 2026-12-13 snapshot. Its PR and readiness states are historical; the current status record is at the top of this file.

## Branch and PR

- Baseline `main`: `9064f3b536a826039f3a19b568ed9104a60d3e26`.
- Working branch: `fix/repository-technical-debt-2026-12-13`.
- PR #576: open, unmerged.
- Implementation head before this documentation update: `e5cb19c2d029676b9fe90cb7bd5bda6cbb49ac53`.

## Remediation outcomes

| Finding | Priority | Outcome |
|---|---|---|
| Pages deployment omitted rights and generated IPA-data release gates | P1 | **FIXED** — Pages and Verify now invoke canonical `npm run check:release` |
| No explicit high-severity npm dependency audit | P1 | **FIXED** — audit added; detected Vite 8.3.1 advisories; upgraded to 8.4.2; exact-head verification pending |
| Python dependency graph not checked for conflicts | P2 | **FIXED** — `pip check` added to test, Verify and deployment workflows; passed on run 49110518475 |
| First-party GitHub Actions on Node 20 | P2 | **PARTIAL at this snapshot** — checkout/setup-node/setup-python were upgraded; Pages and artifact actions still used older majors and emitted a Node 20 runtime warning in the 2026-12-14 Pages run. The comprehensive audit migrates the remaining actions. |
| Release workflow wiring lacked regression guard | P2 | **FIXED** — new Node test asserts release gate commands, deploy/Verify wiring, pip checks and action major versions; included in 1,874 passing Node tests |
| Architecture docs mixed practical, Python and research engine boundaries | P2 | **FIXED** — rewritten architecture and requirements documents |
| Python API mixed-script contract unclear | P2 | **FIXED** — documented current Hangul-plus-whitespace restriction and browser preservation difference |
| g2pK fixture notes falsely implied NIKL runtime correction | P2 | **FIXED** — corrected metadata, Python and browser tests; no phonetic output changed |
| Narrow v36 count and morphology/profile terminology stale | P2 | **FIXED** — DEC-2026-013 records 111 overlay rows (83 model-selected, 28 provisional), 29 inherited shared mappings, and separates Strict/Soft from Native/Narrow |
| npm lockfile missing | P2 | **BLOCKED** — requires genuine npm-resolved lock and clean `npm ci`; no fabricated lock |
| Python lock/constraints missing | P2 | **BLOCKED** — requires resolved, cross-version compatible environment |
| Main branch required checks disabled | P1/P2 | **BLOCKED / owner setting** — branch protection is external/read-only in this session |
| Python pipeline monolith | P2 | **DEFERRED** — staged extraction requires full local parity run |
| Vite chunks exceed 500 KB | P3 | **TODO** — collect mobile/network metrics before optimizing |
| JS/Python g2pK differences | P2 | **Evidence-limited** — surface differences explicit; no IPA gold supports silent alignment |
| Independent IPA/Ukrainian target gold absent | Research blocker | **BLOCKED** — Narrow v36 remains research-only |

## Verified evidence

- Browser tests: 1,874 pass, 0 fail — run 49110600207.
- Python regression and clean wheel installation: pass — run 49110518475.
- `python -m pip check`: pass, no broken requirements — run 49110518475.
- Browser G2P integration: pass — run 49110600207.
- Narrow IPA Exact/CER: pass — run 49110327580.
- Teacher corpus split audit: pass — run 49110416328.
- Master/research artifact generation: pass — run 49110416246.
- npm audit on Vite 8.3.1: high-severity failure; package upgraded to 8.4.2. The exact-head re-run is still queued and must be checked before claiming release-gate success.

The software prototype remains deployed, but final-head release verification is pending. Linguistic production certification remains blocked by independent evidence, regardless of software CI.


---


Technical-debt audit continuation — 2026-12-13

# Technical-debt audit continuation — 2026-12-13

This continuation supersedes stale status statements in older audit entries where they describe current repository state. Historical entries are retained as provenance.

## Baseline

- Default branch at audit start: `main`, commit `9064f3b536a826039f3a19b568ed9104a60d3e26`.
- Implementation branch: `fix/repository-technical-debt-2026-12-13`.
- Open PRs at baseline: none. Open issues at baseline: none.
- This change set intentionally preserves the Korean phonology, IPA inventories, Ukrainian target mappings, corpora and licensing decisions.

## Findings and disposition

| Finding | Priority | Current disposition |
|---|---|---|
| Pages deployment did not invoke source-rights and generated IPA target-data gates | MUST_FIX | Fixed in branch: Pages calls `npm run check:release`; exact-head CI still required |
| Main branch has no required status checks | SHOULD_FIX | BLOCKED: external branch-protection setting; not changed from this repository-editing session |
| First-party workflow actions emitted Node 20 deprecation warnings | SHOULD_FIX | Updated all 23 workflow files to current Node 24-compatible major versions; exact-head CI required |
| Public architecture documentation conflated morphology modes and IPA profiles | SHOULD_FIX | Corrected: Strict/Soft are active morphology policies; Native/Narrow are IPA profiles |
| Python mixed-script input behavior was unclear | SHOULD_FIX | Documented current API restriction and difference from browser preservation |
| g2pK cross-runtime fixture notes incorrectly claimed runtime NIKL corrections | SHOULD_FIX | Corrected fixture metadata and added regression assertions; no pronunciation engine was silently changed |
| Narrow v36 mapping count was stale in historical decision record | SHOULD_FIX | Appended DEC-2026-013 with current registry count; old entries retained as history |
| No npm lockfile; CI uses `npm install` | SHOULD_FIX | BLOCKED pending real npm resolver/registry environment; do not synthesize lock data |
| Python dependency ranges are not locked | SHOULD_FIX | BLOCKED pending resolved clean environment; no fabricated transitive versions |
| Python pipeline is a 2,426-line module | SHOULD_FIX | DEFERRED; refactor needs a staged extraction with full local parity suite |
| Main and Hanja Vite chunks exceed 500 KB | NICE_TO_HAVE | TODO pending mobile/network performance baseline; bundle warning alone is not proof of user-visible slowness |
| Two known JS/Python g2pK surface mismatches | SHOULD_FIX | Evidence-limited: differences are explicitly recorded; linguistic alignment blocked on independent IPA/surface adjudication |
| Independent Narrow IPA / Ukrainian target gold absent | Research blocker | BLOCKED; production allowlist remains empty and Narrow v36 remains research-only |

## Acceptance gates for this continuation

1. Pages exact-head run passes the complete `npm run check:release` gate before upload and deployed smoke tests pass.
2. Verify exact-head run passes browser tests, Python tests, clean wheel install and generated-data consistency.
3. The new g2pK regression test passes and all 20 fixture rows retain `ipaGoldStatus=not_independently_adjudicated`.
4. Workflow syntax is accepted and all 23 updated workflow files run under the current GitHub-hosted runner.
5. Current documentation distinguishes the browser practical path, Python g2pK path and evidence-gated research path.
6. No unsupported accuracy or production-readiness claim is introduced.

## Release/readiness assessment

The repository remains a deployed research prototype. Passing software CI does not establish independent phonetic accuracy or Ukrainian target validity. This continuation does not make the project production-certified. Remaining evidence blockers are listed above and in the master handoff.


---

# Inline Native/Narrow tables — 2026-12-11 (DONE_VERIFIED; published)

- **Published base before this change:** `main` at `ccc8567c58c826ac91bf4b9da1a13a21edcbf53f` (PR #562).
- **PR #563:** merged successfully on 2026-12-11 at 06:46:51 UTC: https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/563
- **Final merge commit:** `c30c355548231dfae111f5198f2ccf33aeaa684d` — squash merge of the inline-table methodology follow-up.
- **Public page:** `system.html` now has 15 ordered sections, five TOC groups and 15 in-page links. Expandable inline reference sections contain 80 Native data rows and 136 Narrow v36 data rows. Programmatic source-to-page comparison found exact cell-for-cell parity with the maintained Markdown tables: zero mismatches. Markdown copies remain printable appendices; CSV/JSON remain runtime sources of truth.
- **Accessibility:** native `details/summary` disclosures have a 44px minimum touch target, visible keyboard focus, and responsive table layout. The initial rendered review caught a 28px summary at tablet width; CSS was corrected and the final desktop/laptop/tablet/390px/320px rendered review passed.
- **Bibliography correction:** the publisher page for “우크라이나 중급 학습자의 한국어 단순모음 발음분석” explicitly lists DOI `10.25022/RSKLE.2021.14.113`, 2021-02, issue 14, pp. 133–168 and the printed English title spelling “Ukraninian”. The repository source register and methodology use `.113`, mark the publisher spelling [sic], and record the Korean title. Undermind workspace metadata still returns `.133`; the publisher page is the bibliographic authority. Publisher record: https://scholar.kyobobook.co.kr/article/detail/4010028143470.
- **TDD:** inline-table tests were observed RED before the page implementation (14 rather than 15 sections/links and absent table blocks). The DOI consistency test was observed RED against the old `.133` record. Both were corrected and all final checks passed.
- **Final main-commit verification:**
  - Push Verify [48731002919](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48731002919) — PASS: Python regression/data integrity, Browser regression/build, clean wheel. NIKL metadata-only inventory — SKIPPED by policy.
  - Tests matrix [48731002827](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48731002827) — PASS: Python 3.11/3.12/3.13, Browser, teacher-corpus audit and clean wheel.
  - Editorial rendered review [48731002830](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48731002830) — PASS: desktop, laptop, tablet, 390px mobile and 320px narrow mobile.
  - Master/research artifacts [48731002878](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48731002878) — PASS.
  - GitHub Pages deployment [48731002901](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48731002901) — PASS: Python 3.11/3.12/3.13, browser tests, static build, Pages deploy, deployed-page smoke test, and live Playwright smoke using an adversarial Korean passage.
  - Multi-engine diagnostic benchmark [48731002914](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48731002914) — still running at handoff time; auxiliary comparative models skipped by workflow policy. This is not an acceptance gate for the documentation-only change.
- **Scope:** no runtime pronunciation rules, IPA profiles, target mapping values, production allowlist, deployment settings or license decisions changed. Narrow v36 remains `target_compatible=false`; no measured Ukrainian target-accuracy claim is made.
- **Readiness:** the public methodology and inline tables are deployed. The repository remains a research prototype, not production-certified.

---

---

# Self-contained methodology expansion — 2026-12-10 (DONE_VERIFIED)

- **Starting default branch:** `main` at `a3bc1d8726c44efcbb28623a1ff6a2c5c6f3403b`.
- **Working branch / tested head:** `docs/self-contained-korean-ukrainian-methodology-2026-12-10` at `47a6645d94f22ea1ea9732a6e1dfeef99bfc176b` (exact head for the completed CI runs listed below).
- **PR:** [#562](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/562), documentation-only integration; no runtime IPA or mapping changes.
- **Public methodology:** `system.html` now has 14 ordered content sections and five TOC groups / 14 in-page links. It explains the distinction between transcription and transliteration; Hangul's 19×21×28 = 11,172 compositional blocks; Korean segment categories; coda neutralization, liaison, nasalization, liquidization, palatalization, fortition, aspiration, ㅎ interactions and ㄴ insertion; IPA notation; Ukrainian correspondences and feature losses; profile/status policy; worked examples; prosodic and morphology scope; and what software tests do and do not establish.
- **Evidence:** added DOI-linked references for the Korean stop acoustic study (Cho, Jun & Ladefoged, 2002) and Korean/Ukrainian learner-vowel study (Lee & Park, 2021) to `research/SOURCE-REGISTER.csv`. Both entries are citation-only, have all 12 CSV fields, and state their limits. Existing Shim, Kang/Kong, Vakulenko and Ishchenko entries are reused. The official NIKL `표준 발음법` is linked for normative rule checking.
- **Task ledger:** public method — DONE_VERIFIED; source-register entries and CSV integrity — DONE_VERIFIED; regression assertions — DONE_VERIFIED; rendered responsive review — DONE_VERIFIED; runtime mapping changes — DEFERRED (not needed for this documentation task).
- **Exact-head CI on `47a6645d94f22ea1ea9732a6e1dfeef99bfc176b`:**
  - Push Verify [48658303246](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48658303246) — PASS (Python regression, browser regression/build, clean wheel); NIKL metadata-only inventory — SKIPPED by policy.
  - PR Verify [48658313741](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48658313741) — PASS (same gates); NIKL metadata-only inventory — SKIPPED by policy.
  - Tests matrix [48658313592](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48658313592) — PASS: Python 3.11/3.12/3.13, Browser tests 1,849/1,849, teacher-corpus audit, clean wheel.
  - Browser G2P integration [48658313799](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48658313799) — PASS.
  - Editorial visual review [48658313559](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48658313559) — PASS across desktop, laptop, tablet, mobile 390px and narrow mobile 320px.
  - Master/research artifact generation [48658313761](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48658313761) — PASS.
  - Exhaustive test-case register extraction [48658314019](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48658314019) — PASS.
  - Multi-engine diagnostic benchmark [48658313801](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48658313801) — pending/not an acceptance gate for this documentation-only change; no runtime behavior was changed.
- **Additional review:** Academic Writing Toolkit paragraph-logic review reported no issues. GitHub repository checkout was unavailable locally because DNS could not resolve `github.com`; all relevant suites were instead executed by GitHub Actions on the exact branch head.
- **PR/branch reconciliation:** #556 remains untouched because its older 103-row Narrow overlay is superseded by the current 111-row mainline registry; #532, #522, #520, #515, #507, #506 and #505 remain separate research/benchmark work and were not needed or merged.
- **Deployment boundary:** this branch has passed verification, but GitHub Pages publishes from `main`; the live site is not updated until PR #562 is merged. No deployment settings or release configuration were changed.
- **Readiness:** the documentation change is software-verified. The project remains a research prototype, not production-certified: Narrow v36 remains `target_compatible=false`, the production allowlist remains empty, and no measured Ukrainian target-accuracy claim is made.

---

---

# Current repository audit addendum — Native and Narrow correspondence tables (2026-12-10)

This addendum is the current audit authority for the correspondence-table task. Earlier dated audit snapshots remain archived; the active task acceptance criteria are the current mapping registries, explicit project decisions, provenance, fail-closed behavior, regression coverage and Python/Browser parity.

- **Starting main:** `16443d098785e4090a19c194957759b30258deab`.
- **Working branch:** `docs/native-narrow-complete-correspondence-tables-2026-12-10`.
- **PR:** [#558](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/558), open and unmerged.
- **Native deliverable:** all 19 onsets, 21 vowels and 27 non-empty codas, context-conditioned voiced variants and target distinctions.
- **Narrow deliverable:** corresponding full onset/vowel/coda tables plus context-conditioned narrow phones, ㅎ allophones, quality diacritics, selected IPA sequences and provisional candidates.
- **Syllable coverage explanation:** 19×21×28 = 11,172 modern Hangul blocks are represented compositionally, not as direct grapheme substitutions.
- **Navigation:** both tables are linked from the public methodology, user guide, documentation index and root README.
- **Runtime unchanged:** shared/default map remains 53 overrides (47 model-selected, 6 provisional); Narrow overlay remains 111 rows (83 model-selected, 28 provisional). The 57 selected Narrow phones/sequences use 28 profile-specific plus 29 inherited mappings.
- **Verification:** tests, Python 3.11/3.12/3.13, clean wheel, Browser G2P, artifact generation and rendered desktop/tablet/mobile review passed. Verify [48572986874](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48572986874) passed on code/test SHA `0fe104a23241107ef285146ef8ad6fc6ad4c1889`: 1,847/1,847 Browser tests, Python regression/data integrity, clean wheel, generated target-data check, build and page verification. NIKL metadata-only inventory SKIPPED by policy. Subsequent PR commits after the verified code/test SHA update only audit/handoff wording; no runtime or test code changed.
- **No merge or release:** PR #558 remains open; no runtime source or data registry was changed.

---

# Historical repository audit — 2026-12-10 (superseded by the correspondence-table addendum above)

## Scope and baseline

Audited `main`, recent commits, open PRs, repository guidance, public HTML, runtime mode selectors, IPA→Ukrainian renderer, target registries, user guide, methodology archive, acceptance gates, test contracts and relevant CI workflows.

- **Baseline at start:** `4e694573f93e2e8e7c935375b1ab3cbc62e20b70`.
- **Implementation/documentation checkpoint:** `0b7057e45e8a06d2e7ac168009b2891de50641ee` on `main`.
- **Mainline policy:** `main` remains the sole integration branch; no force-push, branch deletion or blind PR merge.

## Findings and completed reconciliation

- The former `system.html` contained approximately 86,000 characters / 608 lines and mixed the user guide with old benchmark, CI, PR and research history. It has been replaced by six concise user-oriented modules and four navigation groups.
- Current modes are practical browser g2pK and detailed Native broad v2 / Narrow v36. Strict and Soft are the only active morphology policies; legacy Super-soft and practical values are not current.
- The current pipeline is Korean orthography → supported structural/morphological analysis → Korean surface IPA → IPA target adapter → Ukrainian practical orthography.
- The Narrow v36 target overlay has 111 rows (83 model-selected, 28 provisional); 57 selected units are covered by 28 Narrow-specific overrides and 29 inherited shared mappings. The Browser may show an IPA-derived research candidate, but `target_compatible=false` and the production allowlist is empty.
- The shared/default IPA override registry has 53 rows (47 model-selected, 6 provisional).
- The public method explicitly explains affricates `дз/дж`, the distinction `г/ґ/х`, aspiration notation, fortisness and selected vowel approximations. It identifies project-defined mappings and their scope.
- Detailed benchmark history, stress tests, source registries and corpus artifacts remain preserved outside the public method.

## Task ledger

| Task | Status | Evidence |
|---|---|---|
| New concise public methodology | DONE_VERIFIED | `system.html`, six sections / four TOC groups |
| Current user guide and documentation navigation | DONE_VERIFIED | `docs/WEB-SERVICE-USER-GUIDE.md`, `docs/README.md`, root README |
| Target adapter status and historical-snapshot reconciliation | DONE_VERIFIED | `docs/ukrainian-target-layer.md`, dated Native/Narrow contract update |
| Master benchmark matrix and audit register update | DONE_VERIFIED | `docs/coverage-matrix.md`, `docs/final-audit.md`, this audit |
| Research roadmap / acceptance status | DONE_VERIFIED | `research/ROADMAP.md`, `research/ACCEPTANCE-GATES.md`, `research/MASTER-DIRECTIVE.md` |
| Browser/Node, Python, wheel, build and rendered visual verification | DONE_VERIFIED | Runs below |
| Independent Korean Narrow IPA/audio gold | BLOCKED | No independently adjudicated, speaker-/dialect-/style-matched gold set |
| Independent Ukrainian target gold / blind native-reader evaluation | BLOCKED | No versioned target gold set or independent target-language adjudication |
| Narrow production certification | BLOCKED | Production allowlist remains empty; `target_compatible=false` |

## Open PR disposition

- **#556** remains open and unmerged. Its branch contains an older 105-row Narrow overlay; main has the expanded 111-row registry and later renderer/tests. The useful adapter work is present on main; merging the stale branch would risk regression. Branch left intact.
- **#532** remains a draft evidence audit for gold-side IPA alternatives; not part of this user-methodology change.
- **#522** remains a draft surface-phonemic transducer research branch; not part of this user-methodology change.
- No branch was deleted or force-pushed.

## Exact verification checkpoint

On `0b7057e45e8a06d2e7ac168009b2891de50641ee`:

- Tests workflow [48565493728](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48565493728): **PASS** — Node test suite 1,846/1,846; Python 3.11, 3.12 and 3.13; clean wheel; teacher-corpus audit.
- Verify workflow [48565494110](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48565494110): **PASS** — Browser regression/build, Python regression/data integrity and clean wheel. Official NIKL metadata-only inventory was **SKIPPED by policy**, not passed.
- Rendered editorial review [48565493877](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48565493877): **PASS** — desktop, tablet and mobile.
- Master table / research artifacts [48565493956](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48565493956): **PASS**.
- Pages deployment [48565493942](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48565493942): browser tests/build and Python 3.11/3.12/3.13 had passed; artifact upload/deployment was still running at the time of this audit entry. Final live-smoke result is added in the current handoff.

**Readiness:** software-verified research prototype; production-profile compatibility remains disabled for Narrow under the current runtime contract.

---

## 2026-12-08 — five-stage symmetric all-engine normalization diagnostic (PARTIAL)

PR [#544](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/544) adds a diagnostic replay of the five cumulative symmetric normalization stages across the six source-IPA benchmark tracks and all eleven engine identities. The generator validates each engine's occurrence ledger against a shared track identity, checks the Narrow v36 primary output ledger against the same cohort (including row ID when supplied), counts abstentions against the eligible denominator, and asserts monotonic Exact counts between stages. The artifact is aggregate-only.

The diagnostic is intentionally not production Alternative-aware Exact: it uses source-listed comma-separated gold alternatives (including the prepared SIGMORPHON optional-length variants and IPA-Dict source alternatives) but excludes profile-specific phonological crosswalks, Narrow Type 1 allowances and output-set oracle candidates. It must not be used to rank engines or imply that lossy stages preserve phonetic distinctions.

**Verification at this checkpoint:** initial run [47933177289](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47933177289) passed its adapter tests and early pinned-engine/Browser steps but was still running the open-corpus benchmark step; it had not reached Narrow six-corpus scoring, five-matrix generation or artifact upload. Current-head matrix run [47936320046](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47936320046) is pending behind that active run. Latest code SHA before these documentation-only updates: `4ec5d554a7c1424d6e49a1b182aa904b7228dac6`. Supporting Verify/register runs passed on `086f553`; latest-head Verify and register checks were still running. Earlier queued attempts were cancelled and produced no evidence.

**Task ledger:** DONE_VERIFIED — generator implementation, focused test suite (3/3 in CI), aggregate-only output design, occurrence/cohort validation and workflow-level 330-cell/monotonicity assertions. PARTIAL — all five real-corpus matrices and artifact inspection. BLOCKED only if the six-corpus CI run reports an external corpus/source dependency unavailable; no such blocker has yet been confirmed. The existing production Alternative-aware 11×6 matrix remains unchanged and already verified separately. PR #544 remains Draft/Open; no merge, release or branch deletion was performed.

**Acceptance criterion:** a successful current-head benchmark artifact with exactly five matrices × eleven engines × six tracks, 330 populated cells, correct source-alternative matching, exact eligible/scored/abstention counts, monotonic Exact numerators, and no raw IPA/gold/occurrence ledger in the uploaded artifact. Until then the five-matrix deliverable remains PARTIAL.

---

## 2026-12-07 correction — prediction-only ignorable diacritics; historical score comparability

**Status: DONE_VERIFIED — exact-head 11×6 matrix regenerated, downloaded, hashed and compared against both the previous normalized artifact and pre-change baseline.** Exact-head matrix workflow [47853915868](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915868) succeeded on scoring-code head `195c6ab5df0fb70a6f21110e3c91f2e216e33823`; artifact `16078073276`, SHA-256 `d167d00663058c33f6044c1ef37ad6db3bcd49303f3d10402500361faa7c798d`. Exact-head Verify [47853915876](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915876) and exhaustive register extraction [47853915860](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915860) succeeded.

- The reference-aware scorer removes only U+031D, U+0339, U+031E and U+0320 from captured predictions for all 11 engine identities. Gold is never normalized; the gold path explicitly sets `normalizePredictionQualityDiacritics: false`.
- All other combining marks, vowel length, aspiration, fortisness, unreleased-stop detail, tone and segmental contrasts remain significant. Other Narrow Type 1 allowances remain Narrow-only.
- The dot contract is unchanged: remove U+002E only from Native/Narrow predictions; external predictions and every gold dot remain intact.
- Historical Native Broad 52.7387% is not comparable. At commit `a4aa821b1cc16b1fa755a34f3d2c89e624538401`, `normalize_ipa()` always removed the selected diacritics, tie bars and dots; `_gold_variants()` called the same function on gold, erasing gold-side distinctions. Do not call the current 3.33% a 15× engine regression.
- Exact-head matrix workflow [47853915868](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915868): **SUCCESS**; artifact `multi-engine-korean-ipa-diagnostic`, ID `16078073276`, SHA-256 `d167d00663058c33f6044c1ef37ad6db3bcd49303f3d10402500361faa7c798d`. The authoritative report contains 66 cells and the `prediction-only-vowel-quality-diacritics-v1` contract.
- Exact-head Verify [47853915876](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915876): **SUCCESS** on the same scoring-code SHA as the matrix workflow. Official NIKL metadata-only inventory remains skipped by policy.
- Artifact comparison: exact-head artifact `16078073276` reproduces all six reference-aware matrices in artifact `16075370583` exactly. Against pre-change artifact `16014754320`, only Narrow SIGMORPHON Exact (+1), Narrow Seoul Exact (−14), and Narrow K-SPAN Conservative CER (−0.0106 pp) differ; the other 63 cells have unchanged headline metrics.
- Implementation and report are on Draft PR [#543](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/543), stacked on PR #542. No merge or release was performed.

---
---

## 2026-12-07 correction — full-cohort Exact denominator

The first reader-facing 11×6 table incorrectly displayed `exact_match_rate` (matches divided by outputs successfully scored). That omitted unresolved/abstained rows from the denominator and overstated Exact for engines with incomplete output. The scorer artifact already contains `coverage_adjusted_exact_match_rate`; this was a presentation/metric-selection defect, not a source-alternative, gold-normalization, or prediction-normalization defect.

**Correct headline contract:** Alternative-aware Exact = accepted Exact matches / all eligible token occurrences. Missing predictions count as non-exact. Within each corpus, every engine now shares the same denominator: UGTPHON 2,703; SIGMORPHON 999; Seoul 1,000; K-SPAN Modern 1,000; K-SPAN Conservative 1,000; IPA-Dict 1,000. CER remains calculated over successfully scored outputs only and must be read alongside output coverage.

Corrected notable values in the current matrix: Native/Narrow Seoul 29.00%/30.60%; Native/Narrow K-SPAN Modern 13.40%/12.00%; Native/Narrow K-SPAN Conservative 11.40%/13.50%; Narrow UGTPHON 68.52%; Narrow SIGMORPHON 59.06%; Narrow IPA-Dict 59.10%. The complete corrected table and coverage matrix are in [the authoritative six-corpus report](SIX-CORPUS-ALTERNATIVE-AWARE-EXACT-MATRIX-2026-12-06.md).

Coverage is below 100% for Native and Narrow on all tracks (most notably Seoul 96.60%), and for g2p-ko on IPA-Dict (99.90%). All source-listed alternatives, Alternative-aware match numerators, and the agreed prediction-only dot policy are unchanged. The superseded per-scored-token percentages must not be quoted as the headline comparison.

---

## Audit update — complete source-alternative matrix verified (2026-12-07)

**DONE_VERIFIED:** The all-engine/all-corpus Alternative-aware Exact requirement is now met on branch `feat/full-six-corpus-reference-aware-matrix-2026-12-06`, code head `df121dfbf4790136b35307033960c6c37d19ba81`.

Evidence:
- Multi-engine workflow [47712942670](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47712942670) SUCCESS; artifact ID `16014754320`, SHA-256 `6752b94ce2c9f54bbb7298a130d3e1eb1e6076784f49370d4b267af290b7bca7`.
- Verify [47712942673](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47712942673) PASS for Python regression/data integrity, clean wheel installation and Browser regression/build; NIKL metadata-only inventory skipped by policy.
- Narrow Exact/CER [47712942717](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47712942717) PASS.
- All six corpus-specific reference-aware matrices contain eleven engines (66 cells). Every engine is scored against the full accepted reference set. SIGMORPHON has 52 source-audited optional-length alternatives; IPA-Dict retains all variants for 54 multi-pronunciation tokens.
- The prior dotless primary-output matrix is a distinct diagnostic and is not the Alternative-aware result. Native/Narrow prediction dots alone are removed; external prediction dots and gold dots remain preserved.

See [the authoritative six-corpus report](SIX-CORPUS-ALTERNATIVE-AWARE-EXACT-MATRIX-2026-12-06.md) for the exact matrix and alternative increments. PR #542 remains Open/Draft/unmerged; branch integration and PR review are still pending. Optional neural inference is skipped. The repository is not release-ready because Ukrainian target validation and independently adjudicated narrow phonetic gold are still absent.

---

## Continuation audit — 2026-12-03 — Seoul/K-SPAN set-valued Narrow evaluation

**Scope:** preserve all benchmark inputs, gold annotations, primary IPA and existing Primary Exact/CER. Add a retained aggregate-only view of the already implemented eojeol-local, context-composed Narrow output-set oracle for Seoul SLR113, K-SPAN Modern and K-SPAN Conservative. Work is on the existing stacked PR [#531](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/531), not a new competing benchmark branch.

### Task ledger

- **DONE_VERIFIED — source v35 output-set oracle calculations:** successful six-corpus run [46966030176](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46966030176), step 24. Exact/CER, candidate-form precision, output-set cardinality and provenance breakdown for the three requested tracks are recorded in [the v35 benchmark note](NARROW-V35-SIX-CORPUS-BENCHMARK-2026-12-02.md).
- **DONE_VERIFIED — primary score isolation:** the headline scorer remains single-primary-output; the set-valued oracle is a separate diagnostic and cannot change or rescue Primary Exact/CER.
- **DONE_VERIFIED — regression added:** a test verifies that a declared context-scoped variant can improve the oracle view while Primary Exact/CER remains unchanged.
- **DONE_VERIFIED — exact-head regression/build gates:** PR #531 head `6c32c25b99a0b848d9174dd05e13290252ddbce8`; System Verify [46987278424](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987278424) passed Python regression/data integrity, Browser regression/build and clean-wheel installation. The targeted paired Narrow scoring/tests [46987278257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987278257) passed. Official NIKL metadata-only inventory was **SKIPPED by policy**, not passed.
- **PARTIAL — durable aggregate artifact:** PR #531 extends the six-corpus summary to retain set-valued Exact/CER, candidate precision/cardinality and match provenance for exactly Seoul and both K-SPAN tracks. Multi-engine run [46987278241](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987278241) was cancelled while queued after the PR head advanced; step 24 denominator validation, step 25 summary generation and artifact inspection must be rerun on the final PR head.
- **BLOCKED — acoustic interpretation:** Seoul is phonemic word-level reference, not Narrow phonetic gold. K-SPAN is surface-phonetic but not independently speaker-matched/adjudicated Narrow gold; the 22,843 key/WorldBet cross-check warning remains.
- **BLOCKED — reference alternatives:** the prepared Seoul and K-SPAN inputs provide one canonical IPA reference per scored occurrence. No multiple gold readings are fabricated. This run evaluates the engine's declared output set against that single corpus reference.
- **DEFERRED — changing corpus preparation or gold:** not in scope; no source corpus, row, reference field or denominator is altered.

### Measured set-valued results from run 46966030176

| Track | Scored | Primary strict Exact / CER | Set-valued oracle Exact / CER | Candidate-form precision | Exact provenance: primary / source-backed / reference-convention / hypothesis |
|---|---:|---:|---:|---:|---:|
| Seoul | 966 | 0.6211% / 96.1689% | 1.8634% / 85.5541% | 0.6466% | 6 / 2 / 0 / 10 |
| K-SPAN Modern | 994 | 0.0000% / 85.4414% | 0.0000% / 73.8830% | 0.0000% | 0 / 0 / 0 / 0 |
| K-SPAN Conservative | 993 | 0.0000% / 81.1964% | 0.4028% / 70.6407% | 0.0690% | 0 / 3 / 1 / 0 |

The oracle is best-of-declared-output-set per occurrence, not deployable top-one accuracy. Candidate precision and provenance prevent the recall gain from being mistaken for reliable pronunciation accuracy. In particular, Seoul's ten research-hypothesis exact matches are not source-backed acoustic confirmations.

### Acceptance / next blocker

- Exact-head multi-engine workflow must complete on the updated PR #531 head.
- Step 24 must validate all three set-valued denominators against their existing primary scored denominators.
- The uploaded aggregate artifact must contain only the aggregate metrics and provenance summaries; no token-level predictions or corpus labels.
- Run the targeted regression and inspect the generated JSON/artifact before marking durable retention **DONE_VERIFIED**.

No runtime IPA rule, corpus, source join, gold annotation, primary score or external branch was changed. Repository readiness remains a software-verified research prototype, not independently Narrow-IPA-certified or release-ready.

---

## Continuation audit — 2026-12-03 — Narrow v35 admitted to all six benchmark tracks

**Current benchmark work:** [PR #531](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/531), draft/open branch `benchmark/narrow-v35-common-normalization-six-corpus-2026-12-03`, stacked on the artifact-retention PR #530 and the v35 CI-gate PR #529. The branch preserves the v35 implementation from PR #528; it does not merge or retarget those existing PRs.

### Task ledger

- **DONE_VERIFIED — six-corpus Narrow v35 scoring:** run [46966030176](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46966030176), exact code head `0a7b86956e2b01b87718b2efc670ce1dd06295b3`. Main job completed successfully; step 24 scored all six prepared tracks with profile v35 and zero engine errors. Strict primary-only and dot-only scores are recorded in [the benchmark note](NARROW-V35-SIX-CORPUS-BENCHMARK-2026-12-02.md) and the [benchmark suite register](KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md).
- **DONE_VERIFIED — regression and build gates for PR #531 head:** System Verify [46982291260](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46982291260) passed Python regression/data integrity, Browser regression/build, clean-wheel installation, source redistribution gate and generated-page verification. The targeted Narrow primary Exact/CER workflow [46982291240](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46982291240) passed; exhaustive register extraction [46982291243](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46982291243) passed.
- **PARTIAL — cross-engine normalization parity:** PR #531 adds a primary-only Narrow diagnostic using the exact legacy IPA normalizer used by Native and external engines. Strict NFC-only and dot-only metrics remain unchanged. Exact-head multi-engine run [46982291248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46982291248) is still in progress; no shared-normalization scores are claimed until step 24, aggregate validation and artifact inspection complete.
- **BLOCKED — independent Narrow phonetic accuracy:** no speaker-/dialect-/style-matched independently adjudicated Narrow IPA gold is available. Seoul's scored IPA tier is explicitly phonemic, not Narrow phonetic gold. Corpus agreement must not be described as acoustic accuracy.
- **DEFERRED — optional neural inference:** CharsiuG2P and licensed ByT5 jobs were skipped by workflow policy in the current PR run; no neural result is claimed.

### Interpretation and readiness

Narrow v35 now has a real six-track benchmark record and must remain in the comparison portfolio. Its dot-only scores are not directly comparable to Native/KoG2P because their normalizer differs; PR #531 addresses that reporting gap without weakening strict Narrow. IPA-Dict's Narrow scorer excludes 54 ambiguous multi-pronunciation tokens and therefore has a smaller cohort than the general multi-engine report. The K-SPAN key/WorldBet discrepancy warning remains separate and unresolved.

**Readiness:** benchmark software execution is verified for the six Narrow v35 tracks; the common-normalization rerun is pending. The repository remains a research prototype, not release-ready or independently Narrow-IPA-certified. Ukrainian target quality is not measured by these Korean IPA benchmarks.

---

## Continuation audit — 2026-11-29 — Strict/Soft and Narrow output-set scoring

**Default branch:** `main` at `97bb411df8b998b22cd58adda015fb941201950c`.  
**Current work:** [PR #518](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/518), Draft/Open, branch `feat/narrow-oe-glide-beta-context-v25-2026-11-29-currenthead`, head `a6ffa24c8542d24f847c311595958756131643c6`, stacked on PR #517's feature branch. This continuation reuses the existing stacked branch; it does not change the PR base or merge/release anything.

### Current contract audit

- **DONE_VERIFIED — public mode naming:** exactly two morphology modes remain. Strict is evidence/licensing constrained; Soft is Strict-first and preserves all Strict-resolved IPA before adding typed low-confidence fallback only to unresolved spans. Super-soft is retired and rejected by the public conversion APIs. The old fallback status namespace has been renamed to `soft-*`; only the explicit rejected legacy option name remains for a migration error.
- **DONE_VERIFIED — explicit Narrow output set:** Extended IPA schema 1.3 exposes `layers.narrow.output_kind = "set-valued"`, the ordered `output_set` (primary plus all emitted Narrow variants), and the matching provenance-bearing variant records. The schema validator checks that each Narrow variant belongs to the layer's output set.
- **DONE_VERIFIED — benchmark integration:** Narrow Exact/CER score the layer-owned output set. The reference is used only for membership/distance scoring, never to select or rewrite runtime output. The paired benchmark asserts that its layer scorer and provenance summary agree on exact numerator, denominator and variant rescues.
- **DONE_VERIFIED — user interface:** the Extended IPA panel displays the Narrow output set and explains that no speaker-specific realization is selected. The public mode selector exposes Strict and Soft only.

### Verification

- [Verify 46251260835](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46251260835) **PASS** on code/UI head preceding the final docs-only handoff commit: Python regression/data integrity, browser regression/build, clean wheel installation. Official NIKL metadata-only inventory **SKIPPED** by policy.
- [Browser G2P 46251260793](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46251260793) **PASS** on the same tested UI head.
- Latest exact-head paired benchmark [46251260855](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46251260855) was pending behind the earlier non-cancelling run [46250523776](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46250523776). The older run is still executing its multi-engine comparison; the latest run must be allowed to execute and its artifacts inspected before benchmark acceptance is DONE_VERIFIED.
- Historical v27 set-membership results, mathematically equivalent to the new Narrow Exact definition: UGTPHON 2,447/2,702 (90.5625%); SIGMORPHON 705/998 (70.6413%). These are provisional until the exact-head paired report reproduces them and emits set-valued CER.
- Soft 100% output coverage is still an acceptance gate, not yet claimed as passed on the exact-head paired benchmark. Python and browser regression checks passing do not by themselves prove that dataset-wide gate.

### Remaining audit dispositions

| Task | Status | Acceptance criterion |
|---|---|---|
| Exact-head multi-engine benchmark | TODO / pending | Run 46251260855 completes; inspect paired Extended IPA artifact and both Strict/Soft corpus reports |
| Strict/Soft coverage contract | PARTIAL | Soft preserves all Strict-resolved outputs, does not reduce Strict rule coverage, and emits IPA for 100% of eligible UGTPHON and SIGMORPHON inputs |
| Independent Narrow accuracy | BLOCKED by missing layer-matched evidence | Obtain speaker-/dialect-/style-labelled audio and human-adjudicated Narrow IPA gold; do not promote cross-layer set-valued agreement to normative accuracy |
| Super-soft | DEFERRED / retired | No third mode or Super-soft benchmark is required |

# Repository audit and structure — 2026-11-06

## Latest integration checkpoint — 2026-11-10

**Default branch:** `main` at `920b6365539058b658348855c5daddc066558b15`.  
**Integration under review:** [PR #465](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/465), branch `benchmark/five-dataset-matrix-reconciled-2026-11-09`, exact head `840cb3f177e147dfe1ae53e7bdd26d524b699b64`.  
**Branch relationship:** 66 commits ahead of main, 0 behind. The branch is based on current main; this is not a merge-base conflict.

### Verified execution evidence

- **DONE_VERIFIED:** six ten-engine reference tracks and fifteen Browser Strict/Soft/Super-soft reports across five datasets — [run 42785083152](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42785083152). These are benchmark outputs, not independent IPA-gold certification.
- **DONE_VERIFIED:** six full-corpus Seoul Browser surface/phonemic reports — [run 42496539257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257).
- **DONE_VERIFIED:** source preparation, full 63,836-row K-SPAN/NIKL WordNum join and master/research artifact generation — [run 42799423026](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42799423026) (PASS).
- **DONE_VERIFIED:** exhaustive test-case register extraction — [run 42799422733](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42799422733) (PASS).
- **DONE_VERIFIED:** external UGTPHON diagnostic — [run 42799422696](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42799422696) (PASS).

### Exact-head CI — currently failing, not accepted

On PR #465 head `840cb3f177e147dfe1ae53e7bdd26d524b699b64`:

| Workflow | Run | Result | Observed cause |
|---|---:|---|---|
| Verify | [42799422710](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42799422710) | FAIL | Source-register CSV shape; Browser link/checkpoint assertions |
| Tests | [42799422543](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42799422543) | FAIL | Same malformed CSV; Python 3.11/3.13 cancelled by fail-fast |
| Multi-engine | [42799422846](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42799422846) | FAIL | Aggregate summary builder cannot import sibling summarizer when run as a script; optional neural jobs skipped |
| Master/research artifacts | [42799423026](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42799423026) | PASS | Generation completed |
| Exhaustive register extraction | [42799422733](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42799422733) | PASS | Extraction completed |
| UGTPHON diagnostic | [42799422696](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42799422696) | PASS | Diagnostic completed |

The CSV defect affects three newly ported rows (IPA-Dict, Seoul SLR113 and NIKL MKUFS2): embedded thousands separators were not quoted, producing 13/13/15 parsed fields instead of the declared 12. Browser failures are a relative link incorrectly prefixed with `docs/` inside `docs/README.md` and a missing latest-checkpoint heading in the structure guide. These are being corrected at source; validation is not being weakened.

### Research and data-quality boundaries

- K-SPAN 2.1: 63,836 rows joined; 41,174 Hangul and 22,662 non-Hangul; zero unmatched NIKL WordNums.
- K-SPAN key/WorldBet consistency remains **WARN: 22,843** (Modern 13,078; Conservative 9,765). Source WorldBet fields drive IPA scoring; parallel key fields are audited separately and never silently rewritten.
- Super-soft 100% candidate availability is not 100% source-resolved IPA coverage or accuracy.
- SIGMORPHON and IPA-Dict share Wiktionary lineage; IPA-Dict is supplementary coverage, not an independent holdout.
- Optional CharsiuG2P/ByT5 inference and NIKL metadata-only inventory are **SKIPPED**, not passed.
- Legacy workflow artifacts with row-level material remain subject to their expiry/manual-cleanup boundary; see [benchmark artifact policy](BENCHMARK-ARTIFACT-POLICY.md).

### Task ledger and readiness

- **DONE_VERIFIED:** scoring matrix, Seoul full-corpus Browser runs, source joins and aggregate source preparation on their cited runs.
- **PARTIAL:** aggregate-only workflow integration; summary builder import fix and final artifact ZIP inspection remain.
- **TODO:** repair CSV quoting and documentation contract issues; rerun Python 3.11/3.12/3.13, Browser, Verify and full matrix on the final exact head; inspect uploaded artifact contents.
- **WARN:** K-SPAN parallel key/WorldBet source disagreement; preserve counts and source fields.
- **BLOCKED:** independent Korean IPA gold and independent Ukrainian target review; raw audio/speaker crosswalk and restricted corpus terms remain unavailable.
- **DEFERRED:** optional neural inference; not required for deterministic matrix acceptance.

**Readiness:** software-verified, evidence-scoped research prototype. Not independently research-certified or release-ready. Do not merge PR #465 until exact-head required CI is green and the aggregate artifact is inspected.

## Latest continuation — 2026-11-10 (exact PR #465 checkpoint)

**Main base:** `920b6365539058b658348855c5daddc066558b15`.  
**Active PR:** [#465](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/465), `benchmark/five-dataset-matrix-reconciled-2026-11-09`.  
**Verification snapshot PR head:** `de841219a3ecc50db874ebde90d250edce7cdf9f` (33 commits ahead, 0 behind; 20 changed files; GitHub mergeability: clean).  
**Matrix runtime snapshot:** `dfbaf4d122dd48377c56f79227c65617aa9eed6d`; the newer PR-head commits after this snapshot are documentation/test-workflow coordination only, not benchmark-runtime changes.

### Exact latest-head checks

- Tests [42777829552](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42777829552): **PASS**.
- System Verify [42777829403](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42777829403): **PASS**.
- Master/research artifacts [42777829668](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42777829668): **PASS**.
- External UGTPHON diagnostic [42777829606](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42777829606): **PASS**.
- Exhaustive test-case register extraction [42777829427](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42777829427): **PASS**.
- NIKL metadata-only inventory remains **SKIPPED** by policy.

### Full matrix status — not yet complete

- The pinned multi-engine/open-dataset run [42776987807](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42776987807) is running on runtime snapshot `dfbaf4d1`.
- Completed successfully in that run: source/input validation; benchmark adapter tests; training-readiness/holdout-overlap audit; independent IPA review-packet generation; 10-engine UGTPHON comparison; mismatch-ledger export; UGTPHON Browser modes; mode-availability check; Native/Browser parity.
- The SIGMORPHON 10-engine comparison is currently running. Seoul, K-SPAN Modern/Conservative, IPA-Dict, Browser follow-ups and final aggregate/schema gates must still complete.
- A fresh full-matrix run [42777829497](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42777829497) is queued for exact latest PR head `de841219`. Do not claim full-matrix PASS or schema PASS until this exact-head run completes and its aggregate artifact is inspected.

### K-SPAN evidence boundary

The official K-SPAN 2.1 Table 1 mapping is used (`o → e → e`, `p → E → ɛ`, `x → th → tʰ`, `m → ix → ɯ`, `j → ˆ → ʌ`, `u → jˆ → jʌ`, `7 → ixi → ɯi`). The 63,836-row join retains all rows. Scoring converts source `ModernPhon` / `ConservativePhon` WorldBet fields directly to IPA; parallel key fields are independently audited. Their 22,843 discrepancies (Modern 13,078; Conservative 9,765) remain explicit **WARN**, not PASS. Aggregate-only summaries retain warning status/counts and omit row-level examples.

### CI cancellation policy

The benchmark workflow now uses `cancel-in-progress: false`: an already-running pinned matrix is allowed to finish; newer PR revisions queue behind it, with only the latest pending revision retained. This addresses repeated cancellation by documentation-only PR commits.

### Readiness and disposition

PR #465 remains OPEN and unmerged pending the exact-head matrix and schema. PRs [#463](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/463) and [#462](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/462) remain open and untouched; their changed-file scopes overlap with #465, but close them only after #465 passes and unique scope is reconciled. No historical branch was deleted or force-updated.

The repository remains a software-verified, evidence-scoped research prototype, not release-ready or independently research-certified. Independent Korean IPA review, separate Ukrainian target review, historical membership/raw-offset evidence and restricted-dataset access remain separate acceptance gates.


## Historical continuation — 2026-11-10 (c42/d71 snapshots, superseded)

**Default branch:** `main` at `920b6365539058b658348855c5daddc066558b15`.  
**Active integration:** PR [#465](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/465), branch `benchmark/five-dataset-matrix-reconciled-2026-11-09`, current documentation head `f8aacff3087eb5a06d6195bd99171545f647cfe9`; runtime/test head `c42b7f9fee820d83fcbf8fdd75481cab6bc1dfcb`. The branch is based directly on current main; no merge to main has been made.

### Verification on the previous exact head

- Tests [42775398078](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775398078): PASS — Python 3.11/3.12/3.13, Browser, wheel install and teacher-corpus audit.
- System Verify [42775398457](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775398457): Python and Browser PASS; NIKL metadata-only SKIPPED.
- Master/research artifacts [42775398092](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775398092): PASS.
- The b96 multi-engine run [42775398355](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775398355) was cancelled after a newer c42 exact-head run was started; it is not counted as a pass.

### Exact-head CI on c42b7f9 (runtime/test commit)

- Tests [42775643077](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775643077): **PASS** — Python 3.11/3.12/3.13, Browser tests/build, wheel installation and teacher-corpus audit.
- System Verify [42775643096](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775643096): Python and Browser **PASS**; NIKL metadata-only inventory **SKIPPED** by policy.
- Master/research artifacts [42775643066](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775643066): **PASS**.
- Documentation-anchor follow-up Verify [42775637799](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775637799): **PASS**.
- External UGTPHON diagnostic [42775643307](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775643307) and exhaustive test-case extraction [42775643206](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775643206): **IN_PROGRESS** at last inspection.
- Full multi-engine/open-dataset matrix [42775642949](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775642949): **IN_PROGRESS** in the pinned multi-engine comparison. No final matrix score or summary-schema PASS is claimed.
- The prior run [42697496037](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42697496037) reached aggregate JSON Schema validation after producing K-SPAN Modern/Conservative and IPA-Dict Browser reports, then failed because numeric `ipa_profile_version: 1` did not satisfy the schema's string/null type. The summarizer now normalizes non-null versions to strings and a regression test exercises the numeric case.
- Current documentation-only head: `f8aacff3087eb5a06d6195bd99171545f647cfe9`. Its Verify run [42775760233](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775760233) is queued; the c42 runtime/test head has passed the exact checks above.


### K-SPAN data-quality status

The official K-SPAN 2.1 Table 1 remains the source for keystroke/WorldBet/IPA/jamo mapping. Scoring uses source `ModernPhon` / `ConservativePhon` WorldBet references. Parallel key fields are audited independently: 22,843 discrepancies (Modern 13,078; Conservative 9,765) remain a visible `WARN`, not a pass. Rows are not silently discarded or rewritten.

### User-approved fallback policy

For genuinely unresolved morphology, the Browser Super-soft research mode may use the repository's per-grapheme `data/korean/canonical_correspondence.csv` table to construct approximate IPA and then pass that IPA through the ordinary IPA→Ukrainian renderer. The result is typed `orthographic-phonemic-fallback`, marked low confidence, and exposed only as a candidate. It is excluded from source-resolved IPA accuracy scoring. Strict/Soft remain unchanged. The table is project-defined (`model-selected`), not represented as an official Ukrainian national standard. The Python API does not yet expose this fallback; cross-runtime parity is a separate TODO.

### Current ledger and readiness

| Workstream | State | Acceptance / blocker |
|---|---|---|
| Mainline software and documentation baseline | DONE_VERIFIED | Mainline checks passed on the recorded main snapshot. |
| Benchmark preparation, K-SPAN source adapter and integrity diagnostics | PARTIAL | Source mapping grounded; exact full-matrix/schema result still required; 22,843 cross-field discrepancies remain WARN. |
| Summary schema normalization and regression | DONE_VERIFIED on b96 | Exact-head tests passed; rerun on c42 pending. |
| Grapheme-table Browser Super-soft fallback | DONE_VERIFIED in Browser test suite | 11,172 modern Hangul syllable candidate-availability test exists; new trace-to-table assertion is awaiting c42 CI. |
| Python fallback parity | TODO | Implement only with matching provenance/status and Python/browser trace parity tests. |
| Independent Korean IPA and Ukrainian target review | BLOCKED | Qualified independent review and frozen evidence sets are still required. |
| PR #463 / #462 reconciliation | TODO | Leave #463/#462 untouched until #465 passes; then inspect unique scope before closing superseded PRs. |

**Readiness:** software-verified, evidence-scoped research prototype; not release-ready or independently research-certified. No local shell/npm/pytest run is claimed in this connector-only session.


---

## Current continuation — 2026-11-09 five-dataset benchmark port (PR #465)

This entry supersedes the earlier #463 divergence and failing-test checkpoint below. It records the controlled port based on the current default branch; earlier audit entries remain historical evidence.

### Repository and branch state

- Default branch: `main`, base SHA `920b6365539058b658348855c5daddc066558b15`.
- Active branch: `benchmark/five-dataset-matrix-reconciled-2026-11-09`.
- Active PR: [#465](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/465), head `253b0757f2043d9acf2ccaf191ce676e1161ee2d), 9 commits ahead / 0 behind main; GitHub reports mergeable.
- Older PR #463 remains open and unmerged; PR #462 remains open and untouched. Neither is merged into #465 by assumption; the #465 branch was created from current main and carries the selected benchmark files.

### Exact-head verification

- Tests [42692169587](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169587): PASS — Python 3.11/3.12/3.13, wheel install, web and teacher-corpus audit.
- System Verify [42692169687](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169687): Python and Browser PASS; official NIKL metadata-only inventory SKIPPED by policy.
- Master/research artifacts [42692169326](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169326): PASS.
- Exhaustive test-case register extraction [42692169308](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169308): PASS.
- External UGTPHON diagnostic [42692169248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169248): PASS.
- Multi-engine/full matrix [42692169459](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169459): IN_PROGRESS on the exact head. UGTPHON engine comparisons, Native/Browser parity, SIGMORPHON engine comparisons, SIGMORPHON Browser three-mode reports and Browser regression suite completed successfully. The Seoul + K-SPAN + IPA-Dict open matrix is still running; artifact upload and final summary/schema validation have not completed.

### K-SPAN evidence and data-quality disposition

The official K-SPAN 2.1 PDF Table 1 was extracted from the pinned source bundle in the earlier diagnostic run [42655211788](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42655211788). The adapter now treats `ModernPhon` and `ConservativePhon` as the source WorldBet reference fields and converts them directly to IPA. `ModernKey` and `ConservativeKey` are separately audited; they do not override or silently rewrite the reference fields.

The 63,836-row join reports 22,843 key/WorldBet discrepancies: Modern 13,078 and Conservative 9,765. The workflow retains this as explicit WARN metadata and includes per-track counts. The aggregate-only summary must preserve status and counts but omit row-level examples. Unknown symbols, missing NIKL WordNum joins, row-count drift and invalid WorldBet values remain hard failures. The 22,843 discrepancies are not declared resolved; their source semantics require independent interpretation.

The current mapping identifier is `kspan-worldbet-to-ipa-v2`; it includes the attested WorldBet `wi` sequence with its primary-source basis recorded in the adapter metadata and regression tests. No unsupported IPA form or score is inferred from the discrepancy count.

### Current task ledger

| Task | Status | Evidence / acceptance |
|---|---|---|
| Port benchmark integration onto current main | DONE_VERIFIED as branch reconciliation | PR #465 is 9 ahead / 0 behind; exact file diff is limited to benchmark workflow, adapter, source register, schema, scripts and tests. |
| Repair CSV delimiter and K-SPAN fixture expectations | DONE_VERIFIED | Exact-head Tests and System Verify passed. |
| UGTPHON 10-engine comparison and Browser modes | DONE_VERIFIED for this run | Full matrix run 42692169459 reports these stages passed; preserve dataset-specific denominators and diagnostic-only interpretation. |
| Native/Browser parity | DONE_VERIFIED for this run | Parity stage passed in run 42692169459. |
| SIGMORPHON 10-engine comparison and Browser modes | DONE_VERIFIED for this run | Engine and three-mode Browser stages passed in run 42692169459. |
| Seoul + K-SPAN + IPA-Dict open matrix | PARTIAL | Still running in run 42692169459; acceptance requires every configured track, valid joins and source integrity. |
| Aggregate-only JSON summary and schema validation | TODO / PENDING | Workflow has not reached final artifact upload/summary/schema stage. Require schema validation on final generated JSON and inspect artifact. |
| K-SPAN parallel key/WorldBet semantic consistency | WARN / BLOCKED | 22,843 mismatches remain; source-field scoring is explicit, but equivalence of parallel representations is not established. |
| Independent Korean IPA gold review | BLOCKED | Qualified independent reviewers and blind adjudication required. |
| Independent Ukrainian target validation | BLOCKED | Frozen IPA inputs and separate Ukrainian-reader acceptance required. |
| Historical 236/239 selector proof; raw `ㅠ` offset validation | BLOCKED / PARTIAL | Original contemporaneous selector and raw-span evidence are still absent. |
| KsponSpeech / NIKL speech-corpus acquisition | BLOCKED | Access and corpus-specific licensing terms remain unresolved; NIKL metadata-only inventory is skipped, not passed. |
| Optional ByT5 / Charsiu inference | DEFERRED | Optional jobs skipped by policy; not required for the current diagnostic matrix. |

### PR and branch decisions

PR #465 is the only active integration candidate. Do not merge until run 42692169459 completes successfully, its aggregate-only artifact and schema are inspected, and all required exact-head checks remain green. PR #463 is older and divergent; leave open until #465 is accepted, then close as superseded if no unique scope remains. PR #462 remains untouched pending that same reconciliation. No historical branch is deleted or force-updated.

### Readiness

**Current status: PARTIAL research prototype.** Software verification is green; the complete five-dataset matrix is not yet verified. Even after matrix completion, independent Korean IPA review, Ukrainian target acceptance and unresolved provenance/access gates prevent a claim of research certification or release readiness.




**PR #463 divergence refresh:** compared against main HEAD `80c0361c0b91b6747fd262c5b729bcb8ed0bbf17`, the benchmark branch is 91 commits ahead / 27 behind from merge base `6ef4960fca292b8e5bfa296bebb75f32fe6b1a7f`. The main-only side touches 13 paths. This comparison snapshot predates the final status-only commit that records it.



### Post-merge closure — PR #464

PR [#464](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/464) was squash-merged into `main` as `d2699911dbc70ef9978e5af06643b1281725a71a`. The documentation branch head was `db61448373dd179ced0c61332a9bdf0ca53f96a3`; the PR was five commits ahead of its base and zero behind.

Exact PR-head checks all passed:
- Tests [42678483929](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42678483929): Python 3.11/3.12/3.13, web, wheel-install and teacher-corpus audit PASS.
- System Verify [42678483721](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42678483721): Python and Browser PASS; NIKL metadata-only SKIPPED.
- Exhaustive test-case register extraction [42678483928](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42678483928): PASS.
- Master/research artifact generation [42678483855](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42678483855): PASS.
- Exact-head push Verify [42678302945](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42678302945): PASS.

The post-merge main workflows are separate runs and must be checked independently: Tests [42678644963](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42678644963), Verify [42678644939](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42678644939), master/research artifacts [42678645435](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42678645435), and Pages [42678645363](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42678645363). **Post-merge main verification passed on `5c12f92c36ecae455dc4281dd7a8c0217f5dc4dc`:** Tests [42679091769](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42679091769), System Verify [42679091895](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42679091895), master/research artifacts [42679091976](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42679091976), and Pages deployment/live smoke [42679091977](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42679091977) all **PASS**. NIKL metadata-only remained **SKIPPED** by policy.

**Documentation/navigation reconciliation: DONE_VERIFIED on PR #464 head and merged into main.** The benchmark and independent linguistic acceptance blockers remain unchanged.

## Current continuation — 2026-11-09 documentation and PR reconciliation

**Audited main:** `45a02a62ce955c3db10eb0faaaa1ce8d9f2c9cdb`.  
**Default branch:** `main`.  
**Documentation work branch:** `docs/repository-navigation-reconciliation-2026-11-09`, created from the audited main HEAD.  
**Scope:** reconcile current documentation, navigation and evidence status; no benchmark/runtime code or dataset was changed in this documentation pass.

### Verified mainline workflows

| Workflow | Result | Run |
|---|---|---|
| Tests | PASS | [42591577770](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42591577770) |
| System Verify | PASS | [42591577711](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42591577711) |
| Master table / research artifacts | PASS | [42591577812](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42591577812) |
| Pages deployment / live smoke | PASS | [42591577865](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42591577865) |

NIKL metadata-only inventory: SKIPPED by policy. No local shell, npm or pytest command was run in this connector-only continuation.

### Current PR state and benchmark failures

- PR [#463](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/463) is OPEN / UNMERGED; head `167c12a7e9945dc757a57ea734e9745aa69032f3`; GitHub mergeability state `dirty`.
- PR #463 branch is 91 commits ahead and 27 behind main, with merge base `6ef4960fca292b8e5bfa296bebb75f32fe6b1a7f`. The 27 main-only commits touch 13 files: `.github/PULL_REQUEST_TEMPLATE.md`, `CONTRIBUTING.md`, `README.md`, `docs/AGENT-WORKFLOWS.md`, `docs/BENCHMARK-RESULTS-2026-11-08.md`, `docs/ENGINEERING-WORKFLOW-REFERENCE-AUDIT-2026-11-06.md`, `docs/KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md`, `docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md`, `docs/README.md`, `docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md`, `docs/REPOSITORY-STRUCTURE.md`, `tests/agent-workflow-structure-contract.test.mjs`, and `tests/kozak-kim-methodology-contract.test.mjs`. Do not infer that all 91 ahead commits are unique code changes; the merge-base comparison is the relevant branch relation.
- [Verify 42665749636](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42665749636): Python regression/data integrity FAILED; Browser regression/build PASSED; NIKL metadata-only SKIPPED.
- [Full matrix 42665749678](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42665749678): benchmark-adapter tests FAILED, so later comparison, Browser, Seoul, K-SPAN, IPA-Dict and aggregate-summary steps were SKIPPED. Its artifact upload does not make those skipped stages complete.
- Exact test failures:
  - `test_kspan_key_worldbet_mismatch_is_rejected`: CSV reader receives a two-character delimiter string (`"\\t"`) and raises `TypeError: "delimiter" must be a 1-character string`.
  - `test_nikl_word_index_and_kspan_worldbet_integrity`: expected `kijʌk`, actual adapter output `kijɐk`; fixture expectation is inconsistent with the corrected /ɐ/ mapping.
  - Summary: 2 failed, 88 passed, 3 subtests passed.
- PR #463's acceptance gate remains open: repair both tests, rerun the adapter suite, then run the full five-dataset matrix on the exact final head and validate all expected reports, source integrity, joins and aggregate schema.

PR [#462](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/462) remains OPEN / UNMERGED. It is the narrower earlier SIGMORPHON Browser verification change. Leave it untouched until #463 is accepted; if #463 is later merged, close #462 as superseded instead of merging duplicate workflow code.

### Branch inventory

GitHub's paginated branch search returned 31 refs total: `main` plus 30 non-main refs, including the documentation reconciliation branch created for this pass. Historical research/fix/documentation refs and the two benchmark PR refs were preserved. No branch was deleted or force-updated.

### Reference repositories revalidated

The current default-branch HEADs of all four supplied references still match the commits recorded in [the workflow reference audit](ENGINEERING-WORKFLOW-REFERENCE-AUDIT-2026-11-06.md). The review therefore remains revision-current as of this date. Selected practices remain process-only; no third-party code, skills, hooks, plugins, artwork or benchmark data were copied.

### Task ledger

| Task | State | Evidence / acceptance |
|---|---|---|
| Mainline software workflows | DONE_VERIFIED | Four exact-main workflows above pass; NIKL metadata-only is explicitly skipped. |
| Documentation navigation and status reconciliation | DONE_VERIFIED | README, documentation map, structure guide, this audit, handoff and reference-audit snapshot updated on the documentation branch; exact-head CI still required. |
| Four upstream workflow references | DONE_VERIFIED | Current HEADs rechecked; all match pinned audit snapshots; no material imported. |
| PR #463 five-dataset matrix | PARTIAL | Two adapter tests fail; downstream benchmark stages skipped. |
| PR #463 mainline reconciliation | TODO | Reconcile 27 main-only commits / 13 affected paths after benchmark tests pass; inspect conflicts and rerun exact-head gates. |
| PR #462 disposition | DEFERRED_PENDING_463 | Leave open for now; close as superseded only after #463 is accepted. |
| Independent Korean IPA review | BLOCKED | Requires qualified independent reviewer and source-resolved review packet. |
| Independent Ukrainian target validation | BLOCKED | Requires frozen IPA inputs and separate qualified Ukrainian receiving-language review. |
| Historical 236/239 cohort identity | PARTIAL | Reconstructed inventory does not prove original contemporaneous selector membership. |
| Raw `ㅠ` source-span matching | BLOCKED | Validate raw offsets before matching normalized runtime strings. |
| KsponSpeech / NIKL 2022 | BLOCKED | Access and exact dataset terms are not cleared. |
| ByT5 / CharsiuG2P inference | DEFERRED | Existing default-off research policy; not counted as passed. |

### Readiness

**Software-verified, evidence-scoped research prototype; not release-ready and not independently research-certified.** The ordinary mainline software workflows pass, but the five-dataset matrix, independent linguistic review and separate Ukrainian target validation remain incomplete.

## Current mainline continuation — documentation and external MFA benchmark (2026-11-08)

**Starting commit:** `05137e2ce3c03c72a9e4de6754e9a6f29855cb47`  
**Working branch:** `main` (no new branch or PR created)  
**Repository default branch:** `main`  
**Open PRs at inspection:** none  
**Branch refs:** 29 total, including `main` (28 non-main historical/supporting refs remain present). No branch was force-updated or deleted. Prior branch reconciliation is retained below; old branch names are not active integration targets.

### Verified repository state

The latest main-head push workflows on `05137e2ce3c03c72a9e4de6754e9a6f29855cb47` completed successfully:

| Workflow | Result | Run |
|---|---|---|
| Tests (browser, Python matrix, package/wheel and corpus audits) | **PASS** | [42514516177](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42514516177) |
| System Verify (Python regression/data integrity, browser regression/build and release guards) | **PASS** | [42514516144](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42514516144) |
| Master table and research corpus artifacts | **PASS** | [42514516025](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42514516025) |
| GitHub Pages deployment and live smoke | **PASS** | [42514516081](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42514516081) |

These are exact-head GitHub Actions results. No local shell, npm, pytest, or clean-install command was executed in this connector-only session.

### External MFA Korean G2P diagnostic — DONE_VERIFIED

The separately isolated MFA v2.0.0 benchmark completed on code head `23d62390242e2f6a8bfffe07de0f4c7b0672c88a`: [workflow run 42513951588](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42513951588), [aggregate artifact 13630946780](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42513951588/artifacts/13630946780), SHA-256 `469ffb31f9721afa2272454e9854fb6453de9e213e19def78549db2a7ba16b32`.

| Dataset | Model profile | Eligible | Candidate availability | Exact (scored-only) | CER | PER |
|---|---|---:|---:|---:|---:|---:|
| UGTPHON test | MFA Hangul | 2,703 | 99.0381% | 15.1289% | 27.3038% | 28.5421% |
| UGTPHON test | MFA Jamo | 2,703 | 100% | 16.0562% | 24.5200% | 25.5353% |
| SIGMORPHON 2021 Korean | MFA Hangul | 999 | 99.8999% | 24.6493% | 17.3079% | 20.6270% |
| SIGMORPHON 2021 Korean | MFA Jamo | 999 | 100% | 24.8248% | 17.1632% | 20.4528% |

**Interpretation and limits:** Hangul and Jamo are two input/model variants from one MFA family, not two independent engines. The SIGMORPHON source has 1,000 raw rows; 999 satisfy the shared scorer's eligibility filter. MFA is an isolated comparison-only baseline; it does not feed the production IPA→Ukrainian pipeline. The 56-symbol phone inventory is enforced, but the identity-to-IPA assumption still needs independent Korean phonetics review. Model/dictionary training lineage and overlap with benchmark sources remain open. Model-card WER/PER figures are not these project-run scores.

### Current task ledger

| Area | State | Evidence / acceptance boundary |
|---|---|---|
| Main-head software verification | **DONE_VERIFIED** | Four exact-head workflows above pass. |
| MFA Hangul/Jamo diagnostic execution | **DONE_VERIFIED** | Four dataset/model reports, checksums, strict grapheme handling, top-1 policy and artifact verified. |
| MFA phone-inventory linguistic interpretation | **PARTIAL** | 56 symbols are allow-listed; independent confirmation that every identity-mapped phone is IPA remains required. |
| MFA training-data lineage and overlap | **TODO** | Inspect upstream dictionary/model training sources and overlap with UGTPHON, SIGMORPHON/WikiPron and other registered datasets. |
| Independent Korean IPA review | **BLOCKED** | Requires qualified independent reviewer and a reviewable symbol/profile packet. |
| Independent Ukrainian target validation | **BLOCKED** | Requires independently sourced/adjudicated Korean IPA and Ukrainian receiving-language review; current renderer regression is not accuracy certification. |
| Historical 236/239 candidate membership proof | **PARTIAL** | Reconstructed candidate cohort remains useful, but the original selector/list has not been independently recovered. |
| Raw `ㅠ` source-span matching | **BLOCKED** | Revalidate raw source offsets before matching the two non-speech rows to normalized runtime strings. |
| KsponSpeech / NIKL 2022 | **BLOCKED** | Account/portal access and exact dataset terms are not cleared. |
| ByT5 / CharsiuG2P inference | **DEFERRED** | Existing default-off research policy; not counted as a pass. |

**Readiness:** software-verified, evidence-scoped research prototype. **Not release-ready and not independently research-certified.** The successful software workflows and executed benchmarks do not close specialist linguistic review, source-lineage, or Ukrainian target-accuracy gates.

### Repository workflow decision

The four external references are already reviewed in [ENGINEERING-WORKFLOW-REFERENCE-AUDIT-2026-11-06.md](ENGINEERING-WORKFLOW-REFERENCE-AUDIT-2026-11-06.md). Their useful practices—explicit acceptance gates, exact-head evidence, composable skills, root-cause debugging, focused regression tests and reproducible benchmark reporting—are adopted selectively. Their code, skills, hooks, state stores, artwork and benchmark data are not vendored. The existing canonical registers and workflows remain authoritative; no duplicate planning or gate framework is introduced.

### Branch policy for this continuation

All new work in this continuation is committed directly to `main`, as requested. No open PRs existed at inspection. The 28 non-main refs are historical/supporting refs; they are not merged blindly or deleted as a cosmetic cleanup. The repository's earlier audit records the previous full branch comparison and branch trees inspected at that time. Physically reducing the GitHub branch list to only `main` is a separate destructive ref-deletion operation; it is not necessary to consolidate code already present on `main`, and is intentionally not performed here.

---

## Final continuation audit — 2026-11-08

### Repository and commit state

- Starting main commit for this continuation: `893619785c8fc7c8417cc8da0690d84fcb8d8dbb`.
- Work remained directly on `main`, following the existing owner preference; no branch was created.
- Runtime/benchmark code snapshot: `668dbad14568e8472594937558500500102b3f95`.
- Main immediately before this final audit update: `ef39cb5f0a7429b86d9770c85e6e3b0d1760494d`.
- The final commit is the commit containing this audit update; its exact SHA is provided in the final execution report.
- Open-PR API listing returned no open PRs at inspection. No user branches were deleted, no force-push occurred, no PR was merged blindly and no release was published.

### Completed outcomes

**Five executable benchmark tracks across three datasets** (not five independent corpora):

1. UGTPHON — 10-engine Strict IPA and Broad sensitivity.
2. SIGMORPHON 2021 Korean — 10-engine Strict IPA and Broad sensitivity.
3. UGTPHON — Kozak Kim Browser Strict / Soft / Super-soft.
4. Seoul SLR113 — Kozak Kim three-mode Hangul surface pronunciation.
5. Seoul SLR113 — Kozak Kim three-mode phonemic IPA via the versioned 36-symbol adapter.

Full 10-engine artifact: [run 42487350896](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487350896), artifact `13621335293`. Native/Browser Strict parity matched 2,703/2,703 surface outputs and 2,702/2,702 resolved raw IPA and Broad IPA outputs.

### Seoul Corpus import and benchmark

- OpenSLR SLR113 label archive downloaded in GitHub Actions only; audio archive not downloaded.
- Label archive SHA-256: `63c3f8ffa6976307a732689d6c5be7b2db4ec20f14bf276faf98c886add0d24b`.
- 240/240 TextGrid files parsed; 1,680 interval tiers; 2,671,221 interval annotations.
- 231,626 aligned Hangul surface word pairs (54,868 unique source/reference pairs).
- 36 observed phoneme symbols mapped through `data/korean/ipa/seoul-corpus-phonemic-ipa-v1.json`, derived from Yun et al. (2015), Table 3, DOI `10.13064/KSSS.2015.7.2.103`.
- 1,134,781 mapped phone tokens; 70,660 non-phone/unmapped intervals excluded. 231,625 word-level phonemic IPA pairs generated; six phone-boundary conflicts and one non-phone/unmapped word excluded.
- No TextGrid files, audio, or word/IPA pair JSON are committed or uploaded. Disclosure: intermediate artifact 13621412269 contains a distinct phoneme-tier label inventory, including some short laughter-tag text, but not full TextGrid/audio/word-pair data; it expires 2026-12-08. Final artifact 13623457737 (rerun 42496539257) was inspected and contains aggregate metadata/metrics only, with no raw label-value map; future artifacts are retained 7 days. The corpus is CC BY-NC 2.0.
- Seoul workflow: [run 42496539257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257), artifact `13623457737`.

### Seoul mode results

| Reference | Mode | Coverage | Exact scored-only | Exact coverage-adjusted | CER scored-only | Heuristic / typed fallback |
|---|---|---:|---:|---:|---:|---:|
| Hangul surface | Strict | 97.0375% | 57.1537% | 55.4605% | 24.5421% | 0 / 0 |
| Hangul surface | Soft | 87.0006% | 56.2055% | 48.8991% | 26.3641% | 26,057 / 0 |
| Hangul surface | Super-soft | 83.4924% | 56.8509% | 47.4662% | 26.3118% | 38,207 / 29 |
| Phonemic IPA | Strict | 97.0375% | 14.1166% | 13.6984% | 39.9210% | 0 / 0 |
| Phonemic IPA | Soft | 87.0005% | 14.7969% | 12.8734% | 40.8696% | 26,057 / 0 |
| Phonemic IPA | Super-soft | 83.4923% | 15.3788% | 12.8402% | 40.4053% | 38,207 / 29 |

Strict has the best coverage-adjusted Exact and lowest CER in both Seoul reference layers. On common scored subsets Strict wins every Exact comparison; Soft and Super-soft have higher scored-only Exact only because they score fewer source-resolved cases. Soft and Super-soft outputs are identical on their common scored set. The IPA reference is phonemic, not narrow phonetic gold; the adapter and cross-runtime profile remain unadjudicated by an independent specialist. These scores do not validate Ukrainian target rendering.

### Documentation, data and tests updated

- README, methodology, benchmark suite register, acceptance gates, source register, coverage matrix, repository audit and master handoff updated in place.
- Source register: 230 records; 12-column CSV integrity checked after repairing quoting.
- Added metadata-only Seoul TextGrid inventory script and tests; added temporary word-pair extraction and separate Hangul surface / phonemic IPA benchmark runners.
- Added the versioned 36-symbol phonemic IPA adapter JSON with explicit affricate and fortis serialization notes.
- Existing IPA-first pipeline, production engine, 236-case review queue, source-backed lexical controls and original g2pK 0.9.4 vendor baseline preserved.
- No production phonology or lexical exception was promoted from Seoul results.

### Verification actually completed

| Workflow | Result | Evidence |
|---|---|---|
| 10-engine UGTPHON + SIGMORPHON, three Browser modes and Native/Browser parity | **PASS** | [42487350896](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487350896) |
| Seoul TextGrid inventory + surface + phonemic IPA, all three modes | **PASS** | [42496539257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257) |
| Python 3.11/3.12/3.13, web/npm tests and build, wheel install, teacher-corpus audit | **PASS** | [42491874801](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42491874801) on `de1d9b10f31e4ea730fc7c5940753c42f54ab3a1` |
| Python regression/data integrity and Browser regression/build | **PASS** | [42491874749](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42491874749) on `de1d9b10f31e4ea730fc7c5940753c42f54ab3a1` |
| Master table and research corpus artifacts | **PASS** | [42491874837](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42491874837) on `de1d9b10f31e4ea730fc7c5940753c42f54ab3a1` |

Intermediate CI failures during this continuation were not hidden: early Seoul inventory attempts exposed nested ZIP layout, AppleDouble sidecars, UTF-16 encoding and a counter bug; intermediate docs/source-register runs exposed stale test wording and CSV quoting. Each issue was corrected, and the later complete test and system-verification workflows above passed. No local full-repository pytest/npm run is claimed; GitHub Actions is the verification evidence. GitHub Pages deployment was cancelled by subsequent commits and is not claimed as deployed. Neural ByT5 and CharsiuG2P remained skipped under the existing default-off policy.

### Remaining task ledger

| Task | State | Blocker / acceptance criterion |
|---|---|---|
| Independent review of Seoul phoneme-to-IPA adapter | **TODO** | Korean phonetics reviewer to approve Table 3 serialization (ʨ→tɕ; asterisk fortis→͈) and phonemic-vs-phonetic comparison boundary. |
| Ukrainian target renderer validation on Seoul | **DEFERRED** | Seoul contains Hangul and phonemic IPA gold, not independently adjudicated Ukrainian target forms. |
| KsponSpeech | **BLOCKED** | AIHub access/account and original dataset terms; Hugging Face mirror's empty license field is not permission. |
| NIKL 2022 Daily Conversation | **BLOCKED** | NIKL portal application and exact corpus license/terms; no access token/data obtained. |
| SIGMORPHON sealed-holdout status | **PARTIAL** | Verify source split and training overlap before calling it a sealed holdout. |
| 236-case independent adjudication | **PARTIAL** | 213 cases not individually adjudicated, 22 ABSTAIN, 1 provisional RETAIN; no promotion to gold or production. |
| Neural ByT5 / CharsiuG2P | **DEFERRED** | Existing default-off policy; requires model/runtime and data provenance review. |
| Release readiness | **NOT READY** | Independent linguistic review, Ukrainian target validation, corpus-rights review and full holdout adjudication remain incomplete. |

**Final disposition:** software-verified research prototype; not independently research-certified and not release-ready. The five benchmark tracks are reproducible, but the three datasets have different reference conventions and the Seoul phonemic IPA adapter still requires specialist review.


---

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

### Remaining evidence limits

- The Broad sensitivity profile remains `research-only-unadjudicated`; its feature collapses are documented and are not normative IPA gold.
- UGTPHON has been inspected during project research; SIGMORPHON is a public paired lexical file with transcription-convention and possible training-overlap limitations.
- The two benchmark datasets do not validate Ukrainian target rendering.
- Neural ByT5 and CharsiuG2P jobs were skipped under the existing default-off research policy.
- Seoul Corpus now has two executed three-mode tracks (Hangul surface and phonemic IPA) on the label-only archive; KsponSpeech and NIKL 2022 remain access/terms-gated and unscored.

Reproduce from [run 42487350896](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487350896), artifact `13621335293`.

---


## Superseding current-main status — 2026-11-07

**Current branch:** main. **Audited starting commit for this continuation:** `e72856c1f03bfb775805748f96ec23889ca2e60f`. PR #456 is the latest merged implementation (squash merge `18f5529b9100ea6e4f7c176c9627bacf1fc52585`). The latest current-main CI state is recorded in the 2026-11-07 continuation below; it supersedes all older verification statements. The documentation status was first reconciled on main in commit 249c2e7ce7556a0acf07f7fe9cb6fe77ebd1e96c and then refined in commits 365bfd702faf75697b0a13dda897f6d007d2ae2a, 77956a8cc1f770907749f822cb0874c820f14e25, 45131bf0aec048f39c9c103c2aa10e695e21c12d and 89369e3337661f76588c469d2cd173534dcd5273; this section supersedes older snapshot statements below; the dated audit trail is retained.

### 236-case task ledger

| Work item | Status | Evidence / acceptance boundary |
|---|---|---|
| Reconstructed 236-row occurrence inventory | DONE_VERIFIED as an inventory | Candidate replay and registers exist; original historical 236/239 selector membership is not proven |
| 15 exact standard-form runtime dispositions | DONE_VERIFIED | Ten exact integrations plus five pre-existing exact licenses; occurrence-scoped and source-backed |
| 181 profile-convention decisions (181 profile-convention cases) | DONE_VERIFIED as bounded decisions | Not 181 categorical sound-change rules and not speaker-specific IPA gold |
| 12 original abstentions + 28 residual cases | DONE_VERIFIED for engine-policy disposition | All 40 have explicit no-audio engine-policy decisions; the 12 abstentions + 28 unadjudicated cases remain UNRESOLVED_NO_AUDIO for speaker-specific IPA |
| Three exact typo-preserving UGTPHON recoveries | DONE_VERIFIED | PR #454 merged; Python/Browser positive and near-form negative tests passed |
| Independent Korean IPA gold for 40 | DEFERRED / EVIDENCE-LIMITED | No source audio or speaker crosswalk; no guessed narrow IPA |
| Independent Ukrainian target review / validation | DEFERRED | Korean G2P benchmarks do not measure target-layer quality |
| External reviewer outreach | DEFERRED | Not part of this execution pass; no correspondence initiated |

### Latest benchmark evidence

- **UGTPHON Korean test** (275 source rows; 2,703 eligible token occurrences): Native scored 2,701, exact 1,435 (53.1285%), CER 8.9418%, two unresolved; g2pK scored 2,703, exact 1,435 (53.0892%), CER 9.2328%. On the 2,701 paired occurrences, exact counts are equal and Native CER is lower by 0.2856 percentage points.
- **SIGMORPHON 2021 Korean test** (1,000 rows; 999 eligible words): Native scored 998, exact 358 (35.8717%), CER 14.5598%, one abstention; g2pK scored 999, exact 353 (35.3353%), CER 14.8222%. On the 998 paired words, Native exact-match rate is higher by about 0.50 percentage points and CER lower by about 0.25 points.
- **Multi-engine run** [42292493822](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42292493822) passed and uploaded artifact 13540904691 (SHA-256 54adafb0f8233b8cbd9fc88dfb2308abd8831044bab6a4be7eca6ecd5850a3cf). Optional CharsiuG2P and ByT5 inference jobs were SKIPPED by policy. These are diagnostic comparisons, not normative IPA gold or Ukrainian transcription scores.
- **Exact-head verification:** tests [42292493631](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42292493631), system verification [42292493613](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42292493613), master/research artifacts [42292493643](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42292493643), exhaustive extraction [42292493559](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42292493559), paired Native/g2pK [42292493640](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42292493640), and UGTPHON/multi-engine diagnostics [42292493815](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42292493815), [42292493822](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42292493822) all completed successfully. No local npm/pytest command is claimed in this connector-only session.

### Repository structure snapshot

At the pre-documentation main commit, the recursive tree had 838 entries (796 files, 42 directories), 179 Markdown files, 397 test files, 64 scripts, 18 workflows and 13 schemas; docs/ had 148 files and research/ 57 files. The tree count is an inventory, not a quality or completion metric. The current navigation remains README.md → docs/README.md → docs/REPOSITORY-STRUCTURE.md / docs/AGENT-WORKFLOWS.md; AGENTS.md is the repository task router; research truth remains in research/SOURCE-REGISTER.csv, research/RULE-COVERAGE.csv, research/ACCEPTANCE-GATES.md, research/DECISION-LOG.md and research/ROADMAP.md. The >1 MB append-only master handoff is preserved.

**Readiness:** software-verified bounded research prototype; not independently research-certified or release-ready. Latest Pages deployment/live smoke must be checked on the post-merge main head.

### Branch and PR reconciliation

- PR #454 was squash-merged into main as d2f942d0615df3da2a973a2709f8738f65da18d9. Its final-release branch supplied the accepted exact-form implementation and benchmark evidence.
- PR #447 and its 40-case no-audio engine-policy decisions are already integrated in main. The 40 policy dispositions do not change the 40 unresolved speaker-specific IPA-gold statuses.
- PR #448 was closed as superseded: its documentation-only reconciliation was replaced by the updated mainline README, docs index, repository map, research index, acceptance gates, roadmap and audit.
- PR #455 was closed without merge because its remaining unique scope couples rights/notice work with blinded external-review packet tooling. The user requested no letters or external review; no packets were generated or distributed and no reviewer was contacted. The branch is preserved for possible later use; its changes were not represented as merged.
- The branch inventory contains 22 refs (main plus 21 supporting/historical branches). Main is the only active execution branch for this continuation. Remaining refs were compared against main; older/superseded attempts were not merged blindly because their histories diverge after squash merges and several represent earlier snapshots of work already accepted through PR #447/#454. No branch was deleted and no force-push was used.

---

## Historical audit baseline and scope


Repository: [ClippyFirst/Korean-Ukrainian-Phonetic-System](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System).

- Default branch at start: `main`, commit `043754498f3ad8a17aa6c13b5f643b197536da8a`.
- Working branch: `research/236-candidate-review-2026-11-05`.
- Working-branch snapshot for this audit: `9fa7b589ae881c497ea0800b3ae0886ce1990bfd` (before this final audit/handoff commit).
- PR #436 is the single active integration PR. PR #437 was closed as superseded after all 13 of its changed paths were confirmed present and reconciled on #436; its source branch is preserved.
- Recursive tree at the working-branch snapshot: 831 entries (789 files, 42 directories), 177 Markdown files, 394 files under `tests/`, 64 scripts, 18 GitHub Actions workflows and 13 schemas; `docs/` contains 146 files and `research/` 55. Seven repository-local skills are present.

This is a repository-state, 236-case implementation and documentation-structure audit. It is not an independent Korean IPA adjudication, Ukrainian reader study, source-rights opinion, or local clean-room test run.

## 236-case evidence and runtime decision

The reconstructed cohort contains 236 occurrence rows, not 236 independent phonological rules or independent speakers.

| Disposition | Rows | Runtime decision |
|---|---:|---|
| `RULE_CONFIRMED_STANDARD_VARIANT` | 15 | 15 occurrences covered by exact runtime licenses (ten new exact occurrence licenses plus five pre-existing licenses); no input spelling rewrite |
| `PROFILE_CONVENTION_MISMATCH_CONFIRMED` | 181 | Keep broad/narrow profile distinctions; do not create categorical Korean sound-change rules |
| `ABSTAIN` | 12 | No runtime change; insufficient token-specific evidence |
| `UNADJUDICATED` | 28 | No runtime change; individual evidence incomplete |
| **Total** | **236** | All rows retained |

196 rows have a disposition; 40 remain unresolved. None has independent speaker-level acoustic IPA gold. The 181 profile rows are not a license to rewrite the candidate speaker's phone or to change canonical phonemic output.

Exact integrations are documented in [the 236-case engine integration record](KOZAK-KIM-236-ENGINE-INTEGRATION-2026-11-06.md) and machine-readable [occurrence-to-runtime register](../research/kozak-kim-236-engine-integration-2026-11-06.csv):
- NIKL Rule 5: exact genitive-particle eojeols `그놈의` and `자신의`.
- R008: exact eojeol/pair licenses for `정권`, `유사성`, `혐오증`; no productive `-권/-성/-증` rules.
- NIKL Rule 29: exact compound `연전연패`; three rows are repetitions of one source/token family.
- NIKL Rule 26: exact `출시미정에`.
- Five pre-existing exact licenses (`출산`, `팔자걸음`, `보일거라`, `물가로`, `안할듯`) are preserved.

`머리속에` now has an exact pronunciation-only R008 alias for `리>속`; the original spelling is preserved and no orthographic normalization or productive `머리+속` rule is introduced. No guessed IPA or Ukrainian target is added for abstained or unadjudicated cases.

## Architecture and ownership boundaries

Preserve the established transformation pipeline:

`Korean orthography → structural and supported morphological analysis → Korean phonology → IPA or typed uncertainty → Ukrainian target adaptation → Ukrainian practical orthography`.

The Python native engine, browser runtime, independent g2pK baseline, Kozak Kim/NIKL research rules, source data, generated browser projection and IPA-to-Ukrainian renderer remain distinct. No new 236-case path writes Ukrainian output directly from Hangul.

## Documentation and agent workflow

The repository remains intentionally organized by responsibility rather than by bulk-moving its large historical documentation tree. Current navigation is:
- `README.md`: product entry point and links.
- `AGENTS.md`: repository-wide agent router and non-negotiable contracts.
- `docs/AGENT-WORKFLOWS.md`: task lifecycle, skill routing and evidence discipline.
- `.agents/skills/`: four domain-specific linguistic/NIKL skills plus three general engineering, audit and review skills.
- `docs/README.md`: documentation map and authority rules.
- `docs/REPOSITORY-STRUCTURE.md`: ownership, runtime entry points and development commands.
- `research/SOURCE-REGISTER.csv`, `research/RULE-COVERAGE.csv`, `research/ACCEPTANCE-GATES.md`, `research/DECISION-LOG.md`, and `research/ROADMAP.md`: canonical research evidence and status.
- `docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md`: append-only session history; newest dated section wins.

No second source register, rule matrix, acceptance ledger or master plan has been created. Historical file paths remain stable.

## Upstream workflow reference decisions

Four supplied repositories were reviewed and are process references only:
- Unlazy: adopt explicit acceptance gates, evidence freshness, re-verification and honest handoff; do not import its checker, approval store, Stop hook, leases or Depth Tree orchestration.
- Superpowers: adopt test-first behavior changes, root-cause debugging and verification; do not force a synthetic RED test for editorial-only changes.
- Matt Pocock skills: adopt small composable procedures, clear routing and codebase-aware review; do not duplicate the skill catalogue or external tracker assumptions.
- Ponytail: adopt risk-first audits and measured benchmarks; do not import author-reported savings/quality claims as evidence about this project.

Pinned source revisions and detailed boundaries are recorded in [the 2026-11-06 workflow reference audit](ENGINEERING-WORKFLOW-REFERENCE-AUDIT-2026-11-06.md). No upstream code, skill text, hooks, plugins, artwork or benchmark data is copied.

## Task ledger

| Workstream | Status | Acceptance / blocker |
|---|---|---|
| Reconstructed 236-row ledger | DONE_VERIFIED as a preserved/reproducible cohort | All 236 rows retained; generator, provenance and row-integrity tests are included in PR #436. This is not independent IPA gold. |
| 15 exact occurrence runtime integrations | PARTIAL pending exact final-head CI | Ten new exact licenses plus five baseline licenses; new alias and profile variants have Python/browser regressions; verify exact final head. |
| 181 profile-convention reconciliations | DONE_VERIFIED as non-integration decisions | No categorical phonology changes; token-acoustic IPA remains unresolved. |
| 12 abstentions + 28 unadjudicated | BLOCKED | Need exact token audio or independent Korean IPA evidence with source/profile/prosodic context. |
| `머리속에` pronunciation alias | PARTIAL pending exact final-head CI | Exact full-eojeol alias is implemented without rewriting spelling; a general orthographic-normalization layer remains out of scope. |
| Agent routing and workflow documentation | PARTIAL pending final exact-head CI | Root guide, three general skills, workflow guide, navigation and structural test are ported into PR #436 branch. |
| Upstream reference audit (four repositories) | DONE_VERIFIED as a documented comparison | Pinned revisions and adoption/rejection boundaries documented; no upstream code copied. |
| Independent Korean IPA gold | BLOCKED | Requires qualified independent reviewers and adjudication; corpus labels/model agreement are insufficient. |
| NIKL item-level reuse rights | BLOCKED | Item-level rights classification/permission evidence remains incomplete. |
| Independent Ukrainian target validation | BLOCKED | Requires Ukrainian phonetic/orthographic reader review and acceptance tests. |
| Full local clean-install run in this session | BLOCKED | GitHub connector environment does not provide a local checkout/shell; use exact-head GitHub Actions and report no local run. |
| Release readiness | DEFERRED | Research prototype only; external linguistic and rights gates remain open. |

## Branch and PR reconciliation

- PR #436 remains the working integration branch, based on the inspected main commit `043754498f3ad8a17aa6c13b5f643b197536da8a`.
- PR #437's root `AGENTS.md`, three general skills, agent workflow guide, structural contract test and navigation changes were ported to the #436 branch and reconciled with the 236-case documentation.
- All 13 changed paths from PR #437 are present on #436; PR #437 is closed as superseded, with its branch preserved. No PR was blindly merged.
- No user branch was deleted, no force-push was used, and `main` was not modified.

## Verification snapshot

At final pre-handoff head `9fa7b589ae881c497ea0800b3ae0886ce1990bfd`, GitHub Actions had 1 successful sub-job, 5 skipped, 2 in progress and 18 queued. Multi-engine diagnostic run [42193072679](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193072679) was in progress; research morphology smoke [42193072667](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193072667) had one Kiwi smoke sub-job pass and MeCab still in progress. Tests matrix [42193072530](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193072530), Verify [42193072622](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193072622), browser G2P [42193072634](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193072634), morphology consensus [42193072645](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193072645), exhaustive extraction [42193072676](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193072676), master artifacts [42193072796](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193072796), paired native/g2pk [42193072643](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193072643), and external UGTPHON [42193072568](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193072568) were queued. Charsiu train/dev, official NIKL metadata inventory, CharsiuG2P and ByT5 were skipped by workflow policy, not passed. Earlier code/data head `37ccbd17ac764ee83e592c8434372a00195ddd68` had successful Python regression/data integrity, browser regression/build (1,398/1,398), Python 3.11/3.12/3.13, wheel install, teacher-corpus audit, browser G2P, artifact generation, exhaustive extraction, UGTPHON, paired native/g2pk and morphology diagnostics; its multi-engine diagnostic was cancelled and is not counted as passed.

No local `npm`, `pytest`, build or clean-install command was run: a container-side `git ls-remote` attempt failed because `github.com` could not be resolved. A connector-side Markdown link audit checked nine primary navigation/research documents and found zero broken relative links. CSV consistency checks confirmed 236 unique candidate rows, all 15 integration-register IDs present in that cohort, integration dispositions of 9 new / 5 baseline / 1 blocked, and 212 source-register rows. The exact-head CI queue remains the outstanding software-verification gate.

## Readiness

The repository remains a **partial research prototype**, not research-certified and not release-ready. Software integration can be verified independently; it cannot substitute for independent IPA gold, Ukrainian target review or item-level rights clearance.


## Superseding verification update — 2026-11-06 (after PR #436 merge)

The prior verification snapshot above is historical. PR [#436](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/436) is now merged. Merge commit on `main`: `da931f1fa4d95b000bfaa9a0fd54f36cebb1703c`; merged PR head: `e525a15f15eebbd472c7d81033ff2991025e5525`.

### Updated task ledger

| Workstream | Status | Current evidence / remaining acceptance |
|---|---|---|
| 236-row reconstructed cohort and provenance | DONE_VERIFIED as a reproducible cohort | 236 unique rows and reproducible register/generator checks; not independent IPA gold. |
| 14 exact occurrence runtime integrations | DONE_VERIFIED as bounded software implementation | Merged in #436; exact-head Python/browser parity and negative controls; does not imply independent pronunciation adjudication. |
| 181 profile-convention differences | DONE_VERIFIED as explicit non-integration decisions | No categorical phonology rules added. |
| 12 abstentions + 28 unadjudicated | BLOCKED | Need token audio or independent Korean IPA evidence with source/profile/prosodic context. |
| `머리속에` spelling normalization | DEFERRED / BLOCKED | Requires separately specified orthographic/semantic layer and disambiguation policy. |
| Agent routing, workflow docs and structural tests | DONE_VERIFIED as merged documentation/tooling | Included in #436; PR #437 closed as superseded, its branch preserved. |
| Four upstream workflow reference audit | DONE_VERIFIED as documented process comparison | Pinned revisions and adoption/rejection boundaries; no upstream code copied. |
| Exact-head CI for merged change | DONE_VERIFIED | All applicable completed jobs on PR head `e525a15f15eebbd472c7d81033ff2991025e5525` passed; optional NIKL/Charsiu/ByT5 jobs skipped. See run IDs below. |
| Independent Korean IPA gold | BLOCKED | Requires qualified independent reviewers and adjudication; corpus labels/model agreement are insufficient. |
| NIKL/source item-level reuse rights | BLOCKED | 208 open source-register items remain in review/manual-classification categories; permissions not inferred. |
| Independent Ukrainian target validation | BLOCKED | Requires Ukrainian reader/phonetic review and acceptance tests. |
| Full local clean-install in this session | BLOCKED | Connector-only environment has no local checkout/shell; GitHub Actions performed the available clean wheel install and build checks. |
| Release readiness | DEFERRED | Research prototype only; external linguistic and rights gates remain open. |

### Exact-head verification (PR head immediately before merge)

- Tests matrix [42193471625](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193471625): PASS — Python 3.11/3.12/3.13, web tests/build, teacher-corpus audit, clean wheel-install IPA data verification.
- System verification [42193471270](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193471270): PASS — Python regression/data integrity and browser regression/build/generated pages.
- Multi-engine IPA [42193471280](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193471280): PASS — engine comparisons, overlap audit, reviewer packets, Browser same-occurrence run, runtime parity, SIGMORPHON, mismatch export.
- Browser G2P [42193471380](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193471380), UGTPHON [42193471364](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193471364), exhaustive extraction [42193471134](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193471134), morphology consensus [42193471411](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193471411), morphology smoke [42193471149](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193471149), corpus artifacts [42193471212](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193471212), and paired native/g2pk [42193471116](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193471116): PASS.
- Charsiu train/dev [42193471275](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42193471275), official NIKL metadata inventory and optional ByT5/Charsiu inference: SKIPPED, not passes.

The merged commit `da931f1fa4d95b000bfaa9a0fd54f36cebb1703c` was confirmed as the merge commit for PR #436. The commit-runs endpoint returned no PR-triggered runs for the merge commit itself; all listed checks are explicitly tied to the exact PR head before merge. No local npm/pytest command was executed in this session.

**Verdict:** software integration is merged and CI-verified. The repository remains a **partial research prototype**, not research-certified and not release-ready.


## 2026-11-06 — second-pass review of the 40 unresolved 236-cohort occurrences

The canonical candidate review now contains a focused evidence pass over all 12 abstentions and 28 previously unadjudicated occurrences. It corrects several scope errors (notably 아끼셔 is lenis /s/ before /jʌ/, 체험 contains /e.hʌ/, and Rule 29 phrase-level applicability requires connected-speech evidence) and records why the remaining comparator mismatches cannot yet be promoted to IPA gold.

The unresolved count remains 40 (12 abstentions + 28 unadjudicated). No runtime rule, benchmark gold, IPA target, or Ukrainian target changed. This is an evidence-gated decision, not an assertion that the cases are unimportant: source audio/speaker mapping and two independent Korean IPA annotations remain the acceptance blockers. See [the canonical candidate review](../research/kozak-kim-236-candidate-review-2026-11-05.md#2026-11-06--focused-second-pass-review-of-the-remaining-40-occurrences).


## 2026-11-06 — PR #441 follow-up: 236-case runtime coverage and parity correction

- PR #441 remains the active implementation branch, based on main `07c0233fa7aaee18cbfde82f764ac9061a0fb24d`. The 236-row ledger remains 15 `RULE_CONFIRMED_STANDARD_VARIANT`, 181 `PROFILE_CONVENTION_MISMATCH_CONFIRMED`, 12 `ABSTAIN_PENDING_INDEPENDENT_IPA_REVIEW`, and 28 `NOT_INDIVIDUALLY_ADJUDICATED`.
- All 15 standard-form/rule occurrences have explicit runtime dispositions (10 newly integrated on this branch, five preserved from baseline). The 181 profile rows are not promoted to productive phonological rules. The 24 fortis `ɕ͈→s͈` operations occur in 24 occurrence IDs across 19 source rows; 23 are before /i/ and one is before /jo/. Kong & Kang (2021) show context- and gender-specific fronting of /s͈i/ closer to [s] than [ɕ], so no generic [ɕ͈] variant is accepted.
- Code correction commit `dcf1726212e16719b0fdc03311e5903448151e8b` aligns Browser optional lenis [ɕ] variants with Python's evidence-scoped /i, ye, ya/ set, removes unsupported `/jʌ, jo, ju/` candidates, and handles post-rule coda-ㅅ resyllabification for IDs 143 (`멋있노`), 538 (`멋있어`), and Rule 13 context cases 475, 2392 and 2667. Regression tests cover six resyllabified forms, supported contexts, out-of-scope negative controls, and fortis negative controls.
- The current profile disposition for IDs 143 and 538 is confirmed in `research/kozak-kim-context-adjudication-2026-11-05.csv`; older prose saying they remain open is superseded. ID 538 has direct NIKL Q&A 306166 support for the [머시써] surface variant. This is a broad-vs-narrow profile reconciliation, not speaker-specific acoustic IPA gold.
- No canonical IPA, phonemic output, Ukrainian target, or benchmark gold changed. The 12 abstentions and 28 unadjudicated occurrences remain blocked on source audio, speaker crosswalk, and independent Korean IPA annotation. No local pytest/npm run is claimed in this connector-only environment. The master handoff section was updated in PR #441, but it still contains stale snapshot metadata (implementation head 0d158a..., fortis count 22, and CI pending). A later full-file correction was rejected by the available content action; the final merge SHA, exact verified code/test head, and current CI statuses are recorded here and in the PR description. Do not treat those stale master-handoff fields as current.
- Exact-head CI for the final PR #441 head is the remaining software acceptance gate. Optional NIKL metadata, Charsiu and ByT5 jobs are skipped by policy, not passed. PR #439 remains separate and open with its previously recorded rights-audit test failures.


## 2026-11-06 — post-merge verification of the 236-case completion

- PR #441 was merged into main with merge commit `f89c475c56796119e87130367fc15926b2428220`; the verified implementation/test head was `847cdb240aadc2c9343127fbb7de6dafad0441d4`.
- Exact-head core checks on `847cdb2`: Python 3.11/3.12/3.13, wheel install, teacher-corpus audit, web checks, Python regression/data integrity, browser regression/build, Browser G2P, UGTPHON Korean split, paired native/G2PK comparison, Kiwi+MeCab-Ko consensus, research morphology adapter smoke, exhaustive test-case extraction, and master corpus artifact generation all **PASS**.
- Official NIKL metadata inventory, Charsiu and ByT5 optional jobs were **SKIPPED**, not passed. Pinned multi-engine workflow `42215019081` remained **IN_PROGRESS** at the multi-engine comparison step; its later browser parity and SIGMORPHON steps had not yet run. Do not claim this benchmark passed.
- The candidate ledger remains 236 rows: 15 standard-rule cases implemented/preserved, 181 profile-convention rows handled without new categorical phonology, 12 abstentions and 28 unadjudicated rows remain evidence-limited. The 24 fortis `[ɕ͈]→/s͈/` operations occur in 24 occurrence IDs across 19 source rows; 23 are before /i/ and one is before /jo/. Direct 2021 acoustic evidence is speaker- and context-specific and does not support [ɕ͈] as a generic IPA value; exact cohort speaker/audio evidence remains required.
- No local pytest/npm command is claimed; all verification above is from GitHub Actions. No release was published.


## Superseding continuation snapshot — 2026-11-06 after PR #441/#442 merge

**Current default-branch baseline:** `main` at `2e9647540e1be47571579f71b7466393172a2a6d`. **Continuation branch:** `research/236-residual-review-2026-11-06`. PR #441 (runtime) and #442 (post-merge documentation) are merged. The 236-case status is unchanged: 15 exact standard-form occurrences with runtime dispositions; 181 bounded profile-convention decisions; 12 abstentions; 28 unadjudicated occurrences. All 236 source rows remain retained and 40 remain evidence-limited.

### Corrected current task ledger

| Workstream | Status | Current acceptance / evidence |
|---|---|---|
| 236-row candidate ledger and provenance | DONE_VERIFIED | Reconstructed cohort retained; repeated tokens are not independent speakers; no independent IPA gold implied. |
| 15 standard-form runtime dispositions | DONE_VERIFIED | Ten new exact licenses plus five baseline licenses; PR #441 merged. Current-main tests and system verification pass. |
| 181 profile-convention reconciliations | DONE_VERIFIED as bounded non-integration decisions | Optional variants are narrowly scoped; no categorical rule promotion or speaker-specific claim. |
| 24 fortis [ɕ͈]→/s͈/ edit operations in 24 occurrence IDs across 19 source rows | BLOCKED | 23 are before /i/, one before /jo/ (ID 96); 22 forms contain ㅆ and two are coda-triggered fortition. No generic [ɕ͈] variant is accepted; token-level IPA requires exact speaker/audio evidence. |
| 12 abstentions + 28 unadjudicated occurrences | BLOCKED | Original token audio, speaker crosswalk, two independent Korean IPA annotations, blind reconciliation; then separate Ukrainian target review. |
| Multi-engine unmapped-Broad generated artifact | PARTIAL | Exact PR #441 head run 42215019081 failed at `cmp`: generator emitted 25 rows, tracked CSV has 26 including now-integrated ID 2490. Downstream Browser parity and SIGMORPHON jobs were skipped. Regenerate artifact from pinned inputs, inspect full row-level diff, rerun workflow. Do not weaken byte comparison. |
| Current-main tests/build/data/deploy workflows | DONE_VERIFIED for main `2e9647540e1be47571579f71b7466393172a2a6d` | Tests 42216016963, Verify 42216016988, master artifacts 42216016940, Pages 42216016937 all success. These do not supersede the separate multi-engine failure. |
| Four upstream workflow references | DONE_VERIFIED | Existing pinned audit; adopt process practices only; no code/skills/hooks copied. |
| Independent Korean IPA gold | BLOCKED | Qualified reviewers and blind adjudication absent. |
| Independent Ukrainian target validation | BLOCKED | Independent reader/phonetic review and acceptance tests absent. |
| Source-rights PR #439 | PARTIAL / leave untouched | Open PR is 56 commits behind current main; exact-head tests and verify failed (runs 42200300941, 42200300947). Reconcile selectively on a current branch; do not merge stale branch blindly. Citation-only evidence is not the same as copied/redistributed material. |
| Release readiness | DEFERRED | Partial research prototype; not research-certified or release-ready. |

### Runtime and evidence boundary

No further 236-case runtime rule is justified by the reviewed residual evidence. In particular, the 24 fortis sibilant operations are not closed by the lenis /i, ye, ya/ coarticulation result; the two /ɘː/ vs /ʌː/ cases are profile-symbol questions; and phrase-level Rule 29 candidates require token-level prosodic evidence. The 12 + 28 evidence-limited rows must not receive guessed IPA or Ukrainian outputs. The next linguistic acceptance step is independent annotation, not another heuristic.

### Current verification facts

- Main `2e9647540e1be47571579f71b7466393172a2a6d`: tests, system verification, generated master/research artifacts and Pages deployment all succeeded (run IDs above).
- Multi-engine exact-head run [42215019081](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42215019081): engine comparison and reviewer packet steps succeeded; mismatch-queue export `cmp` failed at byte 86966 / line 26. Later Browser parity, native/browser parity and SIGMORPHON jobs were skipped. ByT5/Charsiu optional inference jobs were skipped by policy.
- No local pytest/npm/build was run: container-side GitHub clone failed because github.com DNS could not resolve. Connector-reported Actions results are not represented as local tests.

The master handoff remains preserved as the historical append-only record. The current superseding continuation is recorded in this audit and the 236-case integration record; direct full-file append to the oversized handoff is blocked by the available content-write limit.

## Superseding continuation snapshot — 2026-11-06

Current main is `2e9647540e1be47571579f71b7466393172a2a6d`; PR #441 (runtime) and #442 (post-merge docs) are merged. The 236-row cohort remains 15 exact standard-form occurrences with runtime dispositions, 181 bounded profile-convention decisions, 12 abstentions and 28 unadjudicated rows. All rows remain retained; 40 remain evidence-limited.

The 24 fortis [ɕ͈]→/s͈/ edit operations occur in 24 occurrence IDs across 19 source rows; 23 are before /i/ and one is before /jo/ (ID 96). Kong & Kang (2021) show age- and gender-conditioned fronting of word-initial /s͈i/ in young women, but explicitly describe it as closer to alveolar [s] than post-alveolar [ɕ]. This does not support an optional [ɕ͈] IPA variant for unknown speakers; the /jo/ case also remains unresolved. The two /ɘː/ vs /ʌː/ differences remain profile-symbol questions. The 12+28 residual rows require original audio, speaker crosswalk and two independent Korean IPA annotations; phrase-level Rule 29 candidates also require prosodic-boundary evidence. No further production rule is justified by current evidence.

Multi-engine run [42215019081](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42215019081) on exact PR #441 head `847cdb240aadc2c9343127fbb7de6dafad0441d4` **FAILED** at generated-artifact `cmp`: generator output had 25 unmapped-Broad rows, tracked CSV had 26, including occurrence 2490 (`머리속에`) now covered by the exact alias. Failure: byte 86966 / line 26. Downstream Browser same-occurrence parity, Native/Browser parity and SIGMORPHON jobs were skipped; optional ByT5/Charsiu jobs were skipped by policy. Regenerate the tracked CSV from the pinned generator/corpus, inspect the full row-level diff, and rerun the entire workflow. Do not weaken the byte comparison.

Current-main checks for `2e9647540e1be47571579f71b7466393172a2a6d`: tests 42216016963, system verification 42216016988, master/research artifacts 42216016940 and Pages deployment 42216016937 all succeeded. These do not supersede the separate multi-engine failure. No local pytest/npm/build ran; GitHub DNS resolution failed in the container.

PR #439 remains open and was left untouched: its branch is 56 commits behind current main; its exact-head tests and verification failed (42200300941, 42200300947). Do not merge blindly. The four upstream workflow references are already documented as process-only adoption; no upstream code or duplicate orchestration is needed.

**Current status:** cohort and 15 runtime dispositions DONE_VERIFIED; 181 profile reconciliations DONE_VERIFIED as non-integration decisions; 24 fortis operations BLOCKED for token-level IPA adjudication (2021 acoustic evidence does not support generic [ɕ͈]; exact speaker/audio needed); 40 abstained/unadjudicated rows BLOCKED; multi-engine artifact PARTIAL pending regeneration/reverification; current-main ordinary CI DONE_VERIFIED; independent Korean IPA and Ukrainian target review BLOCKED; release readiness DEFERRED (partial research prototype).

### Generated diagnostic queue reconciliation — 2026-11-06

The tracked unmapped-Broad CSV has now been regenerated from artifact 13501009061 of exact-head run 42215019081, using the workflow's pinned generator output. A row-by-row comparison found exactly one stale row: occurrence 2490 (`머리속에`), already covered by the exact pronunciation alias merged in PR #441. No other occurrence rows changed. The refreshed CSV now contains 25 rows and preserves the generator artifact's exact 89,638-byte content (Git blob SHA `15655fa35b74251c8c0fdd6e2b6dc973d3bba631`). This repairs the known stale snapshot; acceptance remains PARTIAL until the full multi-engine workflow reruns and the downstream Browser parity/SIGMORPHON jobs complete.

### Master handoff preservation note

The original master handoff blob `b49170395fa7f67ee50f29e32def5349fe92fef3` has been restored unchanged on this branch. A content-write attempt returned a truncated replacement because the handoff exceeds the available safe write path; the branch was corrected by restoring the exact original blob through the Git data tree API. No master-history content is changed in the final branch tree. This audit and the 236-case integration record are the current superseding continuation. Appending directly to the oversized master handoff remains BLOCKED by the connector write limit.

## 2026-11-06 — superseding fortis sibilant evidence review: no runtime change

The previous audit treated the 24 `ɕ͈→s͈` operations as unresolved and misstated their row count. Reconstructed from the 236-row ledger, these are **24 occurrence IDs in 19 source rows**; 23 reference forms contain [ɕ͈i], and only ID 96 (`똥꼬쑈`) is [ɕ͈jo]. Twenty-two forms contain orthographic ㅆ; two coda-triggered fortition cases are IDs 481 (`했을시`) and 551 (`실시간`).

Evidence reviewed:
- Holliday 2014 JASA describes both lenis-aspirated /sh/ and fortis /s*/ as typically palatalized before /i/ or /j/, but this is background in a perception study (SRC-HOLLIDAY-2014-JASA).
- Holliday 2016 Phonetica notes that fortis /s*/ may palatalize less consistently; its experiment is perceptual (SRC-HOLLIDAY-2016-PHONETICA).
- Holliday & Reidy 2016 places the /s*/ palatalization statement in poster background; it does not report speaker-level or token-level fortis-palatalization results from its six-speaker production sample (SRC-HOLLIDAY-REIDY-2016-PRODUCTION).
- Kong & Kang 2020 report palatalized variants before /i/ in an abstract covering /s/ and /s'/ but do not disaggregate the category (SRC-KONG-KANG-2020-SEOUL-SIBILANTS).
- **Kong & Kang 2021 provide direct acoustic constraints.** They analyze 39 adult Seoul Korean speakers and 1,832 sibilant tokens. Young female word-initial /s͈i/ shows age-related spectral fronting, but the authors explicitly describe the variant as closer to alveolar [s] than post-alveolar [ɕ], and the effect is context- and gender-specific (SRC-KONG-KANG-2021-SEOUL-SIBILANT-AGE-GENDER).

**Implementation decision: no [ɕ͈] runtime variant is accepted.** Keep canonical broad [s͈] unchanged in Python and Browser; do not add [ɕ͈] to broad or narrow output and do not map an unobserved speaker-conditioned fronting variant into Ukrainian. The 23 /i/ cases are not resolved by the 2021 finding because it does not support [ɕ͈]; ID 96 /jo/ remains separately unsupported. The 24 mismatches remain part of the 181 profile-convention cases, not the 40 abstained/unadjudicated rows. Exact speaker identity and token audio are required for any individual alternate IPA decision.

The data-inventory test `test_fortis_sibilant_candidate_inventory_has_exact_context_distribution` now records the 24 operations, 24 occurrence IDs, 19 source rows, 23 /i/ contexts and the single /jo/ case. Existing negative controls keep `씨` as a no-variant case in the broad research profile. No runtime code change is accepted from this evidence review.


## 2026-11-06 — source redistribution rights gate

The source-rights PR #439 was reviewed and its useful scope distinction is being ported with corrected tests and a negation-aware usage classifier. The current source register contains **213 rows, 12 columns and zero structural errors**. The read-only audit classifies citation-only references separately from actual retained material; the strict gate only blocks a positive copied/included/redistributed artifact whose item-level license remains unresolved. Phrases such as `no IPA-Dict corpus file copied` are not positive redistribution claims.

### Current item-level disposition

- `SRC-UGTPHON-EMNLP-2026`: the official UGTPHON Korean subset `ko/LICENSE` explicitly declares Apache-2.0. The repository retains 39 selected context excerpts under that subset-level grant, with attribution and the license notice preserved; it does not include the full dataset or separate IPA-Dict targets. This is an actual reuse, but an item-level license is recorded. The UGTPHON provenance note about MultiLexNorm++ remains documented separately; it is not a reason to misclassify the explicit Korean-subset license as unknown.
- `SRC-IPA-DICT-KO`: the source is used indirectly as provenance for UGTPHON gold; no IPA-Dict corpus file or target annotation is copied into this repository. The audit's negation-aware matcher must not flag the words `no ... copied` as redistribution.
- Citation-only academic papers and official references remain citation-only; research use does not itself waive copyright, but citation without copied source material is not a redistribution blocker.

The strict source-rights audit currently yields **zero unresolved positive-redistribution blockers**. The informational triage counts are 4 item-level licenses recorded, 1 not-applicable, 37 citation-only/no-reuse, 162 review-required and 9 manual-classification-required; the last two categories include references that are not redistributed and therefore do not block the strict gate. The exact counts are generated by `npm run audit:source-register`; `npm run audit:source-rights` is the release gate and must exit 0.

Acceptance requires the CSV parser/rights tests, a passing `npm run audit:source-rights`, and the same command in the GitHub Actions verification workflow. The audit is a triage tool, not legal advice; it never grants permission or infers rights from academic purpose alone.


### Artifact reconciliation follow-up — 2026-11-06

Recovered the original multi-engine ZIP from run 42215019081 and compared its generated queue to the tracked CSV. The 25 generated rows are unchanged; the sole extra tracked row is occurrence 2490 (`머리속에`), now licensed by the exact pronunciation alias. The tracked CSV has been replaced on continuation branch `research/236-residual-review-2026-11-06` with the exact generator-produced file, commit `8b87cd63bb145ccd8611144331dad20f1ad6663a`. No expected counts were changed and no rows were manually rewritten. Status improves from stale artifact identified to **artifact reconciled / CI rerun pending**; multi-engine acceptance remains PARTIAL until downstream parity and SIGMORPHON jobs pass on the corrected branch.


### Ledger correction and current CI state — 2026-11-06

The exact fortis inventory is **24 occurrence IDs across 19 source rows**, not 23 occurrence rows: 23 are /i/ contexts and one is /jo/ (ID 96). The table above has been corrected to this exact inventory. The unmapped-Broad CSV is no longer awaiting regeneration: it has been replaced with the exact 25-row output from the recovered CI artifact. Its remaining status is **CI rerun pending**, not artifact-generation pending. On the final branch head `2e4a76cc33fd55400f9de08ae9467ef1c2f45002`, multi-engine workflow run 42225608310 is pending with no jobs reported yet; ordinary tests 42225608150, system verification 42225608125, Browser integration 42225608073 and exhaustive extraction 42225608074 are queued/in progress. Master/research artifact workflow 42225608146 succeeded. Do not claim these in-progress workflows passed.

## Superseding continuation — 2026-11-06 after PR #443 merge

**Current `main`:** `bb972871a207b1f703503ade980a36cf3b976085` (merge commit for PR [#443](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/443)).  
**PR #443 exact verified head:** `625d6e3171e30ae7a6aae525dfdd4ded2c5249f8`.  
**Documentation continuation branch:** `docs/repository-structure-and-navigation-2026-11-06`.

### Reconciled PRs and branches

- PR #443 was reviewed before merge: 16 changed paths, no submitted reviews or inline review threads, and GitHub reported it mergeable. Its latest exact-head CI completed successfully for all mandatory jobs.
- PR #443 merged with merge commit `bb972871a207b1f703503ade980a36cf3b976085`; it reconciles the 236-case disposition, exact generated mismatch queue, source redistribution scope, source-register tests, release script and workflow gate.
- PR #439 was closed as superseded after its intended redistribution-scope distinction and corrected negation-aware classifier were incorporated into #443. Its source branch was preserved.
- No force-push, branch deletion, release publication, branch-protection change or unrelated branch cleanup was performed.

### Current verification evidence

| Workflow | Run | Result |
|---|---:|---|
| Multi-engine Korean IPA diagnostic | [42226435101](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42226435101) | PASS — pinned engines/licences, UGTPHON and SIGMORPHON split validation, adapter tests, holdout audit, reviewer packet generation, multi-engine comparison, mismatch export, Browser same-occurrence run, Native/Browser parity and SIGMORPHON comparison |
| System verification | [42226435403](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42226435403) | PASS — browser regression, `npm run audit:source-rights`, public-page build, generated-page checks, Python regression/data integrity |
| Optional CharsiuG2P inference | same multi-engine run | SKIPPED by policy; not a pass |
| Optional ByT5 inference | same multi-engine run | SKIPPED by policy; not a pass |
| Conditional live NIKL crawl | system verification | SKIPPED because the branch did not match its research-only condition; not a pass |

The multi-engine run's required steps all completed successfully, including the export comparison and downstream parity jobs that were previously skipped by the stale generated CSV. This closes the previously recorded multi-engine artifact/parity blocker for this exact PR head. The benchmark remains diagnostic: it does not create independent Korean IPA gold or validate Ukrainian targets.

### Current 236-occurrence task ledger

| Workstream | Status | Evidence / remaining acceptance |
|---|---|---|
| Reconstructed 236-row candidate inventory | DONE_VERIFIED as a reproducible inventory | 236 unique occurrence IDs retained; original historical 236/239 selector membership remains unproven |
| 15 exact standard-form runtime dispositions | DONE_VERIFIED as bounded software implementation | Ten new exact integrations plus five pre-existing exact licenses; no spelling rewrite or unsupported productive rule |
| 181 profile-convention cases | DONE_VERIFIED as bounded non-integration decisions | Do not interpret as categorical phonology or speaker-level narrow IPA |
| 12 abstentions + 28 unadjudicated | BLOCKED | Need source/token/audio/speaker/prosody crosswalk and qualified independent Korean IPA annotation |
| Independent Korean IPA review | BLOCKED | Reviewer packets are prepared; no independent first-pass annotations or blind reconciliation are evidenced |
| Independent Ukrainian target review | BLOCKED | Requires a separate review on frozen IPA inputs |
| Strict source-redistribution gate | DONE_VERIFIED, scoped | Zero unresolved positively recorded redistribution items; informational citation-only/non-redistributed review records remain |
| Broader source reuse clearance | PARTIAL / item-specific | Any new retained third-party material requires item-level licence/permission, attribution and scope evidence; academic purpose alone is not a grant |
| Multi-engine benchmark | DONE_VERIFIED, mandatory steps | Run 42226435101 passed mandatory comparison, export, Browser same-occurrence, Native/Browser parity and SIGMORPHON steps; optional neural jobs skipped |
| Release readiness | DEFERRED | Research prototype only; independent Korean IPA and Ukrainian target validation remain open |

### Source-rights interpretation

The source register contains 213 rows and 12 columns with zero structural errors. The strict gate passed with zero unresolved positively recorded copied/included/redistributed artifacts. The generated triage also contains 162 review-required and 9 manual-classification-required references; those are not automatically redistribution blockers when the source is citation-only or not retained in the repository. This software gate is not legal advice and does not authorize future reuse. `npm run audit:source-register` is the read-only triage; `npm run audit:source-rights` is the strict release gate.

### Documentation and structure decisions

- The repository has 831 tree entries (789 files, 42 directories), 177 Markdown files, 394 test files, 64 scripts, 18 workflows and 13 schemas; `docs/` has 146 files and `research/` 55 at the current snapshot.
- Keep the flat historical `docs/` namespace. Improve discoverability through `README.md`, `docs/README.md`, `docs/REPOSITORY-STRUCTURE.md` and `research/README.md`; do not bulk-move files whose paths are referenced by tests, scripts, evidence packets and historical reports.
- Keep one canonical source register, rule coverage matrix, acceptance-gate register and execution handoff. The oversized append-only handoff remains unchanged; this audit is the current superseding continuation where the connector cannot safely append to the 1 MB handoff.
- The four upstream workflow references (Unlazy, Superpowers, Matt Pocock skills, Ponytail) remain process-only references. No upstream code, skill text, hooks, plugins, artwork or benchmark data was copied.

**Local verification boundary:** no local `npm`, `pytest`, build or clean-install command was run in this connector-only session. Exact-head GitHub Actions results above are the verification evidence; they must not be described as local execution.

**Readiness:** mandatory software verification and the pinned multi-engine diagnostic are complete for the merged PR head. The repository remains a **bounded research prototype**, not independently research-certified or release-ready.

## Post-merge handoff — PR #444 documentation integration (2026-11-06)

**Starting main for the documentation pass:** `bb972871a207b1f703503ade980a36cf3b976085` (PR #443 merge).  
**Documentation PR:** [#444](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/444), merged at `e3ca4de087dc87c215d5284e59c89bdb0bff2808`.  
**Current main at this handoff snapshot:** `e3ca4de087dc87c215d5284e59c89bdb0bff2808`.

### PR #444 scope and verification

- Updated the root README positioning/status, documentation index, repository structure guide, architecture pointer, research index, roadmap and acceptance gates.
- Appended the superseding evidence state to this repository audit; preserved the oversized append-only master handoff unchanged.
- Extended the documentation structure contract test to validate local links in the repository-structure and research indexes and to guard current benchmark/readiness evidence.
- Exact branch-head push verification [42231553988](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42231553988): PASS — Python regression/data integrity; browser tests **1,407/1,407**; strict source-rights gate; Vite build; generated-page checks. Conditional NIKL crawl SKIPPED.
- PR event system verification [42231693973](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42231693973): PASS — Python regression/data integrity, browser regression, source-rights gate, build and generated-page checks.
- PR event exhaustive register extraction [42231693721](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42231693721): PASS.
- PR event master/research artifact generation [42231693765](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42231693765): PASS.

### Post-merge main verification

| Workflow | Run | Snapshot result |
|---|---:|---|
| Tests matrix | [42231901835](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42231901835) | PASS — Python 3.11/3.12/3.13, browser tests/build, wheel-install IPA data check and teacher-corpus audit |
| System verification | [42231901990](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42231901990) | PASS — browser regression, strict source-rights gate, build/generated pages, Python regression/data integrity |
| Master/research artifacts | [42231901902](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42231901902) | PASS |
| Pages deployment | [42231902193](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42231902193) | IN_PROGRESS at deploy step at this handoff snapshot; Python 3.11/3.12/3.13, strict corpus validation, browser tests, static build and artifact upload had passed; deployment and live smoke were not yet confirmed |

The preceding Pages deployment on main commit `bb972871a207b1f703503ade980a36cf3b976085` passed in run [42230551652](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42230551652). Do not count the later in-progress deployment run 42231902193 as a pass until it completes.

### Branch and PR disposition

- PR #443 and PR #444 are merged; PR #439 is closed as superseded by #443.
- The repository branch inventory at this snapshot contains **11 branches** (main plus 10 supporting/historical branches). The task-specific documentation branch was merged; supporting and historical branches were preserved rather than deleted or force-pushed.
- No open PRs were returned at this snapshot. No unrelated branch was blindly merged or cleaned up.

**Local execution boundary:** no local shell, `npm`, `pytest`, clean-install or browser command was run in this connector-only session. All test/build/deployment statuses above are GitHub Actions evidence. The post-merge Pages run is explicitly still in progress at this snapshot.

**Final readiness:** documentation/navigation is merged and CI-verified; mandatory multi-engine comparison and scoped software rights gate are verified. The product remains a bounded research prototype, not independently research-certified or release-ready because independent Korean IPA review, independent Ukrainian target validation, and proof of original historical cohort membership remain open.


## 2026-11-06 — residual 40-case evidence register follow-through

**Working branch:** `research/236-residual-evidence-register-2026-11-06`, based on `main` at `da9f98bdba553f80ecba0614294066c2d0561966`. Existing 236-case branches were compared with main; the residual-review and other 236 support branches are ancestors/behind main, with no unmerged changes to port. No open PRs were returned at the start of this batch.

- `DONE_VERIFIED` — primary-source and literature recheck of all 12 abstentions and 28 unadjudicated occurrences; exact occurrence IDs and family crosswalks retained.
- `DONE_VERIFIED` — new machine-readable 28-row residual evidence register, with source IDs, reviewed basis, explicit no-change runtime action and reopening evidence.
- `DONE_VERIFIED` — source register adds Lee (2023), DOI 10.17959/sppm.2023.29.2.193; KCI abstract reports an incomplete, age/gender- and position-sensitive /ɛ/–/e/ merger.
- `PARTIAL` — 236-case generator and generated ledger now project residual review fields; exact-head CI and generated-artifact checks are pending for this branch.
- `BLOCKED` — no original audio or speaker crosswalk for the 40 unresolved rows; no two independent Korean IPA annotations. Therefore no new runtime rule or IPA/target gold is justified.

The 28 rows are 27 lenis-sibilant mismatch occurrences across six token strings plus one mid-front-vowel quality case. Twenty-two `아끼셔` repetitions are one source-row/token family. The 12 abstentions remain 12; the 28 remain unadjudicated. All 40 remain excluded from production adjudication. No IPA-first adapter, canonical runtime output, Ukrainian target, or benchmark gold was changed.

**Next acceptance criterion:** recover the original source audio and speaker mapping for all 40; obtain two independent, blinded Korean broad/narrow IPA annotations with syllable and prosodic boundaries; reconcile disagreements; only then review Ukrainian adaptation and add occurrence-specific runtime tests. For stylized IDs 1219/1288 also recover source normalization policy; for ID 1885 explicitly annotate /ɛː/ versus /eː/ rather than infer it from a population merger.


The runtime metadata update cites the 2023 Seoul mid-front-vowel study in both native and browser shared-Broad optional-variant notes. Added regression guards assert that the six residual sibilant token strings do not acquire canonical or optional [ɕ] under the shared Broad profile and that ID 1885's existing length is preserved. Source-register size is now 214 rows (one new citation-only research record); no license permission is inferred from citation.


## Superseding post-merge verification — PR #446 (2026-11-06)

**Starting `main`:** `da9f98bdba553f80ecba0614294066c2d0561966`.  
**PR:** [#446](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/446), merged.  
**Merged `main` commit:** `321e4a126167eab0ad31fc44ae22b587ee8c809c`.  
**PR head:** `29dc5d4634be5e6196f33ba9ab35949c22d602aa`.

### Change outcome

- Added `research/kozak-kim-236-residual-review-2026-11-06.csv`, an exact 28-row evidence register with occurrence/source-row/token crosswalks, reviewed basis, source IDs, explicit no-production-change action and reopening criteria.
- Extended the reproducible 236-case generator and generated candidate ledger with five `residual_review_*` fields; exact residual IDs and the 12 abstention IDs are pinned by regression tests.
- Added Lee (2023), DOI `10.17959/sppm.2023.29.2.193`, to the source register as citation-only research evidence. Native Python and browser shared-Broad optional-vowel metadata now cite it; canonical IPA and vowel length remain unchanged.
- Added regression guards for all six residual sibilant token strings: canonical shared-Broad /s/ remains and unsupported [ɕ] variants are not introduced. The `대한민국` optional [ɛ]~[e] candidate remains non-selective and preserves length.
- Updated the candidate review, engine integration record, roadmap, acceptance gates, audit and handoff. No production phonology rule, canonical IPA, Ukrainian target or benchmark gold changed.

### Exact-head PR verification

| Workflow | Run | Result |
|---|---:|---|
| System verification | [42236756802](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42236756802) | PASS — browser regression/build; Python regression/data integrity; conditional NIKL inventory SKIPPED |
| Tests matrix | [42236756533](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42236756533) | PASS — Python 3.11/3.12/3.13, browser, wheel install, teacher-corpus audit |
| Paired native/g2pk diagnostic | [42236756657](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42236756657) | PASS |
| Master/research artifacts | [42236756864](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42236756864) | PASS |
| External UGTPHON diagnostic | [42236756433](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42236756433) | PASS |
| Exhaustive test-case extraction | [42236756422](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42236756422) | PASS |
| Morphology consensus | [42236756578](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42236756578) | PASS |
| Multi-engine IPA diagnostic | [42236756898](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42236756898) | PASS — pinned comparison; optional CharsiuG2P, ByT5 and dependent neural pairing SKIPPED |
| Charsiu train/dev queue | [42236756752](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42236756752) | SKIPPED by policy |

### Post-merge `main` verification

| Workflow | Run | Result |
|---|---:|---|
| Tests matrix | [42254523067](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42254523067) | PASS — web, Python 3.11/3.12/3.13, wheel install, teacher-corpus audit |
| System verification | [42254523015](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42254523015) | PASS — browser regression/build and Python regression/data integrity; NIKL inventory SKIPPED |
| Master/research artifacts | [42254523078](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42254523078) | PASS |
| Pages deployment | [42254523031](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42254523031) | CANCELLED by the subsequent documentation-only push; replacement [42254864628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42254864628) queued on the current documentation commit |

### Updated disposition and remaining blockers

| Workstream | Status | Acceptance / blocker |
|---|---|---|
| 236-row reconstructed cohort and generated ledger | DONE_VERIFIED as a reproducible candidate inventory | 236 rows; historical original 236/239 selector membership remains unproven |
| 15 exact standard-form runtime dispositions | DONE_VERIFIED as bounded software integration | Ten new exact licenses plus five pre-existing licenses |
| 181 profile-convention decisions | DONE_VERIFIED as bounded non-integration decisions | Not categorical phonology rules or speaker-level narrow IPA |
| 28 residual occurrence evidence reviews | DONE_VERIFIED as evidence traceability | 28/28 rows crosswalked and reviewed; this is not IPA adjudication |
| 12 abstentions + 28 unadjudicated | BLOCKED for linguistic acceptance | Need original audio and speaker crosswalk; two independent Korean broad/narrow IPA annotations with syllable/prosodic boundaries; blind reconciliation |
| Ukrainian target review for the 40 | BLOCKED | Separate independent Ukrainian review after IPA is frozen |
| Original historical cohort membership | PARTIAL | Reconstructed selection; original 236/239 selector/member list still required |
| Release readiness | DEFERRED | Remains a bounded research prototype, not independently research-certified or release-ready |

**Execution boundary:** no local `npm`, `pytest`, build or clean-install command was run in this connector-only session. Exact-head and post-merge GitHub Actions evidence is recorded above. The oversized append-only master handoff was preserved; this dated audit is its superseding continuation. No branch was deleted, no force-push was used, and no release was published.


### Documentation navigation refresh — current `main` continuation

The root README, documentation index, repository-structure guide and this audit were reconciled after the PR #446 merge. Current `main` is `e0feeb6ac3697d026d151f3fbb78796728a1e8da`; the recursive tree remains 832 entries (790 files, 42 directories), including 177 Markdown files, 394 test files, 64 scripts, 18 workflows and 13 schemas; `docs/` has 146 files and `research/` 56 files. The documentation index now links the residual 28-row evidence register directly.

The earlier post-merge Pages run 42254523031 was cancelled when this documentation-only push superseded it. Replacement Pages run [42254864628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42254864628) was queued on the current head. The new documentation commit's tests, system verification and master/research artifact workflows were still running at this snapshot; update this status only from their final results.


### Documentation contract-test correction — 2026-11-06

The first documentation-navigation refresh exposed a structural contract: `tests/agent-workflow-structure-contract.test.mjs` requires the root README to retain links to the PR #443 baseline benchmark run `42226435101` and system verification run `42226435403`. The status rewrite had dropped those historical references. Restored both as explicitly labelled historical baseline evidence, separate from the PR #446 exact-head checks. The failure was limited to this documentation assertion: 1 of 1,407 browser tests failed and the other 1,406 passed; Python 3.11/3.12/3.13, wheel install and teacher-corpus audit passed. The corrective change is documentation-only; exact-head verification is triggered again on the current `main`.




### 2026-11-06 — no-audio adjudication of all 40 residual occurrences

**Branch:** `research/no-audio-40-case-adjudication-2026-11-06` (based on main `3570b3e5a35533739226d6bf9f0eefb1eb81fbac`).  
**Detailed decision record:** [40-case no-audio adjudication](KOZAK-KIM-40-NO-AUDIO-ADJUDICATION-2026-11-06.md).  
**Occurrence ledger:** [40-row engine-policy register](../research/kozak-kim-40-no-audio-engine-policy-2026-11-06.csv).

- **DONE implementation (pending CI):** Python and browser NIKL §29 phrase-mode handling for the explicitly spaced phrases `홍콩 영화들`, `한국 여자로`, and `첫 연애`; these are not token-specific lexical attestations; no hidden word boundaries are inferred in compact tokens.
- **DONE policy adjudication:** all 40 occurrences have `ENGINE_POLICY_RESOLVED_NO_AUDIO` decisions (12 original ABSTAIN rows + 28 focused residual rows; 17 distinct token spellings; 12 policy families).
- **BLOCKED evidence claim:** all 40 remain `UNRESOLVED_NO_AUDIO` for speaker-specific IPA gold. No audio is available by user constraint; no narrow IPA, speaker-specific [ɛ]/[e], or optional prosodic variant is fabricated.
- **Data-quality finding:** source contexts for occurrences 1219 and 1288 contain raw `ㅠ` emoticons but canonicalized text replaces them with `유`; these spans are non-speech notation and must not be treated as spoken /ju/. The runtime's standalone-jamo guard is now tested with `ㅠㅠ`.
- **Preserved:** original 12 ABSTAIN and 28 residual review statuses, source registry, IPA-first adapter boundary, and historical 236-case completion counts. No benchmark gold was rewritten.
- **New tests:** Python coverage for 40-row crosswalk, source-register integrity and emoticon normalization evidence; Python and browser exact Rule 29 phrase tests; browser no-glide/hiatus/sibilant regressions; standalone-jamo regression.

**Commands/results:** no local shell, pytest or npm command was run; this connector-only session cannot execute repository tests locally. CI on the PR head is the acceptance gate. The >1 MB append-only `MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md` was preserved; this dated audit is the concise continuation record. Do not call the implementation `DONE_VERIFIED` until exact-head CI, generated-artifact checks and any downstream jobs complete.




### 2026-11-06 — PR #447 merged; 40 no-audio engine policies integrated

**Merge:** PR [#447](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/447) squash-merged into `main`. Merge commit: `3c93a92e9b48c2a1c68d1139137a55c2dd2e7c7e`. PR head before merge: `6813018d4987822a42225dfa05590916e3030f52`.

**Implemented outcome:** all 40 residual occurrences have `ENGINE_POLICY_RESOLVED_NO_AUDIO` dispositions in `research/kozak-kim-40-no-audio-engine-policy-2026-11-06.csv` (12 original ABSTAIN + 28 focused residual; 17 token spellings; 12 policy families). All 40 retain `UNRESOLVED_NO_AUDIO` for speaker-specific IPA gold. No narrow IPA or speaker-specific optional variant was fabricated. The three explicit Rule 29 phrase-mode paths are conditional and do not infer boundaries in compact corpus tokens.

**Exact PR-head verification (head `6813018...`):**
- Tests [42261250418](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42261250418) — PASS: Python 3.11/3.12/3.13, wheel installation, teacher-corpus audit, browser `npm test` (**1,413 passed, 0 failed**) and `npm run build`.
- System verification [42261250274](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42261250274) — PASS: Python and browser tests/build; source redistribution rights gate PASS; official NIKL metadata-only inventory SKIPPED by workflow policy.
- Master table/research artifacts [42261250275](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42261250275) — PASS.
- Exhaustive test-case register extraction [42261250316](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42261250316) — PASS.
- External UGTPHON diagnostic [42261250212](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42261250212) — PASS.
- Paired native/g2pk diagnostic [42261250288](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42261250288) — PASS.
- Morphology consensus [42261250269](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42261250269) — PASS.
- Research morphology adapter smoke [42261250254](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42261250254) — PASS.
- Multi-engine comparison [42261250219](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42261250219) — still IN_PROGRESS at this audit snapshot. Optional CharsiuG2P and ByT5 inference jobs were SKIPPED by policy; no result is claimed for them.

**Post-merge main verification (merge commit `3c93a92...`):**
- Tests [42262026684](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42262026684) — PASS.
- System verification [42262026710](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42262026710) — PASS: Python/browser tests, source-rights gate, public build.
- Master table/research artifacts [42262026709](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42262026709) — PASS.
- Pages deployment [42262026851](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42262026851) — IN_PROGRESS at this snapshot; Python 3.11/3.12/3.13 strict corpus/tests and browser tests/build/artifact checks had passed; deployment and live smoke were pending.

An initial Python assertion run [42260665657](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42260665657) failed because the test expected rendered surface Hangul without preserving explicit word spaces. The implementation had inserted the expected nasal; the regression expected strings were corrected to retain spaces, and the complete PR-head Python/browser suites passed afterward.

**Execution limits:** no local shell, `pytest`, or `npm` command was run in this connector-only session; all verification above is GitHub Actions evidence. The >1 MB append-only `MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md` remains preserved; this audit is its dated continuation. No branches were deleted, no force-push was used, and no release was published.

**Readiness:** the 40 engine-policy decisions are integrated and tested. The 40 speaker-specific IPA gold claims remain no-audio-limited. Original historical 239-member cohort proof and independent Ukrainian target review remain open; the repository remains a bounded research prototype, not a release-certified pronunciation authority.


## Addendum — UGTPHON five native abstentions (2026-11-06)

The five residual Native G2P abstentions have been reviewed against the pinned UGTPHON rows and primary/source-specific evidence. Three exact-token cases now have Python/Browser R002/R003 licenses (`쫒아내면`, `많앗구나유유유`, `무서웟어`), with raw spelling retained and no generalization. Two remain blocked: `칡칡이` is a directly attested folk-song heading in the Busan oral-culture collection, but no audio/field notes establish its spoken realization; `삶의` has NIKL Hangul variants but no independent IPA adjudication. The prior folk-source register claim that the PDF text layer read `칭칭이` was corrected; opened PDF lines 20611–20622 read `칡칡이`. Implementation and tests are in PR #454; exact-head CI is pending on the final branch head. See [the focused case report](UGTPHON-FIVE-ABSTENTIONS-RESOLUTION-2026-11-06.md) and [the current triage register](../research/final-residual-abstention-triage-2026-10-25.json).


## Addendum — source-only adjudication of the 40 residual occurrences (2026-11-07)

The no-audio constraint has been addressed with public normative and scholarly sources. A separate source-only pass records a disposition for **all 17 distinct token spellings across 40 occurrence rows**. It distinguishes canonical broad structure, explicit morphology, conditional prosodic variants, non-speech emoticons, and research-only vowel variants. See [the source-only adjudication report](KOZAK-KIM-40-SOURCE-ONLY-ADJUDICATION-2026-11-07.md) and [the 17-token machine-readable register](../research/kozak-kim-40-source-adjudication-2026-11-07.csv).

This does not claim speaker-level acoustic IPA. The original occurrence register retains `UNRESOLVED_NO_AUDIO` specifically for the 40 token/speaker IPA-gold claims. Published aggregate studies cannot determine the original speaker's narrow sibilant realization, vowel quality, speech rate or prosodic grouping. Compact `홍콩영화들`, `한국여자로` and `첫연애실패후` therefore remain unchanged unless a caller explicitly supplies segmentation/phrase mode; the engine does not infer hidden spaces.

**Implementation decision:** no new runtime rule was added because the already-integrated Python and Browser policies match the source-backed boundaries. Jun (2021) was added to the source register to document the variable/gradient n-insertion evidence. All source IDs in the new 17-token register were checked against the source register. The new report/data artifacts require exact-head CI before they are marked fully verified.

**Status correction:** source-based engine-policy adjudication is complete for the 40 occurrences; speaker-specific IPA gold is still unresolved for 40/40. These are separate acceptance axes and must not be conflated.


## Addendum — exact source adjudication for 삶의 (2026-11-07)

The earlier IPA hold for UGTPHON occurrence `dc_inside_2212` is superseded at the standard-variant level. NIKL MCFAQ 5716 directly names `삶의` and lists `[살믜]` and `[살메]`. The official Rule 5 commentary clarifies that the consonant-initial `ㅢ → [i]` exception does not apply when the preceding coda is resyllabified into the onset. The earlier project candidate `sal.mi` therefore applied the wrong exception.

The Python research lexicon and Browser lexical overlay now preserve the distinct broad-IPA candidates `sal.mɰi` and `sal.me`. The general Python and Browser pipelines now also track coda-resyllabification provenance so Rule 5's [i] exception is not applied to a resyllabified onset; `협의` is tested both with and without its lexical override (`hjʌ.bɰi` versus `hjʌ.bi`). The `ɰi → ий` Ukrainian correspondence remains provisional, so final target output is withheld and only a research candidate is exposed.

**Revised five-abstention status:** three exact runtime recoveries; one source-adjudicated standard variant set (`삶의`); one remaining source-limited case (`칡칡이`). No speaker-specific variant or narrow IPA is claimed. No audio or external reviewer outreach is requested.


## Addendum — correction of the 칡칡이 source citation (2026-11-07)

A corrected direct-page inspection of the cited Busan PDF distinguishes two entries: printed p. 586, lines 20611–20622, is `[철마면 민요 26] 칡칡이`, singer 이문춘 (male, born 1923), fieldwork 1991-10-19 at 철마면 이곡리; printed p. 548, lines 19372–19381, is the separate `[장안읍 민요 13] 칭칭이`, with different performers and locality. The p. 587/칭칭이 cross-reference used in the earlier addendum was erroneous. The National Gugak Center separately documents `칭칭이소리`.

Earlier repository wording that the PDF directly attested `칡칡이` was incorrect and has been corrected in the source register, triage JSON, and five-abstention report. The evidence establishes a source mismatch, not a safe normalization: preserve benchmark `칡칡이`, do not rewrite it to `칭칭이`, and do not add a lexical IPA rule. The exact token remains fail-closed until a source explicitly attests it or documents its correction. No audio or reviewer outreach is requested.


## 2026-11-07 continuation — source-only evidence and 239 replay

### 239 candidate replay

- **DONE_VERIFIED — reconstructed candidate set:** the pinned pre-C11/C12 report (artifact 13148075070; ZIP SHA-256 `075ceff080decbb142492448c9344816bfb53f1e87fe563826668d037c053b89`; report SHA-256 `8c25e630ca828719b269aeb84c8037d9c40f881a0f15c2e4ddf9d427edffa0f9`) and historical classifier commit `8c335dd7031bdae59b3ef7db715b54f0fdc9bcd5` / blob `e0bb7f32d5b320d468e0bdcab0ed134c7a3278ec` were replayed.
- Exact selection: Broad edit distance > 0; historical NFC/combining-mark grapheme alignment; Broad fragments only; pre-C11/C12 historical aggregate labels C01–C07/C09/C10 (C08 not encoded); select only `UNMAPPED_REQUIRES_REVIEW`.
- Result: 370 Broad mismatches → 239 unique candidate IDs; 111 source rows; 154 unique tokens. Exact set comparison with the tracked candidate-ID file: **239/239**, no missing or extra IDs.
- Added `scripts/replay_kozak_239_candidate_selection.py` and unit tests. The script pins the report hash and fails closed if the candidate ID set differs.
- **PARTIAL — original historical identity:** no contemporaneous original selector/member snapshot survives. The replay proves the reconstructed candidate set and its reproducibility, not that the original manual selection used precisely this algorithm. Do not describe 239/236 as confirmed engine defects.
- After the three verified FIX overlaps (37, 704, 2031), 236 candidate rows remain: 213 without an individual disposition in the narrow registers, 22 overlapping ABSTAIN records, and one provisional RETAIN (1140, 출산). The later 15/181/12/28 disposition breakdown remains the current candidate-ledger classification.

### Public Seoul Corpus source route

OpenSLR SLR113 was checked directly. It lists the Seoul Corpus under CC BY-NC 2.0 and offers readme.tgz (27 MB), label.tgz (57 MB Praat TextGrid files), and sound.tgz (2.5 GB FLAC). The source register now records this explicit public route. Download attempts for label.tgz from both EU mirrors failed in this execution environment; the archive was not searched, so no exact 삶의 hit, speaker, timestamp or audio segment is claimed. The corpus cannot identify the unknown UGTPHON source speaker. CC BY-NC restrictions apply; no dataset files were redistributed or used for training.

### Literature additions

The source register now contains 225 records (12 columns), including Seoul Corpus metadata, Kim (2025) on context-conditioned 의 realization, Kim (2012) cine-MRI palatalization, Sung (2014) ultrasound lexical/post-lexical palatalization, Kim (2021) vowel-vowel transitions, and Shin (2013) optional /j/ formation/insertion. These abstract/metadata-level sources constrain overgeneralization; they do not provide token-specific IPA gold or authorize new runtime rules.

### Source correction

Direct reinspection confirms printed p. 586 (PDF p. 595) reads [철마면 민요 26] 칡칡이; printed p. 548 is the distinct [장안읍 민요 13] 칭칭이. The exact title is source-attested; its morphology and pronunciation remain unassigned. Do not alias or normalize 칡칡이 to 칭칭이.

### Verification boundary

The source crosswalk for all 40 no-audio occurrences remains complete at the engine-policy level, while speaker-specific IPA remains `UNRESOLVED_NO_AUDIO` for 40/40. PR #456 exact-head CI for the replay script, source changes, and Rule 5 liaison fix is still queued/pending; no pass is claimed for that continuation. Repository readiness remains a bounded, source-backed research prototype, not an independently research-certified or authoritative transcription standard.


**Durable replay input:** `research/kozak-kim-370-broad-only-replay-input-2026-11-07.csv` (370 rows, six fields; Git blob SHA `4335d6488a647f0e240dcc9f8aa24edc5f076a40`). The historical classifier was replayed against the original 370-row context ledger and independently against this compact input; both produced 239 IDs with exact 239/239 equality to the candidate snapshot. The regression now runs the complete 370-row replay in CI.


## 2026-11-07 continuation — PR #456 integration and UGTPHON rights reconciliation

### Integration and branch state

- Starting main commit: `1f220fcd7e3b44dab7302b37e2fe225812ee18a6`.
- PR #456 was reviewed and squash-merged to `main`: `18f5529b9100ea6e4f7c176c9627bacf1fc52585`.
- The owner-selected integration branch is `main`; root agent guidance and the workflow guide now encode this repository-specific instruction. Historical branches are preserved and were not deleted.
- The historical rights branch `audit/kozak-236-source-rights-2026-11-06` was used as a scoped source for files/code; it was not merged wholesale.

### Exact-head verification on PR #456 head `53ba9168e1dedeab3a4308736a0997dea6151ffd`

- DONE_VERIFIED: Python tests on 3.11, 3.12 and 3.13; browser tests and build; clean wheel install; source-rights gate; system verification; master/research artifact generation; exhaustive test-case register extraction; optional g2pK integration; external UGTPHON diagnostic; paired Native/g2pK diagnostic; morphology-consensus and morphology-adapter smoke.
- Paired Native/g2pK UGTPHON run `42414467883`: Native 1,425/2,702 exact (52.7387%), CER 9.0130%, one unresolved; g2pK 1,435/2,703 (53.0892%), CER 9.2328%, zero unresolved. Diagnostic only, not normative gold or Ukrainian accuracy.
- PARTIAL at the time of this snapshot: multi-engine diagnostic run `42414467825` remained in progress; no success or failure is claimed until its exporter/queue parity, Browser runtime parity and SIGMORPHON stages complete.
- Charsiu/ByT5 inference and the Charsiu train-dev review queue were skipped by workflow policy; skipped is not passed.

### UGTPHON Korean-subset rights

- DONE_VERIFIED: pinned upstream `UGTPHON/ko/test.json` commit `ef0d5a09c2ea1874c7206020f875cbd9cfea2f54`, blob `59380491d5a797308c475f7d0007dcf6c4be00af`, and Korean-subset `ko/LICENSE` declaration of Apache-2.0 are recorded.
- Ported the scoped rights audit, full Apache-2.0 text, source notice, independent-review protocol and packet builder from the audited historical rights branch; no blind branch merge was performed.
- The internal 236-case ledger contains richer source/context and phoneme/IPA comparison fields than the external reviewer packet. The packet builder omits those fields and validates exact source path, commit, blob and declared licence for every row.
- No 236-case reviewer packet has been generated or externally distributed. The subset-level licence declaration is a documented basis for the narrow packet workflow, not a legal opinion or independent guarantee of title for every original post.

### Remaining blockers and acceptance criteria

- BLOCKED — independent Korean IPA review of the 236 cases: two qualified independent reviewers must annotate all cases or explicitly mark unresolved items; blind reconciliation and reviewer method/convention records are required.
- BLOCKED — Ukrainian target validation: a separate Ukrainian-reader review must follow Korean IPA reconciliation; current /ɰi/ → Ukrainian target choices remain provisional.
- BLOCKED — original historical 236/239 selector membership: no contemporaneous original selector/member list has been recovered; the 239 replay verifies the reconstructed selection only.
- BLOCKED — per-post copyright chain-of-title: the upstream subset-level Apache-2.0 declaration is documented, but it is not independent evidence that every original post author had authority to license their post.
- PARTIAL — multi-engine diagnostic: run `42414467825` must finish the exporter/cmp, browser runtime parity and SIGMORPHON stages before its result is recorded.


## 2026-11-07 — documentation structure and current-main CI reconciliation

### Starting state and task ledger

- Starting default branch: `main`, commit `e72856c1f03bfb775805748f96ec23889ca2e60f`.
- Latest merged implementation preserved: PR #456, squash commit `18f5529b9100ea6e4f7c176c9627bacf1fc52585`.
- The four supplied engineering references are already reviewed in [ENGINEERING-WORKFLOW-REFERENCE-AUDIT-2026-11-06.md](ENGINEERING-WORKFLOW-REFERENCE-AUDIT-2026-11-06.md) and routed through [AGENT-WORKFLOWS.md](AGENT-WORKFLOWS.md). No upstream code, skill text, assets or benchmark data are copied.
- The current documentation architecture is retained: `README.md` for product overview; `docs/README.md` for navigation; `AGENTS.md` for task routing; `docs/AGENT-WORKFLOWS.md` and `.agents/skills/` for procedures; `docs/REPOSITORY-STRUCTURE.md` for ownership/data flow; existing research registers for evidence and acceptance; dated audit for continuation. No bulk rename or second master ledger is introduced.

| Work item | Status at start of continuation | Evidence / next acceptance |
|---|---|---|
| PR #456 source-only adjudication and runtime integration | DONE_VERIFIED on its merged commit | Exact-head PR evidence is linked in README/audit; 40/40 speaker-specific IPA gold remains unresolved |
| Four upstream workflow references | DONE_VERIFIED as process review | Existing pinned reference audit documents adoption and non-adoption boundaries |
| Mainline documentation status | PARTIAL | README and docs index had conflicting/stale commit and benchmark snapshots; reconcile all navigation/status surfaces |
| Source-register CSV integrity | TODO | CI reports malformed UGTPHON row; fix quoting and rerun browser/Python CSV consumers |
| Reviewer-packet pinned source validation | TODO | CI expects `UGTPHON/ko/test.json`, while ledger records `naver-ai/UGTPHON/ko/test.json`; align exact path with pinned source manifest and regression expectations |
| Multi-engine generated mismatch queue | BLOCKED pending reproduction | Run 42414467825 failed byte comparison at byte 554, line 1; regenerate from canonical inputs and compare exact artifact before claiming pass |
| Independent speaker IPA gold / Ukrainian target review | BLOCKED / EVIDENCE-LIMITED | Requires source audio/speaker crosswalk and qualified independent reviewers; do not infer from corpus aggregate scores |
| Release certification | DEFERRED | Research prototype is not independently certified; current-main CI/deployment must pass first |

### Exact current-main verification evidence

- System verification [42415278464](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42415278464), head `e72856c1f03bfb775805748f96ec23889ca2e60f`: FAILED. Browser suite reported malformed CSV in the source-register importer and downstream missing `rightsReviewStatus`; Python suite reported four reviewer-packet validation failures and a missing `SRC-UGTPHON-EMNLP-2026` lookup caused by the malformed source-register row.
- Pages workflow [42415278451](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42415278451), same head: FAILED in Python regression jobs. Corpus strict validation passed; browser/build/deploy jobs were skipped after the Python failures.
- Multi-engine workflow [42414467825](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42414467825), PR #456 head `53ba9168e1dedeab3a4308736a0997dea6151ffd`: FAILED only at the exported unresolved-review-queue byte comparison (byte 554, line 1). Mandatory comparison and tests ran, but this artifact gate did not pass; optional neural jobs were skipped by policy.
- No local shell, `pytest`, or `npm` command is claimed: repository access in this session is through GitHub connector operations. CI results are the only execution evidence.

### Reconciliation performed in this continuation

- Correct the opening quote on the `SRC-UGTPHON-EMNLP-2026` source-register CSV row; this restores a valid 13-column record for Python and browser parsers.
- Correct the pinned corpus path constant in `scripts/build_kozak_236_ipa_review_packets.py` to the exact path recorded by all 236 source-ledger rows: `naver-ai/UGTPHON/ko/test.json`. Commit/blob/license pins remain unchanged.
- Align README, documentation index and repository-structure snapshot to the actual audited main head, current benchmark status and failed (not passed) current-main checks.
- Preserve PR #455 as closed/unmerged. Its full independent-review packet workflow is not silently merged or enabled; no packet is generated, distributed or sent to any reviewer in this continuation.

### Outstanding acceptance

1. Re-run exact-head Python/browser CI after the CSV and corpus-path corrections; acceptance is all relevant tests green, no skips misreported as passes, and a successful static build.
2. Re-run or independently reproduce the multi-engine export and exact-compare the generated mismatch queue; acceptance is byte-identical output from the canonical generator, not a hand-edited CSV.
3. Confirm Pages deployment and live smoke on the resulting main commit.
4. Keep the 40 speaker-specific IPA cases unresolved until audio/speaker-linked evidence and independent annotations exist; keep Ukrainian target review separate.
5. Do not claim release readiness until the above software gates and the project's independent linguistic/target acceptance gates are met.


### Final verified outcome — PR #457 head `ab6c7c69ba65b7fd5da4383d2105ef81a5bcb51d`

| Work item | Final status | Evidence / acceptance |
|---|---|---|
| Repository documentation index and status reconciliation | DONE_VERIFIED | README, `docs/README.md`, `docs/REPOSITORY-STRUCTURE.md` and this audit now distinguish historical main-head failures from the verified PR state |
| Source-register CSV integrity | DONE_VERIFIED | Opening quote repaired on `SRC-UGTPHON-EMNLP-2026`; Python and browser regression suites passed |
| Pinned UGTPHON corpus path | DONE_VERIFIED | Reviewer-packet validator now expects exact `naver-ai/UGTPHON/ko/test.json`; pinned commit/blob/license values were not changed |
| Canonical mismatch-queue serialization | DONE_VERIFIED | Exporter writes CRLF separators with no trailing separator; regression test added; generated output byte-compares successfully with committed queue |
| Multi-engine benchmark and runtime parity | DONE_VERIFIED | Run [42416681855](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42416681855) passed all steps, including queue export/compare, Browser Kozak Kim, Native/Browser parity and SIGMORPHON |
| Python/browser/packaging/research-artifact CI | DONE_VERIFIED | Runs [42416681845](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42416681845), [42416681848](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42416681848), [42416681843](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42416681843), [42416681889](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42416681889) all passed |
| Independent speaker-specific IPA gold for 40 residual cases | BLOCKED / EVIDENCE-LIMITED | No source audio/speaker-linked evidence was supplied; no IPA forms were invented |
| Ukrainian-target validation and independent linguistic acceptance | BLOCKED / EVIDENCE-LIMITED | Korean G2P benchmark results do not measure Ukrainian transcription; qualified target review remains necessary |
| External reviewer distribution | DEFERRED | Holdout packets are generated as CI artifacts only; no reviewer was contacted and no packet was distributed |
| Release certification | DEFERRED | Software CI is green on PR #457, but linguistic and Ukrainian-target acceptance gates remain open |

#### Verified diagnostic results (not normative accuracy)

- UGTPHON Korean test: 275 source rows, 2,703 eligible token occurrences. Native: 1,425/2,702 exact, CER 9.0130%; g2pK 0.9.4: 1,435/2,703 exact, CER 9.2328%.
- SIGMORPHON 2021 Korean lexical test: 1,000 source rows, 999 eligible occurrences. Native: 359/998 exact, CER 14.5347%; g2pK 0.9.4: 353/999 exact, CER 14.8222%.
- These are comparisons against the supplied corpus annotations and are convention-specific. They are not normative IPA adjudication, Ukrainian transcription scores, or proof of target orthographic correctness.
- The multi-engine artifact is retained by Actions run [42416681855](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42416681855), artifact name `multi-engine-korean-ipa-diagnostic`, artifact ID `13592058477`.

#### Repository and integration state

- PR #456 remains merged at `18f5529b9100ea6e4f7c176c9627bacf1fc52585`.
- PR #455 remains closed and unmerged; it was not revived or blindly ported.
- PR #457 contains the documentation, source-register, pinned-path and canonical-export fixes. The branch is `docs/repository-structure-and-ci-reconciliation-2026-11-07`; its verified code/test head is `ab6c7c69ba65b7fd5da4383d2105ef81a5bcb51d`.
- The repository had 24 branches at this audit point, including `main` and this working branch. Historical branches were preserved; no branch deletion or force-push was performed.
- All execution evidence in this session came from GitHub Actions and GitHub repository APIs. No local `pytest`, `npm`, shell, or clean-install command is claimed as executed in this environment.
- The metadata-only Official NIKL inventory workflow job was skipped by policy; it is not counted as a pass.

#### Final readiness decision

**Software verification: green on PR #457. Repository release readiness: PARTIAL RESEARCH PROTOTYPE.** The documentation and CI defects in scope are fixed and verified. The remaining blockers are linguistic evidence and Ukrainian-target acceptance, not the repository structure or the CSV/CI failures addressed here. Do not label the system release-ready until those independent acceptance criteria are met.


### Mainline merge record — 2026-11-07

- PR #457 was squash-merged into `main` as `62ca357d1ff64bc0a113e30fc92e4ce2f1b5ffcc`, parent `e72856c1f03bfb775805748f96ec23889ca2e60f`.
- Post-merge [system verification 42418241279](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42418241279), [test matrix 42418241284](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42418241284), [research artifacts 42418241294](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42418241294), and [GitHub Pages deployment plus live browser smoke 42418241365](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42418241365) all completed successfully on the merge commit.
- The large existing [master execution plan and chat handoff](MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md) was updated in place with the merge SHA, test evidence, benchmark scope and remaining blockers. It was not replaced by a duplicate handoff.
- A final handoff-only documentation branch `docs/final-main-handoff-2026-11-07` carries this in-place update and the synchronized README/index/structure/audit references. It does not change runtime code, source data, or benchmark outputs.
- Final readiness remains **PARTIAL RESEARCH PROTOTYPE**: repository and software verification are green; independent speaker IPA gold for the 40 residual cases and Ukrainian-target acceptance remain evidence-limited. No release certification is claimed.


### Runtime integration of the 40 source adjudications — 2026-11-08 (PR #461)

#### Task ledger

| Task | Status | Evidence / boundary |
|---|---|---|
| Reconcile the 40 occurrence rows to the 17 source adjudication families | DONE_VERIFIED | Shared JSON registry contains 17 records and exactly 40 occurrence IDs; source adjudication CSV remains canonical evidence record. |
| Expose source adjudication metadata in the Kozak Kim browser engine | DONE_VERIFIED | `createEngine().convert()` attaches exact-boundary matches, evidence IDs, claim IDs, occurrence IDs and runtime action. The separate g2pK `convertSurface()` baseline is deliberately not annotated. |
| Expose the same metadata in the Python native pipeline | DONE_VERIFIED | `phoneticize_korean()` and `transliterate_korean()` return the same registry version/counts and matched source adjudications. |
| Package the shared registry for Python distributions | DONE_VERIFIED | `pyproject.toml` includes `source_adjudications.json` as package data; wheel build passed. |
| Add regression tests | DONE_VERIFIED | New browser test file and Python pipeline regression; Python and browser suites passed. |
| Runtime-match all source forms whose raw spelling is stable | DONE_VERIFIED | 15 distinct forms have exact Korean-script-boundary matching. This is a metadata/policy overlay, not a phonological rewrite. |
| Apply the two raw `ㅠ` non-speech spans automatically | BLOCKED | Source adjudication is accepted, but normalized corpus tokens contain `유`; exact raw-span offsets must be revalidated before slicing. No normalized `유` lookalike is matched. Audio is not required. |
| Promote speaker-specific narrow IPA for the 40 occurrences | DEFERRED | Optional acoustic annotation is outside the accepted source-policy scope; 0/40 is not a blocker. |
| Independently certify Ukrainian target choices | TODO | Separate target-layer review/acceptance remains outside this integration. |

#### Implementation and evidence

- Starting `main`: `1e97152e505c75fe294d56befd978789b719d59e`.
- Work branch: `research/integrate-40-source-adjudications-2026-11-08`.
- PR: [#461 — Integrate 40 source adjudications into runtime policy](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/461).
- Exact code/test head verified by CI: `87e7bb32611e7042c7f0ecf5df1d1fd5ac49aa5b`. Subsequent commits on the PR branch are documentation-only.
- New shared registry: `src/korean_ukrainian/source_adjudications.json` (17 adjudication families, 40 occurrence IDs).
- Runtime adapters: `src/app/engine_adjudications.js` and `src/korean_ukrainian/source_adjudications.py`.
- The registry is metadata-only by design: it does not alter Hangul, IPA, or Ukrainian output. It records the accepted broad/source policy and its evidence. Existing Rule 29 phrase behavior remains conditional on explicit spacing and phrase mode. No hidden boundaries, speaker-specific narrow segments, or unsupported lexical normalizations are inferred.
- The two normalized `ㅠ` corpus records are included in the registry but have empty runtime match forms; normalized `유` is not treated as an emoticon. This prevents false positives until raw-span offsets are checked.

#### Exact-head checks

On code/test head `87e7bb3`:

- [Test matrix 42463790417](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42463790417): `python -m pytest -q` passed on Python 3.11, 3.12 and 3.13; `npm test` and `npm run build` passed; wheel build passed; teacher-corpus audit passed.
- [System verification 42463790481](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42463790481): Python regression/data integrity, browser regression, source redistribution rights gate, public-page build and generated-page verification passed. Metadata-only NIKL inventory was skipped by policy.
- [Browser G2P integration 42463790446](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42463790446): browser tests and production build passed.
- [Master/research artifacts 42463790433](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42463790433): master table generation and strict corpus generation passed.
- [Pinned UGTPHON split 42463790439](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42463790439) and [paired Native/g2pK diagnostic 42463790451](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42463790451) passed.
- [Optional g2pK integration 42463790480](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42463790480), [research morphology adapter smoke 42463790646](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42463790646), and [exhaustive test-case extraction 42463790393](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42463790393) passed.
- Korean morphology-consensus IPA diagnostic [42463790392](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42463790392) completed successfully. The multi-engine diagnostic [42463790426](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42463790426) was cancelled; optional Charsiu inference and metadata-only NIKL inventory were skipped. These are not counted as passes and are not required for this source-metadata integration.
- No local shell/npm/pytest command is claimed; repository write and CI operations were performed through GitHub APIs.

#### Final readiness

The 40 source-based adjudications are accepted without audio and are now represented in both Kozak Kim runtime result surfaces. The two non-speech rows remain registered but are not automatically sliced until raw boundaries are revalidated. This completes the requested source-policy integration without changing phonological output or manufacturing narrow IPA.

Repository status remains **PARTIAL RESEARCH PROTOTYPE**, not release-ready or independently research-certified. The outstanding blockers are raw `ㅠ` span-boundary validation, independent Ukrainian target review, broader research acceptance and any future optional speaker-specific acoustic annotation. PR #461 was squash-merged into `main` as `b014d0107a47c3117c7dcbdd8d403f7fca3c7d41`; no external release or deployment action was taken.


The existing master execution handoff was not rewritten: the GitHub file-read operation returned an empty content body for its existing blob, so a safe in-place append could not be made through this interface. This dated audit addendum is the superseding continuation for this task; the historical handoff blob was preserved unchanged.


#### Mainline merge confirmation — 2026-11-08

- PR [#461](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/461) was squash-merged; merge commit: `b014d0107a47c3117c7dcbdd8d403f7fca3c7d41`.
- The merged `main` branch was re-read after merge. The shared registry, Python adapter, browser adapter, engine wiring, tests and audit record are present on `main`; the registry contains 17 adjudication rows and all 40 unique occurrence IDs.
- Exact code/test head `87e7bb32611e7042c7f0ecf5df1d1fd5ac49aa5b` passed the listed PR-head Python, browser, build, source-rights, corpus, and research smoke checks. The commits between that code/test head and the final PR head `111fc7042a99b047fb809eed85b36e86d2b03d43` were documentation-only. The squash merge contains the same code and test state.
- The GitHub workflow-run lookup for the merge commit returned no push-triggered run records (the available commit workflow lookup is PR-triggered only); therefore no post-merge CI result is claimed. The exact-head PR checks above are the verification evidence.


---

## Current-main continuation — 2026-11-08 (documentation and benchmark reconciliation)

**Starting main for this continuation:** e24cf7caff745fb612080aef6a33c8058f4144cc.  
**Latest runtime integration already on this starting commit:** PR [#461](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/461), squash merge b014d0107a47c3117c7dcbdd8d403f7fca3c7d41.  
**Integration policy:** the owner designated main; this continuation writes documentation directly to main. No new task branch is created.

### Current benchmark state — distinguish G2P from target rendering

The latest measured Korean G2P comparison remains the paired PR #456 diagnostic and the full pinned multi-engine PR #457 diagnostic. PR #461 is metadata-only: its shared 40-case adjudication registry attaches provenance/policy metadata and explicitly does not change Hangul, IPA, or Ukrainian output. Therefore the PR #456/#457 pronunciation measurements remain the latest applicable measurements for the current output behavior; the cancelled multi-engine run on PR #461 is not a result and does not supersede them.

| Dataset / engine | Scored | Exact match | CER | Coverage |
|---|---:|---:|---:|---:|
| UGTPHON — ClippyFirst Native | 2,702 | 52.7387% (1,425) | 9.0130% | 99.9630% |
| UGTPHON — g2pK 0.9.4 | 2,703 | 53.0892% (1,435) | 9.2328% | 100% |
| SIGMORPHON 2021 — ClippyFirst Native | 998 | 35.9719% (359) | 14.5347% | 99.90% of 999 eligible |
| SIGMORPHON 2021 — g2pK 0.9.4 | 999 | 35.3353% (353) | 14.8222% | 100% |

- Paired UGTPHON evidence: [run 42414467883](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42414467883). On 2,702 shared occurrences, g2pK's exact-match rate is +0.3701 percentage points relative to Native, while its CER is 0.2207 points higher (worse). Native abstains on one occurrence; g2pK abstains on none.
- Paired SIGMORPHON evidence: [run 42416681855](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42416681855). On 998 shared words, Native is 359/998 (35.9719%) versus g2pK 353/998 (35.3707%); paired CER is 14.5347% versus 14.8106%. Native leads exact match by 0.6012 percentage points and CER by 0.2759 points.
- The full multi-engine run [42416681855](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42416681855) passed its mandatory deterministic/phonemizer comparison, queue/artifact comparison, Browser same-occurrence execution and Native/Browser parity. Optional CharsiuG2P and ByT5 inference were skipped by policy; they are not passes and have no score.
- These are dataset/reference-convention diagnostics for Korean G2P. They do not measure Ukrainian target quality and are not normative pronunciation gold.

### Full pinned multi-engine comparison — latest successful run 42416681855

Strict IPA scoring on the pinned UGTPHON Korean test split (275 source rows; 2,703 eligible occurrences), same normalization and reference convention:

| Engine | Exact | CER | Coverage |
|---|---:|---:|---:|
| ClippyFirst Native | 1,425/2,702 (52.7387%) | 9.0130% | 99.9630% |
| g2pK 0.9.4 | 1,435/2,703 (53.0892%) | 9.2328% | 100% |
| g2p-ko 1.0.0 | 1,418/2,703 (52.4602%) | 9.3928% | 100% |
| KoG2Padvanced 2022 | 1,279/2,703 (47.3178%) | 10.6815% | 100% |
| phonemize 2.0.1 | 1,150/2,703 (42.5453%) | 14.3531% | 100% |
| KoG2P 2019 | 738/2,703 (27.3030%) | 19.5122% | 100% |
| kokorog2p 0.9.15 | 495/2,703 (18.3130%) | 26.5352% | 100% |
| HAMA 1.7.0 | 457/2,703 (16.9071%) | 25.1081% | 100% |
| hangul_to_ipa 2026 | 439/2,703 (16.2412%) | 24.8054% | 100% |
| eSpeak NG Korean | 220/2,703 (8.1391%) | 33.6101% | 100% |

Strict IPA scoring on the pinned SIGMORPHON 2021 Korean test split (1,000 source rows; 999 eligible occurrences):

| Engine | Exact | CER | Coverage |
|---|---:|---:|---:|
| ClippyFirst Native | 359/998 (35.9719%) | 14.5347% | 99.90% |
| g2pK 0.9.4 | 353/999 (35.3353%) | 14.8222% | 100% |
| g2p-ko 1.0.0 | 356/999 (35.6356%) | 14.6970% | 100% |
| KoG2Padvanced 2022 | 326/999 (32.6326%) | 15.8237% | 100% |
| phonemize 2.0.1 | 289/999 (28.9289%) | 17.4387% | 100% |
| KoG2P 2019 | 187/999 (18.7187%) | 21.8327% | 100% |
| HAMA 1.7.0 | 127/999 (12.7127%) | 27.6164% | 100% |
| kokorog2p 0.9.15 | 96/999 (9.6096%) | 30.7336% | 100% |
| hangul_to_ipa 2026 | 89/999 (8.9089%) | 29.8448% | 100% |
| eSpeak NG Korean | 43/999 (4.3043%) | 40.7236% | 100% |

Run 42416681855 is the latest successful full multi-engine artifact. Optional CharsiuG2P and ByT5 neural inference were skipped by policy and have no score. The report's separate broad-candidate sensitivity profile is research-only and must not replace strict scoring.

### Did ClippyFirst Native deteriorate?

**No general deterioration is established.** A superficial comparison with the 2026-10-24 UGTPHON snapshot shows Native exact match lower by about 0.4440 percentage points (53.1827% → 52.7387%), but CER improves by about 0.1753 points (9.1883% → 9.0130%). On SIGMORPHON, the current Native exact match is higher by about 0.1645 points (35.8074% → 35.9719%) and CER improves by about 0.1690 points (14.7037% → 14.5347%). The eligible/scored counts and profile/reference conventions are not identical across all historical snapshots, so these deltas are descriptive, not a controlled regression experiment. The defensible conclusion is metric- and corpus-dependent movement, not a demonstrated global regression. To prove a code-induced regression, rerun the same pinned corpora, exact normalizer/profile, same occurrence IDs, and old/new engine revisions in one paired workflow.

### Two IPA stages — do not conflate their names

The benchmark phrase “g2pK + project IPA renderer” refers to the Korean surface-to-IPA realization module, not the Ukrainian target renderer:

- Korean surface Hangul → broad IPA: src/korean_ukrainian/ipa.py, function realize_syllables(). The g2pK adapter obtains g2pK's Hangul pronunciation spelling and calls this module; Native uses the same IPA realization layer after its own Korean analysis. The comparison therefore shares an IPA representation layer and is not a comparison of independent IPA encoders.
- IPA → Ukrainian practical orthography: src/korean_ukrainian/ipa_target_renderer.py and browser src/app/engine_ipa.js. This downstream adapter is not part of the Korean IPA exact-match/CER benchmark.

The multi-engine workflow also routes g2p-ko and KoG2Padvanced Hangul surface outputs through the shared project broad-IPA adapter. kokorog2p is g2pK-derived, not a fully independent phonological lineage. KoG2P uses a custom phone alphabet with a lossy explicit adapter. Consequently, the ten-engine table compares pronunciation-surface systems under documented adapter constraints; it must not be described as ten independent IPA encoders. The benchmark script records these limitations explicitly.

### IPA renderer — separate component and separate acceptance question

The ClippyFirst IPA target renderer is the downstream adapter, not a Korean G2P engine:

**Korean source → Korean phonological analysis → IPA → ClippyFirst IPA-to-Ukrainian renderer → Ukrainian practical orthography.**

- Python implementation: src/korean_ukrainian/ipa_target_renderer.py; browser implementation: src/app/engine_ipa.js. The renderer accepts IPA as its input contract and returns mapping traces/status; it must not independently infer Korean pronunciation from Hangul.
- Existing regression coverage reproduces 644 canonical lexical pronunciation rows and 46 alternate IPA rows through the IPA renderer; the override register contains 28 explicit, traceable mappings. These are implementation/reproducibility checks, not independent target-accuracy scores.
- The recovered 24-form target-renderer holdout is present at data/korean/benchmarks/target-renderer-holdout-24.csv, but all 24 rows still have ipa_gold_status=not_available and ukrainian_gold_status=not_available. It is therefore not a scored gold benchmark.
- The renderer fails closed for unknown or ambiguous IPA and keeps provisional mappings explicitly gated. Length is retained in IPA/provenance but is not automatically represented by an extra Ukrainian grapheme.
- **Acceptance status:** renderer implementation and Python/browser parity are software-tested; independent Ukrainian phonetic/orthographic target accuracy remains unverified. Do not infer renderer quality from UGTPHON or SIGMORPHON G2P scores.

### 236-case status after PR #461

| Disposition | Rows | Current interpretation |
|---|---:|---|
| Exact standard-form runtime dispositions | 15 | Ten exact integrations plus five pre-existing exact licenses |
| Profile-convention decisions | 181 | Bounded transcription-profile decisions, not 181 new categorical rules |
| Original abstentions | 12 | Engine policy now explicit; speaker-specific IPA remains unresolved |
| Previously unadjudicated residuals | 28 | Engine policy now explicit; speaker-specific IPA remains unresolved |
| **Total** | **236** | Reconstructed occurrence cohort; original historical selector membership is not proven |

PR #461 integrates 17 adjudication families covering all 40 residual occurrence IDs into shared browser/Python runtime metadata. This is a source-policy/provenance overlay, not a phonological rewrite or speaker-specific IPA annotation. Two raw ㅠ non-speech rows remain registered but intentionally unmatched until raw-span offsets are revalidated. The 40 source-policy dispositions are accepted without audio; speaker-specific narrow IPA is optional/out of scope, not a blocker for that accepted policy.

### Exact current-main verification and repository state

Starting main e24cf7c has four latest push-triggered workflows completed successfully:

- [Tests matrix 42464216274](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42464216274) — success.
- [System verification 42464216259](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42464216259) — success.
- [Master/research artifacts 42464216261](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42464216261) — success.
- [GitHub Pages deployment 42464216267](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42464216267) — success.

PR #461's exact code/test head 87e7bb32611e7042c7f0ecf5df1d1fd5ac49aa5b separately passed Python 3.11/3.12/3.13, browser tests/build, wheel packaging, source-rights, corpus and research checks. Its full multi-engine diagnostic was cancelled; no new multi-engine score is claimed for PR #461. The current-main push workflows above passed after merge. No local shell, pytest or npm commands were run in this connector-only session.

GitHub reports no open PRs. PR #461 is merged. The branch inventory still contains historical/supporting branches; they are preserved as audit history, not active integration targets. No branches were deleted or force-updated. Main is the only integration branch for this continuation.

### Task ledger and remaining acceptance

| Task | Status | Evidence / acceptance boundary |
|---|---|---|
| Consolidated documentation map and ownership guide | DONE_VERIFIED | Existing docs index, structure guide and agent workflow guide are retained and refreshed below; no duplicate master plan created |
| Four upstream workflow references | DONE_VERIFIED | Existing pinned audit covers Unlazy, Superpowers, Matt Pocock skills and Ponytail with adoption boundaries; no upstream code/skills vendored |
| Current Native/g2pK and multi-engine results | DONE_VERIFIED as diagnostic evidence | Latest successful paired and multi-engine artifacts linked above; optional neural jobs explicitly skipped |
| IPA renderer implementation/reproducibility | DONE_VERIFIED as software behavior | 644 canonical + 46 alternate lexical mappings, 28 override rows and browser/Python parity tests |
| Independent Ukrainian target accuracy | BLOCKED / evidence-limited | 24-form target holdout has no IPA or Ukrainian gold; acceptance requires frozen IPA inputs and independent qualified Ukrainian phonetic/orthographic review |
| Original 236/239 historical cohort identity | BLOCKED | Original selector/member list or equivalent provenance is missing; reconstructed cohort must not be described as historically proven |
| Raw ㅠ non-speech span matching | BLOCKED | Revalidate original raw offsets before automated slicing; do not match normalized 유 |
| Broader independent Korean IPA certification | DEFERRED / evidence-limited | Source-policy closure is accepted without audio; speaker-specific narrow IPA is optional and requires appropriate source context/reviewer scope if pursued |
| Release certification | DEFERRED | Research/target validation and release gates remain incomplete; no release is authorized by this documentation pass |

**Readiness:** software-verified bounded research prototype. Not independently research-certified and not release-ready as an authoritative Korean-to-Ukrainian transcription standard.


## 2026-11-08 continuation — three Kozak Kim modes and separate benchmark status

The current documentation previously described Strict, Soft and Super-soft as three policies, but did not give each mode an equally explicit benchmark status. This continuation corrects that gap without changing runtime behavior.

| Mode | Benchmark status at this audit | Evidence and limitation |
|---|---|---|
| Strict | DONE_VERIFIED as a diagnostic | Current ten-engine UGTPHON/SIGMORPHON benchmark results in README and the current-main acceptance section evaluate the strict Native path. They remain corpus-convention diagnostics, not independent IPA gold. |
| Soft | PARTIAL | `scripts/benchmark_morphology_ipa_delta.py` implements paired Strict/Soft UGTPHON scoring and the morphology-consensus workflow archives the report. No current-main exact-head Soft score was established in this documentation pass; no Strict score is copied into this row. |
| Super-soft | TODO for accuracy evaluation | Browser implementation, fallback labeling and modern Hangul coverage tests exist. The 11,172-syllable coverage contract is not an IPA accuracy benchmark; no accepted independent gold score is available. |

**236-case consequence:** the reconstructed cohort must now be benchmarked in all three modes on identical occurrence IDs, but it is not a gold set. Preserve the 15 exact standard-form, 181 profile-convention, and 40 source-policy strata. The 181 convention cases require evidence-based broad-profile references or an explicit unscorable/convention-sensitive status; the 40 source-policy decisions do not establish speaker-specific IPA gold. Strict, Soft and Super-soft must each report coverage, unresolved/partial/heuristic/fallback counts, Exact, CER, paired per-occurrence changes and a separately labelled broad-profile sensitivity view. Super-soft typed fallback coverage must not be counted as source-resolved IPA accuracy.

**Canonical records updated:** `docs/methodology.md` now defines the three-mode benchmark contract; `README.md` summarizes each mode and its actual evidence status; `research/ACCEPTANCE-GATES.md` records Strict = DONE_VERIFIED diagnostic, Soft = PARTIAL, Super-soft = TODO, and the common 236-case evaluation = TODO. A methodology-contract regression protects these distinctions.

**No benchmark score is newly claimed by this documentation update.** No runtime code or IPA output was changed. The next executable benchmark work is to produce an exact-head Soft report, implement the Super-soft stratified scorer, and run all three modes on the pinned 236 occurrence ledger plus compatible pinned external splits. A broad-profile score is a sensitivity analysis, not permission to erase phonological contrasts or manufacture gold.


### Documentation-contract verification on `1ac56bfc705826cff0d9040397dff71db1188ab2`

- Browser regression tests and build: **PASS** — run [42486756706](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42486756706).
- Python regression/data integrity: **PASS** — run [42486756706](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42486756706).
- Python 3.11/3.12/3.13, wheel installation, web tests, teacher-corpus audit: **PASS** — run [42486756688](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42486756688).
- Corpus generation: **PASS** — run [42486756926](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42486756926).
- Official NIKL metadata-only inventory: **SKIPPED**, not a pass.
- These runs verify the documentation-contract regression and repository software gates. They do not generate or validate the missing current Soft/Super-soft accuracy benchmarks.


## 2026-11-08 continuation — five-dataset benchmark portfolio and exact-main reruns

### Portfolio expansion

The benchmark suite register retains five selected datasets: UGTPHON, SIGMORPHON 2021, Seoul Corpus, KsponSpeech and NIKL 2022. Three datasets are now scored; Seoul adds two separate surface-Hangul and phonemic-IPA tracks. KsponSpeech and NIKL 2022 remain access/terms-gated.

- UGTPHON and SIGMORPHON are the two runnable IPA datasets already wired into the multi-engine workflow.
- Seoul Corpus is selected as a non-commercial, phonetically labelled TextGrid suite (CC BY-NC 2.0); tier schema, phone inventory and audited phone-to-IPA mapping remain ingestion gates. Audio is not mandatory if the labels themselves suffice.
- KsponSpeech has orthographic/pronunciation dual transcription according to the corpus paper, but requires AIHub manual download and original access-term review; score Hangul surface pronunciation separately from IPA.
- NIKL 2022 has 630+ hours, 2,000+ speakers and dual spelling/pronunciation transcription according to the official construction report; the corpus requires portal access and corpus-specific terms review. A published 54,536-utterance coda-cluster subset is a focused benchmark candidate.
- LDC2003L02 remains an alternate sixth candidate: 25,251 lexical entries under paid LDC access; not counted among the five selected datasets.
- The 130-row Mun, Kim & Ko gold corpus remains an unlicensed research candidate and is not one of the five selected datasets. Commercial CJKI/Nexdata products remain excluded pending licensing.

### Current-main benchmark automation

- Added a path-filtered `push` trigger to `.github/workflows/multi-engine-ipa-benchmark.yml`, so a relevant main-branch benchmark/code change runs the pinned 10-engine suite and all three browser modes without enabling neural inference by default. Initial exact-main run [42487094098](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487094098) was cancelled when the browser-mode benchmark was expanded. The replacement exact-main run [42487350896](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487350896), code head `b548436d0fce9af4672fc5902d6670cbc134bd70`, runs the 10-engine comparison, browser Strict/Soft/Super-soft on the same UGTPHON occurrence set, Native/Browser strict parity, and the SIGMORPHON lexical comparison. At the last inspection the multi-engine comparison step was still in progress; do not publish its scores until the artifact is available.
- Added a path-filtered `push` trigger to `.github/workflows/morphology-consensus-diagnostic.yml` so relevant main changes produce a separate Strict/Soft paired UGTPHON report. Analyzer-consensus output remains diagnostic and must not be relabelled as a third production mode score.
- The new triggers do not enable CharsiuG2P or ByT5; both remain default-off/skipped unless a separate explicit research opt-in is used.

### Status

**DONE_VERIFIED:** five datasets researched and registered with distinct annotation/representation and licence/access gates; main-branch automation added for exact-head multi-engine and Strict/Soft diagnostics.

**PARTIAL:** two datasets are wired and can be scored; exact-main full multi-engine and Strict/Soft reports are pending artifact inspection.

**TODO/BLOCKED:** Seoul TextGrid parser and symbol adapter; KsponSpeech AIHub acquisition and terms; LDC2003L02 licensed acquisition; Super-soft stratified accuracy scorer; unified three-mode evaluation on all compatible datasets. Do not claim five completed runs.

**No raw restricted datasets were committed.** The three new datasets are source-registered only; no unlicensed or access-controlled data was downloaded or redistributed.


### Strict/Soft UGTPHON result inspected — run `42487169477`

Exact-main morphology diagnostic succeeded and artifact `13620331011` was downloaded and parsed.

| Mode | Attempted | Scored | Coverage | Exact | CER |
|---|---:|---:|---:|---:|---:|
| Strict | 2,703 | 2,702 | 99.9630% | 1,425/2,702 = 52.7387% | 9.0130% |
| Soft | 2,703 | 2,703 | 100.0000% | 1,425/2,703 = 52.7192% | 9.0123% |

On the common 2,702-occurrence subset, Strict and Soft are identical: 1,425 exact matches (52.7387%) and CER 9.0130% for both; exact and CER paired deltas are zero. Soft resolves one additional occurrence and changes three unique-word outputs/statuses, but it does not improve paired accuracy. Runtime errors: zero. This is a UGTPHON-only diagnostic, not evidence for SIGMORPHON, the 236-case cohort, or Super-soft. The analyzer-consensus variant is separately labelled diagnostic-only and is not the Soft mode.

**Disposition:** Soft = MEASURED_DIAGNOSTIC on UGTPHON / PARTIAL overall. Remaining: SIGMORPHON and 236-case compatible-row scoring; exact IPA-profile alignment must be reported for each mode.


## 2026-11-08 final continuation — Seoul benchmark accounting correction

The first successful Seoul artifact (run 42492152654 / artifact 13621892753) exposed a reporting-accounting issue: 29 Super-soft typed orthographic-fallback rows were included in both the heuristic and typed-fallback counters. Code inspection confirmed that those rows were already excluded from source-resolved Exact/CER because the runtime marked them heuristic; accuracy metrics were therefore unchanged. The counters were not mutually exclusive, however, which made the status breakdown misleading.

**Correction implemented:** both scripts/benchmark_kozak_kim_seoul_browser.mjs and scripts/benchmark_kozak_kim_seoul_ipa.mjs now classify typed fallback as a separate outcome before the heuristic branch. It is excluded from Exact/CER and paired resolved-output comparisons. tests/kozak-kim-seoul-benchmark.test.mjs verifies this independently for Hangul surface and phonemic IPA.

- Corrected exact-code benchmark run [42496539257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257), artifact 13623457737: PASS for inventory, surface benchmark and phonemic IPA benchmark.
- Corrected Super-soft status counts: **38,207 heuristic + 29 typed fallback**; previously reported combined/overlapping heuristic count 38,236 is superseded. Scored occurrence counts, coverage, Exact and CER remain unchanged because fallback was already excluded from scoring.
- Full tests [42495903258](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42495903258): PASS across Python 3.11/3.12/3.13, wheel install, web tests/build, teacher corpus audit. System Verify [42495903331](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42495903331): PASS for browser regression/build and Python regression/data integrity; optional official NIKL metadata inventory was skipped.
- Fallback code commit: 536cd44460bbd225fcd76f592bfe6e3077a245a4; regression-test commit: e1e393b3518b6c69685ad00a179ab8996d18ef71.
- GitHub Pages deployment for e1e393b3518b6c69685ad00a179ab8996d18ef71: **PASS**, run [42495903310](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42495903310).

This does not change the research interpretation: Strict has the best coverage-adjusted Exact and lowest CER in both Seoul reference layers; Soft and Super-soft do not beat Strict on the paired common-scored subset. Seoul remains a non-commercial diagnostic corpus, not independently adjudicated narrow IPA gold or Ukrainian-target validation.


## 2026-11-08 — candidate-output availability separated from scored coverage

The Seoul scorer now reports candidate output availability separately from source-resolved scoring coverage. This avoids presenting heuristic/fallback output as accuracy and also avoids treating an unresolved Hangul passthrough as a pronunciation candidate.
- Hangul surface candidate output availability: Strict 224,764/231,626 (97.0375%); Soft 227,573/231,626 (98.2502%); Super-soft 231,626/231,626 (100%).
- Phonemic IPA candidate output availability: Strict 224,763/231,625 (97.0375%); Soft 227,572/231,625 (98.2502%); Super-soft 231,625/231,625 (100%).
- Source-resolved coverage is unchanged: surface 97.0375% / 87.0006% / 83.4924%; IPA 97.0375% / 87.0005% / 83.4923% for Strict / Soft / Super-soft. The candidate-availability metric is not an accuracy score.
- Corrected output-availability artifact: run [42496539257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257), artifact `13623457737`.
- Unit tests for typed fallback and unresolved passthrough exclusion are included in test run [42496551366](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496551366) (**PASS**). System Verify [42496551350](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496551350) (**PASS**; NIKL metadata-only inventory skipped).


## 2026-11-08 continuation — all-mode benchmark completeness

### Task ledger

| Task | Status | Evidence / acceptance criterion |
|---|---|---|
| Preserve the 10-engine UGTPHON and SIGMORPHON Strict-compatible comparisons | DONE_VERIFIED (historical exact-head evidence) | Existing reports and pinned external engines are preserved; they are not Soft/Super-soft-capable engines. |
| Add explicit candidate-output availability to the Kozak Kim Browser benchmark | PARTIAL | Script and regression changes committed; exact-main CI must verify the new fields and tests. |
| Run UGTPHON Browser Strict/Soft/Super-soft with monotonic/100% availability gates | PARTIAL | Workflow validation added; exact-main CI pending. |
| Run SIGMORPHON Browser Strict/Soft/Super-soft on the same 1,000 eligible occurrences | PARTIAL | Three invocations and artifact upload added; exact-main CI pending. |
| Enforce monotonic and 100% Super-soft candidate availability on Seoul Hangul surface | PARTIAL | Runtime benchmark gate added; exact-main CI pending. |
| Enforce monotonic and 100% Super-soft candidate availability on Seoul phonemic IPA | PARTIAL | Runtime benchmark gate added; exact-main CI pending. |
| Score the reconstructed 236-case cohort as accuracy gold | DEFERRED / NOT ACCEPTED | It is not an independently adjudicated reference set; do not manufacture Exact/CER. |
| Apply Kozak Kim mode labels to the ten external engines | DEFERRED / NOT APPLICABLE | Those independent engines do not implement Kozak Kim's mode policies. |

### Metric contract

The former ambiguous coverage label is now accompanied by explicit fields:
- candidate_output_availability_rate counts an actual non-empty candidate, including typed heuristic/fallback, but excludes unresolved passthrough and errors.
- source_resolved_coverage_rate counts only source-resolved outputs eligible for IPA Exact/CER.
- Super-soft must be monotonic and exactly 100% candidate-available on every compatible benchmark; this is not a 100% accuracy claim.

### Implementation commits on main

- da564643fc495bc554d77a88b7a0ff486618ae51 — generic dataset label/source support and candidate availability fields in the Browser benchmark.
- 11f020097ec37988ca7c6355518c0e311dd093e3 — initial mode-availability regression.
- bc5f57153cfe3a0d23781425ce1a46cf6e02a482 — three SIGMORPHON mode invocations and artifact collection.
- 40b84c08a96eb8538835e2349247d1eefbd8701c — Seoul surface monotonic/100% availability gate.
- e560866c95481c707c43f57f7cd382ac03c05b88 — Seoul phonemic-IPA monotonic/100% availability gate.
- 97d7a7b97f951d8f8052da4e39028f3748a4afcb — UGTPHON workflow validation.
- c757cd02fee87e7313e52352602ec4ef879a7def — explicit Browser metric aliases.
- 7032d3a4abf0e7c97caec1d7ae91de08c0a18c6a — regression for explicit metric aliases.

### Verification and blockers

All changes above were pushed directly to main. Current code head at the start of this addendum: 7032d3a4abf0e7c97caec1d7ae91de08c0a18c6a. The GitHub connector exposed neither Actions check-run listing nor workflow dispatch in this session, and no local repository checkout is available; therefore exact-head CI is **PENDING_VERIFICATION**, not PASS. Acceptance requires the multi-engine workflow, Python/browser test matrix, system verification and generated-artifact checks to pass on the final documentation head. If Super-soft candidate availability is below 100% on any compatible corpus, inspect the unresolved occurrence ledger and implement a typed candidate or preserve a specific, documented unsupported-input blocker; never count raw input passthrough as success.

### Readiness

The repository remains a software-verified research prototype, not release-ready. Adding complete mode execution and availability gates improves benchmark coverage but does not provide independent Korean phonetics certification or Ukrainian-target acceptance.


## 2026-11-08 continuation — exact-main CI and branch reconciliation

**Main at this checkpoint:** `5814de6a77745feca7cc7683e6594d67289c2b23`. The stale statement that PR #461 remained open has been corrected in `docs/REPOSITORY-STRUCTURE.md`. GitHub's current open-PR query returned **0 open PRs**; PR #461 is already merged.

### Exact-head verification evidence

On `1912ea24e78ca03fe8483292efb31960d11c1c1e` (the parent of the documentation-only correction above), the following push workflows completed successfully:

- [tests 42506324942](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42506324942): PASS — npm tests/build, Python 3.11/3.12/3.13, wheel installation, teacher-corpus audit.
- [System Verify 42506324960](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42506324960): PASS — Python regression/data integrity, browser regression/build, source redistribution rights gate. Official NIKL metadata-only inventory: SKIPPED.
- [Master/research artifact generation 42506325185](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42506325185): PASS — master table and strict research corpus artifacts generated.
- [GitHub Pages 42506324909](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42506324909): PASS — Python checks, browser tests/build, deployment and live browser smoke test.

The documentation-only correction at `5814de6a77745feca7cc7683e6594d67289c2b23` has its own tests, verify, master-artifact and Pages workflows queued as runs 42506815536, 42506815808, 42506815555 and 42506815519 respectively; these are **PENDING** at this checkpoint.

The new multi-engine benchmark run [42506225213](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42506225213) is **IN_PROGRESS** on code head `c757cd02fee87e7313e52352602ec4ef879a7def`. Dataset downloads, pinned external engine/license validation, benchmark adapter tests, training-readiness audit and independent holdout packet generation have passed. The main benchmark step is still running; Browser UGTPHON/SIGMORPHON three-mode stages and artifacts have not yet completed. No new SIGMORPHON score or final three-mode pass is claimed. Optional ByT5 and Charsiu inference jobs were SKIPPED by policy.

### Branch and PR reconciliation

The repository has 27 non-main branches and no open PRs. All 27 branch heads were compared against main using commit-range/file-stat comparisons. High-risk research and fix branches were additionally tree-compared against current main: `research/source-only-40-case-adjudication`, `research/integrate-40-source-adjudications`, both 40-case evidence branches, `research/no-audio-40-case-adjudication`, `audit/kozak-236-source-rights`, `fix/five-ugtphon-native-abstentions-final-release`, `fix/source-rights-redistribution-scope` and `docs/agent-workflow-structure`. These inspected branch trees contained no branch-only files; main contains the current/superseding versions. Several branches have long ahead/behind histories because earlier PRs were squash-merged; commit counts alone are not evidence of unmerged content. No branch was deleted, force-updated or blindly merged. Keep historical branches untouched unless a later exact-file audit finds unique, still-valid work.

### Source-adjudication integration status

The 40 source-based decisions are already integrated into main as a provenance/policy annotation layer: 40 occurrence rows, 17 adjudication families, Python and browser adapters, and regression tests. This metadata layer deliberately does not rewrite Korean IPA or Ukrainian output. Speaker-specific narrow IPA remains unresolved/non-blocking and is not claimed as gold.

### Current task ledger

| Task | Status | Evidence / remaining acceptance |
|---|---|---|
| 40 source-based policy adjudications and metadata integration | DONE_VERIFIED | Main registry declares 40 occurrences / 17 families; browser regression and full Python/browser CI pass. |
| Main Python, npm, browser build, wheel and rights gates | DONE_VERIFIED on 1912ea2 | Runs 42506324942 and 42506324960 passed. |
| Master/research artifact generation | DONE_VERIFIED on 1912ea2 | Run 42506325185 passed. |
| Pages deployment and live browser smoke | DONE_VERIFIED on 1912ea2 | Run 42506324909 passed. |
| Three-mode UGTPHON and SIGMORPHON benchmark gates | PARTIAL | Run 42506225213 still in progress; inspect all reports/artifacts and enforce equal denominators, zero errors, monotonic availability and Super-soft 100%. |
| Full verification on latest docs-only head 5814de6 | PARTIAL | Runs 42506815536 / 42506815808 / 42506815555 / 42506815519 queued. |
| Optional ByT5 / Charsiu inference | DEFERRED | Explicitly skipped by policy; not a pass. |
| Official NIKL metadata-only inventory | DEFERRED | Skipped by policy; not a pass. |
| Speaker-specific IPA gold and Ukrainian-target certification | BLOCKED / OUT OF SCOPE | No speaker-linked audio/gold and no independent Ukrainian target acceptance; broad source-policy decisions do not imply these. |

**Readiness:** software-verified research prototype. Not release-ready or independently research-certified until the new multi-engine run and latest-head workflows complete, and independent Korean/Ukrainian linguistic acceptance is obtained.


## 2026-11-08 — Multi-engine benchmark failure diagnosis and correction

- The first completed multi-engine run (Actions run 42506225213) failed at the Native/Browser runtime parity audit, not during engine inference. The browser runner emitted its default benchmark identity, while the audit requires the explicit `UGTPHON Korean canonical-token diagnostic` identity. This caused the guard to reject the report before the parity comparison and before the later SIGMORPHON stage.
- The UGTPHON browser Strict/Soft/Super-soft runs themselves completed with zero engine errors and 2,703 eligible occurrences each. Strict: 2,702/2,703 source-resolved scored (99.963%), 2,702/2,703 candidate availability, 52.739% exact among scored, CER 9.013%. Soft: 2,423/2,703 source-resolved scored (89.641%), 2,703/2,703 candidate availability, 54.767% exact among scored, CER 7.879%. Super-soft: 2,239/2,703 source-resolved scored (82.834%), 2,703/2,703 candidate availability, 56.186% exact among scored, CER 7.819%.
- Interpretation: Super-soft achieved complete candidate availability, not complete source-resolved coverage or accuracy. The lower source-resolved denominator reflects heuristic outputs that are deliberately excluded from source-resolved scoring. These metrics must remain separate.
- Corrective commit `b7b4afca93a8d218c0f99eb5a11a52e6a5a05712` adds the explicit benchmark name and pinned dataset-source label to all three Browser UGTPHON invocations. This is a harness identity fix; it does not change engine behavior or scoring rules.
- Acceptance remains pending until the new main-branch Actions run completes the parity audit, SIGMORPHON Strict/Soft/Super-soft comparisons, and artifact review. Do not mark the multi-engine benchmark DONE_VERIFIED based on run 42506225213. Its failure is recorded as a harness failure with the specific cause above; the corrected rerun is pending.
- GitHub Pages run 42506852765 completed successfully, including browser build and deployment. Latest ordinary Tests, System Verify, and research artifact generation runs at commit 2d55eeec5fb2e6f72ada8b316bd5c4df1caab2b8 passed; these do not substitute for the pending multi-engine gate.



## 2026-11-10 — final matrix evidence and artifact-policy audit

The current PR #465 branch was rechecked against main. The full scoring matrix is complete on run 42785083152: six 10-engine reference tracks across five datasets and fifteen Browser mode reports across five datasets. Seoul's full-corpus surface/phonemic Browser modes are separate evidence (run 42496539257). Standard exact-head checks on the later branch snapshot passed: Python 3.11/3.12/3.13, Browser regression/build, wheel installation, teacher-corpus audit, System Verify, master/research artifact generation, exhaustive register extraction and UGTPHON diagnostic.

K-SPAN's full 63,836-row source join has zero unmatched NIKL WordNums (41,174 Hangul and 22,662 non-Hangul). The 22,843 Modern/Conservative key-to-WorldBet differences remain explicit WARN (13,078 Modern; 9,765 Conservative). The WorldBet source fields drive IPA scoring; the parallel keys remain independently audited. This is not a clean integrity PASS.

The artifact audit found that legacy consolidated-workflow artifacts 13621335293, 13749341395 and 13750158865 contained row-level UGTPHON/SIGMORPHON outputs, predictions, mismatch exports, reviewer packets and the SIGMORPHON test TSV. Artifact 13749341395 additionally contained the raw K-SPAN preparation manifest with ten examples. These bundles remain until their 2026-12-08/10 expiries unless deleted manually; the current GitHub integration exposes no artifact deletion action. The workflow has been changed to produce a combined schema-validated aggregate summary and upload only that summary plus source checksums. Exact-head integration run 42796414336 and artifact inspection are still required before marking the corrected policy DONE_VERIFIED.

The source registry was extended with the pinned SIGMORPHON 2021 Korean source, explicit licence parsing for CC BY-SA/CC BY-NC, CC0 1.0 and KOGL Type 1, and updated source-join evidence. The rights test now expects 239 source rows and eleven item-level licence records; the exact-head CI run is the acceptance evidence.

Open research gates remain independent Korean IPA gold, independent Ukrainian target review, original audio/speaker crosswalk, raw ㅠ offset validation, restricted corpus access/terms and historical 236/239 selector provenance. Optional ByT5/CharsiuG2P inference and NIKL metadata-only inventory were skipped, not passed. Repository remains a research prototype, not release-ready.


## 2026-11-10 closure — five-dataset benchmark merged and evidence reconciled

PR #465 was merged into `main` as `e8ebed5b9ccb67255209ccb20efa45ae0236bcbe` from tested head `18bafbe9d998f7fe818c9b65ec84d3b5098d6dfa`. It is a controlled port from the current main baseline `920b6365539058b658348855c5daddc066558b15`, with no main-only divergence at merge time. PR #463's older divergent branch was not merged; PR #462's narrower SIGMORPHON three-mode work is included in #465. Both are superseded and should be closed without deleting their historical branches.

Exact PR-head CI passed: Tests 42810042726; Verify 42810042823; master/research artifacts 42810042775; exhaustive test-case register 42810043038; UGTPHON diagnostic 42810042906; full matrix 42810042908. The full-matrix job completed every required stage, including six ten-engine tracks, fifteen Browser reports, Native/Browser parity, aggregate generation and upload. Optional ByT5, CharsiuG2P and neural pairing were skipped by policy.

Artifact 13766007256 was downloaded and inspected. It contains only the aggregate summary JSON and source SHA-256 manifest. The summary reports six reference tracks across five datasets, fifteen Browser reports, all source checksums and the K-SPAN warning, but no token-level text, IPA labels, mismatch examples or occurrence ledgers. Schema validation passed in the builder. Older artifacts 13621335293, 13749341395 and 13750158865 remain until expiry/manual cleanup; the current connector cannot delete them.

K-SPAN retains 63,836 joined rows, with zero unmatched NIKL WordNums (41,174 Hangul; 22,662 non-Hangul). Its 22,843 parallel key/WorldBet differences remain WARN (Modern 13,078; Conservative 9,765). WorldBet drives IPA scoring; the alternate keys are audited separately. One external g2p-ko error remains visible on IPA-Dict (999/1,000 scored); no Browser engine errors were recorded. Super-soft candidate availability is 100% on the five Browser-tested dataset tracks, not 100% source-resolved coverage or accuracy.

The four upstream workflow-reference repositories were rechecked on 2026-11-10; all current default-branch HEADs still match the reviewed pins in the engineering workflow reference audit. Existing skills and navigation remain canonical; no upstream code or skill text was copied.

### Current ledger

| Area | State | Evidence / acceptance |
|---|---|---|
| Four-upstream engineering workflow review and repository documentation | DONE_VERIFIED | Existing comparison, root routing, skills, navigation and structural tests; upstream HEADs rechecked 2026-11-10. |
| Five-dataset benchmark implementation | DONE_VERIFIED | PR #465 merged; full exact-head run 42810042908. |
| Aggregate-only current artifact | DONE_VERIFIED | Artifact 13766007256 inspected; exact two-file contents verified. |
| Post-merge/final-documentation main CI | TODO / PENDING | Must pass on final main commit; PR-head results do not substitute. |
| K-SPAN source representation consistency | WARN | 22,843 mismatches preserved and explained; no forced correction. |
| Independent Korean IPA gold | BLOCKED | Qualified independent annotation/adjudication required. |
| Independent Ukrainian target review | BLOCKED | Separate target-language gold and review required. |
| Historical 236/239 cohort membership and raw ㅠ offsets | BLOCKED / PARTIAL | Original selector/run and raw offset evidence absent. |
| KsponSpeech / NIKL Daily Conversation | BLOCKED | Authorized acquisition and corpus-specific terms required. |
| Optional neural inference | DEFERRED | ByT5/CharsiuG2P default-off; separate opt-in and licence/overlap review required. |
| Legacy artifact removal | BLOCKED | Manual owner cleanup or expiry; no connector deletion action. |

**Readiness:** software-verified, evidence-scoped research prototype and benchmark infrastructure; not release-ready or independently research-certified. No claim is made that a test passing establishes independent linguistic gold or Ukrainian target quality.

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
- **Mainline Pages run [42858765455](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42858765455):** Python 3.11/3.12/3.13, browser regression/build, deployment and public-page smoke test **PASS**. The final live adversarial practical-mode browser smoke passed on deployed code commit `fa2998acaa0fdd154c9b4d3c1927778f77bac199` (job `129980268421`). The redesigned pages still require a post-merge deployment and smoke.
- **Fresh three-mode benchmark [42858765799](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42858765799):** completed **PASS**; aggregate-only artifact `13785753702` contains the summary JSON and source-hash manifest. All 15 browser reports have zero engine errors; Super-soft candidate availability is 100% across five datasets, while source-resolved scoring coverage is only 0.30–2.03%. Strict has the highest coverage-adjusted exact match on all five datasets. Optional neural inference jobs were SKIPPED.
- **Source/documentation note:** the benchmark artifact is verified; no raw corpus text or IPA examples are redistributed. No local npm/pytest execution is claimed; results above are GitHub Actions evidence.


## PR #467 — Korean editorial workbench merged and published — 2026-11-11

- **PR:** [#467](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/467), merged.
- **Pre-merge branch head:** `03d01929c69d7a1f33b61bd73cce8399827f42d7`.
- **Merge commit on main:** `a8049db0a26dbe5db5dd599e2b7cff7e8b0ab3fc`; base before merge `37c922935b30ca5f46a4f5d37bd5e435f3c28cb6`.
- **Public site:** https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/
- **Deployment and live verification:** mainline Pages run [42973501632](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42973501632) **PASS**. Python 3.11/3.12/3.13 checks, browser regression/build, Pages deployment, public page smoke and adversarial live browser smoke all passed.
- **Live browser smoke evidence:** 1,443 Korean input characters; inline candidate 2,982 characters; IPA output 3,731 characters. The smoke also verified deterministic Hanja dictionary loading/output, live result announcement, mode disclosure, clipboard-denial fallback, mobile trace labels at 390 px and methodology navigation. Final status was explicitly a preliminary candidate, not a confirmed result.
- **Exact pre-merge verification:** [Tests 42973176920](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42973176920) **PASS** (1,440/1,440); [Verify 42973176929](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42973176929) **PASS**; [Browser G2P 42973176957](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42973176957) **PASS**; [master/research artifacts 42973177011](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42973177011) **PASS**; [exhaustive register 42973176965](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42973176965) **PASS**; [visual review 42973177099](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42973177099) **PASS**, artifact `13834655772`.
- **Visual QA:** both pages captured at 1440, 1024, 768, 390 and 320 px; no horizontal overflow; keyboard focus, reduced motion and touch-target checks passed. Desktop and mobile captures were inspected.
- **Design and copy:** dedicated editorial stylesheet, jogakbo/bojagi modular composition, real Hangul → IPA → Ukrainian specimen, paper/ink/cobalt palette, restrained signal colors, long-form methodology reading surface and Ukrainian technical labels. No runtime dependency, JS engine or mode change.
- **Skills applied:** taste-skill, Anthropic frontend-design, Impeccable, Emil Kowalski skills, unlazy, Superpowers, Matt Pocock skills and Ponytail. Skill guidance, source references and execution limitations are documented in the design brief.
- **Skipped, not passed:** NIKL metadata-only inventory remains skipped by configured policy; optional neural inference was not required for this visual task.
- **Environment note:** no local npm/Playwright run is claimed. GitHub Actions and inspected browser artifacts are the verification evidence.

**Design task status: DONE_VERIFIED.** There is no remaining design-specific blocker. Independent Korean pronunciation and Ukrainian transcription validation remain separate research requirements; this visual redesign does not claim linguistic certification.


## PR #468 — Korean editorial rationale and final usability pass — audit update

- **PR:** [#468](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/468), merged.
- **Pre-merge exact head:** ef7333ecd6ae7bd1e6289b018f75647f9c74f04b; **merge commit:** 2d56d5a5d4ccdabc53b503bea5891c4f14c3ac47; previous main 70ce6a57e87d87b3a75cc417df296dd19054a8e7.
- **Public site:** https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/
- **User-facing refinements:** methodology page explains the jogakbo-inspired composition in Ukrainian as plain editorial copy; the Korean textarea has no placeholder; all fixed-size editorial type is at least 13px. The explanation has no callout-card background or coloured side rail.
- **Design contract:** tests cover the no-placeholder input, 13px minimum and non-card rationale treatment. No conversion engine, modes, linguistic data, CSP or runtime dependencies changed.
- **Exact pre-merge checks:** Tests [42976476837](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42976476837) **PASS** (1,444/1,444; Python 3.11/3.12/3.13, teacher-corpus audit, clean wheel); Verify [42976476750](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42976476750) **PASS**; Browser G2P [42976476744](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42976476744) **PASS**; master/research artifacts [42976476728](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42976476728) **PASS**; exhaustive register [42976476794](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42976476794) **PASS**; rendered visual review [42976476724](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42976476724) **PASS**, artifact 13835153662.
- **Mainline exact-merge verification:** Tests [42976784058](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42976784058) **PASS** (1,444/1,444; Python 3.11/3.12/3.13, teacher-corpus audit, wheel install); Verify [42976783959](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42976783959) **PASS**; master/research artifacts [42976784010](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42976784010) **PASS**.
- **Pages deployment:** [42976783914](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42976783914) **PASS** — Python 3.11/3.12/3.13, browser regression/build, public Pages deployment and public-page smoke all passed. Live practical-mode adversarial browser smoke also **PASS**: 1,443 Korean input characters; candidate 2,982 characters; IPA 3,731 characters; final status explicitly identifies a preliminary candidate, not a confirmed result.
- **Visual QA:** service and methodology captures at 1440, 1024, 768, 390 and 320 px; no horizontal overflow. Desktop, mobile and methodology hero were inspected. Focus, reduced-motion and touch-target checks are covered by the visual workflow.
- **Evidence limits:** NIKL metadata-only inventory remains **SKIPPED** by configured policy, not passed. No local npm/pytest execution is claimed; GitHub Actions and captured browser artifacts are the verification evidence.
- **Skills applied:** taste-skill, Anthropic frontend-design, Impeccable (Operate/Read modes and craft floor), Emil Kowalski's animation guidance, Superpowers TDD/systematic debugging, plus the previously applied unlazy, Matt Pocock and Ponytail workflows. No decorative animation was added because it would not improve this frequently used tool. Impeccable's local launcher was unavailable in the connector-only runtime; its references were read directly and the rendered captures were inspected.

**Design task status: DONE_VERIFIED and published.** No design-specific blocker remains. Independent Korean pronunciation and Ukrainian target gold-data review remain separate research acceptance requirements.


## 2026-11-11 — approved vertical-flow correction (PR #470)

**Task ledger**

| Requirement | State | Evidence |
|---|---|---|
| One-column hero and Hangul → IPA → Ukrainian specimen | DONE_VERIFIED | Rendered review [42985071214](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42985071214) on desktop, laptop, tablet, mobile and 320 px narrow mobile; post-merge Pages live smoke [42985384175](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42985384175) also passed. |
| Service order: input → mode → action → Ukrainian → IPA → RR → Hanja → analysis → alternatives → trace | DONE_VERIFIED | DOM-order regression and exact-head browser test; the primary action calls the existing renderer while live conversion remains active. |
| Remove object-level header/footer strips throughout both pages | DONE_VERIFIED | Specimen strips, result metadata bars, trace-column band, table header bands, numbered side rails, status chips and disclosure badges removed; zero matching chrome elements in rendered review. |
| Methodology contents and all sections in one vertical reading flow | DONE_VERIFIED | Heading anchors retained inline with headings; contents, sections, evidence lists, vowel inventory and decision rows render top-to-bottom. |
| Responsive layout and focus/reduced-motion behavior | DONE_VERIFIED | Editorial visual review run 42985071214; 10 page/viewport combinations at 1440, 1024, 768, 390 and 320 px. Post-merge live Pages UX smoke also passed at 390 px. No horizontal overflow; focus and reduced-motion checks passed. |
| Full web test suite and production build | DONE_VERIFIED | Post-merge exact-main System Verify run 42985384183: 1,442/1,442 Node tests, Python regression/data integrity, source-rights audit, Vite build and generated-page checks passed. |
| Python, corpus, benchmark-register and browser G2P regressions | DONE_VERIFIED | Post-merge Tests run 42985384248: Python 3.11/3.12/3.13, 1,442/1,442 web tests, wheel install and teacher-corpus audit passed; Browser G2P 42985384335 passed; test-register extraction 42985071471 passed; master/research artifacts 42985384171 passed. |
| Public GitHub Pages deployment and live UX smoke | DONE_VERIFIED | Post-merge deployment run 42985384175 passed HTTP checks for both pages and JS asset, plus live browser smoke for result announcement, mode disclosure, clipboard fallback, mobile trace labels and methodology navigation. |
| Official NIKL live source inventory | DEFERRED / SKIPPED BY POLICY | The workflow's metadata-only inventory job was skipped by its configured branch policy; it is not counted as a pass and is unrelated to this UI correction. |
| Manual screen-reader speech, mode-comprehension study and conversion-latency study | PARTIAL / OUT OF THIS UI CHANGE | Automated semantic labels, focus and responsive checks pass; real assistive-technology speech, participant comprehension and latency measurements remain separate evidence tasks. |

**Repository state:** implementation branch `design/vertical-flow-no-object-chrome-2026-11-11`, based on `main` at `b5f9de943e1d578da33d6fcb7ba7ef7301472d6a`; implementation snapshot `1689da6b0e03130e0f8a38a36498d5755ed8f981`; final PR head `5e6d6dfe77ecde48309b27f3fa50f730815d3b6d`. PR [#470](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/470) was merged as `5cf22096dee9caae74cb9be7643184ec8c8b32d8`. The post-merge Pages deployment and live UX smoke passed. No pronunciation rules, IPA adapter, lexical data or runtime dependencies were changed. No local npm/pytest run is claimed; verification evidence is from GitHub Actions.

**Readiness:** the vertical-flow UI correction is DONE_VERIFIED and published on GitHub Pages. This does not change the repository's broader status as a partial research prototype; independent phonetic/target review and source-rights gates remain separate.


## 2026-11-11 — correction to the vertical-layout interpretation

The earlier #470/#473 implementation incorrectly made the entire service and methodology pages single-column. The user clarified that only the two service workbench windows — Korean text input and answer — should stack vertically. PR #475 restored the editorial hero, horizontal three-stage specimen, result detail grid and grouped methodology layouts; PR #477 corrected the IPA-yellow / Ukrainian-pink specimen palette. Both are merged. Exact rendered review, browser regression/build, Python matrix and data-integrity evidence are recorded in the master handoff. No linguistic runtime or corpus changes were made.


## 2026-12-04 — Seoul/K-SPAN reference-aware scorer audit

The prior symmetric scorer branch was incorrectly stacked on a v27 Extended IPA adapter while asserting a v35 output; PR #535 is therefore superseded for execution and must not supply benchmark scores. PR #536 is based on the actual Narrow v35 implementation branch from PR #531. It keeps primary 11-engine scores separate from the optimistic best-of-Narrow-output-set oracle. Source audit: Seoul and each K-SPAN track have one canonical gold IPA per prepared occurrence; Key fields are not additional gold, and IPA-Dict multi-variant parsing does not apply to these three tracks. See [reference-alternative reconciliation](REFERENCE-AWARE-ALTERNATIVES-RECONCILIATION-2026-12-04.md). Current exact-head CI and full benchmark are pending; no new corpus metrics are claimed.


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


## 2026-12-04 — accepted-reference scoring audit correction

The previous wording that described reference-aware scoring as a secondary diagnostic did not reflect the user's accepted-alternative policy. PR #536 now makes the profile-bounded accepted-reference Exact/CER the primary cross-engine comparison; literal strict Exact/CER is retained as an audit only. The normalization already counted vowel-quality, coda release and intervocalic liquid equivalences in accepted Exact; the defect corrected here was one-sided family attribution. A regression test and exact-head CI/full benchmark rerun are pending. No merge/release claim is made.


## 2026-12-04 — reference-aware scoring audit follow-up

The earlier scoring audit was incomplete because it treated IPA equivalence as a context-free string-normalization problem. The scorer now accepts the aligned Hangul token and applies source-scoped allophonic alternatives only in their licensed word/syllable environment. Positive and negative synthetic tests cover the new contexts and ambiguous cases fail closed.

A false-positive vowel mapping was corrected: raised [ɛ̝] maps to [ɛ], preserving /ɛ/ versus /e/. New accepted families cover coda ㄴ before affricates, restricted coda ㄹ retroflexion, coda ㄹ before onset ㅎ, geminate lateral palatalization, ㅟ glide variation, and Seoul /h/ allophony and context-bounded lax-/s/ place/aspiration notation. Seoul coda obstruent neutralization remains phonemic-profile-only and neutralizes coda laryngeal/manner distinctions, including coda fortis marking; onset fortis remains contrastive.

**Status:** PARTIAL pending exact-head Verify, full multi-engine rerun, refreshed family attribution, and aggregate artifact review. Existing benchmark percentages remain historical; no score uplift is asserted.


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



## 2026-12-04 residual mismatch diagnostic extension

The current reference-aware matrix had aggregate metrics but intentionally omitted occurrence ledgers from downloadable artifacts. This prevented an evidence-based analysis of the remaining unmatched Narrow v35 outputs. A stacked research branch, `research/reference-aware-mismatch-audit-2026-12-04`, adds an aggregate-only analyzer that runs inside the isolated CI job while the source ledgers are available. It cross-checks all eleven engine ledgers and Narrow v35 occurrence identity against the same 1,000-row denominator before reporting residual IPA-segment edits, with the benchmark's Unicode-codepoint CER retained separately, accepted-alternative rescues and Hangul-context presence.

The analyzer does not add scoring rules. Its context groups are word-presence diagnostics, not proof that the corresponding site caused a mismatch. It emits no tokens, row IDs, raw IPA sequences or per-occurrence records. The artifact policy now allows one additional aggregate-only JSON file; exact-head workflow and artifact inspection remain required before treating the diagnostic as verified. No revised benchmark scores or newly accepted alternatives are claimed yet.



### Verification evidence for mismatch analyzer

Official Verify [47385060713](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47385060713) passed on code commit `7d622acf38594bdbd70edb520ccb5fe490a49281`: Browser regression 1,743/1,743, Python regression/data integrity PASS, clean wheel installation PASS. The new mismatch-analysis tests passed within the browser suite. Full multi-engine execution for this analyzer remains queued on [47385060710](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47385060710); no corpus-level residual counts are verified yet.



Focused audit workflow attempt [47386259144](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47386259144) exposed a missing setup dependency: the open-corpus preparation step uses pinned UGTPHON/SIGMORPHON splits to exclude overlap. The first standalone workflow omitted those downloads and failed before scoring. The workflow was corrected to fetch and validate both pinned splits and their licenses; rerun [47387169871](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47387169871) is queued. No benchmark output was produced by the failed attempt.



## 2026-12-04 — residual mismatch evidence and current continuation

The prior residual-analyzer status is superseded by verified artifacts. Dedicated workflow [47391827628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47391827628) passed and artifact `15872241987` was inspected. Independent full-matrix workflow [47392249242](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47392249242) also passed; its aggregate artifact `15876926975` contains exactly the four allow-listed files, including the diagnostic. Both runs agree on Narrow accepted Exact counts 337/141/118 and residual CER 29.72%/28.63%/28.62% on unmatched rows only. Corpus hashes match between independent audit and matrix runs. Full residual tables and interpretation are documented in `docs/KOREAN-REFERENCE-AWARE-RESIDUAL-MISMATCH-ANALYSIS-2026-12-04.md`.

The residuals are dominated by profile-sensitive vowel quality, stop/affricate voicing, /s/ aspiration notation and length differences. Frequency alone is not sufficient evidence to widen accepted classes. PR #537 adds pattern × Hangul-context co-occurrence counts; its exact-head workflow and artifact inspection remain PARTIAL. Co-occurrence is not causal syllable alignment. No scorer equivalence was added.


Source-syllable alignment continuation: Narrow v35 residual analysis now reuses the existing `Extended IPA` segment IR's `source_span` to map each predicted IPA edit to its generating Hangul syllable when segment counts align. It emits only aggregate pattern × source-syllable context counts; it does not export syllable text, IPA strings or row IDs. Multi-syllable spans, count mismatches and ambiguous deletion boundaries fail closed. Official Verify [47403236191](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47403236191) passed 1,751/1,751 Browser tests plus Python and clean-wheel checks on `3b71ce2`. Dedicated artifact run [47403236157](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47403236157) is in progress; source-aligned totals remain PARTIAL pending artifact inspection.


## Continuation audit — 2026-12-06 — completed 11×6 Alternative-aware Exact benchmark

### Task ledger

- **DONE_VERIFIED — strict-preserving Alternative-aware Exact:** PR #542 head `b313bfe4f05f60cec2a944a61a779b7a84a841d9` updates the scorer so profile-aware normalization is an additional accepted route, not a replacement for strict comparison. Tests cover strict tie-bar identity, prediction-side tie-bar normalization, and preservation of gold-side tie bars.
- **DONE_VERIFIED — six corpus scoring:** [workflow run 47684211050](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47684211050) concluded SUCCESS. The primary multi-engine job completed all 26 substantive steps, including six track scoring, aggregate summary generation and artifact upload.
- **DONE_VERIFIED — artifact inspection:** downloaded artifact ID `16003449243`, SHA-256 `7b2da74c85a62e1f9c86fddb794686f6a307593406c26dcd64c32a395e3ec57b`; parsed six reference-aware track records and all 11 engine entries per track (66 cells). The complete matrix with numerators, denominators and CER is retained in [the 2026-12-06 matrix report](SIX-CORPUS-ALTERNATIVE-AWARE-EXACT-MATRIX-2026-12-06.md).
- **DONE_VERIFIED — generic corpus profile isolation:** UGTPHON, SIGMORPHON and IPA-Dict use explicit corpus-scoped equivalence profiles without importing Seoul/K-SPAN phonological mergers. Source-listed alternatives are now retained separately from inferred phonetic equivalences; IPA-Dict's 54 sampled multi-pronunciation tokens are all included in the accepted-reference cohort.
- **PARTIAL — PR integration:** PR #542 is Open/Draft and has not been merged. Its base is the Seoul SLR113 fallback branch; stack reconciliation and final review remain required.
- **DEFERRED — neural engines:** optional ByT5 and CharsiuG2P jobs and dependent pairing were SKIPPED by workflow conditions. No result is claimed.
- **BLOCKED — independent narrow phonetic truth:** Seoul gold is phonemic; K-SPAN is not speaker-matched independently adjudicated narrow IPA. The K-SPAN key/WorldBet integrity warning remains 22,843 mismatches.
- **BLOCKED — Ukrainian output quality:** this benchmark does not test IPA-to-Ukrainian adaptation.

### Verification / readiness

The workflow's primary job is successful and its 66 aggregate cells have been inspected. This is benchmark-software verification, not release certification. Repository status remains **research-stage partial prototype** until Ukrainian target validation and independent acoustic/reference adjudication are complete.

## 2026-12-07 audit correction: reference alternative completeness

**PARTIAL pending final benchmark artifact.** Audit found that the earlier six-corpus matrix did not fully honor source-listed reference alternatives: IPA-Dict multi-pronunciation rows were excluded and SIGMORPHON optional length evidence was not materialized as accepted alternatives. Code now retains all sampled IPA-Dict pronunciations (54 multi-pronunciation tokens are CI-enforced) and 52 SIGMORPHON variants with pinned source evidence. The scorer uses each token's complete accepted reference set for all 11 engines, while retaining the original primary reference and a separate strict Exact statistic.

Verification on expanded code head `a21684994acf016a83e911c3e12bfa167de161c3`: earlier Verify #47709798584 PASS; earlier Narrow #47709803171 PASS for 50 forms; expanded Narrow #47710947956 exposed an ɛ/ɛ̝ adapter mismatch, now fixed with rerun #47711286467 in progress; exhaustive test register #47709803300 PASS. The first corrected matrix #47709803222 was cancelled; #47709010066 failed at the final summary gate due to stale IPA-Dict single-reference metadata, now corrected. Current 11×6 run #47711286463 is pending. Old matrix percentages are historical only. Release readiness is not established until the final artifact passes completeness and policy audits.

## 2026-12-08 audit update — Native / Narrow v36 Soft modes

**PARTIAL — implementation verified; six-corpus candidate-availability gate pending.**

- **DONE_VERIFIED — API and CLI:** paired Strict/Soft operation is available for Native broad and Narrow v36. Default behavior remains Native Strict. CLI supports --ipa-level broad|narrow and --morphology-mode strict|soft.
- **DONE_VERIFIED — fallback provenance:** unresolved spans receive low-confidence, profile-specific IPA candidates. The fallback is localized; it does not rewrite resolved neighbours or claim that an unsupported surface rule has been adjudicated.
- **DONE_VERIFIED — browser parity:** the Extended IPA Narrow panel now follows the active Native Strict/Soft selection. Soft output is explicitly labelled a diagnostic candidate set, not an Exact score.
- **DONE_VERIFIED — safety boundary:** Narrow v36 remains research-only and target_compatible=false; no accepted Ukrainian output is produced from this profile.
- **DONE_VERIFIED — tests/build:** Verify #48033614870 passed Python regression/data integrity, browser regression/build, and clean wheel installation. Browser G2P #48033614867, Narrow Strict primary Exact/CER #48033614881, paired Native-vs-g2pk #48033614911, and optional g2pK #48033615215 also passed.
- **PARTIAL — coverage evidence:** a new benchmark pass now evaluates Native Soft and Narrow v36 Soft on the same six corpora and enforces 100% candidate-output availability. Multi-engine run #48033614814 was pending at this audit update; no six-corpus 100% result is claimed yet.
- **BLOCKED — phonetic accuracy:** low-confidence fallback availability does not establish source-resolved pronunciation accuracy. Independent narrow phonetic gold and speaker-matched audio remain unavailable for the affected corpora.
- **DEFERRED — target compatibility:** Narrow v36 remains excluded from accepted Ukrainian target output pending independent IPA-to-Ukrainian validation.

Implementation branch: feat/native-narrow-soft-maximum-coverage-2026-12-08. PR #545 is open/draft and stacked on PR #544 because the current Narrow v36 implementation is not yet merged into the default branch. The stack was preserved; no PR was merged, closed, or deleted.

## 2026-12-08 audit close-out — six-corpus Soft coverage and five-stage matrices

**DONE_VERIFIED — workflow and aggregate artifact inspected.** Exact-head run [48033959247](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48033959247) completed SUCCESS on `8eca6d7193526a620a654406caa3673d0ef697ea`. Its primary job completed all 27 substantive steps. Artifact `16159420865` (`multi-engine-korean-ipa-diagnostic`) was downloaded and inspected; SHA-256: `74d8d4e6e570bedb248a2d3e7accd95116f56c9970875893118d93a32e90a734`.

### Verified candidate-output availability

Both Native Soft and Narrow v36 Soft report **100% candidate-output availability on all six tracks**, with zero engine errors. Narrow Soft token availability is 100% on every track. This is not a pronunciation-accuracy claim and does not convert fallback output into source-resolved IPA.

| Track | Eligible syllables | Native Soft rule-resolved | Narrow v36 Soft fallback |
|---|---:|---:|---:|
| UGTPHON | 8,546 | 8,544 | 2 |
| SIGMORPHON | 2,691 | 2,689 | 2 |
| Seoul Corpus SLR113 | 2,347 | 2,276 | 71 |
| K-SPAN Modern | 3,289 | 3,277 | 12 |
| K-SPAN Conservative | 3,231 | 3,217 | 14 |
| IPA-Dict Korean | 3,504 | 3,494 | 10 |
| **Total** | **23,608** | **23,497** | **111** |

Native Soft has the same fallback counts by track. Both modes emit candidates for all eligible syllables. Aggregate fallback share is 111/23,608 = 0.4702%. Seoul Corpus accounts for 71 fallback syllables; this is a material limitation to report, not a reason to infer new phonological rules. The artifact marks `accuracy_claim=false`.

### Verified five-stage normalization matrices

The JSON and Markdown artifacts contain exactly five cumulative symmetric matrices, each with 11 engines × 6 tracks = 66 cells (330 cell-stage results total). All five stages have the complete 11×6 shape and matching track/engine order:

1. `phonetic_distinctions_preserved` — NFD + canonical g→ɡ only.
2. `remove_periods` — additionally remove periods on predictions and all source-listed gold alternatives.
3. `remove_four_quality_diacritics` — additionally remove U+031D, U+0339, U+031E and U+0320 on both sides.
4. `remove_affricate_tie_bars` — additionally remove U+0361 and U+035C on both sides.
5. `remove_whitespace` — additionally remove Unicode whitespace on both sides.

Stages 2–5 are explicitly diagnostic-only because they erase serialization or phonetic distinctions symmetrically. They do not replace the primary reference-aware scoring contract.

### Additional evidence and limitations

- The six-corpus Narrow v36 summary and aggregate-only mismatch diagnostic are present in the artifact; the source checksum manifest is included.
- Seoul reference is phonemic, not independently adjudicated narrow phonetic gold.
- K-SPAN Modern and Conservative are two tracks from one dataset; key-vs-WorldBet integrity warning remains 22,843 mismatches. Source WorldBet fields remain the declared scoring references.
- IPA-Dict is Wiktionary-derived and not independent of SIGMORPHON.
- Optional CharsiuG2P and ByT5 inference, plus dependent neural pairing, were SKIPPED by workflow conditions; no neural results are claimed.
- Independent matched-audio narrow phonetic adjudication remains BLOCKED by missing evidence. Narrow v36 target compatibility remains DEFERRED/BLOCKED pending independent IPA→Ukrainian validation; `target_compatible=false` remains in force.
- PR #545 and PR #544 remain OPEN/DRAFT and unmerged. No release or merge was performed.

**Task ledger update:** six-corpus Native/Narrow Soft candidate availability — DONE_VERIFIED; five symmetric 11×6 matrices — DONE_VERIFIED; independent narrow phonetic accuracy — BLOCKED (acceptance requires independently adjudicated speaker-/dialect-/style-matched narrow references and/or matched acoustic evidence); Ukrainian target compatibility — DEFERRED pending independent target validation. Repository remains a research-stage partial prototype, not release-ready.


---

## Public methodology prose review — 2026-12-13 (DONE_VERIFIED)

The user-facing `system.html` received a full editorial pass informed by [blader/humanizer](https://github.com/blader/humanizer). The pass removes formulaic contrastive templates, staged transitions, repetitive summaries and inflated phrasing. Technical distinctions remain where they define phonetic categories, profile behavior, evidence scope or fail-closed handling. Ukrainian copy was rewritten directly; no upstream skill implementation was copied.

- Working branch: `docs/humanize-methodology-prose-2026-12-13`, based on `main` at `fdc99b8df038c7d6cd6b84aa8e4bce1e09f8af61`.
- No runtime, IPA, phonological-rule, mapping-value, corpus or production-allowlist changes.
- Static prose scan: no remaining “не X, а Y”/“а не” contrast templates and no matches for the checked stock AI transitions.
- Final PR head `a7bfe1a85cef07ee1fa9bafb324d4a819c728d6f`: npm tests 1,869/1,869 PASS; build PASS; browser G2P PASS; Python regression/data integrity PASS; Python 3.11/3.12/3.13 PASS; teacher-corpus audit PASS; clean wheel PASS; corpus generation PASS; exhaustive test-case extraction/validation PASS; rendered desktop/laptop/tablet/390px/320px review and methodology responsive sizing PASS. NIKL metadata-only inventory SKIPPED by workflow policy.
- Structural invariants: 26 tables, 315 rows, 1,143 cells, 17 H2 headings, 28 unique IDs, zero broken anchors. Static prose scan found zero contrastive “не X, а Y” / “а не” patterns and zero matches for the checked stock transitions.
- PR #574 remains OPEN and unmerged; no runtime, IPA, phonological-rule, mapping, corpus or production-allowlist data changed.


---

## 2026-12-13 — Narrow v36 target adapter and repository verification

Project acceptance follows the repository's internal criteria: source provenance, project-defined mapping decisions, explicit mapping status, finite inventory coverage, Python/Browser tests, fail-closed behavior and exact-head CI.

### Narrow v36 adapter

- Selected IPA inventory: 57 phones/sequences, covered by 28 Narrow-specific overrides and 29 inherited shared correspondences.
- Registry: 111 rows (83 model-selected, 28 provisional).
- Exact profile key `clippyfirst-korean-narrow-contextual-allophones-v36@36:narrow` is allowlisted.
- `target_compatible=true` describes IPA→Ukrainian adapter coverage for the declared selected inventory. The source-phonology profile remains `partial-research-only`.
- Python's default Narrow pipeline and the Browser Narrow selector use the typed adapter. Resolved Soft results use the adapter; Soft fallback remains a candidate.
- The 83 model-selected mappings render. Provisional mappings remain withheld by default; unresolved/diagnostic IPA, unknown sequences, and profile/version mismatches fail closed.
- Browser and Python typed profile guards use the same exact profile key. Native/default correspondences remain isolated and unchanged.
- Regression coverage includes selected mapping acceptance, provisional withholding, wrong-version rejection, diagnostic-only rejection, and responsive Browser output.

### Exact-head evidence

Implementation head: `25993de0063702ca1ee9ad4abab23fbee9386c8d`.

- Tests [49133216216](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216216) — PASS, including Browser tests/build, Python 3.11/3.12/3.13, clean wheel and teacher-corpus audit.
- Verify [49133216148](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216148) — PASS, including the canonical release gate, Python regression/data integrity and clean wheel.
- Desktop/tablet/mobile visual review [49133216100](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216100) — PASS.
- Browser G2P [49133216211](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216211), Narrow Exact/CER [49133216246](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216246), optional g2pK [49133216143](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216143), teacher corpus split [49133216200](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216200), holdout integrity [49133216161](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216161), and local NIKL inventory [49133216261](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216261) — PASS.
- Paired Native-vs-g2pK [49133216162](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216162), morphology consensus [49133216105](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216105), UGTPHON [49133216189](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216189), and research morphology smoke [49133216223](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216223) — PASS.
- Charsiu rule-review queue was SKIPPED by condition. Korean G2P seed portfolio remained in progress and multi-engine benchmark pending; neither is a release gate.

### Task ledger

- **DONE_VERIFIED:** Narrow v36 selected-inventory target adapter, Python/Browser typed path, selected/provisional separation, source-status preservation, diagnostic fail-closed checks, release gate, Python 3.11–3.13, browser build/tests, clean wheel, teacher corpus and rendered responsive review.
- **DONE_VERIFIED:** committed npm lockfile v3 with exact-head `npm ci` pass; Python 3.11/3.12/3.13 runtime locks install cleanly and regenerate without drift.
- **BLOCKED:** required main-branch checks pending repository-owner settings.
- **TODO:** mobile/network performance baseline before Vite chunk optimization.
- **DEFERRED:** Python pipeline extraction until local full-parity testing is available.
- **DONE_VERIFIED as documented engine boundary:** known Browser/Python g2pK differences; keep each runtime's defined contract and regression cases.

PR #576 remains open and unmerged. The exact implementation head is software-verified; no release or repository-admin setting was changed.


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


## 2026-12-15 — IPA trace extraction, benchmark recovery, and mainline closeout

### Starting point and changes

- Starting main commit for this continuation: `e5f33e2d69ec5863ac214f962124f7d91eb114a4`.
- PR [#590](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/590) merged as `1ad78d524e840961b562fe473d3b560faef3be40`. It extracts IPA trace/provenance assembly into `src/korean_ukrainian/ipa_trace.py`, retaining `pipeline.build_ipa_trace` as a compatibility import. Source spans, word/syllable boundaries, phonemic/broad/narrow trace ordering, variant evidence references, uncertainty text, and source alignment remain constructed from the same layer outputs. The extracted module does not generate or select IPA.
- `pipeline.py` was reduced from 676 to 457 lines. The remaining top-level work is two cross-stage orchestration functions; no additional extraction was made without another independently testable ownership boundary.
- PR [#591](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/591) merged as `951cad6291ea1d1ea1db726c3c67b985be02445a`. The Multi-engine job now removes the hosted runner's unrelated `packages.microsoft.com` apt source before installing its Ubuntu-only dependencies. This resolves the observed HTTP 403 before benchmark setup; it changes neither project runtime dependencies nor linguistic behavior.

### Exact-main verification

Final main: `951cad6291ea1d1ea1db726c3c67b985be02445a`.

- Mainline check-runs: **23 success, 5 skipped, 0 failure, 0 pending**.
- Tests [49556933176](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49556933176) — PASS: Python 3.11/3.12/3.13, lock freshness, wheel installation, Browser tests/build and teacher-corpus audit.
- Verify [49556933121](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49556933121) and [49557073936](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49557073936) — PASS: Python regression/data integrity, Browser release gate and clean wheel.
- Pages deployment [49556933045](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49556933045) — PASS.
- Rendered desktop/tablet/mobile review [49556932993](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49556932993) — PASS.
- Master table and research corpus artifacts [49556933132](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49556933132) — PASS.
- Exact-main Multi-engine benchmark [49556933007](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49556933007) — PASS; artifacts: diagnostic `16890946217`, paired standard-vs-Extended report `16887038358`.
- The benchmark's ByT5, CharsiuG2P and neural-pairing subjobs were SKIPPED by workflow policy. The official NIKL metadata-only job was also SKIPPED by policy. These are not passes and no neural-inference result is claimed.

### Benchmark recovery and evidence limits

The earlier K-SPAN v2.1 transfer blocker is resolved for this mainline run: the pinned sources were fetched, hash-checked and prepared. The diagnostic artifact now contains six tracks and 10 engine predictions per track, plus five symmetric normalization stages (330 engine × track × stage cells). The six tracks are UGTPHON, SIGMORPHON, Seoul Corpus SLR113, K-SPAN Modern, K-SPAN Conservative and IPA-Dict Korean.

The Narrow v36 summary reports the following primary strict results (Exact / eligible denominator; rates are not interchangeable across reference layers):

| Track | Strict Exact | Strict CER | Additional qualification |
|---|---:|---:|---|
| UGTPHON | 197 / 2,703 (7.29%) | 23.65% | Source reference layer not independently adjudicated in this run. |
| SIGMORPHON | 0 / 999 (0%) | 22.88% | 52 source-listed multi-pronunciation tokens retained; reference layer not independently adjudicated here. |
| Seoul SLR113 | 6 / 966 (0.62%) | 96.17% | Phonemic word-level reference, not narrow phonetic gold. |
| K-SPAN Modern | 0 / 994 (0%) | 80.08% | K-SPAN source-field reconciliation warning below. |
| K-SPAN Conservative | 0 / 993 (0%) | 76.02% | Same source-field reconciliation warning. |
| IPA-Dict Korean | 14 / 996 (1.41%) | 23.47% | Wiktionary-derived; not independent of SIGMORPHON lineage. |

For Seoul and the two K-SPAN tracks, the report additionally emits a separately labelled reference-aware primary score using explicit profile-scoped alternatives: Seoul 306/966 (31.68%; coverage-adjusted 30.60%; CER 25.60%), K-SPAN Modern 120/994 (12.07%; coverage-adjusted 12.00%; CER 24.26%), and K-SPAN Conservative 135/993 (13.60%; coverage-adjusted 13.50%; CER 24.62%). These are accepted-alternative scores under the named reference profiles, not raw strict Exact, not independently adjudicated narrow-phonetic accuracy, and not Ukrainian target-accuracy measurements.

K-SPAN integrity remains **WARN**, not PASS: the parallel `ModernKey`/`ConservativeKey` to source `ModernPhon`/`ConservativePhon` cross-check differs in 22,843 rows (13,078 modern; 9,765 conservative). The preparation deliberately converts the source-provided WorldBet phonetic fields and never lets key fields override those source labels; the workflow asserts and exposes this warning. K-SPAN scoring is therefore available for diagnostic comparison, but its parallel-field discrepancy still needs source-level reconciliation before stronger data-integrity claims.

Other evidence limits: K-SPAN Modern and Conservative are two tracks from one database, not independent datasets; Seoul references are phonemic; IPA-Dict is Wiktionary-derived; and this benchmark does not score Ukrainian target orthography. The aggregate artifact intentionally omits token-level text and raw IPA examples. Do not infer speaker-level accuracy or a normative Korean IPA standard from these scores.

### Updated task ledger

| Task | Status | Evidence / acceptance |
|---|---|---|
| IPA trace/provenance module extraction | DONE_VERIFIED | PR #590 merged; focused source-span, boundary, trace-layer, variant-evidence and compatibility tests passed on exact head. |
| Pipeline decomposition | PARTIAL | `pipeline.py` reduced 676 → 457 lines; remaining two functions orchestrate multiple stages. Further extraction requires a cohesive independently testable boundary. |
| Multi-engine apt 403 recovery | DONE_VERIFIED | PR #591 merged; exact-main benchmark completed successfully after dependency installation. |
| Six-track, 10-engine benchmark execution | DONE_VERIFIED | Exact-main run and artifacts produced; optional neural subjobs remain skipped. |
| K-SPAN parallel key/WorldBet reconciliation | PARTIAL / EVIDENCE-LIMITED | 22,843 mismatches are explicitly surfaced; reconcile against source documentation or an independently verified source export before treating both field families as consistent. |
| Independent adjudication of IPA reference layers | TODO / EVIDENCE-LIMITED | Requires expert review of the applicable source environments and alternatives; benchmark execution alone does not adjudicate gold. |
| Ukrainian target accuracy benchmark | TODO | Requires a separately sourced/adjudicated Ukrainian target reference set and its own scoring contract. |
| Required branch-protection checks | BLOCKED — repository administration | Previous ruleset/branch-protection reads returned HTTP 403; owner-level configuration remains outside this change. |
| ByT5/Charsiu comparative inference | DEFERRED by workflow policy | No inference result is claimed; not required for software CI. |
| PR/issue backlog | DONE_VERIFIED | No open pull requests or issues at closeout. |

**Readiness:** software release and public deployment are verified on main. The six-track diagnostic benchmark is now executable and its artifacts are retained, but the linguistic system remains an evidence-scoped research implementation. The K-SPAN field discrepancy and independent reference adjudication prevent stronger scientific-accuracy claims; Ukrainian target accuracy remains unmeasured.


## 2026-12-29 — Native/Narrow analysis-surface parity

### Scope and implementation

The master handoff is a 1 MB historical/operational document and is not safely editable through the available GitHub contents path. This dated continuation records the current UI change without rewriting that oversized file.

- Starting mainline commit: `d16203d24a760967a866b5f09546edbf0c4d1664`.
- Changes were made directly on `main`, following the repository's explicit `AGENTS.md` integration-branch instruction.
- `src/main.js`: the shared per-syllable trace now selects the Narrow v36 layer trace when Narrow is active, and applies the matching profile-specific IPA mapping inventory. Narrow alternatives now populate the same alternatives panel as Native and are adapted through the typed Narrow target adapter.
- Segment-level adaptation preserves the distinction between selected mapping, provisional target mapping, unresolved source segments, and Soft low-confidence fallback. The segment trace does not turn unresolved or low-confidence phonology into accepted output.
- `tests/extended-ipa-ui.test.mjs`: added a regression contract for shared panels, profile-specific trace/mapping, and preservation of unresolved/Soft states.
- `docs/WEB-SERVICE-USER-GUIDE.md` and `docs/README.md`: explain the shared panels and profile-specific behavior.
- No phonological rule, IPA profile inventory, target mapping registry, or benchmark result was changed.

### Task ledger

| Task | Status | Evidence |
|---|---|---|
| Native and Narrow share the detailed per-syllable UI | PARTIAL — implementation committed, exact-head CI pending | Narrow now supplies its own IPA trace to the shared panel; full browser and regression verification is pending. |
| Profile-specific IPA→Ukrainian token mapping in the shared trace | PARTIAL — implementation committed, exact-head CI pending | Narrow uses the Narrow v36 mapping inventory; Native retains the default inventory. |
| Narrow alternatives in the shared alternatives panel | PARTIAL — implementation committed, exact-head CI pending | Alternatives are read from the Narrow layer and individually adapted through the typed profile adapter. |
| Preserve provisional, unresolved and Soft fallback states | PARTIAL — implementation committed, exact-head CI pending | Explicit status branches and regression assertions are present; exact-head test result pending. |
| Phonological-model parity / shared evidence status | DEFERRED | Native and Narrow remain different phonological profiles by design; equal UI tooling does not imply equal evidence or model behavior. |

### Verification and remaining blocker

- GitHub Actions runs were triggered for the successive commits; earlier runs were cancelled by later pushes. The current exact-head run must be the run whose `head_sha` equals the final commit recorded below.
- Local Node/npm execution was not available through the GitHub connector session; no local test or build pass is claimed.
- Acceptance: exact-head `tests`, `Verify`, responsive visual review and Pages/live smoke must complete successfully. Any failures must be fixed and rerun on the resulting final commit.
- The 1 MB master handoff was preserved byte-for-byte; this section is the dated continuation for the current audit.



## 2026-12-29 — Native/Narrow analysis-surface parity closeout

### Starting point and implementation

- Starting main commit: `d16203d24a760967a866b5f09546edbf0c4d1664`.
- Final implementation commit before documentation reconciliation: `9a178377042ccb124ae48a8aae822a8bc919485b`.
- The repository's `AGENTS.md` explicitly designates `main` as the owner-approved integration branch. Work therefore continued on `main`; no task-specific branch was created. This follows the repository's specific integration instruction.
- The shared detailed-analysis UI now selects the active profile's own per-syllable trace and mapping inventory. Narrow v36 alternatives appear in the shared alternatives panel and pass through the typed Narrow target adapter. Native retains the Native trace and shared/default mapping behavior.
- Segment rendering preserves selected mapping, provisional mapping, unresolved source segment and Soft low-confidence fallback as separate statuses. No unresolved or candidate-only result is promoted to accepted output.
- Regression tests were reconciled against the real data flow: `visibleTrace`, `narrowSegmentProfile` and `narrowTarget`. The successive CI failures were stale/malformed assertions rather than a demonstrated phonological-model regression; the assertions were repaired and rerun on the final head.
- No phonological rules, source IPA inventories, Ukrainian target registry, benchmark score, corpus label or licensing status was changed.

### Exact-head verification

All following workflow runs have `head_sha=9a178377042ccb124ae48a8aae822a8bc919485b`:

| Workflow | Run | Result / scope |
|---|---:|---|
| Tests | [52600306153](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52600306153) | PASS — Browser/web tests **1,906 passed, 0 failed**; Python 3.11, 3.12, 3.13 pytest; Python lock checks for all three versions; clean wheel install; teacher-corpus audit. |
| Verify Korean–Ukrainian system | [52600306053](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52600306053) | PASS — browser release gate, generated page verification, public-page Playwright/viewport smoke, Python regression/data integrity and clean wheel. Official NIKL metadata-only inventory SKIPPED by policy. |
| GitHub Pages deploy | [52600305959](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52600305959) | PASS — Python 3.11–3.13, browser build/release gate, public HTTP smoke and live Playwright adversarial-passage smoke. |
| Master table and research corpus artifacts | [52600305931](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52600305931) | PASS — master table generation, strict corpus generation, artifact upload (artifact 18177892555; 500,867 bytes). |
| Editorial visual review | [52600305920](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52600305920) | PASS — desktop/tablet/mobile rendered review, responsive sizing, font cmap audit and cold-load performance baseline artifacts. |

The canonical release command executed in hosted CI was `npm run check:release`, expanding to `npm test`, `npm run audit:dependencies`, `npm run audit:source-rights`, `npm run check:ipa-target-data` and `npm run build`. The web suite reported 1,906/1,906. Python jobs executed `python -m pip check` and `python -m pytest -q`; clean wheel jobs verified packaged IPA target data/profile. No local test run is claimed: this session's container could not reliably resolve GitHub, so exact-head hosted CI is the execution evidence.

The NIKL metadata-only job is a policy skip, not a pass. Its skip does not invalidate the required software checks; it also does not establish a fresh official-source inventory. The CI build emits a large-chunk warning for lazy Hanja dictionary chunks (largest 652.00 kB / 282.07 kB gzip; main app JS 626.94 kB / 137.99 kB gzip). The current responsive/performance workflow captured a cold-load baseline, but there is no demonstrated constrained real-device bottleneck; chunk splitting remains deferred until such evidence exists.

### Current task ledger

| Task | Status | Evidence / acceptance |
|---|---|---|
| Native/Narrow shared detailed-analysis trace | DONE_VERIFIED | Exact-head browser tests, Verify, live Pages smoke and responsive review pass. |
| Profile-specific IPA→Ukrainian token mapping trace | DONE_VERIFIED | Narrow uses typed v36 mapping inventory; Native retains shared/default mapping; exact-head regression and release gate pass. |
| Narrow alternatives in shared panel | DONE_VERIFIED | Typed Narrow adapter used for each alternative; browser and end-to-end smoke pass. |
| Preserve provisional, unresolved and Soft fallback statuses | DONE_VERIFIED | 1,906/1,906 Browser tests and full release gate pass; statuses remain distinct. |
| Native/Narrow phonological-model equivalence | DEFERRED | Separate research profiles remain distinct by design; shared UI does not imply equal model/evidence. |
| Six-corpus benchmark and K-SPAN key/WorldBet reconciliation | PARTIAL / EVIDENCE-LIMITED | 22,843 ModernKey/ConservativeKey vs source WorldBet discrepancies remain explicit WARN. Acceptance: source documentation or independently verified source export explains/reconciles the differences. No new scores inferred. |
| Independent Korean broad/narrow IPA adjudication and rights-cleared matched audio | BLOCKED | Requires qualified independent reviewer(s), permitted speaker-/dialect-/style-matched audio or layer-aligned reference, documented annotation protocol and inter-annotator agreement. |
| Ukrainian target accuracy and reader evaluation | TODO / EVIDENCE-LIMITED | No independent versioned target gold/reader study established. Acceptance: independently sourced/adjudicated target references, explicit scoring protocol, held-out results and reader/reviewer agreement. |
| Required status checks / branch protection on main | BLOCKED — repository administration | Rulesets API currently returns an empty list; owner-level branch protection remains unconfigured. Acceptance: owner enables stable required checks and verifies enforcement. No settings changed. |
| ByT5/Charsiu inference | DEFERRED by workflow policy | Optional neural jobs disabled; no inference result claimed. |
| Further Python pipeline decomposition | PARTIAL / DEFERRED | `pipeline.py` is 457 lines of cross-stage orchestration after 2026-12-15 extraction. Acceptance: cohesive stage boundary, local full-parity environment and focused tests. No unrelated extraction made. |
| Vite chunk optimization | DEFERRED | Warning and bundle sizes recorded; acceptance requires throttled real-device/network evidence of a material bottleneck and a measured improvement. |

### PRs, branches and repository state

- Open PR search returned **zero** results. No open PR required porting, merging or closure.
- Historical branches were retained and left untouched; no blind merges, force pushes or deletions were performed.
- The repository rulesets collection is empty. Existing branch protection remains an owner-level configuration task.
- The large historical master handoff was not rewritten through the contents API. This dated audit entry is the superseding continuation, as required by `AGENTS.md`; the original handoff blob remains preserved.

**Readiness:** software tests, release gate, clean wheel, corpus artifact generation, responsive review and public deployment are verified. The repository is a **software-verified, evidence-scoped research implementation**, not an independently phonetic-certified transcription standard. Korean source-profile accuracy and measured Ukrainian target accuracy remain unestablished; no stronger claim is made.


---

## 2026-12-29 — Current-status documentation reconciliation

- **Starting verified code head:** `ad03154bbcb371e118367f2c863d5462b41f0e84`; Native/Narrow implementation and its five exact-head workflows were already verified on that SHA.
- **Documentation updates:** refreshed the current summaries in `research/ROADMAP.md`, `research/ACCEPTANCE-GATES.md`, `docs/README.md` and `docs/REPOSITORY-STRUCTURE.md`. The docs index's stale statement that PR #599 methodology/adapter acceptance was pending was corrected to its merged/post-merge verified status.
- **Regression handling:** the first documentation checkpoint failed three existing browser documentation assertions because the new summary blocks omitted required historical audit-baseline labels and the docs index's required current-contract markers. The tests exposed a real documentation-contract mismatch. No tests were weakened. The current summaries were corrected to retain the 2026-12-21 audit baseline as explicitly historical, restore the selected Narrow adapter inventory (111 rows; 83 selected; 28 provisional; 36,811 parity inputs), and preserve the 2026-12-14 audit/DEC-2026-014 index markers.
- **Documentation commits:** `2e6795fe4c314139767bfc9358ae698ab2189d15`, `f5740af8397789a91b2e262371e2a7602669ed76`, `e4f6e31e85807232c085ef6bc2223d349d59e23c`, `d4c36e5151d5a6d7c661acc28c99d287f25b32dd`, `8dfb622982cbc8b24f7cc2a109d4054a6e169603`, `6048339907f57bd5446b1c08be79b8ff6a689a5b`, `aef0737b0bf80cb1e3d33782b1ad8c7583e923a6`, `c72e70b6e4dfa60f5e7f27ac76709c3f0e1f8fb9`, `2875c7f6962e65d68f000e83c90d483984b10108`.
- **Verification:** the initial documentation head `d4c36e5151d5a6d7c661acc28c99d287f25b32dd` ran all five workflows; its Browser suite reported 1,903 passed / 3 failed. The failures were precisely the three documentation assertions above. The corrected summary state has not yet received an exact-final-head run at the time this entry is written; it remains **PARTIAL pending CI**. Do not infer a pass from the earlier 1,906/1,906 implementation-head run.
- **Research blockers unchanged:** K-SPAN parallel key/WorldBet discrepancy remains WARN (22,843 rows); independent Korean IPA/audio adjudication and Ukrainian target accuracy remain evidence-limited; required branch checks remain owner-configured; optional neural inference and chunk splitting remain deferred.
- **No source phonology, IPA inventories, target mappings, benchmark values, source rights or branch-protection settings were changed.** Historical branches remain untouched.

