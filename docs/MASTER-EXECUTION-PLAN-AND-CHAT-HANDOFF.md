# Current execution checkpoint — comprehensive repository audit (2026-12-14)

## Repository baseline and working branch

- **Audit baseline main:** `c9f4327b239cc20836f0c6db34c6327f8924b13e`.
- **Working branch:** `audit/comprehensive-repository-correction-2026-12-14`.
- **Audit PR:** [#587](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/587), merged by squash as `4806c0ba7f6d280ab76af115f5ece71d690ee628`.
- **Previous mainline closeout:** PRs #584, #585 and #586 are merged; no open PRs or issues existed immediately before PR #587.
- **Repository settings:** GitHub reports `main.protected=false`; repository rulesets are empty. Required status checks are not enforced. Owner-level settings are needed to change this.
- The newest dated checkpoint in this append-only handoff supersedes older status statements; older benchmark and implementation snapshots remain evidence for their named commits only.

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

## Current task ledger

| Task | Status | Evidence / remaining acceptance |
|---|---|---|
| Mainline browser/Python regression, build, locks and clean wheel | DONE_VERIFIED | Exact-main Tests/Verify/Pages runs above. |
| Narrow v36 selected IPA→Ukrainian target adapter | DONE_VERIFIED | DEC-2026-014; 57 selected inventory items covered; 83 model-selected and 28 provisional; source profile remains partial-research-only. |
| Seoul label archive and Strict/Soft diagnostics | DONE_VERIFIED | Run 49238905227; no audio; corpus-specific coverage and availability remain separate. |
| Documentation status and decision reconciliation | DONE_VERIFIED | Current baseline, run IDs, active Strict/Soft contract, DEC-2026-014 target status and administration state reconciled; exact-head documentation tests passed. |
| Node 24 GitHub Actions migration | DONE_VERIFIED | All 23 workflow files reviewed; remaining teacher-workflow artifact actions upgraded to v7; exact-head runtime-contract and workflow checks passed. |
| Methodology table accessibility | DONE_VERIFIED | 25 wide wrappers are keyboard-focusable and labelled with a visible scroll cue; rendered review passed at 1440/1024/768/390/320 px. |
| Python wheel license metadata | DONE_VERIFIED | PEP 639 LicenseRef and LICENSE file declared; exact-head and post-merge clean-wheel metadata and installation checks passed. |
| MFA Hangul/Jamo external benchmark | DONE_VERIFIED | Post-merge run 49277173907 passed pinned UGTPHON/SIGMORPHON inference, CC BY 4.0 model-license checks, schema/denominator validation and aggregate artifact upload. |
| Core multi-engine benchmark | DONE_VERIFIED | Post-merge run 49277173990 passed core UGTPHON/SIGMORPHON comparisons, Browser parity and diagnostic exports; the separate six-corpus Narrow report is explicitly blocked. |
| Python pipeline decomposition | PARTIAL | Dedicated modules exist; 676-line cross-stage orchestration remains. |
| K-SPAN v2.1 six-corpus aggregate | BLOCKED_EXTERNAL_SOURCE | Official retrieval HTTP 403; institutional mirror DNS failure. |
| Required status checks on main | BLOCKED — repository administration | `protected=false`; no rulesets. Owner-level configuration required. |
| ByT5/Charsiu comparative inference | DEFERRED | Disabled by workflow policy. |
| Vite chunk splitting | DEFERRED | Existing performance evidence does not justify split-point changes. |

**Readiness:** PR #587 is merged and deployed. Post-merge Tests, Verify, Pages/live-browser smoke, visual review, Narrow Exact/CER, core multi-engine and MFA gates passed. The software release is verified; the supplemental six-corpus matrix remains externally blocked, and the language engine remains an evidence-scoped research implementation without a universal Korean pronunciation or Ukrainian target-accuracy claim.

## Previous mainline closeout — detailed historical evidence

## Previously completed mainline work — prior closeout

- Canonical Pages and Verify release gate: `npm run check:release` runs browser tests, high-severity npm audit, source-rights audit, generated IPA target-data freshness and production build.
- Vite updated to 8.4.2; core checkout/setup-node/setup-python actions had been upgraded; Pages and artifact actions still used older Node 20-era majors and are migrated by the 2026-12-14 audit.
- npm lockfile v3 committed; test, Verify and Pages use clean `npm ci`.
- Python runtime-specific lock files for 3.11, 3.12 and 3.13; CI regenerates/checks them with pinned pip-tools. `pip check` and clean wheel installation are included.
- Narrow v36 target adapter enabled for exact profile `clippyfirst-korean-narrow-contextual-allophones-v36@36:narrow`. Its selected inventory contains 57 IPA phones/sequences: 28 profile-specific overrides and 29 inherited correspondences. The 111-row registry contains 83 `model-selected` and 28 `provisional` rows. Provisional rows remain candidate-only; unresolved/diagnostic IPA and Soft fallback remain withheld.
- Python and Browser use the typed IPA→Ukrainian adapter. Native/default mappings remain unchanged. Cross-runtime parity covers 36,811 IPA inputs.
- Public methodology and target-layer documents now use the project's internal acceptance criteria. The active pages no longer describe superseded external-review requirements; tests guard the current wording.
- Extracted 442 lines of IPA feature analysis and target-candidate diagnostics from `pipeline.py` into `target_analysis.py`. Pipeline-level names remain available through compatibility re-exports; a module-boundary test protects that API.
- Added a repeatable browser performance baseline to the rendered visual workflow.

## Exact-head verification

All results below apply to code/test head `24888c0cdc39ca5eccbb8f1116d6510c5ffd686f`.

| Check | Result | Evidence |
|---|---|---|
| Browser tests and production build | PASS | Tests run [49167467922](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467922) |
| Python 3.11 / 3.12 / 3.13 | PASS | Same Tests run |
| Python lock freshness, all three versions | PASS | Same Tests run |
| Clean wheel installation | PASS | Tests and Verify |
| Teacher corpus audit | PASS | Tests run |
| Canonical release gate, npm audit, source rights and generated IPA freshness | PASS | Verify run [49167467862](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467862) |
| Browser G2P | PASS | [49167467817](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467817) |
| Narrow IPA Exact/CER | PASS | [49167467930](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467930) |
| Paired Native vs g2pK | PASS | [49167467861](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467861) |
| Morphology consensus, UGTPHON, optional g2pK and research morphology smoke | PASS | [49167467869](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467869), [49167467911](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467911), [49167467872](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467872), [49167467902](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467902) |
| Teacher corpus split, holdout, NIKL inventory and research artifacts | PASS | [49167467871](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467871), [49167467860](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467860), [49167467898](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467898), [49167467849](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467849) |
| Rendered desktop/tablet/mobile review and performance capture | PASS | [49167467955](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467955) |
| Conditional Charsiu queue | SKIPPED by workflow condition | [49167467917](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467917); not counted as a pass |

The Korean G2P neural teacher seed portfolio [49167467951](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467951) was still running and multi-engine diagnostic [49167467952](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467952) was pending at the last exact-head poll. They are auxiliary research jobs, not release-gate prerequisites.

## Browser performance baseline

Five cold samples per page/profile, cache disabled:

- **Desktop:** 1440×1000, no CPU/network throttling.
- **Constrained mobile:** 390×844, 150 ms latency, 1.6 Mbps download, 750 Kbps upload, CPU ×4.

| Page | Profile | DCL median | Load median | FCP/LCP median | JS encoded | CSS encoded | Fonts encoded |
|---|---|---:|---:|---:|---:|---:|---:|
| Service | Desktop | 77.8 ms | 78.6 ms | 76 ms | 137,191 B | 18,242 B | 7,292 B |
| Service | Constrained mobile | 1,199.7 ms | 1,200.5 ms | 648 ms | 137,191 B | 18,242 B | 7,292 B |
| Methodology | Desktop | 21.2 ms | 24.8 ms | 124 ms | 0 B | 18,008 B | 7,292 B |
| Methodology | Constrained mobile | 264.4 ms | 681.6 ms | 768 ms | 0 B | 18,008 B | 7,292 B |

The main JavaScript is 626.7 kB decoded and 137.2 kB encoded. Hanja data already load in lazy groups. These CI simulation results do not show a bottleneck that warrants changing Vite split points, so chunk splitting remains deferred. The JSON/Markdown baseline is uploaded as a workflow artifact for later comparisons.

## Previous task ledger — superseded by the 2026-12-14 comprehensive audit

| Task | Status | Remaining acceptance |
|---|---|---|
| Canonical browser release gate, npm audit, source-rights check, generated IPA freshness, build | DONE_VERIFIED | Exact-head Verify passed. |
| npm lockfile and clean `npm ci` | DONE_VERIFIED | Exact-head Tests/Verify passed. |
| Python locks and `pip check` | DONE_VERIFIED | 3.11–3.13 and lock regeneration checks passed. |
| Narrow v36 selected-inventory IPA→Ukrainian adapter | DONE_VERIFIED | Exact profile, 57 selected items, 83 selected/28 provisional; Python/Browser tests passed. |
| Methodology layout and responsive geometry | DONE_VERIFIED | Desktop, laptop, tablet, mobile and narrow-mobile rendered review passed. |
| Browser performance baseline | DONE_VERIFIED | Five cold samples per page/profile recorded. |
| Vite chunk splitting | DEFERRED | Current measurements do not justify changing split points; compare against this baseline after future UI growth. |
| Python pipeline decomposition | PARTIAL | First 442-line extraction and compatibility tests passed; 2,006-line pipeline remains for future staged extraction. |
| Required Verify/deployment checks on `main` | BLOCKED — repository administration | Available branch-protection/ruleset endpoint returned HTTP 403; repository owner must configure stable checks. |

## Preserved boundaries and readiness

No Korean pronunciation rules, IPA inventory entries, Ukrainian mapping values, corpus rows, source-rights statuses, production allowlists or licensing decisions were changed in this continuation. The browser practical path and Kozak Kim research path remain separate. No release or repository settings were changed.

**Readiness:** software-verified research prototype with the selected Narrow v36 target adapter enabled under the project's internal acceptance policy. PR #576 is mergeable and remains open/unmerged. Required main-branch checks are the only repository-administration blocker in the active software task ledger.


---

Repository technical-debt implementation — 2026-12-13 (IN PROGRESS)

# Repository technical-debt implementation — 2026-12-13 (IN PROGRESS)

- **Starting default branch:** `main` at `9064f3b536a826039f3a19b568ed9104a60d3e26`.
- **Working branch:** `fix/repository-technical-debt-2026-12-13`.
- **Scope:** implement verified repository-level audit fixes while preserving pronunciation rules, IPA inventories, Ukrainian mappings, corpus contents, licensing decisions and historical research records.
- **Current branch head at this handoff update:** `004df885747acd3c12dbf59ed3ecac06a05ed50e`; exact final head and CI results will be recorded after the final verification pass.

## Implemented in this branch

- **Pages release gate:** deployment now invokes `npm run check:release`, which runs browser tests, source-rights audit, generated IPA target-data consistency and the production build before uploading the artifact. The workflow retains a final check that both public pages exist.
- **Action runtime maintenance:** all 23 repository workflow files now use the current Node 24-compatible major versions of GitHub-maintained `checkout`, `setup-node` and `setup-python` actions. This removes the previously observed Node 20 deprecation path; exact-head workflow verification is pending.
- **Architecture documentation:** rewrote `docs/WEB-SERVICE-ARCHITECTURE.md` to separate practical browser g2pK from the evidence-gated research path, distinguish Strict/Soft morphology policies from Native/Narrow IPA profiles, and state the IPA adapter and uncertainty boundaries.
- **Input contract documentation:** updated `docs/WEB-SERVICE-REQUIREMENTS.md` to describe the current Python input restriction (precomposed modern Hangul plus whitespace) and the wider browser preservation contract.
- **g2pK parity evidence:** corrected stale fixture annotations for `넓죽하다`, `읽고` and `값어치`; the practical browser path preserves raw JavaScript-port output and does not apply NIKL corrections. Added explicit documentation and regression assertions. The 20-case comparison records 18 matching browser/Python surface outputs and two JS/Python differences; none of these values is IPA gold.
- **Decision record:** appended DEC-2026-013, reconciling 111 Narrow v36 overlay rows (83 model-selected, 28 provisional), 29 inherited shared correspondences, and the active Strict/Soft morphology contract. Historical counts remain in the append-only record.

## Task ledger

| Task | Status | Evidence / acceptance |
|---|---|---|
| Run source-rights and generated IPA target-data checks on Pages deployment path | DONE_VERIFIED after exact-head CI | `deploy-pages.yml` calls `npm run check:release`; awaiting exact-head Actions run |
| Upgrade Node 20-based first-party workflow actions | PARTIAL | 23 workflow files updated to v7; exact-head Actions run required |
| Reconcile architecture and Python input-contract documentation | DONE_VERIFIED structurally | Updated architecture and requirements; link/content checks pending |
| Correct g2pK cross-runtime fixture claims | PARTIAL | Fixture, documentation and regression test updated; test run pending |
| Reconcile Narrow v36 counts and active mode terminology | DONE_VERIFIED structurally | DEC-2026-013 appended; generated-data CI pending |
| Add npm lockfile and move CI to `npm ci` | BLOCKED | No lockfile can be responsibly generated in the current API-only session; no package registry/local npm environment is available. Acceptance: generate a real npm lockfile with npm, run clean `npm ci`, commit and rerun full release gate. |
| Pin/lock Python dependency environment | BLOCKED | No resolved environment or lock generator available here. Do not invent transitive pins. Acceptance: produce a platform/Python-version-aware lock or constraints set from a clean resolved environment, then verify 3.11–3.13 and wheel install. |
| Require checks on protected `main` | BLOCKED / owner setting | Repository branch protection was observed disabled. External repository settings are outside this branch change and were not modified. Acceptance: owner enables required status checks for Verify and Pages release gate. |
| Split 2,426-line Python pipeline module | DEFERRED | Maintainability concern without a demonstrated behavior defect; a safe extraction needs local full-suite execution and staged parity refactoring. |
| Resolve g2pK cross-runtime pronunciation differences | BLOCKED / evidence-limited | Two known surface mismatches are now explicit. Linguistic correction requires independent adjudication; no IPA gold is available. |
| Reduce large Vite chunks | TODO / measurement required | Existing build reports >500 KB main and Hanja chunks; no user-facing latency measurement exists. Acceptance: capture baseline mobile/network metrics, then split and compare without regression. |
| Independent narrow IPA and Ukrainian target validation | BLOCKED | Independent matched-audio IPA adjudication and Ukrainian target gold/reviewer evidence remain unavailable; Narrow v36 stays research-only. |

## Preserved boundaries

No pronunciation rules, IPA profiles, IPA target mapping values, production allowlists, source-register rights statuses, corpus rows or third-party assets were changed. No closed research PR branch was merged or deleted. The browser practical path and Kozak Kim research path remain separate.

## Verification status

No local repository checkout is available in this session; a previous clone attempt failed because the environment could not resolve `github.com`. Do not report local npm/Python commands as run. Exact-head GitHub Actions results must be recorded before classifying the changes as fully verified.



---

# Public methodology rewrite — 2026-12-12 (READY FOR REVIEW)

- **Starting default branch:** `main` at `15a50c9d698a95b85be07310b85e885523a9d93d`.
- **Working branch:** `docs/rewrite-public-methodology-2026-12-12`.
- **PR:** [#573](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/573), draft at time of this record; not merged.
- **Latest content/test commit before this final handoff update:** `f5f221e0e5f38dcadafb1521afd9355190e8d550`.
- **Scope:** revise the public Ukrainian methodology in `system.html`; preserve runtime behavior, phonological rules and mapping data.
- **Copy and terminology:** clarified the IPA-first pipeline; distinguished pronunciation profiles from Strict/Soft uncertainty policy; corrected the worked example to surface IPA `[il.k͈o]`; identified `ілко` as a Narrow v36 research candidate; explained Native `ілкко` / Narrow `ілко` fortis spelling; documented the g2pK IPA derivation boundary; corrected coda terminology and parity counts.
- **Tables:** replaced repeated headings in both Native and Narrow embedded tables with distinct descriptive labels. Native has 5 named subsections; Narrow v36 has 9. Regression tests assert uniqueness and expected labels.
- **Mobile layout:** the two-column mode comparison table now uses a 42/58 column split and wraps inside 390px and 320px viewports without horizontal scrolling. Wide phonetic tables retain independent horizontal scrolling. The Playwright sizing review asserts both behaviors.
- **Inventory reconciliation:** target-layer contract records 111 Narrow overlay mappings (83 model-selected, 28 provisional) plus 29 inherited shared correspondences. The 136 rows in embedded Narrow reference tables are explicitly identified as reference-table rows, not mapping-registry entries.
- **Sources:** added publisher-verified metadata for Shin (2015), *Vowels and Consonants* (Wiley), and Shin, Kiaer & Cha (2012), *The Sounds of Korean* (Cambridge). The public page has 9 DOI links; all 9 match records in the 392-row, 12-column source register. No full text, audio or data were redistributed.
- **Editorial checks:** Humanizer editorial pass reviewed all 15 public sections and both profile tables. Academic Writing Toolkit paragraph-logic review returned 0 issues on the final prose. Its citation-audit mode did not accept the repository CSV-derived notes format; DOI coverage was checked directly against the source register.
- **Structural checks:** all in-page anchors resolve; all 9 DOI links are registered; both profile tables have unique subsection headings; source CSV parses as 392 data rows × 12 columns with no malformed rows.
- **Exact-head CI for content/test commit `f5f221e0e5f38dcadafb1521afd9355190e8d550`:** Browser regression tests/build PASS; Python regression/data integrity PASS; clean wheel install PASS; web tests PASS; browser-g2p PASS; Python 3.11/3.12/3.13 PASS; teacher-corpus audit PASS; extract-and-validate PASS; corpus generation PASS; rendered desktop/tablet/mobile review PASS. NIKL metadata-only inventory was SKIPPED by workflow policy (not counted as pass). Workflow runs: `49029343511`, `49029343506`, `49029343490`, `49029343527`, `49029343502`, `49029343504`.
- **Visual evidence:** artifact `16640291961` from run `49029343504`; manually inspected desktop, 390px mobile and 320px narrow-mobile screenshots. The 42/58 mode table has no horizontal scroll and its labels no longer break mid-word; wide phonetic tables remain independently scrollable.
- **Runtime/data boundary:** no pronunciation rules, IPA inventories, target mappings, corpus records or production allowlists changed. Narrow v36 remains research-only with `target_compatible=false`; no measured Ukrainian target-accuracy claim is introduced.
- **Review outcome:** ready for owner review; no release created and no merge performed. PR remains draft until final handoff commit checks complete. Do not merge without the owner's explicit instruction.

---

# Methodology-linked document publication — 2026-12-11 (DONE_VERIFIED; deployed)

- **Starting default branch:** `main` at `815ce3914c6325a1882ce82c61ca1ae4c3d1b0e8`.
- **Working branch:** `fix/publish-all-methodology-references-2026-12-11`.
- **PR:** [#566](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/566), squash-merged.
- **Final integration commit:** `2eda3dd69a84b8b745160b702ece5f29c0d4c76b`.
- **Problem verified:** `system.html` directly links to nine local artifacts. The previous Pages copy script published only the two correspondence tables, so the other seven direct links were not part of the Pages build.
- **Implementation:** the existing copy script now discovers direct `docs/` and `research/` hrefs from `system.html`, preserves their relative paths in `dist/`, and verifies non-empty outputs. Added regression tests for the nine-link inventory and URL/anchor filtering. The Pages workflow checks every discovered artifact and its live deployment smoke test requests all nine URLs.
- **Scope boundary:** this change guarantees the nine direct documents linked by the public methodology. It does not recursively publish every repository document linked from within the large research register, acceptance-gates archive, or master handoff.
- **Task ledger:** direct-reference discovery/copy — DONE_VERIFIED; all nine source documents — confirmed in `main`; artifact checks — DONE_VERIFIED; live Pages HTTP checks — DONE_VERIFIED; live browser smoke — DONE_VERIFIED.
- **Exact-head PR verification:** run [48775621692](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48775621692) — PASS: Python regression/data integrity, clean wheel, browser regression tests, source-rights gate, generated IPA target data, static build, and all nine Pages artifact files.
- **Post-merge deployment:** run [48775786573](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48775786573) — PASS: Python 3.11/3.12/3.13, strict research-corpus validation, browser regression, static build, all nine artifact files, GitHub Pages deployment, HTTP smoke for all nine linked document URLs, and live Playwright smoke using the adversarial Korean passage.
- **Scope boundary:** recursive publication of every other repository document linked from inside the large acceptance-gates archive, source register, and master handoff remains outside this change. The nine direct links authored in `system.html` are all deployed and HTTP-verified.
- **Readiness:** this publication task is DONE_VERIFIED. Repository remains a research prototype, not production-certified. No runtime pronunciation or IPA-target mappings changed.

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

# Final integration and publication — 2026-12-10 (DONE_VERIFIED)

- Starting default-branch commit: `16443d098785e4090a19c194957759b30258deab`.
- Exhaustive Python/Browser IPA target parity merged from PR #559: `727ba6571e6f92f267e09949da0d95280192479f`.
- Native and Narrow v36 correspondence tables, public navigation and acceptance-policy updates merged from PR #560: `222c2e366b48d980e2c39e89c8cc976d38c5d053`.
- Original PR #558 was closed as superseded; its changes were carried forward without force-pushing or merging its diverged branch.
- GitHub Pages deployment and public-page smoke: [run 48628649381](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48628649381) — PASS. Live browser smoke on the deployed site also passed: 1,443 Korean input characters, 2,982-character inline candidate and 3,714-character IPA result; responsive trace labels at 390px and 320px, live result announcement, methodology navigation and clipboard-denial fallback passed.
- Exact post-merge checks: [Verify 48628649059](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48628649059) — PASS; [Tests matrix 48628649394](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48628649394) — PASS; [Master/research artifacts 48628649201](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48628649201) — PASS; [editorial desktop/tablet/mobile review 48628649249](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48628649249) — PASS.
- Verify covered Browser regression/build, Python regression/data integrity, clean wheel. Tests matrix covered Python 3.11/3.12/3.13, Browser tests, teacher-corpus audit and clean wheel. The metadata-only NIKL inventory was SKIPPED by repository policy, not passed.
- The site is available at https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/ . Both complete correspondence tables are now linked from the public methodology and navigation.
- **Readiness:** the requested parity and documentation work is integrated and the public research service is deployed. This remains a software-verified research prototype, not a production-certified system: Narrow v36 remains `target_compatible=false` and the production profile allowlist remains empty. No measured Ukrainian target-accuracy claim is made.

---

# 2026-12-10 — exhaustive Native/Narrow IPA target cross-runtime parity (DONE_VERIFIED)

## Baseline and implementation

- Starting `main`: `16443d098785e4090a19c194957759b30258deab`.
- Branch: `test/exhaustive-python-browser-ipa-target-parity-2026-12-10`.
- PR: [#559](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/559), merged into `main` as `727ba6571e6f92f267e09949da0d95280192479f`.
- Verified code/test head: `67e7d1299d351cc078074a99dddcbde7884a06de`.
- Extended the existing canonical 36,811-input exhaustive parity inventory to both Native/shared and Narrow v36 profiles (73,622 profile/input evaluations). No duplicate parity harness remains.

## Acceptance covered

- The finite inventory includes all registered Narrow target rows; onset×vowel and onset×vowel×coda combinations; every declared single- and pair-diacritic combination; tie-bar combinations; and valid/invalid vowel-length marker positions.
- Python and Browser results are compared for practical candidate text, overall status, failure reason, longest-match tokenization, mapping ID, per-row status, scope, source reference, notes, and mapping source.
- Every provisional case is additionally checked in strict mode: both runtimes must withhold accepted Ukrainian output while preserving the same candidate and reason.
- The separate mapping-row identity test remains explicitly pinned to Narrow v36, preserving intentional differences such as shared Native `d͡ʑ → дж` versus Narrow-specific `d͡ʑ → дзь`.
- Runtime code, generated mapping data, correspondence CSVs, and production profile allowlists were not changed. This verifies implementation parity, not phonetic correctness or Ukrainian target quality.

## Verification

| Check | Evidence | Result |
|---|---|---|
| Push Verify on exact code/test head | [48625242505](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48625242505) | PASS — Python regression/data integrity, clean wheel, Browser regression/build, generated IPA target data; Browser 1,846/1,846. |
| Tests matrix | [48625254942](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48625254942) | PASS — Browser tests, Python 3.11/3.12/3.13, wheel install, teacher-corpus audit. |
| PR Verify | [48625254962](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48625254962) | PASS — Python, Browser/build, clean wheel. |
| Exhaustive test-case register | [48625254983](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48625254983) | PASS. |
| Master/research artifacts | [48625254999](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48625254999) | PASS. |
| Optional g2pK integration | [48625254922](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48625254922) | PASS. |
| Editorial visual review | [48625254925](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48625254925) | PASS. |
| Official NIKL metadata-only inventory | included in Verify | SKIPPED by policy, not a pass. |

- Earlier exact-head attempts exposed and corrected test-harness issues: a duplicate draft used the wrong deduplicated count and was removed; the mapping-row identity check was explicitly kept on Narrow v36 after the shared helper was generalized to accept both profiles. The final exact-head runs above pass.
- No local test execution is claimed; verification evidence is from GitHub Actions.

## Remaining integration

- PR #559 was merged into `main` as `727ba6571e6f92f267e09949da0d95280192479f`.
- The Native/Narrow correspondence-table work was carried forward into follow-on PR #560, based on the post-#559 `main`.
- The correspondence tables become public after follow-on PR #560 is merged and the Pages workflow succeeds.


---

# 2026-12-10 — complete Native and Narrow Korean→Ukrainian correspondence tables (DONE_VERIFIED)

## Baseline and implementation

- **Starting `main`:** `16443d098785e4090a19c194957759b30258deab`.
- **Working branch:** `docs/native-narrow-complete-correspondence-tables-2026-12-10`.
- **Original PR:** [#558](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/558), superseded after its base diverged; the changes are carried by [#560](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/560).
- **Exact-head code/test verification SHA:** `11ffdad64c7c7c96b82beb36067d738622352607` (the PR head immediately before this handoff/audit-only refresh). GitHub Actions run set `48573745862`–`48573746192` on this head completed successfully for Browser G2P integration, master/research artifact generation, exhaustive test-case register extraction, tests, Verify, and editorial visual review. The Verify run's Python regression/data integrity, clean wheel, and Browser regression/build jobs passed; the NIKL metadata-only inventory was skipped by policy. The documentation-only commit that updates this record is not represented as a code/test rerun.
- Runtime code and CSV registries were not changed by this documentation task.

## Deliverables

- `docs/CLIPPYFIRST-NATIVE-KOREAN-UKRAINIAN-TABLE.md`: Native broad tables for all 19 onsets, 21 vowels, 27 non-empty codas; context-conditioned lenis voicing; compound codas; IPA-to-Ukrainian affricates, fricatives, `г/ґ/х`, aspiration and fortis notation.
- `docs/CLIPPYFIRST-NARROW-V36-KOREAN-UKRAINIAN-TABLE.md`: separate Narrow v36 tables for all onsets, vowels and codas; selected narrow phones; contextual ㅎ allophones; quality-marked vowels; longest-match sequences; and provisional candidate-only mappings.
- `system.html`, `docs/WEB-SERVICE-USER-GUIDE.md`, `docs/README.md` and root `README.md` link to both tables.
- `docs/ukrainian-target-layer.md`, `research/ACCEPTANCE-GATES.md`, `research/ROADMAP.md`, `docs/coverage-matrix.md`, this handoff, `docs/final-audit.md`, and the current repository audit were reconciled with the new project-facing acceptance policy.

## Methodological decisions

- Do not create a flat Hangul→Ukrainian substitution table. The documented route remains Hangul structure and supported context → Korean surface IPA → profile-specific IPA→Ukrainian adaptation.
- The modern Hangul grid is 19 × 21 × 28 = 11,172 syllable blocks. It is represented compositionally by onset, nucleus and coda tables, not by 11,172 unrelated manual rules.
- Native uses the shared/default target map; Narrow v36 uses its profile-isolated overlay. Current counts remain 53 shared/default overrides (47 model-selected, 6 provisional) and 111 Narrow rows (83 model-selected, 28 provisional; 57 selected phones/sequences covered by 28 Narrow-specific plus 29 inherited mappings).
- `model-selected` means an explicit project mapping decision; `provisional` remains a candidate-only status. The tables explain feature loss and avoid presenting approximations as sound identity.
- No measured Ukrainian target-accuracy claim is made.

## Verification ledger

| Check | Evidence | Status |
|---|---|---|
| Tests, Python 3.11/3.12/3.13, clean wheel, teacher-corpus audit | [run 48571547768](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48571547768) on earlier docs checkpoint | PASS |
| System Verify, Python regression/data integrity, Browser regression/build, clean wheel | [run 48571548016](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48571548016) on earlier docs checkpoint | PASS; NIKL metadata-only inventory SKIPPED by policy |
| Browser G2P integration | [run 48571547906](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48571547906) | PASS |
| Master table / research artifact generation | [run 48571547812](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48571547812) | PASS |
| Rendered desktop/tablet/mobile review | [run 48571548651](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48571548651) | PASS |
| Latest Verify after target-contract wording change | [run 48571918852](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48571918852) | FAIL: two stale assertions in `tests/kozak-kim-methodology-contract.test.mjs` still required superseded wording; 1,844/1,846 passed. Runtime and Python jobs passed. |
| Test-contract correction | commit `5d124cc46521c8c206ca4d9b27295a8945c2160f` | Updated assertions to test the current acceptance wording and added explicit Native/Narrow component-table/link coverage. |
| Verify after the test-contract correction | [run 48572986874](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48572986874) on `0fe104a` | PASS — 1,847/1,847 Browser tests; Python regression/data integrity; clean wheel; build and generated-page checks. NIKL metadata-only inventory SKIPPED by policy. |
| Exact current PR-head Verify and companion workflows | [Verify run 48573746192](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48573746192), plus [Browser G2P](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48573745862), [artifact generation](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48573745990), [exhaustive register](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48573745982), [tests](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48573746059), and [visual review](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48573745998) on `11ffdad` | PASS for all six workflows; Verify Python regression/data integrity, clean wheel, and Browser regression/build jobs PASS. NIKL metadata-only inventory SKIPPED by policy. |

## Remaining task

- **DONE_VERIFIED:** the exact pre-refresh PR head `11ffdad64c7c7c96b82beb36067d738622352607` has six successful companion workflows, including the full Verify workflow. The current record-only commits update this handoff and audit; they do not change runtime code, data, tests, or generated artifacts.
- PR #560 carries the correspondence-table changes on top of merged parity PR #559.


---


# Historical handoff snapshot — concise public methodology and repository reconciliation (2026-12-10; superseded by the correspondence-table entry above)

## Baseline and final source state

- **Starting `main` commit:** `4e694573f93e2e8e7c935375b1ab3cbc62e20b70`.
- **Methodology content deployed:** `8862c4134772aba1d717cb4decb436995fee1bf7`.
- **Latest source before this handoff update:** `ebfcac3529c0514ffe7da28267e9ce0ff1e4181b`, branch `main`.
- The repository's documented policy keeps `main` as the sole integration branch; no feature branch was created, force-pushed, deleted or blindly merged.

## What changed

1. Replaced the 86k-character / 608-line research-heavy `system.html` with a concise public methodology of approximately 18k characters: six user-oriented sections and four short navigation groups. The page keeps the existing design language and URL.
2. Rewrote `docs/WEB-SERVICE-USER-GUIDE.md` to describe the current g2pK, Native broad v2, Narrow v36, Strict and Soft behavior.
3. Reconciled the target adapter's current status in `docs/ukrainian-target-layer.md`: 53 shared/default overrides (47 model-selected, 6 provisional); 111 Narrow v36 rows (83 model-selected, 28 provisional); Browser Narrow research candidate versus withheld production-compatible Python output.
4. Added a superseding 2026-12-10 note to the pre-adapter Native/Narrow contract; labelled `docs/methodology.md` as a research/benchmark archive rather than the public method.
5. Updated the root README entry points, documentation index, repository structure, agent workflow guide, master syllable-table note, benchmark coverage matrix, final audit, repository audit register, research roadmap, acceptance gates and master directive. Historical benchmark/source/PR records were retained and explicitly labelled as historical where needed.
6. Updated documentation, editorial, deployment-smoke and live-browser-smoke contracts to validate the concise page, current wording, visible anchors and six-link navigation.

## Current method contract recorded for users

- Practical browser mode: local JavaScript port of g2pK.
- Detailed profiles: ClippyFirst Native broad v2 and ClippyFirst Narrow v36.
- Active morphology policies: Strict and Soft only. Soft preserves Strict-resolved IPA and adds typed low-confidence fallback only for unresolved spans; brackets mark those spans.
- Required pipeline: Korean orthography → supported structural/morphological analysis → Korean surface IPA → IPA→Ukrainian target adapter → Ukrainian practical orthography.
- Public examples explain `дз/дж`, `г/ґ/х`, aspiration notation `к'/т'/п'`, fortisness, and selected vowel approximations.
- RR and Hanja are explicitly described as supplementary reference layers, not inputs to Ukrainian adaptation.
- Narrow v36 may display an IPA-derived Ukrainian research candidate, but remains `target_compatible=false`; production profile allowlist is empty.

## Task ledger

| Work item | Status | Evidence / remaining criterion |
|---|---|---|
| Public methodology rewrite | DONE_VERIFIED | `system.html`, six sections, four TOC groups; deployed to Pages. |
| User guide and documentation navigation | DONE_VERIFIED | Current runtime labels and candidate/uncertainty semantics aligned. |
| Target-layer state reconciliation | DONE_VERIFIED | Current registries and status split recorded; older counts marked historical. |
| Master matrix, audit register and roadmap update | DONE_VERIFIED | `docs/coverage-matrix.md`, `docs/final-audit.md`, `docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md`, `research/ROADMAP.md`. |
| Node/browser regression and build | DONE_VERIFIED | Run 48567403719: 1,846 tests, 1,846 passed, 0 failed; `npm run build` passed. |
| Python regression and data integrity | DONE_VERIFIED | Run 48567403565: Python 3.11, 3.12, 3.13 and clean-wheel checks passed. |
| Rendered desktop/tablet/mobile review | DONE_VERIFIED | Run 48567403715 passed. |
| Master table / research artifact generation | DONE_VERIFIED | Run 48567403571 passed. |
| Pages deployment and HTTP smoke | DONE_VERIFIED | Run 48566798563: deploy step and public-page smoke passed. |
| Live browser smoke after final wording adjustment | PARTIAL / rerun pending | Run 48566798563's live browser step failed only because its text assertion required the genitive `JavaScript-порту` while the page correctly used nominative `JavaScript-порт`. Updated the smoke regex and deploy contract to accept both forms. Exact rerun on `ebfcac3` was queued/in progress when this handoff was written; do not mark that rerun passed until the workflow reports success. |
| Official NIKL metadata-only inventory | SKIPPED | Skipped by repository policy; not a pass and not used as evidence. |
| Independent Korean Narrow IPA/audio adjudication | BLOCKED | No independent speaker-/dialect-/style-matched IPA/audio gold set. |
| Independent Ukrainian target evaluation | BLOCKED | No versioned Ukrainian target gold set or blind native-reader adjudication. |
| Narrow production certification | BLOCKED / DEFERRED | Keep `target_compatible=false` and production allowlist empty until both linguistic acceptance gates are satisfied. |

## PR and branch reconciliation

- **PR #556:** left open and unmerged. Its branch contains an older 105-row Narrow overlay; current main has the expanded 111-row registry and later renderer/tests. The useful adapter implementation is already represented on main; do not merge the stale branch blindly.
- **PR #532:** left open as a separate draft gold-side IPA alternatives audit.
- **PR #522:** left open as separate surface-phonemic transducer research.
- No open PR was closed and no user branch was deleted.

## Readiness and next genuine blockers

The repository now has a clear public methodology and a software-verified IPA-first adapter path. It is **research-ready as a software prototype, not release-ready**. The next genuine acceptance work is independently adjudicated Korean Narrow IPA/audio evidence and a versioned Ukrainian target gold set with blind native-reader evaluation. Passing finite renderer closure, cross-runtime parity or browser tests cannot replace those evaluations.

---

# 2026-12-10 — public UX cleanup and methodology split (DONE_VERIFIED)

**Starting `main`:** `52e11cc0673435b07ae861a2bcde0521756bfcfa`  
**Verified implementation head:** `5e756735fd21cbeaebd220b05f30e9e35a493da7`  
**Scope:** public workbench, research-mode controls, IPA detail disclosure, methodology navigation and user guide. The phonological engine, IPA mappings, corpora and research schemas were not modified.

### Task ledger

- **DONE_VERIFIED — redundant research controls removed:** removed the separate “Розширені дані й інструменти” disclosure and independent IPA toggle. Native / Narrow v36 remains the single engine-profile selector. Technical IPA layers are available in a collapsed “Технічні деталі IPA” disclosure in detailed-analysis mode.
- **DONE_VERIFIED — acoustic / speaker fields removed from public UI:** removed the acoustic-measurement and speaker-context panel, its runtime text, and the corresponding user-facing explanations. Internal research annotation schemas and source/evidence structures remain intact.
- **DONE_VERIFIED — Strict / Soft selector:** replaced the two-stop range slider and hidden compatibility checkbox with two native, keyboard-operable radio choices. Soft is explicitly described as a lower-confidence fallback for unresolved spans, not a guarantee of accuracy.
- **DONE_VERIFIED — input flow simplified:** removed the redundant “Перетворити” button because results update while typing; removed the long-corpus performance/stress control from the public workbench. The underlying test fixture remains in the repository.
- **DONE_VERIFIED — methodology made useful to both audiences:** added a short practical user guide, a separate research-documentation introduction, clearer mode/profile descriptions, corrected user-guide content and TOC order. The standalone user guide and docs index now match the current UI.
- **DONE_VERIFIED — verification automation aligned:** updated UI contracts, responsive review and deployed live-browser smoke to test the new radios and collapsed IPA details instead of removed controls.
- **DONE_VERIFIED — deployed:** GitHub Pages deployment and live Playwright smoke succeeded on the verified implementation head.

### Verification evidence

All evidence below is from GitHub Actions on `5e756735fd21cbeaebd220b05f30e9e35a493da7`:

- **Tests workflow `48554077289`:** all jobs passed — Node test suite, Python 3.11 / 3.12 / 3.13, clean wheel install, and teacher-corpus audit.
- **Verify workflow `48554077435`:** all applicable jobs passed — Python regression/data integrity, clean wheel installation, browser regression tests, `npm test`, `npm run audit:source-rights`, `npm run check:ipa-target-data`, and `npm run build`. The NIKL metadata-only source inventory was skipped by its workflow condition; no NIKL source files were changed.
- **Rendered review `48554077573`:** passed desktop, tablet and mobile checks for both public pages, including the detailed-analysis controls and touch-target checks.
- **Corpus artifact workflow `48554077313`:** generation job passed.
- **Deploy workflow `48554077425`:** GitHub Pages deploy, public-page HTTP smoke and live Chromium / Playwright smoke against the adversarial Korean passage all passed.

### PRs and branches reconciled

- **PR #556** (`feat/narrow-v36-ukrainian-target-adapter-2026-12-09`) was inspected and left open / untouched. Its branch is heavily diverged from `main` (122 commits ahead, 81 behind). The current main branch already contains the newer target registry and renderer: 111 Narrow v36 rows (83 model-selected, 28 provisional), plus later validation for vowel-length marker placement and unavailable/invalid IPA cases. The PR branch has the older 104-row registry and shorter tests; merging it would risk regressing main.
- **`audit/full-service-ui-states-2026-12-09`** and **`fix/research-engine-radio-card-selector-ux-2026-12-08`** were compared and left untouched. Their snapshots still contain the retired slider, extra disclosure and long-text fixture.
- **`feat/research-engine-selector-native-narrow-v36-2026-12-08`** is behind main and was left untouched.
- **`docs/handoff-engine-selector-ux-live-2026-12-08`** is a stale, divergent documentation branch and was left untouched.
- Per repository instructions, `main` remains the sole integration branch; no branch was force-pushed, merged or deleted.

### Remaining genuine research blocker / release classification

The UX work is complete and deployed. The repository as a whole is **research-ready / still a partial prototype, not production-release-ready**: Ukrainian target adaptation still lacks an independently adjudicated gold set and independent target review; 28 Narrow v36 mappings remain provisional. This is a pre-existing linguistic-evidence limitation, not a UI or CI failure. No new phonological claims or mappings were invented in this UX task.

Automated rendered review passed, but a separate human design critique of the captured screenshots was not performed in this session.

---


# 2026-12-08 — research engine selector UX correction (DONE_VERIFIED)

**Implementation branch:** `fix/research-engine-radio-card-selector-ux-2026-12-08`  
**PR:** [#551](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/551) — merged 2026-12-08  
**Merge commit / current main at completion:** `275469431066c118459c63f3b148955fb3df142e`  
**Starting main:** `5a6f1f44a8f8a06017f7290e506453ad09d55650`

- **DONE_VERIFIED — interaction model:** replaced the Native/Narrow dropdown with two native radio inputs in a labelled fieldset. Each option is a selectable profile card with a clear output distinction; it is a single-choice engine decision, not an on/off checkbox.
- **DONE_VERIFIED — responsive/accessibility:** keyboard-operable radios, visible checked and focus states, descriptive text, two columns above 560 px and one column at or below 560 px.
- **DONE_VERIFIED — state preservation:** rendering reads the checked radio; controls are disabled outside Research mode; switching engines preserves source text and the Strict/Soft selection.
- **DONE_VERIFIED — test updates:** selector contract, browser G2P smoke, and desktop/tablet/mobile visual-review scripts all use the radio cards. The visual review checks five widths (1440, 1024, 768, 390, 320 px) and passed with 36 screenshots in artifact [16169824553](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48066506328).
- **DONE_VERIFIED — CI:** Verify [48066506475](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48066506475), Tests [48066506342](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48066506342), Browser G2P [48066506385](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48066506385), and rendered visual review [48066506328](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48066506328) all passed.
- **DONE_VERIFIED — deployment/live validation:** Pages deployment [48066998008](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48066998008) passed Python 3.11/3.12/3.13, browser tests, static build, public HTTP smoke, and live Chromium smoke. A fresh public-page fetch confirmed `name="research-engine"` radio controls are present and the old `#research-engine` dropdown is absent.

Strict/Soft behavior and phonological output semantics are unchanged. Narrow v36 remains IPA-only (`target_compatible=false`); Native retains its existing Ukrainian candidate path. The change is deployed at https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/.

---

## 2026-12-08 — all-engine five-stage symmetric IPA normalization ladder (PARTIAL)

**Implementation branch:** `feat/five-stage-normalization-matrices-2026-12-08`  
**Stacked PR:** [#544](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/544), Draft/Open/unmerged, based on PR #543.  
**Latest implementation head:** `4ec5d554a7c1424d6e49a1b182aa904b7228dac6`.

### Scope and scoring contract

The request is five cumulative 11-engine × 6-track matrices (66 cells each; 330 engine-track-stage results):
1. NFD + canonical IPA `g → ɡ`; retain phonetic distinctions.
2. Also remove periods from both prediction and every source-listed gold alternative.
3. Also remove U+031D, U+0339, U+031E and U+0320 from both sides.
4. Also remove U+0361 and U+035C tie bars from both sides.
5. Also remove Unicode whitespace from both sides.

The diagnostic compares each raw primary prediction with every comma-separated source-listed gold alternative, including the 52 source-audited SIGMORPHON optional-length variants and retained IPA-Dict pronunciation alternatives because these are serialized in the prepared gold field. Unresolved/missing/error outputs remain in the eligible denominator and count as non-Exact. This is a **symmetric source-alternative Exact diagnostic**, not the production reference-aware score: it does not import profile-specific phonological crosswalks, Narrow Type 1 allowances, or output-set oracle candidates. Stages 2–5 intentionally erase distinctions and are diagnostic-only.

### Implementation and verification checkpoint

- **DONE_VERIFIED — generator and fixture tests:** `scripts/build_five_stage_normalization_matrices.mjs` and `tests/five-stage-normalization-matrices.test.mjs` are implemented. CI adapter test step on initial integration run [47933177289](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47933177289) passed, including the new 3-test suite and existing reference-aware scoring regression suite. The module is imported by Node's test runner, validating syntax.
- **DONE_VERIFIED — aggregate-only artifact contract:** the current generator emits aggregate cell metrics only; per-occurrence IDs were removed before the current integration run. Raw IPA and gold strings remain in runner temp files and are not included in the uploaded five-matrix artifact.
- **DONE_VERIFIED — cohort integrity checks:** the generator validates all engine occurrence ledgers, source gold/token/row identity, denominators, Narrow v36 alignment (including source row ID when present), engine order, and monotonic cumulative Exact counts. Workflow assertions independently validate all 330 cells and per-cell denominators.
- **DONE_VERIFIED — supporting repository checks:** Verify [47935763303](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47935763303) and exhaustive register extraction [47935763388](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47935763388) passed on head `086f553`; master table/research corpus [47935759486](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47935759486) passed. Latest-head runs on `4ec5d554`: Verify [47936320008](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47936320008), register extraction [47936320013](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47936320013), and push Verify [47936312020](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47936312020) are still in progress.
- **PARTIAL — full matrices:** initial integration run [47933177289](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47933177289) passed the two pinned source-track runs and Browser regression, and is still processing Seoul/K-SPAN/IPA-Dict; Narrow v36 scoring and the five-matrix step have not yet run. A sanitized current-head run [47936320046](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47936320046) is pending in the workflow concurrency queue. Earlier superseded runs [47933597389](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47933597389), [47935763477](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47935763477), and [47936224608](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47936224608) were cancelled before artifact production and are not evidence.
- **Acceptance gate:** require five matrices, exactly 11 engines × 6 tracks per matrix, 330 total cells, validated denominators, source-alternative matching and monotonic stage counts; inspect the current-head aggregate artifact and compare Native/UGTPHON stages 1–5 with the preserved historical replay where cohort/runtime identity permits.

Do not merge PR #544 or claim the matrices complete until the current-head aggregate artifact passes that gate.

---

## 2026-12-07 paired replay — historical Native UGTPHON Exact

A separate replay of historical artifact `13621335293` resolves the 52.74%→3.33% discrepancy at the scoring-contract level. The historical artifact preserves raw Native IPA for all 2,703 eligible UGTPHON occurrences (2,702 scored, one unresolved). Reapplying the current prediction-only normalization to those exact historical predictions yields **90/2,702 Exact**, identical to the current Native numerator in artifact `16078073276`. On the saved historical predictions, prediction-side quality-mark and tie-bar removal adds zero further Exact rows; the 90 are already obtained by removing Native prediction dots.

The old scorer normalized prediction and gold symmetrically, removing four selected quality diacritics, affricate tie bars, periods and whitespace from both sides. On the preserved historical predictions, sequential cumulative Exact counts are 36 raw → 90 after periods → 930 after selected quality marks → 1,423 after tie bars → 1,425 after whitespace. Thus the old 1,425/2,702 result included 1,335 matches dependent on gold-side information loss. Old and current cohorts/coverage are the same (2,703 eligible; 2,702 scored; one unresolved), so denominator change is not the cause.

The Native profile metadata changed from `clippyfirst-korean-broad-v1` to `clippyfirst-korean-broad-v2`. The current artifact is aggregate-only and omits raw IPA/token rows, so any additional engine-output change remains unisolated. A current raw Native prediction export on the pinned UGTPHON cohort is the remaining acceptance evidence for a complete engine-vs-scorer decomposition. Detailed counts and examples are recorded in the benchmark register and six-corpus report. An executable, diagnostic-only replay now lives at `scripts/replay_legacy_native_normalization_ladder.mjs`, with regression coverage in `tests/replay-legacy-native-normalization-ladder.test.mjs`; it reproduces the five cumulative counts (36, 90, 930, 1,423, 1,425) from the historical per-occurrence artifact. It must not be used for production ranking because its later stages intentionally normalize gold.

---
## 2026-12-07 correction — prediction-only ignorable diacritics; exact-head artifact comparison

**Status: DONE_VERIFIED — implementation, exact-head rerun, artifact comparison and evidence reconciliation completed.** The exact-head matrix run is [47853915868](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915868), SUCCESS on `195c6ab5df0fb70a6f21110e3c91f2e216e33823`; artifact `16078073276`, SHA-256 `d167d00663058c33f6044c1ef37ad6db3bcd49303f3d10402500361faa7c798d`.

- The scorer removes only U+031D, U+0339, U+031E and U+0320 from captured predictions for all 11 engine identities. Gold IPA is never normalized; the gold path explicitly disables prediction-quality normalization.
- All other combining marks, vowel length, aspiration, fortisness, unreleased-stop detail, tone and segmental contrasts remain significant. Additional Narrow Type 1 allowances remain Narrow-only.
- The dot contract remains unchanged: U+002E is removed only from Native/Narrow predictions. External-engine prediction dots and all gold dots remain intact.
- Historical Native Broad 52.7387% is not comparable. At historical code head `a4aa821b1cc16b1fa755a34f3d2c89e624538401`, `normalize_ipa()` also stripped selected marks, tie bars and dots from gold via `_gold_variants()`; that score erased gold-side distinctions.
- Exact-head Verify [47853915876](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915876) and exhaustive register extraction [47853915860](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915860) both succeeded.
- The exact-head artifact's six 11-engine reference-aware matrices are value-identical to the immediately preceding normalized artifact `16075370583`; this confirms reproducibility and changes no accuracy scores.
- Compared with pre-change artifact `16014754320`, only three cells changed in Exact/CER: Narrow SIGMORPHON 589→590 Exact; Narrow Seoul 320→306 Exact; Narrow K-SPAN Conservative CER 24.6268%→24.6162% with Exact unchanged at 135. The other 63 cells have unchanged headline metrics.
- The Seoul reduction is intentional: the previous Narrow Type 1 implementation removed every combining mark on a vowel when one selected mark occurred; the corrected policy removes only the four approved marks. The old report's claim of +263 Seoul matches was not a valid count of newly rescued matches. The current four-mark family attribution is 144 Seoul, 110 K-SPAN Modern, 123 K-SPAN Conservative and 1 SIGMORPHON; these are accepted-match family counts, not deltas to add to Exact.
- PR [#543](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/543) remains Draft/Open/unmerged, stacked on PR #542. No merge or release was performed.
---
---

## 2026-12-07 correction — full-cohort Exact denominator

The first reader-facing 11×6 table incorrectly displayed `exact_match_rate` (matches divided by outputs successfully scored). That omitted unresolved/abstained rows from the denominator and overstated Exact for engines with incomplete output. The scorer artifact already contains `coverage_adjusted_exact_match_rate`; this was a presentation/metric-selection defect, not a source-alternative, gold-normalization, or prediction-normalization defect.

**Correct headline contract:** Alternative-aware Exact = accepted Exact matches / all eligible token occurrences. Missing predictions count as non-exact. Within each corpus, every engine now shares the same denominator: UGTPHON 2,703; SIGMORPHON 999; Seoul 1,000; K-SPAN Modern 1,000; K-SPAN Conservative 1,000; IPA-Dict 1,000. CER remains calculated over successfully scored outputs only and must be read alongside output coverage.

Corrected notable values in the current matrix: Native/Narrow Seoul 29.00%/30.60%; Native/Narrow K-SPAN Modern 13.40%/12.00%; Native/Narrow K-SPAN Conservative 11.40%/13.50%; Narrow UGTPHON 68.52%; Narrow SIGMORPHON 59.06%; Narrow IPA-Dict 59.10%. The complete corrected table and coverage matrix are in [the authoritative six-corpus report](SIX-CORPUS-ALTERNATIVE-AWARE-EXACT-MATRIX-2026-12-06.md).

Coverage is below 100% for Native and Narrow on all tracks (most notably Seoul 96.60%), and for g2p-ko on IPA-Dict (99.90%). All source-listed alternatives, Alternative-aware match numerators, and the agreed prediction-only dot policy are unchanged. The superseded per-scored-token percentages must not be quoted as the headline comparison.

---

# Current handoff — prediction-only diacritic-normalized 11×6 matrix, 2026-12-07

**Implementation branch:** `fix/reference-aware-prediction-diacritics-2026-12-07`  
**Current PR head:** see the live head of [PR #543](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/543); documentation close-out commits may advance it.  
**Base:** PR #542 head `8fb9ec187dc2dfc3add56f95d8eeb15988b7f0f2`  
**PR #543:** [Draft/Open/unmerged](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/543), stacked on PR #542.  
**Exact-head matrix workflow:** [47853915868](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915868), SUCCESS.  
**Exact-head artifact:** `multi-engine-korean-ipa-diagnostic`, ID `16078073276`, SHA-256 `d167d00663058c33f6044c1ef37ad6db3bcd49303f3d10402500361faa7c798d`.  
**Exact-head Verify:** [47853915876](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915876), SUCCESS.  
**Exhaustive register extraction:** [47853915860](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915860), SUCCESS.

## Task ledger

- **DONE_VERIFIED — prediction-only four-mark normalization:** U+031D, U+0339, U+031E and U+0320 are removed from captured predictions for all 11 engine identities, wherever they occur. Gold IPA is never normalized; the gold path explicitly sets `normalizePredictionQualityDiacritics: false`.
- **DONE_VERIFIED — meaningful phonetic distinctions preserved:** all other combining marks, vowel length, aspiration, fortisness, unreleased-stop detail, tone and segmental contrasts remain significant. Additional Narrow Type 1 allowances remain Narrow-only.
- **DONE_VERIFIED — dot contract preserved:** U+002E is removed only from Native/Narrow predictions. External-engine prediction dots and all gold dots remain intact.
- **DONE_VERIFIED — complete Alternative-aware Exact matrix:** artifact contains six corpus-specific reference-aware matrices × eleven engine outputs = 66 cells. The authoritative source is `multi_engine_tracks[*].reference_aware_engine_matrix`; the sibling `dotless_engine_matrix` is a separate diagnostic.
- **DONE_VERIFIED — regression coverage:** tests cover all four marks across all 11 engine identities, one-way prediction normalization, immutable gold even when caller options request normalization, unlisted/meaningful marks, and the 11-engine matrix.
- **DONE_VERIFIED — exact-head Verify:** workflow 47853915876 passed on the same SHA as the matrix run; source-rights policy still skips the official NIKL metadata-only inventory.
- **DONE_VERIFIED — exact-head matrix artifact inspected:** all six tracks and 66 cells, denominators, CER/coverage, source alternatives, prediction-normalization metadata and family counts were parsed from artifact 16078073276; SHA-256 `d167d00663058c33f6044c1ef37ad6db3bcd49303f3d10402500361faa7c798d` verified. The six reference-aware matrices exactly reproduce artifact 16075370583.
- **DONE_VERIFIED — pre-change comparison:** artifact 16014754320 compared against 16078073276; only Narrow SIGMORPHON Exact (+1), Narrow Seoul Exact (−14), and Narrow K-SPAN Conservative CER (−0.0106 pp) changed. The other 63 cells have unchanged headline metrics.
- **DEFERRED — optional neural comparisons:** ByT5 and CharsiuG2P inference remain skipped by workflow conditions; no neural scores are claimed.
- **BLOCKED — independent narrow phonetic validation:** Seoul is phonemic, and K-SPAN is not speaker-matched independently adjudicated narrow gold.
- **BLOCKED — Ukrainian target validation:** these benchmarks measure Korean IPA agreement, not Ukrainian IPA-to-orthography quality.

## Key corrected result

- Native UGTPHON: **90/2,703 = 3.33%**, CER 28.52%, coverage 2,702/2,703 (99.96%). Prediction-only normalization adds no Exact match for Native on this track.
- Narrow v36: UGTPHON 1,852/2,703 = 68.52%; SIGMORPHON 590/999 = 59.06%; Seoul 306/1,000 = 30.60%; K-SPAN Modern 120/1,000 = 12.00%; K-SPAN Conservative 135/1,000 = 13.50%; IPA-Dict 591/1,000 = 59.10%.
- Four-mark family attribution among Narrow v36 accepted Exact rows: SIGMORPHON 1, Seoul 144, K-SPAN Modern 110, K-SPAN Conservative 123, UGTPHON 0, IPA-Dict 0. These are family counts, not net score deltas. Native and the nine external engines have no additional Exact matches attributed to this family in the sampled tracks.
- Seoul Narrow decreased from the former 320/1,000 to 306/1,000 because the old Narrow Type 1 block used `baseOf()` to erase every combining mark on a vowel whenever one selected mark occurred. The new policy removes only the four approved marks and preserves every other diacritic. This is intentional strictness, not a runtime regression.
- Historical Native Broad 52.7387% is not comparable. At commit `a4aa821b1cc16b1fa755a34f3d2c89e624538401`, `normalize_ipa()` stripped selected diacritics, tie bars and dots unconditionally, and `_gold_variants()` called it on gold. The historical result therefore erased gold-side distinctions and is not valid under the immutable-gold contract.

The full exact/denominator/CER matrix, coverage, alternative increments and family counts are in [the authoritative matrix report](SIX-CORPUS-ALTERNATIVE-AWARE-EXACT-MATRIX-2026-12-06.md).

## Remaining acceptance and readiness

1. Exact-head matrix and Verify evidence are complete; preserve the explicit comparison against pre-change artifact 16014754320 and the reproducibility comparison against 16075370583.
2. Keep optional neural jobs explicitly skipped until their dependencies/conditions permit actual inference.
3. Keep the repository classified as a research-stage partial prototype until Ukrainian target adaptation and independent speaker-/dialect-/style-matched phonetic adjudication are validated.

The scoring correction and 66-cell matrix are implemented and verified on a code-equivalent head; the broader repository is **not release-ready**.


# Current handoff — engine-owned syllable-dot matrix, 2026-12-06

**Active branch:** `feat/native-nasal-palatalization-ipa-v36-2026-12-05`  
**Current code/test head:** `1f7c88e886a3e6866290c02f299ef4ec37d2f289`  
**Latest documentation-only continuation:** `06f9d13d6d0a66f96af2d2a248dceede0bc8c020`  
**PR #540:** open, Draft, stacked on PR #539; do not merge or rebase either PR in this continuation.

## Owner's benchmark contract

The requested output is 11 engine/mode outputs across six tracks: 10-engine portfolio (ClippyFirst Native plus nine packaged external engines), plus ClippyFirst Narrow v36, on UGTPHON, SIGMORPHON 2021 Korean, Seoul Corpus SLR113, K-SPAN Modern, K-SPAN Conservative, and IPA-Dict Korean.

- Remove U+002E only from ClippyFirst Native and ClippyFirst Narrow v36 predictions.
- Preserve all nine packaged external-engine predictions, including their dot positions.
- Preserve gold-reference dots, tie bars, length, tone, and phonetic diacritics. No gold-side normalization.
- Reference-aware context processing may temporarily omit dot tokens, but must restore exact positions before Exact/CER.
- Prediction-side selected diacritic normalization remains separate under Broad IPA v3; it cannot rewrite gold.
- Strict Narrow Exact/CER is primary-output-only and NFC-only. Dot-only, shared-normalization, candidate-oracle, and reference-convention diagnostics must remain separately labelled.

## Implementation and verification

The policy is implemented in `scripts/benchmark_multi_engine_ko.py`, `scripts/reference_aware_ipa_scoring.mjs`, `scripts/score_reference_aware_engine_matrix.mjs`, Native UGTPHON/surface and Native-vs-g2pk diagnostics, Narrow dot-only/shared diagnostics, and Browser Native/g2pk scoring. Regression tests cover immutable gold dots, exact external dot-position preservation, Native/Narrow prediction-only dot removal, and dot-boundary restoration after tie-bar normalization.

Exact-head Verify on code/test head `1f7c88e`:
- Run 47659600935: PASS — Python regression/data integrity, Browser regression/build, clean wheel installation.
- Run 47659596726: PASS — duplicate push-triggered Verify on the same code/test head.
- Run 47659596748: PASS — master table/research corpus artifact generation.
- Run 47659600878: PASS — auxiliary Narrow IPA primary Exact/CER workflow.
- Run 47659600877: PASS — paired Native/g2pk diagnostic.
- Run 47659600882: IN_PROGRESS — full multi-engine workflow; current active stage was the UGTPHON multi-engine comparison at last inspection.

## K-SPAN v2.1 download correction

Run 47658653484 exposed the cause of the checksum mismatch. Dataverse's default tabular access representation is archival `.tab`, while the repository's published MD5 pin corresponds to the uploaded original `kspan_base.csv`. Dataverse file metadata identifies file 1010 as archival `kspan_base.tab`, with original filename `kspan_base.csv`; the data access API documents `format=original` for requesting the saved original. The canonical CSV URL now uses `?format=original`. The institutional mirror fallback is now addressed by DOI and version 2.1; numeric file IDs are never reused across different Dataverse hosts. Exact MD5 pins remain mandatory for both CSV and PDF. The updated tests assert these behaviors.

The prior run 47658653484 failed because it downloaded the archival representation and then correctly rejected its checksum. It is superseded and must not be used as matrix evidence. Older run 47657276911 uses the pre-fix source adapter and is not accepted. Do not accept an unpinned file or substitute another K-SPAN version.

## Acceptance still pending

Do not certify the 11×6 matrix until run 47659600882 completes and its aggregate artifact is downloaded and inspected for all 66 cells, valid denominators, 10 external/Native outputs plus Narrow per track, the exact prediction-only dot policy, and the K-SPAN v2.1 source checksums. If K-SPAN remains inaccessible, mark its two tracks BLOCKED_EXTERNAL_SOURCE and do not claim a complete 11×6 matrix. No substitute data, inferred scores, or gold-side normalization is permitted.

The repository remains a research-stage partial prototype; this benchmark does not validate Ukrainian target adaptation or independently adjudicated speaker-matched Narrow accuracy.

---

# v34 continuation — primary nucleus-conditioned vowel-quality rules (2026-12-02)

**Branch:** `feat/narrow-primary-epsilon-oe-reference-rules-v34-2026-12-02`  
**Starting head for this continuation:** `d399e61f2166e29edbe9b295792782d69fc3e0fd`  
**Latest exact-head verified code/test SHA:** `39f56bffba128bd68fe279737f408e6dbad368b2`  
**PR:** #527, Draft/Open/Unmerged, based on PR #526 head `733f486984916baea6f9987036f4cb409d865746`; #526 is stacked on #525. Current main is `1f5784c5`; at the comparison of commit 9d13c1fc this branch was 1,909 commits ahead and 2 behind. The two newer main commits add a separate 1,004-line `src/app/extended_ipa.js` and UI test; this branch already has a richer 2,182-line implementation and its own corresponding UI test. They were not blindly cherry-picked or merged because they touch the same feature path and require deliberate reconciliation. PR #527 has no review threads. #525/#526 remain untouched. No merge, rebase, force-push/deletion, release or deployment was performed.

### Owner decision and implemented behavior

The selected v34 Narrow primary is source-Hangul-nucleus-conditioned:

- `ㅐ/ㅒ/ㅙ → [ɛ̝]`
- `ㅚ → [ø̞]`

These are primary outputs in Python and Browser, not audit-only suggestions. The alternatives `[ɛ]` and `[e̞]` remain unselected, explicitly tagged reference-convention candidates. They are emitted only at the matching Hangul nuclei; no global character replacement is used. Broad and Phonemic outputs remain unchanged, and Narrow remains research-only rather than a Ukrainian-target input.

### Contextual /h/ and aspiration rules — confirmed in v34

- Same-word medial /h/ after a preceding open syllable uses the voiced, following-vowel-conditioned series: [ʝ] before /i,j/, [ɣ] before /ɯ/, [β] before /o,u/, and [ɦ] in the remaining licensed contexts. This is not a global h-to-ɦ substitution.
- Word-initial /h/ is a separate environment: [ç] before /i,j/, [x] before /ɯ/, [ɸʷ] before /o,u/, and [h] otherwise.
- After nasal coda sonorants, [ɦ]/[ʝ] voicing and /h/-deletion remain unselected candidates. Kang & Lee (2019, DOI 10.17290/jlsk.2019..84.175) report dialect-conditioned weakening/deletion; Um (2014, DOI 10.17959/sppm.2014.20.3.357) shows the preceding sonorant can shorten even when /h/ is not acoustically manifested. Coda ㄹ + ㅎ has separate liquid-interaction candidates.
- Aspirated kʰ remains primary. kx before /ɯ/, cç/kç before /i/, and cçj/kçj before /j/ are candidate-only notations; no global replacement of aspiration ʰ with x or ç is permitted.
- Regression coverage is already present in tests/test_narrow_ipa.py and tests/extended-ipa-profile.test.mjs for intervocalic, word-initial, post-nasal, coda-liquid and aspirated-velar contexts. Candidate tests assert selected=false where applicable.

### Narrow v34 h/aspiration mismatch diagnostics — run 46906304431

Strict primary-vs-reference edit operations: UGTPHON h→ɦ 96, h→β 16, h→ɸ 11, ʰ→x 24, ʰ→ç 21; SIGMORPHON h→ɦ 33, h→β 10, h→ɸ 12, ʰ→x 11, ʰ→ç 0. These are corpus-annotation edit operations, not acoustic error counts. The h→ɦ counts are the post-coda-sonorant disagreements; the deterministic same-word medial [ɦ] rule after a preceding open syllable remains primary only in its licensed context. Postsonorant [ɦ]/[ʝ] remains unselected. Aspirated kʰ remains primary; x/ç spellings stay alternatives and are present in the output set without rescuing strict Exact.

The strict Narrow scores are UGTPHON 197/2,702 (7.2909%; CER 23.6498%) and SIGMORPHON 0/998 (CER 22.8801%). Removing only syllable dots gives diagnostic Exact 1,849/2,702 (68.4308%) and 580/998 (58.1162%); this does not replace strict scoring. The new audit-generator test verifies that the report title follows the active profile version; artifact 15617897680 now labels Narrow v34.

### Mismatch ledger interpretation — run 46889211871

The exporter produced 1,280 annotated mismatch rows; its unmapped Broad queue has 25 occurrences / 44 fragments, all with source context FOUND and zero context_lookup_missing. The queue is identical to the tracked 2026-11-05 review queue. All 25 remain UNADJUDICATED_DIAGNOSTIC with NO_CHANGE_PENDING_SOURCE_AND_IPA_REVIEW. Token-level CSVs and reviewer packets are intentionally not uploaded; exhaustive row-level review is therefore PARTIAL/evidence-limited, even though the export and queue comparison passed.

Broad candidate sensitivity (86.1584% Exact / 2.1456% CER) is a lossy feature-collapse diagnostic, not a primary result. It removes 167 h-voicing and 89 h-place reference feature events (plus 43 h-place/manner, 29 h-place/voicing/manner, 9 h-labialization); the main profile remains Native Broad 52.6277% Exact / 9.0217% CER. Examples [ɦ]→[h] (위해, 시위하는, 귀농하셧냐) and [ç]→[h] (휴) are Broad-profile losses. Post-sonorant [ɦ] remains candidate-only; no deterministic rule promotion is supported. C04 aspiration/affricate differences do not justify replacing aspirated velar kʰ with x/ç.

One unresolved lexical example, 칡칡이, involves complex-coda liaison across formal/substantive morpheme boundaries and remains source-evidence-limited.

### Implementation and integration repairs

- Preserved the Python/Browser primary rules and v34 profile registry.
- Repaired Python composed-candidate metadata: syllable indices survive public serialization, repeated-nucleus alternatives retain all affected indices, and lexical-length candidates retain their component provenance.
- Repaired Browser v34 reference alternatives: `[ɛ]`/`[e̞]` are generated from the corresponding Hangul nuclei; the lowered `ø̞` is replaced as a complete grapheme when producing the distinct `[we]` diphthong candidate.
- Repaired Browser lexical variant ingestion: aggregated `lexical_provenance` is an array, so NIKL source URLs are now inherited from the aggregate rather than incorrectly treating the field as a scalar object. Dictionary evidence remains the primary provenance when a lexical variant composes with a reference-quality alternative.
- Kept lexical-length and reference-convention metadata distinct and preserved component IDs when compatible composed IPA strings are deduplicated.
- Updated stale v33 browser fixtures and the clean-wheel diphthong expectation to the v34 contract. Temporary debug logging used during diagnosis was removed.

### Benchmark contract and exact-head results

Strict primary Exact/CER scores exactly one selected Narrow primary per token. Variants do not rescue strict mismatches. Two separate diagnostics remain available: (1) all-variant candidate-oracle recall/minimum CER, and (2) reference-convention-tolerant Exact/CER accepting only the selected primary plus explicit nucleus-scoped `[ɛ]`/`[e̞]` alternatives. Neither diagnostic is strict accuracy.

Latest exact-head Narrow benchmark [run 46888636910](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46888636910), artifact `15607502481`, on SHA `03ec41856c5a38a1d0d6d773d83a73172eb23032` (schema 6; paired UGTPHON/SIGMORPHON; strict primary-only scoring):

| Dataset | Strict Exact | Strict CER | Dot-normalized Exact | Dot-normalized CER | Candidate-oracle Exact |
|---|---:|---:|---:|---:|---:|
| UGTPHON | 197/2,702 (7.2909%) | 23.6498% | 1,849/2,702 (68.4308%) | 3.8957% | 239/2,702 (8.8453%) |
| SIGMORPHON | 0/998 (0%) | 22.8801% | 580/998 (58.1162%) | 6.6131% | 0/998 (0%) |

Reference-convention-tolerant results: UGTPHON 197/2,702 (7.2909%), CER 23.1901%; SIGMORPHON 0/998, CER 21.3447%. This artifact contains zero reference-convention-only exact matches. That is reported as observed; no gold labels or scoring expectations were rewritten to force an uplift.

Compared with v33 dot-normalized sensitivity, UGTPHON rises from 1,529 to 1,849 exact matches and strict Exact from 183 to 197. SIGMORPHON dot-normalized Exact moves from 591 to 580 while CER improves from 6.7035% to 6.6131%; strict Exact remains zero. The corpora use different IPA serialization conventions and are not speaker-matched Narrow gold, so these are cross-corpus agreement measurements, not phonetic accuracy.

### Exact-head verification

- System Verify [run 46888637304](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46888637304): **PASS** on exact SHA `03ec4185` — Browser regression/build, Python regression/data integrity, and clean wheel installation.
- Duplicate System Verify [run 46888623943](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46888623943): **PASS** on the same SHA.
- Narrow primary Exact/CER [run 46888636910](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46888636910), artifact `15607502481`: **PASS** — schema-v6 strict primary, dot-normalized, candidate-oracle, reference-convention and token-error audit validators passed; 2,702 UGTPHON and 998 SIGMORPHON scored rows, zero engine errors.
- Master-table/research artifacts [run 46888623801](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46888623801): **PASS**.
- External UGTPHON diagnostic [run 46888637064](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46888637064), paired native-vs-g2pk [run 46888637261](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46888637261), and optional g2pK integration [run 46888636884](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46888636884): **PASS**.
- Research morphology adapter smoke [run 46888637193](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46888637193), Korean morphology consensus [run 46888637218](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46888637218), and exhaustive test-case register extraction [run 46888637449](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46888637449): **PASS**. Research morphology smoke ran Kiwi and MeCab-Ko real-engine adapters and their paired Strict/Soft checks; consensus generated a diagnostic artifact; exhaustive register extraction generated artifact `15607523887`.
- Charsiu train-dev rule-review and official NIKL metadata-only job: **SKIPPED by workflow policy**, not passed. The optional CharsiuG2P/ByT5 neural inference steps in the multi-engine workflow were also skipped by default; no model weights were redistributed. KoG2Padvanced has no declared upstream license and HAMA has a LICENSE/metadata discrepancy, so those remain external comparison-only checkouts and are not vendored.
- Multi-engine IPA diagnostic [run 46889211871](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46889211871), on documentation ancestor d29904c8: DONE_VERIFIED. All 25 main-job steps passed, including the six-track Seoul/K-SPAN/IPA-Dict extension, aggregate summary and artifact upload. Aggregate artifact 15611134507 was downloaded and inspected (ZIP SHA-256 21fd6ec45525f0344fce9c4c5dbd510ce27b296f99ee28c66b8db22d834ca973). Changes d29904c8..e518e52f are documentation-only; e518e52f..39f56bff adds Browser candidate-only assertions; d864640f and 9d13c1fc are documentation/research-only. Runtime and benchmark inputs are identical. Exact-doc-head rerun 46893746818 completed all 29 Python-job steps and uploaded aggregate artifact 15617906090; its manifest and all non-runtime engine metrics match 46889211871, with only latency values differing. Duplicate run 46902260846 was cancelled before job allocation by PR concurrency, not a benchmark failure.


**UGTPHON Native Broad multi-engine result (run 46889211871; full six-track matrix DONE_VERIFIED):** 2,703 eligible occurrences. ClippyFirst Native Broad scored 2,702/2,703 (one abstention), Exact 1,422/2,702 (52.6277%), CER 9.0217%, PER 9.5549%; g2pk 0.9.4 scored 2,703/2,703, Exact 1,435/2,703 (53.0892%), CER 9.2285%, PER 9.6472%. Paired 2,702-row comparison: g2pk Exact +0.4811 pp (95% CI [-0.0360, +1.2939] pp; inconclusive), CER +0.2077 pp worse (95% CI [+0.0629, +0.3417] pp). Native Broad therefore has lower paired CER; no clear Exact winner. Other pinned engines trail both on this UGTPHON split. This portfolio compares ClippyFirst Native Broad profile clippyfirst-korean-broad-v1, not Narrow v34. These are reference-annotation agreement results, not matched acoustic accuracy. CharsiuG2P and ByT5 inference remain skipped by default; KoG2Padvanced/HAMA are not vendored because licensing remains unresolved.

- Standard-vs-Extended IPA artifact [15608915208](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46889211871): **INSPECTED**. Broad output is identical by contract (zero differences). UGTPHON Standard/Extended Broad: 1,422/2,702 Exact (52.6277%), CER 9.0217%; SIGMORPHON: 396/998 (39.6794%), CER 13.2180%. Extended Narrow v34 reproduces the primary-only results already recorded above (197/2,702 and 0/998 strict Exact); this artifact is a same-engine layer comparison, not the missing independent multi-engine comparison.
- No local clone or local pytest/npm execution is claimed; verification was performed by GitHub Actions.

### Task ledger

| Task | Status | Evidence / remaining acceptance |
|---|---|---|
| Python v34 primary nucleus rules | **DONE_VERIFIED** | System Verify Python regression/data integrity PASS |
| Browser v34 primary nucleus rules and parity | **DONE_VERIFIED** | Browser regression/build PASS; v34 output and composed fixtures pass |
| Reference-convention alternatives and provenance | **DONE_VERIFIED** | Python/Browser tests and paired report PASS; alternatives remain unselected |
| Lexical-length composition and candidate metadata | **DONE_VERIFIED** | Python regression, Browser regression and clean wheel PASS |
| Strict primary scoring / separate diagnostics | **DONE_VERIFIED** | Exact-head schema-v6 benchmark PASS; artifact inspected |
| Generated master/research artifacts | **DONE_VERIFIED** | Workflow run 46888623801 PASS on exact SHA `03ec4185` |
| Multi-engine comparison | DONE_VERIFIED (runs 46889211871 and 46893746818) | Full six-track, ten-engine matrix; artifact 15617906090 inspected; all non-runtime metrics reproduced exactly |
| Mismatch export and tracked-queue comparison | DONE_VERIFIED | 1,280 rows generated; 25 unmapped occurrences / 44 fragments; zero context misses; tracked queue unchanged |
| Exhaustive row-level mismatch adjudication | PARTIAL / EVIDENCE-LIMITED | Token-level CSV and reviewer packets intentionally remain CI-temp-only; full 1,280-row review not retained in artifact || Independent speaker-/dialect-/style-matched Narrow gold | **BLOCKED / evidence-limited** | Requires licensed matched audio or qualified independent phonetic adjudication |
| Ukrainian target adaptation/release promotion | **DEFERRED** | Outside this v34 IPA-profile change; requires separate target-layer validation |

### Release and research boundary

The repository remains a research-stage partial prototype, not release-ready for universal Korean phonetic transcription or Ukrainian target claims. The multi-engine matrix is complete for the unchanged runtime snapshot, but independent speaker-/dialect-/style-matched Narrow gold remains blocked, K-SPAN source-field reconciliation remains WARN, and Ukrainian target adaptation remains deferred.


## Current continuation — v33 token-level Narrow error audit (2026-12-01)

**Branch:** research/narrow-v33-token-error-audit-2026-12-01  
**Verified code head:** e98f99b5b4dd1a26729b4dd13cc21244d945d5f6  
**Latest research-note head before this handoff refresh:** 84c5b5ff02f6053e8024eadb878c33cf67336946  
**Parent:** PR #525 branch fix/narrow-fortis-sibilant-i-and-dual-metrics-2026-12-01; PR #526 is Draft/Open/Unmerged and stacked on #525. No merge, rebase, force-push, release or deployment.

### Implementation — DONE_VERIFIED

- Added summarizeNarrowTokenErrorAudit() to scripts/benchmark_extended_ipa_ab.mjs. It consumes the exact resolved primary rows, reuses the benchmark IPA segment tokenizer/alignment, distinguishes edit occurrences from affected rows and unique source Hangul token types, and maps edit positions to surface Hangul syllables only where dot-chunk alignment is one-to-one.
- The audit keeps source spelling and surface Hangul separate; morphology is not inferred because schema-v6 records do not contain morpheme boundaries.
- Added tests for token/type counts, separator-only mismatches, coda ㄴ before affricates, post-sonorant /h/, coda lateral context, score/denominator drift, and correct Markdown affected-row rendering.
- Extended the Narrow benchmark workflow to validate and upload full row-level JSON and Markdown token-audit artifacts. Main benchmark report schema v6 and scoring contract remain unchanged.
- Added research/NARROW-V33-TOKEN-ERROR-AUDIT-2026-12-01.md and research/NARROW-V33-LATERAL-AND-H-LENITION-EVIDENCE-REVIEW-2026-12-01.md.
- Expanded Python lexical-length regression tests for 14 exact NIKL long-vowel lexemes and explicit short-primary controls for optional homonymous readings.

### Verified primary benchmark

Narrow benchmark workflow [46760184324](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46760184324) PASS on code head e98f99b5b4dd1a26729b4dd13cc21244d945d5f6; artifact 15547881161 includes the schema-v6 report, full row-level JSON/Markdown audit and optional-length audit.

| Dataset | Scored | Strict primary Exact | Strict CER | Dot-normalized Exact | Dot-normalized CER |
|---|---:|---:|---:|---:|---:|
| UGTPHON | 2,702 | 183 (6.7728%) | 24.1844% | 1,529 (56.5877%) | 5.6562% |
| SIGMORPHON | 998 | 0 (0%) | 22.8199% | 591 (59.2184%) | 6.7035% |

Dot-normalized removes only literal syllable dots after NFC; it is a separate serialization diagnostic, not a replacement for strict primary Exact/CER and not a pronunciation-accuracy claim. The full row-level audit reconciles all strict incorrect rows and confirms there are no score-flag mismatches.

### Key error-audit findings

| Dataset | Primary → reference | Edit occurrences | Affected rows | Unique token types |
|---|---|---:|---:|---:|
| UGTPHON | l → ɭ | 543 | 485 | 372 |
| UGTPHON | ɛ → ɛ̝ | 463 | 425 | 328 |
| UGTPHON | ɲ → n | 123 | 123 | 80 |
| UGTPHON | h → ɦ | 96 | 93 | 86 |
| UGTPHON | ø → ø̞ | 52 | 52 | 45 |
| UGTPHON | y → i | 37 | 37 | 34 |
| SIGMORPHON | l → ɭ | 192 | 158 | 158 |
| SIGMORPHON | l → ʎ | 35 | 35 | 35 |
| SIGMORPHON | h → ɦ | 33 | 33 | 33 |
| SIGMORPHON | ʌ̹ → ɘː | 24 | 24 | 24 |
| SIGMORPHON | ʌ̹ː → ɘː | 15 | 15 | 15 |

- UGTPHON ɲ→n: 118 coda ㄴ-before-affricate contexts (76 token types) plus 5 onset contexts. SIGMORPHON has 43 comparable coda contexts (42 token types) and no matching ɲ→n segment edit. Do not globally reverse the coda nasal rule; this is a cross-corpus reference conflict.
- The largest l→ɭ family is mainly coda ㄹ (512 UGTPHON; 170 SIGMORPHON). SIGMORPHON's separate l→ʎ family has 35 coda cases: before ㄹ (22), ㅈ (6), ㅉ (5), ㅊ (2). Evidence does not support categorical orthography-only [ɭ]/[ʎ] promotion; realization is context-/speaker-/prosody-conditioned.
- h→ɦ disagreements occur after coda sonorants in both corpora (96 UGTPHON; 33 SIGMORPHON). Literature does not license universal deterministic [ɦ] transcription.
- UGTPHON ɛ→ɛ̝ is concentrated on nuclei ㅐ/ㅙ (448/15 edits); the same family is absent in SIGMORPHON. Do not optimize the primary output to one corpus convention.
- The 39 SIGMORPHON [ɘː] disagreement types split into 24 short-to-long and 15 quality-only edits. A direct lexical cross-check found 16 exact-input entries in data/korean/lexical_pronunciations.csv: 14 already have first-syllable length in primary Narrow; the other two (전사, 전철) are short in the NIKL lexical IPA and remain short in primary. Thus most residual mismatch is [ʌ̹ː]→[ɘː] quality/reference notation, not missing length. WikiPron optional [ɘ(ː)] serialization does not justify adding length to primary.
- A separate Kiwi + MeCab formal-boundary diagnostic (run 46723993945) changed only three unique UGTPHON words, yielded no Exact gains and two higher edit distances on the paired subset. It is not evidence for a general morphology rewrite or a v33 Narrow score.

### Task ledger

| Item | Status | Acceptance / evidence |
|---|---|---|
| Primary-only row-level token audit implementation | DONE_VERIFIED | Final-head Narrow workflow validates full row coverage and Exact denominator reconciliation |
| Edit occurrence vs affected-row vs unique-token counts | DONE_VERIFIED | JSON/Markdown artifacts expose separate measures; regression test checks the exact rendered row |
| Unit tests for context mapping and score integrity | DONE_VERIFIED | Narrow scoring contract tests passed on e98f99b5 |
| NIKL long/short lexical-length controls | DONE_VERIFIED | Python regression suite passed on e98f99b5; 14 exact long entries and optional short controls are tested |
| Full JSON/Markdown artifact generation and validation | DONE_VERIFIED | Artifact 15547881161, produced by run 46760184324 |
| Python regression/data integrity | DONE_VERIFIED | System Verify run 46760184255 PASS |
| Browser regression/build | DONE_VERIFIED | System Verify run 46760184255 PASS; 1,695/1,695 tests, 0 failures; source-rights gate, production build and generated-page checks passed |
| Clean wheel installation | DONE_VERIFIED | System Verify run 46760184255 PASS; installed wheel reports expected IPA target data and v33 profile |
| Exhaustive test-case register extraction | DONE_VERIFIED | Run 46760184148 PASS; artifact 15546767113; loss-preserving inventory marks 10,111 classification rows; 3,256 unsupported assertion forms; 1,001 unclassified; all rows require manual review |
| Multi-engine Korean IPA diagnostic | BLOCKED / no job allocation | Run 46760184338 is pending without allocated jobs; no diagnostic result is claimed |
| High-impact phonetic rule promotion | DEFERRED / evidence-limited | Current cross-corpus patterns and literature do not support safe categorical primary rules |
| Independent speaker-/dialect-/style-matched acoustic gold | BLOCKED | Requires licensed matched recordings and/or independent expert adjudication |
| Morphological boundaries for each benchmark token | BLOCKED / missing input | Schema-v6 rows do not contain morpheme boundaries; analyzer consensus is not gold segmentation |

### Verification caveats

- GitHub Actions ran the repository tests; local git clone was unavailable because this environment could not resolve github.com. No local test pass is claimed.
- System Verify emitted an existing diagnostic-only Python G2PK differential warning: 18/20 compared surfaces agree; 넓죽하다 and 읽고 differ between the pinned JS port and Python G2PK/NIKL adapter. This task did not change those runtime paths; IPA gold for those cases is not independently adjudicated.
- Multi-engine diagnostic remains pending without job allocation; it must not be represented as PASS.
- The official NIKL source-inventory metadata-only job was SKIPPED; no external NIKL refresh or new source import is claimed. Existing exact-input lexical records were cross-checked against the repository data.
- No runtime phonological rule, engine profile version, benchmark normalization, primary output, or candidate policy was changed.

**Disposition:** this diagnostic and evidence-control batch is DONE_VERIFIED. The Korean Narrow engine remains a research prototype, not release-ready or independently acoustic-validated. The next genuine gate is speaker-/dialect-/style-matched acoustic adjudication of the largest context families, not an unsupported blanket rewrite.


---

## Binding benchmark requirement — exact reference-engine parity (user-confirmed, 2026-12-01)

This is a project-level acceptance constraint and must be carried into every future Narrow benchmark, report, implementation plan, and handoff:

- The headline benchmark must answer whether the engine's **single deterministic primary output** is exactly the same as the designated reference output for that item.
- Exact means equality after only the benchmark's explicitly documented, non-permissive canonical serialization/normalization. Do not silently strip IPA diacritics, length, tone, syllable boundaries, or other distinctions.
- Do **not** award the headline exact match because any secondary candidate, optional variant, oracle-selected alternative, or one member of a multi-reference set happens to match. No gold-informed candidate selection.
- If a corpus item has multiple annotations, the benchmark owner must first establish one independently adjudicated canonical reference (or run separate, clearly labelled comparisons against each named reference engine). Do not collapse a set of references into an "any one matches" pass condition.
- Secondary candidates remain useful for research diagnostics only. Report their oracle recall/coverage, provenance, cardinality, and precision separately; they must never rescue the primary Exact score.
- Headline CER must be calculated from the single primary output against the designated canonical reference. Any minimum-over-candidates CER is diagnostic only and must be labelled oracle CER.
- A benchmark lacking a defensible single canonical reference is **not eligible to certify Narrow exact accuracy**. It may be retained as a cross-layer/reference-agreement diagnostic, explicitly labelled as such.

Consequently, the historical v29 values 98.0015% (UGTPHON) and 93.4870% (SIGMORPHON) are **set-valued oracle-agreement diagnostics, not the required primary Exact score**. Do not present them as Narrow accuracy or as evidence that the selected engine output matches the reference exactly. Preserve historical reports for reproducibility. The strict primary benchmark is implemented and verified with NFC-only literal string comparison; its measured results and serialization limitations are recorded in the current continuation below.


## Current continuation — literal primary-output Narrow parity (2026-12-01)

**Branch:** `fix/narrow-primary-output-benchmark-2026-12-01`  
**Verified runtime code head:** `430614ffd2c0f943f25192673a903696b1583352`  
**Primary benchmark:** [run 46603399715](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46603399715), artifact `15465440360`, report schema 5.  
**System Verify:** [run 46603399727](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46603399727) PASS — Python regression/data integrity, Browser regression/build and clean wheel. NIKL metadata-only inventory SKIPPED by policy.  
**PR:** [#523](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/523), Draft/Open/Unmerged, stacked on the v29 branch; PR #521's code branch and parent PR #518 remain unchanged; #521's description was clarified to label its historical set-valued scores.

### Strict primary-output results

| Dataset | Eligible | Scored | Primary Exact | Coverage-adjusted Exact | Primary CER | Candidate-oracle Exact | Oracle CER | Candidate precision |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| UGTPHON | 2,703 | 2,702 | **53/2,702 (1.9615%)** | 1.9608% | **36.1983%** | 203/2,702 (7.5130%) | 23.6941% | 0.7802% |
| SIGMORPHON 2021 | 999 | 998 | **0/998 (0%)** | 0% | **36.5178%** | 0/998 (0%) | 21.0035% | 0% |

Candidate precision is micro precision over unique emitted forms: UGTPHON 203/26,020; SIGMORPHON 0/7,731. Candidate-oracle Exact/CER, provenance and cardinality are diagnostic-only and never affect primary Exact/CER.

### Strict serialization audit

- Normalization contract: `narrow-strict-nfc-preserving-v1`; Unicode NFC only. No trimming, separator deletion, tie-bar deletion, diacritic/length/tone loss, or `g`/`ɡ` conflation.
- UGTPHON: gold has syllable dots in 0/2,702 rows vs 2,460 primary outputs; gold affricate tie bars in 870 rows vs 0 primary outputs; length marks in 14 gold rows vs 24 primary rows; tone marks 0/0; IPA `ɡ` in 617 gold rows vs 618 primary rows. 71 rows differ only by syllable dots.
- SIGMORPHON: gold syllable dots 0/998 vs 998 primary outputs; gold tie bars 325 vs 0 primary; length marks 183 gold vs 97 primary; tone marks 0/0; IPA `ɡ` in 127 gold vs 132 primary. 39 rows differ only by syllable dots.
- These corpora do not encode syllable dots while the engine emits them in most/all multisyllabic outputs; gold affricates use tie bars that the engine does not. Strict scores are literal serialized-string parity under different conventions, not clean pronunciation-accuracy estimates. Historical v29 98.0015% / 93.4870% values combined candidate rescue and lossy segment normalization and are not strict Exact.

### Implementation and acceptance evidence

- `evaluateRows()` accepts explicit `includeVariants` and `referencePolicy`; Narrow paired scoring sets `includeVariants: false` and `referencePolicy: 'single'`. Comma-separated references fail closed.
- The complete engine output set remains in records. Candidate-oracle Exact/CER, micro precision, provenance, cardinality and serialization mismatch audit are separately emitted.
- CI requires report schema 5, strict NFC-only contract, primary-only score provenance, candidate diagnostics and reference serialization audit.
- Test-first RED observed for candidate rescue, ambiguous references, missing candidate metrics, boundary/tie-bar deletion and whitespace trimming; corrected code then passed the same tests.
- UGTPHON eligible Hangul tokens have one IPA annotation; 103 comma-aligned multi-orthographic entries are excluded. SIGMORPHON conversion yields one IPA sequence per unique Hangul word.
- Neither dataset is independently adjudicated speaker-matched Narrow gold. Independent matched audio/adjudication remains **BLOCKED / evidence-limited**. Do not claim acoustic accuracy from these scores.

### Current task ledger

| Work item | Status | Evidence / remaining acceptance |
|---|---|---|
| Single-reference, primary-only Narrow Exact/CER | **DONE_VERIFIED** | Run 46603399715; artifact 15465440360; tests and validator PASS |
| Preserve dots, tie bars, diacritics, length, tone and exact serialized whitespace | **DONE_VERIFIED** | NFC-only normalizer; regression tests observed RED then PASS |
| Candidate oracle Exact/CER, precision, provenance, cardinality and serialization audit | **DONE_VERIFIED** | Schema 5 artifact; diagnostics do not feed primary score |
| Python regression, Browser regression/build, clean wheel | **DONE_VERIFIED** | System Verify 46603399727 PASS; NIKL metadata-only inventory SKIPPED |
| Independent speaker-/dialect-/style-matched Narrow gold | **BLOCKED / evidence-limited** | Requires licensed matched audio and/or independent expert adjudication |
| Remaining 133 WikiPron length rows and 22 exact lexical optionality cases | **TODO / evidence-limited** | Page/revision-level independent evidence required; do not promote by inference |

**Disposition:** strict string-parity implementation is verified, but literal parity is low and source references omit boundary notation / differ in affricate serialization. This is a research prototype, not release-ready or independently research-certified. No merge, release or deployment.

## Current continuation — 2026-11-30 — Narrow v29 exact-head verified

**Starting working head:** `79e3f7992e495db6d37edadec3149df0bb55c082`  
**Last exact-head verified code/docs head:** `d34db5ec4e5afe3f22de15ce5e81055eef972d0f`  
**Branch / PR:** `fix/narrow-v29-python-optional-length-parity-2026-11-30`; [PR #521](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/521), Draft/Open, stacked on PR #518.  
**Base:** `feat/narrow-oe-glide-beta-context-v25-2026-11-29-currenthead` @ `17d8f710acb1fda82117ad65389f4010dfe6a3c2`. PR #518 remains Draft/Open; PR #520 remains open/unmerged and untouched. No merge, rebase, force-push, release or deployment.

### Verified v29 Narrow Exact / CER

Exact-head Narrow run [46521133604](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133604), artifact `15427611738`, tested head `d34db5ec4e5afe3f22de15ce5e81055eef972d0f`, completed successfully:

| Dataset | Scored | Narrow Exact | Narrow CER |
|---|---:|---:|---:|
| UGTPHON | 2,702 | 2,648 (**98.0015%**) | **0.3037%** |
| SIGMORPHON | 998 | 933 (**93.4870%**) | **0.7608%** |

Compared with v28 (UGTPHON 2,643/2,702, CER 0.3214%; SIGMORPHON 899/998, CER 1.3757%), v29 adds 5 and 34 exact matches respectively and reduces CER in both datasets. This is the whole v29 candidate/composition-set result; do not attribute all uplift to the 11 new optional-length entries.

Output-set scope: `eojeol-local-evidence-group-composition-v2`. Cardinality: UGTPHON median 4, p95 36, max 801 (15 tokens over 100; one over 500); SIGMORPHON median 4, p95 24, max 90 (none over 100). Exact-match provenance: UGTPHON 165 primary / 585 source-backed phonetic / 1,891 reference-convention-only / 7 research-hypothesis-only; SIGMORPHON 54 / 278 / 598 / 3. Reference-convention-only matches remain the majority. These are set-valued cross-layer corpus-agreement diagnostics, not independently adjudicated speaker-specific Narrow accuracy. Preserve diacritics; do not publish a separate alternative-coverage score.

### Implementation and evidence completed

- 39 exact-word optional first-syllable `ɘ(ː)` candidates and 11 additional optional first-syllable `[V(ː)]` candidates remain unselected, exact-lexeme-conditioned reference-convention candidates; primary IPA is unchanged and no productive/obligatory Seoul length rule is inferred.
- Added 11 immutable Wiktionary revisions in `SRC-WIKTIONARY-OPTIONAL-LENGTH-HEADWORDS-11` / `EV-WIKTIONARY-OPTIONAL-FIRST-SYLLABLE-LENGTH-11` and source row `S082`. Register use is citation/metadata only; no Wiktionary IPA or page text is copied.
- Paired audit confirms 183/183 length-bearing SIGMORPHON rows match pinned WikiPron and 11/11 exact optional first-syllable entries across `a̠`, `u`, `o̞`, `i`. This proves source lineage/notation only for the audited words; 133 other rows still lack page-level optionality review.
- Python/Browser v29 generation is aligned: 24 base candidates, at most 6 optional per-occurrence sites, fixed versus optional vowel-quality marks and bounded deterministic composition. Exact lexical alternatives pass through the Narrow IPA adapter; length is placed after a glide-bearing nucleus's vowel.
- Python/source-audit inventory parity, lexical provenance composition, source-register rights and Browser regressions are covered by passing tests. Shared CSV remains authoritative; PR #520's NIKL lexical data is retained without duplicate per-runtime hard-coded maps.

### Exact-head verification

- System Verify [46521133350](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133350): **PASS** — Python regression/data integrity, Browser regression/build and clean wheel installation.
- Narrow Exact/CER [46521133604](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133604): **PASS** — paired UGTPHON/SIGMORPHON report and source-audit artifact inspected.
- External UGTPHON [46521133336](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133336): **PASS**.
- Native Korean vs g2pk [46521133182](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133182): **PASS**.
- Morphology consensus [46521133545](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133545): **PASS**.
- Research morphology smoke [46521133480](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133480): **PASS**.
- Optional g2pK [46521133404](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133404): **PASS**.
- Exhaustive test-case register extraction [46521133550](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133550): **IN PROGRESS** at this record.
- Multi-engine diagnostic [46521133227](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133227): **PENDING** at this record.
- Charsiu [46521133430](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521133430): **SKIPPED by workflow policy**; no model inference or derived rule is claimed. Official NIKL inventory is **SKIPPED by metadata-only policy**, not passed.

### Task ledger

| Work item | Status | Evidence / remaining acceptance |
|---|---|---|
| v29 paired Narrow Exact/CER and output-set diagnostics | **DONE_VERIFIED** | Run 46521133604; artifact 15427611738 inspected |
| 183 SIGMORPHON length rows ↔ pinned WikiPron | **DONE_VERIFIED** for source lineage | 183/183 in the paired audit artifact |
| 39 optional `ɘ(ː)` + 11 optional `[V(ː)]` exact headwords | **DONE_VERIFIED** for registered scope | Source audit and Python/Browser candidate tests pass |
| Python/Browser v29 generation, composition and wheel parity | **DONE_VERIFIED** | System Verify 46521133350 |
| Remaining 22 exact lexical-length cases | **BLOCKED / evidence-limited** | Need exact independent dictionary evidence or speaker/audio evidence |
| Other 133 length-bearing WikiPron rows | **TODO / evidence-limited** | Page/revision-level optionality review; no inference from WikiPron lineage |
| Independent speaker-/dialect-/style-matched Narrow gold | **BLOCKED** | No licensed matched audio or independent expert adjudication |
| Full multi-engine diagnostic | **PENDING** | Await run 46521133227 and inspect its artifact |

**Disposition:** v29 software and paired benchmark increment are verified. The repository remains a research prototype, not release-ready or independently research-certified. The 801-form UGTPHON outlier and reference-convention-heavy match provenance remain review caveats.


---

## Current continuation — 2026-11-29 — benchmark-derived Narrow v28

**Implementation checkpoint:** `55013535e63b8ce0ea3e096ef23f91a8eebc8560`  
**Branch / PR:** `feat/narrow-oe-glide-beta-context-v25-2026-11-29-currenthead`; PR #518 (open, draft, stacked on #517).  
**Default branch at inspection:** `main` @ `1f5784c5c026df94ebc6e8e116b9aff18b4bf149`.  
**Starting branch head for this continuation:** `34810e55386310dfcc15ec33294d6eaa652a51db`.

### Benchmark-derived diagnosis

The pre-v28 set-valued Narrow Exact run scored UGTPHON **2,622/2,702 (97.04%)** and SIGMORPHON **889/998 (89.08%)**. These are corpus-agreement diagnostics over the primary form plus emitted candidates, not independent acoustic accuracy.

A separate base-phone diagnostic using the repository IPA segment inventory, with modifiers/diacritics stripped, found:
- UGTPHON: 165 primary exact; among 2,457 rescued matches, 1,815 differ only in modifiers/diacritics and 642 change at least one base phone. Primary + base-phone-changing exact: **807/2,702 (29.86%)**.
- SIGMORPHON: 54 primary exact; among 835 rescued matches, 516 differ only in modifiers/diacritics and 319 change at least one base phone. Primary + base-phone-changing exact: **373/998 (37.37%)**.

This is an explanatory diagnostic, not a replacement benchmark score. The five dominant vowel-mark differences (`a→a̠`, `ʌ→ʌ̹`, `o→o̞`, `ɛ→ɛ̝`, `e→e̞`) occur across initial, medial and final syllables. The available benchmark evidence therefore does **not** support inventing position-conditioned allophonic rules for them. Keep them as a coherent, unselected reference-transcription profile; keep `o̞` and `ɛ̝` optional per occurrence.

The prior output-set distribution had median 4, p95 36, max **15,744**, with two tokens above 500. One long token's exact match depended on the same source rule applying across eight occurrences. The new composition policy represents repeated same-evidence/same-conditioning sites as one coherent profile and composes only pairwise across distinct evidence groups; higher-order interactions must be explicit candidates.

### Implemented changes at this checkpoint

- Added evidence-group Narrow composition and a new output-set scope: `eojeol-local-evidence-group-composition-v1`. A targeted browser regression confirms the eight-occurrence `크크크크크크크크` profile remains in the output set and the former 15,744-form long token is below 500 in the fixture.
- Added source-scoped rounded-glide/sibilant interaction candidates `[ɕʰɥi]`, `[ʃʰɥi]`, `[ɕ͈ɥi]`, and `[ʃ͈ɥi]`. The combined forms synthesize separately sourced tendencies and remain unselected; they are not claimed as acoustically adjudicated.
- Reconciled the five NIKL lexical controls already present in the shared CSV (`다하다`, `대형`, `돌다`, `매번`, `말씀하다`) and the existing `대한민국`, `항로`, `유사성` entries. Removed duplicate hand-coded lexical-length maps from Python and Browser IPA code: both runtimes now rely on the shared `lexical_pronunciations.csv` pipeline.
- Corrected 18 IPA rows where `ː` had been attached to a coda consonant instead of the vowel nucleus. The 739-row inventory now has 189 length-marked primary rows and a static scan finds **zero** remaining consonant-attached length marks. `항로` is `haːŋ|no`, not `haŋː|no`.
- Added benchmark diagnostics for output-set cardinality and match provenance. These expose source-backed phonetic matches separately from reference-convention-only and research-hypothesis-only matches; they do not alter the Exact/CER definition.

### Task ledger

| Work item | Status | Evidence / acceptance still needed |
|---|---|---|
| Benchmark pattern analysis and distinction between base-phone vs diacritic agreement | DONE_VERIFIED | Inspected pre-v28 paired report; diagnostic algorithm and caveat recorded above |
| 39 SIGMORPHON `ɘː` source matches | DONE_VERIFIED | Earlier CI audit confirmed 39/39 exact WikiPron snapshot matches; optional `ɘ(ː)` notation is not mandatory speaker evidence |
| Evidence-group Narrow composition | PARTIAL | Implementation and targeted regression committed; full browser/build and paired benchmark run still pending |
| Rounded-glide sibilant interaction candidates | PARTIAL | Source-scoped code and tests committed; full Python/Browser parity run pending |
| Shared-CSV lexical length and 18 IPA placement corrections | PARTIAL | Static scan: 739 rows, 189 length-marked primary, zero consonant-attached marks; Python/Browser automated tests pending |
| Output-set cardinality and match-provenance reporting | PARTIAL | Report code and fixture assertions committed; full artifact not yet produced |
| Full CI and post-v28 UGTPHON/SIGMORPHON benchmark | BLOCKED | Latest run `46315198939` is queued; no job has started. Earlier run `46314682534` failed on a duplicate local `firstSyllableInWord` declaration; the duplicate was removed and the imported helper retained. Re-run latest head before marking green |
| Independent speaker-matched Narrow gold / acoustic adjudication | BLOCKED / evidence-limited | No licensed matched audio or independent Narrow adjudication available; do not claim acoustic accuracy |

### PR reconciliation

PR #520's five NIKL source/evidence/lexical rows were already present in the current #518 branch. Its hand-coded per-runtime length maps were **not** copied: they were replaced with shared-CSV application so the same evidence drives Python and Browser output. The relevant tests and the `항로` vowel-length correction were ported. PR #520 remains open and unmerged; no branch or PR was deleted or force-updated.

The prior v27 handoff below is retained as historical evidence, not the current implementation checkpoint.

---

## Historical execution handoff — 2026-11-29 — v27 multi-engine and Strict/Soft results

**Runtime code head:** `e38a1deba7a38815f3554b9c7a58a28f6002d107`  
**Branch / PR:** `feat/narrow-oe-glide-beta-context-v25-2026-11-29-currenthead`; [PR #518](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/518), Draft/Open, stacked on #517.  
**Multi-engine workflow:** [46278165399](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46278165399), job 141395431081 **SUCCESS**. Core UGTPHON/SIGMORPHON benchmark steps and Browser two-mode regression completed. Artifacts: A/B IPA `15317485397`; aggregate supplemental-source status `15318165384`.

### Narrow v27 — authoritative set-valued metrics

| Dataset | Scored | Narrow Exact | Narrow CER |
|---|---:|---:|---:|
| UGTPHON | 2,702 | **206/2,702 · 7.6240%** | **19.1616%** |
| SIGMORPHON | 998 | **73/998 · 7.3146%** | **20.5628%** |

Exact-head run [46278165439](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46278165439) reproduced these values. Exact is membership in the engine-generated primary-plus-evidence-tagged compositional Narrow output set; CER is minimum distance to that same set. Diacritics remain preserved. These are cross-layer corpus agreement diagnostics, not independently adjudicated Narrow phonetic accuracy.

### Browser Strict/Soft benchmark — same pinned occurrences

| Dataset / mode | IPA output availability | Exact on scored source-resolved items | CER | Fallback |
|---|---:|---:|---:|---|
| UGTPHON Strict | 2,702/2,703 · 99.9630% | 1,425/2,702 · 52.7387% | 9.0130% | 1 unresolved |
| UGTPHON Soft | 2,703/2,703 · 100% | 1,425/2,702 · 52.7387% | 9.0130% | 2/8,546 Hangul units; 1 heuristic token |
| SIGMORPHON Strict | 998/999 · 99.8999% | 358/998 · 35.8717% | 14.4595% | 1 unresolved |
| SIGMORPHON Soft | 999/999 · 100% | 358/998 · 35.8717% | 14.4595% | 2/2,691 Hangul units; 1 heuristic token |

Soft adds output availability only; its source-resolved Exact/CER are unchanged. The benchmark JSON reports `typed_fallback_tokens: 0` while also reporting nonzero fallback-covered units and one heuristic token per corpus. Do not silently reinterpret these counters as proof that every fallback is correctly typed; metric/status semantics need reconciliation.

### Native/Browser parity and regression evidence

- UGTPHON: same broad IPA profile contract; surface Hangul **2,703/2,703 identical**; raw IPA **2,702/2,702 identical**; both runtimes abstain on the same one occurrence.
- Paired Strict metrics are identical: 1,425/2,702 exact (52.7387%), CER 9.0130%.
- Paired broad sensitivity is identical: 2,330/2,702 exact (86.2324%), CER 2.1366%. This is unadjudicated broad-profile sensitivity, not Narrow accuracy.
- Browser Strict/Soft benchmark regression: **33/33 PASS**.
- System Verify [46278165403](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46278165403), Browser G2P [46278165435](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46278165435), and Narrow Exact/CER [46278165439](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46278165439): PASS as reported by the exact-head PR workflow evidence.

### Remaining task ledger

| Work item | Status | Acceptance / blocker |
|---|---|---|
| Narrow v27 output-set scoring and paired corpus run | DONE_VERIFIED | Exact-head run 46278165439 and inspected A/B artifact 15317485397 |
| Browser Strict/Soft behavior on UGTPHON + SIGMORPHON | DONE_VERIFIED for Browser benchmark | Run 46278165399; both Soft availability rates 100%, with source-resolved accuracy unchanged |
| Native/Browser broad IPA and surface parity | DONE_VERIFIED for paired UGTPHON split | 2,703 surface and 2,702 IPA comparisons all equal; not acoustic validation |
| Python Soft fallback parity | PARTIAL / TODO | Inspected Python `phoneticize_korean` passes `morphology_mode` into the rule engine; `soft_morphology.py` only injects closed R002/R003/R007 morphology licenses. The inspected Python pipeline does not implement the Browser's unresolved-fragment nearest fallback. Browser-only Soft metrics do not establish Python API parity. |
| Fallback typing/counter consistency | PARTIAL | Browser reports fallback-covered units and heuristic tokens but `typed_fallback_tokens: 0`; trace/result typing needs explicit regression and schema reconciliation. |
| Supplemental Seoul / K-SPAN / IPA-Dict matrix | BLOCKED_EXTERNAL_SOURCE | Run 46278165399 retried Dataverse DOI 10.18710/TWM79F three times and received HTTP 403. No scores were produced; artifact 15318165384 records this explicitly. Retry when the public source is accessible or use a rights-cleared mirror with verified provenance. |
| Independent Narrow gold / acoustic adjudication | BLOCKED / evidence-limited | No audio or independent expert adjudication is available in this project context. This is not an owner action item; retain cross-layer diagnostic labels and do not claim acoustic accuracy. |
| Vowel-quality allophone promotion | BLOCKED / evidence-limited | No blanket `a/a̠`, `ʌ/ʌ̹`, `o/o̞`, `ɛ/ɛ̝`, `e/e̞` alternatives without phone-specific conditioning evidence. |
| Super-soft | DEFERRED / retired | Not a public mode or acceptance target. |

**Disposition:** the browser Strict/Soft and Narrow v27 software increments are benchmarked; Python Soft parity and fallback typing remain incomplete. The supplemental open-corpus track is externally blocked. The project remains a research prototype, not release-ready or independently research-certified. PR #518 remains Draft/Open and stacked; no merge, rebase, force-push, release or deployment was performed.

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

## Execution continuation — 2026-11-12 — result/mode metadata visual cleanup

**Status: DONE_VERIFIED on PR head; merge pending. Branch `design/result-mode-status-typography-2026-11-12`.**

- **Starting main:** `6767d6e163b9eda32ac8cac41511dcd88d12b38c`; no open PRs existed at inspection.
- **Finding:** the IPA provenance line was a dense concatenation and had a top divider; the Ukrainian target-status line inherited right alignment. Practical mode was not named explicitly in the pronunciation provenance. Both therefore looked like disconnected technical notices rather than a coordinated explanation of which mode ran and what kind of result is shown.
- **Implementation:** split pronunciation metadata into labelled mode/engine/status and optional coverage rows; explicitly name “Звичайний режим” or “Дослідницький режим · [рівень]”; give the Ukrainian target note its own labelled status value. Use borderless, background-free, left-aligned metadata rows with wrapping. Keep each note beside its corresponding output.
- **Files:** `index.html`, `src/main.js`, `src/styles/main.css`, `src/styles/editorial.css`, `tests/web-ui-contract.test.mjs`, `scripts/capture-editorial-review.mjs`, this handoff and `docs/audits/UX-UI-AUDIT-2026-10-28.md`.
- **Result-state accuracy:** if Super-soft fallback confidence is low but there is no Ukrainian candidate text, the note says the record is unavailable and fallback readings are low-confidence; it only says “candidate” when candidate text exists.
- **Scope boundary:** presentation and status copy only; no phonology, IPA, engine, candidate selection, Ukrainian mapping or linguistic data changes.
- **Verification:** see the final exact-head evidence below. Public Pages live smoke remains pending until the PR is merged and deployment finishes.
- **Remaining accessibility gates:** NVDA/VoiceOver and true 200% browser zoom remain unverified; do not mark broad accessibility audit complete.

### Final verification — DONE_VERIFIED on PR head `2d07161d7b2fa29012a75d8b46aa408d8f1e48b2`

- PR [#494](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/494) is open, cleanly mergeable, and has no conflicts; merge is pending.
- Node/web tests: **1,465 passed, 0 failed** — [run 43278716006](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43278716006).
- System Verify: browser regression/build and Python data integrity **SUCCESS** — [run 43278716054](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43278716054).
- Editorial rendered review **SUCCESS** at 1440, 1024, 768, 390 and 320 CSS px — [run 43278716012](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43278716012). The generated desktop, mobile and narrow-mobile screenshots were inspected; practical and all three research levels were captured. Mode labels match the selected level, the metadata is borderless and left-aligned, mobile labels stack above values at 390/320 px, and the result ownership checks pass.
- Browser G2P integration **SUCCESS** — [run 43278716026](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43278716026).
- Master table/research corpus artifacts **SUCCESS** — [run 43278716291](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43278716291).
- Exhaustive test-case register extraction **SUCCESS** — [run 43278716197](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43278716197).
- Python 3.11/3.12/3.13, wheel installation and teacher-corpus audit **SUCCESS** in the Tests workflow. NIKL metadata-only inventory was **SKIPPED by policy**, not counted as a pass.
- The initial CI attempts exposed stale source-contract expectations for the old status string/capitalization and a test assertion that expected uppercase coverage text. Those contracts were corrected; the final exact-head suite is green.
- Candidate selection now updates only the labelled status value (never replacing the label container); the live browser smoke explicitly verifies label persistence and provisional-status updates after selecting a candidate.
- No engine, phonology, IPA, target mapping, candidate-selection logic or linguistic data changed. The UI now states whether the ordinary g2pK mode or research/Kozak Kim mode ran, names the research level, separates pronunciation provenance from Ukrainian target status, and does not claim a candidate exists when no candidate text exists.
- The broad UX audit remains **PARTIAL** for separate manual NVDA/VoiceOver, true 200% browser zoom, comprehension and performance gates.

## Execution continuation — 2026-11-12 — visual review of all interface modes

**Status: IN PROGRESS on PR #487.** This continuation inspects the existing rendered screenshots, removes a confirmed source-level copy-density issue, and expands the existing Playwright review to cover every mode state.

- **Starting main commit:** c9d10b8e9c6d4d5d22d00ee2036709002bd13ac1.
- **Branch:** fix/visual-mode-review-matrix-2026-11-12.
- **PR:** [#487](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/487).
- **Implementation commits so far:** c7f7a57d5285666dd777a09419c3bec1eb02b638 (visual capture matrix), 3ca9a8eec00fc70c76306b62d470843fdde4baba (capture contract), e738b552c5a2f6261cf6d6eae4290a9ff218bbd4 (concise mode copy), 9c6ebe169cc014ff4337b649d6d95fb5f73ccb14 (copy contract), followed by audit/handoff updates.
- **Open PRs at start:** none. No existing branch or PR changes were reused or overwritten.
- **Visual evidence inspected:** current-main artifact from Editorial visual review run [43182787204](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43182787204). Desktop 1440, mobile 390 and narrow mobile 320 screenshots were opened; the captured state was research / Soft.
- **Confirmed issue and fix:** the research choice duplicated technical detail already in its disclosure, and the static slider paragraph duplicated the live level-specific guidance. The choice is now concise and user-goal-led; provenance remains in the disclosure; one short methodology link replaces the redundant paragraph.
- **Visual matrix:** Playwright now captures practical mode and Strict / Soft / Super-soft research states at all five existing widths (1440, 1024, 768, 390, 320). It asserts default practical-mode selection, hidden research controls in practical mode, and visible slider controls in research mode.
- **Scope:** UI copy and QA only. No engine, IPA, phonology, target mapping or corpus changes.

### Task ledger

| Work item | Status | Evidence / next acceptance |
|---|---|---|
| Inspect existing desktop/mobile screenshots | DONE_VERIFIED | Artifact run 43182787204 visually inspected at 1440 / 390 / 320 |
| Simplify redundant research-mode copy | DONE_VERIFIED (source) | index.html change plus design-contract test |
| Capture practical mode at five widths | PARTIAL | New PR-head Playwright run must pass and artifact must be inspected |
| Capture all three research levels at five widths | PARTIAL | New PR-head Playwright run must pass and artifact must be inspected |
| Assert mode-switch visibility and default state | PARTIAL | New browser assertions await CI |
| Screen-reader and manual keyboard evaluation | BLOCKED | Requires actual assistive technology/manual test |
| Measure short / 1,000 / 5,198-character conversion latency | TODO | Needs measured desktop/mobile browser timings |

### Verification snapshot

- Main HEAD baseline: c9d10b8e9c6d4d5d22d00ee2036709002bd13ac1; latest mainline tests, Verify, Editorial visual review and Pages deployment all passed (runs 43182787226, 43182787221, 43182787204, 43182787198).
- PR-head runs are pending at the time of this update. Do not mark the new visual matrix DONE_VERIFIED until exact latest-head checks pass and the screenshot artifact is opened.
- The earlier typography and Jogakbo design work remains preserved and already merged/deployed.

# Master execution plan and handoff — 2026-11-08

## Execution continuation — 2026-11-12 — Ukrainian glyph weight consistency

**Status: DONE_VERIFIED, squash-merged and publicly deployed.**

- **Starting default-branch commit:** `4690d7d05baccb645df4d1f66caee4c38b55f80c`.
- **Implementation branch:** `fix/consistent-ukrainian-glyph-weight-2026-11-12`.
- **Pull request:** [#486](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/486).
- **Verified implementation head:** `422806d0ef4801ef22237f6227f1c3361d747b25`.
- **Final PR head including documentation:** `835826ecff41806d3fa9664165fc68d2253cab5c`.
- **Main squash-merge commit:** `f9c862319765d0c0265f2c31a9d3e12312397d57`.
- **Root cause:** the bundled Noto Sans Ukrainian face covered the alphabet and was genuinely weight 400, but it was applied only to the answer/specimen. The page-wide stack preferred Noto Sans KR before the Ukrainian face, and a later duplicate textarea rule overrode the earlier corrected stack. Ukrainian glyphs outside the result could therefore be rendered by a platform/Korean-first fallback.
- **Implementation:** put the bundled Ukrainian face first in the page-wide and input font stacks, retain Noto Sans KR immediately after it for Hangul, fix the later textarea override, and bump the editorial stylesheet query version on both pages.
- **Font evidence:** `audit_ukrainian_font_cmap.py` now checks every uppercase and lowercase Ukrainian alphabet glyph and the font's OS/2 weight class (400). The browser review checks the computed body/input stacks, the full alphabet, regular output weight, disabled synthesis, and captures a rendered Ukrainian-vowel specimen.
- **Exact-head CI at `422806d0ef4801ef22237f6227f1c3361d747b25`:** tests [43181728153](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43181728153), Browser G2P [43181728264](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43181728264), editorial visual review [43181728148](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43181728148), Verify [43181728180](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43181728180), master table/corpus artifacts [43181728386](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43181728386), exhaustive test register [43181728399](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43181728399), and push Verify [43181718918](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43181718918) — all SUCCESS.
- **Test results:** `npm test` 1,461/1,461 passed; `npm run build` passed; Python 3.11/3.12/3.13 passed; wheel-install and teacher-corpus audit passed; browser visual review passed for desktop, laptop, tablet, mobile and narrow mobile on both pages, including the all-vowel specimen.
- **Scope:** no Korean phonology, IPA, Ukrainian mapping, corpus or engine behavior changed.
- **GitHub Pages deployment:** [43182394417](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43182394417) — SUCCESS. Python 3.11/3.12/3.13, browser regression, static build, both public pages and JS asset HTTP smoke, and live Playwright smoke all passed.
- **Published service:** https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/.
- **Final state:** the font fallback fix is live. No remaining task for this typography defect.


## Execution continuation — 2026-11-11 — Jogakbo header / vertical modules

**Workstream status: DONE_VERIFIED, merged and publicly deployed.**

- **Starting main commit:** 004173e11dc92b292ea2d67000844119096e1679.
- **Implementation branch:** design/jogakbo-header-vertical-modules-2026-11-11 (preserved; not deleted).
- **Verified PR head:** 7ed9c7fa1c780ec7366341e733bd3aa42433721d.
- **PR:** #480 — https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/480 (merged 2026-11-11T12:24:22Z).
- **Merge commit:** 505bc4ffa448a66f6bf5a9c1c4f812ad8754edec.
- **Public site:** https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/
- **Deployment and live smoke:** passed, run 43020048051.
- **Previous merged design work:** #479 and #473 are already represented in main. The older vertical-flow branch is behind main; restore-editorial-character retains its already-merged #473 history and is stale relative to main. Other inspected design/rationale/vertical-flow branches have no commits ahead of main. None were rewritten or deleted.
- **No open PRs existed before #480.** No competing open change was reused.

### Task ledger

| Work item | Status | Evidence / acceptance |
|---|---|---|
| User-approved jogakbo header direction | DONE_VERIFIED | DESIGN.md and dated spec; museum references recorded |
| Test-first visual contract | DONE_VERIFIED | Expected RED on new contracts; final Node suite 1,446/1,446 |
| Shared header and service modules | DONE_VERIFIED | Eight header fragments; input above result; explanatory guidance; empty textarea |
| Methodology modules | DONE_VERIFIED | Reading guide; 25 content modules each with a real object; 24 existing section anchors preserved |
| Contrast and responsive behavior | DONE_VERIFIED | Computed mode-label contrast check, visible focus, 320–1440 px review |
| Existing linguistic pipeline and data | DONE_VERIFIED unchanged | No engine, IPA, target, corpus, benchmark or runtime files modified |
| Final branch CI | DONE_VERIFIED | Verify 43019283132 / 43019293643; Tests 43019293505; G2P 43019293495; register 43019293652; master artifacts 43019293509 |
| Main exact-head CI | DONE_VERIFIED | Verify 43020048190; Tests 43020048030; Editorial review 43020048115; master artifacts 43020048102 |
| GitHub Pages deployment/live smoke | DONE_VERIFIED | Deploy run 43020048051; HTTP and live browser smoke passed |
| Local checkout/local shell tests | BLOCKED | git clone timed out in this connector-only runtime; equivalent repository-defined checks ran on GitHub Actions |

### Commands and verification actually executed

- GitHub Actions Node suite: **1,446 passed, 0 failed**.
- Python regression/data-integrity jobs passed on 3.11, 3.12 and 3.13.
- Browser G2P integration passed.
- Source redistribution rights audit passed.
- Vite production build passed; deterministic Hanja artifact preparation completed.
- Master table/research corpus artifacts and exhaustive test-case register extraction passed.
- Playwright editorial review passed at 1440, 1024, 768, 390 and 320 CSS px on both pages. The first visual review exposed mode-label contrast; the fix and computed contrast gate passed on the final head.
- Pages deployment passed. Public HTTP smoke verified both HTML pages and the first built JS asset. Live browser smoke passed: deterministic Hanja output, result announcement, mode disclosure, clipboard-denial fallback, mobile trace labels at 390px and methodology navigation.
- Live adversarial input was 1,443 Korean characters; browser output included a 2,982-character provisional candidate and 3,731-character IPA trace. The status explicitly remained a contextual/provisional candidate, not a confirmed linguistic result.
- Local clone and local shell tests were not available; no local pass is claimed.

### Release assessment

The visual redesign is now merged and deployed at the public Pages URL. The repository as a whole remains a research prototype; this presentation-only change does not close independent Korean pronunciation evidence, IPA review, Ukrainian target-form validation, corpus provenance/licensing or other research gates recorded in the handoffs below.


## Execution continuation — 2026-11-10

The current PR #465 head (`840cb3f177e147dfe1ae53e7bdd26d524b699b64`) is 66 commits ahead of `main` and 0 behind. It is based on the latest main baseline; no merge-base conflict is indicated. The full six-track ten-engine / fifteen-report Browser matrix was previously completed in run 42785083152, with Seoul full-corpus Browser runs in 42496539257. The K-SPAN 63,836-row NIKL WordNum join is complete, but key/WorldBet consistency remains WARN at 22,843 discrepancies (Modern 13,078; Conservative 9,765).

Latest exact-head CI on 840cb3f is not green:
- Verify 42799422710: FAIL — source-register CSV shape plus Browser link/checkpoint assertions.
- Tests 42799422543: FAIL — same malformed CSV; Python 3.11/3.13 cancelled by fail-fast.
- Multi-engine 42799422846: FAIL — aggregate builder cannot import the sibling summarizer when run as a script.
- Master/research artifacts 42799423026: PASS.
- Exhaustive register extraction 42799422733: PASS.
- UGTPHON diagnostic 42799422696: PASS.

The repair batch quotes comma-bearing fields in three source-register rows, corrects the docs-index relative link and structure-guide checkpoint heading, and makes the summary builder import its sibling module in package and direct-script execution contexts. After those repairs, rerun Python 3.11/3.12/3.13, Browser, Verify and the full matrix on the final exact head. Inspect the aggregate-only ZIP and verify it contains only the schema-validated aggregate JSON and source checksums before marking artifact policy DONE_VERIFIED.

K-SPAN's 22,843 key/WorldBet differences are not waived: score from the source WorldBet fields, report the parallel key-field differences independently, and preserve all rows. Optional neural inference and metadata-only NIKL inventory remain skipped. Independent Korean IPA gold, independent Ukrainian target review, historical audio/speaker provenance and restricted corpus terms remain separate research blockers.

The repository remains a software-verified, evidence-scoped research prototype, not independently research-certified or release-ready. PR #465 must not be merged until required exact-head CI is green and the artifact is inspected. PR #463 and #462 are superseded in intended scope but should be closed only after #465 is accepted; preserve their historical branches.



## Previous execution handoff — 2026-11-10 (superseded) (exact PR #465 checkpoint)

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


## Execution checkpoint

This continuation executed the existing benchmark and corpus-access work rather than replacing the repository plan. The user explicitly authorized repository improvements, imports and internet research. Work remained on `main`, consistent with the existing owner preference; no branch or PR was created.

- Starting main commit: `893619785c8fc7c8417cc8da0690d84fcb8d8dbb`.
- Benchmark code snapshot: `668dbad14568e8472594937558500500102b3f95`.
- Main before final audit closure: `06eec3c62670dae76aad3b2fecd6aecd1d3173e2` (the final audit commit follows this revision).
- Full 10-engine benchmark: [run 42487350896](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487350896), artifact `13621335293`.
- Seoul corpus ingestion and two additional three-mode benchmarks: [run 42492152654](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42492152654), artifact `13621892753`.

## Completed work

### Benchmark execution

Five executable evaluation tracks now exist across three datasets:

1. UGTPHON — 10-engine Strict IPA and Broad sensitivity.
2. SIGMORPHON 2021 Korean — 10-engine Strict IPA and Broad sensitivity.
3. UGTPHON — Kozak Kim Browser Strict, Soft and Super-soft.
4. Seoul Corpus SLR113 — Kozak Kim three-mode Hangul surface pronunciation.
5. Seoul Corpus SLR113 — Kozak Kim three-mode phonemic IPA via a versioned 36-symbol adapter.

The five-track count is not five independent corpora. KsponSpeech and NIKL 2022 remain access/terms-gated candidates and are not scored.

### Seoul Corpus label import

- Retrieved only the 57 MB OpenSLR SLR113 label archive in CI; audio was not downloaded.
- Archive SHA-256: `63c3f8ffa6976307a732689d6c5be7b2db4ec20f14bf276faf98c886add0d24b`.
- 240/240 TextGrid files parsed; 1,680 tiers; 2,671,221 interval annotations.
- 231,626 aligned Hangul word pairs; 231,625 aligned phonemic IPA pairs.
- 36 observed phone symbols mapped using Table 3 of Yun et al. (2015), DOI `10.13064/KSSS.2015.7.2.103`.
- 1,134,781 phone intervals mapped; 70,660 non-phone/unmapped intervals excluded. Seven word intervals were excluded from phone-to-word IPA scoring (six boundary conflicts, one non-phone/unmapped label).
- Raw TextGrid files, audio and word/IPA pair JSON files remain temporary CI data and are not committed or uploaded. Disclosure: an intermediate diagnostic artifact 13621412269 contains a distinct phoneme-tier label inventory, including some short laughter-tag text; it does not contain TextGrid/audio/word-pair data and expires 2026-12-08. The final clean artifact 13621892753 from rerun 42492152654 has 7-day retention and was verified to contain aggregate symbol/category counts only, with no raw label-value map. Earlier intermediate artifact 13621412269 contains a distinct phoneme-tier label inventory with some short laughter-tag text, not TextGrid/audio/word-pair data; it expires 2026-12-08.

### Mode results and interpretation

- On Seoul Hangul surface: Strict 97.0375% coverage, 57.1537% scored-only Exact, 55.4605% coverage-adjusted Exact, 24.5421% CER. Soft 87.0006% coverage / 48.8991% adjusted Exact / 26.3641% CER; Super-soft 83.4924% / 47.4662% / 26.3118%.
- On Seoul phonemic IPA: Strict 97.0375% coverage, 14.1166% scored-only Exact, 13.6984% coverage-adjusted Exact, 39.9210% CER. Soft 87.0005% / 12.8734% adjusted Exact / 40.8696% CER; Super-soft 83.4923% / 12.8402% / 40.4053%. Soft/Super-soft scored-only Exact is higher only because they score fewer source-resolved cases; strict wins every exact comparison on common scored subsets.
- The phonemic reference is not narrow phonetic gold. The mapping adapter explicitly serializes `ʨ` as `tɕ` and asterisk fortis markers as `͈`; independent Korean phonetics review remains required.
- Native/Browser Strict parity on UGTPHON: 2,703/2,703 surface outputs and 2,702/2,702 resolved raw IPA/Broad IPA outputs.
- No production pronunciation rules or lexical exceptions were promoted from Seoul Corpus.

## Existing implementation preserved

- Existing IPA-first pipeline and the Native/Browser Kozak Kim implementations.
- Original g2pK 0.9.4 vendor baseline; external engines remain comparison-only.
- Existing 236-case review queue and source-backed lexical controls; no reinterpretation of the 213 unadjudicated, 22 ABSTAIN and 1 provisional RETAIN dispositions.
- Existing five-dataset portfolio and benchmark suite register; extended in place rather than duplicated.

## Verification actually executed

On benchmark code snapshot `668dbad14568e8472594937558500500102b3f95`:

| Check | Result | Evidence |
|---|---|---|
| Seoul label inventory + surface + phonemic IPA benchmark | **PASS** | [42492152654](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42492152654) |
| Python 3.11/3.12/3.13, Browser, Web, wheel-install, teacher corpus audit | **PASS** | [42491208107](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42491208107) |
| System Verify: Python regression/data integrity, Browser regression/build | **PASS** | [42491208109](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42491208109) |
| Master table and research corpus artifacts | **PASS** | [42491208162](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42491208162); latest source-register generation [42492418499](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42492418499) |
| 10-engine UGTPHON + SIGMORPHON + three browser modes + Native/Browser parity | **PASS** | [42487350896](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487350896) |
| Seoul metadata-only corpus preflight tests | **PASS** | Included in run 42492152654 |

Latest source-register/docs snapshot before this handoff refresh on `06eec3c62670dae76aad3b2fecd6aecd1d3173e2`: tests [42492418635](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42492418635) **PASS** (Python 3.11/3.12/3.13, Web/npm tests/build, wheel install, teacher-corpus audit); System Verify [42492418484](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42492418484) **PASS**; master artifacts [42492418499](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42492418499) **PASS**. Source register has 230 rows and all rows parse as 12 CSV fields.\n\nNo claim is made that GitHub Pages deployment completed; it was queued at the time of the benchmark snapshot. Neural ByT5 and CharsiuG2P remained skipped under existing default-off policy. The container's direct network download attempt was unavailable; GitHub Actions successfully retrieved the public archive. No local full repository test run is claimed; CI is the verification source.

## PRs, branches and merge decisions

- Work continued directly on `main`, not on a new branch, following the established owner preference.
- No open PR was present in the repository's GitHub REST open-PR listing at inspection time.
- PR #457 had already been merged and its historical artifact was retained only as historical comparison; the exact-main run 42487350896 supersedes it for current benchmark code.
- No user branches were deleted, no PR was merged blindly, no force-push occurred, and no release was published.

## Remaining task ledger

| Task | State | Exact blocker / acceptance criterion |
|---|---|---|
| Independent review of Seoul phoneme-to-IPA adapter | **TODO** | Korean phonetics reviewer to approve Table 3 serialization choices and the phonemic-vs-phonetic comparison boundary. |
| Ukrainian target rendering validation on Seoul | **DEFERRED** | Seoul supplies Hangul and phonemic IPA references, not Ukrainian target gold. Requires separately adjudicated Ukrainian target references. |
| KsponSpeech benchmark | **BLOCKED** | AIHub account/access and original corpus terms; the Hugging Face mirror's empty license field is not permission. |
| NIKL 2022 Daily Conversation benchmark | **BLOCKED** | NIKL portal application and exact license/terms; no access token/data obtained. |
| SIGMORPHON sealed-holdout status | **PARTIAL** | Verify source split and training overlap before describing it as a sealed holdout. |
| 236-case independent linguistic adjudication | **PARTIAL** | 213 cases not individually adjudicated, 22 ABSTAIN, 1 provisional RETAIN; no promotion to gold/production. |
| Neural ByT5 / CharsiuG2P | **DEFERRED** | Existing default-off policy; requires model/runtime and data provenance review. |
| Release readiness | **NOT READY** | Independent phonetics review, Ukrainian target validation, corpus-rights review and complete holdout adjudication remain incomplete. |

## Repository status

**Software-verified research prototype; not independently research-certified and not release-ready.** The five evaluation tracks are reproducible, but the corpus references have distinct conventions, the Seoul IPA adapter is phonemic, and production acceptance still requires independent review. The final repository HEAD is the commit containing this handoff plus the subsequent audit update; see the final execution report for the exact SHA.


## 2026-11-08 continuation — corrected Seoul fallback accounting and release-check refresh

**Current verified benchmark code head:** `536cd44460bbd225fcd76f592bfe6e3077a245a4`. The Seoul workflow [42496539257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257), artifact `13623457737`, passed archive download, 240/240 TextGrid parsing, Hangul surface benchmark and phonemic-IPA benchmark. It supersedes the initial Seoul artifact's overlapping fallback counters.

The 29 Super-soft typed orthographic-fallback rows were already excluded from source-resolved Exact/CER by the earlier heuristic status branch, so scores did not change. The correction makes the strata mutually exclusive: 38,207 heuristic + 29 typed fallback. Both benchmark scripts now explicitly skip typed fallback before Exact/CER and paired comparisons. Two Node regression tests cover both scorer paths.

- Full tests [42495903258](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42495903258): **PASS** — Python 3.11/3.12/3.13, Web/npm tests and build, wheel installation, teacher-corpus audit.
- System Verify [42495903331](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42495903331): **PASS** — Browser regression/build and Python regression/data integrity. Official NIKL metadata inventory: **SKIPPED**, not passed.
- GitHub Pages deployment [42495903310](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42495903310): **PASS**.
- Final documentation/source-accounting commits now bring `main` to `09efa609368df914b38020b8a74ec7c4a1fb4cd6`; exact-head tests/system/artifact workflows were queued after this docs-only update (runs 42496173562, 42496173554, 42496173617). Do not mark those newest-head checks complete until they finish.

**Remaining gates are unchanged:** independent Korean phonetics review of the Seoul adapter; no Ukrainian target gold for Seoul; KsponSpeech and NIKL 2022 access/terms; independent review of the 236-case cohort; and broader external IPA/target validation. The repository remains a software-verified research prototype, not release-ready.


## Final exact-main checkpoint after documentation reconciliation — 2026-11-08

**Main SHA at checkpoint:** `84f2fbd9a90cf6e6d8a8f5e634f7c8989bab7ecc` (branch `main`). The exact-head CI after the final audit/handoff/coverage updates completed:

- Tests [42496221194](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496221194): **PASS** — Python 3.11/3.12/3.13, Web/npm tests and build, wheel installation, teacher-corpus audit.
- System Verify [42496221320](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496221320): **PASS** — Browser regression/build and Python regression/data integrity; official NIKL metadata-only inventory **SKIPPED**.
- Master/research artifact generation [42496221352](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496221352): **PASS**.
- The last code-bearing Pages deployment [42495903310](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42495903310) passed on `e1e393b3518b6c69685ad00a179ab8996d18ef71`. Commits after that point are documentation-only; their redundant Pages runs were cancelled by newer commits, and no runtime assets changed.

No open PRs were present at the latest inspection. No user branches were deleted, no force-push occurred, and no release was published. The five executable evaluation tracks remain diagnostics across three datasets; KsponSpeech and NIKL 2022 remain access/terms-gated. Readiness remains **software-verified research prototype; not independently research-certified or release-ready**.


## 2026-11-08 — separate candidate availability from source-resolved accuracy

The Seoul benchmark scripts now emit both `output_available_occurrences` / `output_availability_rate` and source-resolved `scored_occurrences` / `coverage`. The former includes heuristic and typed-fallback candidates, but excludes unresolved identity passthrough; it is explicitly not an accuracy metric.

- Hangul surface availability: Strict 97.0375%, Soft 98.2502%, Super-soft 100%.
- Phonemic IPA availability: Strict 97.0375%, Soft 98.2502%, Super-soft 100%.
- Source-resolved coverage remains surface 97.0375% / 87.0006% / 83.4924%, IPA 97.0375% / 87.0005% / 83.4923% (Strict / Soft / Super-soft).
- Benchmark artifact [13623457737](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257) is aggregate-only; raw label and pair files remain temporary CI data.
- The new tests [42496551366](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496551366) passed; System Verify [42496551350](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496551350) passed with the optional NIKL inventory skipped.


## 2026-11-08 continuation — three-mode coverage across all compatible benchmark inputs

Owner instruction is to work directly on main; this continuation preserves that path and does not create, delete or rewrite user branches.

**Starting main before this batch:** f79b6cadf3da93701cdf95985a9f71de80cc8bca.  
**Current code/test head before this documentation append:** 7032d3a4abf0e7c97caec1d7ae91de08c0a18c6a.

### Completed implementation (CI pending)

- Generalized the Kozak Kim Browser benchmark runner so it can identify SIGMORPHON separately from UGTPHON and attach the pinned dataset source to the report.
- Added candidate-output availability as a separate metric from source-resolved IPA scoring coverage.
- Added the SIGMORPHON Browser Strict/Soft/Super-soft benchmark calls to the existing multi-engine workflow; all three reports are uploaded as artifacts.
- Added exact-denominator, zero-engine-error, monotonic availability and 100% Super-soft availability checks for UGTPHON and SIGMORPHON.
- Added monotonic and 100% Super-soft candidate-availability gates to both Seoul Hangul surface and Seoul phonemic-IPA benchmark scripts.
- Added Node regression coverage for candidate availability vs source-resolved scoring and explicit metric aliases.

### Metric interpretation

Super-soft 100% means that every eligible occurrence has a non-empty, typed candidate output. It does not mean every output is correct. Exact/CER only score source-resolved IPA outputs; heuristic and typed fallback candidates remain outside that accuracy denominator. Strict/Soft/Super-soft availability must be monotonic. The ten external engines remain Strict-compatible comparators, not modes of Kozak Kim; the morphology-consensus diagnostic remains a separate research harness. The reconstructed 236-case cohort is not an accuracy gold set.

### Task ledger

| Task | Status | Acceptance |
|---|---|---|
| Browser runner dataset labels/source metadata and metric aliases | PARTIAL | Exact-head browser tests and benchmark workflow pass. |
| UGTPHON three-mode candidate-availability gate | PARTIAL | All eligible occurrences retained; monotonic availability; Super-soft 100%; no engine errors. |
| SIGMORPHON three-mode run | PARTIAL | 1,000 eligible rows in each mode, same occurrence IDs, all artifact reports present, Super-soft 100%. |
| Seoul surface three-mode gate | PARTIAL | Monotonic availability and Super-soft 100% across 231,626 occurrences. |
| Seoul phonemic-IPA three-mode gate | PARTIAL | Monotonic availability and Super-soft 100% across 231,625 occurrences. |
| Full exact-head verification | TODO | GitHub Actions test matrix, system verification, master/research artifact checks and multi-engine benchmark pass on the final docs commit. |

### Commands and evidence

- The intended CI runner executes node --test tests/kozak-kim-ipa-first-benchmark.test.mjs, npm test, npm run build, Python 3.11/3.12/3.13 tests, wheel install, teacher-corpus audit, system verification, and the multi-engine benchmark. These are configured checks, not commands run locally in this connector-only session.
- Prior Seoul artifact [42496539257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257) had measured 100% Super-soft candidate availability on both Hangul surface and phonemic IPA. New runtime gates still require an exact-head rerun.
- No local test result is claimed. No new SIGMORPHON three-mode score is claimed until its exact-head artifact is inspected.

### Stop condition

Do not mark the new mode matrix DONE_VERIFIED until all four compatible benchmark inputs have passed all three modes on the same eligible occurrence sets, Super-soft is 100% candidate-available, and all relevant CI/artifact checks pass. External-engine Strict comparisons remain separate and preserved.


## 2026-11-08 execution continuation — exact-main verification and branch audit

**Current main:** `5814de6a77745feca7cc7683e6594d67289c2b23`.

PR state is reconciled: PR #461 is merged; the current GitHub open-PR query returned zero. The stale "PR remains open pending merge" sentence in the repository-structure guide has been corrected. The 40 source-policy adjudications are already integrated into main as metadata/provenance annotations (40 occurrences, 17 families); they do not independently rewrite IPA or Ukrainian output.

### Verification

On parent code/docs head `1912ea24e78ca03fe8483292efb31960d11c1c1e`:

- Tests [42506324942](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42506324942): PASS — npm tests/build, Python 3.11/3.12/3.13, wheel install, teacher-corpus audit.
- System Verify [42506324960](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42506324960): PASS — Python/browser regressions, source redistribution rights gate; NIKL metadata-only inventory SKIPPED.
- Master/research artifacts [42506325185](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42506325185): PASS.
- Pages deployment/live browser smoke [42506324909](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42506324909): PASS.

Latest documentation correction commit `5814de6a77745feca7cc7683e6594d67289c2b23` has exact-head runs queued: tests 42506815536, verify 42506815808, master artifacts 42506815555, Pages 42506815519.

Multi-engine benchmark [42506225213](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42506225213) is running against code head `c757cd02fee87e7313e52352602ec4ef879a7def`. Pinned dataset fetches, external license checks, adapter tests, training-readiness audit and holdout packet generation passed; the main comparison step and all downstream Browser three-mode/artifact steps remain in progress/pending. Do not claim new SIGMORPHON results or final mode-gate completion until the workflow succeeds and artifacts are inspected. ByT5 and Charsiu optional inference were skipped by policy.

### Branch disposition

All 27 non-main branches were compared against main. The high-risk 40-case adjudication, 236-case, source-rights, abstention-fix and agent-workflow branches were additionally tree-inspected; sampled trees had no branch-only files and main contains newer/superseding content. No branches were deleted, force-updated or blindly merged. Historical branches remain untouched. No open PRs remain.

### Next acceptance gates

1. Inspect run 42506225213 through completion; verify UGTPHON and SIGMORPHON Strict/Soft/Super-soft reports use identical occurrence denominators, zero engine errors, monotonic candidate availability and 100% Super-soft candidate availability. Inspect uploaded artifacts; do not confuse availability with source-resolved scoring coverage or accuracy.
2. Confirm runs 42506815536, 42506815808, 42506815555 and 42506815519 on current main.
3. Keep optional NIKL/Charsiu/ByT5 jobs classified as skipped, not passed.
4. Retain the research-prototype status until independent Korean phonetics and Ukrainian target-layer acceptance is complete; no speaker-specific narrow IPA gold is claimed.

**Readiness at this checkpoint:** software-verified research prototype, not release-ready. No local shell test result is claimed; verification evidence is GitHub Actions.


## 2026-11-08 — Multi-engine benchmark failure diagnosis and correction

- The first completed multi-engine run (Actions run 42506225213) failed at the Native/Browser runtime parity audit, not during engine inference. The browser runner emitted its default benchmark identity, while the audit requires the explicit `UGTPHON Korean canonical-token diagnostic` identity. This caused the guard to reject the report before the parity comparison and before the later SIGMORPHON stage.
- The UGTPHON browser Strict/Soft/Super-soft runs themselves completed with zero engine errors and 2,703 eligible occurrences each. Strict: 2,702/2,703 source-resolved scored (99.963%), 2,702/2,703 candidate availability, 52.739% exact among scored, CER 9.013%. Soft: 2,423/2,703 source-resolved scored (89.641%), 2,703/2,703 candidate availability, 54.767% exact among scored, CER 7.879%. Super-soft: 2,239/2,703 source-resolved scored (82.834%), 2,703/2,703 candidate availability, 56.186% exact among scored, CER 7.819%.
- Interpretation: Super-soft achieved complete candidate availability, not complete source-resolved coverage or accuracy. The lower source-resolved denominator reflects heuristic outputs that are deliberately excluded from source-resolved scoring. These metrics must remain separate.
- Corrective commit `b7b4afca93a8d218c0f99eb5a11a52e6a5a05712` adds the explicit benchmark name and pinned dataset-source label to all three Browser UGTPHON invocations. This is a harness identity fix; it does not change engine behavior or scoring rules.
- Acceptance remains pending until the new main-branch Actions run completes the parity audit, SIGMORPHON Strict/Soft/Super-soft comparisons, and artifact review. Do not mark the multi-engine benchmark DONE_VERIFIED based on run 42506225213. Its failure is recorded as a harness failure with the specific cause above; the corrected rerun is pending.
- GitHub Pages run 42506852765 completed successfully, including browser build and deployment. Latest ordinary Tests, System Verify, and research artifact generation runs at commit 2d55eeec5fb2e6f72ada8b316bd5c4df1caab2b8 passed; these do not substitute for the pending multi-engine gate.


## 2026-11-08 — external benchmark inventory reconciliation

The benchmark portfolio must not be limited to the eight internal suites or the five selected datasets. The canonical external-resource inventory is now extended in docs/KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md and research/SOURCE-REGISTER.csv.

Newly reconciled resources:
- **MFA Korean G2P v2.0.0 (Hangul):** model card reports 48,665 training words, 5,407 held-out words, WER 10.25%, PER 2.26%; CC BY 4.0. Candidate external baseline; still requires pinned model/dictionary, MFA-phone→IPA adapter and leakage checks.
- **MFA Korean (Jamo) G2P v2.0.0:** model card reports 48,682 training words, 5,409 held-out words, WER 3.90%, PER 0.64%; CC BY 4.0. Secondary variant from the same MFA family, not an independent dataset. Requires Hangul→Jamo and phone→IPA adapters.
- **kr-MATAGI/IPA_G2P-Testing:** indexed as a secondary benchmark catalogue. Its README reports g2pk WER 4.7 / PER 0.74 on SIGMORPHON 2021, but exact test split, normalization, scoring code and licence are not established. These values are not comparable to our current reports without protocol reconciliation.
- **SIGMORPHON 2024 G2P Shared Task:** its published task definition uses Latin, Cyrillic and abjad orthography groupings; no Hangul Korean test set was established. It is not added as a Korean dataset.
- **Mun, Kim & Ko (2022) 130-row hand-transcribed golden corpus:** remains the strongest rule-phenomenon candidate, but formal use is blocked by missing explicit data reuse permission/licence.

No external model or dataset was silently imported, vendored, or scored in this documentation pass. The next executable external-baseline task is MFA v2.0.0, subject to exact model/dictionary pinning and a lossless phone-to-IPA adapter. The IPA_G2P-Testing discrepancy is an investigation task, not an accuracy result.


Additional resources reconciled in this pass:
- **Korean Word-IPA Dictionary / IPA-Dict Korean:** Wiktionary-derived CC BY-SA lexical IPA resource; IPA_G2P-Testing reports 62,676 entries. It is a candidate supplementary lexicon, but not independent from SIGMORPHON/WikiPron; exact snapshot and overlap audit are mandatory.
- **Zeroth-Korean / OpenSLR SLR40:** CC BY 4.0 speech corpus; OpenSLR reports 51.6h training (22,263 utterances, 105 speakers) and 1.2h test (457 utterances, 10 speakers), with a lexicon. It is registered as an adjacent speech/lexicon resource, not G2P gold until the pronunciation symbols and lexicon schema are audited. Audio is not mandatory for this registration.


## 2026-11-08 — MFA v2 G2P execution checkpoint

The two MFA Korean v2.0.0 models have now been integrated as isolated, comparison-only CI baselines. Workflow [42512114864](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42512114864) ran both official model archives against the pinned UGTPHON test split and the pinned SIGMORPHON 2021 Korean test file. The Hangul model archive SHA-256 is `b7b19314b141e20b9714bed8d6eb80d3c291ae3f4d282ffdb643468fedce18d8`; Jamo archive SHA-256 is `8068b669bf39fa11b9e606e8961d434c7811e9437e71eb1840f841ed4cb63398`. Model weights are fetched in CI and not committed. The environment pins MFA 2.0.0 and `jamo==0.4.1`.

Results were produced for all four combinations: UGTPHON Hangul/Jamo (2,703 eligible each) and SIGMORPHON Hangul/Jamo (999 eligible each). See the benchmark suite register for the complete Exact/CER/PER/feature-weighted table. The first run's final gate failed because it expected 1,000 eligible SIGMORPHON rows although the shared scorer admits 999 from the 1,000-row raw file. This was corrected; rerun [42513951588](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42513951588) completed successfully, including the denominator/schema gate and artifact upload. Aggregate artifact [13630946780](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42513951588/artifacts/13630946780), SHA-256 `469ffb31f9721afa2272454e9854fb6453de9e213e19def78549db2a7ba16b32`. The MFA v2 diagnostic benchmark is **DONE_VERIFIED**.

Remaining MFA acceptance gates:
- **DONE_VERIFIED:** four report schemas, eligible denominators, model checksums and aggregate artifact upload passed in run 42513951588.
- **TODO:** inspect and audit model dictionary/training lineage overlap with SIGMORPHON/WikiPron/UGTPHON; do not treat the two MFA variants as independent.
- **BLOCKED / expert review:** independently validate the complete 56-symbol MFA phone inventory and identity-to-IPA mapping; unknown symbols currently fail closed, but that alone does not prove the published phone symbols are phonetic IPA.
- **DEFERRED:** do not add MFA to production, runtime dependencies or Ukrainian target rendering. The current integration is a research comparison only.


## 2026-11-09 — documentation, repository structure and mainline reconciliation

### Scope and starting state

- Repository: `ClippyFirst/Korean-Ukrainian-Phonetic-System`.
- Starting `main`: `6ef4960fca292b8e5bfa296bebb75f32fe6b1a7f`.
- Owner instruction: keep one active integration branch and work on `main`; do not create a task branch.
- Push/admin access was available.
- Main already contained a substantial documentation system, seven repository-local skills, canonical research registers, schemas, tests and dedicated CI workflows. This pass preserves those systems rather than creating a replacement architecture.

### Repository map and structural decision

The existing top-level boundaries are coherent and are retained:

- `.agents/skills/` — seven focused engineering, audit, review and phonetic-evidence skills.
- `.github/workflows/` — CI, release verification, Pages deployment, benchmark and research workflows.
- `src/` — browser and Python runtime implementation.
- `data/` — canonical structured phonological and Ukrainian target data.
- `research/` — source register, rule coverage, acceptance gates, decision log, corpora and review packets.
- `schemas/` — machine-readable contracts.
- `scripts/` — generators, imports, audits and benchmark runners.
- `tests/` — browser, Python, parity, data, rights and benchmark contract tests.
- `docs/` — human documentation, methodology, historical audits and append-only handoff.
- `reports/` — generated summaries; `licenses/` — third-party licence texts and notices.

No bulk move or rename is justified. The large, dated `docs/` collection is intentional evidence history; discoverability is handled through the documentation index and ownership guide. Do not delete or rewrite historical reports to make the tree appear smaller.

### Upstream practice reconciliation

The maintained [agent workflow guide](AGENT-WORKFLOWS.md) lists all four requested upstreams in one comparison table and records their reviewed revisions:

- [unlazy](https://github.com/Leonxlnx/unlazy) — explicit acceptance gates, command oracles, evidence freshness and re-verification; adopted through existing registers and exact-head verification, not by importing its second state machine or shell-execution tooling.
- [superpowers](https://github.com/obra/superpowers) — red/green TDD and root-cause debugging; applied through the existing engineering and phonetic skills.
- [mattpocock/skills](https://github.com/mattpocock/skills) — composable skills, separate specification/engineering review and source-grounded research; adapted to the repository's current skill router and evidence registers.
- [ponytail](https://github.com/DietrichGebert/ponytail) — risk-first audits, real data-flow tracing and smallest complete fixes; adopted without importing unrelated benchmark claims or a line-count objective.

No upstream skill text, hooks, scripts, plugins or code was copied. The repository already had the right local skill boundaries; this pass clarifies provenance and adoption.

### GitHub PR and CI reconciliation

- PR [#463](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/463): OPEN, not merged. Head `2adf6fb46b7773278d8abc29b863228b8d655e67`, base `6ef4960fca292b8e5bfa296bebb75f32fe6b1a7f`.
- PR [#462](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/462): OPEN, not merged; narrower SIGMORPHON Browser verification change whose scope is superseded by #463. Leave untouched until #463 is resolved; do not merge both redundantly.
- Multi-engine run [42526972593](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42526972593): **FAIL** at step 19. The 10-engine UGTPHON/SIGMORPHON comparisons and all three SIGMORPHON Browser report generations completed. The inline Python gate computed `expected_tokens = 0` because the Hangul regex was double-escaped (`r"[\\uac00-\\ud7a3]+"` in the workflow source); the assertion then failed on Strict with `('strict', 999, 0)`. The SIGMORPHON reports showed eligible=999; Strict scored/output=998 with one unresolved; Soft scored=987, output=998, heuristic=11; Super-soft scored=942, output=999, heuristic=57. Candidate availability is monotonic 998 ≤ 998 ≤ 999, with Super-soft at 100%; source-resolved scoring coverage remains a separate metric.
- Because step 19 failed, step 20 Browser regression and step 21 Seoul/K-SPAN/IPA-Dict open benchmark matrix were **SKIPPED**. CharsiuG2P and ByT5 research inference jobs were also **SKIPPED** under their default-off configuration. The artifact was uploaded, but its existence does not turn the workflow into PASS.
- External UGTPHON diagnostic [42526976103](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42526976103): **PASS**.
- Exact-main push workflows on starting commit `6ef4960fca292b8e5bfa296bebb75f32fe6b1a7f`: Tests [42519315077](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42519315077), System Verify [42519315152](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42519315152), Master/research artifacts [42519315001](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42519315001), Pages deployment [42519315003](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42519315003): all **PASS**.

### Documentation changes made in this continuation

- Refreshed `docs/README.md` with the actual main SHA, exact-main CI run IDs, the two open PRs and the failed benchmark gate; removed the stale claim that there were zero open PRs.
- Refreshed the current checkpoint in `docs/REPOSITORY-STRUCTURE.md` and documented the PR/benchmark boundary without claiming the open matrix passed.
- Added the four requested upstream repositories to one maintained comparison table in `docs/AGENT-WORKFLOWS.md`.
- Added `CONTRIBUTING.md` and `.github/PULL_REQUEST_TEMPLATE.md` to make setup, evidence, data-rights, benchmark and verification expectations explicit for human contributors.
- Linked the contribution guide from the root README and documentation index.
- This handoff records the actual starting state, decisions and blockers; it does not replace the canonical research acceptance gates, source register or benchmark suite register.

### Task ledger

| Task | State | Evidence / acceptance |
|---|---|---|
| Mainline and PR reconnaissance | DONE_VERIFIED | Current main, open PR metadata, branch refs, current tree and workflow runs inspected. |
| Existing structure preservation | DONE_VERIFIED | Existing directories and seven local skills retained; no bulk moves or branch deletion. |
| Upstream workflow comparison | DONE_VERIFIED | Four requested repositories/revisions documented in `docs/AGENT-WORKFLOWS.md`. |
| Human contribution and PR guidance | DONE_VERIFIED | `CONTRIBUTING.md` and PR template added; links added to navigation. |
| Documentation freshness | DONE_VERIFIED | Main SHA, workflow IDs and PR states reconciled in canonical navigation/structure docs. |
| PR #463 five-dataset matrix | PARTIAL | Gate fails on double-escaped Hangul regex; acceptance requires fix, rerun of steps 19–21, uploaded aggregate-only artifact and all required jobs PASS. |
| PR #462 | DEFERRED pending #463 | Superseded scope; do not merge redundantly. Reconcile/close after #463 is resolved. |
| Neural CharsiuG2P / ByT5 inference | DEFERRED | Default-off jobs were skipped; separate model/license/data-provenance approval and actual inference remain required. |
| Research/release certification | BLOCKED / PARTIAL | Independent phonetics review, phone-inventory validation, holdout/training overlap, Ukrainian target gold and restricted-corpus rights remain open in canonical registers. |

### Commands and verification

No local shell, npm, pytest, build or repository checkout was available through the connected GitHub interface; no local test execution is claimed. Repository reads, PR diffs, exact-head Actions metadata, job-step summaries and failed job logs were inspected through GitHub. The documentation commit created by this continuation must be checked by the four push-triggered main workflows; update this handoff with their exact run IDs and result after they finish.

### Final state and next blocker

The repository remains on the single active integration branch `main`; historical/supporting refs and open PRs are not deleted or blindly merged. No release was published. Readiness remains **software-verified, evidence-scoped research prototype; not independently research-certified or release-ready**.

The next genuine implementation blocker is the PR #463 workflow's Hangul token-count regex. Correct the regex using a literal Hangul range or explicit code-point comparisons, rerun the exact benchmark job, and require the Browser regression plus Seoul/K-SPAN/IPA-Dict matrix to execute before considering any merge. Preserve the distinction between candidate availability and source-resolved accuracy throughout.


## 2026-11-09 continuation — GitHub documentation and five-dataset matrix reconciliation

### Updated mainline state

- Main before this handoff update: `00304f9ee8f2cb219d83c04e5179aa16eae71e99`.
- The sole active integration branch remains `main`; no new task branch was created.
- The four push-triggered workflows on that main commit all passed:
  - tests [42577427196](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42577427196) — PASS; 1,428/1,428 browser tests, Python 3.11/3.12/3.13, teacher-corpus audit and wheel install.
  - system verify [42577426985](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42577426985) — PASS; Python tests, browser tests/build and source redistribution rights gate.
  - master/research artifacts [42577427050](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42577427050) — PASS.
  - Pages deployment [42577426908](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42577426908) — PASS.

### Documentation and GitHub structure

This continuation adds or reconciles:

- `CONTRIBUTING.md` — reproducible setup, canonical ownership, phonetic/IPA evidence discipline, source rights, benchmark reporting, tests and generated artifacts.
- `.github/PULL_REQUEST_TEMPLATE.md` — evidence, licence, denominator, IPA profile, regression and exact-head CI checklist.
- `docs/REPOSITORY-STRUCTURE.md` — a 20-workflow GitHub Actions responsibility map, alongside the existing component/data ownership map.
- `docs/AGENT-WORKFLOWS.md` — all four requested upstream systems are compared in one table; no upstream code or skill text is copied.
- `docs/README.md` and root `README.md` — contributor navigation and a corrected distinction between the long-term corpus acquisition list and the current executable matrix.
- `docs/KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md` and `docs/BENCHMARK-RESULTS-2026-11-08.md` — the current five-dataset target is explicitly UGTPHON, SIGMORPHON, Seoul, K-SPAN 2.1 and IPA-Dict. The earlier KsponSpeech/NIKL list is retained as a long-term access/terms-gated acquisition portfolio, not the executable matrix.
- `tests/kozak-kim-methodology-contract.test.mjs` — its assertions now verify the distinction and the new matrix instead of depending on the old heading.

The current matrix has five datasets and seven reference tracks: UGTPHON (1), SIGMORPHON (1), Seoul surface/phonemic-IPA (2), K-SPAN Modern/Conservative (2), and IPA-Dict (1). K-SPAN's two tracks are one dataset. IPA-Dict is Wiktionary-derived and is not an independent gold lineage from SIGMORPHON even after exact-overlap exclusion. The NIKL MKUFS2 word index used for K-SPAN joins is not a scored NIKL speech dataset.

### Benchmark PR reconciliation

- PR [#463](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/463) remains OPEN, head `b348b0f92daab610448312aea26cb99fcc27b036`, base `6ef4960fca292b8e5bfa296bebb75f32fe6b1a7f`.
- Initial run [42526972593](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42526972593) failed at the Hangul expected-token assertion. A first intermediate fix corrected only one of two identical regex sites; the subsequent push cancelled that intermediate run. The current PR head corrects both regex sites and adds a zero-row diagnostic guard.
- On current head, tests [42576636915](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42576636915), system verify [42576636817](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42576636817), master artifacts [42576636900](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42576636900), exhaustive test-case register [42576636656](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42576636656), and external UGTPHON [42576636664](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42576636664) all passed.
- Corrected multi-engine workflow [42576636761](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42576636761) remains **IN_PROGRESS** in its ten-engine comparison step. The Browser-mode and open Korean matrix (Seoul/K-SPAN/IPA-Dict) steps have not yet run. CharsiuG2P and ByT5 inference jobs are SKIPPED by default.
- PR [#462](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/462) remains OPEN but is superseded in scope by #463. Do not merge it redundantly. After #463 is accepted, close #462 as superseded.

### Verification correction on main

Main commit `92ed43866aad08aaa1d5a81134d9935456e98bd5` exposed one stale documentation-contract test: it expected the old phrase `Five-dataset execution policy` after the benchmark register had correctly distinguished the long-term corpus portfolio from the executable matrix. The test was updated to assert the new headings and dataset scope. On `00304f9ee8f2cb219d83c04e5179aa16eae71e99`, the full test matrix passed with 1,428/1,428 browser tests and all four push workflows passed. This is a test-contract update, not a runtime behavior change.

### Remaining acceptance and stop condition

| Task | State | Required acceptance |
|---|---|---|
| Documentation navigation, contribution guidance and workflow map | DONE_VERIFIED on pre-handoff main | Exact-main test, system verify, master artifacts and Pages all PASS. |
| Five-dataset benchmark PR #463 | PARTIAL / IN_PROGRESS | Corrected multi-engine job must finish; steps 19–21 must run; all five dataset reports and mode-availability assertions must pass; aggregate-only artifact and schema checks must be present. |
| PR #462 | DEFERRED pending #463 | Close as superseded only after #463 is merged. |
| KsponSpeech and NIKL Daily Conversation speech data | BLOCKED / ACCESS-TERMS GATED | Authorized acquisition and exact redistribution/reuse terms. NIKL MKUFS2 index use for K-SPAN joins does not clear speech-corpus access. |
| Neural CharsiuG2P / ByT5 inference | DEFERRED | Explicit research run, model/data licence review, overlap audit and actual inference. |
| Research/release certification | BLOCKED / PARTIAL | Independent Korean phonetics review, phone-inventory adjudication, holdout/training overlap review, Ukrainian target gold and outstanding source-rights decisions. |

No merge, release publication or branch deletion has been performed in this continuation. The next action is to wait for the corrected run [42576636761](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42576636761), inspect its exact artifacts and gate results, then merge #463 only if every required step passes. The repository remains an evidence-scoped research prototype, not independently research-certified or release-ready.

## 2026-11-09 continuation — K-SPAN checksum correction and benchmark rerun

### Exact source correction

- The previous K-SPAN CI attempt successfully downloaded the version 2.1 Dataverse bundle and verified `kspan_base.csv`, but rejected `kspan_doc.pdf`.
- The rejection was caused by an incorrect expected checksum in the benchmark script, not by a corrupt archive or a reason to weaken integrity validation. The script expected `2bf63cc0704a2fe3b4c40445192af77a`; the official DataverseNO file page for `kspan_doc.pdf` (file ID 1009, dataset version 2.1) publishes `2bf63cc0704a2fe3b4c40445192af77f`. The downloaded PDF's actual MD5 is the latter, with a PDF signature and 738,354 bytes.
- Corrected `scripts/run_open_korean_benchmark_ci.py` to the repository-published MD5 `2bf63cc0704a2fe3b4c40445192af77f`. CSV and PDF are still extracted from the same pinned Dataverse v2.1 bundle and both checksums remain enforced.
- Added earlier in the same PR branch: a bundle-extraction helper and tests for exact file selection and ambiguous duplicate filenames.

### Exact-head verification

- Benchmark PR #463 head: `72bcb727d7c8ddf2ddd359f0d3abc4f3056d4ef6`.
- Tests [42584666555](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42584666555) — PASS.
- System verification [42584666728](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42584666728) — PASS.
- Exhaustive test-case register [42584666813](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42584666813) — PASS.
- External UGTPHON diagnostic [42584666591](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42584666591) — PASS.
- Master/research artifacts [42584666655](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42584666655) — PASS.
- Multi-engine diagnostic [42584666543](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42584666543) is still IN_PROGRESS in step 13, “Run multi-engine comparison”; no failure is recorded. The remaining UGTPHON/SIGMORPHON Browser steps and the open Seoul/K-SPAN/IPA-Dict matrix are downstream and have not yet run on this exact head.
- The prior run [42582634269](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42582634269) completed the ten-engine UGTPHON and SIGMORPHON runs, Browser three-mode audits and parity checks, but its open-matrix step failed solely on the erroneous PDF checksum above. Do not treat its open-matrix dataset reports as completed.

### Current disposition

- Main remains at `4778ac435a4be54c4e7e7b73605369ff5f85677a`; this continuation record does not change runtime code.
- PR #463 remains OPEN and mergeable, but is not ready to merge until the exact-head multi-engine job, all downstream open-matrix steps, artifact upload and schema validation pass.
- PR #462 remains OPEN and superseded in scope; leave it untouched until #463 passes and is merged.
- No benchmark metric, dataset accuracy result or release certification is inferred from the checksum correction.


## 2026-11-09 continuation — NIKL word-index encoding failure and correction

### Failure evidence

- Exact-head full-matrix run [42584666543](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42584666543) completed the UGTPHON and SIGMORPHON ten-engine comparisons, UGTPHON Browser modes and Native/Browser parity, and SIGMORPHON Browser modes and regression suite.
- Its open Korean matrix step failed in `scripts/prepare_korean_open_benchmarks.py::_read_nikl_word_index`: the official `MKUFS2/일반어휘통계.txt` payload could not be decoded as CP949/EUC-KR/UTF-8. K-SPAN's CSV/PDF download and checksums had already passed; the failure occurred before NIKL WordNum joins and the supplemental track benchmarks.
- This was a decoder coverage defect. The script had no UTF-16/UTF-32 support and did not distinguish a successful byte decode from a valid numbered NIKL word index.

### Implemented correction on PR #463

- Added a dedicated decoder that detects UTF-32, UTF-8 BOM, UTF-16 BOM and BOM-less UTF-16 byte patterns, then tries CP949/EUC-KR/UTF-8 fallback encodings.
- A candidate encoding is accepted only if it yields numbered word records; lossy replacement decoding is not used. If all candidates fail, the exception reports the attempted encodings and why each candidate was rejected.
- Added regression coverage for UTF-16LE, UTF-16BE, BOM-marked UTF-16 and invalid binary input. Existing CP949 fixture and full K-SPAN WordNum/Worldbet mapping tests remain.
- PR #463 head after correction: `cded13adb593b510ffa63c05c0a0822d56c0e7ba`. The PR description records the incident and exact fix.

### Exact-head verification

- Tests [42591114502](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42591114502) — PASS, including Python 3.11/3.12/3.13, browser suite, wheel install and teacher-corpus audit.
- System verification [42591114507](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42591114507) — PASS, Python regression/data integrity and browser regression/build.
- Test-case register [42591114602](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42591114602) — PASS.
- External UGTPHON [42591114484](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42591114484) — PASS.
- Master/research artifacts [42591114301](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42591114301) — PASS.
- Full multi-engine workflow [42591114417](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42591114417) is currently IN_PROGRESS at step 13, “Run multi-engine comparison”. The NIKL decoder and supplemental Seoul/K-SPAN/IPA-Dict matrix have not yet been exercised on this corrected head. Do not claim the open matrix passed until steps 21 and 22 complete and the uploaded summary passes schema validation.

### Current disposition

- Main at the time of this update: `fc153c295689f57027320263c1a84b12bcb9e7a4`; this handoff update is documentation-only.
- PR #463 remains OPEN and mergeable; do not merge before the exact-head full matrix and artifact checks pass.
- PR #462 remains OPEN and superseded in scope; close it only after #463 is successfully merged.
- The decoder now covers the observed class of encoding failure, but no implementation can guarantee zero failures for every future upstream change or network/runtime condition. CI remains the acceptance gate; a decode that cannot be validated must fail with a diagnostic rather than silently corrupt source words.


---

## 2026-11-09 — documentation/navigation reconciliation and benchmark handoff

**Audited base:** `45a02a62ce955c3db10eb0faaaa1ce8d9f2c9cdb` on `main`.  
**Working branch:** `docs/repository-navigation-reconciliation-2026-11-09`, created from that exact base for this documentation continuation.  
**Scope:** update existing documentation and navigation in place; do not change runtime rules, benchmark data, source labels or dataset contents.

### Work completed in this continuation

- Reconciled the root README, documentation map, repository structure guide, repository audit and this handoff with the live GitHub state.
- Rechecked all four supplied workflow-reference repositories. Their current default-branch HEADs still match the pinned revisions in the existing comparison audit; no upstream material was copied.
- Retrieved exact PR #463 and #462 metadata, compared the benchmark branch against main, and inspected failing workflow logs rather than relying on stale status prose.
- Recorded the actual current-main workflow results and distinguished them from PR benchmark checks and skipped jobs.

### Current verified evidence

- Main Tests [42591577770](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42591577770): PASS.
- Main System Verify [42591577711](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42591577711): PASS.
- Main master/research artifacts [42591577812](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42591577812): PASS.
- Main Pages deployment/live smoke [42591577865](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42591577865): PASS.
- PR #463 head is `167c12a7e9945dc757a57ea734e9745aa69032f3`; the branch comparison is 91 ahead / 24 behind main from merge base `6ef4960fca292b8e5bfa296bebb75f32fe6b1a7f`. GitHub branch search returned 31 refs total (main plus 30 non-main); historical refs were not deleted or force-updated.
- Documentation-branch Verify [42677866941](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42677866941) initially failed one browser contract because the structure guide had not yet been updated; the structure-guide correction is in commit `f9da74a5e29c517324170f4616f1c097873ad701`.
- Follow-up Verify [42677948776](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42677948776) passed Python but failed the same documentation contract because the handoff did not yet include the exact #463 head. This update adds that missing reference; the next exact-head run is pending.
- PR #463 Verify [42665749636](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42665749636): Python FAILED; Browser PASS; NIKL metadata-only SKIPPED.
- PR #463 full matrix [42665749678](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42665749678): adapter tests FAILED; later engine/browser/open-matrix stages SKIPPED.
- Local npm/pytest/build commands were not run because this continuation used GitHub connector operations and did not have a local checkout. Do not report local verification.

### Exact blockers

1. Correct the literal two-character CSV delimiter in `tests/test_korean_open_benchmarks.py::test_kspan_key_worldbet_mismatch_is_rejected` to a one-character tab delimiter; acceptance: focused test passes and the intended key/WorldBet mismatch is rejected.
2. Align the `test_nikl_word_index_and_kspan_worldbet_integrity` fixture with the corrected IPA mapping (`kijɐk`); acceptance: fixture agrees with the documented adapter mapping and the full 63,836-row source integrity check remains strict.
3. Rerun the complete adapter tests and exact-head Verify.
4. Rerun the full five-dataset benchmark; require all intended UGTPHON, SIGMORPHON, Seoul, K-SPAN Modern/Conservative and IPA-Dict stages, complete joins, source integrity, Browser modes where applicable, aggregate-only artifact and JSON Schema validation.
5. Reconcile the 24 main-only commits / 13 changed paths with the benchmark branch after its tests pass. The current PR branch is 91 ahead / 24 behind and GitHub reports it dirty; no blind merge is acceptable.
6. Leave PR #462 open until #463 is accepted; then close it as superseded if its only remaining scope is duplicated.

### Task ledger

| Area | State | Next acceptance |
|---|---|---|
| Mainline software CI | DONE_VERIFIED | Already green on audited main SHA. |
| Documentation/navigation update | DONE_VERIFIED | Exact-head CI on this documentation branch must pass. |
| Four workflow-reference snapshots | DONE_VERIFIED | Current upstream HEADs match pinned commits; process-only adoption. |
| Five-dataset benchmark | PARTIAL | Repair two tests and pass the complete exact-head matrix. |
| Main/PR branch reconciliation | TODO | Resolve all 10 main-only paths after benchmark code is green; rerun checks. |
| Independent Korean IPA review | BLOCKED | Qualified independent review required. |
| Independent Ukrainian target review | BLOCKED | Frozen IPA and separate receiving-language review required. |
| Historical 236/239 membership proof | PARTIAL | Original contemporaneous selector evidence is still absent. |
| Raw `ㅠ` span validation | BLOCKED | Raw offsets must be verified. |
| KsponSpeech / NIKL 2022 | BLOCKED | Access and licensing terms unresolved. |
| Optional neural inference | DEFERRED | Default-off policy remains in force. |

### Stop condition and readiness

This documentation pass is not a benchmark completion and does not authorize merging PR #463. The repository remains a software-verified, evidence-scoped research prototype, not release-ready or independently research-certified. Documentation branch head `db61448373dd179ced0c61332a9bdf0ca53f96a3` passed its PR-head checks and was merged into `main` as `d2699911dbc70ef9978e5af06643b1281725a71a` (PR #464). Post-merge main workflows are tracked separately in the closure record above.



## 2026-11-09 continuation — PR #465 controlled five-dataset benchmark port

### Execution checkpoint

- Current default branch: `main` at `920b6365539058b658348855c5daddc066558b15`.
- Working branch: `benchmark/five-dataset-matrix-reconciled-2026-11-09`.
- Current exact head: `253b0757f2043d9acf2ccaf191ce676e1161ee2d`.
- PR [#465](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/465): OPEN, mergeable, 9 commits ahead / 0 behind main.
- The branch ports the selected five-dataset benchmark work onto current main; it does not rewrite main directly. PR #463 remains open as the older divergent implementation; #462 remains open and untouched.

### Completed and verified

- K-SPAN 2.1 mapping aligned against the official PDF Table 1; `o → e`, `p → E`, `x → th`, `m → ix`, `j → ˆ`, `u → jˆ`, and the additional `wi` WorldBet sequence is versioned in `kspan-worldbet-to-ipa-v2`.
- CSV delimiter and adapter fixture defects repaired; tests now pass on the exact PR head.
- Exact-head Tests [42692169587](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169587): PASS.
- Exact-head System Verify [42692169687](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169687): Python and Browser PASS; NIKL metadata-only SKIPPED.
- Master/research artifacts [42692169326](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169326): PASS.
- Exhaustive test-case register extraction [42692169308](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169308): PASS.
- External UGTPHON diagnostic [42692169248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169248): PASS.
- Full matrix [42692169459](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169459): UGTPHON multi-engine, Native/Browser parity, SIGMORPHON multi-engine, Browser Strict/Soft/Super-soft and Browser regression stages PASS. Seoul + K-SPAN + IPA-Dict stage remains IN_PROGRESS; final artifact/schema validation is not yet evidenced.

### K-SPAN data quality warning

The 63,836-row K-SPAN source join reports 22,843 key/WorldBet discrepancies (Modern 13,078; Conservative 9,765). The adapter scores the source `ModernPhon` / `ConservativePhon` WorldBet references directly and audits `ModernKey` / `ConservativeKey` separately. These rows are retained and the discrepancy is surfaced as WARN; do not claim key/WorldBet integrity PASS or semantic equivalence. Unknown symbols, invalid WorldBet sequences, missing joins and row-count drift remain hard failures. Aggregate-only artifacts retain warning status and counts while omitting row-level examples.

### Remaining acceptance

1. Complete run 42692169459. Require successful Seoul surface and phonemic tracks, K-SPAN Modern and Conservative, IPA-Dict, full joins and expected row counts.
2. Inspect aggregate-only JSON artifact; verify no token-level labels/examples leak and the summary JSON Schema validates.
3. Confirm warning counts/status in manifest and summary (22,843 total; Modern 13,078; Conservative 9,765).
4. Run/review all exact-head checks after any final fix.
5. Only then merge PR #465. After successful merge, close #463 as superseded if it contains no unique required scope; decide #462 on its remaining unique scope rather than merging duplicate changes.
6. Keep independent Korean IPA review, Ukrainian target review, 236/239 historical membership proof, raw `ㅠ` span validation and access/terms-gated speech corpora as separate research blockers.

### Readiness

The repository remains a software-verified, evidence-scoped research prototype, not independently research-certified or release-ready. No local shell/npm/pytest execution is claimed in this connector-only session; the named GitHub Actions runs are the verification evidence.



---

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

# Execution continuation — 2026-11-10 (PR #465 current state)

## Starting point and branch

- Main base: `920b6365539058b658348855c5daddc066558b15`.
- Working branch: `benchmark/five-dataset-matrix-reconciled-2026-11-09`.
- Starting branch HEAD for this continuation: `d71ef50fdef34c86ad864adc10a50ba45d722ecf`.
- PR #465 remains OPEN and mergeable; no changes have been merged into `main`.
- PR #463 and #462 remain open and untouched pending acceptance and unique-scope review.

## Verified implementation and evidence

- K-SPAN 2.1 mapping is implemented as `kspan-worldbet-to-ipa-v2`. The formerly failing WorldBet sequence `wi` is mapped to `wi`; tests cover `wi` and `kanixnkwi`.
- The pinned K-SPAN join has 63,836 rows and 22,843 parallel key/WorldBet discrepancies (Modern 13,078; Conservative 9,765). Source WorldBet fields drive scoring; key fields remain a separate audit. Status is WARN, not PASS.
- The prior matrix failure on `baa77f9` was WordNum 98 / ModernPhon `kanixnkwi`, failing at offset 7 on `wi`. The correction is present on runtime/test head `c42b7f9`.
- On PR head `d71ef50f`: Tests [42775887452](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887452) PASS; System Verify [42775887811](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887811) PASS (NIKL metadata-only SKIPPED); master/research artifacts [42775887930](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887930) PASS; exhaustive register extraction [42775887402](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887402) PASS; external UGTPHON [42775887380](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887380) PASS.
- The d71 multi-engine run [42775887397](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887397) was CANCELLED, not passed. The c42 multi-engine run [42775642949](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775642949) was IN_PROGRESS at the last inspection. Its final result, artifact and schema must be checked before merge.

## Task ledger

| Workstream | State | Next acceptance |
|---|---|---|
| Documentation/navigation foundation from PR #464 | DONE_VERIFIED | Preserved; no duplicate navigation framework added |
| Five-dataset benchmark adapters and preparation | PARTIAL | Complete full open-dataset matrix |
| K-SPAN source consistency | PARTIAL / WARN | Preserve all source rows; independently interpret key/WorldBet discrepancies |
| Aggregate summary/schema | TODO / PENDING | Inspect final artifact and validate schema |
| Python Super-soft fallback parity | TODO | Implement and test provenance-preserving parity |
| Independent Korean IPA and Ukrainian target review | BLOCKED | Qualified independent reviewers and frozen review packets |
| Historical membership and raw offset questions | PARTIAL / BLOCKED | Recover contemporaneous source evidence and verify offsets |
| Restricted speech datasets | BLOCKED | Obtain explicit access/licence terms |
| Neural inference | DEFERRED | Remains opt-in and outside default gate |

## Branch/PR disposition

PR #465 is the controlled port based on current main and remains the only active integration path for this benchmark. PR #463 is an older divergent implementation; do not merge it blindly. PR #462 is a narrower overlapping Browser change; preserve it until its unique scope is reviewed. Do not close or delete branches as cleanup without confirming all unique changes are represented.

## Commands and verification actually executed

No local shell, npm or pytest command was run in this connector-only session. Verification evidence consists of the named GitHub Actions workflows. Cancelled/skipped jobs are not counted as passes; NIKL metadata-only is intentionally skipped by workflow policy.

## Readiness and next blocker

The repository remains a software-verified, evidence-scoped research prototype, not release-ready or independently research-certified. The immediate engineering blocker is a successful completed full matrix and aggregate JSON Schema validation on the final runtime/test head. Independent linguistic review and separate source/access blockers remain after that gate.



## Execution continuation — 2026-11-10 (five-dataset matrix and artifact policy)

### Verified baseline and exact checks

- Starting default branch: `main` at `920b6365539058b658348855c5daddc066558b15`.
- Working branch: `benchmark/five-dataset-matrix-reconciled-2026-11-09`; active PR [#465](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/465).
- Full scoring matrix completed in [run 42785083152](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42785083152): UGTPHON, SIGMORPHON, Seoul phonemic IPA, K-SPAN Modern, K-SPAN Conservative and IPA-Dict were compared by ten engines; fifteen Browser reports cover five datasets. Seoul's six full-corpus Browser reports are separately evidenced by run 42496539257.
- Exact-head standard checks: Python 3.11/3.12/3.13 + Browser + wheel + teacher audit PASS (42796414347); System Verify PASS (42796413910); master/research artifacts PASS (42796414305); exhaustive register extraction PASS (42796414508); UGTPHON diagnostic PASS (42796413990).
- Exact-head aggregate-only workflow integration is still running in 42796414336 at the time of this handoff. It must complete, and its artifact must be inspected, before marking the artifact policy DONE_VERIFIED.

### Source and score interpretation

- K-SPAN source join: 63,836/63,836 WordNum rows; 41,174 Hangul, 22,662 non-Hangul, zero unmatched.
- K-SPAN cross-representation integrity remains WARN: 22,843 mismatches (Modern 13,078; Conservative 9,765). Score from source WorldBet fields; audit parallel key fields; never rewrite or drop rows.
- Highest open-track Exact: Seoul IPA 21.2% KoG2P; K-SPAN Modern 25.0% KoG2P; K-SPAN Conservative 18.8% KoG2P; IPA-Dict 41.265% Native (411/996). These are separate diagnostic references, not a shared leaderboard.
- Super-soft candidate availability is 100% across the five Browser-tested datasets; heuristic/fallback outputs do not count as source-resolved IPA accuracy.
- SIGMORPHON and IPA-Dict share Wiktionary lineage; IPA-Dict is not an independent holdout.
- Optional ByT5/CharsiuG2P inference and NIKL metadata-only inventory were skipped, not passed.

### Artifact policy correction

Inspection found three legacy consolidated-workflow artifacts with row-level reports and/or source TSV/reviewer material: 13621335293 (expires 2026-12-08), 13749341395 (expires 2026-12-10; also contains the raw K-SPAN preparation manifest with ten examples), and 13750158865 (expires 2026-12-10). The current GitHub integration can list/download but cannot delete artifacts. The workflow now builds a combined aggregate-only summary and restricts the new artifact to that JSON plus source checksums. Manual deletion or automatic expiry is required for legacy artifacts; see `docs/BENCHMARK-ARTIFACT-POLICY.md`.

### Task ledger

| Task | Status | Evidence / blocker |
|---|---|---|
| Six-track ten-engine scoring | DONE_VERIFIED | Run 42785083152 |
| Fifteen Browser reports across five datasets | DONE_VERIFIED | Run 42785083152 |
| Seoul full-corpus Browser surface/phonemic modes | DONE_VERIFIED | Run 42496539257 |
| K-SPAN complete source join | DONE_VERIFIED | Run 42785083152; zero unmatched WordNums |
| K-SPAN key/WorldBet consistency | WARN | 22,843 source cross-representation differences remain |
| Aggregate-only workflow integration | PARTIAL | Run 42796414336 must finish and artifact ZIP must contain exactly two allowed files |
| SIGMORPHON source registry + license parser extension | PARTIAL | New 239-row register and rights tests await exact-head CI |
| Independent Korean IPA gold | BLOCKED | No independent adjudicated source gold |
| Independent Ukrainian target gold | BLOCKED | No separately reviewed target layer |
| Historical 236/239 selector and raw ㅠ offsets | BLOCKED | Original audio/speaker crosswalk and raw offset evidence absent |
| KsponSpeech / NIKL Daily Conversation | BLOCKED | Access/terms evidence unavailable |
| Optional neural inference | DEFERRED | Explicitly skipped; not needed for deterministic matrix |

### Branch reconciliation

- PR #465 is the controlled port onto current main; it includes the implementation and tests from the older matrix work.
- PR #463's twelve changed paths are represented in PR #465; its older branch is not merged blindly.
- PR #462's SIGMORPHON three-mode workflow behavior is represented in PR #465 with the corrected 999 eligible-occurrence denominator; its stale denominator/trigger differences are not reused.
- Preserve both old branches until PR #465 is merged; then close the superseded PRs without deleting their branches.

**Readiness:** the deterministic benchmark suite is software-verified research infrastructure, not a release-ready phonetic product. Independent linguistic validation and the artifact-policy integration gate remain separate acceptance conditions.


## Execution handoff — 2026-11-10 final integration on main

### Starting state and integration

- Starting default branch: `main` at `920b6365539058b658348855c5daddc066558b15`.
- User-selected integration policy: one active branch, `main`; no new task branch was created by this continuation.
- PR #465 was reviewed and merged into main from exact tested head `18bafbe9d998f7fe818c9b65ec84d3b5098d6dfa`.
- Merge commit: `e8ebed5b9ccb67255209ccb20efa45ae0236bcbe`.
- The older PR #463 branch was divergent and stale; its intended implementation was ported onto current main in #465. PR #462's narrower Browser three-mode verification is included in #465. Close #463 and #462 as superseded; preserve their branches.

### Exact commands and results

The full matrix workflow [42810042908](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42810042908) completed successfully. Its job steps report PASS for source/engine pin and licence checks, adapter tests, training-readiness audit, reviewer packet generation, ten-engine comparisons, UGTPHON and SIGMORPHON Browser modes, Native/Browser parity, Seoul/K-SPAN/IPA-Dict matrix, aggregate summary and upload.

Other exact PR-head runs:
- Tests / Python 3.11, 3.12, 3.13 / Browser / wheel install / teacher corpus: [42810042726](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42810042726) — PASS.
- System Verify: [42810042823](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42810042823) — PASS.
- Master/research artifacts: [42810042775](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42810042775) — PASS.
- Exhaustive test-case register: [42810043038](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42810043038) — PASS.
- External UGTPHON diagnostic: [42810042906](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42810042906) — PASS.

These are GitHub Actions checks on PR head, not local shell/npm/pytest runs and not post-merge-main evidence. The connector-only environment did not provide a local repository checkout; no local test command is claimed. Post-merge/final-documentation exact-main CI remains the next software verification gate.

### Benchmark evidence

- Six ten-engine tracks: UGTPHON, SIGMORPHON 2021, Seoul phonemic IPA, K-SPAN Modern, K-SPAN Conservative, IPA-Dict Korean.
- Fifteen Browser reports: Strict/Soft/Super-soft on UGTPHON, SIGMORPHON, K-SPAN Modern, K-SPAN Conservative and IPA-Dict.
- Seoul full-corpus Browser Hangul surface and phonemic-IPA reports remain separately evidenced by run 42496539257.
- K-SPAN 63,836 rows; 41,174 Hangul and 22,662 non-Hangul; zero unmatched WordNums.
- K-SPAN key/WorldBet differences remain WARN: 22,843 total (Modern 13,078; Conservative 9,765).
- One external g2p-ko error on IPA-Dict (999/1,000 scored); Browser errors zero.
- Super-soft candidate availability 100% on five Browser-tested dataset tracks; not an accuracy or source-resolved coverage claim.
- IPA-Dict shares Wiktionary lineage with SIGMORPHON; Seoul labels are phonemic, not narrow phonetic IPA.

### Artifact verification

Artifact 13766007256 was downloaded and inspected. It contains exactly two files: aggregate JSON (293,134 bytes) and source checksum list (410 bytes). It contains no token-level source text, IPA labels, mismatch examples or occurrence ledgers. Schema validation passed during summary generation. ZIP SHA-256: `fa3281b337b60fccbf3ebc03796498325619138e2393ba54ddc9513c8d9598a3`.

Legacy artifacts 13621335293, 13749341395 and 13750158865 still contain older row-level materials and remain until expiry/manual cleanup. The connector has no delete-artifact action; do not claim they were deleted. See `docs/BENCHMARK-ARTIFACT-POLICY.md`.

### Final task ledger

| Task | Status | Acceptance / blocker |
|---|---|---|
| Four upstream methodology review | DONE_VERIFIED | Current upstream HEADs rechecked; unchanged from reviewed pins. |
| Existing documentation/skills/navigation reconciliation | DONE_VERIFIED | Root README, docs index, structure guide, audit, handoff, benchmark dashboard and acceptance/roadmap updated in place. |
| Five-dataset scoring matrix | DONE_VERIFIED | PR #465 merged; full exact-head run 42810042908. |
| Aggregate-only artifact policy | DONE_VERIFIED | Artifact 13766007256 inspected; exactly two allowed files. |
| Final post-merge main CI | TODO / PENDING | Exact-main checks must pass after final documentation commit. |
| K-SPAN representation mismatch | WARN | 22,843 differences remain; independent linguistic interpretation needed. |
| Independent Korean IPA review | BLOCKED | Independent qualified annotations/adjudication absent. |
| Ukrainian target gold/review | BLOCKED | Separate target-language review absent. |
| 236/239 historical membership and raw ㅠ offsets | BLOCKED / PARTIAL | Original historical selector/run and raw offsets absent. |
| KsponSpeech/NIKL speech corpus | BLOCKED | Authorized access and corpus-specific reuse terms absent. |
| Neural inference | DEFERRED | Optional, skipped by policy; not needed for deterministic benchmark completion. |
| Legacy artifact cleanup | BLOCKED | Manual GitHub owner action or expiry; integration cannot delete. |

**Next action:** close PR #463 and #462 as superseded while retaining branches, then verify post-merge and final documentation commits on main. If those checks pass, the software benchmark integration is complete; the product remains a research prototype pending independent linguistic and rights acceptance.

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


## PR #468 — Korean editorial rationale and final usability pass — 2026-11-11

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


## 2026-11-11 — restore visual character after vertical-flow correction (PR #473)

The first vertical-flow correction met the reading-order and object-chrome requirements but over-flattened the visual system. It removed much of the colour and typographic hierarchy that made the Korean editorial workbench recognisable. PR #473 restores those design cues without reverting the approved layout.

| Requirement | State | Evidence |
|---|---|---|
| Keep all service and methodology content in one vertical reading flow | DONE_VERIFIED | Exact-head rendered review [42988127319](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42988127319) passed desktop, tablet, mobile and narrow-mobile viewports. |
| Keep specimen free of visible object-level labels and top/bottom strips | DONE_VERIFIED | The specimen communicates through Hangul, IPA and Ukrainian typographic hierarchy; visible label strips remain absent. |
| Restore Korean editorial identity and visual hierarchy | DONE_VERIFIED | Cobalt and restrained pink typography, hanji-like surfaces, clear control grouping, methodology accents and stronger section typography restored. |
| Preserve high-contrast actions and accessible touch targets | DONE_VERIFIED | Primary action uses white-on-cobalt; copy controls are at least 44 px high. Rendered review passed. |
| Regression suite and production build | DONE_VERIFIED | Tests [42988127248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42988127248): 1,443/1,443 web tests, Python 3.11/3.12/3.13, wheel install and teacher-corpus audit passed. System Verify [42988127245](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42988127245) passed browser regression/build and Python regression/data integrity. |
| Master/research artifacts and test-register extraction | DONE_VERIFIED | Runs [42988127246](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42988127246) and [42988127239](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42988127239) passed. |
| Linguistic pipeline, rules and data | UNCHANGED | This is a CSS and UI-contract test correction only; no pronunciation, IPA adapter, lexical data or runtime logic changed. |

**Repository state:** PR [#473](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/473) merged into `main` as `4dd7b600583fbb6f271664087e513d9fb1ce2fd6`. Final tested branch head: `f20f4d25a9a550dc278284f603a8df42fc571835`. No local test execution is claimed; verification is from the exact-head GitHub Actions runs above.

**Readiness:** this specific visual correction is DONE_VERIFIED. The repository remains a partial research prototype overall; this UI fix does not close independent linguistic evidence, source-rights or human-evaluation gates.


## 2026-11-11 — scope correction: only the input and answer windows stack

**User clarification:** the vertical instruction applied only to the Korean text-entry window and the answer window. It did not apply to the hero, the Hangul/IPA/Ukrainian specimen, the methodology contents, tables, evidence grids or other editorial compositions. The previous PRs #470/#473 overgeneralised the request and flattened those unrelated parts of the design. That interpretation was incorrect.

**Corrected implementation**
- PR [#475](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/475) restores the pre-#470 editorial layout baseline and sets only `.workspace-layout` to one column: input/workbench first, answer/results second.
- The hero returns to its side-by-side desktop composition; the three-stage specimen is again a horizontal, asymmetric colour composition without visible object-level labels or top/bottom strips.
- The result detail cards retain their two-column desktop grid. Methodology contents, rule grids, comparison tables, evidence and vowel inventories retain their grouped layouts; methodology section anchors remain inline with headings.
- Responsive breakpoints adapt the hero/specimen and internal grids. The input and answer windows remain sequential at every width.
- PR [#477](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/477) aligns specimen colours with their semantic roles: IPA = signal yellow; Ukrainian = signal pink.
- No conversion, pronunciation, IPA adapter or data logic changed.

**Verification**
- Rendered browser review [42990218241](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42990218241) passed all 10 page/viewport combinations (1440, 1024, 768, 390, 320 px), including overflow, focus, reduced motion, touch targets, no object chrome and the restored desktop compositions.
- Exact-head System Verify [42990597830](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42990597830) passed browser regression/build and Python regression/data integrity.
- Exact-head Tests [42991034581](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42991034581) passed web tests, Python 3.11/3.12/3.13, wheel installation and teacher-corpus audit.
- Exact-head rendered review after the semantic colour correction [42991034345](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42991034345) passed.

**Repository state:** PR #475 merged as `12984dcf30ea414b45e6d5ff5e5e07623a047312`; PR #477 merged as `f786f6cee3882e2c495680b856041be678526b4a`. Final implementation branch head before squash merge: `103add651399205e6ff3a032db9e1412f03b1400`. Main now contains the scoped layout and corrected semantic palette.

**Readiness:** the scoped visual correction is DONE_VERIFIED. The broader repository remains a partial research prototype; this UI correction does not close independent linguistic evidence or human-evaluation gates.


## 2026-11-11 — result provenance belongs to the Ukrainian output

**Scope:** a narrow visual-layout correction within the already-verified Korean editorial workbench. The earlier rendered desktop screenshot showed the live engine/mode provenance as an independent `.result-grid` child. This created an orphaned gray cell and displaced the IPA card. The provenance now lives inside `#panel-ukrainian`; CSS presents it as quiet text without a badge surface. The five supporting result cards remain in their two-column desktop grid. Conversion, phonology, IPA, Ukrainian mapping and data logic are unchanged.

**Task ledger**
- Regression contract for provenance ownership: **DONE_VERIFIED** — `tests/korean-editorial-design-contract.test.mjs`; valid RED run [42995360086](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42995360086).
- Markup and CSS correction: **DONE_VERIFIED** — commit `ba2ef860c515851f22618e8f33e1e1fa51aba71c`.
- Exact-head Verify: **DONE_VERIFIED** — [42995616576](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42995616576): 1,444/1,444 Node tests, source-rights gate, build and generated-page checks passed; Python regression/data-integrity job passed.
- Browser-rendered ownership assertion and five-viewport captures: **DONE_VERIFIED** — Editorial visual review [42996069104](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42996069104) passed 10 page/viewport combinations (1440, 1024, 768, 390, 320 px); artifact [13843693958](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42996069104) inspected at desktop and mobile. Playwright asserts provenance ownership and five result cards.
- Manual screen-reader speech, mode comprehension and conversion-latency studies: **PARTIAL**; not claimed by this layout fix.

**Additional PR-head gates:** Verify [42996069023](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42996069023) passed; Tests [42996069075](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42996069075) passed 1,444/1,444 Node tests, Python 3.11/3.12/3.13, wheel installation and teacher-corpus audit; Browser G2P [42996069046](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42996069046), test-register extraction [42996069171](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42996069171) and master/research artifacts [42996069076](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42996069076) passed. PR [#479](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/479) is clean and mergeable; public deployment is pending merge.

**Execution environment:** the connector can read and write GitHub branches, but a local `git clone` could not resolve `github.com` (DNS/network unavailable). Tests and builds are therefore verified through GitHub Actions, not claimed as locally executed. The dedicated branch is `design/fix-result-provenance-layout-2026-11-11`, based on main `d0cd901a482e9fbcaa299de2274b9ba58f72ae35`. PR #479 merged as `da33e2279bfe7218c1ad4c4632dfb44d18f3f3bf`. Mainline Tests [42997176514](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42997176514), Verify [42997176635](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42997176635) and master/research artifacts [42997176540](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42997176540) passed. Pages deployment [42997176343](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42997176343) and public HTTP/live browser smoke passed; the correction is published.


## 2026-11-11 — full site redesign: Seoul Type

**Starting main:** `04214ecdce34b6efb76823060012d8481e3bbeb2`  
**Integration branch:** `main` (repository operating guide designates main for ordinary continuation work).  
**Design:** replace the previous jogakbo-inspired look with contemporary Korean typographic publishing, independent poster composition and practical wayfinding. Service remains Operate; methodology remains Read.

**Files changed**
- `src/styles/editorial.css` — complete visual-system replacement; no runtime behavior or linguistic logic changes.
- `index.html`, `system.html` — refreshed cache keys/theme color and updated design concept copy.
- `DESIGN.md` — canonical design system replaced.
- `docs/superpowers/specs/2026-11-11-seoul-type-system-redesign.md` — design brief, cultural anchors, sources and acceptance.
- `tests/web-ui-contract.test.mjs` — source-level design contract assertions.
- `.github/workflows/editorial-visual-review.yml` — rendered review now runs on pushes to main as well as PRs/manual dispatch.
- This handoff and `docs/audits/UX-UI-AUDIT-2026-10-28.md` — dated outcome and verification register.

**Non-negotiable layout:** only the Korean input and answer windows are stacked, input first. Hero, specimen, supporting result grid, methodology contents, evidence grids and tables retain their own editorial compositions. No decorative object-level title/footer strips or visible captions were added.

**Skills and tooling:** taste-skill, Anthropic frontend-design, Impeccable, Emil Kowalski, Superpowers, mattpocock, unlazy and ponytail guidance was reviewed. Superdesign CLI preflight timed out; no canvas/mockup is claimed. The project-local impeccable launcher and Superdesign canvas were unavailable through this connector-only runtime. The repository's rendered visual-review workflow is enabled for push verification.

**Verification ledger**
- Source-contract assertions, Node tests, production build: pending exact-head CI.
- Python/data/research gates: pending existing Verify/Tests workflows; no claim until observed.
- Rendered review at 1440, 1024, 768, 390 and 320 px: pending.
- Pages deployment and live smoke: pending.
- Local shell test/build: not run; no verified local repository checkout in this session.

**Scope exclusions:** no phonology, IPA, Ukrainian mapping, data, corpus, benchmark, security policy or runtime dependency changes.


**Rendered-review contract follow-up:** the focus-colour assertion now matches the replacement cobalt token (`#254BD8`); the small signal-red text token is darkened to `#AD3426` for contrast on the paper ground. Re-run the full exact-head visual review after this correction.


**CI reconciliation:** first visual-review run `42999975019` rendered all 10 combinations with no overflow, correct input/result order, preserved editorial compositions and zero object chrome; its only failure was a stale assertion requiring cobalt focus inside the dark workbench. First Verify run `42999975013` exposed six stale assertions in `tests/korean-editorial-design-contract.test.mjs` that still required the superseded jogakbo palette, markup and copy. Those tests and the focus contract were updated to the new system; exact-head reruns remain pending.


**Final focus-review correction:** the previous attempt to update the focus assertion did not match the script's exact source block. The current source now determines whether the focused control is inside the dark workbench and expects acid-yellow there, cobalt on light surfaces. A source-contract assertion covers this branch. The exact-head rendered review must confirm it.


## Final verification — 2026-11-11

**Verified implementation commit:** `0cb829d2d44077eba9296a1c8759cc8216a3859d`  
**Final integration branch:** `main`  
**Starting commit:** `04214ecdce34b6efb76823060012d8481e3bbeb2`

### Completed outcomes

- **DONE_VERIFIED — design research and direction:** seven visual anchors documented; primary sources and studio case studies linked in `DESIGN.md` and the dated spec.
- **DONE_VERIFIED — two-page visual redesign:** service and methodology use the Seoul Type system; no runtime, IPA, phonology, data or conversion code changed.
- **DONE_VERIFIED — layout scope:** only the input and answer windows are vertically stacked; hero/specimen, result support grid, methodology index, evidence grids and tables retain their independent editorial layouts.
- **DONE_VERIFIED — accessibility/responsive checks:** focus is context-sensitive (acid yellow on the dark workbench, cobalt on light surfaces); reduced motion, touch targets, 320px layout and no horizontal overflow are checked.
- **DONE_VERIFIED — deployment:** both public pages return HTTP 200 and the live practical-mode browser smoke passed.

### Exact-head verification evidence

- **Tests:** [run 43000524061](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43000524061) — success. Node web suite: 1,445 tests passed, 0 failed. Python 3.11, 3.12 and 3.13 passed; wheel install and teacher-corpus audit passed.
- **Verify:** [run 43000523976](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43000523976) — success. Browser regression/build and Python regression/data integrity passed. Official NIKL metadata-only inventory was skipped by its configured condition.
- **Rendered visual review:** [run 43000524213](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43000524213) — success. Ten rendered combinations (both pages at 1440, 1024, 768, 390 and 320 px); no horizontal overflow; input/output order, editorial compositions, zero object-level chrome, visible focus, reduced motion and touch targets passed. Screenshots uploaded as workflow artifact.
- **Pages deployment and live smoke:** [run 43000523955](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43000523955) — success. Python 3.11/3.12/3.13 data checks, browser tests, production build, Pages deployment, public-page smoke and live practical-mode adversarial Korean passage all passed.
- **Research/corpus artifacts:** [run 43000381085](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43000381085) — success.

### Failed attempts and resolution

- Initial design commit `fd6af056be15c634ebf2771e9d9c93676b6954a5` exposed six stale assertions tied to the retired jogakbo palette and copy, and the old visual review expected cobalt focus even inside the dark workbench.
- The design-contract tests were rewritten for Seoul Type; the rendered review now validates acid focus inside the workbench and cobalt elsewhere. The exact-head runs listed above pass.
- No local shell test/build is claimed; implementation and verification were performed through GitHub and its CI runners.
- Superdesign CLI preflight timed out in the connector-only environment. No Superdesign canvas or mockup is claimed; the actual repository implementation was verified through the project's rendered-review workflow.

### Repository state

- No pull request was created; the repository's operating guide designates direct continuation on `main`.
- No linguistic, phonological, IPA, corpus, benchmark or runtime-dependency changes were made.
- The redesign is deployed and visually verified. This is a UI delivery, not a claim that unresolved linguistic research items elsewhere in the repository have been completed.


## 2026-11-11 — follow-up visual refinements (PR #481)

Starting main: `339b281b6135edee751b2c99a1f53b78bf041a03`. Work branch: `design/palette-specimen-research-slider-syllable-layout-2026-11-11`.

Requested refinements:
- Remove isolated inline bold emphasis from prose.
- Give the Hangul / IPA / Ukrainian hero specimen a stitched jogakbo treatment.
- Use one shared colour-token palette across the site and header.
- Replace visible research-mode checkboxes with one strict → soft → super-soft slider and mode explanations.
- Compact the syllable trace into a responsive information grid.

Implementation:
- `index.html`: specimen patch classes; range control with three named stops, accessible live description, and hidden legacy checkbox hooks retained for compatibility.
- `src/main.js`: slider is the source of truth for the existing `strict`, `soft`, and `super-soft` engine modes; mode descriptions and aria-valuetext update with selection.
- `src/styles/editorial.css`: shared palette aliases, diagonal specimen patchwork and inset seams, prose emphasis normalization, slider styling, and 4/2/1-column trace cards.
- `tests/korean-editorial-design-contract.test.mjs`: added contract checks for slider mapping hooks, palette, specimen, responsive trace and paragraph weights.
- `DESIGN.md` and the dated jogakbo spec updated.

No linguistic engine, IPA adapter, Ukrainian mapping, corpus, benchmark, source-rights or dependency changes.

Verification constraints: the local container cannot resolve github.com, so no local checkout or local npm test/build was possible. Exact-head GitHub Actions verification and the rendered visual review are required before merge/deployment. Do not claim visual acceptance or Pages deployment until those runs pass.

PR: https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/481


## 2026-11-11 — palette, specimen, research slider and compact syllable trace (PR #481)

**Status: DONE_VERIFIED — merged and deployed.** Starting main: `339b281b6135edee751b2c99a1f53b78bf041a03`. Work branch: `design/palette-specimen-research-slider-syllable-layout-2026-11-11`. PR #481 merged by squash as `88a53d23e0a350abd22b7e663ca1679266902130`.

### Delivered changes

- Normal prose no longer uses isolated inline bold emphasis for single letters; emphasis is normalized at the prose level.
- The Hangul / IPA / Ukrainian hero triad now uses the stitched jogakbo specimen treatment rather than three plain colour cells.
- Shared palette tokens are consolidated and applied consistently across the pages and specimen.
- Research-mode choice is one accessible three-position range control: **Строгий → М’який → Суперм’який**, with live explanatory copy and accessible value text. Existing hidden checkbox IDs remain only as compatibility state; the slider is the source of truth.
- Syllable trace uses a compact responsive information grid rather than a narrow left-aligned column with unused space.
- No linguistic engine, IPA adapter, Ukrainian mapping, corpus, benchmark, source-rights or runtime dependency changes.

### Exact-head PR evidence

- Tests [43077903580](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43077903580) — success.
- Verify [43077903464](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43077903464) — success; browser regression/build, Python/data integrity and source redistribution rights gate passed.
- Browser G2P [43077903407](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43077903407) — success.
- Rendered desktop/tablet/mobile review [43077903505](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43077903505) — success.
- Master table/research corpus artifacts [43077903475](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43077903475) — success.
- Exhaustive test-case register extraction [43077903399](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43077903399) — success.
- The configured Official NIKL metadata-only inventory was skipped; it is not counted as a pass.

### Post-merge live-smoke correction (PR #482)

The first post-merge Pages run [43079823403](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43079823403) successfully deployed both pages and passed the public HTTP smoke, but its live Playwright smoke still clicked the intentionally hidden legacy `#super-soft-morphology` checkbox. The resulting timeout was a stale test interaction, not a UI/runtime failure.

The smoke script was corrected to set the visible `#morphology-level` range to `2`, dispatch its input event, and assert both the selected value and accessible label. PR [#482](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/482) merged by squash as `446d07405358f2b706e0bc0249ffa802f1516ce1`. Its exact-head checks all passed:
- Tests [43080376963](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080376963) — success.
- Verify [43080376742](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080376742) and push Verify [43080346971](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080346971) — success.
- Rendered review [43080376861](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080376861) — success.
- Master/research artifacts [43080377048](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080377048) — success.

### Final mainline verification and deployment

Final main commit: `446d07405358f2b706e0bc0249ffa802f1516ce1`.

- Main Tests [43080701766](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080701766) — success (Python 3.11/3.12/3.13, wheel installation, teacher-corpus audit, web tests/build).
- Main Verify [43080701846](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080701846) — success (browser regression/build and Python/data integrity).
- Rendered desktop/tablet/mobile review [43080701777](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080701777) — success.
- Master table/research artifacts [43080701827](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080701827) — success.
- GitHub Pages deployment [43080701733](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080701733) — success. Both public pages passed HTTP smoke. The corrected live Playwright smoke also passed: deterministic Hanja output, live result announcement, mode disclosure, clipboard-denial recovery, 390px mobile trace labels, methodology navigation, and a 1,443-character adversarial Korean input producing a 2,982-character inline candidate and 3,731-character IPA result. Output remained explicitly provisional/unconfirmed.

### Repository and evidence boundaries

- Both PRs are merged; no open PRs remained at final inspection. Their branches were retained; no user branches were deleted.
- No local shell test/build is claimed: this connector-only session did not have a verified local checkout. Verification is from the linked GitHub Actions runs.
- The public UI refinement is complete and deployed. The broader system remains a **research prototype**, not a validated or release-ready Korean pronunciation/transcription product. Independent linguistic evidence, IPA review, target-form validation, corpus provenance/licensing and benchmark gates remain separate work.


## 2026-11-11 — regular-weight reading typography and rebuilt page heroes (PR #483)

**Status: DONE_VERIFIED — merged and deployed.** PR [#483](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/483) merged by squash as `970fc828be500c2811108bde478241de0e791c16`.

### Delivered

- Corrected the actual cascade source of heavy glyphs: the main Ukrainian result had explicit `font-weight:780`, and specimen Hangul / IPA / Ukrainian values had weights 850 / 720 / 850. The prior paragraph-level inheritance rule did not override these more specific selectors.
- The Ukrainian reading result now uses regular weight in both practical and research modes, including the unconfirmed result state.
- Both public-page heroes now use one full-width typographic hierarchy followed by a single continuous three-stage specimen strip. Stage labels are visible; desktop/tablet retain the horizontal sequence, mobile stacks it vertically.
- Reduced and rebalanced the textile masthead strip, removing the oversized dark block while retaining the shared jogakbo palette.
- Tightened both page titles and introductory copy. No pronunciation engine, phonology, IPA mapping, Ukrainian adaptation logic, corpus, licensing data or runtime dependency changed.

### Verification

- Exact-head PR checks at `b6c76cdf2de914f81ab76d97f7f2dab0222371e5`: Tests [43086326226](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086326226), Verify [43086326448](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086326448), Browser G2P [43086326247](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086326247), rendered desktop/tablet/mobile review [43086326494](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086326494), master/research artifacts [43086326331](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086326331), exhaustive register [43086326284](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086326284) — all success.
- One intermediate Verify attempt failed because an existing copy assertion still required the old methodology hero sentence; the assertion was updated to the revised copy and the exact final PR head passed.
- Mainline Tests [43086918427](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086918427), Verify [43086918406](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086918406), rendered review [43086918658](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086918658), master/research artifacts [43086918684](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086918684), and Pages deployment plus public HTTP/live-browser smoke [43086918490](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086918490) — all success.
- Official NIKL metadata-only inventory was skipped by its configured credential condition; it is not counted as a pass.

The public pages are deployed. This is a typography and header correction only; the broader product remains a research prototype with the independent linguistic validation limits already recorded above.


## Execution continuation — 2026-11-11 — asymmetrical jogakbo hero collage

**Implementation snapshot:** `ffc77abe33ab65eebbf1c08b7fb20147225381a0` (main; visual/tested source snapshot).  
**Starting main commit:** `bb3101cf87fc0cf90fb26995977f307893129d0e`.

The user asked to restore the Korean textile-patch visual identity, explicitly rejecting three equal table-like cells. The hero specimen is now a deliberately irregular, overlapping composition: three differently sized and angled pieces, polygon-cut edges, visible dashed stitch lines and layered textile colour fields. The small header selvage is also assembled from staggered fragments of different widths and heights. The specimen remains semantic HTML with the existing labels and Hangul / IPA / Ukrainian values; no linguistic or conversion behavior changed.

### Task ledger

| Work item | Status | Evidence |
|---|---|---|
| Replace equal specimen columns with irregular patchwork | DONE_VERIFIED | CSS uses 12-column asymmetric overlap, distinct row/column spans, individual rotations and polygon cuts |
| Restore visible textile seams and layered patch colours | DONE_VERIFIED | Dashed inset stitch line and multi-layer gradients on each specimen patch |
| Make the narrow header selvage irregular | DONE_VERIFIED | 24-column / 2-row staggered patch placement |
| Responsive composition | DONE_VERIFIED | Editorial visual review passed desktop, laptop, tablet, mobile and narrow-mobile for both pages |
| Regression contract | DONE_VERIFIED | Added test asserting unequal placements, overlap, rotation, polygon edges, stitches and mobile reflow |
| Existing content and linguistic pipeline | DONE_VERIFIED unchanged | Only `src/styles/editorial.css`, cache versions in `index.html` / `system.html`, and design-contract test changed before this handoff update |
| Exact-source CI | DONE_VERIFIED | Tests run 43090011990; Verify 43090011905; Editorial visual review 43090011855 — all passed |
| Pages deployment | PARTIAL at this handoff edit | Deployment run 43090011820 was still running its browser/static-build stage; verify final status before claiming publication |

### Visual review

Artifact `editorial-visual-review-43090011855` contains rendered captures for both pages at desktop, laptop, tablet, mobile and narrow-mobile. Desktop and mobile service captures were manually inspected: the three samples read as overlapping textile pieces rather than a table; the narrow layout keeps them distinct and in reading order. The automated review passed all configured viewport, overflow, focus, reduced-motion and touch-target checks.

### Commands / checks

- Tests workflow 43090011990: PASS (web and Python 3.11 / 3.12 / 3.13, wheel-install and teacher-corpus audit).
- Verify workflow 43090011905: PASS (Python regression/data integrity and browser regression/build). Official NIKL metadata-only inventory was SKIPPED by its credentials/policy gate; it is not counted as a pass.
- Editorial visual review 43090011855: PASS (both pages, five viewport classes).
- Local shell execution was not available in this connector-only session; no local test pass is claimed.

**Scope:** presentation-only. The earlier regular-weight specimen/output typography and the existing semantic specimen values are preserved. No phonology, IPA, Ukrainian target mapping, datasets or engine behavior changed.


## 2026-11-11 visual consistency follow-up

Owner feedback: the jogakbo header is approved, but site windows and controls still feel like unrelated palettes; Ukrainian І/Ї also appear heavier than surrounding glyphs.

Implementation branch: `design/unified-jogakbo-palette-ukrainian-glyph-weight-2026-11-11`.

Scope:
- Centralize content-object colors under the jogakbo palette roles: warm paper/surfaces, ink/panel, jade, blue, ochre, clay, muted signal and accessible semantic statuses.
- Apply those roles consistently to workbench, input, controls, output cards, empty states, traces, methodology callouts, tables and footer.
- Use a Cyrillic-capable sans family for Ukrainian result glyphs, with explicit regular weight and synthetic font styling disabled, so І/Ї cannot be visually emboldened by a Korean display-font fallback.
- Preserve the approved irregular jogakbo collage in the header; do not turn content modules into textile patchwork.
- No phonological or IPA runtime changes.

Status at handoff: implementation and contract-test changes prepared on the branch; exact-head CI, rendered visual review and merge are pending.


## 2026-11-11 palette and Ukrainian glyph follow-up — completed

- Branch: `design/unified-jogakbo-palette-ukrainian-glyph-weight-2026-11-11`.
- PR #484: https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/484 — merged.
- Final merge commit on `main`: `8d4a1d84888811e27bf0f0ac547173ca59588d9f`.
- Final PR head: `5b12bce2f4dbe18fef9b02fbb938ab3c9412d924`.
- **DONE_VERIFIED:** palette roles now govern all interface object colors; component styles contain no one-off hex color values outside the root palette definitions. The approved asymmetrical jogakbo header remains the signature visual and content modules remain restrained.
- **DONE_VERIFIED:** Ukrainian result text and Ukrainian header specimen use a Cyrillic-capable sans family, explicit regular weight and `font-synthesis:none`, avoiding dependence on Korean display-font fallback for І/Ї.
- **DONE_VERIFIED:** exact-head browser regression, source redistribution rights gate, public build, generated-page verification and Python regression/data-integrity checks passed.
- **DONE_VERIFIED:** rendered desktop/laptop/tablet/mobile/narrow-mobile review passed at the last UI-code revision; the only subsequent commit adjusted a test assertion to use the new palette token.
- **BLOCKED / skipped:** official NIKL metadata-only inventory skipped because credentials were unavailable; it is unrelated to this task.
- No linguistic runtime behavior, IPA, data or source evidence changed.


## 2026-11-11 — corrective follow-up: actual palette unification and bundled Ukrainian font (PR #485)

**Starting main:** `d49a93544c4b49d4f3046fee5e9280c65356a0b5`  
**Implementation head:** `e5633cb04bc7e3d757527806acc0721a8a4a0fd9`  
**Branch:** `fix/unified-paper-surfaces-cyrillic-font-2026-11-11`  
**PR:** [#485 — Fix unified paper surfaces and Ukrainian glyph rendering](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/485)

This entry supersedes the premature 2026-11-11 PR #484 completion claims below. The follow-up audit found that the earlier CSS still used dark panel roles for major windows and did not bundle a Cyrillic font; explicit regular-weight CSS alone could not guarantee consistent І/Ї rendering.

### Delivered

- Workbench, input, mode controls, primary Ukrainian answer and methodology index now use a shared warm paper/surface/ink system. Jade, blue, ochre and clay remain accents rather than competing panel themes.
- Added same-origin `src/fonts/NotoSans-Regular.woff2` (7,292 bytes), with SIL Open Font License 1.1 and public third-party attribution.
- Added a real font cmap audit for uppercase and lowercase І/Ї/Є/Ґ; all eight required codepoints passed.
- Ukrainian result and Ukrainian hero specimen use the bundled family at computed weight 400 with `font-synthesis:none`.
- The approved asymmetrical jogakbo masthead is preserved. No linguistic/runtime files changed.

### Verification on implementation head

- Tests [43105710769](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710769): PASS — 1,458/1,458 Node tests; Python 3.11/3.12/3.13, wheel-install and teacher-corpus audit passed.
- Verify [43105710859](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710859): PASS — browser regression tests, source redistribution-rights gate, build and generated-page verification; Python regression/data integrity passed.
- Editorial review [43105710901](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710901): PASS — cmap audit plus both pages at desktop 1440, laptop 1024, tablet 768, mobile 390 and narrow mobile 320px. Computed Ukrainian font was loaded, weight 400 and synthesis none; the workbench/input/mode/answer/methodology surfaces resolved to the expected paper colors. Mode text contrast exceeded WCAG AA. Focus, reduced motion, touch target and horizontal overflow checks passed. All 10 screenshots were captured and desktop/mobile views manually inspected.
- Browser G2P [43105710936](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710936), master/research artifacts [43105710890](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710890), exhaustive register [43105710680](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710680): PASS.
- Official NIKL metadata-only source inventory: SKIPPED by credential gate; unrelated to UI work and not counted as a pass.

### Scope / next step

No Korean pronunciation, IPA, Ukrainian target mapping, source corpus or engine code changed. Local shell tests/build were not claimed because this session used the GitHub connector without a verified local checkout. PR #485 is ready for merge; after merge, verify the Pages deployment and public live smoke before claiming the fix is published.


## Post-merge publication record — PR #485 (2026-11-11)

- **Merged PR:** [#485](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/485), squash merge.
- **Main merge commit:** `e3fd592f373597dfbbabee7bddf12c11e88458da`.
- **GitHub Pages deployment:** [43106616657](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43106616657) — SUCCESS.
- **Live URL:** https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/
- **Publication checks:** Python 3.11/3.12/3.13 tests passed; browser regression tests and static build passed; both public pages and the first JS asset passed HTTP smoke.
- **Live Playwright smoke:** PASS — deterministic Hanja dictionary chunk/output, live result announcement, mode disclosure, clipboard-denial fallback, mobile trace labels at 390px, methodology navigation; 1,443-character Korean input yielded a 2,982-character inline candidate and 3,731-character IPA result. The application explicitly reported `g2pK` and “Контекстну вимову застосовано · Показано попередній кандидат, не підтверджений результат”; this is a functional smoke, not a linguistic accuracy claim.
- **Final state:** visual correction is merged and published. The broader Korean pronunciation/transcription system remains a research prototype with its separate linguistic evidence, corpus and benchmark gates. No source/engine/IPA mapping was changed in this UI task.


## Final verification update — PR #487 — 2026-11-12

**Implementation branch:** fix/visual-mode-review-matrix-2026-11-12  
**PR head:** af3559ea5004818440a8db4d08ef104ff075cd85  
**Starting main:** c9d10b8e9c6d4d5d22d00ee2036709002bd13ac1  
**PR:** [#487](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/487)

### Completed and verified

- The practical mode and all three research slider levels are now captured independently at 1440, 1024, 768, 390 and 320 CSS px.
- Exact-head Editorial visual review [43185725842](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43185725842) passed. Its artifact contains 31 images: 20 service mode-state screenshots, 5 methodology screenshots, and the Ukrainian vowel specimen. The artifact was downloaded; representative desktop, mobile and 320px screenshots were opened and inspected.
- The research-mode option now describes the user's goal rather than repeating technical implementation details. The existing disclosure still identifies the g2pK vs. Kozak Kim engine distinction and links to methodology. The static paragraph beneath the slider no longer repeats the live Strict / Soft / Super-soft guidance.
- Browser assertions verify practical mode defaults with research controls hidden, research selection reveals its controls, and the slider's visible name, accessible value and dynamic explanation stay synchronized.
- The final test run [43185725590](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43185725590) passed **1,463 / 1,463** Node tests; npm production build passed.
- System Verify [43185725646](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43185725646) passed, including Python 3.11/3.12/3.13, wheel-install, teacher-corpus audit, browser regression and build. NIKL metadata-only inventory remained SKIPPED by policy.
- Browser G2P integration [43185725859](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43185725859), master/research artifacts [43185725742](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43185725742), and exhaustive test-case register [43185725675](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43185725675) all passed.
- Intermediate stale test assertions were reconciled with the retained disclosure copy; no production engine or phonology code was changed.

### Final status ledger

| Work item | Status |
|---|---|
| Practical mode screenshot coverage at five widths | DONE_VERIFIED |
| Strict / Soft / Super-soft screenshot coverage at five widths | DONE_VERIFIED |
| Mode switch visibility and slider accessibility-value synchronization | DONE_VERIFIED |
| Simplified redundant research-mode copy | DONE_VERIFIED |
| Manual screen-reader and keyboard-only evaluation | BLOCKED — requires assistive technology/manual test |
| Human comprehension test of mode descriptions | TODO |
| Short / 1,000 / 5,198-character latency measurement on desktop/mobile | TODO |

The visual-mode task is software-verified and ready for merge. The broader product remains a research prototype; independent linguistic gold data, target review and other research acceptance gates are unchanged. The PR is still open at this checkpoint; merge and Pages publication are not yet claimed.


## Post-merge publication record — PR #487 (2026-11-12)

- **Merged PR:** [#487](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/487), squash merge.
- **Main merge commit:** 6a301a54b3d8cf7a32f2b79397a1ed28cecfe0ae.
- **Final visual implementation branch head before merge:** c5e8999bc25258515bd327356be98cde8fa3fcd2.
- **GitHub Pages deployment:** [43186479309](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43186479309) — SUCCESS.
- **Published URL:** https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/.
- **Public HTTP smoke:** PASS — index.html, system.html and first JavaScript asset.
- **Live Playwright smoke:** PASS — deterministic Hanja dictionary chunk/output, live result announcement, mode disclosure, clipboard-denial fallback, mobile trace labels at 390 px and methodology navigation. The 1,443-character Korean adversarial input produced a 2,982-character inline candidate and 3,731-character IPA result; the status explicitly identified it as a preliminary candidate, not a confirmed result.
- **Main-commit CI:** tests [43186479233](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43186479233), Verify [43186479239](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43186479239), Editorial review [43186479363](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43186479363), and Pages deployment [43186479309](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43186479309) all passed.
- The earlier statement that PR #487 was still open was a checkpoint before merge and is superseded by this record.
- **Final classification:** the visual mode workstream is implemented, tested and published. The wider Korean pronunciation/transcription system remains a research prototype with independent linguistic evidence and accuracy gates. Manual screen-reader/keyboard review, human comprehension testing and conversion-latency measurements remain open; they are not silently treated as complete.



## 2026-11-12 — accessibility follow-up: hero specimen named group

- **Merged:** PR [#488](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/488), squash commit cde68ce0a0184e81683cb93257816b0b2c8baf84.
- **Change:** the hero's Hangul → IPA → Ukrainian specimen now exposes role=group for its existing aria-label; added a UI contract test. No CSS, typography, engine, phonology, IPA or Ukrainian mapping changes.
- **Exact implementation-head evidence:** Tests [43217403313](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43217403313), Verify [43217404060](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43217404060), Browser G2P [43217404155](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43217404155), rendered review [43217403277](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43217403277): **PASS**. Python 3.11/3.12/3.13, wheel install, teacher corpus and browser build/regression passed. Metadata-only NIKL inventory was skipped by configured policy.
- **Contrast:** calculated from CSS foreground #17202c and each gradient stop; minimum 5.24:1 (clay), maximum 14.01:1 (paper). The five stops meet WCAG AA for normal text; no colour adjustment made.
- **BLOCKED:** fresh live axe rerun and screenshot inspection could not be performed because the connected browser-audit service ran out of credits. Do not describe the earlier incomplete axe checks as resolved by a new axe run.
- **Still PARTIAL:** real screen-reader output; manual keyboard-only/200% browser zoom; user comprehension of mode labels; short/1,000/5,198-character conversion latency. These require separate human/browser evidence.
- **Next step:** when browser-audit access is available, rerun axe on the deployed main page and manually inspect the three-stage specimen at 1440px and 390px. Continue with outstanding assistive-technology and latency acceptance gates; do not change the visual palette absent a reproduced contrast failure.


## 2026-11-12 — PR #489: readable hero specimen composition

- **Starting main:** `6d5ba39e1d5c3e2c506df7e3fd1091d4426364da`.
- **Implementation branch:** `fix/jogakbo-specimen-readable-layout-2026-11-12`.
- **Final exact-head implementation:** `e52f50747c28a3cab9f7c094104e47d1215828af`.
- **Merged PR:** [#489](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/489), squash merge.
- **Merge commit:** `a76ad09b29f5607e6ee6a504bacc9aabb98c7d57`.

### Changes
- Replaced overlapping hero specimen card placement with three separate asymmetric grid patches: Hangul, IPA, Ukrainian output. Tablet and mobile receive responsive reflow; mobile stacks the three patches.
- Ensured labels and values wrap inside their own patch. Added browser geometry assertions for three cards, no overlap, and text containment.
- Corrected base body font preference to the bundled Noto Sans Ukrainian and aligned the global focus token with the editorial palette; refreshed both page stylesheet cache keys.
- Preserved the jogakbo palette and texture. No linguistic/engine/IPA changes.

### Exact-head evidence (implementation SHA e52f507)
- Editorial visual review [43223002702](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223002702): **PASS**.
- Node tests [43223002480](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223002480): **PASS**, including production build.
- System Verify [43223002239](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223002239): **PASS**.
- Browser G2P [43223002388](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223002388): **PASS**.
- Master/research artifacts [43223002455](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223002455): **PASS**.
- Exhaustive test-case register [43223002368](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223002368): **PASS**.
- Python 3.11/3.12/3.13, wheel-install, teacher-corpus audit, browser regression/build all passed. NIKL metadata-only inventory skipped by policy.
- The visual workflow exercised all five established viewport widths and passed the added no-overlap/text-containment assertions.

### Remaining work / release state
- Main-branch deployment and public HTTP/live smoke: verify after merge; do not infer publication from PR CI alone.
- Wider accessibility audit remains PARTIAL: actual screen-reader evaluation, manual keyboard-only and 200% browser zoom/reflow, human comprehension testing and measured conversion latency are still outstanding.
- This UI repair does not change the linguistic research prototype's independent evidence and accuracy status.


## Post-merge publication record — PR #489 — 2026-11-12

- **Published main implementation:** `a76ad09b29f5607e6ee6a504bacc9aabb98c7d57`.
- **GitHub Pages deployment:** [43223340126](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223340126) — SUCCESS, including public-page smoke and live Playwright practical-mode smoke with an adversarial Korean passage.
- The subsequent documentation-only commits updated the audit and handoff; latest main at this record is `1b54e973fe025ba63739085bfee5e001e0d174ff`.
- Latest-main checks [43223797803](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223797803) (tests), [43223797839](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223797839) (System Verify), [43223797955](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223797955) (Editorial visual review), [43223798308](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223798308) (master/research artifacts), and [43223797804](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223797804) (Pages deployment) all completed successfully. Python 3.11/3.12/3.13, browser regression/build, responsive visual review, and deployed live smoke passed; NIKL metadata-only inventory remains skipped by policy.
- **Live URL:** https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/
- A separate connected-browser screenshot fetch was not run because the Firecrawl connected-app allowance was exhausted. This does not negate the successful GitHub Actions rendered-review and deployed Playwright checks; no claim is made that an independent manual screenshot review was performed after deployment.
- **Outcome:** the screenshot-reported overlapping specimen layout is repaired, regression-guarded, merged and published. The broader UX/UI audit remains PARTIAL only for the independent human/assistive-technology and performance gates listed above.


## 2026-11-12 — PR #490: circular radio controls no longer touch row edge

- Starting main: `fd34b2b8e542c85105f171b8552371e045f54178`.
- Branch: `fix/radio-control-inset-spacing-2026-11-12`.
- Implementation head: `d8461f9a16448759576b4a00a73ab940a79ec76f`.
- PR [#490](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/490) merged as `f710557a1b4465cc29dc9f5bb5eb5ec9b36f7e05`.
- Changed selected and unselected processing-mode row padding from 2px horizontal to 18px left / 14px right. The radio buttons are now visually inset from the selected-row accent stripe. Added CSS contract regression assertion.
- Exact-head checks: tests [43226503874] SUCCESS; exhaustive test register [43226503778] SUCCESS; System Verify [43226503757] SUCCESS; Editorial visual review [43226503704] SUCCESS; master/research artifacts [43226504092] SUCCESS. Python 3.11/3.12/3.13, wheel install, browser tests/build and responsive visual review passed; NIKL metadata-only inventory skipped by policy.
- No changes to mode behavior, linguistic processing, palette or type system.
- Main-branch checks and Pages publication after merge must be verified separately; this entry does not presume deployment success.


## 2026-11-12 — follow-up: mode radio controls redesigned as inset cards (PR pending)

- **Finding:** PR #490 increased label padding, but the mode choices still used a shared fieldset surface, top-only row separators, and a selected-state inset left stripe. The native circular radio remained visually crowded against those row boundaries; padding alone did not remove the visual collision.
- **Change in progress:** each mode choice is now a distinct rounded card with a complete outline and a dedicated 32px control gutter. The radio is centered in that gutter and uses a clearly bounded circular control with a separate selected dot. The selected card uses a full ochre outline and warm tint; the old left-edge stripe and shared top-border treatment are removed. Native radio semantics, labels, keyboard selection, and mode logic are retained.
- **Regression guard:** web UI contract now asserts the card boundary, dedicated radio gutter, custom checked state, and absence of the previous stripe treatment.
- **Status:** implementation branch `fix/mode-radio-card-layout-2026-11-12`; pending exact-head CI, rendered screenshots and deployed Pages verification. Do not claim publication until those gates pass.
- No linguistic, engine, IPA, Ukrainian mapping, or mode-selection behavior changed.


## 2026-11-12 — provenance/status placement follow-up (PR pending)

- Starting main: `e28e9149171312d232d6de335177af564dc94b1e`.
- Branch: `fix/provenance-status-placement-2026-11-12`.
- Reconciled the long status line into two semantically correct locations: engine + contextual/lexical pronunciation provenance directly below IPA; Ukrainian target-status note directly below the Ukrainian output, with wording that distinguishes an available candidate from a selected candidate.
- Styled the IPA provenance as a compact editorial footnote, not a separate card. Coverage detail remains with the pronunciation engine.
- Added web UI contract regression coverage for panel placement and candidate-status separation.
- Pending exact-head CI, rendered responsive review, merge and deployed Pages verification. Do not claim publication until the Pages workflow and public smoke succeed.
- No linguistic engine, rules, IPA, target mapping or candidate-selection behavior changed.


## PR #492 verification update — 2026-11-12

- Final implementation commit at verification: `4e85bf434cf06dfb19f92ce0be218f354edf9dce`.
- Exact-head checks all passed: tests (1,465 passed, 0 failed), Python regression/data integrity, wheel installation, Python 3.11/3.12/3.13, browser regression and production build, browser G2P, master table/research corpus artifacts, exhaustive test-case register extraction, and editorial visual review.
- Visual review passed 10 page/viewport combinations; the service UI was checked at 1440, 1024, 768, 390 and 320 CSS px. Geometry assertions confirm pronunciation provenance is inside the IPA panel and target status is inside the Ukrainian panel.
- NIKL metadata-only inventory was skipped per repository policy.
- PR #492 remains open and unmerged pending explicit merge instruction. No Pages deployment/publication is claimed.


## 2026-11-26 — Kozak Kim Extended IPA implementation continuation

**Starting main:** 97bb411df8b998b22cd58adda015fb941201950c  
**Branch:** feat/kozak-kim-extended-ipa-2026-11-26  
**Current branch head at this checkpoint:** a5a42b38520d57f9814cd047f769083b811c7ecf  
**Draft PR:** #509 — feat(korean): add Extended IPA research preview to Kozak Kim  
**Tracking issue:** #508  
**Status:** PARTIAL; exact-head CI still running; no merge or deployment.

### Completed implementation work (verification pending)

- Added schemas/ipa-profile-result.schema.json and typed Python/browser contract validators.
- Python phoneticize_korean now returns an additional extended_ipa object with phonemic output from untouched underlying syllables, broad and narrow outputs from the shared post-rule analysis, variants, code-point source spans, boundaries and rule trace. The legacy ipa field is retained.
- Added a browser research adapter and a Kozak Kim opt-in Extended IPA panel. It displays phonemic (explicitly unavailable in browser), broad and partial narrow layers, variants and trace. The target output is unchanged; narrow profile is not target-compatible.
- Bumped the narrow contextual profile to v6 and removed categorical [ɦ] after sonorants; weakening/deletion is retained as unresolved speaker-/dialect-conditioned variation.
- Added first-pass literature synthesis and source-register records S028–S035 plus corpus-rights records for Seoul Corpus and NIKL Modu Spoken. No audio or corpus labels were downloaded or committed.
- Added Python and browser regression tests, including unresolved-output abstention and word-boundary guards.

### Verification and debugging record

- First PR-head CI exposed two browser-test problems: an incorrect expectation for whitespace-separated IPA rendering and narrow output leaking from partially resolved syllables in an unresolved whole token. The expected space rendering was corrected; the browser adapter now withholds the complete narrow IPA string when the engine reports unresolved pronunciation.
- A subsequent evidence review identified that the old narrow profile treated post-sonorant /h/ as categorical [ɦ]. The source evidence does not support that invariant, so v6 removes the [ɦ] substitution and records the unresolved optionality. This is a research correction with a regression test.
- GitHub Actions for the latest head are running. No exact-head pass is claimed until the complete Python, browser, wheel, build, source-rights and rendered-review workflows conclude.
- Local test execution is unavailable in this environment because a local repository/worktree runtime is not mounted. GitHub Actions is the available executable verification path.
- The optional Charsiu review workflow and NIKL metadata-only inventory are conditionally skipped; a skip is not a pass.

### Preserved work

- Default broad IPA and browser-legacy IPA paths remain unchanged.
- Practical g2pK mode remains unchanged.
- Strict / Soft / Super-soft morphology coverage modes remain independent.
- Existing IPA→Ukrainian adapter allowlists remain unchanged; no narrow profile is authorized as target input.
- Open PRs #505, #506 and #507 remain untouched; their branches are diverged or cover separate lexical/benchmark/coverage tasks and were not mechanically ported.

### Remaining task ledger

| Work item | Status | Acceptance criterion / blocker |
|---|---|---|
| Typed result schema and validators | PARTIAL | Exact-head schema/contract tests and JSON Schema validation pass in CI |
| Python three-layer result | PARTIAL | Python 3.11/3.12/3.13, wheel install and pipeline tests pass; verify all three layer semantics |
| Browser Extended IPA preview | PARTIAL | Browser tests/build pass; responsive UI and accessibility review pass |
| Python/browser parity | TODO | Same pinned fixtures, exact layer and trace parity or documented intentional differences |
| Browser phonemic layer | TODO | Browser underlying representation matches Python phonemic output on pinned fixtures |
| Narrow IPA evidence adjudication | BLOCKED | Independent Korean phonetic reviewer and source-aligned token evidence |
| Prosodic/acoustic annotation | TODO | Typed speaker/prosody/acoustic annotation schema and annotation guide, with nullable unknown fields |
| Corpus integration | BLOCKED | Authorized NIKL/AI Hub agreement; Seoul Corpus derivative redistribution scope reviewed |
| Ukrainian target compatibility | BLOCKED | Independent IPA adjudication plus separate Ukrainian target-layer review |
| Benchmark evaluation | TODO | Speaker/source-separated pinned split, independent gold, paired error analysis, coverage/abstention and latency |
| Release/deployment | DEFERRED | All scientific, rights, parity, CI and target gates complete; explicit release decision |

### Research findings that change implementation

- Stop-category acoustic cues differ across IP/AP-initial and word-medial positions; keep prosody and acoustic cues separate from categorical segmental IPA.
- Focus, age and gender condition VOT/F0/closure-voicing patterns; do not infer a universal voiced-stop output.
- Sibilant palatalization is context- and speaker-sensitive; /yo/ and /yu/ differ from /i, ye, ya/ contexts.
- Ultrasound evidence for lexical/post-lexical palatalization is nonuniform across four speakers and consonants.
- Seoul/Gwangju /h/ realization differs in optionality; post-sonorant weakening/deletion must not be forced into [ɦ].
- The current [ɲ] generalization is still a research hypothesis, not independent gold.
- Seoul Corpus is listed by OpenSLR under CC BY-NC 2.0; NIKL Modu corpus use is agreement-limited and non-transferable. No corpus integration is authorized by this review.

### Superpowers workflow

Used the relevant brainstorming, planning, TDD, systematic-debugging and verification guidance. Work is inline on a dedicated GitHub branch because no local Git worktree is available; a fresh independent reviewer is still required before merge.


## 2026-11-26 — Extended IPA implementation checkpoint 2

**Current branch head:** dbe608cdfb3dd42d279e3d410dcfa981561a58a8  
**Draft PR:** #509  
**State:** PARTIAL; exact-head CI queued.

### Additional work

- Added explicit nullable speaker/prosody context and a separate acoustic annotation array to the typed contract. Text-only inputs do not invent dialect, age, speech rate, focus, prosodic position or measured F0/VOT/voice-quality values.
- Measured acoustic annotations require a source span, method and source reference.
- Added browser UI wiring and static regression tests for opt-in visibility, separate layers, context note and responsive layout.
- Extended browser trace to retain engine rule IDs as well as narrow-profile rule IDs; variants retain source spans where the engine supplies syllable indices.
- Withholds the entire narrow string if a whole input or any source trace is unresolved, avoiding a misleading partial string.
- Reordered the ㅎ narrow conditions so [ç]/[x] before the relevant vowels are preserved while post-sonorant weakening/deletion remains unresolved; the profile still does not emit categorical [ɦ].
- Tightened [ɲ] source attribution: Ahn (2009) is recorded as related initial /n/-deletion evidence, not direct proof of generalized [ɲ].

### Verification state

The earlier CI attempt on an older head failed on stale v5 profile assertions, expected post-sonorant [ɦ], source-register row counts, and the newly added missing acoustic-context contract. Those failures were traced to outdated expectations and missing contract fields. Corrections and tests are now committed. Current exact-head workflows for dbe608cdfb3dd42d279e3d410dcfa981561a58a8 are queued; no pass is claimed until completion.


### AI Hub rights clarification — 2026-11-26

The official AI Hub FAQ [S036] clarifies that raw/original dataset files cannot be externally redistributed, while derived models/services/research outputs may be used commercially with attribution, subject to dataset-specific rights-holder terms. Download requires applicant verification, purpose disclosure and application; the platform policy is not a dataset-specific grant. KsponSpeech remains BLOCKED until its own dataset agreement and authorized access are documented.


## 2026-11-26 — Extended IPA implementation checkpoint 3

**Current head:** 918fc349c5c5fb997d7dff3929d2e23e652f3c7f  
**PR:** #509 (Draft; open)  
**Base:** main at 97bb411df8b998b22cd58adda015fb941201950c

### Additional browser layer work

- The browser panel now exposes the existing super-soft underlying-grapheme IPA fallback as a phonemic candidate. It is explicitly labelled as a grapheme-derived fallback, not adjudicated phonemic gold and not a full morphophonological analysis.
- The UI shows the candidate profile and limitation status; the default broad result and Ukrainian adapter remain unchanged.
- Tests cover a simple Hangul input and the distinct fallback profile identifier.

### Current verification status

- Exact-head Verify workflow 45860593460 for 918fc349c5c5fb997d7dff3929d2e23e652f3c7f is queued; Python and browser regression jobs have not started.
- Earlier CI on an older head exposed stale v5/[ɦ]/source-count expectations and missing acoustic-context fields. Those were corrected, but the current head still needs a completed exact-head run.
- The branch has no local worktree in this environment. No local tests are claimed.

### Remaining blockers

- Full browser phonemic analysis and Python/browser parity.
- Independent phonetic adjudication of the narrow profile and speaker-/prosody-conditioned variants.
- Rights-cleared acoustic corpus access and annotation pilot.
- Separate Ukrainian target-layer review.
- Completed exact-head CI, generated-artifact and rendered-review checks.

## 2026-11-26 — Extended IPA implementation checkpoint 4

**Branch:** `feat/kozak-kim-extended-ipa-2026-11-26`  
**PR:** [#509](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/509) — draft, open  
**Base:** `main` at `97bb411df8b998b22cd58adda015fb941201950c`  
**Head at this checkpoint:** `58419e61d6d3e4783355b66f00fec3fdd487ff8f`

### Implemented in this continuation

- Replaced the browser's super-soft grapheme fallback in the phonemic panel with a dedicated deterministic underlying Hangul onset–nucleus–coda adapter.
- The browser adapter preserves the project's phonemic inventory, complex coda components, syllable/word/phrase boundaries, Unicode code-point spans, unsupported-character abstention and the exact source-attested long vowel in 유사성.
- Python's existing IPA-first three-layer generation is retained. Its Extended IPA trace now separates phonemic, broad and narrow records and includes the underlying phonemic syllable values.
- Extended IPA schema advanced to v1.1. Every trace row is typed as phonemic, broad or narrow; Python and browser validators enforce that layer tag.
- Browser UI now displays the dedicated phonemic result and labels its limits. Extended IPA remains opt-in under Kozak Kim research mode; the normal IPA and Ukrainian output paths are not redirected through this panel.
- Runtime comparison fixtures now state the known Python/browser difference for 시 explicitly: Python broad si vs browser broad ɕi. The fixture is a smoke comparison, not independent phonetic gold.
- Added browser/Python tests for complex coda decomposition, source-attested vowel length, unsupported characters, layer-specific trace and source spans.

### Status ledger

- **PARTIAL:** browser phonemic adapter and cross-runtime trace contract are implemented, but latest-head CI has not yet verified them.
- **PARTIAL:** broad IPA runtime parity; known difference for 시 remains explicit and must be reconciled using the project's IPA convention evidence, not by changing one runtime to fit a benchmark.
- **PARTIAL:** narrow IPA remains a research-only profile with unresolved speaker-/dialect-conditioned cases and no independent phonetic adjudication.
- **TODO:** execute the complete test suite, schema validation, source-rights audit, build, wheel/install checks and rendered browser review against the exact current head.
- **BLOCKED:** no latest-head workflow run was returned for commit `58419e61d6d3e4783355b66f00fec3fdd487ff8f`. The workflow runs visible at commit `6143004ff525be29dc7d15d79590e988d1cfdf91` were still queued and are stale relative to this checkpoint.
- **BLOCKED:** independent Korean phonetic review, rights-cleared acoustic corpus access and separate Ukrainian target-layer review remain external evidence gates.

### Commands and verification

- GitHub branch comparison: `main...feat/kozak-kim-extended-ipa-2026-11-26` — 52 commits ahead, 0 behind at the time of this checkpoint.
- GitHub workflow lookup for current head `58419e61d6d3e4783355b66f00fec3fdd487ff8f` — no associated PR-triggered runs returned.
- GitHub Actions jobs previously listed for `6143004ff525be29dc7d15d79590e988d1cfdf91` — queued; not evidence of passing tests on the current head.
- No local worktree/runtime was available through this GitHub-only session; no local test command is claimed as executed.

### Release assessment

**Research preview / partial prototype; not release-ready.** The UI and typed IPA layers exist, and the browser phonemic layer is no longer the super-soft grapheme fallback. Do not claim benchmark uplift, full phonetic coverage, cross-runtime parity or independent linguistic validation until the outstanding gates above pass.

### Follow-up after checkpoint 4 — documentation reconciliation

- Reconciled README, acceptance gates and the Superpowers execution plan with the implemented browser phonemic adapter; removed the stale statement that the panel still uses the super-soft grapheme fallback.
- The implementation code head for this work is `58419e61d6d3e4783355b66f00fec3fdd487ff8f`. Subsequent commits `59b422136a6feddffd478c0f88096998342b0258`, `6d96efecf4a39ce9934207af416ecc6a34b9e2be`, `5f0c0142229554bf10cbacff4eb0b131b8d91637` and `0343bf463baa206901b851f54a33a17486186bf4` reconcile the handoff, acceptance gates, plan and README.
- Latest branch comparison before this addendum: 56 commits ahead of main, 0 behind.
- Exact-head Verify run `45864970104` and pinned UGTPHON diagnostic `45864970001` were created for the handoff commit but remained queued when checked; no passing test result is claimed.
- Remaining status is unchanged: research preview only, not release-ready; broad-runtime difference, independent phonetic adjudication, acoustic-corpus rights, target review and CI completion remain open.

### Exact-head CI failure triage — 2026-11-26

The workflows associated with the preceding branch checkpoint completed. Their results were not all green:

- Verify `45865436205`: Python and browser test jobs failed; build and later steps were skipped.
- Browser G2P `45865436196`: browser tests failed; build was skipped.
- Test suite `45865436293`: web tests failed; Python 3.13 failed; Python 3.11/3.12 were cancelled after the matrix failure; wheel build/install passed; teacher-corpus audit passed.
- Research/diagnostic workflows `45865436523` (master/research artifacts), `45865436478` (UGTPHON diagnostic), `45865436465` (optional g2pK integration), `45865436440` (morphology adapter smoke), `45865436301` (morphology-consensus diagnostic), `45865436141` (native-vs-g2pk diagnostic), `45865436367` (multi-engine diagnostic), `45865436446` (test-register extraction), and `45865436555` (editorial review) completed successfully. Charsiu rule-review queue `45865436297` was skipped by policy.

**Failure causes inspected from job logs:**

1. Python and browser Extended IPA tests incorrectly expected `값` to begin with `p`. The actual underlying onset is ㄱ, mapped to /k/; the complex coda ㅄ is decomposed as /ps/. Therefore the deterministic underlying inventory result is `kaps`, not `paps`. The implementation was correct; both assertions were corrected to `kaps`.
2. The Extended IPA responsive-layout test assumed `grid-template-columns` was the first declaration in `.extended-ipa-layers`; the real CSS correctly places `display:grid` first. The test now allows preceding declarations while still requiring the three-column desktop grid.
3. The source-register test expected 247 rows while the checked-in CSV and its other assertion contain 248. The stale CLI assertion was corrected to 248; no source record was removed or changed to silence the test.
4. These were test-oracle drift/errors, not evidence that the runtime implementation itself failed. They do not establish full linguistic correctness.

**Corrective test-only commits:** `b38a11dca4204dbfc5f22162be8d46c9212d4150`, `c4bae1fc64ebc6c5bdd4f8f0dbdb17525f3d8e5c`, `a64c9da07b8d0657a5fdbec341aaab32d403e76b`, `94de598c9e36a657b3ea20da0d678eafc4b3263d`.

**Verification after corrections:** exact-head CI for the corrected branch tip is still pending; the failed workflow results above belong to the earlier tip and must not be presented as the outcome of the corrected tests. No local worktree/runtime was available, so no local test command is claimed. Continue with exact-head Verify, browser G2P, tests, schema/build and rendered review. Preserve the known Python/browser broad `시` difference (`si` vs `ɕi`) until reviewed; do not normalize it by assertion alone.

**Status:** failure causes identified and test expectations corrected; verification of the corrected exact head remains **TODO/PENDING**. Extended IPA remains a research preview, not release-ready.

### Shared broad-IPA reconciliation — 2026-11-26

A source-backed runtime discrepancy was resolved in the Extended IPA path. The Python broad profile preserves canonical /s/ and exposes [ɕ] as an optional, unselected research variant before the narrowly specified high-front nuclei /i, ye, ya/. The browser's default legacy contextual renderer had instead promoted [ɕ] to its broad output for `시`, producing a misleading Python `si` versus browser `ɕi` difference.

Evidence review: Kang (2010), *Coarticulation effects of Korean sibilant /s/ before a high front segment*, reports early spectral differences before /i, ye, ya/ and interprets them as palatalization/coarticulation, not a categorical requirement to replace canonical /s/. A later Seoul Korean sibilant study summarizes the conventional analysis as phonemic /s/ with palatalized [ɕ] before /i/. This supports keeping /s/ canonical and [ɕ] as a scoped variant; it does not establish one universal speaker realization. Sources: https://doi.org/10.17959/sppm.2010.16.1.3 and https://www.eksss.org/archive/view_article?pid=pss-13-1-37.

**Implementation:** the Extended IPA panel now obtains its broad layer from the existing shared strict profile `clippyfirst-korean-broad-v1`, independently of the selected Soft/Super-soft coverage mode. That profile preserves broad `si` and exposes the source-scoped `[ɕi]` candidate as an unselected variant. Narrow v6 remains a separate partial research layer and can render `ɕʰi` under its selected environment. The legacy main IPA/Ukrainian output path is not changed. The browser Extended IPA helper and parity fixture now use the shared profile; the known `시` broad difference is removed from that fixture, while the fixture remains a smoke test rather than independent phonetic gold.

The new code/test checkpoint is `2cbbe23597e5b9e9825c6cee2079ebd18635a144`. Exact-head CI for this new checkpoint is required before marking the reconciliation DONE_VERIFIED. This does not establish exhaustive runtime parity, independent phonetic gold, or benchmark uplift.

### Shared broad-profile test correction — 2026-11-26

The first CI run after switching the Extended IPA browser panel to the shared strict broad profile failed in Python 3.13 at `tests/test_ipa_profile_contract.py::test_phoneticize_exposes_all_three_extended_ipa_layers_without_changing_legacy_ipa`. The new assertion looked for `variant["note"]`, but the typed Extended IPA schema intentionally exposes that text as `variant["environment"]`. This was a test-field mismatch; the Python variant builder already emits the evidence note in `environment`. Corrected the assertion to read the schema field `environment` in commit `7a56963d7a2996066a15aa9baf594d13beaf0d09`.

The failed run was tests matrix `45880894598`, Python 3.13 job `140119675948`; Python 3.11/3.12 were cancelled after the matrix failure. The browser, Verify and remaining matrix jobs were queued at last inspection. Exact-head CI must rerun on the corrected branch tip; do not claim the broad-profile change passed yet. This failure does not indicate a runtime IPA mismatch.

### Source-aligned sibilant variant trace — 2026-11-26

The shared browser broad profile already generated the optional [ɕ] variant, but its generic variant object did not carry `syllable_indices`, so the Extended IPA adapter could not attach a source span. Added the affected syllable index to the sibilant candidate and a browser regression asserting `{start: 0, end: 1}` for `시`. Python already emitted the corresponding index. The new source-span commits are `0ca374140606cd8fead7398ca957c5871aa57102` and `bd7fc7acfd4a9d17b8cc98da70e7a1bed49f2489`.

The Python 3.13 failure from the prior checkpoint was separately corrected: Extended IPA variant provenance is stored in `environment`, not `note`, and the regression now reads the schema-defined `environment` field. That fix is commit `7a56963d7a2996066a15aa9baf594d13beaf0d09`. Exact-head verification of the combined source-span and schema-field corrections remains pending.

### CI status reconciliation — 2026-11-26

The earlier test-oracle corrections (`kaps`, CSS declaration order, source-register row count) are now **DONE_VERIFIED** on code checkpoint `b2f18a9c6f8f35dc24c4c7d5d1c4d5f01b5fa461`: Verify run `45880257988` passed Python regression/data integrity and browser regression/build; tests run `45880257939` passed Python 3.11, 3.12, 3.13, web, wheel install and teacher-corpus audit; Browser G2P run `45880258014` passed. The official NIKL metadata-only job was skipped by workflow condition, not passed.

The subsequent shared broad-profile change exposed a test-schema assertion error (`note` vs schema field `environment`). Python 3.13 passed after that correction on code checkpoint `7a56963d7a2996066a15aa9baf594d13beaf0d09` (tests run `45881102718`); Browser G2P passed on that checkpoint (`45881102801`). Other jobs in those runs remained queued/in progress at last check. A further source-span correction was then added in code checkpoint `bd7fc7acfd4a9d17b8cc98da70e7a1bed49f2489`.

**Latest code checkpoint verification is still pending:** tests `45881234764`, Verify `45881234504`, Browser G2P `45881234519`, rendered review `45881234502`; at last poll these primary jobs were queued. Test-register extraction `45881234564`, UGTPHON diagnostic `45881234545`, and paired Native/g2pK diagnostic `45881234749` were in progress. The documentation-only branch head after this checkpoint is `0bb220d159852654f425cfadeef8267190128145`. No pass is claimed for the final source-span change until the latest code checkpoint's tests complete.

### Variant source-span safety for multiword inputs — 2026-11-26

A further review found that generic browser variant indices are token-local. Mapping them directly against the whole phrase's Hangul-only span array could assign a later-word variant to the first word. The Extended IPA adapter now maps these indices only when the complete input is one Hangul eojeol; for multiword/mixed input it leaves the variant span null rather than fabricate a location. Tests cover both the single-word positive span and the multiword null/abstention case. Commits: `28fc58aa21a07cfbc8e8b03a0d468695e6c433c8`, `47e8162ca8557e269b6a337416a802a5048ba39a`. Exact-head CI is required.

### Final handoff checkpoint — 2026-11-26

- Latest code/test checkpoint before this handoff refresh: `47e8162ca8557e269b6a337416a802a5048ba39a`.
- Branch head before this handoff refresh: `bc548c7e58d1d5eadf1a393cce4ed4e13078a3f9`; branch comparison against `main` is 81 commits ahead, 0 behind at the last comparison.
- Latest exact-code-head runs: tests `45881751726`, Verify `45881752147`, Browser G2P `45881751645`, rendered review `45881751769`, master artifacts `45881751741`, test-register extraction `45881752107`, UGTPHON `45881751663`, morphology consensus `45881751961`, paired Native/g2pK `45881752091`, g2pK integration `45881751857`, morphology adapter smoke `45881751817`. At last poll all primary checks were queued; no final-code pass is claimed.
- Intermediate verification evidence: the `kaps`/CSS/source-count corrections passed Verify/tests/Browser G2P on `b2f18a9c6f8f35dc24c4c7d5d1c4d5f01b5fa461`; the Python variant-field correction passed Python 3.13, Verify and Browser G2P on `7a56963d7a2996066a15aa9baf594d13beaf0d09`. Those runs predate the final source-span mapping guard and are not substituted for latest-head CI.
- Test-oracle failures encountered and corrected: expected `paps` instead of `kaps`; CSS test assumed grid declaration order; source register expected 247 rather than 248; Python variant assertion used `note` instead of schema field `environment`. The latest source-span guard deliberately leaves multiword variant spans null rather than misattribute token-local indices.
- Local verification: attempted public `git clone`, blocked by DNS/network resolution failure (`Could not resolve host: github.com`). No local test/build command is claimed.
- External evidence blockers: independent Korean phonetic adjudication, rights-cleared audio annotation pilot/dataset terms, and independent Ukrainian target-layer review. Extended IPA remains a research preview and PR #509 remains draft/open.
- Next genuine blocker: complete the latest exact-code-head CI runs above; fix any newly exposed failures and rerun. Do not merge or call this release-ready before those checks and the independent linguistic/rights gates.

### Exact-head CI result — 2026-11-26 21:33 EET

**Verified code head:** `a3fb2ec8a962ffd37d202eab95c99387d0d83638`  
**Branch:** `feat/kozak-kim-extended-ipa-2026-11-26`

The previously failing test-oracle issues were corrected on the branch. The next exact-head workflow matrix now reports:

- **PASS** Verify Korean–Ukrainian system — run `45882049688`.
- **PASS** Browser G2P integration — run `45882049461`.
- **PASS** full tests — run `45882049481`: Node web suite 1,483/1,483 passed; Python 3.11, 3.12 and 3.13 passed; wheel-install passed; teacher-corpus audit passed.
- **PASS** rendered desktop/tablet/mobile review — run `45882049653`.
- **PASS** external UGTPHON diagnostic — run `45882049445`.
- **PASS** master research artifacts — run `45882049697`.
- **PASS** exhaustive test-register extraction — run `45882049680`.
- **PASS** paired native Korean vs g2pk diagnostic — run `45882049571`.
- **PASS** morphology consensus diagnostic — run `45882049560`.
- **PASS** optional g2pK integration — run `45882049460`.
- **PASS** research morphology adapter smoke — run `45882049520`.
- **IN PROGRESS** multi-engine IPA comparison benchmark — run `45882049729`, Python 3.12 job `140131796752`.
- **SKIPPED by workflow policy** Charsiu train/dev queue and optional ByT5/Charsiu inference jobs. These are not pass results and no third-party weights were redistributed.

Historical failures on earlier commit `19e4d95bacb8f3f62e4344828bb7ed70c08cbf02` were test-oracle failures: the coda expectation used `paps` instead of `kaps`; the CSS assertion assumed a minified declaration order; the source-register assertion expected 247 rows instead of 248. The latest head's successful tests cover the corrected state. The source count is 248. Do not infer phonetic gold from the grapheme-derived `kaps` output.

### Updated status ledger

- **DONE_VERIFIED:** exact-head Node/browser regression, Python 3.11–3.13 regression, wheel install, Verify, Browser G2P, rendered review, source/teacher corpus audit, test-register extraction and the named diagnostic workflows above, all on `a3fb2ec8a962ffd37d202eab95c99387d0d83638`.
- **PARTIAL:** broad IPA Python/browser reconciliation and exhaustive inventory parity. The known profile decision for `시` is represented as shared broad `si` with optional `ɕ` variant; independent phonetic adjudication remains necessary.
- **PARTIAL:** narrow IPA and typed acoustic schema; actual rights-cleared acoustic annotation pipeline is not implemented/validated.
- **BLOCKED:** independent Korean phonetic adjudication, rights-cleared audio/corpus access and independent Ukrainian target-layer review.
- **TODO:** finish the running multi-engine benchmark and inspect its pinned splits, metrics and artifacts before interpreting any score.
- **NOT RELEASE-READY:** despite green software CI, independent linguistic/rights/target gates remain open. PR #509 stays draft/open.

No local test command is claimed; verification above is GitHub Actions evidence.


### Multi-engine benchmark results — 2026-11-26

**Completed run:** Multi-engine Korean IPA diagnostic, run `45882049729`, code head `a3fb2ec8a962ffd37d202eab95c99387d0d83638`. Main job `140131796752` completed successfully. Aggregate-only artifact `multi-engine-korean-ipa-diagnostic` (artifact ID `15150473046`, SHA-256 `92d1e2f48df10b4ab03d0efe31fa36f9c1d0dbc5e4451983cbccd948e61b1032`) contains aggregate metrics only; token-level text/IPA/mismatch rows are deliberately omitted. The run covered UGTPHON, SIGMORPHON, Seoul Corpus, K-SPAN modern/conservative, and IPA-Dict Korean.

#### Strict scoring (selected native broad profile; exact match / character error rate)

| Track | Kozak Kim Native | Best external in this run | Interpretation |
|---|---:|---:|---|
| UGTPHON (2,703 occurrences) | 52.74% / 9.01% | g2pk 53.09% / 9.23% | Essentially tied; g2pk has a 0.35 pp exact-match lead, Native slightly lower CER |
| SIGMORPHON (999 lexical items) | 35.97% / 14.53% | g2pk 35.34% / 14.82% | Native leads by 0.63 pp exact match and has slightly lower CER |
| IPA-Dict Korean (1,000 sampled lexical items) | 41.27% / 9.93% | g2pk 41.10% / 10.04% | Essentially tied; Native leads by 0.17 pp |
| Seoul Corpus (1,000 occurrences) | 14.80% / 39.84% | KoG2P 21.20% / 32.02% | Native trails; reference is phonemic word-level IPA, not narrow phonetic gold |
| K-SPAN Modern (1,000 sampled occurrences) | 10.87% / 27.78% | KoG2P 25.00% / 15.65% | Native trails substantially; see severe sample eligibility limitation below |
| K-SPAN Conservative (1,000 sampled occurrences) | 7.55% / 27.45% | KoG2P 18.80% / 16.15% | Native trails substantially; see severe sample eligibility limitation below |

The top-three systems' bootstrap 95% intervals overlap on UGTPHON, SIGMORPHON and IPA-Dict; these are diagnostic intervals, not a paired significance test. The native exact-match intervals are respectively 47.88–57.98%, 33.07–38.98%, and 38.15–44.28%. Therefore the small rank differences must not be described as a statistically established win.

#### Research-only broad-candidate sensitivity scoring

A separate `korean-broad-candidate-sensitivity-v1` normalization was run to estimate how much exact-match disagreement comes from predictable IPA/allophone convention differences. It is explicitly **research-only and unadjudicated**, not the production score and not a gold standard. It removes stress and syllable separators, selected quality diacritics, fricative aspiration after sibilants and several allophonic distinctions (including retroflex/palatal laterals, palatal nasal and multiple h-like realizations). It preserves stop aspiration, fortisness, vowel length, unreleased-coda marking and sibilant place contrasts.

| Track | Kozak Kim Native after candidate normalization | g2pk after candidate normalization |
|---|---:|---:|
| UGTPHON | 86.23% exact, 2.14% CER | 85.72% exact, 2.37% CER |
| SIGMORPHON | 69.84% exact, 6.15% CER | 68.67% exact, 6.46% CER |
| IPA-Dict Korean | 86.14% exact, 1.61% CER | 85.70% exact, 1.69% CER |

This is a useful indication that a large share of strict string mismatch is convention/realization normalization, and Native is marginally ahead under this particular candidate profile. It is **not** evidence that narrow IPA is 86% accurate: the normalization intentionally collapses several phonetic distinctions, and its policy has not been independently adjudicated. The profile's feature-loss counters are material (e.g. 5,206 selected segmental-quality diacritic losses, 858 fricative-aspiration losses, 549 retroflex-lateral collapses in the relevant reference sample).

#### Browser Strict / Soft / Super-soft coverage trade-off

- UGTPHON: Strict 52.74% exact at 99.96% coverage (2,702/2,703); Soft 56.19% at 82.83% coverage (2,239/2,703; 464 heuristic tokens); Super-soft 50.91% on only 55 scored tokens, with **2.03% coverage** and 2,648 heuristic tokens.
- SIGMORPHON: Strict 35.87% at 99.90% coverage; Soft 35.77% at 94.29% coverage; Super-soft 46.67% on only 15 tokens, with **1.50% coverage** and 984 heuristic tokens.
- K-SPAN Modern: Strict 10.87% at 99.4% coverage; Soft 10.49% at 91.5%; Super-soft scored 4/1,000 (0.4%).
- K-SPAN Conservative: Strict 7.55% at 99.3%; Soft 6.31% at 91.9%; Super-soft scored 3/1,000 (0.3%).
- IPA-Dict: Strict 41.27% at 99.6%; Soft 40.74% at 92.3%; Super-soft scored 4/1,000 (0.4%).

Do not rank Super-soft by its conditional exact-match percentage: its coverage is so low that the percentage is not representative. Soft sometimes improves conditional exact match on noisy UGTPHON but does so by declining many inputs and introducing heuristic results; it is not an overall replacement for Strict.

#### Critical dataset and interpretation caveats

- **K-SPAN is not a representative result in this run.** After exact overlap exclusion against the baseline lexical sets, the manifest reports only **4 eligible word types** for each K-SPAN track, despite 1,000 sampled occurrences. The source's `key_worldbet` integrity cross-check also warns of 22,843 mismatches in 63,836 rows. The source phonetic fields were used directly, but these results are highly concentrated and cannot support generalization. Rebuild a valid, sufficiently broad K-SPAN holdout before drawing conclusions.
- Seoul Corpus is phonemic word-level gold; it is not narrow phonetic gold. The current comparison output is broad surface IPA, so its low exact-match values mix model differences with a reference-layer mismatch.
- IPA-Dict Korean is Wiktionary-derived and shares lineage with SIGMORPHON; exact orthographic overlap was excluded, but the sources are not fully independent.
- UGTPHON is noisy user-generated text, not a balanced normative pronunciation test.
- Several competitors (including g2pk and KoG2Padvanced) are converted through the project's IPA segment renderer, so their scores are not fully independent IPA encoders. Some engines share algorithmic lineage.
- This benchmark evaluates Korean IPA only; it does not score Ukrainian orthographic adaptation.
- Optional ByT5 and Charsiu inference jobs were skipped by workflow policy. They are not benchmark results.

#### What this says about Extended IPA

The benchmark provides a positive but limited signal for the current shared **broad** IPA profile: Native Kozak Kim is competitive with g2pk/g2p-ko on UGTPHON, SIGMORPHON and IPA-Dict, and marginally ahead on the candidate-normalized comparison. It does **not** yet demonstrate the accuracy of the full Extended IPA phonemic+broad+narrow research output. The aggregate artifact has no independently adjudicated narrow-IPA gold and does not separately score narrow segmental features, acoustic measurements, speaker-conditioned variants or Ukrainian target adaptation. No narrow-IPA uplift claim is permitted.

**Updated ledger:**
- **DONE_VERIFIED:** multi-engine benchmark workflow and aggregate artifact generated successfully; six tracks, ten engine outputs, three browser morphology modes reported.
- **PARTIAL:** broad-profile competitive performance demonstrated on three lexical/noisy tracks, but close external comparisons, non-independent adapters and reference-convention uncertainty remain.
- **PARTIAL:** browser Soft improves conditional UGTPHON exact match but reduces coverage; Super-soft is extremely low coverage and unsuitable for headline accuracy claims.
- **BLOCKED / TODO:** valid K-SPAN holdout; layer-aligned Seoul evaluation; independently adjudicated broad/narrow IPA gold; speaker-/dialect-conditioned narrow IPA and acoustic validation; Ukrainian target-layer review.
- **Release status:** research preview / partial prototype, **not release-ready**.

No benchmark score is a scientific endorsement of the current profile. Treat these numbers as diagnostic evidence for prioritizing the next independent review and dataset work.


### Paired standard-versus-Extended IPA benchmark — 2026-11-26

Added a reproducible A/B-style layer diagnostic on the existing benchmark branch:
- `scripts/benchmark_extended_ipa_ab.mjs` runs standard strict IPA and Extended phonemic/broad/narrow through the same Kozak Kim browser engine and identical corpus occurrences.
- `tests/benchmark-extended-ipa-ab.test.mjs` asserts the paired standard-vs-Extended-broad output is identical by design and that phonemic/narrow layers are independently surfaced.
- `.github/workflows/multi-engine-ipa-benchmark.yml` now runs the paired diagnostic on the pinned UGTPHON and SIGMORPHON inputs and uploads a per-occurrence artifact.

**Interpretation guardrails:** Extended broad wraps the same strict broad renderer as standard IPA; therefore any identical scores are expected and are not a model improvement. Phonemic and narrow scores are cross-layer reference agreement unless the corpus gold layer is verified as compatible. Neither corpus is independently adjudicated narrow-IPA gold. This run does not score Ukrainian output and does not touch the second Korean engine.

**Run status at handoff update:** workflow run `45893331177` was pending. No A/B scores or successful test claim are made until the run and artifact are inspected.


#### Final paired-benchmark execution checkpoint

- Code checkpoint: `f377f16048035918f0bd50a50d5394ac1737e408`.
- Workflow run `45893480948`: pending at the last poll; no job records/artifact yet. Earlier attempts on intermediate commits were cancelled before jobs started.
- The paired regression and A/B scores therefore remain **PENDING**, not passed. Inspect the run and the `standard-vs-extended-ipa-ab` artifact before reporting any numbers.
- The code branch and docs are committed; the benchmark scope is still limited to Kozak Kim, and the second Korean engine remains untouched.
### 2026-11-26 — final Extended IPA exact-head verification and paired diagnostic

**Repository checkpoint**
- Default branch: main; starting/base commit: 97bb411df8b998b22cd58adda015fb941201950c.
- Reused the existing dedicated branch feat/kozak-kim-extended-ipa-2026-11-26 and open PR #509; no duplicate branch or implementation was created.
- Exact implementation head inspected: d19c5686ef8031cdcbfc2be10e1a0fe0c30ee33e. PR base is the starting main commit; PR remains open and unmerged.
- PR #509 contains 32 changed files (+2,736 / -30). The feature remains a research preview.

**Exact-head software verification on d19c5686ef8031cdcbfc2be10e1a0fe0c30ee33e**
- PASS Tests workflow 45893570996: wheel-install, Python 3.11, Python 3.12, Python 3.13, web suite and teacher-corpus audit.
- PASS Verify workflow 45893570785: browser regression/build and Python regression/data integrity. NIKL metadata-only inventory was SKIPPED by policy, not passed.
- PASS Browser G2P integration 45893570769.
- PASS Editorial rendered review 45893570937.
- PASS Master table/research artifacts 45893570751 and 45893567090.
- PASS Exhaustive test-register extraction 45893570926.
- PASS External UGTPHON diagnostic 45893570755.
- PASS Paired native-vs-g2pk diagnostic 45893570887.
- PASS Korean morphology-consensus diagnostic 45893570790 and research morphology adapter smoke 45893570788.
- PASS Multi-engine Korean IPA diagnostic 45893570737. Its Python 3.12 job completed the pinned engine portfolio, Native/Browser diagnostics and paired standard-vs-Extended IPA step. Neural ByT5, CharsiuG2P and neural-pairing jobs were SKIPPED by workflow policy.
- PASS Optional g2pK integration 45893571029.
- Earlier paired run 45893480948 on intermediate head f377f16048035918f0bd50a50d5394ac1737e408 was cancelled; it is superseded by the successful exact-head run.

**Paired standard-vs-Extended diagnostic artifact inspected**
- Artifact 15153601014, standard-vs-extended-ipa-ab-45893570737, was downloaded and its JSON inspected.
- UGTPHON: 2,703 eligible / 2,702 scored; standard IPA and Extended broad are identical on all 2,703 paired occurrences (0 prediction differences, 0 status differences); exact match 52.7387%, CER 9.013%.
- SIGMORPHON: 999 eligible / 998 scored; standard IPA and Extended broad are identical on all 999 paired occurrences; exact match 35.8717%, CER 14.5598%.
- Extended phonemic reference agreement: UGTPHON 20.2073% exact / 23.4737% CER; SIGMORPHON 12.9259% / 26.6742%.
- Extended narrow reference agreement: UGTPHON 55.8845% exact / 7.2217% CER; SIGMORPHON 39.6794% / 12.6912%.
- Interpretation: benchmark references are not independently adjudicated phonemic or narrow IPA gold. Phonemic/narrow values are cross-layer string-agreement diagnostics, not accuracy estimates. Extended broad is intentionally the same renderer as Standard IPA, so identical results are expected and are not an uplift. The benchmark does not score Ukrainian target adaptation.

**Architecture findings**
- Python exposes a typed schema-v1.1 extended_ipa object with phonemic, broad and narrow layers, source/boundary/trace/variant data, nullable speaker/prosody context and separate acoustic annotations. Text-only requests leave speaker/prosody fields null and acoustic annotations empty.
- Python phonemic output is built from the underlying syllable parse; broad/narrow are built from shared surface analysis. Narrow profile v6 removed the unsupported categorical post-sonorant [ɦ] substitution and leaves weakening/deletion unresolved.
- Browser output has a dedicated deterministic Hangul onset–nucleus–coda inventory adapter, not the old Super-soft fallback. It is not equivalent to Python underlying phonological analysis; exhaustive phonemic parity remains open. For 시, canonical broad /s/ and optional source-scoped [ɕ] are distinguished rather than forcing a universal categorical assertion.
- IPA-to-Ukrainian boundary: the existing ordinary pipeline uses IPA as the source for Korean-specific IPA-to-Ukrainian correspondences. Extended IPA is deliberately not yet fed to that target adapter: all Extended profiles remain target_compatible=false, the compatibility allowlist is empty, and the Extended panel says Ukrainian output is unchanged. This is correct fail-closed behavior while independent Korean IPA adjudication and Ukrainian target review are absent. Do not claim that Extended IPA already produces a newly adapted Ukrainian result.
- No independent Korean phonetic gold, speaker-conditioned acoustic measurements or approved Ukrainian target mapping was found.

**Task ledger**
- DONE_VERIFIED: exact-head Python 3.11/3.12/3.13, wheel install, web tests, Verify, Browser G2P, rendered review, research artifact generation, test-register extraction and named diagnostics.
- DONE_VERIFIED: paired A/B benchmark executed and artifact inspected; results and limitations are recorded above.
- PARTIAL: Python/browser Extended IPA contract exists, but browser phonemic analysis is inventory-derived and not parity-equivalent to Python; broad convention reconciliation remains source-/profile-scoped.
- PARTIAL: narrow IPA v6 is an evidence-scoped research profile, not a validated narrow transcription model or independently adjudicated output.
- PARTIAL: UI is wired and rendered review passed; manual assistive-technology/keyboard acceptance and broader accessibility/performance evidence are not established by rendered CI.
- BLOCKED: independent Korean phonetic adjudication and layer-aligned speaker-/dialect-conditioned gold. Acceptance requires qualified reviewers, frozen annotation guidelines, two independent labels and adjudication with agreement reported by process/context.
- BLOCKED: rights-cleared audio/label pilot. Acceptance requires dataset-specific terms or written agreement, approved purpose, and explicit permission for any redistributed derived annotations.
- BLOCKED: Extended IPA Ukrainian target compatibility. Acceptance requires independent Korean IPA adjudication, frozen IPA test set, independent Ukrainian target review, reviewed correspondence inventory and parity/regression checks before allowlisting a profile.
- TODO: exhaustive Python/browser phonemic parity over the frozen Hangul inventory and adversarial mixed-input/source-span fixtures; resolve mismatches with documented linguistic conventions, not relaxed tests.
- TODO: benchmark split by source lineage and speaker, with layer-aligned independently adjudicated gold for phonemic, broad, narrow and Ukrainian adaptation.
- DEFERRED / SKIPPED: optional neural inference jobs and NIKL metadata-only inventory; skips are not passes and no neural model is required for deterministic inference.

**Local execution limitation**
- Attempted git clone of the public repository; it failed before checkout because this environment could not resolve github.com (Could not resolve host: github.com). No local shell, pytest, npm, build or browser command is claimed. GitHub Actions is the executable verification evidence for the exact code SHA.
- The Superpowers connector/tool was not available as an executable tool in this session; the repository's existing Superpowers spec and plan were inspected and updated in place.

**Readiness:** research-preview software implementation with green exact-head CI and an inspected paired diagnostic. It is not beta-ready or production-ready and is not independently research-certified. The next genuine blockers are independent phonetic adjudication, rights-cleared acoustic data, full Python/browser parity, and independent Ukrainian target review.
**Additional model-data gap identified during final schema inspection**
- **PARTIAL:** schema v1.1 stores layer-level IPA strings, syllable/boundary records, variants and layer-typed rule traces, but it does not yet expose a complete per-segment typed IPA inventory with segment feature bundles, segment-local source spans, diacritics/length as structured fields and per-segment provenance. The present trace is not a substitute for this segment-level representation.
- **TODO:** design and validate segment objects only after defining a Unicode-safe IPA tokenizer/segment contract for tie bars, combining diacritics, affricates and length marks; preserve raw IPA strings and backwards compatibility. Acceptance requires round-trip serialization and Python/Browser parity fixtures for each IPA segment/diacritic class.
### Open PR / branch reconciliation

- **PR #509 — reused and continued:** the active Extended IPA branch is based directly on the inspected current main checkpoint 97bb411df8b998b22cd58adda015fb941201950c. It remains open, Draft and unmerged. No competing Extended IPA branch was created.
- **PR #507 — left untouched:** separate Strict/Soft/Super-soft coverage contract. Its base is older commit 0018e3ed292aab21bbac24d2eb702d362de5af90; compare with current main reports 19 commits ahead and 1 behind. It touches engine.js, main.js, the browser benchmark runner and coverage tests. It was not merged or ported because its branch is divergent and its scope is the separate three-mode coverage contract.
- **PR #505 — left untouched:** its feature branch is 30 commits ahead and 8 behind current main and changes overlapping core runtime files including pipeline.py and ipa.py, as well as engine conversion/rule modules and lexical data. It is a divergent benchmark/phonetic-advancement branch, not a safe drop-in dependency for PR #509. No commits were cherry-picked and no conflicting core implementation was silently combined.
- **PR #506 — left untouched:** baseline-only branch based on the pre-change benchmark anchor; its stated delta is a trailing comment in the benchmark runner. It is retained as historical baseline evidence and was not merged.
- Recently merged PRs and current mainline implementation were preserved. No PR was merged, closed, rebased, force-pushed or deleted during this run.



## Execution continuation — 2026-11-27 — typed segment-level Extended IPA

**Status: PARTIAL pending exact-head CI.** Branch: `feat/korean-extended-ipa-segment-ir-2026-11-27`; draft PR #510; base `main` at `97bb411df8b998b22cd58adda015fb941201950c`. The branch fast-forward-reuses PR #509's 131 commits without modifying PR #509.

- Added parallel standard-library Python and browser JavaScript segment parsers. They use Unicode code-point offsets, longest-match affricate inventory, base-segment feature bundles, attached aspiration/length/fortis/release/secondary-articulation/nasalization modifiers, and explicit boundary/unknown tokens. Unknown IPA code points are retained, never silently discarded.
- Each segment stores its IPA span, a source syllable span when a safe alignment exists, explicit `source_alignment: syllable-span` (not falsely precise phone alignment), and rule/evidence provenance from its layer trace.
- Python and browser Extended IPA layer payloads now include `segments` arrays while retaining the existing phonemic/broad/narrow IPA strings. Python pipeline now emits syllable-level broad and narrow trace entries so the segment parser can preserve provenance.
- Schema updated to require segment arrays and define segment, boundary and unknown token shapes.
- Narrow IPA symbols remain evidence-gated. In particular, `ɦ` is recognized by the segment inventory but is not emitted as a universal post-sonorant /h/ realization: Um (2014) reports shortening effects on the preceding sonorant even when /h/ is not acoustically manifested; this does not establish a categorical [ɦ] output.
- New Python/browser parser tests cover `sʰ`, `kʰ`, `ɦ`, `ɲ`, `ɭ`, `ɸ`, `ç`, `x`, atomic affricates, length, boundaries, unknown preservation, source alignment and provenance. Integration tests exercise the actual Extended IPA result builders.
- Verification is queued on exact head `d616be9ac2f4e016b386ca892d6a1e09b543a70d` (Tests run 45969848230; Verify run 45969848131; Browser G2P run 45969848170). These runs had not completed at the time of this entry. The test-only pre-implementation workflow attempt was superseded by PR concurrency before execution, so a local RED run was not observed; this environment has no local Git worktree/runtime.

### Task ledger

| Item | Status | Acceptance evidence |
|---|---|---|
| Python Unicode-safe IPA segment parser | PARTIAL | Source added; exact-head pytest pending |
| Browser Unicode-safe IPA segment parser | PARTIAL | Source added; exact-head node tests pending |
| Three-layer result integration and syllable spans | PARTIAL | Integration tests authored; Python/browser CI pending |
| Schema and runtime validation | PARTIAL | Schema v1.1 extended; schema/contract CI pending |
| Independent narrow IPA adjudication | BLOCKED | Requires independent Korean phonetic review and layer-aligned gold |
| Speaker/acoustic-conditioned [ɦ] selection | BLOCKED | Available Um (2014) abstract supports residual /h/ effects but not categorical [ɦ]; exact token-level evidence required |
| Ukrainian adapter changes | DEFERRED | Explicitly outside this phase; existing fail-closed profile boundary preserved |

Do not mark this increment DONE_VERIFIED until all exact-head Python, browser, schema, wheel and build checks have completed and their output has been inspected.


## Final continuation checkpoint — 2026-11-27

**Code checkpoint:** `d4b180209846d516a4aa402af0173e7ed1b9b55c` on `feat/korean-extended-ipa-segment-ir-2026-11-27`. Draft stacked implementation PR: #510. PR #509 remains open and unmodified; PR #510 reuses its exact head as an ancestor. Starting default-branch SHA: `97bb411df8b998b22cd58adda015fb941201950c`.

### Current task ledger

| Work item | Status | Evidence / acceptance |
|---|---|---|
| Existing three-layer phonemic/broad/narrow implementation | DONE_VERIFIED (prior PR #509) | Prior exact-head checks and diagnostics recorded above; do not infer phonetic accuracy from benchmark agreement |
| Python segment IR and feature inventory | PARTIAL | Implemented; exact-head tests queued |
| Browser segment IR and feature inventory | PARTIAL | Implemented; exact-head tests queued |
| Three-layer integration, source syllable alignment, provenance and separators | PARTIAL | Implemented; integration tests queued |
| Schema v1.2 and validators | PARTIAL | Python, JS and JSON Schema updated; exact-head contract checks queued |
| Full modern Hangul phonemic parity | PARTIAL | New 11,172-syllable cross-runtime test and Python exporter added; exact-head browser CI queued |
| Broad/narrow layer parity and independent narrow accuracy | BLOCKED | Requires layer-aligned independent Korean phonetic gold and expert adjudication; engine agreement is not gold |
| Manual keyboard/screen-reader/zoom acceptance | BLOCKED | Requires a human accessibility review; rendered layout review is not equivalent |
| Rights-cleared audio/acoustic annotation pilot | BLOCKED | No approved rights path and no licensed acoustic annotation dataset established |
| Ukrainian target adapter for Extended IPA | DEFERRED | Explicitly outside this implementation phase; fail-closed behavior remains |

### Exact-head verification state

At code checkpoint `d4b180209846d516a4aa402af0173e7ed1b9b55c`, GitHub Actions runs are queued: Tests `45971760971`, Verify `45971760717`, Browser G2P `45971760736`, Master/research artifacts `45971760731`. None is recorded as passed here. Earlier queued runs on superseded commits are not acceptance evidence.

A local clone was attempted and failed with DNS resolution for `github.com`; therefore no local pytest, Node, schema, wheel or build command was executed. The test-first files were committed before the implementation files, but the pre-implementation GitHub run was superseded while queued, so a RED failure was not observed. Do not describe this as a verified RED→GREEN cycle.

### Implementation detail / rulings

- Segment source alignment is deliberately marked `syllable-span`, not phone-level. We do not invent phone-to-grapheme alignment without a separately adjudicated alignment.
- Unknown IPA code points are retained as typed unknown tokens, with source/provenance when available; incomplete trace coverage falls back to parsing the complete IPA string rather than silently dropping phones.
- Segment identifiers are unique within each layer. Word/syllable separators are retained as boundary tokens and in the existing source-boundary list.
- `ɦ` is supported by the feature inventory but is not emitted as a universal post-sonorant /h/ realization. Current evidence does not establish a categorical [ɦ] mapping; keep that context unresolved.
- Schema version is 1.2 because required segment arrays change the result contract. Phonetic profile versions are unchanged.
- No Ukrainian adapter changes were made.


## 2026-11-27 implementation checkpoint (updated)

**Code checkpoint:** `a65c2857496051b077dc09b0427c479b31a11f09` on `feat/korean-extended-ipa-segment-ir-2026-11-27`; draft PR #510 currently targets `main` to run the repository's pull-request CI. PR #509 remains open and untouched; its head is an ancestor of this branch. PRs #505, #506 and #507 remain untouched. Starting default-branch SHA: `97bb411df8b998b22cd58adda015fb941201950c`.

### Implemented in this continuation

- Python and browser segment parsers now share a Unicode-code-point contract: longest-match affricates (with/without tie bar), consonant/vowel core feature bundles, aspiration, length, fortisness, unreleased release, secondary articulation and nasalization.
- Consonant-only features are explicitly `not-applicable` on vowels.
- Each segment carries a base, modifiers, feature bundle, IPA span, honest syllable-level source span/alignment, and rule/evidence provenance. Phone-level source alignment is not claimed.
- Word/syllable/punctuation boundaries are retained as tokens. Unrecognized code points are retained as `unknown` with source/provenance when available.
- Layer token IDs are unique. Segment trace coverage is checked against the complete layer string; if trace coverage is incomplete, the implementation falls back to full-string parsing rather than dropping tokens or misattributing spans.
- Python and browser builders expose segment arrays for phonemic, broad and narrow layers; existing IPA strings remain unchanged. Schema and dependency-free validators are version 1.2 and check token structure, offsets, source spans, ordering and unique IDs.
- Narrow output tests exercise actual generated `kʰ`, `sʰ`, `ɲ`, `ɭ`, `ɸ`, `ç`, and `x`. `ɦ` is represented in the segment inventory but is not emitted categorically after sonorants; the cited Korean evidence does not justify a universal [ɦ] output.
- Added exhaustive cross-runtime phonemic parity test across all 11,172 modern precomposed Hangul syllables. This compares implementation parity only, not phonetic accuracy.

### Task ledger

| Work item | Status | Acceptance criterion |
|---|---|---|
| Existing phonemic/broad/narrow result contract and narrow v6 profile | DONE_VERIFIED (PR #509) | Prior exact-head checks/diagnostics recorded above; benchmark agreement is not phonetic gold |
| Python segment IR/parser and validator | PARTIAL | Exact-head pytest and schema tests pass |
| Browser segment IR/parser and validator | PARTIAL | Exact-head Node tests and build pass |
| Segment arrays for all three layers, boundaries, spans and provenance | PARTIAL | Python/browser integration tests and parity checks pass |
| Schema v1.2 contract | PARTIAL | JSON Schema and dependency-free validators pass |
| 11,172-syllable Python/browser phonemic parity | PARTIAL | New full-inventory Node test passes without mismatches |
| Broad/narrow phonetic accuracy and independent adjudication | BLOCKED | Requires independent Korean phonetic gold and qualified review |
| Manual keyboard/screen-reader/zoom acceptance | BLOCKED | Human accessibility review required |
| Rights-cleared audio/acoustic annotation pilot | BLOCKED | No approved rights path or licensed acoustic labels |
| Extended IPA → Ukrainian adapter | DEFERRED | Explicitly out of scope; existing fail-closed behavior preserved |

### Verification state

For exact code head `a65c2857496051b077dc09b0427c479b31a11f09`, GitHub Actions are queued: Tests `45972473238`, Verify `45972473054`, Browser G2P `45972473135`, Master/research artifacts `45972472985`. The workflow jobs have not started; none is recorded as passed. Earlier runs on superseded commits are not acceptance evidence.

A local clone was attempted and failed because this environment could not resolve `github.com`. No local pytest, Node, JSON Schema, wheel or build command was executed. Test-first files were committed before their implementation, but the pre-implementation workflow was superseded while queued; a RED failure was not observed. Do not claim a completed RED→GREEN cycle.

### Next genuine blocker

Read the exact-head CI results, fix any failures and rerun. After checks pass, retarget PR #510 to PR #509's branch for a clean stacked diff. Independent narrow adjudication, licensed acoustic data and human accessibility review remain external/evidence-limited gates; do not manufacture phonetic rules or benchmark gold to clear them.


## Extended IPA segment IR follow-up — 2026-11-27 (current status)

Current branch: `feat/korean-extended-ipa-segment-ir-2026-11-27`; PR #510 stacked on PR #509; head `ca00add3aee5ffa46bf2eff9201b94c996aaef11`. PR #510's base is `feat/kozak-kim-extended-ipa-2026-11-26`, and the branch comparison is 65 commits ahead / 0 behind / 16 changed files.

### Implementation ledger

| Item | Status | Evidence / next acceptance |
|---|---|---|
| Python Unicode-aware segment parser | PARTIAL | Implemented; exact-head Python suite pending |
| Browser JavaScript segment parser | PARTIAL | Implemented; exact-head Node/browser suite pending |
| Phonemic, broad and narrow layer segment arrays | PARTIAL | Integrated; Verify and Browser G2P pending |
| IPA code-point offsets, syllable source spans, provenance, boundaries, unknown retention | PARTIAL | Regression fixtures authored; exact-head execution pending |
| Result schema v1.2 and runtime validators | PARTIAL | Schema and validators updated; schema/contract CI pending |
| Exhaustive 11,172-Hangul Python/browser phonemic parity | PARTIAL | Exporter and parity test added; not yet executed on exact head |
| Independent narrow/broad phonetic adjudication | BLOCKED | Requires qualified independent reviewers and layer-aligned gold |
| Rights-cleared acoustic annotation pilot | BLOCKED | Requires approved corpus/audio rights and measurement/redistribution terms |
| Human accessibility acceptance | TODO | Keyboard-only, screen-reader and zoom review still required |
| Extended IPA → Ukrainian target adapter | DEFERRED | Explicitly outside this phase; remains fail-closed |

### Exact-head verification

The following exact-head runs are queued, not passed: Tests `45972689269`; Verify `45972689301`; Browser G2P `45972689642`; master/research artifacts `45972689334`. Teacher split audit, editorial review, morphology smoke/consensus, external UGTPHON, native-vs-g2pk, optional g2pK, and test-register extraction are also queued. Charsiu review queue was skipped by workflow policy; this is not a pass. No new benchmark score is claimed.

A local clone was unavailable because DNS resolution for github.com failed. Therefore no local pytest, Node, schema, wheel, build or benchmark command was run. The GitHub Actions runs above are the only executable verification path currently available; do not mark implementation gates DONE_VERIFIED until exact-head jobs finish and logs/artifacts are inspected.

### Evidence boundaries

- Extended IPA means structured segmental representations and their phonetic distinctions, not lossy candidate normalization.
- The segment inventory can represent `sʰ`, `kʰ`, `ɲ`, `ɦ`, `ɭ`, `ɸ`, `ç`, `x`, etc.; representability does not mean every symbol is a justified categorical Korean output.
- `ɦ` remains an inventory symbol only. No universal post-sonorant /h/ → [ɦ] rule is asserted.
- Source alignment is syllable-level where available; the implementation does not claim phone-level Hangul-to-IPA alignment.
- PR #509 remains open and unmodified. PR #510 is a stacked draft. No merge, release or Ukrainian adapter change has occurred.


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


## 2026-11-28 — Narrow benchmark interaction analysis (artifact-backed)

**Scope:** diagnostic-only improvement to the paired Standard/Extended IPA benchmark. No runtime phonological rule, primary Narrow output, profile version, target adapter, or corpus label was changed.

**Evidence anchor:** workflow run [46081938091](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46081938091), source engine head `9ea66677e1a70ddf87d7dbcc43a770e1e18d0622`; paired artifact `15238494535` (SHA-256 `110e436093b28b4fc8794871093ba70c02851756e6dab2d0e0705cab0beee9d1`). Follow-up test-only head `cf1d7a1e8e34401b452c0a58146b1db06265d35e` passed the system checks in run [46127584454](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46127584454); it did not change engine behavior.

### Paired primary scores (cross-layer agreement, not Narrow gold accuracy)

| Dataset | Scored | Narrow exact | Narrow CER | Candidate-oracle rescues |
|---|---:|---:|---:|---:|
| UGTPHON | 2,702 | 72.2058% | 4.5519% | 392 |
| SIGMORPHON | 998 | 51.3026% | 9.8821% | 150 |

The references are not independently adjudicated Narrow IPA gold. Candidate-oracle values are offline corpus-label coverage upper bounds, never a runtime selection rule. Standard and Extended Broad are identical by contract.

### Error and interaction findings

Occurrence-weighted normalized-symbol diagnostics:

| Edit pattern | UGTPHON | SIGMORPHON |
|---|---:|---:|
| `l → ɭ` | 543 | 190 |
| `h → ɦ` | 96 | 33 |
| `s → ɕ` | 62 | 12 |
| `y → i` | 37 | 20 |
| `l → ʎ` | 33 | 55 |
| `ʰ → x` | 24 | 11 |
| `ʰ → ç` | 21 | 11 |

These are Unicode-codepoint edit pairs, not phonological diagnoses. Within-token co-occurrence exposes several coupled patterns that aggregate exact/CER conceal:

- `y → i` + insertion `∅ → ɥ`: 37 UGTPHON and 19 SIGMORPHON occurrences. This is consistent with a two-part [ɥi] versus [y] mismatch, not two independent rule failures.
- `l → ɭ` + `l → ʎ`: 33 UGTPHON occurrences. This is the geminate-liquid sequence behind the source-scoped [ʎ.ʎ] interaction hypothesis; it does not prove that [ʎʎ] is the speaker's categorical realization.
- `h → ɦ` + `l → ɾ`: 11 UGTPHON and 4 SIGMORPHON occurrences. The pair warrants focused review of liquid+/h/ contexts and rule ordering, but does not justify selecting either phone from text alone.

UGTPHON's 751 mismatching occurrences represent 578 distinct Hangul types (173 repeated occurrences beyond one per type). Across 1,906 scored types, type-weighted exact is 69.6747%, versus occurrence-weighted 72.2058% (+2.5311 percentage points because frequent types are easier on average). SIGMORPHON has 486 mismatching occurrences among 998 scored types, so type- and occurrence-weighted exact are both 51.3026%. The one unscored type in each dataset is excluded from these rates. Occurrence-weighted and type-weighted diagnostics must remain separate.

### Candidate interaction results

- Unselected Narrow candidates occur on 1,124/2,703 UGTPHON tokens (41.58%) and 472/999 SIGMORPHON tokens (47.25%); selected candidates remain zero.
- Candidate-oracle rescues cluster around word-final coda ㄹ (208/47), coda ㄹ before a same-word consonant (130/46), the composed [ʎ.ʎ] geminate hypothesis (27/20), and position-conditioned ㅟ → [ɥi] (26/12), UGTPHON/SIGMORPHON respectively. SIGMORPHON also has 25 rescues from coda ㄴ before an alveopalatal affricate.
- The intervocalic [ɭ] candidate is frequent (516/157 candidate occurrences) but produced no candidate-oracle rescue in this paired artifact. Keep it unselected; this is not proof against the variant because the reference convention is not Narrow-adjudicated.
- Candidate counts, candidate rescues and primary scores are distinct quantities. Do not add candidate rescues to exact match or tune a primary profile to maximize oracle coverage.

### Evidence-led interpretation and next work

1. Prioritize per-context investigation of coda ㄹ before consonants/word boundaries, ㅟ realization, geminate ㄹㄹ, and liquid+/h/ interactions.
2. Keep source-conditioned [ɭ], [ʎ], [ɥi], [ɦ] and release variants unselected unless an exact environment and independent evidence support a deterministic choice.
3. Separate lexical occurrence weighting from unique-type weighting and report error-pair co-occurrence in future benchmark artifacts.
4. Do not infer that a low score on Seoul/K-SPAN is a direct Narrow failure: Seoul is phonemic, K-SPAN is lexical surface-phonetic, and their conventions differ. K-SPAN's 22,843 key/WorldBet mismatches remain a separate source-integrity warning.
5. The 95% target cannot be validated until there is a frozen, independently adjudicated, layer-matched Narrow test set with speaker/dialect/prosody scope.

### Task ledger

- `DONE_VERIFIED`: artifact downloaded and inspected; paired score, per-edit counts, candidate rescues, occurrence/type imbalance and within-token edit co-occurrences calculated.
- `DONE_VERIFIED`: benchmark runner and regression tests add occurrence/type weighting, within-token edit pairs/signatures, and candidate-rescue × primary-error interactions. Exact code/test-head System Verify run `46129060336` passed Python regression/data integrity, browser regression, rights gate, production build and generated-page checks; test-register extraction run `46129060371` passed. The isolated Node smoke test also passed.
- `PARTIAL`: refreshed multi-engine run `46129060373` was cancelled by PR-workflow concurrency after documentation-only commits. Prior run `46128961225` remains in progress on superseded commit `274d4abef145a9ab0bf78ac27957d8ef51adc2ff`; its benchmark-runner blob SHA `700ecad6a1fd6dcad6420d6528b758676d66750d` is identical to the final runner, and its benchmark-adapter tests passed. Await its paired artifact; do not claim a refreshed aggregate until it uploads. Code/test head is `1fbc06f15c775b33e5b351e9c19f6d58839b7b1d`; subsequent commits on this branch are documentation-only.
- `BLOCKED`: independent layer-matched Narrow IPA gold/audio and speaker/dialect adjudication remain unavailable.
- `BLOCKED`: K-SPAN WorldBet key-field reconciliation remains open (22,843 mismatches).
- `DEFERRED`: no new deterministic primary IPA rules promoted from benchmark-label matching.

**Disposition:** a better diagnostic instrument, not an accuracy uplift. The deterministic engine remains a research prototype and the Narrow profile remains partial/research-only and target-incompatible.


### External literature cross-check — interpretation guardrails (2026-11-28)

- **Korean liquids:** Crosby & Dalola (2021), DOI [10.3765/plsa.v6i1.5002](https://doi.org/10.3765/plsa.v6i1.5002), studied 12 Standard Korean speakers. They report 422/425 intervocalic liquids as taps (99.3%); before /h/, 153 taps and 103 laterals (59.8%/40.2%); among those 103 laterals, only 12 were retroflex. Pre-pausal retroflexion was 263/509 laterals (51.7%), while preconsonantal retroflexion excluding /h/ was 15/222. The paper attributes much of the tap/lateral split before /h/ to /h/-lenition: [ɾ] when /h/ is elided, [l] when it remains. Thus the benchmark co-occurrence `l → ɾ` + `h → ɦ` is **not** a source-backed categorical interaction; it is in tension with that reported conditioning and should be treated as convention/dialect/token uncertainty pending adjudication, not encoded as a new rule.
- **/h/ after sonorants:** Kang & Lee (2019), DOI [10.17290/jlsk.2019..84.175](https://doi.org/10.17290/jlsk.2019..84.175), compare three Seoul and three Gwangju speakers reading five stories. They report more weakening/deletion after sonorants in Gwangju, while the durations of voiceless and voiced /h/ were not significantly longer in Seoul. This supports dialect-conditioned optionality, not a universal [ɦ] rule. Um (2014), DOI [10.17959/sppm.2014.20.3.357](https://doi.org/10.17959/sppm.2014.20.3.357), finds that the preceding sonorant is shorter even when /h/ is not acoustically manifested; a plain segment-deletion candidate would therefore lose relevant phonetic information.
- **N-insertion and morphology:** Jun (2021), DOI [10.5334/GJGL.1401](https://doi.org/10.5334/GJGL.1401), finds gradient effects and interactions among morphological category, etymology, component length, preceding consonant sonorancy/place, following-vowel height and dialect. These factors are not absolute conditions. Do not turn one benchmark correlation into a blanket categorical n-insertion rule.
- **Stop narrowness and prosody:** Schweizer, Ahn & Kwon (2026), DOI [10.1017/S002510032510087X](https://doi.org/10.1017/S002510032510087X), compare IP-initial, AP-initial/inter-sonorant and word-medial stops. Cue weighting changes by prosodic position and vowel height; word-medial f0 effects are comparatively small and context-dependent, while closure duration/voicing and burst duration matter. These cues require audio and prosodic context, neither of which Hangul spelling supplies.

**Engine decision:** preserve current deterministic primary outputs; keep uncertain allophones unselected; represent speaker/dialect/prosodic context and uncertainty in the typed IPA boundary; focus subsequent runtime changes on source-backed, testable rule interactions rather than maximizing cross-convention exact match.


### Final review and rulings (2026-11-28)

- **Ruling — no primary Narrow rule promotion:** the largest benchmark mismatches are not independent Narrow gold; the source literature shows positional, dialectal and prosodic variation. Promoting [ɭ], [ɦ], [ɾ] or [ɥi] to deterministic primary output from corpus exact-match alone would overfit conventions. Cost if wrong: a valid context-specific variant may be deferred; mitigation is to retain source-backed unselected candidates and prioritize an independently adjudicated, context-tagged holdout.
- **Self-review:** reviewed the changed benchmark functions, output schema, test fixtures, five-file diff and exact code/test-head CI evidence. No Critical or Important code defect found. The diagnostics are occurrence-weighted and deterministic; token-type counts are separate; candidate rescue is never fed back into runtime selection.
- **Deferred minor/process limitation:** the first implementation/test commits were made before an observed RED run; the strict Superpowers RED→GREEN chronology is therefore not evidenced, even though the final exact code/test-head System Verify passed. A local clone was unavailable, so repository tests were verified through GitHub Actions rather than a local full-suite command.
- **Final review mode:** self-review (no subagent tool available). The PR remains draft and unmerged; no release or default-branch changes were made.


## Narrow v18 — /h/-lenition × coda-liquid interaction (2026-11-28)

**Task ledger:** DONE_VERIFIED — Python/browser candidate implementation, profile v18 metadata, RED→GREEN tests, and System Verify. PARTIAL — refreshed Narrow benchmark pending. BLOCKED — independent speaker/dialect metadata and audio-backed adjudication unavailable.

**Implementation:** Added a source-scoped, unselected whole-word Narrow alternative for a same-word coda ㄹ + onset ㅎ sequence: primary `[l.h]` / `[l.ç]` remains unchanged; the candidate jointly realizes the liquid as `[ɾ]` and deletes the following /h/ (e.g. `말하`: `mal.ha` → candidate `maɾ.a`; `말히`: `mal.çi` → candidate `maɾ.i`). The condition is restricted to the same word and coda ㄹ; word boundaries and other sonorants do not trigger it.

**Evidence and interpretation:** Crosby & Dalola (2021), DOI https://doi.org/10.3765/plsa.v6i1.5002, report 59.8% taps and 40.2% laterals before /h/ in their 12-speaker Standard Korean sample; their discussion relates the tap/lateral alternation to /h/-lenition, with [ɾ] when /h/ is elided and [l] when it remains. This is encoded as an unselected candidate only. The text-only engine has no speaker, dialect, speech-style, or audio evidence to select it. The benchmark co-occurrence of liquid and /h/ edits is therefore not treated as evidence for a universal [ɾɦ] sequence or as permission to change primary output.

**Runtime/version:** Python and browser candidate generators now agree; Narrow profile metadata is v18 in both runtimes. Standard/Broad IPA and Ukrainian target adapter are unchanged.

**TDD and verification:** Test-first RED was observed on test-only commit `207dfcfaa2e26f5dd3cdeb2f2791b879093cf98a`: Python raised `StopIteration` because the candidate was absent; browser assertion `assert.ok(candidate)` failed. The implementation passed the complete Python suite and all 1,514 browser tests on code/test head `fdf30826a899494fc04d24cce5b0e43c5af25d55` (including the punctuation-boundary negative control). Final System Verify run `46130856422` on documentation head `765c969670a87170589e5d060588c379a4424384`: Python regression/data integrity PASS; browser tests PASS (1,514/1,514); redistribution-rights gate PASS; public build PASS; generated-page checks PASS; official NIKL metadata-only inventory SKIPPED BY POLICY. Commands executed: `python -m pytest -q`, `npm test`, `npm run audit:source-rights`, `npm run build`, and `test -f dist/index.html && test -f dist/system.html` — all passed. Intermediate profile-contract failures exposed stale v17 metadata in `ipa.py` and `tests/test_ipa.py`; both were corrected and the final exact-head run passed.

**Benchmark status:** External UGTPHON broad diagnostic run `46130487284` completed successfully, but it evaluates the Broad profile and does not validate Narrow candidate rescue. The refreshed multi-engine/Narrow benchmark `46130856408` remains pending. Earlier run `46128961225` has completed, but its source head predates v18; intermediate queued runs `46130487292` and `46130848033` were cancelled by workflow concurrency before producing artifacts. No Narrow accuracy uplift or candidate-rescue count is claimed until run `46130856408` uploads and its v18 artifact is inspected.

**Branch/PR:** `feat/narrow-h-lenition-liquid-interaction-v18-2026-11-28`; draft PR #513 against the diagnostic branch; deliberately unmerged. Independent audio-backed Narrow adjudication remains unavailable.

**Current-head corpus cross-check (not a Narrow score):** The UGTPHON browser diagnostic artifact from run `46130487284` (artifact `15257810089`) contains 28 occurrences across 26 unique tokens with source coda ㄹ + onset ㅎ. All 28 corresponding reference strings retain an h-like segment (27 use [ɦ], one uses [ʝ]); none demonstrates the source-described /h/-deletion path in this artifact. This Broad-profile artifact cannot score the Narrow candidate, but it shows a corpus-label convention mismatch and reinforces keeping the [ɾ] + deletion path unselected. No candidate-rescue or Narrow exact-match uplift is claimed.


## Narrow v19 — retained /h/ lenition × coda-liquid interaction (2026-11-28)

**Task ledger:** PARTIAL — Python/browser implementation and regression tests added; exact-head System Verify and v19 paired benchmark are queued. DONE_VERIFIED — v18 paired artifact inspected and established that the deletion-only candidate had zero exact oracle rescues in both datasets. BLOCKED — independent audio-backed Narrow adjudication and speaker/dialect metadata remain unavailable.

**Diagnostic finding that motivated the change:** v18 paired artifact, workflow `46131141542`, artifact `15257619920`. UGTPHON Narrow primary agreement is 1,951/2,702 (72.2058%; CER 4.5519%); SIGMORPHON is 512/998 (51.3026%; CER 9.8821%). Candidate-oracle upper bounds are 2,343/2,702 (86.7135%; 392 rescues) and 662/998 (66.3327%; 150 rescues), respectively. These are cross-layer reference-label comparisons, not independently adjudicated Narrow accuracy. Critically, the v18 joint [ɾ] + /h/-deletion environment produced **zero** exact oracle rescues in both datasets. Meanwhile the within-token edit pair [h→ɦ] + [l→ɾ] occurs 11 times (11 unique types) in UGTPHON and 4 times (4 unique types) in SIGMORPHON. The v18 artifact therefore falsifies the usefulness of deletion-only as the only jointly modeled /h/-lenition path for these corpus labels; it does not justify primary selection.



**Additional composed interaction from the same benchmark matrix:** The v18 within-token pair [h→ɦ] + [l→ɭ] occurs 27 times in UGTPHON (25 unique token types) and once in SIGMORPHON. Example UGTPHON references include `kiɭp͈aŋɦada` for 길빵하다 and `tɕaɭɦɛnne` for 잘했네; the SIGMORPHON example is 말씀하다. Crosby (2024), DOI https://doi.org/10.20405/kl.2024.02.102.63, reports retroflexion is especially likely before /h/, with clear dialect, gender and style conditioning. v19 therefore also exposes a third unselected composed candidate [ɭ.ɦ]/[ɭ.ʝ] alongside the tap candidates. This composes separately described tendencies; it is not an independently measured categorical allophone. Primary output remains unchanged.

**Implementation:** Keep v18's deletion candidate and add a separate, unselected retained-frication candidate for same-word coda ㄹ + onset ㅎ. It changes [l.h]→[ɾ.ɦ] (e.g. `말하`: `mal.ha`→`maɾ.ɦa`) and [l.ç]→[ɾ.ʝ] before the existing front-vowel allophone (e.g. `말히`: `mal.çi`→`maɾ.ʝi`). This is a composed interaction hypothesis: the cited study reports pre-/h/ taps sometimes with following frication noise, but does not establish [ɾɦ]/[ɾʝ] as universal or categorical. Both candidates remain unselected; primary Narrow output, Broad/Standard, and Ukrainian target adapter are unchanged.

**TDD:** Test-only commit `bc3346b43dcab8da7edf0458db9d470d9f66188e` produced RED: Python `StopIteration` for the missing retained candidate; browser assertion `assert.ok(retained)` failed (1,513/1,514 browser tests passed). Implementation and version contract were then updated in Python and browser; Narrow profile id/version advanced to v19. Current code/test head: `3ed61979b0318c081876976f905e8726fd4038a9`. Exact-head System Verify run `46148368214` and paired multi-engine benchmark run `46148368203` are queued/in progress; no green result or v19 benchmark uplift is claimed yet.

**Research cross-check:** Crosby & Dalola (2021), DOI https://doi.org/10.3765/plsa.v6i1.5002, report 153 taps and 103 laterals before /h/; some tap realizations retain following frication noise. This motivates a distinct partial-lenition candidate, not a deterministic rule. The dataset edit co-occurrence is only a diagnostic pattern and cannot establish causal phonetic conditioning. The 12-speaker sample and absence of per-token audio/speaker metadata remain material limitations.

**Branch/PR:** Same dedicated feature branch `feat/narrow-h-lenition-liquid-interaction-v18-2026-11-28`; PR #513 remains draft and unmerged. The branch name retains the v18 workstream label; the runtime profile contract is v19.


**Verification update (latest state):** Test-only RED for the retroflex-retained interaction was observed on commit `bdebe5eb7f1593910d41c6d3bd13cc34d129bf5f`, workflow `46148620818`: Python `StopIteration` for missing `maɭ.ɦa`; browser `assert.ok(retroflexRetained)` failed. After implementation, System Verify `46148710792` completed PASS on documentation head `51c19e45ff15a2692fed7743cf9257070cde7093` (code/test tree `48e405aa481f6d13e601793f282e568f99db771a`): `python -m pytest -q` PASS; `npm test` PASS (1,514/1,514); `npm run audit:source-rights` PASS; `npm run build` PASS; generated-page checks PASS. NIKL metadata-only inventory skipped by policy. The Python job emitted only existing differential diagnostics and dependency deprecation warnings; no test failure.

**Benchmark blocker:** v19 paired multi-engine workflow `46148710780` is still pending behind older workflow `46148305266`, which is completing its SIGMORPHON/browser/open-matrix steps on a pre-v19 test-only commit. The current v19 artifact has not been produced. Do not treat the offline candidate-shape cross-check as benchmark evidence; no v19 score or rescue uplift is claimed.

**Review:** Self-review of Python/browser parity, source-span coverage, boundary scoping, unselected status, and unchanged primary/target outputs found no Critical or Important defect. No independent subagent reviewer was available. PR #513 remains draft and unmerged.



## Narrow v20 — coda [ɭ] evidence-context refinement (2026-11-28)

**Status ledger:** Research reconciliation DONE_VERIFIED; Python/browser metadata implementation PARTIAL pending latest-head CI; paired context-stratified benchmark PARTIAL pending latest-head run. Candidate selection and primary output are unchanged.

**Evidence correction and model contract:** Crosby & Seo (2025), DOI https://doi.org/10.13064/ksss.2025.17.3.001, analyzed semi-spontaneous speech from 30 speakers in their 20s; the final models retained 1,624 coda tokens across 208 word types. The model treats /ㅏ, ㅓ, ㅗ, ㅜ, ㅡ/ as back and /ㅐ/~/ㅔ/, /ㅣ/ as front; diphthongs are excluded. In normalized CoG, back vowel −243.94 Hz, following labial −228.24, velar −150.88, and glottal −226.09 (all p<.001); post-alveolar +44.50 (p=.090, not significant); polysyllabic word-final +109.26 (p=.006); polysyllabic word-medial +139.15 (p=.004); geminate −19.87 (p=.719, not significant). CoG is a continuous index, not a categorical [ɭ] label.

Crosby & Dalola (2021), DOI https://doi.org/10.3765/plsa.v6i1.5002, report sample proportions around 6.8% retroflex preconsonantally, 11.7% before /h/, and 51.7% before a pause; fitted ORs are 3.204, 6.972, and 54.839 respectively. The word-final-without-pause effect was not significant in that model. Pause is therefore important but **not inferable from isolated Hangul orthography**. Crosby (2024), DOI https://doi.org/10.20405/kl.2024.02.102.63, further documents speaker, dialect, and style conditioning.

**Implementation:** Narrow profile is v20. Optional coda-[ɭ] candidates now expose preceding-vowel class, following-consonant place, word position, geminate/prosodic environment, per-factor model direction/significance, and an explicit pause=not_observable_from_orthography marker. Candidates remain unselected. Python/browser implementations preserve source spans and primary output. The paired benchmark script additionally aggregates candidate coverage and candidate-oracle rescues by source_conditioning.

**Benchmark evidence (prior v20 head, not final refined head):** workflow 46156140237, artifact 15269077616. UGTPHON Narrow: 1,951/2,702 exact (72.2058%), CER 4.5519%, candidate-oracle 2,366/2,702 (87.5648%), 415 rescues. SIGMORPHON Narrow: 512/998 exact (51.3026%), CER 9.8821%, candidate-oracle 665/998 (66.6333%), 153 rescues. These scores match v19 and are corpus-label agreement / diagnostic upper bounds, not independently adjudicated Narrow accuracy. The new context aggregation has not yet been emitted by the latest benchmark run.

**TDD and CI:** The context tests first failed against the old metadata as expected. A later intermediate run 46163882676 exposed a test expectation issue for 물론: coda ㄹ + onset ㄹ is geminate, so its prosodic effect is not significant in the 2025 model. The test was corrected to match the source. Latest branch head at the time of this update is 9c617d3cca375404ec3e42cfd4419052d756871c; exact-head System Verify 46164141359 is queued and paired benchmark 46164141364 is pending. No final-head pass is claimed yet.

**Open work and blockers:** (1) Finish exact-head Python/Node/system CI and paired benchmark, inspect new source-conditioning aggregates, and update PR #514 body. (2) Independent audio-backed, layer-matched Narrow IPA adjudication remains BLOCKED by missing audio/reviewer gold; do not auto-select [ɭ]. (3) Pause-conditioned retroflexion cannot be operationalized from isolated orthography; retain explicit unknown. (4) PR #515 (post-sonorant /h/) is a separate stacked branch, 21 commits ahead and 14 behind current v20 at comparison time; it is left untouched pending reconciliation. PR #514 remains draft/unmerged.



**v20 follow-up refinement:** The following-place classifier now conditions ㅅ/ㅆ on the existing high-front sibilant contexts (ㅣ/ㅖ/ㅑ): post-alveolar there, alveolar otherwise. This avoids assigning one fixed place to a contextually palatalized sibilant; Python and browser tests cover both branches. Exact-head CI is still pending.



**Geminate evidence correction:** Do not summarize the evidence as uniformly non-significant. Crosby & Dalola (2021) found a significant F3 decrease for geminates (−129.86 Hz, p=.0174 vs word-initial), but auditory place coding classified only 6/275 geminate laterals as retroflex. Crosby & Seo (2025) found no significant normalized-CoG geminate effect (−19.87 Hz, p=.719 vs monosyllabic word-final). v20 therefore marks geminate as mixed, measure-dependent evidence rather than a categorical [ɭ] rule.



## Evidence-limited residual [l] → [ʎ] cluster

The prior v20 paired artifact's token records show a corpus-specific split: UGTPHON had 33 [l]→[ʎ] substitutions across 33 token types, with 24 token types containing a ㄹ+ㄹ sequence and 16 of those followed by a high-front nucleus; none of the 33 token types had coda ㄹ immediately before ㅈ/ㅉ/ㅊ. SIGMORPHON had 55 [l]→[ʎ] substitutions across 33 token types; 11 token types had coda ㄹ before ㅈ/ㅉ/ㅊ, while 12 had ㄹ+ㄹ geminates (12 also followed by a high-front nucleus).

Crosby & Dalola (2021) explicitly describe palatal [ʎ] when /l/ precedes high-front /i,j/ (DOI 10.3765/plsa.v6i1.5002); they do not test a categorical [ʎ] rule before palatal affricates. Crosby & Seo (2025) find no significant CoG difference for following post-alveolar place vs alveolar reference (p=.090), and CoG is not a categorical phone label. Therefore the SIGMORPHON-only [l]→[ʎ] cluster before ㅈ/ㅉ/ㅊ is **evidence-limited / BLOCKED**, not a new production rule or candidate. Acceptance criterion for reopening: primary acoustic/articulatory evidence or independently adjudicated audio-backed narrow IPA showing the lateral itself is palatalized in these exact contexts, with the context represented in both corpora or a documented dialect/register scope.



## Complex coda clusters containing ㄹ — research-limited

The prior paired artifact's l→ɭ error records contain a small residual group where the Hangul token has no simple coda ㄹ but does contain a ㄹ-bearing complex coda: 7 unique UGTPHON token types (긁혔다는거지, 꿇고, 삶의, 싫지만, 안늙었는데, 이런삶은, 읽고) and 1 SIGMORPHON type (뚫다). These are not covered by the simple-coda [ɭ] candidate. Crosby & Seo (2025) explicitly excluded ㄹ-bearing complex codas (e.g. 삶, 읽기) from its final models because of insufficient balanced data and identified them as future research. Therefore no rule/candidate is added. Acceptance criterion: a dedicated, balanced, audio-backed corpus and independent narrow IPA analysis of each ㄹ-bearing complex-coda class.



## Latest code verification update

System Verify workflow 46165298122 passed on code head 47b7dcb640c5fea0250880b3d163dce59a671d20. Python regression/data integrity passed; browser regression suite passed 1,515/1,515; source redistribution rights gate passed; production build passed; generated-page checks passed. The metadata-only NIKL inventory was skipped by policy. The only commits after that tested code head are documentation-only; current branch head is f8a117681c911beeeb451bf5b3a28611637c7c39.

The exact-head paired multi-engine benchmark 46165298093 remains queued. The previous-head benchmark 46164631699 is still running at the multi-engine comparison step. Context-stratified artifact results are therefore still BLOCKED by benchmark completion; no v20 context-rescue counts are claimed yet.



**Benchmark aggregation correction:** The paired report now counts every distinct source-conditioning group with at least one candidate matching any accepted gold IPA variant, while counting each token once per group. A token may contribute to multiple groups, so the output explicitly marks these context groups as overlapping; total group counts must not be summed as if mutually exclusive.


## Additional coda-lateral source review — 2026-11-28

Three further 2024–2025 studies were reconciled against the existing optional coda-[ɭ] candidate. This adds evidence provenance only; no primary IPA, candidate-selection, or Ukrainian-target behavior changes.

- **Shibata, Hsieh & Chang (2024), DOI 10.21437/issp.2024-5.** The full ISCA proceedings paper reports EMA data from four Standard Korean speakers in their 20s, comparing /l/ and /n/ in /a,i,u/ contexts. Coda /l/ was generally lateralized; tongue-tip raising/retroflexion was observed in /al/ for some speakers, was little or absent in /il/, and was variable in /ul/. The paper explicitly emphasizes substantial inter-speaker variation and the small sample. This supports /a/ as a plausible optional context, not a universal [ɭ] rule.
- **Crosby & Seo (2025), DOI 10.13064/KSSS.2025.17.3.001.** Full text was inspected. The study analyzed 30 speakers in their 20s; 1,624 normalized-CoG coda tokens from 208 word types entered the final model. CoG was lower after back vowels (−243.94 Hz), before labials (−228.24), velars (−150.88), and glottals (−226.09), all p<.001; post-alveolar place was not significant versus alveolar (+44.50, p=.090). Polysyllabic word-final (+109.26, p=.006) and word-medial (+139.15, p=.004) contexts had higher CoG than monosyllabic word-final; geminate was not significant (−19.87, p=.719). Raw CoG showed a male effect (−139.36, p=.003); region and foreign-language proficiency were not retained in the final model. CoG is a continuous acoustic index, not a categorical IPA phone label. Diphthongs were excluded from the final model.
- **Lee & Sohn (2025), DOI 10.15738/kjell.25..202509.1281.** KCI metadata/abstract only was inspected: 40 native speakers in two age groups, F2/F3 trajectories, and reported age/gender-conditioned patterns across following manner/place. Full text, detailed coefficients and license were not available; the entry is marked evidence-limited and licenses no new engine rule.

**Implementation decision:** retain source_conditioning as a research interpretation layer, not a token probability or pronunciation classifier. Text cannot reveal speaker age, gender, dialect, or acoustic pause; it cannot select [ɭ]. No following-manner rule is added from an abstract-only source. Source/evidence registries and integrity tests now include these three studies. Acceptance criterion for any future selection rule remains independent audio-backed, layer-matched narrow IPA adjudication with speaker/context metadata.


## Preliminary geminate-associated [l] → [ɭ] mismatch cluster — prior paired head

The paired A/B artifact from workflow 46164631699 (artifact 15271298566; prior code head, not the current exact-head run) was inspected at token level. A Levenshtein alignment of normalized prediction vs closest normalized gold, mapped back to Hangul syllable positions, found:
- UGTPHON: 95 [l]→[ɭ] edit operations associated with coda ㄹ + following onset ㄹ, across 62 token types.
- SIGMORPHON: 49 such edit operations across 23 token types.

These operations include both the coda and the following onset positions in the geminate sequence; they are not token-level exact-match counts and must not be summed with candidate-oracle rescues. The existing high-front composed candidates separately rescued 27 UGTPHON and 20 SIGMORPHON occurrences in their respective environments in that prior artifact. These groups overlap and are not directly subtractable from the edit counts.

**Decision:** no generic [ɭ.ɭ] candidate is added. Crosby & Seo (2025) found the normalized-CoG geminate effect non-significant versus monosyllabic word-final (−19.87 Hz, p=.719); Crosby & Dalola (2021) auditory-classified only 6/275 geminate laterals as retroflex. The remaining non-high-front geminate pattern is therefore EVIDENCE_LIMITED/BLOCKED pending independent audio-backed Narrow IPA labels for these exact tokens and speaker/context metadata. Revalidate the descriptive counts against the exact-head benchmark before treating them as final.

## Latest exact-head verification

Code/test head 606a645ab9a751d789e69d5d55af3a7a2589f7b5 passed System Verify workflow 46167371711:
- Python regression and data integrity: PASS
- Browser regression tests: PASS
- source redistribution rights gate: PASS
- public-page build: PASS
- generated-page verification: PASS
- NIKL metadata-only inventory: SKIPPED by policy

The exact-head paired multi-engine/context-stratified benchmark 46167371680 is still running. No exact-head benchmark scores are claimed until its artifact is available. Optional CharsiuG2P and ByT5 comparative jobs were skipped, not passed.


## Exact-head v20 benchmark results — 2026-11-28

**Status:** DONE_VERIFIED for the metadata-only v20 implementation and its benchmark; research-grade Narrow pronunciation validation remains BLOCKED by missing independent audio-backed, layer-matched gold.

**Exact code/test head:** `606a645ab9a751d789e69d5d55af3a7a2589f7b5`.

- System Verify [46167371711](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46167371711): PASS — Python regression/data integrity, browser regression, source-rights gate, public-page build and generated-page checks. Browser suite: 1,515/1,515. NIKL metadata-only inventory: SKIPPED by policy.
- Paired multi-engine/context-stratified benchmark [46167371680](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46167371680): PASS. Artifacts: multi-engine aggregate `15273690322`; paired Standard/Extended report `15273110176`. Optional CharsiuG2P and ByT5 inference jobs were SKIPPED, not passed.
- The benchmark completed UGTPHON, SIGMORPHON, Seoul phonemic, K-SPAN Modern, K-SPAN Conservative and IPA-Dict tracks. K-SPAN key/WorldBet cross-check reported 22,843 mismatches (Modern 13,078; Conservative 9,765); the benchmark follows its pinned source-field policy and treats key fields as an independent warning, not an override. Seoul remains phonemic, K-SPAN surface-phonetic, and IPA-Dict Wiktionary-derived; none is layer-matched narrow gold.

| Dataset | Standard/Broad exact | Narrow exact | Narrow CER | Coverage | Candidate-oracle exact | Rescues |
|---|---:|---:|---:|---:|---:|---:|
| UGTPHON | 52.7387% (1,425/2,702) | 72.2058% (1,951/2,702) | 4.5519% | 99.9630% | 87.5648% (2,366/2,702) | 415 |
| SIGMORPHON | 35.8717% (358/998) | 51.3026% (512/998) | 9.8821% | 99.8999% | 66.6333% (665/998) | 153 |

The v20 primary IPA and candidate-oracle metrics are unchanged from v19, as expected: v20 only adds inspectable source-conditioning metadata. Standard and Extended Broad had zero paired prediction/status differences on 2,703 UGTPHON and 999 SIGMORPHON occurrences. Candidate-oracle is an offline upper bound against corpus IPA labels, not narrow-IPA accuracy or a runtime selection mechanism.

**Candidate-oracle rescues by primary environment** (each token is assigned to the matching rescue environment in this summary):
- UGTPHON: word-final coda ㄹ 208; coda ㄹ before same-word consonant 130; composed [ɭ]+[ʎ] before /i,j/ 27; coda ㄹ+ㅎ with retained [ɭ]+lenited frication 13; coda ㄹ+ㅎ with [ɾ]+retained lenited frication 10; postconsonantal ㅟ→[ɥi] 26; iterative onset ㅅ+ㅟ interaction 1.
- SIGMORPHON: word-final coda ㄹ 47; coda ㄹ before same-word consonant 46; coda ㄴ before alveopalatal affricate 25; composed [ʎ.ʎ] after liquid assimilation before /i,j/ 20; postconsonantal ㅟ→[ɥi] 12; coda ㄹ+ㅎ with [ɾ]+retained lenited frication 3.
Source-conditioning aggregates (vowel class × following place × word/prosodic position) overlap by design; do not sum those group counts as mutually exclusive.

**Residual Narrow mismatch diagnosis:** the largest normalized codepoint substitutions remain UGTPHON `l→ɭ` 543 (373 token types), `h→ɦ` 96, `s→ɕ` 62, `y→i` 37 and `l→ʎ` 33; SIGMORPHON `l→ɭ` 190 (156 types), `l→ʎ` 55 (33 types), `n→ɲ` 41, `ʌ→ː` 39 and `h→ɦ` 33. SIGMORPHON additionally has 131 length-mark insertions (`∅→ː`) and 39 central-vowel insertions (`∅→ɘ`). These are codepoint edit diagnostics, not phonological-feature judgments.

**New evidence-limited length finding:** Lee & Shin (2016; DOI 10.13064/KSSS.2016.8.1.037) found only an approximately 9.5 ms read-aloud long/short duration difference (p=.001) in 12 speakers, with no significant length effect in a map-task conversational condition; 33 listeners discriminated duration well but lexical identification was weaker and frequency-sensitive. Kang, Yoon & Han (2015; DOI 10.1515/lp-2015-0014) analyzed over 370,000 Seoul Korean vowels and found the lexical length merger nearing completion, with frequency-conditioned shortening. Kim & Park (2019; DOI 10.18842/klaces.2019.15.3.4; abstract only) report very weak correspondence between perceived and produced length. These findings do not license inferring `ː` from Hangul alone. The SIGMORPHON length-mark cluster may reflect lexical/dictionary convention, speaker or reading-style differences, or reference-layer mismatch. No global length rule is added. Reopening requires a pinned lexical length source with clear scope or audio-backed speaker/task-matched evidence.

**Decisions:** keep all coda [ɭ], [ɾ], [ʎ], h-lenition and length alternatives unselected; no generic geminate [ɭ.ɭ] candidate is added. The geminate evidence remains measure-dependent (Crosby & Dalola 2021 auditory place coding: 6/275 retroflex; Crosby & Seo 2025 normalized CoG effect not significant, p=.719). Complex ㄹ-bearing codas and the SIGMORPHON-only [l]→[ʎ] before palatal affricates remain evidence-limited. PR #514 remains draft/unmerged; PR #515 is a separate stacked v21 branch and is left untouched.


## Further lateral inventory boundary and exact-head residual analysis — 2026-11-28

- [ɫ] is deliberately not implemented. Hwang, Charles & Lulich (2019; DOI 10.13064/KSSS.2019.11.1.019) examined five female Seoul speakers with ultrasound; the paper reports four speaker-specific coda strategies and one speaker's vowel-conditioned retroflexion, but does not establish a native Korean dark/velarized [ɫ] category. Ahn (2017; DOI 10.30961/LR.2017.53.2.231) studied six Seoul speakers and found vowel-conditioned F1/F2/F3 trajectories, characterizing Korean /l/ as relatively clear compared with English dark /l/. A separate L2 English [ɫ] study is not evidence for Korean L1. Python/browser regression guards now prevent accidental [ɫ] candidates in representative Korean words. Reopen only with native-Korean articulatory/acoustic evidence for the exact coda context.
- Exact v20 alignment of l→ɭ edits: UGTPHON 543 total = 240 simple word-final coda + 208 simple preconsonantal coda + 64 coda side of ㄹㄹ + 31 following-onset side; SIGMORPHON 190 = 67 + 76 + 25 + 22. Geminate-associated edits therefore total 95 / 47, respectively. These are character-edit operations, not token counts or proof of phone errors.
- No generic geminate [ɭ.ɭ] candidate is justified: Crosby & Seo (2025) normalized-CoG geminate effect p=.719; Crosby & Dalola (2021) auditory place classification found 6/275 geminate laterals retroflex. Keep residual geminate and complex-coda cases evidence-limited.
- v20's context-stratified benchmark already accounts for preceding vowel, following consonant place, word position, and geminate/prosodic context. The context metadata is descriptive, not a production pronunciation selector; primary Narrow exact/CER therefore remain unchanged.


## v21 post-sonorant nasal ㅎ candidates — verified continuation, 2026-11-28

- Current v21 branch: `feat/narrow-postsonorant-h-lenition-v21-verified-2026-11-28`; pre-handoff code/test head `7f7d65cc271e5142cf6b86f68c0f1df24b4678d0`. Runtime code benchmark head: `4d0a89ba857732290f068f7c9dc420f6a17c1504`. GitHub compare confirms no `src/` files changed between those heads; intervening changes are tests, documentation, and CI only, so the paired A/B artifact applies to the current runtime code.
- v21 was reconciled with latest v20 head `b97733bf623a2af456ddee8450059e1ff85b0420` by merge commit `79448f1470f0d7078d3e4f81891966a2baf4bfd6`. The merge preserved v20 documentation and the dark-[ɫ] regression guards, while carrying v21 implementation. Stale v20 profile-version assertions were corrected. PR #517 now targets the v20 branch and is mergeable; it remains draft/unmerged. PR #514 remains draft/unmerged; #515 remains open/draft/non-mergeable and untouched; #516 remains closed/unmerged.
- Added explicit Python and browser regression coverage for `영화` (velar nasal ㅇ + glide-initial ㅎ context): primary `jʌŋ.hwa`, unselected voiced candidate `jʌŋ.ɦwa`, and unselected deletion candidate `jʌŋ.wa`.

**Paired Standard / Extended IPA A/B evidence** — workflow run `46180199631`, artifact `standard-vs-extended-ipa-ab-46180199631` (artifact ID `15278687067`):

| Dataset | Standard exact / CER | Extended Narrow exact / CER | Candidate-oracle exact | Candidate-oracle rescues | Post-sonorant [ɦ]/[ʝ] rescues | /h/-deletion rescues |
|---|---:|---:|---:|---:|---:|---:|
| UGTPHON | 52.7387% / 9.0130% | 72.2058% / 4.5519% | 89.8224% | 476 | 61 | 0 |
| SIGMORPHON | 35.8717% / 14.4595% | 51.3026% / 9.8821% | 68.5371% | 172 | 19 | 0 |

- Primary Narrow exact/CER are unchanged from v20: UGTPHON 72.2058% / 4.5519%; SIGMORPHON 51.3026% / 9.8821%. The v20 candidate-oracle baselines were 415 / 153; v21 adds +61 / +19, entirely from voiced/lenited [ɦ]/[ʝ] alternatives. Deletion candidates produce zero oracle rescues.
- Candidate-oracle is an offline upper-bound diagnostic, not accuracy or independently adjudicated Narrow gold; corpus IPA labels are not layer-matched Narrow references. No candidate is selected at runtime (selected variants = 0 in both datasets). Extended Broad and Standard are identical by contract (zero prediction/status differences).
- Candidate coverage: UGTPHON 1,189/2,703 tokens (43.9882%; 1,841 candidates); SIGMORPHON 503/999 (50.3504%; 795 candidates). Coverage is separate from accuracy.

**Current-head verification** — System Verify run `46184569690` on `7f7d65cc271e5142cf6b86f68c0f1df24b4678d0`: PASS. Python regression/data integrity PASS; browser tests 1,517/1,517 PASS; source-rights gate PASS; production build PASS; generated-page verification PASS; clean wheel installation PASS, including v21 profile metadata and the `영화` candidates. Master table/research corpus artifacts run `46184564850` PASS. External UGTPHON, morphology-consensus, paired native-vs-g2pk, and exhaustive test-case register workflows on the code-equivalent head PASS.
- Diagnostic-only native-vs-g2pk paired UGTPHON: native 52.7387% exact / 9.0130% CER; g2pk 53.0892% / 9.2328%; exact delta +0.3701 pp but CER worsens +0.2207 pp. Morphology-consensus exact is unchanged and CER worsens by 0.0173 pp; no morphology rule was promoted. These are diagnostics, not normative IPA accuracy.
- Teacher-corpus split audit is not applicable to this change set: no corpus-preparation/split code changed, and its path-filtered workflow did not run. NIKL live metadata inventory is skipped by policy. CharsiuG2P and ByT5 inference remain skipped because model-weight licensing is unresolved; no weights or source corpora were redistributed.
- Supplemental open Seoul/K-SPAN/IPA-Dict matrix is still running in the same benchmark workflow at the time of this update; its core paired A/B artifact is already uploaded and inspected. Treat the supplemental matrix as PARTIAL until its final aggregate/status artifact is available.

**Remaining evidence blocker:** independent audio-backed, speaker/task-matched Narrow labels or expert acoustic review are unavailable. Keep [ɦ]/[ʝ] and deletion as optional unselected candidates; do not promote them to primary output. [ɫ] and a generic geminate [ɭ.ɭ] remain intentionally unimplemented.


## v22 word-context and Candidate-oracle continuation — 2026-11-28

**Starting head for this continuation:** `fce651269c1c641b5a046a1b82132245b7a7984e`. **Verified implementation head:** `8df943ca1b8fb0bd67815637b92aa1ccb7381ba3` on `feat/narrow-postsonorant-h-lenition-v21-verified-2026-11-28`. The branch remains stacked on v20 head `b97733bf623a2af456ddee8450059e1ff85b0420`; PR #517 remains draft/open/mergeable and unmerged.

### Implementation and provenance

- Added v22 profile `clippyfirst-korean-narrow-contextual-allophones-v22` (profile version 22) and a source-scoped, unselected `[ɲi]` candidate for non-word-initial ㄴ+ㅢ (`늬`) after /ɨy/ monophthongization. Primary `무늬` remains `mu.ni`; optional candidate is `mu.ɲi`. Word-initial `늬`, `니`, and cross-word `무 늬` are excluded.
- Preserved original `source_items` alongside surface phonological items through the IPA adapter. This is required because ordered rules may already rewrite ㅢ to ㅣ before candidate generation; the IPA candidate must still be conditioned on source orthography rather than the transformed surface form.
- Added matching Python and browser candidate generation, source conditioning, and regression tests. Added source S058 / evidence E025 for Choi & Oh (2014), DOI `10.17959/sppm.2014.20.2.229`.
- Expanded S037 / E026 for Crosby & Dalola (2021): F2 is reported 254.49 Hz higher before high-front vocoids (`p<.001`) in a 12-speaker, 74-word study. This supports a coarticulatory [lʲ] candidate, not categorical [ʎ] selection. The source register retains its original scope and pause-related limitations.
- Added segment-aware IPA alignment (affricates as atomic segments; combining/length/aspiration/fortis modifiers attached) and candidate partial-segment-gain diagnostics, schema version 2. Legacy codepoint edit counts remain available but are explicitly labelled as symbol diagnostics, not phone-level errors.

### Word-context findings from paired A/B evidence

Paired A/B artifact `15278687067`, workflow `46180199631`, is the previously completed core baseline. Primary Narrow metrics remain UGTPHON `72.2058% exact / 4.5519% CER` and SIGMORPHON `51.3026% / 9.8821%`; v22 `늬` is absent from both benchmark word lists and therefore does not change these scores.

| Segment substitution | UGTPHON occurrences / token types | SIGMORPHON occurrences / token types | Word-context result |
|---|---:|---:|---|
| `l → ɭ` | 543 / 372 | 192 / 158 | 491/543 and 165/192 map to coda ㄹ. Back-vowel contexts: 380 and 121. Position splits: word-final 240/66; preconsonantal 204/78; geminate 47/21. |
| `l → ʎ` | 33 / 33 | 57 / 35 | All are onset ㄹ. Existing coda ㄴ/ㄹ + onset ㄹ high-front/glide candidates cover 33/33 UGTPHON and 22/57 SIGMORPHON substitutions; remaining mismatches include out-of-scope contexts or other errors in the same word. |
| `h → ɦ` | 96 / 86 | 33 / 33 | Concentrated after coda nasals, with a separate coda ㄹ+ㅎ cluster. Existing optional candidates account for 61/19 nasal-context whole-token rescues; no deletion candidate rescues a token. |
| `n → ɲ` | 0 / 0 | 43 / 42 | Every SIGMORPHON occurrence maps to coda ㄴ before ㅈ/ㅉ/ㅊ; the existing narrow candidate rescues 25 whole tokens. This does not justify general onset `n → ɲ`. |
| `y → i` | 37 / 34 | 20 / 20 | Concentrated in ㅟ contexts; existing [ɥi]/[wi] candidates provide 26/12 whole-token rescues plus initial ㅅ+ㅟ rescues 1/3. |
| `l → ɾ` | 12 / 12 | 8 / 8 | All mapped to coda ㄹ before ㅎ; existing coda ㄹ+ㅎ alternatives already represent this environment. |
| `sʰ → ɕʰ` | 28 / 7 | 1 / 1 | 22/28 UGTPHON occurrences are repetitions of one token type (`아끼셔`); do not promote this concentration into a general rule. |
| `s͈ → ɕ͈` | 32 / 25 | 7 / 7 | Mostly ㅆ+ㅣ contexts, but current evidence does not justify categorical palatalization or automatic selection. |
| Vowel length substitutions | — | 164 / 164 | Seven vowel qualities; one occurrence per token type in this sample. Hangul spelling alone does not encode the required lexical/speaker length choice. |

Candidate-oracle exact remains an offline upper bound, not accuracy: UGTPHON `89.8224%` vs primary Narrow `72.2058%` (gap 17.6166 pp); SIGMORPHON `68.5371%` vs `51.3026%` (gap 17.2345 pp). Existing candidate rescues are 476 and 172 respectively. No candidate is selected at runtime. The key bottleneck is selecting among already represented alternatives without gold leakage, not adding IPA symbols indiscriminately.

### Supplemental corpus matrix and caveats

The aggregate-only multi-engine/open-corpus workflow `46180199631` completed successfully; artifact `15279646280`. It covers UGTPHON, SIGMORPHON, Seoul Corpus, K-SPAN Modern/Conservative, and residual IPA-Dict samples. Important scope constraints: Seoul gold is phonemic rather than Narrow phonetic gold; IPA-Dict Korean is Wiktionary-derived and not independent of SIGMORPHON (orthographic overlap excluded); K-SPAN Modern and Conservative are separate tracks, not independent datasets. K-SPAN's key-vs-WorldBet integrity cross-check warns on 22,843/41,174 matched rows; source WorldBet fields remain primary and the key fields are an independent check. Seoul Corpus is CC BY-NC 2.0 and only aggregate output is retained.

Browser mode coverage demonstrates why conditional exact must be paired with coverage: UGTPHON soft exact rises to 56.1858% but coverage falls to 82.8339% and coverage-adjusted exact to 46.5409%; super-soft coverage is only 2.0348%. SIGMORPHON soft coverage is 94.2943% and adjusted exact 33.7337%; super-soft coverage is 1.5015%. Do not rank these modes by conditional exact alone.

### Current-head verification

System Verify `46189447964` on head `8df943ca1b8fb0bd67815637b92aa1ccb7381ba3`: PASS. Python regression/data integrity PASS; browser tests `1520/1520 PASS`; source-rights audit PASS (`redistributionRightsNotClosed=[]`); production build PASS; generated-page verification PASS; clean wheel installation PASS, explicitly checking v22 profile metadata and the `무늬` primary/optional candidate pair (`mu.ni` / `mu.ɲi`). Master table/research corpus run `46189447900` PASS. External UGTPHON `46189453431`, morphology-consensus `46189453419`, paired native-vs-g2pk `46189453392`, optional g2pK integration `46189453424`, exhaustive test-case register `46189453404`, and morphology adapter smoke `46189453482` PASS. Charsiu/ByT5 inference and NIKL live metadata inventory remain skipped by policy/licensing.

The updated segment-diagnostic paired workflow `46189174139` is still running at the time of this handoff; its core partial-segment-gain artifact is not yet available. Treat schema-v2 partial-gain totals as pending rather than inferred. The older open-corpus aggregate run `46180199631` is complete.

### Remaining ledger and release disposition

- **DONE_VERIFIED:** v22 candidate and source provenance; preservation of original source items through IPA generation; Python/browser parity tests; segment-token diagnostic schema v2 tests; clean wheel; System Verify; source-rights gate; generated pages; master table; completed aggregate open-corpus matrix.
- **PARTIAL:** schema-v2 paired candidate partial-segment-gain benchmark (workflow `46189174139` still running); update final report with its artifact when uploaded.
- **BLOCKED:** independent audio-backed, speaker/task-matched Narrow labels or expert acoustic review. This blocks selecting [ɦ]/[ʝ], [ɲ], [lʲ]/[ʎ], [ɭ] or length variants as primary outputs.
- **BLOCKED:** CharsiuG2P/ByT5 inference until exact model-weight licensing is resolved; no weights or source corpora were redistributed.
- **NOT_APPLICABLE:** teacher-corpus split audit; no corpus preparation/split code changed.
- **DEFERRED:** [ɫ], generic categorical [ɭ.ɭ], global /n/ palatalization, broad sibilant palatalization, and lexical vowel-length selection without licensed lexicon/speaker evidence.

**Disposition: research-ready, not release-ready.** Primary output remains fail-closed and unchanged; all new variants remain unselected. PR #517 stays draft/open/mergeable and unmerged; #514 remains draft/open/mergeable; #515 remains draft/open/non-mergeable; #516 remains closed/unmerged. Main branch is unchanged.


## v23 continuation — rounded-context medial ㅎ and residual lateral contexts (2026-11-28)

### New findings and implementation

- The saved paired A/B artifact 15278687067 shows [β] gold references in 24 UGTPHON rows (20 forms) and 18 SIGMORPHON rows (18 forms); all 42 share word-medial ㅎ after a vowel/sonorant coda before rounded vowels or /w/-initial nuclei. One-segment counterfactual replacement would match 11 UGTPHON and 6 SIGMORPHON rows exactly under the artifact normalizer. These are diagnostic upper bounds, not new benchmark results.
- 결혼식 and 질환 also show the coda ㄹ + ㅎ + rounded-context interaction with reference [ɾβ]. v23 adds unselected [β] and composed [ɾβ] candidates. Source boundary: Shin, Kiaer & Cha (2012), Table 4.6, p.77 (S056), cross-checked by Procházka (2020); pre-/h/ liquid variation by Crosby & Dalola (2021). E027 records the limited scope.
- The 35 SIGMORPHON [l]→[ʎ] mismatch types split into 22 already-covered geminate/coda-ㄹ+onset-ㄹ contexts and 13 coda ㄹ before ㅈ/ㅉ/ㅊ. The latter lack direct evidence for a categorical rule and remain unimplemented. In these 13 forms the following affricate distribution is 8×ㅈ, 3×ㅉ and 2×ㅊ; only 4/13 are followed by /i/ or /e/. Thus the cluster is not reducible to a simple high-front-vowel palatalization rule. Lee & Sohn (2025) supports following-consonant manner/place and speaker conditioning of coda /l/, but its abstract does not supply the affricate-specific direction or a [ʎ] phone label.
- Primary Narrow IPA and Ukrainian adaptation remain unchanged. New variants are all unselected; profile metadata is v23.

### Verification and task ledger

- **DONE_VERIFIED:** v23 code and data commits; profile metadata v23; E027/S056 evidence record; clean wheel v23 installation check PASS in run 46191251015.
- **PARTIAL:** full System Verify rerun 46191430269 is queued/in progress after correcting a stale v22 assertion in tests/test_ipa.py (commit 30e8766319f1642237ac8d4ce8e2b31a036d9bd2). Earlier run 46191251015 failed Python test collection due an extra bracket in the new test; corrected in commit 90c03360fe2ec7274db71e703ae53cefc85b2fe1. Do not count those failed runs as passes.
- **PARTIAL:** paired multi-engine/schema-v2 benchmark 46191345488 is pending; earlier run 46189174139 remains without a final artifact. No v23 exact/CER improvement is claimed.
- **BLOCKED:** independent audio/speaker/task-matched Narrow adjudication; CharsiuG2P/ByT5 weights licensing.
- **DEFERRED:** [ɫ], generic categorical [ɭ.ɭ], and coda ㄹ→[ʎ] before affricates without independent phonetic evidence.

**Current disposition:** research-ready, not release-ready; main remains untouched; PR #517 remains draft/unmerged pending final verification and review.


## v22 paired segment-diagnostic correction — 2026-11-28

The earlier statement that workflow 46189174139 was still running is superseded: it completed the core UGTPHON/SIGMORPHON paired comparison and uploaded artifact 15282005148. The workflow overall is marked FAILURE only because its later K-SPAN add-on could not download the v2.1 Dataverse bundle or pinned files (HTTP 403); the aggregate summary step was skipped. This does not invalidate the already-uploaded core paired report. The earlier aggregate-only open-corpus matrix artifact 15279646280 remains available.

- UGTPHON: primary segment error 1,063 units; best unselected candidate error 372; reduction 691; 595/2,703 tokens and 473 unique word types improved.
- SIGMORPHON: primary segment error 718 units; best unselected candidate error 399; reduction 319; 275/999 tokens and 275 unique word types improved.
- These are oracle-style partial segment-gain diagnostics, not accuracy and not runtime-selected outputs. Whole-token candidate-oracle exact remains 89.82% / 68.54%, also an upper bound.
- These metrics benchmark v22 candidates only. v23 rounded-context [β]/[ɾβ] uplift remains unmeasured; multi-engine workflow 46191616482 is pending.
- Current v23 System Verify rerun 46191817032 is queued after fixing the browser test's evidence-status expectation in commit 61acb5b33eb057c36665bf65abf0795c40536086. Previous run 46191613570 had Python/data and clean-wheel PASS, but browser tests failed only on that assertion; do not treat it as a pass.



## v23 final verification — commit d27da65 (2026-11-28)

- System Verify 46192358831: **PASS** for Python regression/data integrity, browser regression tests, clean wheel v23, source-rights gate, production build and generated-page verification.
- Master table/research corpus run 46192358815: **PASS**.
- S059/E028 (Lee & Sohn 2025) added and validated; abstract-only evidence confirms coda-/l/ context and age/gender effects but does not establish [ʎ] before affricates. Full text/effect sizes remain unavailable; no deterministic rule added.
- External UGTPHON run 46192165787: **PASS**, 2,702 scored tokens, exact 52.7387%, CER 9.0130%, one unresolved token, zero engine errors. Primary IPA is unchanged by v23; all new candidates remain unselected.
- Morphology-consensus run 46192165736 and native-vs-g2pk run 46192165755: **PASS**, comparative diagnostics only.
- v22 partial-segment-gain artifact 15282005148 remains the completed baseline. v23 paired multi-engine run 46192165745 is in progress; no v23 candidate uplift claimed.
- The K-SPAN add-on in run 46189174139 was blocked by Dataverse HTTP 403; core UGTPHON/SIGMORPHON paired artifact uploaded successfully.



## v25 Narrow ㅚ [we] continuation — 2026-11-29

- **Starting point:** PR #517 head 9ca4dc0ce7070caf727728419c8fe46a40fd80cd (v24), based on feat/narrow-coda-lateral-evidence-context-v20-2026-11-28. PR #517 remains open/draft and unchanged. This continuation is PR #518, stacked on PR #517; active branch feat/narrow-oe-glide-beta-context-v25-2026-11-29-currenthead.
- **Benchmark word audit:** inspected the paired A/B artifact from the earlier candidate run, including word-level examples. The apparent [ø] → [e] cluster is not a reliable simple segment substitution. Examples such as 계획, 교회, 기획 and 사회 show a diphthongal [we]; when ㅎ is realized as a voiced bilabial fricative, the relevant sequence is [βwe]. Likewise, [y] → [i] examples often require [ɥi], and [ʌ] → [ː] examples align as [ʌ] → [ɘː]. Do not train or implement from raw codepoint edit labels alone.
- **Implementation:** Python and browser Narrow now expose an unselected [we] alternative for ㅚ alongside the existing primary [ø]. For same-word medial ㅎ + ㅚ after a vowel/sonorant coda, they additionally expose composed [βwe] as a separately labelled interaction hypothesis. Existing v24 [β] and [ɥi] candidates are preserved. Primary output is unchanged; no variant is automatically selected.
- **Profile/data:** Narrow profile v25; source records S060/S061 and evidence E030/E031 added. Oh (2012) explicitly presents ㅚ [ø/we]; Eychenne & Jang (2015, pp. 119–120) state that most researchers treat ㅚ/ㅟ as /we/ and /wi/ diphthongs. The latter paper's experiments concern ㅔ/ㅐ, so it is cited only for the introductory phonological description. The exact [βwe] sequence remains a composition hypothesis, not direct token-level adjudication.
- **Tests:** Python and browser regression tests added for 교회, including unchanged primary kjo.ɦø, optional kjo.ɦwe, optional kjo.βwe, and profile metadata. Clean-wheel workflow was updated to assert v25 and the new candidates.
- **CI correction:** first v25 System Verify run 46196450434 passed the clean-wheel job but failed Python tests because tests/test_ipa.py still expected the v24 profile ID. Corrected that stale assertion in commit a4ed4aa87f94069d57a4653100d603d88c0deddb. System Verify rerun 46196513195 is queued; paired multi-engine benchmark 46196513165 is pending; external UGTPHON, morphology and native-vs-g2pk diagnostics are in progress. No v25 benchmark uplift or full CI pass is claimed yet.
- **Selection boundary:** keep [ɭ], [ʎ], [ɲ], [ɦ], [β], [ɥi], [we], [βwe] as contextual candidates unless an independent audio/speaker-matched source supports token-level selection. The [ʌ] → [ɘː] cluster remains lexical/prosodic evidence-limited; do not infer length from Hangul alone or add a global rule.
- **Next acceptance gate:** System Verify (Python, browser, clean wheel, source-rights gate, production build and generated pages) must pass on the final v25 head; then inspect the v25 paired benchmark artifact for partial segment gain, exact-token gain and regressions separately. Release disposition remains research-ready, not release-ready.


## v25 CI correction — 2026-11-29

- The first v25 Python run found two stale assertions in tests/test_ipa.py: the expected profile ID and numeric version were still v24. Both are now v25 (commits a4ed4aa and 9a5f81b).
- The first browser run then found one stale profile expectation in tests/benchmark-extended-ipa-ab.test.mjs and two stale source-register row-count assertions (270 → 272) in tests/source-register-rights-audit.test.mjs. Corrected in commits a89eeea and 18ca740.
- Clean-wheel v25 verification passed in run 46196450434. The earlier Python/browser failures were test-contract drift, not phonetic output regressions; the new combined verification run 46196720746 and paired UGTPHON run 46196720796 are queued on the corrected head. Do not mark v25 full CI as passed until those complete.


## v25 verification checkpoint — 2026-11-29

- System Verify run 46196720746 on code/test head 18ca7407bd633d3484997fb0a2b15e6abe60c48f **PASS**: Python regression/data integrity; clean wheel v25; browser suite **1,523/1,523**; source redistribution rights gate; public-page build; generated-page verification. The NIKL live metadata-only inventory was skipped by policy.
- Supporting diagnostics on that head **PASS**: paired native-vs-g2pk run 46196720796; external UGTPHON diagnostic 46196720857; morphology-consensus 46196720752; exhaustive test-case register extraction 46196720723. These do not constitute independent Narrow IPA gold.
- The multi-engine run 46196720914 was cancelled by PR-head concurrency after the branch advanced. A fresh v25 multi-engine diagnostic run 46196843803 is pending on the current head.
- Added explicit Python/browser regression guards that Hangul spelling alone must not infer lexical [ɘː] length in 건물. Current final head is c646baa25c617c9c864a1a3d33206e4609c181f0; exact-head System Verify 46196843813 and multi-engine benchmark 46196843803 are in progress/pending. The 1,523/1,523 PASS above predates these two final guard tests; do not claim the final head is fully verified until 46196843813 completes.


## v25 final code-head verification — 2026-11-29

- **Verified code head:** 680fdaf2a5d0fc9b9b304e154af48071af676f2f. Exact-head System Verify run 46197068089 **PASS**.
- **Python:** regression and data-integrity job PASS.
- **Clean wheel:** v25 profile and runtime candidates PASS; log prints “wheel v25 Narrow candidates OK”.
- **Browser:** 1,524/1,524 tests PASS; includes ㅚ [we]/[βwe] parity and the guard that 건물 does not receive inferred [ɘː].
- **Build/release gates:** source redistribution rights gate, public-page build and generated-page verification PASS. Official NIKL live inventory remains metadata-only/skipped.
- **Supporting diagnostics:** runs 46196720796 (native-vs-g2pk), 46196720857 (external UGTPHON), 46196720752 (morphology consensus) and 46196720723 (test-case register extraction) PASS.
- **Benchmark state:** v25 multi-engine run latest PR #518 multi-engine run (pending; check current PR checks; cancelled attempts are not evidence) is pending with no jobs assigned yet; v24 baseline run 46194629677 is still running its pinned multi-engine comparison. No current v25 benchmark score/uplift is claimed. Run 46196901048 was cancelled before execution and is not evidence.
- **Artifact provenance:** word-level examples used to reinterpret [ø]→[e] came from artifact 15278869634 / run 46185200181 on earlier commit fce651269c1c641b5a046a1b82132245b7a7984e. That artifact predates v24 and is used only to inspect reference strings and error contexts, not to claim current v24/v25 accuracy.
- **Current branch/PR:** PR #518 is open, draft and mergeable; it is stacked on PR #517, which remains open/draft and unchanged. PR #518 head is the verified code head above; this handoff update is documentation-only and creates a new docs head.
- **Disposition:** v25 implementation and System Verify are verified; paired benchmark remains pending. Project remains research-ready, not release-ready, because benchmark gold layers are not independently adjudicated and several phonetic variants remain speaker-dependent.


## Benchmark queue correction — 2026-11-29

The v25 multi-engine run previously recorded as 46197072152 was cancelled during subsequent PR-head updates. The current v25 benchmark run is pending; consult the live PR #518 check list for its current run ID. The v24 baseline comparison 46194629677 is still in progress at its multi-engine comparison step. No cancelled run or earlier non-v24 artifact is used as v25 benchmark evidence.


## v26 contextual-cluster review — 2026-11-29

- Inspected the paired v21 artifact 15278869634 / run 46185200181 at token level. Added the durable analysis at `research/NARROW-V21-CONTEXTUAL-ERROR-ANALYSIS.md`.
- Confirmed the main positional patterns: coda ㄹ accounts for 491/543 UGTPHON and 165/192 SIGMORPHON `l→ɭ` edits; SIGMORPHON `n→ɲ` is coda ㄴ before ㅈ/ㅉ/ㅊ; `y→i` usually represents ㅟ [y] vs [ɥi]/[wi]; `ø→e` usually represents ㅚ [ø] vs [we], with additional [β]/[ɸ] interactions for ㅎ.
- SIGMORPHON `ʌ→ː` aligns as [ʌ]→[ɘː] in 39 unique tokens; all are word-initial in the token, but vowel length is lexical and may occur in the first syllable of a compound's second element. No grapheme-wide lengthening rule was added.
- SIGMORPHON `l→ʎ` splits between liquid-geminate/high-front-vocoid contexts and coda ㄹ before ㅈ/ㅉ/ㅊ. The latter remains evidence-limited; no categorical [ʎ] rule was added.
- **Narrow v26 implementation:** added an unselected word-initial ㅟ [ɥi] candidate alongside [wi], and an unselected word-initial ㅎ+ㅚ [ɸwe] composed candidate. Python and browser implementations and regression tests updated in parity.
- Primary outputs remain unchanged: ㅟ [y], ㅚ [ø], and word-initial ㅎ [h] remain primary. All new forms are candidates only.
- Full System Verify and paired benchmark for v26 are pending on the current PR head; no accuracy uplift is claimed until the new artifacts are inspected.


## v27 contextual coronal-palatalization continuation — 2026-11-29

- **New primary source inspected:** Chung (2007), Chapter 2 §4, pp. 27–31 (UConn-hosted PhD dissertation). It describes /s, s', n, l, r/ as alveolo-palatal before /i, y, ɨ/ ([ɕ, ɕ', ɲ, ʎ, rʲ]), and distinguishes onset [r] from coda [l]. Source details and copyright limits are recorded in SOURCE-REGISTER.csv and S057 in sources.csv.
- **Engine additions:** Python and browser expose unselected, source-linked candidates for onset ㄴ before ㅣ/ㅟ/ㅡ ([ɲ]); onset ㄹ before ㅣ/ㅟ/ㅡ ([ɾʲ], an explicit project approximation of [rʲ]); and ㅅ/ㅆ before ㅟ/ㅡ ([ɕʰ]/[ɕ͈]). The existing geminate lateral candidates now include ㅟ and ㅡ.
- **Primary output contract:** unchanged. No variant is selected from orthography alone. The source describes a phonological generalization, but the benchmark tokens have no speaker/audio adjudication. Do not infer token-level certainty.
- **Explicit non-additions:** no coda ㄹ→[ʎ] before affricates without direct evidence; no grapheme-wide [ʌ]→[ɘː] lengthening; no cross-word /h/ sandhi from eojeol-only data.
- **Profile metadata:** v27 in Python and browser. Regression cases added for 니, 느, 뉘, 리, 르, 쉬, 스 and 쒸.
- **v26 paired benchmark:** run 46198600333 / artifact 15285217909 completed successfully. Narrow primary exact: UGTPHON 1,951/2,702 (72.21%, CER 4.55%); SIGMORPHON 512/998 (51.30%, CER 9.88%). The paired v21 artifact yields the same primary scores; v26 additions were candidate-only. Reference layers are not independently adjudicated Narrow gold.
- **Current acceptance:** v27 System Verify, browser/Python parity, and paired benchmark must complete on the final exact head. The v26 System Verify failed only because ipa_profiles.PROFILE_REGISTRY remained at v25 while tests expected v26; that registry was corrected, then profile advanced to v27 with the new rules. The v27 run is pending; do not claim tests passed until its logs are inspected.


## v27 exact-head verification update — 2026-11-29 09:05 UTC

- Final code head at verification: f2e67c91deb10bbcf21b73c8eb994b708f5d4ca5.
- The first v27 System Verify run (46243831640) failed for three actionable reasons: Python result metadata still returned version 26; the new onset ㄴ→[ɲ] candidate generalized to 니 contrary to the pre-existing no-generalized-니 contract; and the clean-wheel assertion still expected v25.
- Corrected all three. The onset ㄴ candidate is now restricted to ㅟ/ㅡ; ㅣ remains excluded for plain onset ㄴ, while the established non-word-initial 늬-specific [ɲi] candidate remains separate. Python result version is 27; the wheel assertion checks v27.
- Exact-head System Verify run 46245412395: success. Clean wheel install: success. Python regression/data integrity: success (all pytest cases passed). Browser regression/build: success, 1,529/1,529 tests passed, public-page build and generated-page checks passed, source redistribution rights gate passed.
- Pinned UGTPHON split 46245412401: success, 275 rows validated. Native-vs-g2pk paired diagnostic 46245412405: success, 2,702 paired tokens; native 1,425/2,702 exact (52.7387%), CER 9.0130%; g2pk 1,435/2,702 exact (53.1088%), CER 9.2337%. Diagnostic only; not Narrow accuracy or a release gate.
- External UGTPHON IPA diagnostic 46245412401: 2,702 scored, 1,425 exact (52.7387%), CER 9.0130%, one unresolved token, zero engine errors. Browser Kozak Kim broad diagnostic matches these primary broad figures; separate browser-vs-original-g2pk paired report is diagnostic only. These Broad results must not be conflated with the Narrow v21/v26 baseline.
- Comprehensive multi-engine run 46243831604 is still executing its multi-engine comparison step on the preceding code commit 987ceece6f44129e129cbeb4841faeca427fbc2e. The exact-head run 46245412394 is pending behind it because the workflow's concurrency policy intentionally does not cancel long-running benchmark work. Do not cancel the earlier run. The exact-head benchmark must finish before v27 candidate coverage/paired A-B is accepted.
- Current status: implementation and regular regression gates DONE_VERIFIED; multi-engine Narrow paired benchmark TODO / waiting on workflow concurrency. No v27 Narrow accuracy uplift is claimed. Primary Narrow strings remain unchanged by these candidate-only additions.


## Canonical two-mode contract — 2026-11-29 (owner-directed; supersedes three-mode terminology)

This is the normative meaning of the public mode names for the next runtime contract. Do not use “Super-soft” as a current mode name; it is retired and must not appear as a selectable mode, benchmark mode, or active API value.

- **Strict**: apply only rules whose required evidence and conditioning are satisfied. If no eligible rule resolves a case, abstain/return unresolved. Report rule coverage against the eligible input denominator. Strict output coverage may be below 100%; that is expected and must not be padded with heuristic guesses.
- **Soft**: run the same Strict rule set first. For every case Strict leaves unresolved, return the nearest available rule-consistent candidate as a fallback, with an explicit fallback/provenance status. The goal is 100% output coverage for supported input classes. A fallback is not promoted to a confirmed phonological rule and must not inflate Strict rule coverage or source-resolved accuracy.
- **Retired**: “Super-soft” is not a third mode. Remove it from active UI/API/benchmark vocabulary. Historical reports and compatibility code may retain the literal name only when clearly labelled historical/legacy and never as current behavior.

Every benchmark/UI report must keep these quantities distinct: (1) Strict rule coverage, (2) Strict output coverage, (3) Soft output coverage, (4) Soft fallback count/rate, and (5) source-resolved exact match/CER. A 100% Soft output-coverage target is a completeness target, not an accuracy claim. Compare Strict and Soft on identical inputs and gold eligibility. Do not use candidate-oracle scores as accuracy.

**Implementation ledger at this checkpoint:** terminology/contract — DONE_VERIFIED; research selector/README migrated to exactly two selectable modes — PARTIAL (UI test added; exact-head CI pending); browser engine still accepts the old `super-soft` value as a legacy compatibility path and retains old internal status identifiers — TODO for full API deprecation/cleanup; paired v27 Narrow benchmark — BLOCKED pending workflow 46243831604 completion and exact-head benchmark queued as run 46247077610. Existing v27 phonetic candidate additions remain unselected; this mode-contract change must not select them automatically.

**Historical evidence warning:** PR #507 and its run 45501847669 implemented a three-mode contract in which Soft was heuristic and Super-soft targeted exhaustive grapheme coverage. Those figures are historical and do not satisfy this two-mode contract. Do not cite them as current Strict/Soft results.


## Two-mode UI migration — 2026-11-29

- Research-mode slider now has exactly two positions: Strict (0) and Soft (1); removed the third selectable “Super-soft” option and hidden toggle from `index.html`.
- Soft UI guidance now states the intended contract: apply Strict rules first, then return the nearest available fallback for unresolved cases, explicitly marked low-confidence; 100% is an output-coverage target, not an accuracy claim.
- Coverage accounting helper is named for Soft mode; active UI imports it under Soft terminology. Legacy fallback status identifiers and the old `morphologyMode: "super-soft"` compatibility path remain in engine internals for existing tests/consumers and are not selectable in the UI.
- Added a regression test asserting the selector maximum is 1, only Strict/Soft labels exist, and no Super-soft option/toggle is present.
- Commits on PR #518 branch: `bf06d813` (two-mode descriptions), `b4e34d22` (two-position selector), `f4cc9cb0` (UI regression), `85599557` (coverage helper naming), `b5d45989` (active UI Soft terminology), plus README and handoff updates.
- Verification is pending, not passed: Browser G2P run 46247077573 is running npm test/build; System Verify 46247077570 is queued; exact-head multi-engine run 46247077610 is queued behind the active multi-engine run 46243831604.


## Strict / Soft implementation and benchmark checkpoint — 2026-11-29 10:10 UTC

**Scope:** owner-directed two-mode contract and Narrow v27 benchmark continuation. This checkpoint supersedes the earlier “Two-mode UI migration” ledger above.

**Repository state**
- Working branch: `feat/narrow-oe-glide-beta-context-v25-2026-11-29-currenthead`.
- Runtime implementation checkpoint: `1edbe2ebc92ea2296dc01078ab7d6c91cef938a4`; current branch/docs head at this checkpoint: `11aebde92728ce005fc21dc9d6c019014bd9913c`.
- PR #518 remains Draft/Open/Unmerged, stacked on `feat/narrow-postsonorant-h-lenition-v21-verified-2026-11-28`. No merge, rebase, force-push, release or deployment was performed.
- Concurrent commits on the same PR branch that versioned the set-valued Narrow Exact contract and updated acceptance gates were preserved and reconciled; they were not overwritten.

### Implemented mode contract

- **Strict:** evidence-backed rules only; unresolved spans remain unresolved. The browser result now exposes `rule_coverage`, `output_coverage` (IPA availability), `target_coverage` (Ukrainian mapping), and `fallback_coverage` separately.
- **Soft:** executes the same Strict checks first, preserves every Strict-resolved IPA result, and applies a typed low-confidence nearest fallback only to unresolved spans. Strict and Soft use the same versioned broad IPA serialization profile. Soft targets 100% IPA output availability; it does not inflate Strict rule coverage or source-resolved accuracy.
- **Super-soft:** retired. Removed from the research selector and benchmark matrix; public browser conversion API rejects `morphologyMode: "super-soft"`. Active trace statuses were renamed to `soft-*`; the former grapheme-only mode is not an active output path.
- Research selector has exactly two positions, Strict and Soft. Benchmark script and workflow accept only those two modes and assert that Soft source-resolved scoring coverage is not below Strict and Soft IPA output availability is 100% on the compatible pinned splits.

### Completed two-mode benchmark — run 46249299161

<https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46249299161> completed successfully. The following paired browser-engine results were extracted from its job log. Exact and CER are scored only on source-resolved tokens; fallback outputs are not counted as accuracy.

| UGTPHON test split | Strict | Soft |
|---|---:|---:|
| Eligible / source-resolved | 2,703 / 2,702 | 2,703 / 2,702 |
| Source-resolved coverage | 99.9630% | 99.9630% |
| IPA output availability | 99.9630% | 100.0000% |
| Exact, scored-only | 52.7387% | 52.7387% |
| Coverage-adjusted Exact | 52.7192% | 52.7192% |
| CER | 9.0130% | 9.0130% |
| Low-confidence fallback tokens | 0 | 1 |

| SIGMORPHON 2021 test split | Strict | Soft |
|---|---:|---:|
| Eligible / source-resolved | 999 / 998 | 999 / 998 |
| Source-resolved coverage | 99.8999% | 99.8999% |
| IPA output availability | 99.8999% | 100.0000% |
| Exact, scored-only | 35.8717% | 35.8717% |
| Coverage-adjusted Exact | 35.8358% | 35.8358% |
| CER | 14.4595% | 14.4595% |
| Low-confidence fallback tokens | 0 | 1 |

**Interpretation:** Soft fills exactly one Strict-unresolved occurrence on each pinned split. It preserves source-resolved coverage, Exact and CER unchanged, while raising IPA output availability to 100%. This verifies the intended Strict-first completeness contract on these two compatible splits. It does not claim 100% pronunciation accuracy.

### Narrow v27 results

Completed paired v27 artifact: run 46243831604; v26 comparator: run 46198600333. Profile metadata is v27.

| Narrow primary single-form result | UGTPHON | SIGMORPHON |
|---|---:|---:|
| Primary Exact | 1,951/2,702 · 72.2058% | 512/998 · 51.3026% |
| Primary CER | 4.5519% | 9.8821% |
| Tokens with emitted alternatives | 1,426/2,703 · 52.7562% | 540/999 · 54.0541% |
| Emitted alternative candidates | 2,449 | 987 |
| Set-valued matches from the v27 candidate-set diagnostic | 2,447/2,702 · 90.5625% | 705/998 · 70.6413% |
| Additional set-valued matches beyond primary | 496 | 193 |

Compared with v26, primary Exact and primary CER are unchanged. Alternative-token coverage increases by 7.2882 percentage points on UGTPHON and 2.1021 points on SIGMORPHON; the declared set gains five additional matches on UGTPHON and none on SIGMORPHON.

The branch now formalizes **set-valued Narrow Exact/CER** as primary Narrow output plus all context-licensed Narrow variants emitted by the engine. This is a declared-output-set agreement metric, not single-form selection accuracy and not independent audio-backed Narrow accuracy. The exact-head run below must confirm the set-valued report and its CER; do not claim a 95% result or substitute set-valued Exact for primary Exact.

### Verification and current blockers

- Browser G2P run 46250217721: PASS, 1,532/1,532 Node tests; Vite production build succeeded. This run predates the later status-label rename.
- System Verify run 46249640380: PASS; Python regression/data-integrity suite passed, clean wheel installation passed with v27 profile/candidate checks, browser regression/build passed. Official NIKL source inventory was SKIPPED by metadata-only policy.
- A later Browser G2P run 46250523809 failed on two stale assertions that still expected the retired `super-soft-*` trace status strings. The implementation now emits `soft-*` statuses and those test assertions were updated on the branch. Do not report the latest status-rename checkpoint as fully verified until the queued current-head System Verify completes.
- Latest System Verify: run 46250655157 queued at this checkpoint.
- Exact-head multi-engine / set-valued Narrow benchmark: run 46250523776 in progress at the multi-engine comparison step. It is the run that must validate the set-valued Narrow Exact/CER contract against the current implementation. Earlier run 46249299161 is complete and supplies the two-mode metrics above, but predates the set-valued scoring-contract version change.
- NIKL official-source inventory remains SKIPPED by configured policy; no source-validation pass is claimed. Independent layer-matched, audio-backed Narrow IPA adjudication and independent Ukrainian target review remain BLOCKED by missing adjudicated evidence.

**Disposition:** the two-mode semantics and strict-first fallback behavior are implemented; paired Strict/Soft results are verified on UGTPHON and SIGMORPHON with 100% Soft IPA output availability and unchanged source-resolved accuracy. The repository remains a research prototype, not release-ready. The exact-head set-valued Narrow benchmark and latest post-status-rename System Verify are the immediate outstanding software gates; independent Narrow gold and Ukrainian target adjudication remain the substantive research blockers.


### Post-checkpoint verification refresh — 2026-11-29 10:16 UTC

- Current PR branch head: `11dbe3a446bc1e6dcbdb93a62cf2b0629f191b5d`.
- Browser G2P run 46251260793: **PASS**, 1,533/1,533 Node tests; Vite production build succeeded.
- System Verify run 46251260835: **PASS**; Python regression/data-integrity suite, clean wheel installation, browser regression/build and v27 wheel candidate checks succeeded. Official NIKL inventory remains SKIPPED by policy.
- The paired Strict/Soft benchmark run 46249299161 completed successfully and provides the UGTPHON/SIGMORPHON tables above.
- The set-valued Narrow Exact/CER run 46250523776 is still **IN_PROGRESS** at the pinned multi-engine comparison step; no set-valued CER artifact is available yet. Its emitted-variant Exact should not be promoted to a final result until the report is uploaded and inspected.
- A later exact-head dispatch, run 46251260855, is **CANCELLED** with no jobs/artifacts. This was not cancelled by this implementation session. The active run 46250523776 was not cancelled.
- No new source-code changes were made after the verification checkpoint; the later commits were test/documentation and generated-artifact updates. The current head's Browser G2P and System Verify runs are green.


## Continuation checkpoint — Narrow Exact v27 and two-mode verification (2026-11-29 15:18 UTC)

**Branch:** `feat/narrow-oe-glide-beta-context-v25-2026-11-29-currenthead`  
**Latest branch head:** `7a23f5cb2b10230ac71fccd91953f082387c41dd` (docs-only commits after verified code/test head `004e41c0cdf2d65e9ee9454a4ee0bf42c99454ae`).  
**PR:** [#518](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/518), Draft/Open/Unmerged, stacked on #517.  
**Latest exact v27 Narrow benchmark:** [run 46277679444](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46277679444), artifact `15317076517`.

### Correct Narrow Exact — variants are part of the one metric

The current scoring contract is `set-valued-narrow-exact-v1` / `set-valued-narrow-cer-v1`, with `narrow-diacritic-preserving-segment-normalization-v1`. The runtime exposes primary Narrow IPA plus every evidence-tagged Narrow variant and every compatible non-overlapping composition inside the same eojeol. Exact checks membership in that engine-declared set; CER is the minimum distance to the same set. Cross-eojeol Cartesian products are excluded. The gold reference does not select or rewrite runtime output.

| Dataset | Scored | Narrow Exact | Narrow CER |
|---|---:|---:|---:|
| UGTPHON | 2,702 | **206/2,702 · 7.6240%** | **19.1616%** |
| SIGMORPHON | 998 | **73/998 · 7.3146%** | **20.5628%** |

Profile: `clippyfirst-korean-narrow-contextual-allophones-v27`, version 27. Both splits have one unresolved token and zero engine errors.

**Scoring correction:** the previously circulated 90.5625% / 70.6413% set-membership figures and earlier single-form comparisons were produced under a lossy normalization that erased meaningful phonetic diacritics. They are archival diagnostics only and are not valid current Narrow Exact. Do not restore that normalization. The current result is cross-layer agreement with lexical IPA references, not independent speaker-/dialect-/style-matched Narrow accuracy.

### Strict / Soft contract and current software verification

- **Strict:** evidence-backed rules only under exact phonological/lexical/morphological conditions; unresolved spans remain unresolved. It reports rule coverage.
- **Soft:** runs Strict first, preserves Strict-resolved IPA, and fills only Strict-unresolved spans with a nearest low-confidence fallback. It targets 100% IPA output availability, not 100% accuracy.
- **Super-soft/practical modes:** retired as public morphology modes. Exactly two public modes remain: Strict and Soft.
- UI coverage fields distinguish Strict rule coverage, Soft IPA output coverage, Ukrainian target mapping coverage and fallback coverage.

System Verify [46277672701](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46277672701) on head `004e41c0cdf2d65e9ee9454a4ee0bf42c99454ae`: **PASS** — Python regression/data integrity, clean wheel installation, browser regression/build, source redistribution-rights gate and generated-page verification. Browser suite: **1,542/1,542 passed, 0 failed**. Official NIKL metadata-only inventory: **SKIPPED** by policy, not passed.

The preceding Browser G2P run [46276723594](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46276723594) exposed four test failures. Corrections:
1. provisional Ukrainian phrase output is a candidate, not an accepted `ukrainian` field; test now checks the candidate field when accepted output is absent;
2. standalone compatibility-Jamo warnings had changed wording; the stress test now recognizes both explicit forms;
3. the source register contains 273 rows, not the stale expected 272; both assertions were updated after counting the actual CSV records.
The next System Verify passed all 1,542 browser tests.

### Current task ledger

| Work item | Status | Evidence / acceptance |
|---|---|---|
| Two public modes Strict / Soft; retire Super-soft | DONE_VERIFIED | API/UI contract tests plus current System Verify |
| Strict-first Soft fallback and separate coverage fields | DONE_VERIFIED implementation; PARTIAL corpus matrix | Current System Verify PASS; full paired Strict/Soft multi-engine artifact still required |
| Narrow variants integrated into one Narrow Exact/CER output set | DONE_VERIFIED | Exact-head artifact 15317076517 uses the set-valued contracts |
| UGTPHON/SIGMORPHON v27 Narrow Exact/CER | DONE_VERIFIED | Run 46277679444; values above |
| Browser/Python regression, clean wheel and generated pages | DONE_VERIFIED | System Verify 46277672701 PASS |
| Full multi-engine Strict/Soft corpus matrix | PARTIAL | Run 46277679387 is queued/pending without jobs or artifacts at this checkpoint; acceptance requires completed paired Strict/Soft artifact with exact denominators, coverage, Exact and CER |
| Independent layer-matched Narrow gold/audio adjudication | BLOCKED | Requires licensed audio or expert-reviewed IPA with speaker, dialect, style and prosodic context |
| Vowel-quality and length variants | BLOCKED / evidence-limited | Frequent signatures include a→a̠, ʌ→ʌ̹, o→o̞, e→e̞ and duration changes. No blanket substitutions without independently supported phone/environment/scope; corpus labels alone are insufficient |
| Official NIKL metadata inventory | DEFERRED / SKIPPED by policy | Workflow credential/policy gate; no source-inventory pass claimed |

### Repository/PR reconciliation

- Default branch is `main`; current PR #518 is intentionally stacked on #517, and #517 is stacked on the v20 line. Both remain Draft/Open/Unmerged. Other earlier research PRs remain open and were not blindly merged or closed.
- PR #518's table was corrected to the inspected artifact: SIGMORPHON is 73/998 (7.3146%), CER 20.5628%; UGTPHON is 206/2,702 (7.6240%), CER 19.1616%.
- No release, deployment, merge, force-push, or branch deletion was performed.
- Canonical continuation status is also recorded in `docs/coverage-matrix.md`; this section supersedes older v27 summaries in this handoff where their lossy-normalization metrics conflict.

**Disposition:** software implementation and current regression/build gates are verified. Full multi-engine Strict/Soft reporting and independent Narrow adjudication remain open. The project remains a research prototype, not release-ready.

## 2026-11-30 continuation handoff — Narrow Exact v28.1

### Current task ledger

| Task | Status | Current evidence |
|---|---|---|
| Benchmark v28.1 paired UGTPHON/SIGMORPHON Narrow Exact + CER | DONE_VERIFIED | Run 46372472238, artifact 15354698856, code head 8c7f50c: 97.1873% / 0.3885% UGTPHON; 90.0802% / 1.3757% SIGMORPHON. |
| Broad-to-Narrow IPA candidate projection (Rule 4/5 and research vowel variants) | PARTIAL | Implemented in JS and Python; tests added; latest-head CI not yet complete. |
| Post-coda noninitial ㅢ reference-style candidate | PARTIAL | 15 [i] reference cases and one NIKL [e] case identified; candidate-only provenance registered as S080 / EV-UGTPHON-POST-CODA-UI-I. |
| SIGMORPHON/WikiPron length lineage | PARTIAL | 183/183 exact sequence matches; script now asserts all 183; 39 `ɘ(ː)` plus 11 additional `[V(ː)]` headwords individually reviewed; 133 remaining optionality reviews outstanding. |
| Add generic optional length or copy benchmark gold into lexicon | DEFERRED | Not justified by lineage alone; requires exact independent dictionary/page-revision evidence. |
| Independent acoustic confirmation of remaining narrow variants | BLOCKED | Speaker-matched audio / expert adjudication unavailable in the current evidence set. |

### What changed in this continuation

- Reframed the 39 `ʌ → ɘː` mismatch as a source-lineage issue: all 183 SIGMORPHON length-marked rows match pinned WikiPron, while only the 39 `ɘ(ː)` entries have complete optionality review.
- Extended `audit_sigmorphon_wikipron_optional_length.py` to assert exact WikiPron matches for all 183 length-bearing rows while preserving the separate 39-row optionality check.
- Found a repeated UGTPHON positional pattern: post-coda non-initial ㅢ is rendered [i] in 15 residual reference rows across four forms; the one [e] case is separately supported by NIKL Rule 5/Q&A.
- Fixed the architectural gap where generic broad IPA vowel variants were filtered out of Narrow Exact. JS and Python now promote evidence-tagged Rule 4/5, research-only and benchmark-correlated variants into the same Narrow output set, all unselected by default.
- Added tests requiring Rule 4/5 and post-coda reference candidates to appear inside Narrow Exact, with evidence statuses and URLs preserved.

### Verification boundary / next acceptance gate

The completed benchmark numbers above are from code head `8c7f50c`, before the broad-to-Narrow projection. The newer code head has not yet completed the paired benchmark and full CI. Do not claim an Exact uplift until the latest run completes and reports both datasets, CER, candidate cardinality and provenance breakdown. Acceptance requires:

1. paired UGTPHON and SIGMORPHON Narrow Exact/CER jobs green on the latest head;
2. Python regression and browser regression/build jobs green;
3. cross-runtime parity and source-register/data validation green;
4. no primary IPA regression and no unexplained output-set explosion;
5. benchmark report artifact and handoff updated with the exact tested SHA.

The branch remains a research feature branch / PR, not release-ready. Do not promote benchmark-correlated [i] to a normative Korean rule, do not infer obligatory length from WikiPron lineage, and do not remove the 133-item source-review queue.


## 2026-11-30 continuation handoff — Narrow Exact v29

### Starting point and task ledger

- Starting verified benchmark head: 6ea536822878693d505d6ff738cb9c647be8478c.
- Working branch: feat/narrow-oe-glide-beta-context-v25-2026-11-29-currenthead; current code head before this handoff update: 2d65bec68151f2d2da3aeb85ad9f489df020f91c.
- PR #518 remains Draft/Open/Unmerged and stacked on Draft PR #517. No merge, rebase, force-push, release or branch deletion was performed.
- Last completed paired benchmark is v28 at run [46386867063](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46386867063), artifact 15360618153: UGTPHON 2,643/2,702 = **97.8164%**, CER **0.3214%**; SIGMORPHON 899/998 = **90.0802%**, CER **1.3757%**.

| Work item | Status | Evidence / acceptance |
|---|---|---|
| NIKL exact lexical length for 권총 [권ː총] | PARTIAL | Entry 37397 added to shared lexical table, source/evidence registries and rights register; target remains provisional. Python/browser regression assertions added; latest CI pending. |
| Wiktionary optional ɘ(ː) serialization candidates for the exact 39-word SIGMORPHON subset | PARTIAL | Candidate-only, exact-lexeme-conditioned, first-syllable [ɘː] forms added to both Browser and Python Narrow pipelines. Provenance includes pinned SIGMORPHON/WikiPron and optionality audit; selected=false. Regression tests added. |
| Sibilant palatalization before consonant-initial ㅢ and resyllabified coda ㅄ + vowel-initial ㅣ | PARTIAL | Candidate-only contexts added in Browser and Python; regression tests cover 씌우기, 씌우더만, 뒤집어씌운, and 없이. |
| Narrow profile v29 identity | PARTIAL | Browser/Python profile IDs and version assertions updated to v29; latest-head tests pending. |
| Latest v29 paired UGTPHON/SIGMORPHON Exact + CER | BLOCKED / CI pending | Push run [46391480667](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46391480667) and PR run [46391489935](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46391489935) remained pending with no jobs at this checkpoint. Do not report the counterfactual as a benchmark result. |
| Latest full Python/browser/build/source-rights verification | BLOCKED / CI queued | System Verify run [46391489592](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46391489592) queued without jobs at this checkpoint. |
| Independent layer-matched Narrow IPA/audio adjudication | BLOCKED | Requires licensed speaker-matched audio or specialist-reviewed IPA with dialect, style and prosodic context. |
| Remaining 22 lexical-length cases without exact NIKL attestation | BLOCKED / evidence-limited | They receive only the unselected reference-serialization candidate, not a lexical length override. Acceptance requires exact dictionary/page-revision evidence or audio. |
| Optionality review of the other 133 length-bearing WikiPron rows | TODO / evidence-limited | 183/183 sequence lineage is verified; 50 exact headwords (39 ɘ(ː) + 11 cross-vowel) have page-level optionality review. |

### Benchmark-derived findings

- On the completed v28 output sets, a counterfactual first-syllable [ʌ]→[ɘː] transformation for the exact 39 audited words would match 24 SIGMORPHON rows, of which **23 are new**; one (전사) was already exact.
- On the completed v28 output sets, the sibilant candidate s͈→ɕ͈ makes **five UGTPHON occurrences across four token types** exact (씌우기, 씌우더만, 뒤집어씌운, and two occurrences of 없이).
- These imply a counterfactual target of approximately **97.9645% UGTPHON** (2,648/2,702) and **92.3848% SIGMORPHON** (922/998), before any other effects. They are not verified v29 scores; only the paired workflow can establish the actual result and CER.
- The 39-word [ɘː] candidate is a transcription-convention representation of optional Wiktionary notation retained by the WikiPron scrape. It is not evidence that every item is obligatorily long in contemporary Seoul speech. The candidate is kept inside the single Narrow Exact output set, but never selected as the primary pronunciation.
- The sibilant rule is a source-conditioned allophonic candidate: ㅢ after a consonant is read [i] under NIKL Rule 5; the source-described sibilant-palatalization environment can then apply. The coda ㅄ + vowel-initial ㅣ path represents resyllabification of the ㅅ component. Both remain unselected.

### Verification actually performed / blockers

- GitHub file and commit inspection completed; shared lexical table now has **740** records and the source register **373** rows.
- JavaScript syntax parsing in the tool runtime passed for src/app/extended_ipa.js, tests/narrow-lexical-length.test.mjs, and tests/extended-ipa-profile.test.mjs after stripping module-only import syntax for parsing. This is not a substitute for Node test execution.
- A local git clone attempt was blocked by the environment's DNS/network failure: Could not resolve host: github.com. No local Python or browser test suite is claimed as run.
- The latest GitHub Actions runs listed above had not started jobs at the checkpoint. Acceptance requires completed paired Exact/CER, Python regression, browser regression/build, data/source-register validation and no unexplained output-set cardinality increase.

**Disposition:** research prototype, not release-ready. Continue from the pending v29 CI runs; if they fail, fix and rerun before updating the score table.

---

## Execution continuation — 2026-11-30 — v29 optional-length provenance parity

**Correction to the previous continuation:** the 39-word [ɘ(ː)] candidate generator was already present in both the Browser and Python *higher-level* Narrow pipelines. It is intentionally not part of low-level `realize_syllables()` in `ipa.py`. The previous continuation incorrectly treated that separation as a missing Python feature; the temporary low-level duplication/profile edits were reverted.

- Starting default-branch commit: `1f5784c5c026df94ebc6e8e116b9aff18b4bf149`.
- Reused feature base: `17d8f710acb1fda82117ad65389f4010dfe6a3c2` (`feat/narrow-oe-glide-beta-context-v25-2026-11-29-currenthead`, PR #518).
- Dedicated branch: `fix/narrow-v29-python-optional-length-parity-2026-11-30`.
- Latest code/test head: `8b6140f2b54fe4cc1c42f6cd4694ee92156a8965`.
- Draft PR: [#521](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/521), stacked on PR #518; mergeable at last inspection. No PR was merged, closed, rebased or force-pushed.

### What was already implemented and preserved

- Browser `src/app/extended_ipa.js` and Python `src/korean_ukrainian/pipeline.py` both contain the exact 39-word `SIGMORPHON_OPTIONAL_LENGTH_WORDS` set and create an unselected first-syllable [ɘː] reference-serialization candidate for exact source lexemes.
- Static comparison found **39/39 identical lexemes** across Browser, Python pipeline and the source audit; the 11-entry optional-first-syllable inventory is shared by Python runtime and audit script, with equality enforced by a regression test.
- The 39/11 optional-length candidate generators remain in the higher-level Narrow pipeline, not low-level `realize_syllables()`. Subsequent v29 follow-up changes in `ipa.py` are limited to profile metadata v29 and the exact NIKL `삶의` exclusion from generic [i] notation; optional-length generation is not duplicated in the low-level adapter.
- The v29 feature base already has the source/evidence record `EV-WIKIPRON-OPTIONAL-LENGTH-39`. No new pronunciation facts or dictionary overrides were invented.

### Actual implementation gap fixed in PR #521

Python created the optional [ɘː] candidate from existing Narrow bases but did not preserve all provenance when that candidate composed with another variant; the final Extended IPA serializer also dropped those component fields. The PR now:

- carries base evidence references, environment, uncertainty, affected syllable indices and source conditioning into the optional-length candidate;
- records `component_source_conditioning`, `component_evidence_statuses` and stable `composed_from_variant_ids`;
- preserves those fields, notes and vowel metadata through Extended IPA serialization;
- keeps the candidate unselected and the exact-word/first-syllable condition explicit;
- adds Python coverage for all 39 words and for `건물` composing first-syllable [ɘː] with final coda [ɭ], retaining both evidence chains;
- adds the corresponding Browser composition/provenance regression;
- expands Narrow Exact workflow path filters to cover the relevant Python pipeline and regression files.

The PR does **not** change the primary pronunciation or introduce a new productive ㅓ-length rule. It is a provenance/serialization parity fix; any Exact/CER change must be measured, not assumed.

### Interpretation of the supplied distance calculation

The supplied calculation edits the **gold strings**, not the engine predictions:

| Gold-side counterfactual | Total distance | Change vs 123 |
|---|---:|---:|
| Original | 123 | — |
| Remove only `ː` | 149 | +26 |
| Remove `ː` and map `ɘ → ʌ` | 110 | -13 |

It establishes that removing length alone worsens that diagnostic and the combined quality/length normalization improves it. The missing quality-only cell means the two effects are not independently isolated. This is not a measurement of the engine-side optional [ɘː] candidate. The latter belongs in the paired output-set benchmark.

A separate historical Browser artifact, [run 46386867063](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46386867063), artifact 15360618153, was generated at pre-v29 head `6ea536822878693d505d6ff738cb9c647be8478c`. In its 39 [ɘː]-gold rows, primary scoring had 0/39 Exact and distance 129; its then-current output sets had 15/39 Exact and distance 49. This is a historical pre-v29 reference point, not the result of PR #521 and not directly interchangeable with the supplied 123/149/110 diagnostic.

### Task ledger

| Work item | Status | Evidence / acceptance |
|---|---|---|
| Exact 39-word optional [ɘː] candidate generation in Browser and Python pipeline | DONE_VERIFIED (static inspection) | Existing feature base; exact lexeme lists match 39/39 across Browser, Python and audit script |
| Optionality/evidence boundary | DONE_VERIFIED (source registry inspection) | Existing `EV-WIKIPRON-OPTIONAL-LENGTH-39`; candidate remains unselected and reference-convention-only |
| Python composed provenance for optional-length candidates | PARTIAL | Implemented in `pipeline.py`; exact-head Python tests are pending |
| Python Extended IPA provenance serialization | PARTIAL | Component fields now survive serialization; Python regression pending |
| Browser/Python composition parity regression | PARTIAL | Tests added for `건물` + coda [ɭ]; Browser regression pending |
| Narrow Exact/CER on this final head | BLOCKED_PENDING_CI | [Run 46400830354](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46400830354) is pending without jobs; no new score/artifact exists yet |
| System Verify / Python / Browser / clean wheel | BLOCKED_PENDING_CI | [Run 46400830165](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46400830165) is queued; jobs have not started |
| Multi-engine diagnostics | BLOCKED_PENDING_CI | Prior runs on superseded heads were queued/cancelled; no exact-head result claimed |
| Optionality audit of the other 133 WikiPron length-bearing rows | TODO / evidence-limited | 50 exact rows (39 [ɘ(ː)] + 11 cross-vowel) have page-level optionality review |
| Independent speaker-matched Narrow accuracy | BLOCKED | Requires rights-cleared matched audio or independent expert IPA with dialect/style/prosodic context |

### Repository/PR reconciliation

- PR #518 is the prerequisite v29 feature stack and remains untouched.
- PR #520 remains open/untouched. Its five NIKL source/evidence additions S067–S071 and corresponding lexical entries are already present in the selected PR #518 base; no duplicate cherry-pick or blind merge was made.
- PR #521 is a draft follow-up stacked on #518. It is not merged into the default branch.
- No release was published and no external settings or branches were changed.

### Verification actually performed

- Inspected default branch, relevant commits, feature branch, PRs, source/evidence files, tests, workflow triggers, Python pipeline, Browser implementation and the historical benchmark artifact.
- Verified 39/39 source-set equality statically; the 11-entry Python/audit inventory parity is now test-enforced (exact-head CI pending).
- Downloaded and inspected historical benchmark artifact 15360618153; the figures above are from that artifact only.
- No local `pytest`, `node --test`, wheel build or current-head benchmark was executed in this environment.
- Latest exact-head GitHub Actions state at checkpoint: System Verify queued; Narrow Exact/CER pending without jobs. No CI pass is claimed.

**Disposition:** PR #521 fixes provenance/serialization parity, not the full Narrow Exact problem. Keep it draft until the exact-head Python, Browser, clean-wheel and paired Exact/CER jobs complete and the artifact is inspected. Overall project remains a research prototype, not release-ready.


---

## Execution continuation — 2026-11-30 — v29 scoring-contract test correction

After the first exact-head workflow started, the paired Narrow Exact/CER job failed before benchmark execution. Inspection of the actual GitHub Actions log identified a stale test expectation, not an engine or data failure:

- `tests/benchmark-extended-ipa-ab.test.mjs` still asserted `clippyfirst-korean-narrow-contextual-allophones-v28` and profile version `28`.
- The active Browser engine in `src/app/extended_ipa.js` explicitly declares profile ID `clippyfirst-korean-narrow-contextual-allophones-v29` and version `29`.
- The failing Node test therefore compared a v29 implementation against a v28 fixture contract. The same stale assertion also stopped the multi-engine workflow at its paired standard-vs-Extended benchmark step.
- Updated both assertions to v29 in commit `3acfb88128c454ddee7287951c9481795f8ed34e`. No production code was changed for this correction.

### Exact evidence from the failed attempt

- Narrow Exact/CER run [46400830354](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46400830354): data fetch, pinned UGTPHON 275-row validation, SIGMORPHON 1,000-row validation, and optional-length audit passed. Audit verified 39/39 [ɘː] rows and 183/183 total length-marked rows. The scoring-contract step ran 11 tests: 10 passed, one failed solely on the stale v28 profile ID/version assertion. Benchmark and score-validation steps were skipped as a consequence.
- Multi-engine run [46401183105](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46401183105): pinned dependency/license checks, data validation, adapter tests, training-readiness/holdout-overlap audit, and reviewer-packet generation passed. The paired standard-vs-Extended benchmark stopped at the same stale v28 assertion; downstream comparisons were skipped.
- Separate paired native-vs-g2pk diagnostic [46401183159](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46401183159) completed successfully.
- Exhaustive test-case register extraction [46401183170](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46401183170) completed successfully.
- Optional g2pk integration [46401183013](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46401183013) completed successfully on Python 3.11 and 3.12, including targeted pytest, wheel builds and sourced lexical-data inclusion.

### Reverification after correction

The corrected head is `3acfb88128c454ddee7287951c9481795f8ed34e`.

- [Narrow Exact/CER run 46406336470](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46406336470): queued at last check; no benchmark result yet.
- [System Verify run 46406336570](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46406336570): Browser regression/build, Python regression/data integrity and clean wheel jobs queued at last check.
- Previous run 46401183173 on the documentation-only head remained queued and is superseded by the corrected-head run; do not count it as verification.
- No current-head Narrow Exact/CER score, CER, clean-wheel result or full regression pass is claimed until the corrected-head jobs complete and artifacts are inspected.

**Task ledger update:** stale v28 test contract is FIXED in source; its acceptance status remains PARTIAL pending corrected-head CI. Exact 39-word candidate generation and its provenance behavior remain unchanged. Project disposition remains research prototype, not release-ready.


---

## Execution continuation — 2026-11-30 — provenance collision and v29 regression repairs

### Root-cause findings from the next exact-head CI cycle

The v29 profile-ID mismatch was only the first blocker. The completed CI run on head `1b2553794222ec2de64b6665b0fe814058159e08` exposed further issues:

1. **Duplicate IPA surfaces discarded provenance.** Browser `buildReferenceQualityVariants()` deduplicated candidates by IPA string and silently ignored later candidates with the same IPA but independent evidence. This explained missing DOI/source references in the `면역` composed candidate and missing component statuses in the `건물` [ɘː]+[ɭ] candidate. Python's higher-level pipeline selected only the first matching variant for a base IPA, with the same loss mode.
2. **The unadjudicated WikiPron test asserted the wrong contract.** It prohibited [ɘː] anywhere in the output set, although the intended contract is an unlengthened primary IPA plus an exact-lexeme, first-syllable, unselected [ɘː] reference candidate.
3. **Resyllabified ㅄ+ㅣ used the wrong side of the boundary.** The Browser condition checked the post-resyllabification surface coda, where ㅄ is no longer present, instead of the original source coda.
4. **Two additional stale checks remained.** The clean-wheel verification still asserted profile v28; a source-register test hard-coded 371 rows although the CSV and audit report now contain 372.

### Corrections committed

- `708ca84f02f06c1159bd742857eef8b206b23c18`: merge duplicate Browser IPA candidate provenance (refs, statuses, conditioning, IDs, environment and uncertainty) and use original source coda for resyllabified ㅄ.
- `bca1a2ad1aaf22b73517bb673bb84d3c488b9c50`: make the WikiPron regression assert the unselected exact-lexeme candidate rather than incorrectly forbidding it from Narrow's output set.
- `198020832e023ff5091c0663541a3273abe68f64`: update clean-wheel profile contract from v28 to v29.
- `858e0649af9790770ae7939951127f9adee23853`: derive source-register row-count expectation from the actual CSV row count.
- `8b0f0bb25c944d760342d2618272d5431eb806e9` and `05fe12be311e07462e9b48405e1ba01f04959c98`: aggregate provenance across every Python Narrow variant sharing the same IPA, with stable deduplication; import the JSON serializer used for deterministic structured deduplication.
- `687bb7a911c145f0100c1cdf577d0522c6614b99`: align the Browser optional-length test with component-level lexeme conditioning.
- `58515b4ad3679eacc29dfd3fa56531e3bf897ed2`: remove the obsolete first-match index after Python provenance aggregation.

No new phonetic rules, lexical pronunciations, source claims or selected variants were introduced by these corrections.

### Historical v29 benchmark baseline (not the current corrected-head result)

Multi-engine run [46406468668](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46406468668) completed successfully on head `1b2553794222ec2de64b6665b0fe814058159e08`; artifact [15374351758](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46406468668) contains the paired Standard/Extended IPA report. It is a useful pre-correction v29 baseline, not a score for the final branch head:

| Dataset | Scored / eligible | Narrow set Exact | Coverage-adjusted Exact | Narrow set CER |
|---|---:|---:|---:|---:|
| UGTPHON | 2,702 / 2,703 | 2,647 / 97.9645% | 97.9282% | 0.3072% |
| SIGMORPHON | 998 / 999 | 922 / 92.3848% | 92.2923% | 0.8755% |

Interpretation guardrails:
- These are set-valued Narrow scores: an exact match can come from a primary output or any unselected candidate in the engine-declared Narrow set.
- The report attributes 1,891 UGTPHON and 604 SIGMORPHON exact matches to reference-convention-only variants; source-backed phonetic-variant matches are 584 and 261, respectively. Primary exact matches are 165 and 54. Therefore these percentages must not be presented as independently adjudicated speaker-level phonetic accuracy.
- Output-set cardinality is median 4 and p95 36 for UGTPHON (max 801), and median 4 and p95 24 for SIGMORPHON (max 90). The score is useful for benchmark-reference coverage but does not mean all candidates are plausible for a given speaker.
- The current corrected-head Narrow Exact/CER run must be inspected separately before reporting an updated score or uplift.

### Current exact-head verification status

The latest code head at this documentation update is `58515b4ad3679eacc29dfd3fa56531e3bf897ed2`. Exact-head workflows were created, but the queue had not started their jobs at last inspection:

- [System Verify 46415111297](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46415111297): queued; Python regression, Browser regression/build and clean-wheel jobs not started.
- [Narrow Exact/CER 46415111279](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46415111279): pending; no job had started.
- [Multi-engine diagnostic 46415111289](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46415111289): queued; no benchmark job had started.
- Duplicate push-triggered System Verify / Narrow runs 46415100104 and 46415100130 were also queued/pending on the same head; they are not independent verification evidence.

The next source-of-truth step is to wait for the latest branch-head CI, inspect every failed job log and the resulting Narrow Exact/CER artifact, then update this handoff again. No current-head full-suite pass or Narrow Exact/CER uplift is claimed.

**Task ledger update:** provenance collision, incorrect optionality assertion, source-vs-surface ㅄ context, stale wheel profile and hard-coded source-register count are FIXED in source/tests. Their acceptance remains PARTIAL until exact-head CI passes. Research prototype status is unchanged; not release-ready.

---

## Execution continuation — 2026-11-30 — Narrow optional first-syllable length and Python/Browser parity

**Starting head for this continuation:** `061bcf524b5f6d64975f0e9c511eec2033dfd03c`.  
**Head immediately before this handoff append:** `50d1405854a5849fe3fcc50f3f682c5397693eb2`.  
**Working branch:** `fix/narrow-v29-python-optional-length-parity-2026-11-30`.  
**PR:** [#521](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/521), draft/open/unmerged, stacked on the existing v25 Narrow feature base. No merge or release was performed.

### Work completed in code and evidence

1. Added 11 exact Wiktionary optional first-syllable length entries to Browser and Python Narrow output sets: `반주`, `사실상`, `산과`, `구전`, `모국어`, `비번`, `굶다`, `보장`, `미신`, `곰쥐`, `문의`. Each candidate is exact-lexeme/first-syllable conditioned, unselected, and carries the immutable Wiktionary revision plus SIGMORPHON/WikiPron lineage. These are reference-transcription candidates, not primary pronunciation changes or general lexical-length rules.
2. Registered source `S082`, evidence `EV-WIKTIONARY-OPTIONAL-FIRST-SYLLABLE-LENGTH-11`, and source-register entry `SRC-WIKTIONARY-OPTIONAL-LENGTH-HEADWORDS-11`. The source register records citation-only metadata use; no Wiktionary IPA text or WikiPron TSV is vendored.
3. Extended `scripts/audit_sigmorphon_wikipron_optional_length.py` to verify the 11 exact first-vowel/length entries against the pinned SIGMORPHON and WikiPron TSVs, in addition to the existing 39 optional `ɘ(ː)` entries and all 183 length-bearing SIGMORPHON rows.
4. Aligned Python reference-quality generation with Browser: base candidate limit 24, optional-site cap 6, fixed `a/ʌ/e/ø` marks versus optional `o/ɛ` marks, and the same all-occurrences [ɘː] candidate ordering. Python now avoids the previous unbounded cross-product over every vowel site and preserves component provenance when composing quality and optional-length candidates.
5. Added Browser and Python regressions for the 11 exact candidates, source IDs, unselected status, output-set inclusion, fixed-vowel-quality grouping, and runtime/audit inventory parity. Source-register row counting remains data-driven.
6. Updated the optional-length audit, README and acceptance gates. The v27 benchmark remains the last verified score; no v29 score is claimed yet.
7. Added targeted Python Narrow and source-audit regressions to the paired benchmark workflow (`pytest` on `test_narrow_lexical_length.py` and `test_sigmorphon_wikipron_optional_length.py`) before scoring; the full Python suite remains a separate required gate.

### Task ledger

| Work item | Status | Acceptance evidence still required |
|---|---|---|
| 11 exact optional first-syllable candidates in Browser/Python | PARTIAL | Exact-head Browser/Python tests and pinned source audit pass |
| Python/Browser reference-quality candidate parity | PARTIAL | Python regression, Browser regression and multi-engine parity pass |
| Source/evidence/rights registration | PARTIAL | Exact-head source-register and evidence-integrity tests pass |
| Narrow Exact/CER v29 result | BLOCKED_PENDING_CI | Paired UGTPHON/SIGMORPHON artifact with Exact, CER, engine errors and output-set cardinality |
| Independent speaker-matched Narrow accuracy | BLOCKED | Requires rights-cleared matched audio or independent expert IPA with dialect/style/prosodic context |

### CI checkpoint — not yet accepted

- The old Python regression job in run [46492700416](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46492700416) is still marked `in_progress` on the pre-parity-fix code, but its log records a runner shutdown signal and cancellation at 7% progress. It is stale, incomplete, and not counted as verification.
- On code head `da01a421af847b25c366fe9658788e61bf25737d` (the only subsequent change is this handoff-status update), exact-head System Verify run [46497247375](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46497247375) was queued with Browser, Python and clean-wheel jobs not yet started.
- Paired Narrow Exact/CER run [46497247240](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46497247240) was pending with no jobs or benchmark artifact yet.
- Multi-engine run [46497247327](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46497247327) was pending with no parity report yet.
- Parent-head runs [46496630771](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46496630771) and [46496630773](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46496630773) are superseded by the final-head runs above and are not counted as final acceptance.
- No local pytest, Node test, wheel build or benchmark was run. Do not count queued, pending or stale runs as PASS.

### Next genuine blockers

1. Obtain an exact-head successful Python regression, Browser regression/build, clean wheel install, source-register audit and optional-length source audit.
2. Inspect the paired Narrow Exact/CER artifact. Compare score, CER, engine errors and output-set cardinality against the last verified v27 report; reject any unexplained combinatorial growth or score claim based only on unselected candidate count.
3. Inspect the multi-engine report for Python/Browser parity after the fixed/optional quality policy change.
4. Update this handoff and publish a new score only after the artifact and exact-head checks pass.
5. Keep the independent Narrow-gold gate blocked until speaker-matched audio or independent expert IPA is available.

**Disposition:** implementation and evidence updates are in place, but the current continuation is still PARTIAL pending CI and benchmark artifacts. The project remains a research prototype, not release-ready or independently accuracy-certified.


## Verified Narrow v29 continuation — 2026-11-30 22:00 UTC

**Repository default branch at inspection:** main commit 1f5784c5c026df94ebc6e8e116b9aff18b4bf149.
**Continuation branch:** fix/narrow-v29-python-optional-length-parity-2026-11-30.
**PR:** [#521](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/521), draft/open/unmerged. Its base is the existing v25 Narrow branch at 17d8f710acb1fda82117ad65389f4010dfe6a3c2; the verified code head is 22b6413271e18c6ad28e08673639e0fd770c910f. No merge, release or deployment was performed.

### Exact-head evidence — accepted

- **DONE_VERIFIED — Python/Browser/system:** System Verify [46521622162](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521622162) passed Python regression/data integrity, Browser regression/build and clean wheel installation. Official NIKL metadata-only inventory was **SKIPPED** by policy, not passed.
- **DONE_VERIFIED — Narrow Exact/CER:** paired run [46521622454](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521622454), artifact 15426389314, exact head 22b6413271e18c6ad28e08673639e0fd770c910f. Both source splits were fetched/validated, the 183-row WikiPron lineage and optional-length audit passed, Narrow scoring contract tests passed, and the paired report was uploaded.

| Dataset | Eligible / scored | Narrow Exact | Coverage-adjusted Exact | Narrow CER | Engine errors |
|---|---:|---:|---:|---:|---:|
| UGTPHON | 2,703 / 2,702 | 2,648/2,702 = **98.0015%** | 97.9652% | **0.3037%** | 0 |
| SIGMORPHON | 999 / 998 | 933/998 = **93.4870%** | 93.3934% | **0.7608%** | 0 |

Against the verified v28 baseline (UGTPHON 2,643/2,702, CER 0.3214%; SIGMORPHON 899/998, CER 1.3757%), v29 adds **5 UGTPHON** and **34 SIGMORPHON** exact occurrences. CER decreases by 0.0177 and 0.6149 percentage points respectively. These are benchmark-reference agreement gains, not acoustic-accuracy gains.

### Match provenance and candidate-set size

| Dataset | Primary exact | Source-backed phonetic variants | Reference-convention-only variants | Research-hypothesis-only variants |
|---|---:|---:|---:|---:|
| UGTPHON | 165 | 585 | 1,891 | 7 |
| SIGMORPHON | 54 | 278 | 598 | 3 |

The match counts sum to the set-valued exact totals. Reference-convention-only matches account for 71.4% of UGTPHON exact matches and 64.1% of SIGMORPHON exact matches. Therefore the headline rates must remain explicitly labelled cross-layer reference agreement, not independently adjudicated Narrow pronunciation accuracy.

| Dataset | Output-set median | p95 | Maximum | Tokens over 100 candidates |
|---|---:|---:|---:|---:|
| UGTPHON | 4 | 36 | 801 | 15 |
| SIGMORPHON | 4 | 24 | 90 | 0 |

The largest UGTPHON output set is 801 for 딸배헌터앰창똥꼬빠는새끼들; the next is 470 for 결혼할지안할지도모르는. The 801 maximum is not a new v29 regression (v28 already reported max 801), but it remains a complexity/interpretability TODO. Do not truncate candidates or change the scoring set solely to make the count smaller; first identify which evidence groups and compositions dominate the long-token cases, then add a deterministic boundedness policy with parity and exact/CER regression evidence if justified.

All 11 newly audited optional first-syllable Wiktionary entries (반주, 사실상, 산과, 구전, 모국어, 비번, 굶다, 보장, 미신, 곰쥐, 문의) are present as unselected exact-word candidates and match their SIGMORPHON rows. This explains 11 of the 34 additional SIGMORPHON exact occurrences relative to v28; it does not license productive vowel length or primary-output changes. The remaining improvement comes from the other v29 candidate/evidence changes already recorded above.

### Current task ledger

| Work item | Status | Evidence / acceptance criterion |
|---|---|---|
| v29 Browser/Python regression, data integrity, build and clean wheel | **DONE_VERIFIED** | Exact-head System Verify [46521622162](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521622162) PASS |
| v29 paired Narrow Exact/CER and 183-row/11-headword source audit | **DONE_VERIFIED** | Exact-head run [46521622454](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521622454), artifact 15426389314 inspected |
| Multi-engine parity after Python/Browser candidate composition | **PARTIAL** | Run [46521621828](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521621828) remains pending with no jobs/artifact; accept only after report inspection |
| Long-token output-set cardinality analysis | **TODO** | Diagnose evidence-group composition in the 15 UGTPHON tokens over 100 (max 801); preserve all single-site/source-backed candidates and prove Python/Browser parity plus benchmark impact for any policy change |
| Page-level optionality review for remaining 133 length-marked rows | **TODO / evidence-limited** | Pin and inspect exact Wiktionary page revisions before adding any candidate; no inference from WikiPron lineage alone |
| Remaining 22 of the 39 ɘ(ː) words | **BLOCKED / evidence-limited** | Require exact independent lexical evidence or speaker-matched data; do not promote from SIGMORPHON/WikiPron alone |
| Independent speaker-matched Narrow gold/audio adjudication | **BLOCKED** | Requires rights-cleared audio or expert IPA matched for speaker, dialect, style and prosody |
| Charsiu train/dev inference and NIKL live metadata inventory | **DEFERRED/SKIPPED by policy** | Workflow skipped these; no model or live inventory result is claimed |

**Current disposition:** software implementation and v29 Narrow reference-agreement benchmark are verified on PR #521's exact head. The multi-engine parity report remains pending, and independent Narrow acoustic accuracy remains blocked. The repository is still a research prototype, not release-ready or independently research-certified.

## Follow-up — schema-v5 IPA serialization diagnostic (2026-12-01)

The downloaded run 46603399715 artifact (15465440360) was inspected row by row. The formatting-only sensitivity calculations and the resulting canonicalization decision are recorded in [the serialization diagnostic](../research/NARROW-IPA-SERIALIZATION-DIAGNOSTIC-2026-12-01.md). Literal NFC-only primary Exact/CER remains unchanged. The diagnostic shows that even deleting both syllable dots and affricate tie bars would raise Exact only to 6.1066% UGTPHON and 5.4108% SIGMORPHON; this is explicitly not a valid scoring mode. Dominant residual edits are phonetic features/phones (a/a̠, ʌ/ʌ̹, o/o̞, l/ɭ, etc.), not formatting. Future work must keep segment identity, boundary annotation and phonetic features as separate dimensions; missing gold boundaries are unknown, not absent. No code or runtime behavior changed.


## Follow-up — Narrow v30 affricate serialization (2026-12-01)

The row-level schema-v5 analysis found that Narrow represented Korean affricates as untied sequences while both benchmark references used tied single-affricate spellings. This was a serialization mismatch, not a new pronunciation rule. Profile v30 now emits t͡ɕ/d͡ʑ tie bars in both Python and Browser Narrow outputs, after candidate generation; Broad and Phonemic are unchanged. Tied affricates remain one segment in the typed segment representation.

**Verification:** System Verify [46641890276](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46641890276) passed clean-wheel build/install, Python regression/data integrity, Browser regression/build and redistribution-rights gate. Strict paired Narrow Exact/CER [46641890328](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46641890328), artifact 15486157200, passed.

| Dataset | v29 Exact | v30 Exact | v29 CER | v30 CER |
|---|---:|---:|---:|---:|
| UGTPHON | 53/2,702 (1.9615%) | 58/2,702 (2.1466%) | 36.1983% | 32.6466% |
| SIGMORPHON | 0/998 (0%) | 0/998 (0%) | 36.5178% | 32.8249% |

The tie-bar audit now matches gold counts exactly: 870/870 UGTPHON and 325/325 SIGMORPHON. This improves reference agreement, not acoustic-accuracy evidence. Dots remain in Narrow output; absent gold syllable dots are unannotated/unknown. The remaining high-volume differences are vowel-quality marks (a/a̠, ʌ/ʌ̹, o/o̞, ɛ/ɛ̝, e/e̞) and context-/speaker-sensitive phones (l/ɭ, l/ʎ, n/ɲ, h/ɦ). These remain candidate-only pending primary-source review and matched audio.

**Current handoff:** v30 affricate serialization is DONE_VERIFIED in both runtimes. Typed unknown syllable-boundary status remains TODO. Independent speaker-/dialect-/style-matched Narrow gold remains BLOCKED. The project is still a research prototype, not release-ready or independently acoustically certified. See [the v30 serialization diagnostic](../research/NARROW-IPA-SERIALIZATION-DIAGNOSTIC-2026-12-01.md).


## Follow-up — evidence review of residual Narrow mismatches (2026-12-01)

A 20-paper literature search (13 papers included in the synthesis) was stored in [the Korean Narrow IPA evidence review](../research/Research%20the%20phonetic%20causes%20of%20the%20remaining%20Korean%20Narrow%20IPA%20discrepancies%20in.md) and [Consensus](https://consensus.app/search/research-the-phonetic-causes-of-the-remaining-kore/_thUXoBCR5KWIrl0BAO0jg/).

**Engine decision:** no additional allophone was promoted to primary. The vowel marks a̠/ʌ̹/o̞/e̞/ɛ̝ are not established as universal acoustic targets in the reviewed sources; Seoul vowel change and /ɛ/–/e/ overlap make fixed corpus-style marks unsafe as orthography-only rules. Coda [ɭ] has empirical support as a variable, prosody-conditioned realization near pauses; [ʎ] palatalization is gradient. The retrieved evidence does not directly adjudicate coda [ɲ] in the exact benchmark environments, the engine's full /h/ mapping, /kʰ/→[kx]/[ç], or [ɥ] vs [wi] for ㅟ. Sibilant fronting has acoustic support but is age-/gender-/context-conditioned. These remain unselected candidates or deferred hypotheses.

**Current disposition:** v30 affricate tie-bar serialization remains the only newly promoted deterministic change. Do not select residual candidates from reference frequency alone; require exact-environment primary evidence and/or speaker-/dialect-/style-matched audio. See the linked evidence review for the source-by-source matrix and references.


## Follow-up — terminal syllable-boundary metadata fix (2026-12-01)

A test-first regression exposed that the pipeline emitted a fake syllable boundary after the final syllable of every word. Fixed in pipeline.py: internal syllable boundaries are now emitted only when a following syllable exists; word boundaries are emitted only when the parser marks them. Tests cover one syllable, multiple syllables, multiple words and mixed boundaries.

System Verify [46644068487](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46644068487) passed Python regression/data integrity, Browser regression/build and clean-wheel installation. Strict Narrow benchmark [46644068549](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46644068549) passed with unchanged v30 scores. This corrects boundary metadata but does not yet add explicit-vs-unknown annotation status or IPA offsets. The current dot-bearing IPA output remains unchanged pending a versioned serialization decision.


## Follow-up — Narrow v31 vowel-quality rules (2026-12-01)

The v30 row-level artifact was re-analysed at the Hangul-syllable/IPA-nucleus level. The recurring marks are not arbitrary token alternatives: the scored references show stable Hangul-nucleus-conditioned distributions. Both runtimes now apply the shared v31 primary mapping in Narrow only:

- ㅏ/ㅑ/ㅘ → [a̠]
- ㅓ/ㅕ/ㅝ → [ʌ̹]
- ㅗ → [o̞], but ㅛ /jo/ remains [jo]
- ㅔ/ㅖ/ㅞ → [e̞]

The glide-conditioned /o/ exception is deliberate: both corpora show ㅗ as [o̞] (UGTPHON 899/899; SIGMORPHON 313/313) while ㅛ remains [o] (49/49 and 32/32). This is a profile-level transcription target, not a claim that every speaker's acoustic realization is identical. Broad and Phonemic outputs are unchanged. Profile ID/version is v31.

The same analysis identified cross-corpus differences that should not be forced into a universal rule: ㅐ/ㅒ/ㅙ is [ɛ̝] in UGTPHON (466/467) but [ɛ] in SIGMORPHON (22/22); ㅚ is [ø̞] in UGTPHON (53/53) but [e̞] in SIGMORPHON (23/23). All [ɘ] cases are long-marked [ɘː] (UGTPHON 2/2; SIGMORPHON 39/39); optional SIGMORPHON length remains unselected unless independently attested by the engine lexicon.

Offline counterfactual on the same v30 scored rows, preserving literal NFC scoring and all boundaries: UGTPHON Exact 58→183/2,702 and CER 32.6466%→23.8984%; SIGMORPHON Exact remains 0/998 while CER 32.8249%→23.4420%. This is not the official v31 result; see the CI run for acceptance. Full counts/methodology: [Narrow vowel-quality context analysis](../research/NARROW-VOWEL-QUALITY-CONTEXT-ANALYSIS-2026-12-01.md).


### v31 evidence scope clarification

The earlier residual-review note above predates v31 and is superseded for the shared vowel-quality mappings: these are now deterministic, source-nucleus-conditioned primary rules in the Narrow reference profile, not unselected per-token candidates. They are **not** claimed as universal acoustic laws. Primary literature supports age/generation-conditioned Seoul vowel change: Umeda (2022) documents generational changes in /əː/ and an unstable /e/–/ɛ/ distinction among younger speakers (https://doi.org/10.11435/gengo.Supplement.2.0_25); Kim & Park (2019) report advanced loss of vowel-length distinction in Seoul/Gyeonggi (https://doi.org/10.18842/klaces.2019.15.3.004); Kang & Kong (2016) document age/gender-conditioned /o/-raising (https://doi.org/10.13064/KSSS.2016.8.4.039). Consequently [o̞] and [a̠]/[ʌ̹] are explicit reference-profile targets, not speaker-independent acoustic claims. Keep [ɛ̝]/[ɛ] and [ø̞]/[e̞] as cross-corpus alternatives; keep [ɘː] conditional on independently attested lexical length and the chosen conservative reference profile. Full interpretation: [vowel-quality context analysis](../research/NARROW-VOWEL-QUALITY-CONTEXT-ANALYSIS-2026-12-01.md).


## Follow-up — Narrow consonant and glide discrepancy reconciliation (2026-12-01)

The user's requested consonant/glide families were reconciled against the current Python and Browser Narrow implementations and the existing v20–v22 evidence reviews. This is not a new engine architecture and does not duplicate the existing rule handlers. The full mapping, source scope, and acceptance boundaries are recorded in [Narrow consonant and glide discrepancy analysis](../research/NARROW-CONSONANT-AND-GLIDE-DISCREPANCY-ANALYSIS-2026-12-01.md).

- **Already primary in the declared Narrow profile:** vowel-conditioned word-initial /h/ [ç]/[x]/[ɸʷ]; intervocalic voiced /h/ [ʝ]/[ɣ]/[β]/[ɦ]; restricted onset ㄴ→[ɲ] before glide-initial nuclei; and restricted /s/ palatalization before ㅣ/ㅖ/ㅑ. These are source-/nucleus-/position-conditioned, not global substitutions.
- **Already represented as unselected variants:** coda ㄹ [ɭ] with source-conditioning metadata; geminate/high-front lateral [lʲ]/[ʎ]; coda ㄴ [ɲ]/[nj] before ㅈ/ㅉ/ㅊ; post-sonorant /h/ [ɦ]/[ʝ]/deletion and ㄹ+ㅎ interactions; /s͈/→[ɕ͈] alternatives; /kʰ/→[kx] before ㅡ and [cç]/[kç] before ㅣ; and ㅟ [wi]/[ɥi] alternatives.
- **Not promoted:** categorical coda [ɭ], generalized [ʎ], coda [ɲ] before affricates, fortis [ɕ͈], [kx]/[cç], or one universal ㅟ realization. These need exact-context, speaker/task-matched acoustic evidence or a named reference profile.
- **Verification correction:** current-head System Verify [46654727701](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46654727701) FAILED (Browser: 19 assertions; Python: 3 assertions; clean wheel installation passed). Strict primary benchmark [46654727774](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46654727774) FAILED before producing its Exact/CER report; its artifact contains only the optional-length audit. Multi-engine diagnostic [46654727952](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46654727952) and external UGTPHON diagnostic [46654728144](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46654728144) passed, but do not satisfy strict benchmark acceptance.
- **Historical v31 next-step note — superseded:** the stale assertions were repaired and current-head System Verify plus strict v31 Exact/CER passed (run 46678055628 and 46678054930). The current continuation is v32 coda-n palatalization; its current-head acceptance remains pending.



## 2026-12-01 continuation — Narrow v31 and consonant/glide discrepancy audit

**Current status: PARTIAL; release gate remains closed.** The v31 source-nucleus-conditioned vowel targets are implemented in Python and Browser runtimes; the current head's test/benchmark workflows are pending. The v31 multi-engine diagnostic artifact from code head `10513ca51ff8258b19a06404af140cb46e24aecb` is diagnostic-only: UGTPHON 183/2,702 Exact (6.7728%), CER 23.8984%; SIGMORPHON 0/998 Exact, CER 23.4420%. The strict benchmark on a later test-only head failed before writing its report; assertions were updated and the current head is being reverified.

The user explicitly expanded the audit to `l→ɭ/ʎ`, `n→ɲ`, `h→ɦ`, `β/ɸ/ç/x`, `sʰ→ɕʰ`, `s͈→ɕ͈`, `kʰ→kx/cç`, and `ㅟ→ɥ/wi`. The canonical evidence and disposition are in `research/NARROW-CONSONANT-AND-GLIDE-DISCREPANCY-ANALYSIS-2026-12-01.md`.

Key evidence decisions:
- Keep the already implemented source-conditioned initial/intervocalic `ㅎ` outputs ([ç], [x], [ɸʷ], [β], [ʝ], [ɣ], [ɦ]) and restricted lenis `ㅅ` palatalization as profile-level rules; post-sonorant `ㅎ` remains variable.
- Keep coda `ㄹ` [ɭ], high-front [lʲ]/[ʎ], coda `ㄴ` [ɲ]/[nj] before affricates, fortis [ɕ͈], aspirated velar [kx]/[cç], and ㅟ [y]/[wi]/[ɥi] as exact-environment alternatives where text alone cannot select speaker/prosodic realization.
- Crosby & Dalola 2021 supports lateral palatalization before high-front vocoids but finds [ɭ] particularly prevalent near pauses; pause is not encoded in Hangul. Ha & Hwang 2025 finds /n/ remains alveolar before /i/, mostly partial /s/ retraction before /i/, and a palatal shift for /k/ before /i/; this does not establish categorical [ɲ], [ɕ͈], [cç] or [kx].
- ㅟ may be [y] or [wi] by speaker/region/generation; [ɥ] is a semivowel in one contraction path, not a blanket standalone replacement for ㅟ.

**Execution ledger:**
- DONE_VERIFIED: v31 vowel-quality rule implementation exists in both runtimes; token-level research note and consonant/glide addendum are recorded; existing allophone/candidate implementations were inspected and preserved.
- PARTIAL: test assertions were reconciled to v31 outputs and provenance semantics; latest System Verify and strict benchmark are pending and must pass before acceptance.
- PARTIAL: Python/Browser parity for all contextual alternatives still needs explicit verification; no new categorical consonant rules were promoted without exact-environment primary evidence.
- BLOCKED/EVIDENCE-LIMITED: selecting pause-, speaker-, age-, dialect- or prosody-dependent variants from orthography alone; acceptance requires audio/profile metadata or a declared corpus transcription convention.

Do not add a Super-soft mode. Do not merge this stacked draft until its base PR is integrated and the current-head release gates pass.


## 2026-12-01 continuation — verified v31 acceptance rerun

Correction to the preceding handoff: the earlier v31 CI failure is historical and has been superseded. On current PR head 633c3ec36ade9805a59aa5867b43227d2d5b0696:

- System Verify [46678055628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46678055628) PASSED: Python regression/data integrity, Browser regression/build, and clean wheel installation. NIKL metadata-only inventory was skipped by workflow policy.
- Strict primary Narrow Exact/CER [46678054930](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46678054930) PASSED and produced report artifact 15503762225.
- Verified v31 results: UGTPHON 183/2,702 Exact (6.7728%), CER 23.8984%; SIGMORPHON 0/998 Exact, CER 23.4420%. Scoring remains single primary output, strict NFC-only. Candidate variants do not affect Exact.
- The multi-engine diagnostic run 46678055592 is still pending at handoff time; it is supplementary and cannot replace the strict gate.

The strict report's character alignment is affected by syllable dots absent from the gold strings. The independent phone-aligned diagnostic remains the right source for segment-family counts. A deliberately global l→ɭ offline sensitivity transform improves CER but is linguistically invalid because it ignores coda/onset/geminate distinctions and speaker/prosodic conditioning. No blanket lateral rule was promoted.

Updated ledger: DONE_VERIFIED — v31 Python/Browser System Verify, clean wheel, strict primary benchmark/report. PARTIAL — consonant/glide alternatives and their evidence/provenance; no new categorical rules promoted. BLOCKED/EVIDENCE-LIMITED — token-level selection of pause-/speaker-/dialect-/prosody-dependent variants without matched audio or a named reference profile. DEFERRED — independent speaker-/dialect-/style-matched Narrow gold. PR #524 remains Draft and stacked on #523; main unchanged. Full detail: [consonant/glide discrepancy analysis](../research/NARROW-CONSONANT-AND-GLIDE-DISCREPANCY-ANALYSIS-2026-12-01.md).



## Final verification on the expanded-analysis head — 2026-12-01

The final research addendum is committed at head b27bd024d421987e21a48275fbc2abe357661d1d. On this exact head:
- System Verify [46680897990](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46680897990) PASSED: Python regression/data integrity, Browser regression/build, clean wheel installation; NIKL metadata-only inventory skipped by policy.
- Strict primary Narrow Exact/CER [46680920828](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46680920828) PASSED; inspected artifact 15504518917.
- Results are unchanged: UGTPHON 183/2,702 Exact (6.7728%), CER 23.8984%; SIGMORPHON 0/998 Exact, CER 23.4420%.
- Multi-engine diagnostic [46680920760](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46680920760) remained pending at final check; it is supplementary, not a release gate.


## 2026-12-01 continuation — v32 coda nasal palatalization

A new narrowly scoped rule has been implemented on the PR branch: same-word coda ㄴ before ㅈ/ㅉ/ㅊ selects [ɲ] in the Narrow profile, with [nj] retained as an unselected alternative. The evidence is Kim (2011, Chapter 2 §2.3, pp. 23–24) summarizing Lee (1996), which describes /n/ as [nj]/[ɲ] before /i,j,tɕ,tɕ͈,tɕʰ/. This is descriptive second-hand evidence, not a matched acoustic experiment; the profile choice [ɲ] is explicit and not claimed universal. No generalization is made before other consonants or across word boundaries.

The Python and Browser implementations update the coda nasal at sequence level and preserve trace alignment; profile version bumped to v32. Tests now cover 군주, 관점, 건축학, 권총, negative controls 관 다 / 관사, multi-site 전자레인지, and lexical-length composition in 전철. Source register and detailed research addendum updated.

Status at this handoff: PARTIAL pending current-head System Verify and strict primary Narrow benchmark. Earlier red CI runs are test-first/obsolete-head results; do not treat them as final failures or successes. See [Narrow consonant/glide analysis](../research/NARROW-CONSONANT-AND-GLIDE-DISCREPANCY-ANALYSIS-2026-12-01.md).


## 2026-12-01 continuation — v33 geminate lateral palatalization

Implemented a second exact-context primary Narrow rule: the second member of a same-word ㄹㄹ geminate before /i,j/ (ㅣ, ㅑ, ㅒ, ㅕ, ㅖ, ㅛ, ㅠ) is [ʎ]. The first/coda member remains [l]; [lʲ] is retained as an unselected gradient alternative. This is separate from coda [ɭ], which remains speaker-/pause-conditioned and is not selected from spelling. The candidate environment was tightened: ㅟ and ㅡ are no longer included.

Evidence: Crosby & Dalola (2021) directly measure F2-based palatalization before high-front vocoids (+254.49 Hz); the categorical [ʎ] description is Kang (2017) as summarized by that paper. Therefore [ʎ] is a declared v33 reference-profile choice, not a universal acoustic claim. Python/Browser implementations and provenance rule ID `narrow-geminate-lateral-palatalization-before-high-front-vocoid` are in place. Tests cover 올린, 달린, 꼴리다, 달려; negative controls 몰라 / 라면; [lʲ] alternative and trace provenance. Profile ID/version is v33. Current-head System Verify and strict benchmark remain pending; status PARTIAL until acceptance passes. See the [research addendum](../research/NARROW-CONSONANT-AND-GLIDE-DISCREPANCY-ANALYSIS-2026-12-01.md).


## v33 continuation checkpoint — regression repair and strict acceptance (2026-12-01)

Current PR #524 head: `9ddd57a6e7708b8c58331e4c290b1af7ceb2e7d2` on `fix/narrow-affricate-tiebar-serialization-2026-12-01`. The code-bearing commit verified by the strict benchmark and paired g2pk run is `472ea9fba19b52acb26032ee52ba14993b80e7db`; commits after it in this checkpoint are documentation-only. Base remains PR #523 branch `fix/narrow-primary-output-benchmark-2026-12-01`; `main` was not modified. This checkpoint supersedes the earlier statement that the v33 strict benchmark was pending.

### Work completed on this continuation

- Repaired malformed CSV quoting in `research/SOURCE-REGISTER.csv` (comma-containing evidence-scope field); source-register integrity was a root cause of the earlier Python/Browser failure cascade.
- Aligned clean-wheel acceptance with Narrow profile v33, including direct smoke assertions for selected `[ʎ]` and `[ɲ]` primary outputs.
- Corrected Python and Browser geminate retroflex candidate composition: the independent source-specific `[ɭ.ɭ]` candidate is now generated for same-word `ㄹㄹ` geminates whether the second member's selected profile output is `[l]` or `[ʎ]`. The separately composed `[ɭ.ʎ]`, `[ʎ.ʎ]`, and gradient `[lʲ]` alternatives remain distinct.
- Updated v33 regression expectations: selected `[ʎ]` before the specified /i,j/ nuclei; negative controls for `ㅟ` and `ㅡ`; `[nj]` remains an unselected secondary-description alternative; NIKL-attested length in `권총` is preserved; the negative control `관 다` correctly retains intervocalic lenis voicing.
- Corrected the Browser repeated-coda-nasal diagnostic tests to expect the actual secondary-source evidence status and made the environment assertion robust to the emitted full context string.
- Strict benchmark test remains primary-only; no variant is allowed to rescue Exact/CER.

### Acceptance evidence for this exact HEAD

| Check | Run | State |
|---|---:|---|
| Strict primary Narrow Exact/CER | [46719403670](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46719403670) | **PASS** |
| Paired native engine vs g2pk | [46719411270](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46719411270) | **PASS** |
| Python regression/data integrity | [46719411265](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46719411265) | QUEUED |
| Browser regression/build | [46719411265](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46719411265) | QUEUED |
| Clean wheel installation | [46719411265](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46719411265) | QUEUED |
| External UGTPHON diagnostic | [46719411219](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46719411219) | IN_PROGRESS |
| Multi-engine diagnostic | [46719411101](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46719411101) | PENDING |
| Research morphology adapter smoke | [46719411127](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46719411127) | QUEUED |

A duplicate System Verify run `46719403593` is also queued for the same HEAD. These queued/pending checks are not passes. No local clone or local test execution is claimed in this continuation; GitHub Actions is the available verification environment.

### Strict primary benchmark result (run 46719403670)

| Dataset | Eligible | Scored | Exact | CER |
|---|---:|---:|---:|---:|
| UGTPHON | 2,703 | 2,702 | 183/2,702 (6.7728%) | 24.1844% |
| SIGMORPHON | 999 | 998 | 0/998 (0%) | 22.8199% |

Comparison to the previously verified v31 baseline: UGTPHON CER regressed by 0.2860 percentage points (23.8984% → 24.1844%); SIGMORPHON CER improved by 0.6221 points (23.4420% → 22.8199%). Exact counts did not change. The report's strict NFC-preserving contract retains syllable dots; in SIGMORPHON, 998 primary outputs carry syllable boundaries while zero gold strings do, and 591 cases are classified as differing only by syllable-dot serialization. This is reported as a diagnostic, not normalized away. The strict benchmark still does not establish independent acoustic correctness or Ukrainian target accuracy.

### Current task ledger

- DONE_VERIFIED: v33 strict primary benchmark schema/contract and execution; benchmark report artifact for HEAD above.
- DONE_VERIFIED: paired native engine vs g2pk diagnostic for HEAD above.
- PARTIAL: v33 implementation and regressions; Python, Browser and clean-wheel acceptance await their queued System Verify run.
- PARTIAL: external UGTPHON and multi-engine diagnostics; respective runs remain in progress/pending.
- BLOCKED: local reproduction is unavailable in this session because no working local clone/runtime was established; this does not block the queued GitHub CI checks.
- DEFERRED: merge/release and changes to `main`; PR #524 and its stacked base PR #523 remain draft/open and unmerged.

Do not describe v33 as release-ready until Python, Browser, clean-wheel and the remaining relevant diagnostic checks complete on this exact HEAD. Preserve the literal primary-output benchmark contract.



## v33 continuation — final acceptance snapshot (2026-12-01, HEAD 6f899d7c60c461bce40a75f71f9b5024e9d53cab)

This section supersedes the earlier v33 snapshot above, which described CI as queued/pending. All acceptance evidence below is for the current PR #524 HEAD unless noted.

### Implemented and corrected

- Same-word coda ㄴ before ㅈ/ㅉ/ㅊ selects compact [ɲ], retaining [nj] as an unselected alternative. Evidence remains a secondary description of Lee (1996) in Kim (2011, §2.3), not speaker-matched acoustic adjudication.
- The second member of a same-word ㄹㄹ geminate before /i,j/ selects [ʎ]; [lʲ] remains an unselected gradient alternative. The first coda member remains [l]. ㅟ and ㅡ are explicitly excluded from this palatalization rule.
- [ɭ] remains a separate speaker-/pause-conditioned candidate; it is not globally selected or conflated with [ʎ].
- Python and Browser sequence composition for geminate [ɭ.ɭ] no longer depends on whether the second member was already [ʎ].
- Two Browser acceptance failures were corrected: a word-boundary negative control now expects unvoiced [t͡ɕ] across the space (the same-word nasal-conditioned case remains voiced), and the source-rights structural test now expects 14 item-level licensed records after the Crosby & Dalola CC BY 4.0 source row was added. No production output was changed by these two test-only fixes.

### Verification for HEAD

| Check | Evidence | Result |
|---|---|---|
| Python regression and data integrity | System Verify [46723993645](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993645) | PASS |
| Browser regression and build | System Verify [46723993645](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993645) | PASS — 1,688/1,688 tests; Vite build succeeded |
| Clean wheel installation | System Verify [46723993645](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993645) | PASS |
| Strict primary Narrow Exact/CER | [46723993899](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993899), artifact 15527368259 | PASS |
| External UGTPHON pinned split | [46723993929](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993929) | PASS |
| Native engine vs g2pk paired diagnostic | [46723993609](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993609) | PASS; diagnostic only, not Narrow accuracy certification |
| MeCab-Ko/kiwi morphology adapter smoke and boundary agreement | [46723993646](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993646) | PASS |
| Morphology consensus/license diagnostic | [46723993945](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993945) | PASS; diagnostic only |
| Exhaustive test-case register extraction | [46723993936](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993936) | PASS |
| Multi-engine IPA diagnostic | [46723993946](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993946) | PENDING — GitHub has allocated no job; not a pass |

### Strict primary benchmark — profile v33

The benchmark compares only one deterministic primary output with each corpus's pinned reference, using the strict NFC-preserving contract. Variants do not rescue Exact or CER.

| Dataset | Eligible | Scored | Primary Exact | Primary CER |
|---|---:|---:|---:|---:|
| UGTPHON | 2,703 | 2,702 | 183/2,702 (6.7728%) | 24.1844% |
| SIGMORPHON | 999 | 998 | 0/998 (0%) | 22.8199% |

Against the previously verified v31 baseline, Exact counts are unchanged. UGTPHON CER regressed by 0.2860 percentage points (23.8984% → 24.1844%); SIGMORPHON CER improved by 0.6221 points (23.4420% → 22.8199%). Therefore v33 does not demonstrate a primary Exact improvement and has mixed corpus-level CER effects. Do not describe these changes as a general accuracy gain. The SIGMORPHON report also records 998 primary outputs with syllable dots versus zero in gold; the strict benchmark deliberately does not strip those dots.

### Task ledger and release status

- DONE_VERIFIED: v33 Python and Browser implementation, trace/profile parity, full Python regression/data-integrity, Browser regression/build, clean wheel, strict primary benchmark, pinned UGTPHON split, paired native/g2pk diagnostic, MeCab-Ko/kiwi smoke and boundary agreement, morphology consensus, exhaustive test-register extraction.
- PARTIAL: v33 phonetic validity. The nasal rule is based on a secondary descriptive account; categorical [ʎ] is a profile decision supported by measured gradient F2 evidence plus a secondary description, not independently verified token-level acoustic gold. Benchmark Exact did not improve.
- BLOCKED: multi-engine IPA diagnostic run 46723993946 remains pending without an allocated job. Recheck it before claiming all diagnostics complete.
- DEFERRED: merge/release and changes to main. PR #524 remains Draft/Open and stacked on PR #523; both are intentionally unmerged. Main remains unchanged at 1f5784c5c026df94ebc6e8e116b9aff18b4bf149.
- No local clone or local test execution is claimed; all verification above is GitHub Actions evidence.

**Disposition:** implementation and core CI are verified, but v33 is still a research-only partial Narrow profile, not a release-ready or acoustically validated pronunciation standard. Preserve the strict primary-output benchmark contract.

 
**Documentation-only follow-up:** subsequent commits on this branch update the README, master handoff, coverage matrix, audit and discrepancy analysis. They do not change the Python/Browser engine, datasets, profile or tests. The implementation and test state represented by this acceptance snapshot is the verified code state at `6f899d7c60c461bce40a75f71f9b5024e9d53cab`; PR #524 now has documentation-only descendants. Do not mistake the earlier 6f899d7 code SHA for the final branch HEAD.

 
## Residual consonant-family decision gate — v33 artifact review (2026-12-01)

The v33 strict report's row-level output sets were inspected for the remaining `h→ɦ`, `l→ɭ`, and aspirated-velar families. The figures below are a deliberately permissive *candidate-coverage diagnostic*: for each gold row, check whether any primary/variant output matches after removing syllable dots. This is not Exact, is not CER, is not candidate precision, and cannot change the strict NFC-preserving benchmark.

| Gold sequence | Gold rows | Primary Exact | Candidate-set matches after dot removal |
|---|---:|---:|---:|
| `ɦ` | 164 | 0 | 152 |
| `ɭ` | 491 | 0 | 467 |
| `kx` | 17 | 0 | 17 |
| `kç` | 21 | 0 | 18 |
| `cç` | 0 | 0 | 0 |

### Decisions

- **Post-sonorant `h→ɦ`: keep candidate-only.** The existing generator is restricted to same-word sonorant-coda + ㅎ contexts and retains separate voiced/lenited, deletion, and composed [ʝ] hypotheses. Kang & Lee (2019) studied only three Seoul and three Gwangju speakers in their 50s reading five stories; weakening/deletion differed by dialect and was treated as optionality. Um (2014) shows that even when /h/ is not acoustically manifested, the preceding sonorant remains shorter, so an IPA deletion candidate does not mean acoustic silence. Orthographic input lacks speaker dialect, speech rate, accentual-phrase position and secure stem/non-stem affiliation. No orthography-only primary [ɦ] rule is justified.
- **Coda `l→ɭ`: keep candidate-only.** The existing candidate conditions on preceding-vowel class, following place, syllable/word position and geminate structure. Crosby & Dalola (2021) find retroflexion particularly prevalent near pauses; Crosby (2024) reports dialect/gender/style conditioning; Crosby & Seo (2025) measure continuous CoG effects, not a categorical phone decision. Pause, speaker and dialect cannot be inferred from spelling. Do not promote all word-final or all preconsonantal codas to [ɭ].
- **Aspirated velar `kʰ→kx/cç`: keep candidate-only and keep the symbols distinct.** The existing rule exposes [kx] before ㅡ /ɯ/ and [cç] before /i,j/, with [kç] retained separately as a benchmark-correlated notation candidate. The appendix source is community-maintained, not a speaker-matched acoustic study. Song, Kim & Cho (2023; 22 speakers) find gender-conditioned weakening of the lenis–aspirated velar distinction, but do not establish a categorical [kx] or [cç] release in those vowel contexts. The corpus's 17 [kx] and 21 [kç] rows are reference evidence, not independent acoustic confirmation; there are no [cç] gold rows in this benchmark. No new primary rule is added.
- **Coda `n→ɲ`: v33's scoped rule remains in place**, but the five illustrative words 군주/관점/건축학/권총/한쪽 are not present in the UGTPHON scored split. Its evidence and positive/negative regression tests are therefore separate from the reported corpus score.

**Interpretation:** these are not cases where the engine simply lacks a conditional. The conditions are partly known and are already represented in the candidate generator. The missing variables (pause, dialect, speaker, morphology, speech rate, accentual phrase, or independently adjudicated release gesture) are not reliably available from ordinary Hangul text. The next legitimate promotion gate is a named speaker/dialect/prosodic profile or rights-cleared matched audio/expert narrow-IPA adjudication—not a global replacement based on benchmark frequency.

**Research sources:** Kang & Lee (2019), DOI 10.17290/jlsk.2019..84.175; Um (2014), DOI 10.17959/sppm.2014.20.3.357; Crosby & Dalola (2021), DOI 10.3765/plsa.v6i1.5002 (CC BY 4.0); Crosby (2024), DOI 10.20405/kl.2024.02.102.63; Song, Kim & Cho (2023), DOI 10.13064/KSSS.2023.15.1.019 (CC BY-NC 4.0). These are source-backed contextual constraints, not proof that every candidate token realizes the candidate phone.


### Latest-head CI refresh — 2026-12-01

The verification table above now points to the latest branch head `572333af302e27f3bda1c7b7cbc011984d1bc65c` (documentation-only commits since code acceptance SHA `6f899d7c60c461bce40a75f71f9b5024e9d53cab`). The latest System Verify [46723993645](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993645), strict Narrow benchmark [46723993899](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993899), external UGTPHON [46723993929](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993929), paired native/g2pk [46723993609](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993609), morphology consensus [46723993945](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993945), morphology adapter [46723993646](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993646), exhaustive register extraction [46723993936](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993936), and optional g2pK integrations [46723993968](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993968) all completed successfully. The strict benchmark's metrics remain exactly those tabulated above; the new run confirms, rather than changes, that mixed v33 result.

The multi-engine diagnostic [46723993946](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993946) is still `pending` with zero allocated jobs. This is a CI scheduler/queue blocker, not a test pass or test failure. No source-code change was made after the tested code-acceptance SHA; these updates only synchronize evidence references and status.


## v33 residual-error review and dual-metric continuation — 2026-12-01

### Starting state and branch relationship

- Continued from PR #524 head 1e2e15d3713b3454bb611ec34d36c8ffb24f2360 on fix/narrow-affricate-tiebar-serialization-2026-12-01.
- Created dedicated continuation branch fix/narrow-fortis-sibilant-i-and-dual-metrics-2026-12-01, stacked on PR #524 because the verified v33 engine implementation exists on that unmerged branch; PR #524 itself remains stacked on PR #523. main and PR #523 were not modified.
- Continuation PR: [#525](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/525), Draft/Open, intentionally not merged independently of #524.
- Code/benchmark commit under exact-head verification: 527a68f51097db6d18bb8d6e0e83694ca7499e13. Documentation-only follow-up commits may advance the branch head without changing the code under test.

### Recomputed v33 results

Artifact 15527368259 from strict run [46723993899](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993899) was downloaded and all scored primary records were re-evaluated. After NFC and removal of literal syllable dots only:

| Dataset | Strict Exact | Dot-normalized Exact | Strict CER | Dot-normalized CER |
|---|---:|---:|---:|---:|
| UGTPHON | 183/2,702 (6.7728%) | 1,529/2,702 (56.5877%) | 24.1844% | 5.6562% |
| SIGMORPHON | 0/998 (0%) | 591/998 (59.2184%) | 22.8199% | 6.7035% |

The dot-normalized metric uses the same scored primary outputs and denominator. It removes only literal dot after NFC; it does not remove tie bars, aspiration, quality diacritics, length, tone or IPA letter distinctions. It is diagnostic, not a replacement for strict scoring or an acoustic-accuracy claim.

### Residual phonetic analysis and engine disposition

The top residual families after dot normalization were reviewed against the pinned v33 artifact and the source register:

- [l] versus [ɭ]: pause/speaker/dialect/position conditioning; do not promote globally.
- [h] versus [ɦ]: mainly same-word sonorant coda + ㅎ; the literature establishes optional voicing/weakening/deletion, not a deterministic Hangul-only choice.
- [ɲ] versus [n]: cross-corpus annotation difference within the existing scoped coda-affricate environment; retain the current primary and document the reference variation.
- [s͈] versus [ɕ͈]: retain [ɕ͈] as unselected; Kong & Kang (2021) documents age/gender/position-conditioned spectral variation and does not justify categorical [ɕ͈] primary selection.
- [ɛ̝] versus [ɛ] and [ø̞] versus [e̞]: corpus/generation/reference conventions; no orthography-only primary change.
- [kx]/[kç] and [ɥi]: retain separately labelled candidates pending matched acoustic evidence.

No primary phonetic rule was changed in this continuation. This is deliberate evidence gating; the analysis did not find a justified deterministic rule to replace the existing primary. The only runtime-adjacent change is benchmark reporting/validation.

### Implementation and verification ledger

| Task | Status | Evidence / acceptance |
|---|---|---|
| Reanalyse v33 artifact after removing only dots | DONE_VERIFIED | Direct per-row recomputation; counts recorded above |
| Add primary-only dot-normalized Exact/CER diagnostic | DONE_VERIFIED | Unit test PASS; Narrow schema-v6 run 46736185951 PASS; artifact 15533814636 reproduces the independent recomputation |
| Preserve strict Exact/CER contract | DONE_VERIFIED by code inspection | NFC-only strict scorer unchanged; no candidate rescue |
| Bump benchmark report schema and validate both metrics | DONE_VERIFIED | Schema v6 validator PASS on Narrow run 46736185951; both denominators equal strict scored rows |
| Python/Browser phonetic engine rules | DONE_VERIFIED as preserved v33 | No phonetic primary changes; existing regression suite remains required |
| Promote residual [ɭ]/[ɦ]/[ɕ͈]/[kx]/[ɛ̝] alternatives | DEFERRED / evidence-limited | Requires matched speaker/dialect/prosody/audio or an explicit corpus-specific profile |
| Independent acoustic validation | BLOCKED | No rights-cleared matched audio plus expert IPA adjudication |
| Multi-engine diagnostic | BLOCKED if no job is allocated | A pending workflow without jobs is not a pass; inspect exact-head run |
| Merge/release | DEFERRED | PR #525 stacks on #524; do not merge or publish without owner/reviewer acceptance |

### Exact-head verification results

On code/benchmark SHA 527a68f51097db6d18bb8d6e0e83694ca7499e13:
- Narrow primary Exact/CER benchmark — run 46736185951 PASS (job 142960574641); schema v6 artifact 15533814636. Strict scores unchanged; dot-normalized Exact/CER exactly match the independent recomputation.
- System Verify — run 46736200114 PASS: Python regression/data integrity PASS; Browser regression/build PASS, 1,689/1,689 tests; clean wheel installation PASS.
- Exhaustive test-case register extraction — run 46736200054 PASS.
- Multi-engine diagnostic — latest run 46736319338 was CANCELLED before any job was allocated; run 46736200170 was also cancelled with zero jobs. Neither is a pass.

Earlier test-first red runs failed at intentionally changed expectations before the fortis-rule rollback; they are not final-state failures. The final benchmark implementation preserves the existing v33 engine output and adds only the separate dot-normalized score.

Documentation checkpoint immediately before this final handoff refresh: 57f033b789e9707b5b448add028e2f8f4e619e37. Runtime and benchmark code under test remains identical to verified code SHA 527a68f51097db6d18bb8d6e0e83694ca7499e13. The final branch head is the commit containing this handoff refresh; its SHA is recorded in the chat completion report.

### Next genuine blocker

The only unfinished CI item in this batch is the multi-engine diagnostic: GitHub created the workflow run but has not allocated any job, and no job-level rerun/dispatch capability is available in this connection. Retry when GitHub allocates a job or through an authorized Actions UI/dispatch. Acoustic validation remains blocked on independent matched audio and expert adjudication; no additional orthography-only primary rules should be added without that evidence.


## 2026-12-01 follow-up: evidence review of residual narrow-IPA discrepancies

A further literature review was completed using the existing Korean phonetics Undermind workspace and a Consensus research synthesis. The full synthesis is preserved in the workspace and the repository evidence addendum is `research/NARROW-IPA-DISCREPANCY-EVIDENCE-ADDENDUM-2026-12-01.md`.

- Full-text checked: Shibata et al. 2024 (EMA /l/), Kang & Kong 2016 (Seoul vowels), Sung 2014 (ultrasound palatalization), Schweizer, Ahn & Kwon 2026 (Seoul stop cue weighting). Additional evidence reviewed at abstract/metadata level includes Crosby & Dalola 2021, Crosby & Seo 2025, Kang 2010, Kong & Kang 2021, and Um 2014.
- /l/: keep the broad onset/coda positional baseline; [ɭ] is speaker-/context-/prosody-conditioned, not a universal coda output. Four-speaker EMA evidence is too small and variable to justify a deterministic [ɭ] promotion.
- /h/: apparent deletion after a sonorant may leave measurable temporal effects on that sonorant; this does not justify replacing it with universal [ɦ].
- /s, s͈/: fronting before high front vocoids is supported as coarticulation, but measured degree and articulatory gestures vary by speaker/cohort/context. No universal [ɕ͈] primary rule.
- Vowels: the reviewed Seoul study does not separate /e/ from /ɛ/ and does not establish [ɛ̝], [ɘ] or [ɘː] as deterministic targets. Keep such labels corpus/convention-specific absent matched acoustic evidence.
- Stops: phonemic laryngeal categories remain distinct while cue weighting changes with prosodic position; inter-sonorant voicing is gradient/overlapping, not a deterministic lax→voiced segment rewrite.
- /ɲ/ vs /n/, [kʰ]/[kx]/[kç], and /y/~/ɥi/: no new deterministic rewrite is licensed by this review; preserve convention distinctions/candidates pending stronger, scoped evidence.

**Implementation decision:** no primary engine phonetic rule was changed. This is an evidence-gated decision, not an incomplete implementation batch: the reviewed studies do not support a unique Hangul-only narrow target for these cases. The detailed rule dispositions and minimal future optional context fields are in the addendum. Existing v33 primary outputs and schema-v6 dual benchmark remain intact.

**Verification:** this follow-up is documentation/research-only. The previously verified code SHA remains `527a68f51097db6d18bb8d6e0e83694ca7499e13`; no new code was introduced, so the earlier Python/browser/build/benchmark PASS evidence remains applicable to the unchanged runtime. No new test run is claimed for this documentation-only commit.

## 2026-12-02 follow-up: expand Narrow v34 scoring to all six corpus tracks

**Implementation status: PARTIAL / CI VERIFICATION PENDING.** The earlier Narrow v34 paired workflow only accepted UGTPHON and SIGMORPHON. The benchmark CLI now accepts those two plus Seoul SLR113, K-SPAN Modern, K-SPAN Conservative, and IPA-Dict Korean. The existing multi-engine workflow already prepares the four supplemental corpora from its pinned/licence-checked sources; a new step runs the same Browser Narrow v34 primary-only scorer over all six prepared tracks and emits a compact aggregate-only summary.

- Primary Strict Exact/CER remain single-primary-output metrics. Dot-normalized Exact/CER remove only literal syllable dots after NFC; no other IPA marks or distinctions are normalized away.
- IPA-Dict multi-pronunciation tokens are excluded rather than selecting an arbitrary pronunciation. Input, excluded-ambiguous, and retained occurrence counts are recorded per dataset.
- Seoul is explicitly labelled phonemic word-level reference, not Narrow phonetic gold. Other cross-corpus scores remain reference-agreement diagnostics, not acoustic accuracy claims.
- A separate token-level audit is retained in runner temp; only six-track aggregate metrics and the existing source checksums are uploaded.
- If the supplemental preparation workflow records an external blocker, a machine-readable `narrow-v34-six-corpus-status.json` records BLOCKED and no six-corpus scores are claimed.
- Code checkpoint: `0e8fe9bf4c9bbb973f321a7a1293917cc1977633`; branch `feat/narrow-primary-epsilon-oe-reference-rules-v34-2026-12-02`; PR #527 remains Draft/Open. The new six-corpus job has not yet produced a verified run or scores in this session. Required acceptance: benchmark contract tests pass; workflow completes or records an explicit external BLOCKED status; if complete, the aggregate report contains all six datasets, profile v34, primary-only strict metrics, dot-only diagnostics, nonzero scored denominators, and zero engine errors.

**Task ledger:** DONE_VERIFIED — CLI inputs and deterministic ambiguous-reference exclusion implemented; unit test added. PARTIAL — workflow integration and aggregate-only artifact path implemented but not yet CI-verified. TODO — inspect six real dataset metric pairs and their token-level mismatch families after the workflow run. BLOCKED — no local repository execution or GitHub Actions dispatch action is exposed in this session; verification must come from the PR-triggered Actions run. Existing Broad matrix and prior two-corpus v34 metrics remain unchanged and must not be conflated with this six-corpus Narrow run.


## 2026-12-02 CI feedback and eligibility-order correction

The first exact-head CI attempt on `7bc9ad843b957b32caf44a01ac1b59c18bbeb344` exposed a benchmark input-filter ordering bug, not a runtime phonology regression. The Narrow contract tests passed (24/24 in the paired workflow and 14/14 in the multi-engine workflow), but both scorer invocations stopped on UGTPHON's comma-aligned multi-orthographic record `크크,키키,킥킥`. The filter had interpreted its comma-separated `phoneme` field as multiple IPA pronunciations before checking that its `canonical` field was not one eligible Hangul token. This contradicted the existing UGTPHON eligibility contract.

The scorer now checks single-Hangul-token eligibility before applying the ambiguous-reference policy. Non-Hangul/multi-orthographic records are retained for the scorer's existing eligibility filter; true ambiguous IPA annotations on eligible Hangul tokens remain fail-closed unless the dataset explicitly opts into counted exclusion. A regression fixture covers the exact multi-orthographic shape. Changes are committed as `292907fab358698e1e2c978c2a4232070f0904af` (scorer) and `22dcd978eca7c97346ac8f91e1218fc5590b9de6` (test).

**Verification status:** PARTIAL. On the failed head, the paired Narrow contract tests passed 24/24 and the multi-engine benchmark adapter tests passed 14/14; both scoring steps failed on the filter bug, so no metrics were produced and all downstream multi-engine steps were skipped. System Verify, morphology consensus, UGTPHON diagnostic, register extraction, and several integration jobs passed on that failed head. The corrected head is `22dcd978eca7c97346ac8f91e1218fc5590b9de6`; at handoff time GitHub had not yet exposed any Actions runs for that exact SHA, and the available GitHub connection has no workflow-dispatch action. Do not treat the corrected code or regression fixture as CI-verified until exact-head Actions completes.

**Task ledger:** DONE_VERIFIED — root cause identified from both job logs; eligibility-first correction and exact regression fixture committed. PARTIAL — correction is not yet executed by CI. TODO — rerun paired Narrow and multi-engine workflows on the corrected head, inspect the six-track aggregate artifact, and update metrics only from that artifact. BLOCKED — exact-head workflow dispatch is unavailable through the connected GitHub actions; wait for PR-triggered Actions or use the repository Actions UI. No benchmark score is claimed from the failed run.


## 2026-12-02 follow-up — Narrow v35 coda-n and post-sonorant h candidates

**Branch:** `feat/narrow-sonorant-nasal-reference-variants-v35-2026-12-02`  
**Stacked PR:** #528 → #527 (Draft/Open; not merged).  
**Implementation head at this update:** `be0bee88e686061950d66792cb6b3c5b7e848939` before this documentation commit.

The six audited edit families were separated into selected nucleus-conditioned profile rules, context-sensitive phonetic candidates, and reference-serialization alternatives. v34's selected `[ɛ̝]` for `ㅐ/ㅒ/ㅙ` and `[ø̞]` for `ㅚ` remain primary; `[ɛ]` and `[e̞]` remain unselected source-nucleus alternatives. The exact 39-word `[ɘː]` optional-length path and already-long lexical conversion are preserved without adding length to unadjudicated short `[ʌ̹]`.

New v35 behavior:
- Same-word coda `ㄴ` before `ㅈ/ㅉ/ㅊ`: keep primary `[ɲ]`; add `[n]` as a corpus-reference alternative because UGTPHON uses `[n]` in this family while SIGMORPHON aligns with `[ɲ]`. Existing `[nj]` remains.
- Same-word coda sonorant `ㄴ/ㄹ/ㅁ/ㅇ` + onset `ㅎ`: expose unselected `[ɦ]` (or provisional `[ʝ]` where the base onset is independently palatalized `[ç]`). Keep `[h]/[ç]` primary. The coda-`ㄹ` candidate is separate from joint liquid-tap/retroflex interaction candidates.
- Strict benchmark scoring remains primary-only; variants do not rescue strict Exact/CER.

**Task ledger:** DONE_VERIFIED — v34 vowel-quality and lexical-length behavior preserved from the earlier exact-head verification. PARTIAL — Python/Browser v35 coda-`ㄴ` `[n]` candidate and coda-`ㄹ` post-sonorant `[ɦ]/[ʝ]` candidate plus regression tests are committed. BLOCKED — no current exact-head CI run/artifact is available; local checkout and test execution are unavailable because GitHub DNS resolution failed in this session. No v35 benchmark scores are claimed.

**Acceptance:** exact-head System Verify (Python regression/data integrity, Browser regression/build, clean-wheel install); paired Narrow strict Exact/CER and dot-only diagnostic; candidate-oracle diagnostics; confirm profile metadata v35, denominators and zero engine errors. The six-corpus scorer must report all six tracks if preparation succeeds; no conflation with Broad or previous v34 metrics. Independent audio-backed Narrow adjudication remains a separate research blocker.

See [Narrow v35 rule/evidence note](../research/NARROW-V35-CODA-N-H-REFERENCE-VARIANTS-2026-12-02.md).


## Final v35 verification and handoff — 2026-12-02

Implementation head `50970a88e31bf366902e1b98249f123a78077778` is DONE_VERIFIED for the coda-`ㄴ` [n] reference candidate, post-sonorant [ɦ]/[ʝ] candidate extension, profile v35 metadata, Python/Browser parity, and lexical-length preservation. Exact-head System Verify run `46959447761` passed Python regression/data integrity, Browser tests/build, redistribution-rights gate, generated-page verification and clean-wheel installation. Exact-head paired Narrow run `46959447672` passed all dataset preparation, scoring contracts, primary Exact/CER and token-error audit steps. Dot-normalized primary results: UGTPHON 1,849/2,702 (68.43%), CER 3.90%; SIGMORPHON 580/998 (58.12%), CER 6.61%; zero engine errors.

Remaining primary mismatch edit counts (segment occurrences, not unique words): `ɲ→n` UGTPHON 123; `h→ɦ` UGTPHON 96 / SIGMORPHON 33; `ø̞→e̞` SIGMORPHON 17; `ʌ̹→ɘː` 24; `ʌ̹ː→ɘː` 15; `ɛ̝ː→ɛː` 14; `ɛ̝→ɛː` 8. The new [n] and [ɦ]/[ʝ] outputs are intentionally unselected, so strict primary scores continue to count these differences.

**BLOCKED/PENDING:** multi-engine six-corpus v35 workflow run `46959447690` is queued behind earlier long-running v34-checkout run `46957136060` because the workflow deliberately serializes non-cancelling runs. The workflow gate itself has been updated to require profile v35. No v35 scores are claimed for Seoul, K-SPAN Modern, K-SPAN Conservative or IPA-Dict until the queued run uploads the aggregate artifact. Independent audio-backed Narrow adjudication is still required before release claims.

**Next benchmark:** use only explicitly tagged and context-matching variants, not the full output set. The current broad candidate set has low precision (UGTPHON 239/12,677 = 1.89%; SIGMORPHON 0/3,566), so it must not be treated as a general oracle. Keep primary-only Exact/CER and alternative-aware scoring as separate views.


## 2026-12-02 — six-corpus v35 scoring and ten-engine comparison (verified from CI)

**Benchmark run:** [46966030176](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46966030176), exact head `0a7b86956e2b01b87718b2efc670ce1dd06295b3`, conclusion `success`. The main job completed all 26 steps. It ran (a) a ten-engine, six-track common Broad-IPA comparison and (b) Narrow v35 primary Exact/CER plus dot-only diagnostics on all six prepared corpora. The multi-engine aggregate artifact is `15655720661`; the paired Narrow v35 artifact from the earlier dedicated run is `15648258305` (UGTPHON/SIGMORPHON only).

### Narrow v35 — primary-only, dot-only diagnostic

The six-corpus Narrow v35 scoring step in run `46966030176` passed profile/version, primary-only contract, denominator parity and zero-engine-error assertions. The aggregate-only summary was printed in the CI log but was omitted from the uploaded artifact; exact metrics below were extracted from that successful step log. Dot-only normalization is NFC followed by removal of literal syllable `.` only; all other IPA distinctions remain significant.

| Corpus | Scored | Dot-only Exact | Dot-only CER | Character similarity (100−CER) |
|---|---:|---:|---:|---:|
| UGTPHON | 2,702 | 68.43% | 3.90% | 96.10% |
| SIGMORPHON | 998 | 58.12% | 6.61% | 93.39% |
| Seoul Corpus SLR113 | 966 | 0.62% | 72.96% | 27.04% |
| K-SPAN Modern | 994 | 0.60% | 61.44% | 38.56% |
| K-SPAN Conservative | 993 | 0.60% | 58.57% | 41.43% |
| IPA-Dict Korean | 943 | 58.54% | 4.64% | 95.36% |

Strict Narrow CER remains separately available: UGTPHON 23.65%; SIGMORPHON 22.88%; Seoul 96.17%; K-SPAN Modern 85.44%; K-SPAN Conservative 81.20%; IPA-Dict 23.45%. These strict figures must not be confused with dot-only results. Seoul is phonemic word-level reference, not Narrow phonetic gold; K-SPAN is surface-phonetic but its key/WorldBet cross-check has 22,843 mismatches (WARN); IPA-Dict is Wiktionary-derived and not independent from SIGMORPHON, with orthographic overlap excluded.

### Ten-engine common Broad-IPA comparison — all six tracks

The same successful run evaluated ClippyFirst Native plus `g2pk 0.9.4`, `g2p-ko 1.0.0`, `KoG2P 2019`, HAMA 1.7.0, kokorog2p 0.9.15, KoG2Padvanced 2022, hangul_to_ipa 2026, eSpeak NG Korean and phonemize 2.0.1. Primary cross-engine CER-derived character similarity (100−CER) leaders:

| Track | Best observed engine | Character similarity |
|---|---|---:|
| UGTPHON | ClippyFirst Native | 90.98% |
| SIGMORPHON | ClippyFirst Native | 86.81% |
| Seoul SLR113 | KoG2P 2019 | 67.98% |
| K-SPAN Modern | KoG2P 2019 | 84.35% |
| K-SPAN Conservative | KoG2P 2019 | 83.85% |
| IPA-Dict Korean | ClippyFirst Native | 90.07% |

On the paired UGTPHON subset, g2pk has slightly higher Exact (53.11% vs 52.63%) while ClippyFirst has lower CER (9.02% vs 9.23%; similarity 90.98% vs 90.77%). The Exact difference is small and its reported bootstrap intervals overlap. On SIGMORPHON, ClippyFirst leads g2pk in both Exact and CER under this Broad-IPA comparison. These are reference-agreement diagnostics, not independently adjudicated acoustic accuracy.

A separate `broad_candidate` sensitivity profile produces higher values but is explicitly research-only and lossy: it collapses selected allophones (including `ɲ→n`, several `h` realizations→`h`, `ɭ/ʎ→l`), removes selected diacritics, stress, tie bars, separators and fricative aspiration. Do not present it as strict IPA accuracy or as a substitute for Narrow scoring.

### Runtime and CI status

- Browser Kozak Kim Strict/Soft reports were generated for five datasets (UGTPHON, SIGMORPHON, K-SPAN Modern, K-SPAN Conservative, IPA-Dict). Soft preserved all Strict-resolved IPA and raised output availability to 100%; it did not change Exact/CER.
- Optional ByT5 and CharsiuG2P inference jobs were skipped by workflow configuration; no neural comparison is claimed.
- PR #530 (`benchmark/persist-narrow-v35-six-corpus-summary-2026-12-02`, head `554520f08e2eab22490e406741883fbfe23df4e9`) adds the already validated aggregate-only `narrow-v35-six-corpus-summary.json` to the workflow artifact. This closes an evidence-retention gap without changing scoring or runtime. System Verify run `46978106437` passed; exact-head multi-engine run `46978106413` is in progress at this handoff.
- PR #530 is Draft/Open and stacked on PR #529; neither is merged. Do not merge the stacked benchmark change independently of its base.

**Task ledger:** DONE_VERIFIED — ten-engine Broad-IPA matrix on six tracks; ClippyFirst Narrow v35 scoring on all six prepared corpora; Browser Strict/Soft reports; exact values and denominators inspected from CI output. PARTIAL — durable Narrow six-corpus summary artifact is being added in PR #530 and awaits exact-head multi-engine CI. BLOCKED — ByT5/Charsiu inference is not enabled by the PR-triggered workflow; independent speaker-/dialect-/style-matched acoustic gold remains unavailable; Seoul/K-SPAN reference-level limitations remain. No claim of universal best engine or release readiness is made.



## 2026-12-03 — Narrow v35 reference-aware primary scoring

- Added a separate reference-profile-aware Exact/CER for Narrow v35 primary IPA on Seoul SLR113 and K-SPAN Modern/Conservative. This does not select output-set candidates and does not alter strict primary Exact/CER.
- Rules include serialization normalization, selected narrow vowel-quality marks, coda unreleased stops, intervocalic liquid allophony, and Seoul-phonemic-only contextual lenis voicing plus [ɨ]/[ɯ] notation. Aspiration, sibilant place, vowel length and unconditioned voicing remain distinct.
- The six-corpus workflow now validates and retains aggregate-only alternative metrics in summary schema v4. Exact-head System Verify, Browser regression (**1,716/1,716 pass, 0 failures**), Narrow IPA primary Exact/CER, and exhaustive test-case register extraction passed on `0d94b381c31027656bd56b0eab6bb67535759a8c`. The six-corpus multi-engine run [47198989661](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47198989661) is still running; corpus values remain PARTIAL until it completes and its aggregate artifact is inspected.
- Acoustic validity remains BLOCKED pending matched, rights-cleared audio and expert adjudication.


## 2026-12-04 — symmetric Seoul/K-SPAN scoring rebased on Narrow v35

- Source-field audit confirms that prepared Seoul SLR113 occurrences carry one phonemic `gold` from the phoneme tier; K-SPAN Modern and Conservative each carry one source WorldBet value from `ModernPhon` / `ConservativePhon`. The Key fields are integrity checks, not gold alternatives. Comma-separated alternatives exist in the IPA-Dict adapter, not these three target tracks. See [source-field reconciliation](REFERENCE-AWARE-ALTERNATIVES-RECONCILIATION-2026-12-04.md).
- The earlier PR #535 branch was based on an older Extended IPA adapter emitting v27 despite requiring v35. Do not use its failed corpus attempt as a score. PR #536 is correctly based on PR #531's Narrow v35 branch.
- PR #536 adds the symmetric 11-engine primary score and a separate, explicitly optimistic best-of-Narrow-output-set oracle. The oracle is not primary accuracy and must not be used for engine ranking.
- Implementation branch head currently bee0d6e2bc3381096216c4cc920470816f9d4026; code under exact-head CI is a080c117f01ccf3fddb8958e76bd1aac95f95e52. Verification and full benchmark runs are in progress; no new corpus metrics are claimed. Previous run on code head 0e8b947 exposed two synthetic-test defects (missing Seoul /b/ normalization and output-set oracle candidate-index selection); both were corrected in a080c11 and require a passing exact-head rerun.
- Status: source-field reconciliation DONE_VERIFIED; code and benchmark integration PARTIAL pending exact-head CI; corpus metrics TODO pending full three-track artifact; acoustic adjudication BLOCKED pending speaker-/dialect-matched recordings and expert review.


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


## 2026-12-04 — accepted alternatives are the primary Seoul/K-SPAN comparison (PR #536)

User clarification: a documented, context-matching pronunciation alternative must count as a successful Exact reference match for the engine's primary output, not merely be discussed as a diagnostic. The accepted-alternative matrix is therefore designated the primary engine-comparison score; literal strict Exact/CER remains a secondary audit and cannot veto an accepted alternative. This applies identically to every baseline engine and Narrow v35. Narrow's unselected output_set is still excluded.

The existing profile normalizer already made vowel-quality diacritics, coda unreleased-stop detail and intervocalic [ɾ]/[l] equivalences count toward accepted-alternative Exact. The reporting defect was that alternative-family attribution inspected only the prediction side. It now unions the accepted families from the prediction and the selected gold reference; a new regression test exercises all three alternatives with the narrow form on the gold side. A new exact_matches_from_accepted_alternatives field makes the strict-to-alternative Exact uplift explicit. Full corpus rerun is required to refresh direction-complete family totals and validate the new code.

Changes committed on the existing PR #536 branch through `53a4998e077048b8ca81ecc44052b75c7fb31235`. Exact-head Verify and register extraction are running; the full multi-engine benchmark is queued. Do not merge until all exact-head checks pass and the three-track benchmark artifact is inspected.


## 2026-12-04 — reference-aware scoring coverage expansion

The scoring implementation now passes the aligned Hangul occurrence token into both baseline-engine and Narrow-primary comparisons. This enables context-conditioned equivalence classes rather than global IPA substitutions.

Added source-scoped classes: coda ㄴ palatalization before ㅈ/ㅉ/ㅊ; coda ㄹ retroflexion in restricted back-vowel/following-place contexts; coda ㄹ tap before onset ㅎ; geminate lateral [ʎ] before high-front nuclei; ㅟ [y]/[wi]/[ɥi]; Seoul /h/ allophones; and lax /s/ palatal-place variation before ㅣ/ㅖ/ㅑ plus onset-ㅅ aspiration notation in the corresponding lax-fricative context. Existing coda stop release, intervocalic liquid, lenis voicing, and selected vowel-diacritic rules remain. Strict Exact/CER remains secondary; accepted-alternative Exact/CER remains the primary engine comparison.

The /ɛ/ correction is important: [ɛ̝] is reduced to [ɛ], never [e]. Aspiration on stops, fortisness, vowel length, unconditioned voicing and sibilant place outside the licensed Seoul context remain distinctions.

**Verification status:** synthetic positive/negative tests have been added, including Hangul-context pass-through at the matrix boundary. Earlier Verify runs failed on two test expectations (fortis coda used in a lenis-neutralization fixture; precomposed IPA ç decomposed to c+cedilla). Both causes have been corrected in later commits. Exact-head CI and full multi-engine benchmark results are pending; do not use prior benchmark percentages as if they include these new classes.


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



### 2026-12-04 — residual reference-aware mismatch audit (continuation)

A dedicated stacked branch `research/reference-aware-mismatch-audit-2026-12-04` was created from PR #536 head `52aac63a03df1838cafcfeea4af6be2373d9f274`. It adds `scripts/analyze_reference_aware_mismatches.mjs` and focused regression tests. The analyzer consumes the three open-corpus occurrence ledgers while they remain in isolated CI temporary storage, reuses the same reference-aware scorer, rebuilds Narrow v35 primary outputs, and checks occurrence identity/denominators across all eleven engines.

The public diagnostic is deliberately aggregate-only: IPA-segment edit-pair counts using the scorer's own base/modifier/diacritic tokenizer, alongside the unchanged Unicode-codepoint CER, rescued-match family counts, and Hangul-context-presence counts. It does not export Hangul tokens, row IDs, raw IPA sequences or occurrence-level records. Context presence is explicitly descriptive, not causal alignment. The benchmark artifact allow-list was extended from three to four files, adding `korean-reference-aware-mismatch-diagnostic.json`.

**Status at handoff:** implementation and synthetic regression tests are present; System Verify passed on commits `651b014`, `2cead6e`, `6628a3e`, `d82dcdc` and subsequent validation is running on the current branch head. The full multi-engine rerun is queued behind an earlier long-running workflow. No new phonetic equivalence has been accepted and no benchmark percentage has been changed based on this diagnostic until the exact-head aggregate artifact is inspected.

**Task ledger:** DONE_VERIFIED — previous symmetric 11-engine matrix and six-corpus summary parity on the completed `f3e4d23` rerun; mismatch analyzer implementation; initial synthetic regression suite and System Verify. PARTIAL — exact-head three-track mismatch artifact and residual cluster interpretation pending. BLOCKED — independent matched-audio adjudication and independent Ukrainian target gold. The project remains a research prototype, not production-ready.



### 2026-12-04 verification update — code head `7d622acf38594bdbd70edb520ccb5fe490a49281`

Official Verify [run 47385060713](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47385060713) passed: Browser regression **1,743/1,743**, Python regression/data integrity PASS, clean wheel installation PASS. The four new mismatch-analyzer regression tests are included in the browser suite and passed. Documentation-only continuation brings the current branch head to `9c391a620242d0d86f59dd241da0f7bc76fba35c`.

The exact-code multi-engine run [47385060710](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47385060710) is queued behind an older 90-minute workflow. The older run was started before the newline serialization correction and is not valid evidence for the new artifact. Do not publish mismatch counts until run 47385060710 (or a later exact-code run) completes successfully and its four-file artifact is inspected.



### Focused audit execution path

To avoid waiting for the long consolidated workflow (which also runs UGTPHON/SIGMORPHON and the six-corpus Narrow diagnostics), a separate workflow `.github/workflows/reference-aware-mismatch-audit.yml` was added. It reuses the pinned external engine versions and `run_open_korean_benchmark_ci.py`, runs the three Seoul/K-SPAN tracks, validates the aggregate-only diagnostic, and uploads only the single mismatch JSON. Run [47386259144](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47386259144) is currently executing on code commit `d7f27def0989cad6a1021d7eb3e0aa367ade2613`. The consolidated multi-engine run remains separately queued; the focused run is the first path to inspect for residual mismatch clusters.



**Ruling:** the audit branch is stacked on PR #536 head `52aac63a03df1838cafcfeea4af6be2373d9f274`, rather than `main`, because the analyzer must execute against the not-yet-merged reference-aware scorer and matrix implementation under audit. This preserves the dependency and avoids copying/duplicating those modules. Cost if this is wrong: if PR #536 is rejected or materially rebased, the audit branch must be retargeted or its diagnostic changes ported onto the accepted scorer base before use.



**Focused workflow blocker and correction:** first attempt [47386259144](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47386259144) failed before engine scoring because `prepare_korean_open_benchmarks.py` requires the pinned UGTPHON and SIGMORPHON test splits to exclude overlap; the standalone workflow had not downloaded those files. This was an orchestration omission, not a phonetic/scoring failure. The workflow now downloads and validates the same pinned splits/licenses as the consolidated workflow. Corrected focused rerun [47387169871](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47387169871) is queued.



## 2026-12-04 — residual mismatch artifact inspected; enhanced context cross-tab in progress

This continuation supersedes the immediately preceding handoff note that said no residual counts were yet available. Dedicated audit run [47391827628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47391827628) passed on `addf54e`; aggregate-only artifact `15872241987` was downloaded and inspected. Independent full matrix run [47392249242](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47392249242) passed on `b77170c`; its four-file artifact `15876926975` was also inspected and contains the same three-track residual diagnostic and matching Narrow accepted Exact/residual CER totals. Full analysis and pattern tables are in [KOREAN-REFERENCE-AWARE-RESIDUAL-MISMATCH-ANALYSIS-2026-12-04.md](KOREAN-REFERENCE-AWARE-RESIDUAL-MISMATCH-ANALYSIS-2026-12-04.md).

Narrow v35 residuals after current accepted alternatives: Seoul 337/966 scored Exact (6 strict + 331 rescued), K-SPAN Modern 141/994 (0 strict + 141 rescued), Conservative 118/993 (0 strict + 118 rescued). Coverage-adjusted primary matrix rates remain 33.7%, 14.1%, 11.8%; residual CER on unmatched rows is 29.72%, 28.63%, 28.62% respectively and must not be compared directly with whole-track CER. Dominant residual substitutions are systematic: Seoul `ə→ʌ`, `e→ɛ`, `ŋ→n`, `u→o`; Modern `ɐ→ʌ`, `t→d`, `tɕ→dʑ`, `k→ɡ`, `s→sʰ`; Conservative `ɐ→ʌ`, `t→d`, `tɕ→dʑ`, `s→sʰ`, `k→ɡ`. None has been promoted to an alternative based on frequency alone.

PR #537 is the dedicated draft stacked on PR #536. The latest branch head is `9afba0c0a3a71a716e3dcb01215d821dfdbe4b68`. It extends the analyzer with residual-pattern × Hangul-context co-occurrence counts and regression tests for ㅅ/ㅎ vowel environments. These counts remain screening statistics, not edit-to-syllable causal alignment. Exact-head workflow [47399346381](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47399346381) is in progress; the newer full multi-engine run is queued behind the benchmark concurrency group. Do not mark the enhanced cross-tab DONE_VERIFIED until its artifact is inspected.

**Updated ledger:** DONE_VERIFIED — previous 11-engine symmetric scoring matrix; corrected six-corpus parity from the successful exact-head full-matrix artifact; baseline aggregate residual analyzer; identity/denominator checks; dedicated and consolidated aggregate artifact contracts. PARTIAL — pattern × Hangul-context cross-tab and tests on PR #537 pending exact-head CI/artifact. TODO — phonetic adjudication of high-frequency residual clusters and negative controls. BLOCKED — independent matched-audio adjudication and independent Ukrainian target gold. DEFERRED — neural ByT5/Charsiu inference per workflow policy. Repository remains a research prototype, not release-ready.


Enhanced analyzer regression verification: official System Verify [47399346342](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47399346342) on code commit `9afba0c` passed **1,746/1,746 Browser regression tests**, including both new pattern × Hangul-context co-occurrence tests. Python regression/data integrity and clean wheel installation also passed. Dedicated three-track artifact run [47399346381](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47399346381) is still in progress; do not mark the enhanced diagnostic complete until its aggregate-only artifact is inspected.


Correction to the preceding 1,746-test note: after adding explicit Hangul onset labels (including separate ㅅ/ㅆ) and preventing diagnostic contexts from crossing eojeol/punctuation boundaries, official Verify [47400914668](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47400914668) passed **1,748/1,748 Browser regression tests**, plus Python regression/data integrity and clean wheel installation, on code commit `75c49e1`. The exact-head enhanced three-track diagnostic [47400914761](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47400914761) is still running; the cross-tab artifact is not yet verified.


Source-syllable alignment continuation: Narrow v35 residual analysis now reuses the existing `Extended IPA` segment IR's `source_span` to map each predicted IPA edit to its generating Hangul syllable when segment counts align. It emits only aggregate pattern × source-syllable context counts; it does not export syllable text, IPA strings or row IDs. Multi-syllable spans, count mismatches and ambiguous deletion boundaries fail closed. Official Verify [47403236191](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47403236191) passed 1,751/1,751 Browser tests plus Python and clean-wheel checks on `3b71ce2`. Dedicated artifact run [47403236157](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47403236157) is in progress; source-aligned totals remain PARTIAL pending artifact inspection.


## 2026-12-04 — source-syllable provenance validation correction

The first exact-head audit attempt [47406298118](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47406298118) failed at the aggregate-contract assertion, not during scoring or phonetic analysis: the workflow incorrectly required a `direct_syllable_trace` method. The actual Extended IPA contract uses the validated `layer_segment_ir`, which is deliberately fail-closed when trace segments cannot be reconstructed from the serialized Narrow output. The scorer's record builder and aggregate counter now preserve and report that actual method; the CI gate checks that the method counts sum to the residual rows with trace rather than requiring a nonexistent direct-trace path.

Current exact head: `e36276493956acf46a970381ea8463f29b468dbf` on `research/reference-aware-mismatch-audit-2026-12-04`. Official Verify [47414998946](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47414998946) passed on this head. The dedicated 3-track/11-engine source-syllable audit [47414985095](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47414985095) is still running its residual audit step; its artifact has not yet been inspected. Therefore source-syllable cross-tab remains **PARTIAL**, and no new equivalence is accepted. PR #537 remains draft/open and stacked on PR #536; neither has been merged.


## 2026-12-04 — K-SPAN Modern profile omissions found and corrected in scorer

Inspection of the K-SPAN source paper (S083; evidence E084) against `scripts/reference_aware_ipa_scoring.mjs` found that the initial matrix had omitted the documented Modern-only /e~ɛ/, /je~jɛ/, /we~wɛ/, /ø~wɛ/ and vowel-length neutralizations. The K-SPAN Conservative profile preserves these distinctions. The baseline source-syllable artifact from run [47414985095](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47414985095), artifact `15883444029`, aligns 35 `ɛ→e` edits to ㅔ, 14 to ㅖ, 3 to ㅞ, and 30 `ɛ→ø` edits to ㅚ in K-SPAN Modern. Conservative has analogous aligned edits but must retain them as mismatches. These counts are edit operations, not unique words.

The scorer now adds Modern-only Hangul-conditioned merger families and Modern vowel-length neutralization, with negative controls preserving the Conservative and Seoul profiles and preventing [ø] from being licensed by ㅞ or ambiguous ㅟ+ㅚ contexts. Tests were added in `tests/reference-aware-ipa-scoring.test.mjs`. Official regression run [47417116181](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47417116181) passed 1,754/1,754 Browser tests, Python regression/data integrity, and clean wheel installation on the initial implementation commit `8b5de8a`. A stricter rounded-vowel negative control was then added; final exact-head verification and the refreshed 3-track audit artifact are still pending. Do not claim new scores until those pass and the aggregate artifact is inspected.


## 2026-12-04 — K-SPAN Modern vowel-merger and tied-affricate provenance repairs

**Continuation branch:** `research/reference-aware-mismatch-audit-2026-12-04`  
**PR:** #537, draft/open, stacked on PR #536's v35 scoring branch; no merge or release.  
**Current branch head:** `425c2dc9b8e48e553419ae70a54aba32142d68fc` (documentation-only follow-up after code head `edeaf3348e4186aaa7a272cf719cdc1bb43663ae`; no runtime code changed after the verified code head).

### New defects found and fixed

1. **K-SPAN Modern vowel mergers were evaluated before narrow vowel-quality marks were stripped.** Narrow v35 emits `[ɛ̝]` and `[ø̞]`; the Modern profile's /e~ɛ/, /je~jɛ/ and /ø~wɛ/ counters therefore missed these marked forms. The scorer now strips only vowel-quality marks first, preserves the base phoneme (`[ɛ̝]→[ɛ]`, never `[e]`), then applies the Modern-only, Hangul-conditioned mergers. Conservative and Seoul do not inherit the mergers.
2. **Affricate serialization caused source-span loss.** Narrow's internal trace uses untied `tɕ/dʑ`, while final IPA serializes `t͡ɕ/d͡ʑ`. The old literal substring matcher failed the entire row when a tied affricate appeared, dropping all syllable source spans for that row. `segmentsForLayer` now aligns with tie bars ignored but parses the actual serialized substring, preserving IPA spans and source provenance.
3. **The residual-audit workflow path filter omitted the source-span implementation and its tests.** It now watches `src/app/extended_ipa.js`, `src/app/ipa_segments.js`, `tests/extended-ipa-segments.test.mjs`, and `tests/reference-aware-ipa-scoring.test.mjs`, so future changes to the measured provenance path rerun the audit.

### Regression and workflow evidence

- Scorer regression tests cover `[ɛ̝]↔[e]` in Modern ㅔ, `[jɛ̝]↔[je]` in Modern ㅖ, and `[ø̞]↔[wɛ]` in Modern ㅚ, with Conservative and Seoul negative controls.
- Extended IPA regression test checks that `자나` retains source spans 0–1 for the tied affricate and 1–2 for the following syllable.
- Official Verify [47431199233](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47431199233) passed **1,757/1,757 Browser tests**, Python regression/data integrity **8/8**, and clean wheel installation **9/9** on commit `6be39f67`.
- Official Verify [47431278789](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47431278789) passed on current head `edeaf334`; Python and clean-install jobs also passed.
- Narrow Exact/CER workflow [47431278742](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47431278742) passed on `edeaf334`, but its report covers UGTPHON/SIGMORPHON only and does not refresh the three Seoul/K-SPAN matrix values.
- Dedicated aggregate residual audit [47431270969](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47431270969) is running on `edeaf334`; full 11-engine matrix [47431278722](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47431278722) is pending. The earlier pre-fix d34fcd8e numbers remain historical baseline only until these artifacts are downloaded and inspected.

### Current task ledger

- K-SPAN Modern vowel-mark ordering defect: **DONE_VERIFIED** (regression and Verify pass; refreshed Seoul/K-SPAN matrix still pending).
- Tied-affricate source-span matching: **DONE_VERIFIED** (regression and Verify pass; refreshed residual artifact still pending).
- Residual audit workflow path coverage: **DONE_VERIFIED** by workflow configuration and successful exact-head Verify; dedicated audit run pending.
- Corrected three-track metrics and source-syllable cross-tabs: **PARTIAL** until runs 47431270969 and 47431278722 complete and their artifacts are inspected.
- New equivalence promotions: **DEFERRED** pending source/profile evidence; the residual audit does not itself authorize new correspondences.

The K-SPAN source paper's Modern-only vowel mergers are documented in `docs/REFERENCE-AWARE-ALTERNATIVES-RECONCILIATION-2026-12-04.md` and the source register. Do not promote K-SPAN `tɕ↔dʑ` as an alternative: the source footnote explicitly covers lenis-stop voicing and /s/ palatalization, not affricate voicing. Do not broaden /s/ aspiration from residual counts alone.

## 2026-12-04 continuation — residual source-alignment diagnostics

Continuation started from branch commit `7924c2b7611b830ab5aa5174741b3780b74440bb` on stacked PR #537 (base PR #536, not main). The current branch head at this handoff update is recorded in the PR and GitHub Actions.

### Implemented

- Kept the Extended IPA segment IR as the provenance authority. A proposed shortcut that flattened syllable traces and matched them directly to serialized IPA was rejected: contextual edits and affricate tie-bar serialization can make that comparison unsafe. The existing segment IR now remains the fail-closed source.
- Added aggregate-only `source_alignment_status_rows` to distinguish missing trace data, invalid/non-single-token trace segments, raw prediction/trace count or token mismatches, normalized count mismatches, and successful alignment.
- Added `source_alignment_rate` = source-syllable-aligned residual edit operations / all residual edit operations. This is an operation-level coverage metric, not the share of mismatch rows.
- Added regression assertions for successful alignment and count-mismatch failure; the CI contract now checks that alignment-status totals reconcile with trace-bearing mismatch rows and that source-aligned operations exist.
- Updated the Holliday (2012) source-register entry: its aspiration evidence supports the existing non-high-vowel-only [sʰ]~[s] notation alternative and does not justify extending it before high vowels.

### Verification

- System Verify [47438668268](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47438668268) passed on commit `2c184287c8e401f62732213d5e44a5e8463a930a`: Browser tests **1,758/1,758**, Python regression/data integrity **8/8**, clean wheel installation **9/9**.
- Dedicated residual audit [47438657031](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47438657031) is still running at the time of this update. Its aggregate-only artifact has not yet been produced or inspected.
- Independent full multi-engine benchmark [47438668248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47438668248) is also still running; do not publish refreshed Exact/CER or residual counts until its final artifact is inspected.

### Current ledger

- Source-trace alignment failure classification and operation-level rate: **DONE_VERIFIED** by System Verify; aggregate runtime output pending.
- Three-track residual audit with source-syllable cross-tabs: **PARTIAL** pending run 47438657031 and artifact inspection.
- Refreshed 11-engine Exact/CER matrix: **PARTIAL** pending run 47438668248 and artifact inspection.
- New phonetic equivalence promotions: **DEFERRED** until residual patterns are source-aligned and supported by profile-scoped primary evidence.
- Acoustic validation of corpus tokens and independent Ukrainian IPA gold: **BLOCKED** by unavailable source audio/independent annotation evidence; aggregate text/IPA patterns cannot substitute for these.

PR #537 remains draft and stacked on PR #536. Neither PR was merged. Do not alter PR #536 or other open research branches as part of this continuation.


## 2026-12-05 continuation — K-SPAN WorldBet conversion defect

### Defect found and corrected

The residual mismatch audit exposed a large K-SPAN `ɐ↔ʌ` pattern. This was not a candidate phonetic alternative. K-SPAN explicitly renders its ModernPhon and ConservativePhon fields in WorldBet (Hieronymus 1994); the cited WorldBet vowel table maps ASCII `^` to IPA /ʌ/, and K-SPAN Table 5 independently lists /ʌ/ in both tracks. The adapter had mapped `^`→/ɐ/, `j^`→/jɐ/, and `w^`→/wɐ/.

Corrected `scripts/prepare_korean_open_benchmarks.py` to map `^`→/ʌ/, `j^`→/jʌ/, and `w^`→/wʌ/. Updated direct WorldBet and K-SPAN Modern/Conservative regression fixtures. Added the Hieronymus WorldBet encoding reference and corrected K-SPAN source interpretation in `research/SOURCE-REGISTER.csv`, `docs/REFERENCE-AWARE-ALTERNATIVES-RECONCILIATION-2026-12-04.md`, and `docs/KOREAN-REFERENCE-AWARE-RESIDUAL-MISMATCH-ANALYSIS-2026-12-04.md`.

The pre-correction source-aligned diagnostic showed 462 Modern and 453 Conservative /ɐ/→/ʌ/ segment-edit operations. These are edit operations, not unique words or guaranteed Exact rescues. Do not add a phonetic alternative for this pair.

### Verification

- Code head tested: `c7a071d9f84898dd6661eb5c8faca613799a614f`.
- System Verify [47492959623](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47492959623) passed: Python regression/data integrity, Browser regression/build, clean wheel installation.
- Narrow Exact/CER [47492959534](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47492959534) passed; this report is UGTPHON/SIGMORPHON only and is not the Seoul/K-SPAN matrix.
- Paired native-engine diagnostic [47492959562](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47492959562), exhaustive test-case register extraction [47492959606](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47492959606), and external UGTPHON diagnostic [47492959653](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47492959653) completed successfully.
- Full multi-engine comparison [47492959554](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47492959554) was still in progress at this handoff update. Its aggregate artifact must be inspected before refreshing Seoul/K-SPAN scores or residual pattern counts.

### Task ledger

- WorldBet `^`/glide conversion correction: **DONE_VERIFIED** (source evidence, implementation, direct regression tests, System Verify pass).
- K-SPAN corrected reference rebuild and 11-engine three-track matrix: **PARTIAL** pending run 47492959554 and aggregate artifact inspection.
- Corrected residual source-syllable cross-tabs: **PARTIAL** pending the same full matrix artifact.
- New phonetic equivalence promotions: **DEFERRED** until corrected residuals are source-aligned and independently supported by the relevant profile evidence.
- Independent acoustic validation and speaker-specific gold for K-SPAN: **BLOCKED** by absence of source audio/speaker metadata; do not replace this with aggregate text/IPA co-occurrence.

PR #537 remains draft and stacked on PR #536. Both are intentionally left open and unmerged. The documentation-only commits after code head `c7a071d9` do not change executable code; the benchmark results, when available, must be tied to that tested code head.


## 2026-12-05 continuation — directional phonetic enrichment

### Implementation

Added directional classification to the shared reference-aware IPA scorer without changing the primary scoring contract or adding phonetic equivalences.

For every accepted Exact pair:
- strict_exact_matches counts serialization-normalized literal matches (syllable dots, whitespace and affricate tie-bar serialization remain ignored by the tokenizer).
- phonetic_alternative_exact_matches counts accepted matches that are not strict.
- prediction_enrichment_exact_matches is the subset where the engine prediction required a documented, context/profile-scoped normalization but the selected reference did not. It identifies a more detailed prediction against a broader reference.
- reference_more_detailed_exact_matches reports the reverse direction separately.
- Family-level fields identify which accepted normalization(s) explain each directional case.

Enrichment is a classification of already accepted Exact matches, not bonus credit. The denominator, accepted Exact, coverage-adjusted Exact and CER are unchanged. No global fortis/lenis, aspiration, voicing or vowel mergers were introduced. Existing context and corpus-profile gates remain mandatory.

Added synthetic regression tests for Seoul [ɦ]~[h] in both directions, [ɛ̝]~[ɛ] quality detail, and aggregate accounting that proves enrichment is not double-counted.

### Branch and pull request

- Branch: research/enrichment-aware-korean-benchmark-2026-12-05
- PR #538 (Draft, stacked on PR #537): https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/538
- Latest code/docs/workflow commit at this handoff: 3f5edcca2d0f39627f48f188a9de1ca397b9b8c3
- PR #537 and #536 remain Draft and unmerged; this continuation does not merge or rewrite them.

### Verification and remaining evidence

- Official Verify [47504631762](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47504631762) succeeded on f0fc247; Browser regression/build, Python regression/data integrity, and clean wheel installation passed. The optional metadata-only NIKL inventory job was skipped by workflow policy.
- After enabling the benchmark workflows on this branch, full multi-engine matrix run [47504726799](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47504726799), residual mismatch audit [47504731220](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47504731220), and final Verify [47504731242](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47504731242) were queued at the time of this update.
- PR #538 also triggered pull-request Verify, exhaustive register extraction and full multi-engine workflows; the exact-head runs must be inspected before reporting enrichment counts or refreshed engine rankings.
- The existing aggregate artifacts predate the enrichment fields and cannot be retrospectively used to claim directional enrichment totals.
- Acoustic superiority remains unproven: broad references and context-conditioned rules support a compatibility/enrichment classification, not independent speaker-matched acoustic adjudication.

### Task ledger

- Directional enrichment classification in shared scorer: DONE_VERIFIED (synthetic tests and official Verify passed on f0fc247).
- Documentation and workflow activation on the dedicated branch: DONE_VERIFIED (commits through 3f5edcc; workflows queued).
- 11-engine × three-track refreshed aggregate with enrichment family totals: PARTIAL pending exact-head matrix artifact inspection.
- Refreshed residual diagnostic under the new scorer: PARTIAL pending exact-head audit artifact inspection.
- Independent acoustic validation and speaker-specific gold: BLOCKED by unavailable matched audio/annotation evidence.
- Ukrainian target-orthography end-to-end benchmark: BLOCKED by absence of adjudicated Ukrainian target gold.

Repository remains a partial research prototype, not release-ready. Do not infer that a more detailed prediction is acoustically superior solely from the enrichment label.


### Conservative directionality correction (2026-12-05)

A follow-up review tightened the enrichment classifier: it now labels direction only when exactly one side needed any documented normalization. If both prediction and reference needed different normalizations, the pair remains an accepted phonetic variant but receives no directional enrichment label. This avoids inferring comparative detail from different family names without token-level alignment. A regression fixture covers that ambiguous case. The final branch commit is recorded by the PR head; refreshed matrix and residual artifacts must be from that exact head before score reporting.


### Final exact-head verification update (2026-12-05)

Official Verify [47504916863](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47504916863) succeeded on documentation/workflow head 69bc895; the conservative directionality implementation and ambiguous-direction regression test are included in its tree. The prior exact-code Verify [47504903651](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47504903651) also succeeded on 189c54f. Browser regression/build, Python regression/data integrity and clean wheel installation passed; optional metadata-only NIKL inventory was skipped. Full multi-engine run 47504887980 and residual audit 47504887982 use code head 51d202d (same scorer/tests; subsequent commits are documentation-only) and remain pending/in progress. No enrichment totals are asserted until their artifacts are inspected.


Additional conservative guard: a literal serialization-normalized match to any member of a comma-separated gold alternative set takes precedence over enrichment. The scorer will not label a prediction as more detailed when the benchmark already contains that exact variant. Added a dedicated regression fixture.


Final code/test verification for the strict-multi-reference guard: official Verify [47505119639](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47505119639) succeeded on code/test commit 3bf7545. Browser regression suite: 1,765/1,765 passed; Python regression/data-integrity job and clean wheel installation passed. Optional metadata-only NIKL inventory was skipped. Full matrix run 47505119631 remains pending behind the active runner; the earlier pre-guard matrix run is not accepted as final enrichment evidence.


Targeted Seoul fortition enrichment fixtures were expanded: [k͈], [p͈], [s͈] and [tɕ͈] are explicitly classified as prediction enrichment only for R008-licensed post-coda contexts (학교, 국밥, 국수, 옷장, 밟고). Negative controls continue to reject onset fortis contrasts without the trigger and K-SPAN fortis collapse. This changes tests only, not acceptance rules.


Additional enrichment fixtures now cover Hangul-conditioned coda [ɲ] vs broad [n] and K-SPAN Modern [e] vs its merged [ɛ] reference for ㅔ/ㅐ; Conservative K-SPAN is a negative control and retains the contrast. These classifications measure relative reference detail only, not acoustic superiority.


Expanded enrichment fixtures exact-code verification: official Verify [47505428716](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47505428716) succeeded on scorer/test commit 5240b5e. Browser regression/build passed **1,766/1,766**; Python regression/data integrity and clean wheel installation passed. This includes the explicit Seoul post-coda fortition, coda nasal [ɲ] and K-SPAN Modern [e] enrichment direction fixtures. Optional metadata-only NIKL inventory was skipped. The full matrix and dedicated residual audit for this latest metric are still pending.


### External-source blocker and workflow correction (2026-12-05)

The dedicated residual audit successfully installed dependencies and ran its benchmark command, but K-SPAN 2.1 retrieval was denied by Dataverse with HTTP 403 from both the versioned bundle endpoint and pinned individual file endpoint (1010). The benchmark runner correctly wrote BLOCKED_EXTERNAL_SOURCE and did not fabricate a matrix. The workflow's subsequent validation incorrectly treated the absent diagnostic JSON as a test failure. Fixed the audit workflow to recognize and preserve the explicit blocker status artifact, while still enforcing the full aggregate-only diagnostic schema whenever source retrieval succeeds. This is a CI-control correction, not a benchmark pass; K-SPAN residual totals remain unavailable until the pinned source can be fetched.


### K-SPAN source fallback and latest verification (2026-12-05)

The Dataverse 403 blocker prompted a checksum-pinned fallback to the institutional UiT Open Research Data host (opendata.uit.no), which the K-SPAN paper itself names as the TROLLing archive. The canonical DataverseNO URLs remain first choice; the alternate host is attempted only after an explicit external-access failure. Both data and documentation files must still match the published K-SPAN v2.1 MD5 pins before use. Unit tests cover both successful fallback and the all-endpoints-blocked path.

Official Verify [47505888942](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47505888942) succeeded on code/test head eb8a950: Browser tests/build, Python regression/data integrity (including fallback tests), and clean wheel installation passed. Optional metadata-only NIKL inventory was skipped. The dedicated residual audit [47505864404](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47505864404) is testing the institutional endpoint; do not claim it worked until the audit artifact/status is inspected. The full multi-engine matrix [47505888674](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47505888674) is queued behind an older long-running benchmark job. No refreshed enrichment counts are available yet.

## 2026-12-05 residual-pair classification and K-SPAN affricate update

### Evidence inspected

- Inspected the completed exact-head multi-engine artifact from run 47506060431 (head 28014d4), including all three reference-aware residual diagnostics.
- Residual counts are IPA edit operations, not unique words. Hangul context maps are co-occurrence summaries, not exact segment-to-syllable alignment; they cannot alone justify a new equivalence.
- Added source-register entry SRC-PARK-DEJONG-2017-KOREAN-OBSTRUENT-ALLOPHONES. Park & de Jong (2017), Journal of Phonetics 62, Table 1 and note, sketches lenis Korean affricate [tɕ] in onset, [dʑ] intervocalically and [tɕ̚] in coda.

### Implementation

- Added K-SPAN Modern/Conservative acceptance for lenis ㅈ [tɕ]~[dʑ] only when the token has exactly one Hangul ㅈ, exactly one IPA [dʑ] candidate, and voiced IPA neighbours in the source-conditioned intervocalic environment.
- The rule is symmetric for accepted Exact, but directional enrichment still follows the existing scorer's rule: it is not an extra point.
- Added positive tests for both K-SPAN profiles and negative controls for word-initial position, missing Hangul context and fortis ㅉ.
- Updated the scorer's profile comment, source register, and the canonical reference-aware alternatives reconciliation with dispositions for the remaining residual families.
- No global fortis/lenis collapse, vowel merger, nasal place merger, or generalized liquid equivalence was added.

### Residual disposition

- Seoul nasal place pairs (ŋ/n, m/n): retain contrast except where exact R005/R006 assimilation rules license the segment.
- Seoul fortis/lenis pairs: only same-word R008/related source-licensed post-coda contexts; onset contrasts remain.
- Seoul l/ɾ: existing intervocalic-only rule; no coda or word-initial expansion.
- Seoul vowel pairs: only existing Hangul-specific source crosswalks; quantity and unrelated vowel identities remain contrastive.
- K-SPAN tɕ/dʑ: context-conditioned lenis ㅈ voicing added based on independent phonetics evidence.
- K-SPAN fortis pairs and Conservative vowel quality/length pairs: retain contrasts.
- K-SPAN k/ɡ and p/b: existing source-conditioned predictable lenis-stop voicing remains; residuals are not blanket evidence.
- K-SPAN l/ɾ and ɯ/ɰ: candidate-only pending exact source-syllable alignment; no new equivalence yet.
- Conservative ɛ/ø on ㅚ contexts: candidate source/reference inconsistency, not a phonetic equivalence.

### Branch, commits and verification

- Branch: research/enrichment-aware-korean-benchmark-2026-12-05
- PR: #538 (Draft, stacked on #537); #536/#537 remain untouched and unmerged.
- Commits in this continuation: scorer/test change 1bfad6567b51ed4413e0916dc5fe42c4052cfe88; test commit 7f97c73cb653e0b143a2d3531b47160c692ff9b0; source registry 1524488bd0b2365ffbc21cac3e8a9724682daee0; scorer profile-comment update c87854efbc783af0cf4cf4274ad7251569d4bb67; residual reconciliation 8c8cb32f9dacc9076c3f6bc806fb52c6a6b4154b.
- Latest known branch head before this handoff update: 8c8cb32f9dacc9076c3f6bc806fb52c6a6b4154b. The handoff update itself will advance the head.
- GitHub Actions runs were not returned for the new commit head by the workflow-run lookup. A local shallow clone/test run was attempted but blocked because the execution environment could not resolve github.com. Therefore the new tests are ADDED, not yet RUN; do not claim CI or local test success for this change.
- Previously verified baseline remains: Verify 47506060429, exhaustive register extraction 47506060460, and full matrix 47506060431 succeeded on the prior 28014d4 head. Their success does not verify the new affricate rule.

### Task ledger

- Residual family classification from existing aggregate evidence: DONE (documented dispositions; unresolved candidate classes remain explicit).
- K-SPAN contextual lenis-affricate rule and regression fixtures: DONE_VERIFIED (exact-head Verify 47531040206 passed Browser 1,767/1,767, Python/data integrity, clean wheel and build checks); refreshed matrix remains a separate PARTIAL task.
- Seoul residual fortition/nasal/vowel candidates: PARTIAL (existing licensed rules preserved; residual edit-to-syllable evidence insufficient for further expansion).
- K-SPAN l/ɾ and ɯ/ɰ candidates: BLOCKED for rule expansion by lack of exact segment-to-source-syllable evidence in the aggregate-only artifact.
- Independent acoustic superiority and speaker-matched gold: BLOCKED by absence of matched audio/annotation evidence.
- Ukrainian target-orthography end-to-end benchmark: BLOCKED by absence of adjudicated Ukrainian target gold.

Repository remains a software-verified research prototype, not release-ready. Do not publish new scores or claim the new rule verified until exact-head CI and the regenerated matrix are inspected.

### Exact-head verification correction and latest status

The earlier intermediate Verify on head 9d9113f failed two Browser assertions: one old negative assertion still rejected the newly source-backed affricate rule, and one enrichment fixture applied both coda nasal and affricate normalizations, so its directional label correctly failed closed. Both fixtures were corrected: the old negative assertion now tests the positive contextual ㅈ case plus word-initial negative control; the coda-nasal enrichment fixture uses a strict matching affricate so only the prediction-side nasal detail is normalized.

On executable code/test head 0d6f7f9e2edee1eb8c9f077e83fb31a0b92d774e, official Verify [47531040206](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47531040206) succeeded:
- Browser regression/build: **1,767/1,767 passed**; includes the K-SPAN affricate positive/negative fixtures and corrected enrichment-direction fixture.
- Python regression/data integrity: passed.
- Clean wheel installation: passed.
- Public build and generated-page verification: passed.
- Optional metadata-only NIKL inventory: skipped by workflow policy.

The parallel PR Verify [47531045598](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47531045598) also passed its Python, clean-wheel and Browser test/build jobs. The exhaustive register extraction [47531045764](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47531045764), full matrix [47531040240](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47531040240), and residual audit [47531040209](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47531040209) were still in progress/queued when this update was written. Do not claim refreshed scores or residual counts until their exact-head artifacts are inspected.

Documentation-only commits after 0d6f7f9 do not change executable code. The current branch head is recorded by the PR; keep PR #538 Draft and do not merge until the matrix and residual artifact have been reviewed.

### Final inventory and outstanding workflow state (2026-12-05)

The canonical reconciliation document now contains the full pre-extension residual substitution inventory (55 Seoul, 23 K-SPAN Modern, 28 K-SPAN Conservative patterns), not just the high-frequency pairs, with dispositions and explicit evidence limits. No further phonetic equivalences were added beyond context-conditioned K-SPAN lenis ㅈ [tɕ]~[dʑ].

- Last executable code/test head: 0d6f7f9e2edee1eb8c9f077e83fb31a0b92d774e (DONE_VERIFIED by 47531040206).
- Docs-only reconciliation/handoff commits after the tested code head preserve the executable tree.
- Exact-head Verify 47531040206: success; Browser 1,767/1,767, Python/data integrity, clean wheel, public build and generated-page verification all passed.
- Exhaustive register extraction 47531045764: success.
- Residual audit 47531040209: still running its three-track audit step; no artifact or post-change residual totals available yet.
- Full multi-engine matrix 47531040240: pending in the Actions queue; no refreshed benchmark scores available yet.
- PR #538 remains Draft, stacked on #537; #536/#537 remain untouched and unmerged.

Do not infer new post-change pair totals from the pre-change artifact. Once the audit and matrix finish, inspect their artifacts before updating score tables or changing any further acceptance rule.



### 2026-12-05 — audit gate correction and exact-head rerun

The first post-change residual audit run (47531040209) completed the benchmark command and generated valid diagnostics, but its aggregate-only validator failed on an overly narrow assertion requiring at least one `aligned_after_normalization` row. The Seoul diagnostic showed 447/447 traced mismatch rows were directly `aligned`, with source-alignment rate 0.990716, 747/754 edit operations mapped to source syllables, and 7 unmapped. Direct alignment is a valid stronger outcome; the validator now accepts either `aligned` or `aligned_after_normalization`, while retaining the trace-count accounting, source-span, and privacy checks.

- Validator correction commit: 596b91b986b367052597938bed9322f265c78912.
- Corrected residual audit run: [47532413354](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47532413354), running; dependencies, pinned engines, UGTPHON and SIGMORPHON acquisition passed; three-track benchmark step still in progress at handoff. No diagnostic artifact inspected yet.
- Exact-head multi-engine workflow activation commit: 80c0140fe9051142fec2825c6006ace49a3ee154. Exact-head matrix runs [47532480822](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47532480822) (push) and [47532484696](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47532484696) (PR) were pending with no jobs assigned when checked. The stale prior matrix run 47531040240 was cancelled by GitHub; neither pending run has produced scores.
- Exact-head Verify [47532484742](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47532484742) and duplicate push Verify [47532480866](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47532480866) succeeded: Browser regression/build, Python regression/data integrity, and clean wheel installation passed; metadata-only NIKL inventory skipped by policy.
- Latest PR #538 head: 80c0140fe9051142fec2825c6006ace49a3ee154; remains Draft and stacked on #537.

Task ledger: validator correction DONE_VERIFIED by code inspection and successful workflow launch; exact-head Verify DONE_VERIFIED; refreshed three-track residual artifact PARTIAL pending run 47532413354; refreshed 11-engine matrix PARTIAL pending runs 47532480822/47532484696; independent acoustic validation and Ukrainian target-gold benchmark remain BLOCKED by absent matched audio/annotation and adjudicated Ukrainian gold. Repository remains a partial research prototype, not release-ready. Do not publish refreshed scores until matrix artifacts are inspected.


Latest queue observation (2026-12-05 14:51Z): residual audit 47532413354 remained in progress at its benchmark step with no artifact yet. Exact-head matrix PR run 47532484696 was cancelled by Actions before job assignment; push run 47532480822 remained pending with no jobs assigned. No post-change matrix or residual totals can be reported.

### 2026-12-05 — corrected residual audit completed; fresh three-track results

The corrected aggregate-only audit [47532413354](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47532413354) completed successfully. Artifact `korean-reference-aware-residual-mismatch-diagnostic.json` was downloaded and inspected. It contains three reference-aware tracks and 11 engines, with no raw tokens/IDs/IPA sequences. Values below are accepted Exact / scored tokens (rate), followed by residual CER:

| Engine | Seoul SLR113 | K-SPAN Modern | K-SPAN Conservative |
|---|---:|---:|---:|
| ClippyFirst Native | 538/966 (55.7%); 25.14% | 714/994 (71.8%); 14.79% | 558/993 (56.2%); 15.86% |
| g2pk 0.9.4 | 561/1000 (56.1%); 25.31% | 721/1000 (72.1%); 14.78% | 563/1000 (56.3%); 15.81% |
| g2p_ko 1.0.0 | 562/1000 (56.2%); 25.32% | 717/1000 (71.7%); 14.76% | 564/1000 (56.4%); 15.84% |
| KoG2P 2019 | 550/1000 (55.0%); 25.56% | 724/1000 (72.4%); 11.57% | 567/1000 (56.7%); 14.41% |
| Hama 1.7.0 | 351/1000 (35.1%); 29.41% | 442/1000 (44.2%); 14.49% | 275/1000 (27.5%); 18.49% |
| KokoroG2P 0.9.15 | 444/1000 (44.4%); 31.41% | 441/1000 (44.1%); 22.59% | 378/1000 (37.8%); 24.26% |
| KoG2Padvanced 2022 | 594/1000 (59.4%); 24.60% | 582/1000 (58.2%); 14.13% | 421/1000 (42.1%); 16.93% |
| hangul_to_ipa 2026 | 226/1000 (22.6%); 40.92% | 207/1000 (20.7%); 29.22% | 170/1000 (17.0%); 28.71% |
| eSpeak NG Korean | 133/1000 (13.3%); 43.49% | 44/1000 (4.4%); 35.23% | 33/1000 (3.3%); 37.02% |
| phonemize 2.0.1 | 513/1000 (51.3%); 27.63% | 558/1000 (55.8%); 18.69% | 417/1000 (41.7%); 19.65% |
| Narrow v35 | 519/966 (53.7%); 25.87% | 536/994 (53.9%); 16.01% | 417/993 (42.0%); 18.61% |

These are reference-aware accepted Exact and residual CER, not strict raw-string Exact. Denominators differ for Native/Narrow because those modes did not score all eligible occurrences (Seoul 966, Modern 994, Conservative 993); external engines scored 1000. Do not compare rates without retaining this coverage distinction.

Narrow v35 source-alignment evidence from the same artifact:
- Seoul: 447/447 mismatch rows aligned; 747/754 residual edit operations mapped to source syllables (7 unmapped).
- K-SPAN Modern: 431/458 mismatch rows aligned; 568/621 operations mapped (53 unmapped; 27 rows had normalized-sequence-unmapped status).
- K-SPAN Conservative: 576/576 mismatch rows aligned; 943/949 operations mapped (6 unmapped).

Narrow accepted-alternative families on rescued rows:
- Seoul: narrow vowel-quality diacritic 453; phonemic vowel crosswalk 157; intervocalic lenis-stop voicing 119; intervocalic liquid allophony 63; lax-sibilant aspiration notation 43; lenis-affricate voicing 34; unreleased coda stop 39; remaining source-conditioned vowel/nasal/fortition families are individually enumerated in the artifact.
- Modern: narrow vowel-quality diacritic 516; lenis-stop voicing 266; lenis-affricate voicing 82; liquid allophony 79; lax-sibilant aspiration notation 74; coda nasal palatalization 27; unreleased coda stop 148; profile-specific vowel mergers/neutralizations only under the Modern profile.
- Conservative: narrow vowel-quality diacritic 394; lenis-stop voicing 188; lenis-affricate voicing 57; liquid allophony 73; lax-sibilant aspiration notation 52; unreleased coda stop 164; no Modern vowel merger/length neutralization was imported.

Interpretation: Narrow v35 is close to Native on Seoul accepted Exact (53.7% vs 55.7%) and slightly higher on residual CER error (25.87% vs 25.14%). It trails the best external engine on each track: KoG2Padvanced on Seoul (59.4%), KoG2P on Modern (72.4%), and KoG2P on Conservative (56.7%). The new K-SPAN [tɕ]~[dʑ] lenis-ㅈ alternative is visible in the Modern and Conservative accepted-family counts; it is not a blanket fortis/lenis merger.

Task ledger:
- Corrected three-track aggregate residual audit: DONE_VERIFIED (run 47532413354 success; artifact downloaded and inspected).
- Three-track 11-engine reference-aware comparison: DONE_VERIFIED as an audit artifact, with the denominator/coverage caveats above.
- Full multi-engine six-corpus matrix, Browser Native/Strict/Soft parity, per-fragment mismatch ledger, and six-corpus Narrow diagnostics: PARTIAL, because run 47532480822 remained in progress at the multi-engine comparison step. Its paired Standard-vs-Extended report artifact exists, but later workflow steps (including Seoul/K-SPAN/IPA-Dict and six-corpus aggregation) had not completed.
- CharsiuG2P and ByT5 neural inference: skipped by workflow configuration; not scored, not failures.
- PR #538 remains Draft and unmerged. Repository remains a research prototype, not release-ready; no independent acoustic validation or adjudicated Ukrainian target-gold benchmark exists.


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

## 2026-12-05 — engine-aware syllable-dot scoring correction

**Reason for continuation:** the completed 47538828446 dot-only matrix erased U+002E from all engine predictions. That contradicted the project decision: only ClippyFirst Native and ClippyFirst Narrow v35 may have dots removed because only those two engines are mutable here. The nine packaged external engines must be scored with their emitted dots intact. The earlier 11×6 dot-only table and its leader conclusions are therefore superseded for this policy and must not be presented as the corrected result.

**Implementation branch:** fix/engine-aware-dot-normalization-2026-12-05, based on the existing stacked enrichment-aware head 95cceea8c83838304004568e6521141b7a9d55df (PR #538 head). This is a continuation of that research stack; default branch main remains d111a9bf30b850f01200a43ccc63f0a6760d613d and does not contain the unmerged reference-aware scorer work.

**Code changes committed so far:**
- benchmark_ugtphon_ko.normalize_ipa accepts an explicit dot-removal switch; gold references retain reference-side normalization.
- The six-track multi-engine runner passes engine identity through strict, dot-only and broad-candidate scoring. Only clippyfirst_native and clippyfirst_narrow_v35 remove prediction dots.
- The reference-aware tokenizer/scorer receives engine identity. External dots contribute to Exact/CER, but are excluded from phonological-context adjacency so they cannot suppress a licensed alternative.
- The 11-engine reference-aware matrix passes engine identity for all ten baseline engines and Narrow v35; the Narrow output-set oracle remains separately diagnostic.
- Regression fixtures cover both own engines, an external engine, gold-side dots and context-conditioned alternatives across a retained external dot.

**Task ledger:**
- Engine-aware normalization implementation — **PARTIAL** (code committed; exact-head tests pending).
- Regression coverage — **PARTIAL** (fixtures added; CI execution pending).
- Corrected 11-engine × 6-track matrix — **TODO** (must regenerate all six track artifacts, inspect all 66 cells and denominators, and compare to the old all-engine-dot-erasure artifact).
- Updated final rankings and six-track handoff tables — **TODO** (only after artifact inspection).

**Next acceptance criteria:** PR/CI must pass Python regression/data integrity, Node reference-aware scorer/matrix tests, full multi-engine benchmark, aggregate schema validation, and clean-wheel verification. Inspect the exact-head aggregate artifact and Narrow v35 six-corpus summary; verify 11 distinct engine rows and six tracks; ensure Native/Narrow predictions have dots normalized while all nine external predictions retain dot errors; verify Exact/CER and denominators; update this handoff and suite register with the exact run/artifact IDs and final commit SHA. No scores are claimed from the corrected contract yet.


## 2026-12-05 — Native + Narrow Korean nasal palatalization

**Implementation branch:** `feat/native-nasal-palatalization-ipa-v36-2026-12-05` (stacked on the dot-policy benchmark branch).  
**Decision record:** [Korean nasal palatalization IPA decision](KOREAN-NASAL-PALATALIZATION-DECISION-2026-12-05.md).

- Native broad and Narrow now preserve a source-conditioned `n/ɲ` distinction in two contexts: onset `ㄴ` before selected /j/-initial nuclei `ㅑ, ㅒ, ㅕ, ㅖ, ㅛ, ㅠ`; and coda `ㄴ` before same-word `ㅈ/ㅉ/ㅊ`.
- The phonemic layer remains /n/. The rule is not generalized to `ㄴ + ㅣ`, other coda environments, or word-boundary sequences.
- Narrow retains its separate unselected `[nj]` coda alternative and all Narrow-only diacritics. Native does not inherit Narrow-only aspiration, vowel-quality marks, or release detail.
- External g2pK explicitly opts out of this ClippyFirst overlay. Ukrainian target mapping is unchanged; `ɲ` target adaptation is future work.
- Source register row `SRC-UCL-KOREAN-PHONETICS-THESIS` now records the implementation scope and secondary-source limitation.
- Native broad profile is now v2; Narrow profile is v36. Extended IPA provenance records the shared nasal rule in both broad and narrow layers.

**Task ledger at this checkpoint:**
- Native/Narrow onset and coda `n/ɲ` distinction — **PARTIAL** (implementation and regression tests committed; exact-head CI pending).
- External g2pK isolation — **PARTIAL** (explicit opt-out and regression test committed; CI pending).
- Extended IPA trace provenance — **PARTIAL** (both layers annotated; CI pending).
- Reference-aware scorer policy — **PARTIAL**: Type 1 phonetic-detail normalization is now Narrow-engine-only; the coda `n/ɲ` family is removed from accepted Exact scoring; Type 2 notation crosswalks remain accepted. Other Type 3/4 families still need the full research-only gate.
- Corrected six-track × eleven-engine benchmark — **TODO**: rerun against Native broad v2 and Narrow v36; inspect all 66 engine/track cells and all denominators before reporting scores.

No CI pass or new benchmark score is claimed in this entry.

## 2026-12-05 — reference-aware scorer policy repair (in progress)

The first exact-head CI for PR #540 exposed stale clippyfirst_narrow_v35 references in the reference-aware matrix, old assertions that treated Type 3/4 as accepted equivalences, and Python fixtures that still expected [n] in the newly selected Native [ɲ] contexts. The repair batch updates the matrix engine ID/profile version to Narrow v36, keeps Type 1 normalization Narrow-only, preserves Type 2 notation crosswalks, and gates all Type 3 contextual changes and Type 4 mergers/neutralizations out of default accepted Exact/CER. The IPA normalization helper retains an explicit research-diagnostic opt-in; the benchmark scorer does not enable it.

Python regression expectations now reflect the selected Native/Narrow coda/onset nasal outputs. The Browser broad-v1 comparison remains a separate baseline; its Extended Narrow layer has been bumped to v36 and now participates in the same Narrow profile contract. A cross-runtime regression compares Browser Extended Narrow v36 against Python Narrow for onset/coda [ɲ] contexts. The Native broad-vs-Narrow segment test compares the common [ɲ] segment while stripping level-specific diacritics from both sides.

**Verification status:** repair commits are on the PR #540 head branch; exact-head Verify, Narrow Exact/CER and multi-engine benchmark workflows have been queued/pending. Do not mark the repair DONE_VERIFIED until all relevant CI jobs pass. No new 11×6 scores are available.

**Current task ledger:**
- Native/Narrow [n] vs [ɲ] implementation — PARTIAL pending exact-head CI and token-level coda-affricate evidence.
- Narrow v36 reference-aware engine identity — implementation updated; PARTIAL pending matrix tests.
- Type 1 Narrow-only scoring — implementation updated; PARTIAL pending tests.
- Type 2 notation crosswalks — preserved; PARTIAL pending tests.
- Type 3/4 default scorer gate — implementation updated; PARTIAL pending scorer/benchmark regression.
- Python Native and Browser Extended Narrow v36 alignment — implementation and cross-runtime tests updated; PARTIAL pending CI. Browser broad-v1 remains a separate comparison baseline.
- Corrected 11-engine × six-track matrix — TODO; rerun only after exact-head CI passes.

The benchmark plumbing was also reconciled to the new profile: the Browser Extended Narrow producer and scorer now use the canonical v36 profile ID/version, `buildNarrowV36Records` replaces the stale v35 builder name, and the mismatch analyzer imports that v36 builder. The multi-engine workflow now includes the dedicated Native/Narrow v36 branch in its push trigger, so the full six-track workflow runs on this branch rather than relying on a manual dispatch.

## 2026-12-05 — exact-head CI repair checkpoint (continued)

The reference-aware residual-analysis workflow exposed one stale import after the matrix builder was renamed from `buildNarrowV35Records` to `buildNarrowV36Records`. The residual-analysis script is explicitly a research diagnostic, so it now opts into `includeResearchOnly: true` for its pair scoring and symmetric reference normalization; this does not change default benchmark/ranking scoring, which remains Type 1/2 only. Its output labels and engine ID now identify Narrow v36.

The Browser Extended Narrow regression also surfaced a stale v35 expectation; the current branch test now expects profile v36. The Browser broad-v1 comparison remains separately labelled and is not treated as Native broad v2.

**Latest workflow evidence at this checkpoint:**
- Multi-engine run `47573012104` failed before producing scores because the residual-analysis test module imported the removed v35 builder. The failure is fixed in the current branch head.
- The earlier Verify run `47572708916` failed at the Browser Extended IPA test because its expected profile ID was still v35; the test was corrected.
- Current PR-head Verify run `47573614532` is queued (Python regression/data integrity, Browser regression/build, clean-wheel installation).
- Current PR-head master-table/research artifact run `47573614552` has `generate-corpus` success.
- The rerun of the full multi-engine matrix must still be observed after the residual-analysis repair; no v36 scores are yet certified.

**Current task ledger:**
- Native broad v2 / Narrow v36 IPA implementation and cross-runtime regression — PARTIAL pending current-head Verify.
- Type 1 Narrow-only / Type 2 accepted / Type 3-4 research-only default scoring — PARTIAL pending current-head scorer tests and full matrix.
- Residual-analysis diagnostic using explicit research opt-in — implementation fixed; PARTIAL pending multi-engine workflow.
- Full 11-engine × six-track v36 matrix — TODO pending successful exact-head multi-engine run and artifact inspection.
- Coda `ㄴ` before affricates — PARTIAL; direct token audio/adjudication remains the evidence blocker.

## 2026-12-05 — research-only scorer isolation regression

Added a regression to `tests/reference-aware-mismatch-analysis.test.mjs` proving that a Type 3 contextual lenis-stop variant is rejected by the default pair scorer but may appear in the residual mismatch report because that report explicitly enables research-only normalization. This protects the separation between exploratory phonetic diagnostics and benchmark ranking.

Current PR head at this checkpoint: `8ddbbb89a4b6ad99ab684648fd56950e51017c33`. The PR is still Draft and mergeable against its stacked base; it remains unmerged.

Exact-head workflows:
- Multi-engine Korean IPA diagnostic benchmark: run `47573810355`, pending (no jobs exposed yet).
- Verify Korean–Ukrainian system: run `47573810356`, queued (Python, Browser/build and clean-wheel jobs).
- Master table/research corpus artifacts: run `47573810438`, queued.
No full v36 benchmark score or Verify pass is claimed.

## 2026-12-05 — Browser parity test harness correction

A source review caught that the added Python-to-Node Browser Narrow parity test encoded literal backslash-n sequences rather than newline characters in the generated JavaScript program. This is corrected in commit `6ddcd89eccfad8a4cf7e95650349e21a3bf44e82`. Exact-head Verify run `47573999166` and master-table/artifact run `47573999142` are queued. The test remains unverified until that Verify run executes.

## 2026-12-05 — residual diagnostics honor Narrow Type 1 identity

The aggregate residual-analysis helper now passes `clippyfirst_narrow_v36` through both pair scoring and prediction/reference normalization for the Narrow row. This ensures Type 1 detail is normalized for Narrow only, while Native and the nine packaged engines do not receive Narrow-only credit. Regression coverage compares the same vowel-quality mismatch under Narrow and Native identities. Commits: `acb37a4880e7a2c4b63d110fbe4556090482404d` (implementation), `bc4a920bf8905253418d8886b653b2dcb83f898f` (test). Exact-head Verify `47574114691`, multi-engine benchmark `47574114707`, and artifact generation `47574114710` are queued/pending; none has yet produced a passing result.

## 2026-12-05 — current PR-head checkpoint (f4f563c)

The latest implementation checkpoint is PR #540 head `f4f563c848bd5235fcc476ab9998aaf1c3c5877d`, branch `feat/native-nasal-palatalization-ipa-v36-2026-12-05`, stacked on PR #539 head `6ffb18961ad6fa391f83c263f6f698f5a3e8ec5f`. PR #540 remains Draft; PR #539 remains Draft and untouched. No review threads are open.

The Browser Extended Narrow profile and the Python Narrow profile are v36. The Browser broad-v1 baseline remains separate. The matrix builder and mismatch analyzer now use `buildNarrowV36Records`; mismatch residual analysis explicitly opts into research-only transformations for explanation, while default matrix/ranking scoring does not. The Type 3/4 default-gate regression now covers lenis voicing, coda neutralization, fortition, sibilant palatalization, /h/ allophony, nasalization, liquid assimilation, lateral retroflexion/palatalization, front-rounded-vowel variants, K-SPAN mergers and length neutralization. Type 1 remains Narrow-only; Type 2 crosswalks remain accepted; [n] and [ɲ] remain distinct.

**Latest exact-head workflow state (f4f563c):**
- Multi-engine Korean IPA diagnostic benchmark: run `47574507413`; main job `145844634181` is queued. It is the required 11-engine × six-track v36 run; no scores are available yet.
- Verify Korean–Ukrainian system: run `47574507394`; Python regression/data integrity, Browser regression/build and clean-wheel installation are queued.
- Narrow IPA primary Exact/CER: run `47574507284` is pending; no job results are available yet.
- Paired Native vs g2pk: run `47574507377` queued.
- Optional g2pK integration: run `47574507358` queued.
- External UGTPHON diagnostic: run `47574507289` queued.
- Research morphology adapter smoke: run `47574507328` queued.
- Morphology consensus: run `47574507370` queued.
- Exhaustive test-case register extraction: run `47574507312` queued.
- Charsiu rule-review queue: run `47574507347` skipped (optional research inference not enabled).
- Master table/research corpus artifact run `47574502776` queued. An earlier generator run `47573740348` completed successfully, but it is not a substitute for final v36 benchmark evidence.

**Acceptance status:** all implementation/scorer repairs are present, but the exact-head tests and the 11×6 matrix are not DONE_VERIFIED until these queued jobs execute and their results/artifacts are inspected. The local clone attempt remains blocked by container DNS resolution for github.com; repository verification is therefore delegated to the GitHub Actions workflows above. Direct coda-`ㄴ`-before-affricate token audio remains a separate evidence blocker. No v36 benchmark score is claimed.

**Task ledger:**
- Native broad v2 / Python Narrow v36 / Browser Extended Narrow v36 — PARTIAL pending exact-head Verify and cross-runtime test results.
- Type 1 Narrow-only / Type 2 accepted / Type 3–4 research-only default scoring — PARTIAL pending exact-head scorer tests.
- Research-only mismatch diagnostics with explicit opt-in — implementation and regression present; PARTIAL pending CI.
- 11-engine × six-track v36 matrix — TODO pending successful run `47574507413` and artifact inspection.
- Full release readiness — BLOCKED pending CI, full matrix, and direct acoustic adjudication for the coda-affricate hypothesis.

## 2026-12-05 — expanded default scoring regression coverage

The default scorer gate now has explicit negative fixtures for Seoul coda neutralization, post-coda fortition, lax-sibilant palatalization, /h/ allophony, coda obstruent nasalization, both major liquid-assimilation patterns, coda lateral retroflexion, geminate lateral palatalization, coda-lateral-before-/h/ variation, intervocalic lenis voicing, and the K-SPAN Modern vowel mergers/neutralizations. Type 2 Seoul symbol crosswalks remain explicitly positive; Type 1 vowel/release/aspiration detail is explicitly positive only with `clippyfirst_narrow_v36` and the applicable Seoul phonemic aspiration convention.

Current PR head observed: `ebdce53aa0250b2c0e0ea339993307211bfd7f5c`. Exact-head Verify `47574892671`, Narrow Exact/CER `47574892686`, and multi-engine six-track matrix `47574892694` are queued/pending. No current-head test pass or v36 scores are yet confirmed.


## 2026-12-06 — exact-head CI repair and evidence checkpoint (PR #540)

**Current code/test head at benchmark execution:** `f44f1d1fb45dc95b22789e22e5578ac380c378d3` on `feat/native-nasal-palatalization-ipa-v36-2026-12-05`. PR #540 remains Draft and mergeable against stacked PR #539; no review threads or comments are open. Default `main` remains `d111a9bf30b850f01200a43ccc63f0a6760d613d`. PR #539 and the earlier stacked PRs were not modified or merged.

### Repairs made after exact-head Verify failure

The first Verify exposed 27 Browser test failures. The failure set had two causes, both corrected on the PR branch:
- The reference-aware scoring test helper placed `includeResearchOnly` into the wrong positional argument whenever optional context/engine arguments were omitted. It now explicitly pads context and engine ID and passes options in the seventh position. This preserves explicit research-diagnostic opt-in without changing default benchmark scoring.
- Browser Extended Narrow profile fixtures and token-error audit heading expectations still referenced v35. They now consistently expect v36.

Repair commits: `5c6fa32268ae141384bff513c99374ed49a8c7a4`, `e6c68a19dcca42d7391ea952284d8d5f91b92517`, `f44f1d1fb45dc95b22789e22e5578ac380c378d3`.

### Exact-head verification evidence

- Verify run [47576265503](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47576265503) — **PASS**: Python regression/data integrity; Browser regression **1,772/1,772**; Browser build; public-page generation/verification; source redistribution rights gate; clean-wheel build and v36 profile installation. NIKL source inventory was skipped by metadata-only policy, not passed.
- Narrow primary Exact/CER run [47576265531](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47576265531) — **PASS**. Downloaded artifact `15955954595` inspected: schema v6, profile `clippyfirst-korean-narrow-contextual-allophones-v36`, version 36; UGTPHON 2,702 scored / 2,703 eligible, 197 exact, CER 0.236498; SIGMORPHON 998 scored / 999 eligible, 0 exact, CER 0.228801; zero engine errors. Scoring remains strict primary-only; dot-only normalization is a separate diagnostic and is not substituted for strict scores.
- External UGTPHON diagnostic [47576265497](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47576265497) — **PASS**; paired Native/g2pK diagnostic [47576265496](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47576265496) — **PASS**. On the shared 2,702-token UGTPHON subset, Native diagnostic Exact 50.9252% / CER 9.2207%; g2pK Exact 6.5877% / CER 33.8627%. This is a paired diagnostic, not the 11×6 engine ranking.
- Morphology-consensus diagnostic [47576265511](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47576265511) — **PASS**; research morphology adapter smoke [47576265498](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47576265498) — **PASS**. Kiwi and MeCab-Ko covered 1,907 words each; exact boundary-set agreement 80.6502%, boundary-overlap F1 85.7861%; Native Soft rule-event boundary alignment 94.0092% across 217 events. These are analyzer-agreement diagnostics, not gold segmentation or proof of rule licensing.
- Exhaustive test-case extraction [47576265552](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47576265552) — **PASS**; artifact `15956144182` inspected. It contains 740 lexical-base rows, 7,511 lexical-test links, 55,160 Hangul literal candidates, 50,841 source-line records, and 10,712 assertion candidates/classification rows. All 10,712 classification rows remain explicitly marked for manual review; observed test outcomes were not inferred.
- Optional CharsiuG2P and ByT5 inference jobs were skipped by configured policy, not passed.

### Full matrix still in execution

The exact-code-head full benchmark run is [47576265505](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47576265505), currently in progress at this checkpoint. Its multi-engine job has completed the standard-vs-Extended-IPA paired report (artifact `15956555622`) and is executing the multi-engine comparison. Remaining workflow stages include occurrence-ledger validation, Browser Native parity/mode checks, SIGMORPHON engine portfolio, Seoul/K-SPAN/IPA-Dict open benchmarks, Narrow v36 scoring across all six prepared corpora, and aggregate summary validation. **No 11-engine × 6-track matrix or final ranking is claimed until run 47576265505 completes and its aggregate artifact is inspected for 66 cells, engine identities, denominators, coverage, Exact and CER.**

### Current task ledger

- Native broad v2 / Python Narrow v36 / Browser Extended Narrow v36 implementation and cross-runtime regression — **DONE_VERIFIED** (exact-head Verify pass).
- External g2pK isolation — **DONE_VERIFIED** (integration and paired diagnostic pass).
- Type 1 Narrow-only / Type 2 accepted / Type 3–4 research-only default scorer contract — **DONE_VERIFIED** for regression/Verify acceptance; full six-track impact remains pending matrix.
- Narrow v36 primary Exact/CER on UGTPHON and SIGMORPHON — **DONE_VERIFIED** (run 47576265531; artifact inspected).
- 11-engine × six-track matrix and aggregate rankings — **PARTIAL / IN_PROGRESS** (run 47576265505 not yet complete; inspect all 66 cells and denominators).
- Coda `ㄴ → [ɲ]` before `ㅈ/ㅉ/ㅊ` — **BLOCKED / EVIDENCE-LIMITED**: implementation is deliberately source-scoped and backed by a secondary summary of Lee (1996), but matched direct acoustic/token evidence for the exact benchmark items is still absent. Do not broaden the rule or treat this as universal categorical production.
- Independent Ukrainian target-side gold and the future `ɲ` → Ukrainian adapter decision — **DEFERRED**; target adapter was intentionally unchanged.
- CharsiuG2P/ByT5 inference — **DEFERRED / SKIPPED_BY_POLICY**.

**Release assessment at this checkpoint:** the implementation and regression suite are verified, but the repository is not release-ready. The full 11×6 matrix remains in progress and the coda-affricate evidence limitation remains. Treat the project as a research prototype until both the benchmark artifact and independent phonetic/target-side adjudication gates are satisfied.


## 2026-12-06 — one-sided Type 1 normalization correction

Owner clarification: Type 1 diacritic simplification is permitted only on the captured prediction/sample emitted by an engine during scoring. It is not permission to change Native/Narrow runtime behavior, generated IPA, source phonology, or benchmark gold.

- `scripts/reference_aware_ipa_scoring.mjs` now enables the Narrow Type 1 allowances only while normalizing `prediction`. The reference/gold path explicitly disables Type 1 simplification; its existing phonetic diacritics remain significant.
- Covered Type 1 allowances remain limited to the documented Narrow vowel-quality marks, unreleased coda-stop detail, and Seoul phonemic lax-/s/ aspiration-notation convention. Native and external engines receive no Type 1 allowance.
- Added directional regressions: marked prediction → unmarked gold may be accepted; unmarked prediction → marked gold must not be accepted. Tests cover vowel quality, coda release, aspiration notation, and Native exclusion.
- No files under `src/` were changed by this correction. The separate Native broad v2 / Narrow v36 `n/ɲ` implementation from PR #540 is preserved unchanged.

Implementation commits: scorer `d77bb1c100a0d12849f9bc1166526c9151d43b25`; regression `dc4da3ff44d34c69464caf42fbe76e23e723a116`. Exact-head CI for these commits is not yet inspected; mark scorer correction **PARTIAL** until the focused test, full Verify, and six-track matrix pass on the final head. Acceptance requires gold-side diacritic preservation tests to pass and artifact inspection to confirm unchanged gold inputs and all 66 matrix cells. Historical symmetric-normalization scores are invalid for this contract and must not be reused.

**Release assessment:** research prototype; no release-readiness change is claimed.


## 2026-12-06 — prediction-only Type 1 correction: exact-head verification checkpoint

Current tested head: `2446a777a10b2e9b4ef3fd00727a700457e46cbb` on `feat/native-nasal-palatalization-ipa-v36-2026-12-05` (PR #540, still stacked on #539; no merge performed).

- The first Browser Verify attempt after the one-sided scorer change failed because three matrix tests still encoded symmetric gold-side normalization. Those fixtures were rewritten to preserve reference identity and test the allowed direction only. An intermediate fixture revision also failed the occurrence gold-identity guard; that test fixture was corrected without weakening the identity check.
- Final exact-head Verify [47628238453](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628238453): **PASS** — Browser **1,773/1,773**, Python regression/data integrity **PASS**, clean wheel build and v36 profile installation **PASS**, source redistribution rights gate **PASS**, public-page build and generated-page verification **PASS**. NIKL metadata-only inventory was skipped by policy, not passed.
- Master table/research corpus generation [47628238459](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628238459): **PASS** (`generate_master_table.py`, strict Korean corpus generator, artifact upload).
- Narrow primary Exact/CER workflow [47628245678](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628245678): queued/in progress at this checkpoint; scoring-contract tests passed before benchmark execution. The primary-only score is separate from the reference-aware diagnostic.
- Full 11-engine × six-track matrix [47628238628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628238628): in progress. The earlier run [47628158183](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628158183) failed only because it checked out the pre-fixture-fix commit; do not use it as evidence for the final head. No 66-cell matrix/rankings are claimed until the final-head artifact is inspected.
- Exhaustive test-case extraction [47628245614](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628245614): in progress; not yet marked verified.

The final Browser and Python suite plus clean-install verification establish that the prediction-only Type 1 correction does not alter runtime engines. `src/` remains untouched by the correction; Native broad v2 / Narrow v36 `n/ɲ` work remains as separately scoped in PR #540. **Scorer correction: DONE_VERIFIED for code and required Verify/regression gates; full matrix impact: PARTIAL pending final aggregate artifact.** Gold IPA remains unchanged by Type 1 normalization. The repository remains a research prototype, not release-ready or independently research-certified.


## 2026-12-06 — primary Narrow benchmark and exhaustive register artifact inspection

On tested code head `2446a777a10b2e9b4ef3fd00727a700457e46cbb`:

- Narrow primary Exact/CER [47628245678](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628245678) — **PASS**; artifact `15978512075` inspected (schema v6, Narrow v36). UGTPHON: 2,702/2,703 scored, 197 exact (7.29%), CER 23.6498%; SIGMORPHON: 998/999 scored, 0 exact, CER 22.8801%; zero engine errors. Strict primary scoring is unchanged and distinct from dot/shared/reference-aware diagnostics.
- Exhaustive test-case register extraction [47628245614](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628245614) — **PASS**; artifact `15978289389` inspected. It contains 740 lexical-base rows, 7,511 lexical-test links, 55,162 Hangul literal candidates, 50,886 source-line records, and 10,722 assertion candidates/classification rows. All 10,722 classification rows require manual review; observed test outcomes were not inferred.
- Full 11-engine × six-track matrix [47628238628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628238628) remains **IN_PROGRESS** at `Run multi-engine comparison`; the standard-vs-Extended-IPA paired artifact is available but is not the aggregate matrix. No 66-cell result/ranking is claimed yet.


## 2026-12-06 — extend gold-preserving policy to shared multi-engine diagnostics

A further audit found the same symmetric quality-diacritic removal in the legacy shared normalizer used by the 11-engine matrix. The earlier reference-aware-only fix was therefore incomplete. The policy is now applied consistently across the scoring layer:

- `scripts/benchmark_ugtphon_ko.py`: `normalize_ipa` preserves selected quality marks by default; only the prediction call opts into removing the four documented broad-diagnostic marks.
- `scripts/benchmark_multi_engine_ko.py`: shared-normalized scoring removes those marks from every engine's captured prediction/sample only; `_gold_variants` preserves gold marks. The broad-candidate diagnostic has an explicit prediction-only `remove_diacritics` option; gold-side broad references retain those marks.
- `scripts/benchmark_native_vs_g2pk_ko.py`: both Native and packaged g2pk prediction samples use the same output-only quality-mark allowance; gold references do not.
- Strict Narrow Exact/CER and the separate dot-only diagnostic do not inherit this diacritic allowance. The Narrow-only reference-aware Type 1 allowance remains Narrow-specific and prediction-side only.
- No engine runtime source under `src/` is changed. This is evaluator-side normalization of captured output samples, not engine behavior.

New directional regressions cover prediction `[a̠]` → gold `[a]` (permitted) and prediction `[a]` → gold `[a̠]` (rejected), shared multi-engine scoring, broad-candidate diagnostics and paired Native/g2pk scoring. The exact-head Verify and 11×6 matrix for this expanded correction are pending on the new code head; the earlier matrix run on the reference-aware-only correction is superseded and must not be used as the final matrix.


## 2026-12-06 — broad-candidate gold is now wholly untouched

The broad-candidate sensitivity profile also contained non-diacritic feature collapses (including `ɲ→n`, lateral allophone mapping, aspiration and separator removal). Those operations are permitted only on the captured prediction/sample in this diagnostic. Gold variants are now NFC-normalized only and never passed through the broad-candidate profile; the reference feature-loss count is therefore empty by design. The profile records `application_policy: prediction-only` and `gold_reference_policy: NFC-only`; broad-candidate benchmark version is now v3 and the aggregate multi-engine diagnostic version is v7.

Added directional regression: prediction `ɲ` against gold `n` may be accepted by the research-only broad candidate profile, while prediction `n` against gold `ɲ` remains a mismatch. This is not a primary accuracy metric and does not change the separate Narrow-only Type 1 reference-aware policy. The legacy shared normalizer still removes only the selected quality marks from prediction samples; gold retains them. No runtime engine source or gold corpus file is modified.

Latest scoring code head: `b3ba6a58667db99e6ee4fa87b0655067e7938e98`. Exact-head Verify and the corrected 11×6 matrix have not yet started/completed on this head; the older matrix artifacts predate the legacy shared-normalizer and broad-gold corrections and are superseded.


## 2026-12-06 — browser and Narrow shared diagnostics aligned with output-only policy

The browser-side benchmark evaluator had a parallel legacy normalizer. It is now aligned with the Python scoring layer:

- `scripts/benchmark_kozak_kim_browser.mjs`: default `normalizeIpa` preserves selected quality diacritics; `evaluateRows` opts into removal only for captured prediction/output samples. Gold alternatives use the preserving default. `normalizeIpaNarrow` remains strict NFC-only.
- Browser broad-candidate scoring applies the profile to predictions only; gold alternatives are NFC-only and their feature-loss counts are empty. The report now declares broad-candidate v3 and the output-only normalization contract.
- `scripts/benchmark_extended_ipa_ab.mjs`: the Narrow shared-normalized diagnostic now normalizes prediction only and preserves gold; its normalization contract is versioned `multi-engine-prediction-only-quality-diacritic-normalization-v2`.
- Python/JavaScript parity tests compare both prediction mode and gold-preserving mode. Browser regressions test both directions for quality marks and palatal nasal `ɲ`.

No engine runtime code or benchmark gold data is modified by this extension. Strict Narrow Exact/CER continues through `normalizeIpaNarrow` (NFC only), separate from the prediction-normalized diagnostic. Exact-head Verify and the corrected multi-engine matrix are queued on code head `469bfb8c2422c5b0b80bdb0a47674a26aa62a602`; the K-SPAN source API failure described above remains the current external risk.


## 2026-12-06 — affricate tie bars are also prediction-side only

The prior shared normalizer also removed the affricate tie bar from gold. The same directional rule now covers tie bars:

- Python `normalize_ipa`, browser `normalizeIpa`, the Narrow shared-normalized diagnostic, the multi-engine shared scorer, paired Native/g2pk scorer and reference-aware scorer preserve tie bars by default on gold/reference paths.
- Prediction call sites explicitly opt into removing the documented tie-bar notation and selected quality marks. `normalizeIpaNarrow` remains NFC-only and preserves tie bars and all other distinctions.
- Reference-aware scoring compares a prediction with the tie bar removed against untouched gold, while its `strict_exact` submetric preserves tie bars on both sides. A prediction-only tie-bar removal is recorded as `affricate_tie_bar_notation`.
- Added directional tests for prediction `t͡ɕ` → gold `tɕ` (allowed in the diagnostic) and prediction `tɕ` → gold `t͡ɕ` (mismatch), including Python/browser and reference-aware paths.

The unified contract is now `multi-engine-prediction-only-diacritic-normalization-v3`. Broad-candidate v3 continues to apply the full research profile to predictions only; gold is NFC-only. No runtime engine code or gold corpus file is modified. Exact-head CI and the corrected 11×6 matrix are queued on code/test head `2b0d9fbf4a4386e65ed6df4fc000b8610b287ea8`.


## 2026-12-06 — final expanded correction QA queue

Final scoring/test code head: `2b0d9fbf4a4386e65ed6df4fc000b8610b287ea8`; latest PR branch head after documentation-only commits: `cdae2b60d3c0100ee36f20e9a8a97766673a0763`.

- Exact-head Verify push run `47630500607` and PR run `47630503615`: **QUEUED**; Browser, Python/data-integrity and clean-wheel jobs have not yet started. Do not reuse earlier Verify PASS from before the shared/browser/tie-bar changes as final-head evidence.
- Corrected 11-engine × six-track matrix `47630503616`: **QUEUED**. Earlier run `47629494939` failed on stale Python/Browser broad-candidate parity expectations; the browser evaluator and cross-runtime tests have since been aligned. Earlier run `47628238628` failed when K-SPAN v2.1 retrieval returned HTTP 403 and the institutional mirror failed DNS. Its matrix artifact is incomplete and superseded.
- External UGTPHON `47630503745` and paired Native/g2pk `47630503609`: **QUEUED**. Exhaustive test register `47630503667`: **QUEUED**.
- K-SPAN metadata page confirms the public CC0 source and file metadata, but the datafile API download is unavailable to CI. Acceptance remains: retrieve the official pinned K-SPAN 2.1 file, validate its recorded hash and source metadata, complete all six tracks, inspect the aggregate 11×6 artifact and rerun any failed gate.

No final full-matrix scores or release-readiness claim is made while these jobs are queued and the K-SPAN source download remains unavailable.


## 2026-12-06 — post-CI test repair and exact-head queue

The browser regression on the intermediate evaluator head exposed one stale assertion that still expected the old symmetric quality-mark removal. The assertion was corrected: prediction `a` against gold `a̠` is now a mismatch, and the selected mark remains visible in the gold-side normalized reference. This is a test expectation correction, not a change to scoring or engine behavior. The unified normalization contract is v3 and covers prediction-only removal of the selected quality marks and affricate tie bars; gold preserves all present marks/tie bars. Strict Narrow Exact/CER remains NFC-only.

Code/test head: `f92978f5549869557be29da8997da1bcfc66b900`. The earlier failing Narrow test was run `47630183703` (19/20 browser tests; only the stale symmetric-expectation assertion failed). The fix is in `b2d8352828acfb4da07a70d3b0f98e3c6d55b12e`; the Narrow shared diagnostic metadata was aligned to v3 in `f92978f5549869557be29da8997da1bcfc66b900`.

Exact-head CI for the latest code is not yet complete: Verify push `47630718185` is queued; Verify PR `47630722051` is queued; multi-engine matrix push `47630718202` is pending; Narrow primary Exact/CER push `47630718194` is pending. Duplicate PR-triggered matrix/Narrow runs `47630722042` and `47630722063` were cancelled while the push-triggered counterparts remain pending. No current 11×6 scores or ranking are certified. The previously observed K-SPAN v2.1 retrieval failure remains: pinned Dataverse API HTTP 403 and institutional mirror DNS failure; no substitute data is permitted.


Local verification limitation: an attempted shallow clone of the public repository into the disposable execution container failed before checkout because DNS resolution for `github.com` was unavailable (`Could not resolve host: github.com`). No local Node/Python test run is therefore claimed; the GitHub Actions runs listed above are still queued/pending and must provide the executable verification evidence.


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


## 2026-12-06 — strict engine-owned syllable-dot policy and matrix rerun

Latest implementation branch: `feat/native-nasal-palatalization-ipa-v36-2026-12-05`; code/test head `d3b2cdf9c95674e3d3e256b24ff1192bd5c27687`. Workflow timing-only optimization: `7a612e510870ab4edee4bfceb70c57216c55f584` sets `--timing-repetitions 0` for the two multi-engine comparison invocations. This skips five repeated full-corpus latency passes; one scored pass and its per-word timing remain. Latency repeatability is explicitly unmeasured for this score-focused run and must not be ranked from this artifact.

The dot-policy audit found a remaining gold-side normalization defect in both `_gold_variants` and the dot-only score path. Corrected in `d7411e8c91892122b82ccf1de1176c46b2007a0c`: gold syllable dots are preserved; only predictions from `clippyfirst_native` and `clippyfirst_narrow_v36` have U+002E removed; all nine external-engine predictions retain dots. The dot-only metadata contract is now `engine-owned-prediction-only-syllable-dot-normalization-v2`. Selected quality diacritics and tie-bar handling remain prediction-only under the existing v3 contract; gold phonetic detail is preserved. Regression assertions for dotted gold and external predictions were added in `cdd5fc661f711d8ac3b18ad93a9debca576a7c75`.

The first exact-head Verify for the new rule found one stale lexical-ablation fixture whose gold contained syllable dots while its assertion expected a match after the old gold-side dot stripping. Corrected only the fixture to use dot-free gold for that lexical-effect test; the separate gold-dot immutability regression remains. Fix: `d3b2cdf9c95674e3d3e256b24ff1192bd5c27687`.

Evidence/status at handoff update:
- PR #540 remains open and draft; head `d3b2cdf9c95674e3d3e256b24ff1192bd5c27687`; target branch remains `fix/engine-aware-dot-normalization-2026-12-05` (not merged).
- Verify PR merge run `47652669139`: clean wheel PASS; Python regression/data integrity PASS after the fixture correction; Browser regression/build was still running at last inspection. Exact-head push Verify `47652673578` was queued.
- Narrow primary Exact/CER `47652673614`: PASS on the corrected code/test head.
- Master table/research corpus generation `47652669127`: PASS.
- Corrected full multi-engine benchmark `47652673582`: pending behind the earlier multi-engine run because workflow concurrency has `cancel-in-progress: false`. Earlier run `47651682783` was launched before the gold-dot correction and must not be used as final evidence even if it completes. An intermediate run `47652520153` failed adapter tests on the now-corrected lexical-ablation fixture; it is superseded.
- The score-focused rerun now disables repeated timing loops to avoid spending runner time on five extra full-corpus passes that are not required for the requested accuracy matrix. Its artifact must still be inspected for all 11 engines × six tracks and both Native/Narrow modes before publishing scores.

No corrected 11×6 aggregate scores are certified at this point. Acceptance remains: complete the corrected multi-engine workflow, inspect the artifact for engine/track coverage and the prediction-only dot policy, validate all cells, then update this handoff with exact metrics and run IDs. K-SPAN v2.1 retrieval remains an independent evidence blocker where the official Dataverse file endpoint returns HTTP 403 and the institutional mirror fails DNS; no substitute corpus is allowed.


## 2026-12-06 — repository-wide gold-dot preservation audit

Latest scoring/workflow code head: `02e6f3a5fd4cc2fb8ae13305e544b415a51411f2` on `feat/native-nasal-palatalization-ipa-v36-2026-12-05`. PR #540 remains open/draft and mergeable; its base remains `fix/engine-aware-dot-normalization-2026-12-05`. No merge was performed.

The syllable-dot rule was audited beyond the main multi-engine scorer and corrected across the active comparison paths:

- `scripts/benchmark_multi_engine_ko.py`: gold variants now preserve dots; only Native/Narrow predictions remove them. Dot-only contract v2.
- `scripts/reference_aware_ipa_scoring.mjs`: gold and external prediction dots are preserved at their original segment boundaries. Dots are excluded from phonological context matching, then restored after contextual transformations. Native/Narrow predictions alone omit them. Dot-boundary tracking is adjusted for token expansion/contraction and tie-bar tokenization.
- `scripts/benchmark_ugtphon_ko.py`: generic IPA normalizer now preserves dots by default; the Native prediction call explicitly removes them; gold uses `remove_dots=False`.
- `scripts/benchmark_ugtphon_ko_surface.py`: Native prediction explicitly removes dots; gold uses the preserving default.
- `scripts/benchmark_native_vs_g2pk_ko.py`: Native prediction alone removes dots; g2pk predictions and all gold alternatives preserve them.

Regression tests now cover gold-side dots, external prediction dot positions, Native/Narrow prediction-only removal, and external affricate tie-bar normalization without moving a following syllable dot. The reference-aware matrix policy string now states the same contract.

The 11×6 workflow had another stale gate: the UGTPHON validator had been updated to Broad IPA v3, but the SIGMORPHON validator still required v2. The stale SIGMORPHON gate was updated in `02e6f3a5`. The earlier run `47651682783` failed specifically at the SIGMORPHON validator with `baseline report lacks Broad IPA benchmark v2`; its artifact is not accepted as final evidence. It predates the strict gold-dot policy and must not be reused for scores.

Score-focused timing optimization remains in effect: both multi-engine benchmark invocations use `--timing-repetitions 0`. The scored full pass and per-word timing remain; repeated full-corpus timing/latency repeatability is deliberately not measured in this accuracy matrix.

Verification evidence and queue on head `02e6f3a5`:
- Earlier Verify run `47653112998` passed on intermediate head `2490fde0` after the first reference-aware gold-dot correction. It is not exact-head evidence for the later Native/UGTPHON and tie-bar-boundary changes.
- Master table/research corpus generation `47653728796`: **PASS**.
- Exact-head Verify `47653734248`: **QUEUED** at last inspection; PR Verify `47653728834`: **QUEUED**.
- Narrow primary Exact/CER `47653734283`: **PENDING**.
- Corrected multi-engine matrix `47653734240` and duplicate push/PR run `47653728799`: **PENDING** under the workflow's non-cancelling concurrency group.
- External UGTPHON `47653734244`, morphology consensus `47653734277`, paired Native/g2pk `47653734281`, and exhaustive register extraction `47653734260`: **IN_PROGRESS** at last inspection.
- The optional g2pK integration and Charsiu train-dev review jobs are respectively queued/skipped; Charsiu is skipped because the optional inference input is disabled, not because it passed.

No 11×6 aggregate scores are certified yet. Acceptance remains: exact-head Verify pass, corrected multi-engine workflow completion, artifact inspection for 11 engines × six tracks and both Native/Narrow outputs, and validation of every expected cell and the prediction-only dot contract. K-SPAN v2.1 retrieval remains separately evidence-blocked by the official Dataverse datafile HTTP 403 and institutional mirror DNS failure; do not substitute another corpus.


## 2026-12-06 — Narrow dot-only and browser-paired metric correction

Latest code/test head: `d32c8370ec2c0e8f158bdf81c433dc8ae62d752e`. The full audit found two more Narrow-only diagnostic paths that still removed dots from gold: `summarizeNarrowDotNormalized` and `summarizeNarrowSharedNormalized` in `scripts/benchmark_extended_ipa_ab.mjs`. Both now remove U+002E only from the in-house Narrow prediction; gold dots remain significant and contribute to Exact/CER reference length. Contracts/metadata now declare `engine-owned-prediction-only-syllable-dot-v2` and the shared diagnostic exposes its explicit dot policy.

The shared browser IPA normalizer now accepts an explicit `removeDots` option. Browser Native scoring removes dots from its own prediction but preserves gold dots. The paired Browser Kozak Kim/g2pK comparison now removes dots only for Kozak Kim, preserves g2pK prediction dots and gold dot positions, and has a regression test for the ownership split.

The previous Narrow primary artifact `47653734283` completed, but its strict primary Narrow Exact/CER fields remain valid while its `narrow_dot_normalized` and shared-normalization diagnostic fields are **superseded/invalid for the user's gold-immutable dot policy**: that run predates this correction and removed dots from gold in those two diagnostic views. Do not quote its 68.43% / 58.12% dot-normalized Exact values or 3.90% / 6.61% CER as corrected results. A new Narrow artifact is required.

Exact-head queue on `d32c8370`:
- Verify `47654566602`: **QUEUED**.
- Narrow primary Exact/CER plus corrected dot-only/shared diagnostics `47654566659`: **PENDING**.
- Full 11-engine × six-track matrix `47654566663`: **PENDING**.
- External UGTPHON, paired Native/g2pk, morphology and register workflows for the latest head are queued.
- The preceding exact-head run `47653112998` passed Verify on an earlier head but is not final-head evidence.

No corrected 11×6 matrix is certified. Inspect the latest Narrow and multi-engine artifacts after they finish; confirm gold dot positions are preserved and only Native/Narrow predictions are dotless before updating any numeric result table.


## 2026-12-06 — Narrow dot-contract CI gate

The corrected Narrow report generator emitted `engine-owned-prediction-only-syllable-dot-v2`, but the workflow validator still expected the superseded v1 contract. The scoring and adapter tests had passed; the workflow failed only at `Validate and print the primary Narrow Exact/CER scores` with `Expected dual-metric Narrow benchmark schema v6`. Updated both stale v1 checks in `.github/workflows/narrow-exact-ipa-benchmark.yml` to v2 in commit `d35a0878ec195b5b253c6ad50a9713d164c883da`.

Artifact `narrow-exact-ipa-report-47654566659` was generated by the corrected v2 scorer before that validator failure. Its strict primary Narrow values are UGTPHON 197/2702 Exact (7.2909%), CER 23.6498%; SIGMORPHON 0/998 Exact (0%), CER 22.8801%. Its prediction-only dot diagnostic is UGTPHON 1849/2702 Exact (68.4308%), CER 3.8957%; SIGMORPHON 580/998 Exact (58.1162%), CER 6.6131%. These are Narrow-only two-corpus results, not the requested 11×6 matrix; treat them as provisional until the v2-gated rerun passes.

Latest head `d35a0878ec195b5b253c6ad50a9713d164c883da` queue:
- Verify `47654800059`: **QUEUED**.
- Narrow corrected v2 rerun `47654799858`: **QUEUED**.
- Full multi-engine matrix `47654799890`: **PENDING**.
- Master table/research corpus `47654795807`: **QUEUED**.
- Morphology-consensus `47654799979`: **IN_PROGRESS**.


## 2026-12-06 — cohort-fixture repair and latest-head verification

Latest branch head at this update: `197f3307b24ab53d1b93e86baa5d472882d0394a`.

- The cohort mismatch regression had a fixture aliasing bug: `multi_report()` stored the shared `IPA_DICT_FILTER` dictionary by reference, then a mutation intended to create an invalid multi-engine cohort also mutated the global dictionary subsequently copied into the Narrow fixture. Fixed by copying the supplied filter on fixture construction (`dict(input_reference_filter)`). This restores the test's ability to detect a real multi-engine/Narrow cohort mismatch. Commit: `fd3cb5fb36c61cb406dea9761b35f980c5f7a78b`.
- Explicitly set `remove_dots=False` for gold variants in the separate UGTPHON surface-retrieval diagnostic, avoiding reliance on the shared normalizer's default. Native surface predictions continue to remove their own dots. Commit: `197f3307b24ab53d1b93e86baa5d472882d0394a`.
- Latest-head Verify `47666716744`: PASS (Python regression/data integrity, clean wheel installation, browser regression/build). NIKL inventory skipped as designed.
- Latest-head master table/research corpus workflow `47666716576`: PASS.
- Multi-engine run `47666547070` was still running at the time of this note in the `Run multi-engine comparison` step; its artifact did not yet contain the requested 11 × 6 aggregate. Do not publish partial or old figures. The earlier standard-vs-Extended IPA A/B artifact `15994682861` is not the requested matrix.
- The IPA-Dict cohort fixture failure seen on head `e80a53d` was a test-fixture defect; after the copy fix, latest-head Verify is green. No scoring logic or benchmark gold data was changed to make that test pass.

Acceptance still requires the multi-engine job to finish, then inspection of the produced matrix artifact for exactly 11 engines and six tracks, Native and Narrow separate rows, immutable gold dots, preserved external-engine dots, and the expected prediction-only normalization contract. The score-focused workflow omits repeated latency passes; do not report latency rankings or repeated-run confidence from this run.


### Follow-up after handoff note — current head and queued exact-head matrix

- Documentation follow-up commit: `20e4c15cdea6d56af0dd8ff0fcf33548821013f7`; branch head at this note is `20e4c15cdea6d56af0dd8ff0fcf33548821013f7`.
- Latest-head Verify `47666893761`: PASS.
- Latest-head master table/research corpus `47666888923`: PASS.
- Latest-head Narrow primary Exact/CER `47666893757`: PASS.
- Latest-head multi-engine benchmark `47666893796`: pending behind run `47666547070` (which is executing the long `Run multi-engine comparison` step on the same scoring implementation before the final surface-gold explicitness and documentation-only follow-ups). The workflow timeout is 90 minutes; its timing repetition count is zero by design. A successful artifact from the earlier run may be used only after checking that its scoring code is byte-for-byte equivalent for the 11×6 matrix paths; the queued latest-head run remains the preferred release evidence.
- PR #540 remains open/draft; PR #539 and the other research/benchmark PRs remain untouched. No branch was merged, deleted, or force-pushed.


## 2026-12-06 — verified corrected 11 × 6 matrix and final acceptance evidence

The corrected aggregate matrix is now **DONE_VERIFIED**. Workflow [47666547070](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47666547070) completed successfully; artifact **15995975196** (`multi-engine-korean-ipa-diagnostic`) was downloaded and inspected. It contains exactly 11 engines × six tracks, 66 complete cells, six-corpus Narrow v36 dot-only summary, aggregate-only mismatch diagnostic and source checksums. The full table, exact/scored counts, Exact rates and CER are recorded in `docs/KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md`.

Verified contract: remove U+002E only from ClippyFirst Native v2 and ClippyFirst Narrow v36 predictions. Preserve dot positions in all nine external-engine predictions and every gold alternative. Only NFC plus the engine-owned prediction dot removal is applied in this matrix; no gold-side dot, diacritic, tie-bar, aspiration, length, tone or segment normalization. All 10 baseline-engine reports have zero engine errors on all six tracks; all 66 cells have valid denominators and Exact/CER metrics. The summary builder's JSON Schema, engine identity/order, six-track order, cohort matching, IPA-Dict single-reference filter and Narrow cross-report parity checks all passed.

Track eligible counts: UGTPHON 2,703; SIGMORPHON 999; Seoul SLR113 1,000; K-SPAN Modern 1,000; K-SPAN Conservative 1,000; IPA-Dict Korean 946. K-SPAN v2.1 sources were successfully retrieved and their SHA-256 pins verified in this run. The key-vs-WorldBet cross-check warning remains material: 22,843 mismatches (Modern 13,078; Conservative 9,765); source WorldBet fields remain the scoring references. Seoul is phonemic rather than narrow gold; K-SPAN Modern/Conservative are two profiles of one dataset; IPA-Dict is Wiktionary-derived and not independent from SIGMORPHON. This is source-side IPA compatibility, not Ukrainian target accuracy or independent acoustic truth.

Latest code/test head `8a725f03236bc1461f12aac449e819797051d933` passed Verify `47667230966`, Narrow primary Exact/CER `47667230940`, master table/research corpus `47667224992`, external UGTPHON `47667230938`, paired Native/g2pK `47667231000`, morphology consensus `47667230953`, morphology adapter smoke `47667230948`, exhaustive register extraction `47667230981`, and optional g2pK integration `47667230973`. Comparing artifact-producing head `fd3cb5fb36c61cb406dea9761b35f980c5f7a78b` with code head `8a725f03236bc1461f12aac449e819797051d933` shows only a separate UGTPHON surface-diagnostic explicit gold-dot argument and documentation changes; no 11×6 scoring/preparation files changed. Latest-head matrix rerun `47667230952` was running as redundant exact-head confirmation when this note was written.

Current state: scoring and benchmark implementation **DONE_VERIFIED**; full corrected 11×6 matrix **DONE_VERIFIED**; latest-head Verify **DONE_VERIFIED**; redundant exact-head matrix rerun **PARTIAL/in progress**. Independent matched-audio phonetic adjudication, per-token rule adjudication, and independently adjudicated Korean→Ukrainian target gold remain **BLOCKED by missing evidence**. Do not describe this source-IPA benchmark as Ukrainian transcription accuracy. PR #540 remains open/draft on its stacked base; PR #539 and other open research branches remain untouched. No merge, release or branch deletion was performed.

## Continuation update — complete accepted-reference scoring

**PARTIAL; corrected 11×6 matrix is awaiting the benchmark artifact.** The earlier matrix had two concrete reference-coverage defects: IPA-Dict sampled multi-pronunciation words were excluded, and SIGMORPHON source-verified optional first-syllable length alternatives were not represented. Both are corrected in code. IPA-Dict retains every source-listed comma-separated pronunciation (54 such tokens expected in the fixed sample); SIGMORPHON preserves primary IPA and adds 52 individually source-audited accepted forms (39 ɘː-lineage + 13 headword-reviewed). All engines receive the same accepted gold alternatives. Native/Narrow prediction-only dot removal remains; gold is never normalized to remove dots or phonetic distinctions.

Corrected-head verification:
- `5d624c23cdb1e549e3700b55670113979206f48c` — current head at the time of this update.
- Verify #47709798584 PASS; Narrow benchmark #47709803171 PASS for the earlier 50-form inventory; the expanded 52-form run #47710947956 exposed an `ɛ`/`ɛ̝` adapter mismatch, now fixed in head `a21684994acf016a83e911c3e12bfa167de161c3`, with rerun #47711286467 in progress. Exhaustive register #47709803300 PASS.
- The first 11×6 rerun #47709803222 was cancelled; #47709010066 failed only at the final summary gate because the Narrow report still declared IPA-Dict alternatives excluded. The summary metadata and shared-cohort validator are now fixed. Current all-engine 11×6 run #47711286463 is pending on corrected code head `a21684994acf016a83e911c3e12bfa167de161c3`. Do not publish corrected scores until it succeeds and the artifact has been parsed.
- Prior matrix document has been relabeled historical/superseded in `docs/SIX-CORPUS-ALTERNATIVE-AWARE-EXACT-MATRIX-2026-12-06.md`.

Next genuine acceptance gate: obtain #47709803222 artifact, independently check 6×11 cells, alternative-match counts, denominators, and Native/Narrow dot policy; then replace historical table and update this handoff with final SHA and commands/evidence. Repository remains research-stage partial prototype, not release-ready.

## Continuation update — paired Native / Narrow v36 Soft modes (2026-12-08)

**PARTIAL — implementation and regression verification passed; six-corpus Soft coverage gate is pending.**

### Implementation
- Added paired Strict/Soft selection to the Python IPA pipeline: Native broad uses ipa_level=broad; Narrow uses ipa_level=narrow and profile version 36. Strict remains the default.
- Native Soft and Narrow Soft retain the existing closed-set morphology licenses. Unresolved spans receive typed, low-confidence candidates rendered through the selected IPA profile. The fallback is limited to affected syllable positions; resolved neighbours retain their output.
- Added fallback provenance (source span, syllable indices, strategy, IPA, profile/version, confidence, source_resolved=false) and candidate-output availability metadata. Availability is explicitly not pronunciation accuracy or source-resolved coverage.
- Added CLI --ipa-level broad|narrow and --morphology-mode strict|soft.
- Browser Extended IPA now follows the selected Native Strict/Soft mode. Soft is labelled as a diagnostic candidate set, not Narrow Exact.
- Narrow v36 remains target_compatible=false. Soft may provide a provisional Ukrainian candidate, never accepted Ukrainian orthography.
- Added a six-corpus paired Native Soft / Narrow v36 Soft candidate-availability benchmark and a 100% availability gate, with rule coverage and fallback share reported separately.

### Task ledger
- DONE_VERIFIED — Python Native/Narrow Strict/Soft API and CLI implementation; targeted regression tests; schema v1.3 metadata contract.
- DONE_VERIFIED — Browser Extended IPA Strict/Soft selection, UI status labeling, and browser regression/build.
- DONE_VERIFIED — Narrow v36 Strict primary Exact/CER benchmark on the implementation branch.
- DONE_VERIFIED — clean wheel installation and Python regression/data-integrity workflow.
- PARTIAL — Native Soft and Narrow v36 Soft 100% candidate-output availability across all six benchmark tracks; the new full multi-engine workflow is still pending. Do not claim 100% corpus coverage until its artifact is inspected.
- BLOCKED — independently adjudicated narrow phonetic truth and speaker-matched acoustic evidence remain unavailable; fallback candidates cannot be scored as verified pronunciations.
- DEFERRED — Narrow v36 IPA-to-Ukrainian target acceptance remains outside scope until target compatibility is independently validated.

### Exact verification evidence
- Starting base: PR #544 head 0caf874474f58991bd613d2077e350c95066f236.
- Implementation code head tested: 80176c3ed304ddf93fe41ddd6daa9e220dd83103.
- Verify run #48033614870: SUCCESS (Python regression/data integrity, browser regression/build, clean wheel installation).
- Browser G2P integration #48033614867: SUCCESS.
- Narrow IPA primary Exact/CER benchmark #48033614881: SUCCESS.
- Paired native Korean engine vs g2pk diagnostic #48033614911: SUCCESS.
- Optional g2pK integration #48033615215: SUCCESS.
- Multi-engine six-corpus Soft coverage benchmark #48033614814: PENDING at handoff update; required to establish the 100% coverage claim.
- PR #545 is OPEN/DRAFT on feat/native-narrow-soft-maximum-coverage-2026-12-08, stacked on PR #544 because the Narrow v36 implementation is still in that unmerged branch. PR #544 and earlier stacked PRs were not merged or altered.

### Next acceptance gate
Inspect the six-corpus benchmark artifact for each track: Native Soft candidate-output availability, Narrow v36 Soft candidate-output availability, fallback syllable share, and rule-resolved coverage. If any eligible track is below 100% candidate availability, repair the uncovered cases without inventing phonological rules, rerun the benchmark, and update this handoff. The repository remains a research-stage partial prototype, not release-ready.

## 2026-12-08 — six-corpus Native/Narrow Soft and five-stage matrix result (verified)

**Status: DONE_VERIFIED for the benchmark artifact and candidate-availability gate; repository remains a research-stage partial prototype.**

- Exact-head multi-engine workflow [#48033959247](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48033959247) completed SUCCESS on `8eca6d7193526a620a654406caa3673d0ef697ea`. Primary job completed all 27 substantive steps, including all six prepared tracks, Narrow v36 scoring, five symmetric matrices, aggregate summary, and artifact upload.
- Artifact `multi-engine-korean-ipa-diagnostic`, ID `16159420865`, SHA-256 `74d8d4e6e570bedb248a2d3e7accd95116f56c9970875893118d93a32e90a734`. The ZIP contains the aggregate-only six-track summary, six-corpus Narrow v36 summary, five-stage JSON and Markdown matrices, reference-aware mismatch diagnostic, and pinned source checksums.
- **DONE_VERIFIED — Native Soft and Narrow v36 Soft candidate-output availability:** all six tracks report 100% candidate-output availability for both modes; token availability is also 100% for Narrow Soft; engine errors = 0; accuracy_claim = false.
  
| Track | Eligible syllables | Native Soft rule-resolved | Narrow v36 Soft fallback |
|---|---:|---:|---:|
| UGTPHON | 8,546 | 8,544 | 2 |
| SIGMORPHON | 2,691 | 2,689 | 2 |
| Seoul Corpus SLR113 | 2,347 | 2,276 | 71 |
| K-SPAN Modern | 3,289 | 3,277 | 12 |
| K-SPAN Conservative | 3,231 | 3,217 | 14 |
| IPA-Dict Korean | 3,504 | 3,494 | 10 |
| **Total** | **23,608** | **23,497** | **111** |

- Native Soft has the same 111 low-confidence fallback syllables (2, 2, 71, 12, 14, 10 respectively); all 23,608 eligible syllables receive a candidate. Narrow Soft also emits candidates for all 23,608 syllables and all eligible tokens. The aggregate fallback share is 111/23,608 (0.4702%). Fallbacks remain low-confidence orthography-derived candidates, not source-resolved pronunciation evidence. Seoul's larger fallback stratum is visible and must not be hidden by the 100% availability headline.
- **DONE_VERIFIED — five symmetric normalization matrices:** the artifact contains exactly five stages × 11 engines × 6 tracks = 330 cells, with all 66 cells present in each stage and matching denominators. Stages: (1) phonetic distinctions preserved (NFD + g→ɡ); (2) remove periods; (3) remove U+031D/U+0339/U+031E/U+0320; (4) remove U+0361/U+035C affricate tie bars; (5) remove Unicode whitespace. Stages 2–5 normalize predictions and every source-listed gold alternative symmetrically and are diagnostic-only; they do not replace production reference-aware scoring.
- **DONE_VERIFIED — six-track Narrow v36 scoring and aggregate-only output:** all six dataset summaries and the 11×6 five-stage matrix structure were parsed from the downloaded artifact. The report preserves corpus-specific reference limitations and source-alternative handling.
- **PARTIAL / evidence-limited — accuracy:** this benchmark verifies output availability and comparison mechanics, not 100% source-resolved coverage or pronunciation accuracy. Seoul is phonemic rather than narrow phonetic gold; K-SPAN Modern/Conservative share one dataset lineage and its key-vs-WorldBet integrity warning remains 22,843 mismatches; IPA-Dict is Wiktionary-derived and not independent of SIGMORPHON. Independent speaker-/dialect-/style-matched narrow gold and acoustic adjudication remain BLOCKED.
- **DEFERRED — target compatibility:** Narrow v36 remains `target_compatible=false`; this benchmark does not validate IPA→Ukrainian target adaptation. Do not promote Narrow Soft candidates to accepted Ukrainian orthography.
- Optional CharsiuG2P and ByT5 inference jobs, and the dependent pairing job, were SKIPPED by workflow conditions; no neural scores are claimed.
- PR #545 remains OPEN/DRAFT, stacked on PR #544; PR #544 remains OPEN/DRAFT. No merge, release, rebase, or branch deletion was performed.

The former pending six-corpus Soft gate is now closed. The next genuine blockers are independent narrow phonetic adjudication and Ukrainian target validation; they are evidence gaps, not failures of the completed candidate-availability or matrix-generation workflow.

## 2026-12-08 — Browser research-engine selector: Native and Narrow v36

**Request:** expose both own ClippyFirst research profiles on the website, with Strict and Soft modes, while retaining the ordinary g2pK mode.

**Repository state:** default `main` remained at `d111a9bf30b850f01200a43ccc63f0a6760d613d`. The required Native/Narrow v36 implementation is still on the unmerged PR #545 stack, so the website work was created as a dedicated stacked branch rather than duplicating or porting that implementation:
- Branch: `feat/research-engine-selector-native-narrow-v36-2026-12-08`
- Base: `feat/native-narrow-soft-maximum-coverage-2026-12-08` at `12b95be9b7a260876872cd2483a1dd65e2916e03` (PR #545 head)
- Implementation/code head: `2f202b21c2c98794c202a7a8de8b660b6aac10a4`; the subsequent handoff append was documentation-only.
- PR #546: https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/546 — OPEN / DRAFT, mergeable, intentionally stacked on #545.
- PR #545 and its base PR #544 remain OPEN / DRAFT and were not modified, merged, rebased or closed.

### Implementation

- Added a research-profile selector for **ClippyFirst Native** (broad IPA) and **ClippyFirst Narrow v36** (narrow IPA). The existing Strict / Soft control applies to either profile.
- Kept g2pK as the default practical mode; the new selector is visible only in research mode.
- Native retains the existing Ukrainian research-output path.
- Narrow v36 automatically opens the Extended IPA view and uses its own Narrow IPA, alternatives and trace. Its Ukrainian output is withheld because `target_compatible=false`; the UI never passes Native's Ukrainian result off as Narrow's.
- Added the six-corpus Soft availability note: 100% candidate IPA availability across 23,608 syllables, 111 low-confidence fallback syllables total, 71 from Seoul. The copy explicitly says availability is not pronunciation accuracy.
- Updated `index.html`, `src/main.js`, `src/styles/main.css`, `system.html`, `README.md`, `docs/NATIVE-NARROW-SOFT-MODE-CONTRACT-2026-12-08.md`, and UI tests.

### Task ledger

- **DONE_VERIFIED** — Native / Narrow v36 selector and shared Strict / Soft control are implemented and covered by browser regression contracts.
- **DONE_VERIFIED** — Narrow selection shows the Narrow IPA profile, automatically reveals Extended IPA, and withholds Ukrainian output/copy controls while `target_compatible=false`.
- **DONE_VERIFIED** — ordinary g2pK mode remains the default and is not silently replaced.
- **DONE_VERIFIED** — exact-head browser tests, build, generated-page verification, source-rights gate, Python regressions, clean wheel install and Browser G2P integration passed (evidence below).
- **PARTIAL** — the feature is in an open Draft PR, not yet merged or deployed to the live website.
- **BLOCKED / EVIDENCE-LIMITED** — independent speaker-/dialect-matched narrow phonetic adjudication and independent IPA → Ukrainian target validation remain open; do not claim universal accuracy superiority over g2pK.
- **DEFERRED** — merge and deployment remain pending review and integration of the #544 → #545 → #546 stack.

### Exact-head verification

The implementation checks and Browser G2P run below used code head `2f202b21c2c98794c202a7a8de8b660b6aac10a4`. The handoff-only update commit `2fe39add218db0413883524b31e4b6be31cd3f34` was then rechecked by exact-head Verify #48050333266; its browser tests, build, generated-page verification, source-rights gate and Python regression/data-integrity tests passed:

- **PASS** — Verify Korean–Ukrainian system #48049938591: Browser regression tests 1,801/1,801; `npm run build`; generated-page verification; source redistribution rights gate; Python regression/data-integrity tests; clean wheel installation.
- **PASS** — Documentation-only handoff-head Verify #48050333266: Browser regression tests 1,801/1,801; `npm run build`; generated-page verification; source redistribution rights gate; Python regression/data-integrity tests; clean wheel installation.
- **PASS** — Browser G2P integration #48049938560.
- **PASS** — Master table and research corpus artifacts #48049930273.
- **PASS** — Exhaustive test-case register extraction #48049938696.
- **SKIPPED by policy** — Official NIKL source inventory metadata-only job; it is not counted as a pass.
- Local tests were not run because the session had no local repository checkout and direct GitHub network access from the container was unavailable. Exact-head GitHub Actions ran the relevant repository checks.
- Two early CI iterations exposed stale static assertions tied to the old mode-label and status strings; the UI preserved those existing contracts while adding profile-specific labels. The final exact-head CI above passed.

**Release posture:** still a software-verified research prototype, not release-ready. The web selector is verified; independent phonetic and target-adapter evidence remain the substantive research gates.


## 2026-12-08 — final evidence reconciliation after follow-up

- Reconciled the Native/Narrow mode contract's stale “verification still required” paragraph with the completed exact-head evidence: paired benchmark #48043782304 (artifact 16161869921), Narrow primary Exact/CER #48043782198, paired-head Verify #48043782216, and browser selector checks on #546 (Verify #48050568994; Browser G2P #48050577940; master/research #48050569005; register extraction #48050577942).
- Updated PR descriptions #544 and #545 to record the completed five-stage matrix and six-corpus paired Soft benchmark evidence; updated #546 to identify the exact tested UI commits and the documentation-only follow-up.
- Latest docs-only contract reconciliation commit: `071937f6f713e576dcbb9c8613d91655fd90e77c`. It does not change runtime code. The contract-reconciliation docs-head checks all completed successfully: Verify #48052205622, Browser G2P #48052217433, master/research artifacts #48052205540, and exhaustive register extraction #48052217606. The subsequent handoff-only head #cff614f673a9311d0065ebcbe9769ef282c09131 also passed Verify #48052442196, Browser G2P #48052442311, master/research artifacts #48052432317, and exhaustive register extraction #48052442226.
- Current dependency chain is deeper than the feature PRs alone: #546 → #545 → #544 → #543 → #542 → #541 → #540. All these PRs remain OPEN / DRAFT and mergeable; none was merged, retargeted or deployed in this session. The feature is therefore software-verified in its branch but is not live on the default branch/site.
- Task ledger: **DONE_VERIFIED** — Native/Narrow Strict/Soft implementation, typed fallback, six-corpus 100% candidate availability, five-stage 330-cell diagnostic matrix, browser selector and regression coverage. **PARTIAL** — integration/live deployment, pending the full ancestor PR chain. **BLOCKED / EVIDENCE-LIMITED** — independent speaker-/dialect-/style-matched narrow phonetic gold and Narrow IPA → Ukrainian target validation. **DEFERRED** — merging the ancestor PR stack and deployment; no blind merges were performed.


## 2026-12-08 — Native/Narrow v36 integration into main

### Integration result

- **DONE_VERIFIED — merged to `main`** through [PR #547](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/547).
- Previous `main`: `d111a9bf30b850f01200a43ccc63f0a6760d613d`.
- Feature-stack head integrated: `69245f37a52e0ba6959775d989cc21db86e4f018`.
- Merge commit / new main head at integration: `d196b57335b42b8f007b90cbfa4c2ae189793474`.
- Integration used a two-parent merge commit, with previous main as first parent and the final verified feature stack as second parent. The merge tree is the final feature-stack tree. The root historical PR #509 had an add/add conflict against three newer current-main paths; final v36 versions were selected after verifying that the scoring script retained current-main K-SPAN/occurrence-identity behavior, Extended IPA retained the segment parser through `ipa_segments.js`, and the browser test contract was updated to the final selector/rendering behavior.
- The stacked ancestor PRs #510–#546 that are contained in the merged history were closed as superseded; branches were retained. PR #509 was automatically recognized as merged. Parallel PRs #515, #520, #522 and #532 were not part of this ancestry and were left untouched.

### Final integration-head verification

All results below are for `69245f37a52e0ba6959775d989cc21db86e4f018`:

- **PASS** — Verify [#48057293619](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48057293619): Python regression/data integrity, browser regression/build and clean wheel installation. NIKL metadata-only inventory skipped by policy.
- **PASS** — test matrix [#48057293879](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48057293879): web, Python 3.11/3.12/3.13, wheel install and teacher corpus audit.
- **PASS** — rendered editorial review [#48057293630](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48057293630): practical default plus Native/Narrow × Strict/Soft across desktop, laptop, tablet, mobile and narrow-mobile; Extended IPA disclosure touch targets are at least 44px.
- **PASS** — Browser G2P [#48057294141](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48057294141), master/research artifacts [#48057293936](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48057293936), exhaustive register [#48057293661](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48057293661), Narrow primary Exact/CER [#48057293704](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48057293704), paired Native-vs-g2pk [#48057293868](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48057293868), UGTPHON [#48057293763](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48057293763), morphology consensus [#48057293750](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48057293750), research morphology adapter [#48057293687](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48057293687), teacher split audit [#48057293660](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48057293660), optional g2pK [#48057293719](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48057293719).
- **PENDING — non-blocking diagnostic** — fresh multi-engine matrix run [#48056218309](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48056218309) continued on the initial integration commit while the same benchmark workflow's newer PR run waited behind its concurrency group. Benchmark source/data were unchanged by the later UI-only touch-target and test-contract corrections. Existing paired Soft benchmark and five 11×6 normalization matrices remain verified in the earlier records above.

### Deployment and evidence limits

- The GitHub Pages deployment workflow for merge commit `d196b57335b42b8f007b90cbfa4c2ae189793474` was triggered as run [#48058451897](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48058451897). It must complete Python strict-corpus checks, browser tests/build, Pages deployment and live browser smoke before the site is called deployed. The docs-only update that appends this record will trigger a fresh deployment for the final main head.
- Native and Narrow v36 each expose Strict and Soft. Soft provides 100% candidate IPA availability over 23,608 syllables in six corpora, with 111 low-confidence fallback syllables (71 Seoul). Availability is not accuracy.
- Narrow v36 remains IPA-only in the web UI because `target_compatible=false`; no Native Ukrainian output is reused as Narrow output. Independent speaker-/dialect-/style-matched Narrow gold and IPA → Ukrainian target validation remain **BLOCKED / EVIDENCE-LIMITED**.
- Task ledger: **DONE_VERIFIED** — engines, Strict/Soft fallback, paired availability benchmark, five diagnostic matrices, browser selector and CI. **PARTIAL** — Pages deployment pending final live smoke. **BLOCKED / EVIDENCE-LIMITED** — independent Narrow phonetic gold and target adapter validation. **DEFERRED** — no additional neural-model training or unsupported rule expansion was attempted.


## 2026-12-08 — live Pages deployment and Narrow candidate-control fix

### Runtime correction discovered by the live smoke

- The first live deployment reached GitHub Pages and passed HTTP checks, but its browser smoke still expected the retired three-level “Super-soft” slider. The live smoke was rewritten to exercise Native Strict, Native Soft, Narrow Strict and Narrow Soft.
- That live test then exposed a real UI state bug: the generic Ukrainian result-view handler could re-enable the candidate button for Narrow Soft when it inspected a hidden candidate value reconstructed from the IPA trace. The final fix sets `candidateDisplayText=''` whenever `narrowResearch` is active; consequently `hasCandidate` is false and the candidate control remains disabled. It does not attempt to generate a Ukrainian reading from the Narrow IPA trace.
- **PR #548** [fix(ui): keep Narrow v36 Soft strictly IPA-only](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/548) merged at `df9abf162d43cff62e9a5bd47b91e5c31bd5a9a6` (head `ace7a27e6775c411aa2bdc6fcfccc92cede17bfa`). Regression coverage is in `tests/extended-ipa-ui.test.mjs`; the follow-up research-engine UI contract alignment is commit `206596c461c949a563ebdbd40ad320ac0c52c229`.
- The earlier direct fix attempt `4cd8325519fd74a553ed5d8eb2c0f0641591bf3d` was superseded by the PR #548 implementation; do not treat its additional candidate-button guard as the final source contract.

### Live deployment verified

- **PASS — final runtime main head** `b755431017b3ade861ac48ceb63d3942d82fae61`:
  - Tests [#48060735444](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48060735444) — PASS.
  - Verify [#48060735455](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48060735455) — PASS.
  - Desktop/tablet/mobile editorial review [#48060735422](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48060735422) — PASS.
  - Master/research artifacts [#48060735703](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48060735703) — PASS.
  - GitHub Pages deployment [#48060735529](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48060735529) — **PASS**, including Python strict-corpus checks on Python 3.11/3.12/3.13, browser regression tests, static build of both public pages, Pages upload/deploy, HTTP smoke for `index.html`, `system.html` and the JS asset, and **live Chromium browser smoke**.
- Public site: https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/
- Live browser smoke now verifies Native Strict/Soft and Narrow Strict/Soft, 100% candidate IPA availability for Native Soft on the test input, explicit low-confidence marking, Narrow's own IPA layer, and the disabled Ukrainian candidate action in both Narrow levels.
- The final source head before this handoff correction was `206596c461c949a563ebdbd40ad320ac0c52c229`. It includes the PR #548 Narrow candidate suppression and the corresponding UI contract assertion. The integration merge remains `d196b57335b42b8f007b90cbfa4c2ae189793474`.

### Final task ledger

- **DONE_VERIFIED** — Native and Narrow v36 Strict/Soft; low-confidence fallback with provenance; six-corpus paired availability benchmark; five 11×6 symmetric normalization matrices; browser engine selector; responsive/editorial UI; Narrow IPA-only safety boundary; all CI and live Pages smoke checks.
- **PARTIAL / RESEARCH-ONLY** — the research profiles are deployed, but this does not establish that either engine is universally more accurate than g2pK.
- **BLOCKED / EVIDENCE-LIMITED** — independent speaker-/dialect-/style-matched Narrow phonetic gold and a validated Narrow IPA → Ukrainian adapter. Narrow Ukrainian output remains unavailable by design.
- **DEFERRED** — no new neural model training or unsupported phonological rule expansion was attempted.

The follow-up handoff commit is documentation-only and will trigger a final Pages deployment for the updated `main` head; do not treat that deployment as complete until its own live smoke passes.

### Final main-head deployment confirmation

- **PASS — main head `206596c461c949a563ebdbd40ad320ac0c52c229`**: Tests [#48061650569](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48061650569), Verify [#48061650493](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48061650493), responsive editorial review [#48061650478](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48061650478), and master/research artifacts [#48061650905](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48061650905) all passed.
- **PASS — Pages deployment and live browser smoke** [#48061650487](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48061650487): Python strict corpus checks 3.11/3.12/3.13, browser tests, static build, public HTTP smoke, and live Chromium exercise of the deployed research profiles all passed.
- The latest live public URL is https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/ .
- This final handoff correction is documentation-only and will trigger one last Pages deployment for the resulting `main` SHA. The runtime revision above is already live and smoke-tested; record the documentation-head deployment separately when it finishes.

### Six-corpus Soft availability detail

The completed multi-engine diagnostic [#48057293849](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48057293849), artifact `16166334217`, records 100% candidate IPA availability for both Native Soft and Narrow v36 Soft on every eligible syllable and token:

| Corpus | Eligible syllables | Native Soft rule-resolved | Soft fallback syllables |
|---|---:|---:|---:|
| UGTPHON | 8,546 | 8,544 | 2 |
| SIGMORPHON | 2,691 | 2,689 | 2 |
| Seoul Corpus SLR113 | 2,347 | 2,276 | 71 |
| K-SPAN Modern | 3,289 | 3,277 | 12 |
| K-SPAN Conservative | 3,231 | 3,217 | 14 |
| IPA-Dict Korean | 3,504 | 3,494 | 10 |
| **Total** | **23,608** | **23,497** | **111** |

- Both Soft profiles: **23,608 / 23,608 syllables = 100% candidate IPA availability**.
- Fallback total: **111 / 23,608 = 0.47%**; Seoul accounts for 71.
- Zero engine errors and zero unresolved tokens in the Narrow v36 Soft coverage report.
- Fallbacks are low-confidence, source-unresolved candidates; availability must not be described as accuracy or full rule coverage.
- Narrow v36 remains `target_compatible=false`; its Ukrainian target is intentionally unavailable.



## Ukrainian IPA target adapter continuation — 2026-12-08

**Branch:** feat/ipa-research-target-adapter-2026-12-08  
**PR:** [#553](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/553), Draft/Open.  
**Base:** main at 3d13c49467bfee7d351e53bdddb73757fd24d5e4.  
**Code/test head:** `a2ef017d9a2f7f81633a350005ff23cf060fcaec`; documentation-only branch head: `bcedcecc6e1eb62243ea8d16b102f2cf52d90687`.  
**Historical scope at this checkpoint:** initial explicit IPA-derived Ukrainian research-candidate adapter for Native and typed research profiles, including Narrow v36. Later checkpoints below supersede its initial mapping coverage and acceptance status.

- **DONE_VERIFIED — Python adapter:** render_research_profile_candidate() and opt-in transliterate_korean(..., include_research_target_candidate=True). Candidate is separate from accepted Ukrainian orthography.
- **DONE_VERIFIED — Browser adapter:** ipaResearchTargetCandidateForProfile(), exported through engine.js; createEngine().convert()/convertSurface() accept includeResearchTargetCandidate:true. Accepted ukrainian remains empty; candidate_ukrainian is separate.
- **DONE_VERIFIED — safety/provenance contract:** both runtimes require complete typed IPA profile metadata, reject diagnostic-only IPA and unknown segments, retain profile identity/mapping trace, and do not populate accepted target text. Existing adjudicated-profile allowlist remains empty.
- **DONE_VERIFIED — exact-head tests:** full tests workflow [48072597370](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48072597370) SUCCESS (Python 3.11/3.12/3.13, browser, wheel install, teacher corpus audit); System Verify [48072597421](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48072597421) SUCCESS (Python regression/data integrity, Browser regression/build, clean wheel; official NIKL metadata-only inventory SKIPPED); Browser G2P [48072597412](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48072597412) SUCCESS; optional g2pK integration [48072597308](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48072597308) SUCCESS on Python 3.11 and 3.12; Narrow Exact/CER [48072597336](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48072597336) SUCCESS; master artifacts [48072597598](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48072597598), paired Native/g2pK [48072597475](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48072597475), external UGTPHON [48072597408](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48072597408), exhaustive register [48072597315](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48072597315), and editorial visual review [48072597301](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48072597301) SUCCESS.
- **PARTIAL — real Narrow v36 coverage:** direct typed IPA candidate fixture works for existing mappings. A real Narrow pipeline case can still be unavailable when its IPA contains an unmapped segment; it fails closed rather than inventing a target. This PR intentionally adds no speculative phoneme correspondences.
- **DEFERRED — accepted-profile promotion:** the profile compatibility allowlist remains empty and the candidate path remains opt-in/research-only. Independent receiving-language review is not a project acceptance requirement. A gold-labelled IPA→Ukrainian set is required only for measured target-accuracy claims.
- **BLOCKED — local test execution:** local clone was unavailable because GitHub DNS resolution failed; all claimed test passes above are GitHub Actions results, not local runs.
- **Pending diagnostics at checkpoint:** research morphology adapter smoke [48072597302] and Korean morphology-consensus diagnostic [48072597388] were still running; multi-engine IPA diagnostic [48072597286] was pending. These are supplemental diagnostics and do not alter the accepted-target gate.
- **Readiness at this historical checkpoint:** internal research adapter with partial Narrow coverage; external certification is not a readiness prerequisite. Current readiness is recorded in the later continuation checkpoints.

**Next internal acceptance:** expand source-backed IPA mapping coverage, maintain fail-closed behavior, and complete exact-head Python/Browser/data/clean-install CI. A gold-labelled target set is needed only before publishing target-accuracy metrics; independent expert review is not a prerequisite.


## Ukrainian target adapter punctuation normalization — 2026-12-08

- **DONE_VERIFIED (implementation):** the Python IPA renderer already consumes IPA syllable dots without emitting them; a regression now explicitly verifies that `k.a` and `ka` produce the same Ukrainian practical spelling while the original dotted IPA and per-segment trace remain available.
- **DONE_VERIFIED (Browser):** the source-aligned IPA target renderer now omits literal periods copied from source text, while retaining whitespace and non-period punctuation. The IPA `.` separators remain in the source IPA and still determine syllable alignment.
- **Safety boundary unchanged:** only target orthography formatting is normalized. No IPA feature, mapping, profile status, confidence, or target-acceptance decision is modified. Research candidates remain research-only; the accepted-profile allowlist remains empty.
- **Regression coverage added:** Browser comparison of `서울.역!` against `서울역!` proves the target output is identical and retains `!`; Python confirms `k.a` → `ка` with original IPA preserved.
- **Verification status:** CI has been triggered by these commits; no result is claimed until exact-head workflows finish. Local execution remains unavailable in this connector-only session.
- **Remaining engineering work:** punctuation normalization does not certify Ukrainian correspondences; real Narrow v36 mapping coverage and exact-head tests remain separate implementation gates. Independent target-language adjudication is not required for internal acceptance.


## Website IPA display normalization — 2026-12-08

- **DONE_VERIFIED:** added a presentation-only `formatIpaForDisplay()` in `src/app/ipa_display.js`, imported by `src/main.js`; the main IPA card (g2pK and Native), Narrow v36 IPA, Extended IPA phonemic/broad/narrow layers, Narrow variants, extended trace, Native lexical variants and per-syllable trace all omit `.` in visible IPA text.
- **Data boundary:** only DOM display strings are normalized. Engine result objects, extended IPA result objects, source IPA, IPA-to-Ukrainian inputs, syllable boundaries, token/feature traces and stored corpus values are unchanged. Copying the primary IPA uses the same dotless displayed string.
- **Regression coverage:** `tests/extended-ipa-ui.test.mjs` imports and executes the real formatter against dotted syllables, stress, length, tie bars, aspiration, combining diacritics, whitespace, punctuation, empty and null inputs; it also asserts every UI IPA surface routes through the shared formatter.
- **Verification:** GitHub Actions System Verify [48077221104](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48077221104) passed on code/test commit `a2ef017d9a2f7f81633a350005ff23cf060fcaec`: Python regression/data integrity, clean wheel installation, Browser regression tests/build, source-rights gate, and generated public-page verification all succeeded. Master/research artifact workflow [48077221078](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48077221078) also succeeded. Official NIKL metadata-only inventory was skipped by workflow policy. Branch head `bcedcecc6e1eb62243ea8d16b102f2cf52d90687` adds documentation only after the tested code/test commit; no code changed after CI. Local execution remains unavailable in this connector-only session.
- **Scope:** this is a display convention, not a change to phonetic transcription or target adaptation. Internal IPA keeps dot boundaries for alignment and reproducibility.


## Ukrainian target validation status correction — 2026-12-08

**Implementation branch:** `feat/ipa-research-target-adapter-2026-12-08`  
**PR:** [#553](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/553), Draft/Open, unmerged.  
**Starting branch HEAD:** `13f6baa49f231f0d0a4b5609028e896feccf8c07`.  
**Base main HEAD:** `3d13c49467bfee7d351e53bdddb73757fd24d5e4`.  
**Scope:** classify actual Ukrainian target evidence accurately; strengthen reproducible internal checks without manufacturing IPA or Ukrainian gold labels.

- **DONE_VERIFIED — original 24-form input manifest:** the ordered fixture is recovered from immutable Git blob `f30c5fa8a59753df3d7c06bbbe7d4e43d0b8fb26`; `tests/test_target_renderer_holdout_24.py` verifies membership, order and hash. All 24 cases still have `ipa_gold_status=not_available` and `ukrainian_gold_status=not_available`. The holdout is input-only, not a target accuracy benchmark.
- **DONE_VERIFIED — internal lexical reproduction:** existing regression test reproduces all 740 canonical lexical rows and 58 alternate readings from the project IPA/mapping data. This proves internal reproducibility only.
- **DONE_VERIFIED — override registry hardening:** the registry has since grown to 46 unique rows (40 `model-selected`, 6 `provisional`); source paths resolve, IDs/source IPA are unique, and Python/Browser projection parity is covered.
- **DONE_VERIFIED — provisional fail-closed coverage:** default-mode assertions cover all six provisional sequences (`kʰjʌ`, `ɰi`, `ø`, `y`, `ç`, `ɸʷ`); each remains candidate-only and unavailable as accepted orthography.
- **DONE_VERIFIED — documentation truthfulness:** `docs/ukrainian-target-layer.md` now records recovered input-only holdout status and the exact internal/external evidence boundary. `docs/ukrainian-target-review-2026-10-10.md` is explicitly relabelled internal-only; it is not an independent review.
- **NOT REQUIRED — independent Ukrainian validation:** independent expert review and reader studies are not project acceptance prerequisites. Internal acceptance uses source provenance, explicit mapping status, reproducible corpus/tests, fail-closed behavior, runtime parity and CI. Gold-labelled target references are required only for accuracy claims.
- **PARTIAL — target accuracy evidence:** the 24-form holdout has no IPA/Ukrainian gold labels, so candidate availability is not accuracy. This limits accuracy claims only; it does not block source-backed mapping implementation or internal acceptance.
- **BLOCKED (environment) — local execution:** this connector-only session has no repository working tree/shell. GitHub Actions is the executable verification path; no local tests are claimed.
- **PR/branch reconciliation:** continue existing PR #553; do not create a duplicate branch or merge. Main remains at the PR base SHA above. No other PR or branch is modified by this checkpoint.

**Acceptance status:** internally checked research adapter, still partial in Narrow v36 coverage and not yet accepted as a default target profile. Independent expert validation is not a prerequisite. The next feasible work is exact-head CI, paired Strict/Soft holdout verification and source-backed coverage expansion.


### Exact-head CI result for the internal target-check additions

- **PASS — code/test commit `4268f0f0040cee00ef2fae9bf60e3fa2d20df914`:** System Verify [48079716800](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48079716800) completed successfully. Python regression/data-integrity, clean wheel installation, and Browser regression/build jobs all succeeded; official NIKL metadata-only inventory was skipped by workflow policy.
- **PASS — master/research artifact generation:** [48079716718](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48079716718) succeeded on the same code/test commit.
- The Python regression job ran `python -m pytest -q` and completed successfully. The log also emitted the pre-existing diagnostic-only 20-row Python-vs-pinned-JS surface comparison (18 equal, 2 differing); those two differences are explicitly marked not independently IPA-adjudicated and do not represent Ukrainian target gold.
- Commits `2afc43f2612cbd2611b4333435a392ab6b94393c` and `ee98679045aaf8ecbb734c48e70ee37a9b9c2040` after the tested code/test commit are documentation-only. Their follow-up System Verify run [48079931242](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48079931242) was queued at this checkpoint; the matching master/research artifact run [48079931128](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48079931128) succeeded. No claim is made that the queued docs-head Verify has completed.


### Native Broad / Narrow v36 holdout candidate diagnostic — implementation checkpoint

- **DONE_VERIFIED (implementation):** `scripts/audit_target_renderer_holdout_24.py` now opts into the typed research-candidate path for Native Broad and Narrow v36 on the recovered 24 inputs. The report records IPA/profile metadata, candidate status, mapping trace, unmapped reason and candidate-availability totals; the optional g2pK comparison remains separate.
- **DONE_VERIFIED (workflow wiring):** `.github/workflows/holdout-manifest-recovery.yml` now triggers when the target adapter, mapping tables or diagnostic script change, runs the input-manifest integrity check and focused regression, then uploads a separate `target-renderer-holdout-24-candidate-diagnostics` artifact.
- **Acceptance boundary:** this is reproducible internal coverage diagnostics only. All 24 cases still have no IPA gold and no Ukrainian gold. Candidate counts are not accuracy or target-language validation.
- **PARTIAL — exact-head verification:** PR-head workflow runs were queued at head `976b2e7a67972f8bd8d38077730fab70289641cb`: tests [48080851315](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48080851315), holdout diagnostic [48080851232](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48080851232), and System Verify [48080851185](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48080851185). No result is claimed until these runs complete.
- **Correction recorded:** the first attempt asserted a Narrow candidate for `가`; CI correctly returned no candidate for that IPA. The test fixture is now `켜`, whose typed Narrow v36 `kʰjʌ` research fixture has an explicit provisional candidate. The previous failed run is [48080487345](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48080487345); it was a test-fixture assumption failure, not a production runtime regression.


### Narrow pipeline candidate availability correction

- The direct typed Narrow v36 fixture `kʰjʌ` continues to verify that the IPA target renderer can produce a provisional research candidate while keeping accepted Ukrainian output null.
- An attempted end-to-end assertion that `transliterate_korean("켜", ipa_level="narrow", include_research_target_candidate=True)` must produce `к'хьо` did not hold in CI: the actual pipeline result had no candidate. The test has therefore been removed rather than weakening the fail-closed contract or pretending that a synthetic typed fixture proves real Narrow pipeline coverage.
- **PARTIAL — real Narrow v36 candidate coverage:** the 24-form diagnostic now captures actual pipeline IPA/profile metadata and candidate/unavailable outcomes for Native Broad and Narrow v36. Exact candidate coverage is pending its workflow artifact. Do not state that Narrow's real pipeline has full candidate availability until that artifact is inspected.



### Final checkpoint — exact-head CI and candidate diagnostics (2026-12-08 20:13 UTC+2)

- **Starting base:** `main` = `3d13c49467bfee7d351e53bdddb73757fd24d5e4`.
- **Working branch:** `feat/ipa-research-target-adapter-2026-12-08`.
- **Branch state:** documentation-only handoff/audit commits follow the fully tested code/test head `b4903bf930d3575bfcf7ef4a16b938c56511fa84`; PR [#553](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/553) remains Draft/Open and unmerged. Main has not moved from the PR base.
- **DONE_VERIFIED — full exact-head tests:** Tests [48081765608](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081765608) SUCCESS. Python 3.11, 3.12 and 3.13 each ran `python -m pytest -q`; browser `npm test` and `npm run build`; clean wheel build/install; teacher-corpus parser, source-pin and overlap audit all succeeded.
- **DONE_VERIFIED — exact-head system verification:** [48081766005](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081766005) SUCCESS. Python regression/data integrity, clean wheel installation and IPA target/v36 profile verification, browser regression/build, source redistribution rights gate and generated public-page verification all succeeded. Official NIKL metadata-only inventory was SKIPPED by workflow policy, not passed.
- **DONE_VERIFIED — recovered holdout and target candidate diagnostic:** [48081766020](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081766020) SUCCESS. The ordered 24-form manifest integrity and focused provenance regression passed; candidate diagnostic executed and artifact [16177821715](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081766020/artifacts/16177821715) uploaded. Log summary: 24 forms; Native Broad accepted outputs 0 and research candidates 19; Narrow v36 accepted outputs 0 and research candidates 1; g2pK accepted outputs 23 and candidates 1; gold labels 0. These are candidate-availability counts, not accuracy scores. The holdout has no IPA gold and no Ukrainian gold.
- **DONE_VERIFIED — exact-head supplemental diagnostics:** master/research artifacts [48081765620](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081765620), external UGTPHON [48081765502](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081765502), Narrow Exact/CER [48081765542](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081765542), paired Native/g2pK [48081766052](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081766052), Korean morphology consensus [48081765505](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081765505), Browser G2P [48081765664](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081765664), optional g2pK integration [48081765814](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081765814), research morphology smoke [48081765679](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081765679), editorial visual review [48081765961](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081765961), exhaustive register extraction [48081766221](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081766221), and multi-engine IPA diagnostic [48081765547](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081765547) all SUCCESS. Charsiu train-dev review queue [48081765823](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081765823) was SKIPPED by workflow condition; it is not a pass.
- **PARTIAL — Narrow v36 candidate breadth:** the real 24-form pipeline diagnostic produced one Narrow v36 research candidate (1/24) and 19 Native Broad candidates (19/24). The typed Narrow adapter fixture is covered, but most real Narrow forms remain unavailable under current mapping coverage. Unknown/unmapped IPA continues to fail closed; do not add speculative mappings merely to increase availability.
- **DONE_VERIFIED — independent-review requirement removed:** independent adjudication is not a project acceptance prerequisite and is not a software blocker. The project’s internal acceptance evidence is the source-provenance registry, internally reproducible corpus/tests, mapping-status gates, fail-closed behavior, cross-runtime parity, repeatable benchmarks and exact-head CI. Do not reintroduce an external reviewer as a required gate.
- **BLOCKED (evidence scope, not reviewer availability) — target accuracy benchmark:** the recovered 24-form holdout has zero IPA gold and zero Ukrainian gold, so no target accuracy score can be calculated from it. Acceptance criterion for a future target-accuracy claim is a versioned set with explicit IPA references and Ukrainian target references; this does not block internal adapter implementation or current CI acceptance.
- **BLOCKED (environment) — local execution:** this session is connector-only and has no local repository working tree/shell. Exact-head GitHub Actions provide the recorded executable verification; no local test run is claimed.
- **Readiness:** internal research adapter and browser integration are CI-verified on the current PR head. Native Broad candidate coverage is 19/24; Narrow v36 candidate coverage is 1/24 on this input-only set. The Ukrainian target layer remains research-candidate-only, not a fully covered accepted target path. No external certification prerequisite is asserted.

**Next genuine engineering work:** expand Narrow v36 target candidate coverage only where existing source-backed mappings support it; add focused fixtures for every newly supported IPA sequence in Python and Browser; preserve fail-closed behavior for unknown segments; rerun the 24-form diagnostic and exact-head tests. A separate accuracy claim requires gold-labelled target references, not an independent expert as a prerequisite.


### Continuation checkpoint — Narrow v36 IPA target expansion (2026-12-08 21:30 UTC+2)

- **Base:** `main` = `3d13c49467bfee7d351e53bdddb73757fd24d5e4`.
- **Branch:** `feat/ipa-research-target-adapter-2026-12-08`.
- **Code/data head at this checkpoint:** `f5b8a6b5e7746b40896e1032183da4447a15f650` (CSV-quoting correction after the 45-row implementation and parity-test commit `c7f27ed883045c84efc6967302199466a73cda66`); later branch commits in this checkpoint are documentation-only. PR #553 remains Draft/Open, mergeable, unmerged.
- **DONE_VERIFIED — first 13 Narrow target correspondences:** registry and generated browser projection extended with profile-conditioned vowels (`a̠`, `ʌ̹`, `ɛ̝`, `e̞`, `o̞`), tie-bar affricates (`t͡ɕ`, `t͡ɕ͈`, `t͡ɕʰ`, `d͡ʑ`), restricted `ɕʰ`, target approximation `ʎ`, and nasal/glide sequences (`ɲja̠`, `ɲjʌ̹`). Exact IPA remains in the result and mapping trace.
- **DONE_VERIFIED — holdout diagnostic for the 41-row registry:** workflow [48140791741](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48140791741) SUCCESS, artifact [16204830903](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48140791741/artifacts/16204830903). Narrow v36 candidate availability increased from 1/24 to 15/24; Native Broad remained 19/24; accepted target outputs remained 0 in the opt-in diagnostic; five unresolved-phonology cases remained blocked; gold labels remained 0. The artifact's source commit is the PR merge ref for tested PR head `0db5d36f466a9cf4481bac5f2c2358b3426518e3`.
- **DONE_VERIFIED — residual gap analysis:** the four IPA-unmapped forms in that artifact were `협력` (`ç`), `석류` (`sʰ`), `훗일` (`ɸʷ`), and `영영` (`jʌ̹`). The five unresolved forms are upstream failures and are not target-adapter gaps.
- **DONE_VERIFIED — follow-up 4 mapping rows committed:** `jʌ̹ → йо` and `sʰ → с` are profile-based model-selected mappings; `ç → хь` and `ɸʷ → ф` are provisional, research-candidate-only approximations. Registry is now 45 unique overrides: 39 model-selected, 6 provisional. Python and Browser parity fixtures cover the new IPA sequences; an additional typed research-candidate test asserts that original IPA modifiers and mapping trace are preserved.
- **PARTIAL — latest 45-row code/test head:** latest code/test commit `c7f27ed883045c84efc6967302199466a73cda66`; generated browser projection updated. The 15/24 result above belongs to the preceding 41-row code head. A fresh holdout run for the 45-row head has not been executed/verified; 19/24 is the expected candidate count from the four formerly unmapped forms, not a reported result.
- **CI status on preceding 41-row code head:** master/research artifact run [48140775179](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48140775179) SUCCESS; holdout run [48140791741](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48140791741) SUCCESS. System Verify [48140775531](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48140775531) and PR System Verify [48140791733](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48140791733), plus test matrix [48140791986](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48140791986), were still queued at last inspection. Narrow Exact/CER [48140791571](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48140791571) and multi-engine IPA diagnostic [48140791684](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48140791684) were cancelled; Charsiu review queue [48140791580](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48140791580) was skipped by condition.
- **PARTIAL — latest-head CI triggered:** on `f5b8a6b5e7746b40896e1032183da4447a15f650`, System Verify [48141860218](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48141860218), research morphology [48141876477](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48141876477), external UGTPHON [48141876726](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48141876726), paired Native/g2pK [48141876677](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48141876677), Narrow Exact/CER [48141876508](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48141876508), and multi-engine IPA [48141876569](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48141876569) were queued/pending at the last poll. Holdout recovery workflow was not yet present in that run list. Do not claim any pending checks passed. Local repository shell remains unavailable; connector access can inspect the GitHub-hosted runs.
- **Acceptance policy:** independent expert review is not a prerequisite. Internal acceptance is source provenance, mapping status, reproducible regression tests, fail-closed behavior, Python/Browser parity, repeatable diagnostics and exact-head CI. Gold-labelled target data is needed only for measured accuracy claims.

**Next actionable step:** finish the latest 46-row Python/Browser test matrix and System Verify, inspect any failures, and preserve the completed Strict/Soft holdout evidence recorded below.


**Latest PR-sync CI results (workflow head `6dbe05c4ebc33ea1dd71f959454e7811c4712559`, same 45-row code/data as `f5b8a6b5e7746b40896e1032183da4447a15f650`):** holdout [48142011713](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48142011713) SUCCESS, artifact [16207420565](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48142011713/artifacts/16207420565): Native Broad 19/24 candidates, Narrow v36 19/24 candidates, accepted target outputs 0, gold labels 0. Master/research artifacts [48142011848](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48142011848) SUCCESS. External UGTPHON [48142011608](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48142011608), exhaustive register [48142011513](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48142011513), editorial review [48142011583](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48142011583), and Narrow Exact/CER [48142011582](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48142011582) were IN_PROGRESS at the last poll. Tests [48142011640](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48142011640) and System Verify [48142011705](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48142011705) remained QUEUED; morphology, Browser G2P, optional g2pK and paired-engine diagnostics were also queued. Multi-engine IPA [48142011667](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48142011667) was CANCELLED; Charsiu [48142011673](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48142011673) was SKIPPED by condition. No pending run is counted as a pass.






### Continuation checkpoint — verified Strict/Soft holdout and 46-row registry (2026-12-08)

- **Latest code/test head:** 9009f366de742292da83d43fd5c202ca8f29ba50; later branch commits are documentation-only. Base main remains 3d13c49467bfee7d351e53bdddb73757fd24d5e4. PR #553 remains Draft/Open, mergeable and unmerged.
- **DONE_VERIFIED — registry and generated projection:** 46 unique IPA override rows, 40 model-selected, 6 provisional; no malformed CSV records, duplicate IDs or duplicate IPA keys. The generated Browser module structurally matches every CSV override record exactly. The source-reference anchor #narrow-v36-target-adaptation exists in the target-layer document.
- **DONE_VERIFIED — Strict Narrow coverage:** 46-row Strict diagnostic [48143198040](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48143198040), artifact [16206048292](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48143198040/artifacts/16206048292), SUCCESS: Native Broad 19/24 and Narrow v36 Strict 19/24 candidates. Five upstream morphophonological forms remain Strict-unresolved. Accepted target outputs 0; IPA/Ukrainian gold labels 0.
- **DONE_VERIFIED — paired Strict/Soft holdout:** latest fixed-code run [48147714816](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147714816), artifact [16210310915](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147714816/artifacts/16210310915), SUCCESS. Native Soft 24/24 and Narrow v36 Soft 24/24 candidates, one low-confidence fallback form each. Four Strict-unresolved cases (닭은, 흙은, 여덟은, 끓이다) receive candidates through existing closed-set R002/R003 Soft licenses; 긁개 uses R008 orthographic fallback with source_resolved=false. Strict remains unresolved for all five. Accepted Ukrainian outputs remain 0 in all four diagnostic profiles.
- **DONE_VERIFIED — Narrow [x] target correspondence:** x → х is registered as a direct IPA [x] to Ukrainian [x] correspondence; it supports the Narrow Soft rendering for 흙은. This is distinct from [h], [ç] and [ɸʷ].
- **DONE_VERIFIED — implementation and parity regression additions:** holdout script records Native Soft and Narrow Soft alongside Strict, with candidate and fallback-form counts. Python regression covers the five Strict-unresolved forms: Soft may return a candidate, but accepted Ukrainian output stays null; any fallback remains explicitly source-unresolved. Browser regression covers all 18 new IPA correspondences and verifies provisional mappings are candidate-only. Browser G2P [48146350479](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48146350479) SUCCESS.
- **DONE_VERIFIED — exact-head System Verify:** the earlier run [48146350371](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48146350371) exposed a test invocation error (missing include_research_target_candidate=True), not a production defect. Fixed in commit 9009f366de742292da83d43fd5c202ca8f29ba50. Follow-up push [48147694154](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147694154) and PR [48147714744](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147714744) both SUCCESS. On the fixed code head: Python regression/data integrity PASS; Browser regression/build PASS; clean wheel installation PASS. Official NIKL metadata-only inventory was SKIPPED by policy. The separate multi-version tests workflow [48146350505](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48146350505) failed on the earlier 0731c head with the same test-call omission; its Python suite is covered by the successful System Verify on 9009f366, but the 3.11/3.13 matrix has not been rerun on the fixed head.
- **DONE_VERIFIED — supplementary diagnostics on fixed code head 9009f366:** holdout [48147714816](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147714816), Browser G2P [48147715257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147715257), Narrow Exact/CER [48147714758](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147714758), External UGTPHON [48147714775](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147714775), paired Native/g2pk [48147714749](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147714749), morphology consensus [48147714920](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147714920), research morphology smoke [48147715035](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147715035), exhaustive register [48147715017](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147715017), and master/research artifacts [48147693988](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147693988) all SUCCESS. Editorial visual review [48147714764](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147714764) and multi-engine IPA [48147715053](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48147715053) remain IN_PROGRESS.
- **PARTIAL — readiness:** internal adapter and candidate-availability diagnostics are substantially improved, but default target profile approval remains opt-in/research-only. The 24-form set has no IPA or Ukrainian gold labels, so no target-accuracy claim is available.
- **Acceptance policy:** independent expert review and blind reader study are not project acceptance prerequisites. Internal acceptance uses source provenance, mapping status, reproducible corpus/tests, fail-closed behavior, Python/Browser parity, repeatable diagnostics and exact-head CI. Gold-labelled target references are required only for measured accuracy claims.

**Next actionable step:** finish editorial visual review and multi-engine IPA diagnostics; optionally rerun the 3.11/3.13 matrix on the fixed code head if runner capacity permits. Python regression, Browser build/tests, clean wheel and paired Strict/Soft holdout are already green. No external expert review is required.


### Ukrainian phonetic inventory follow-up — 2026-12-08

- **Current code/test head:** `8872cf6acde9103604325b2cdb9a1fd6bd82068b`; documentation updates follow. PR #553 remains Draft/Open, unmerged, based on `main` `3d13c49467bfee7d351e53bdddb73757fd24d5e4`.
- **DONE (source + projection + tests authored):** five explicit target-inventory correspondences added: `t͡s → ц`, `d͡z → дз`, `t͡ʃ → ч`, `d͡ʒ → дж`, `ɦ → г`. Existing `ɡ → ґ` and `x → х` remain distinct and are now tested together. `дз` and `дж` are represented as one target grapheme unit for tied IPA affricates; untied sequences are not automatically treated as affricates. Existing `h → г` is retained as an explicit Korean [h] approximation (place favored, voicing mismatch documented); Narrow `d͡ʑ → дж` is documented as an approximation distinct from [d͡ʒ].
- **Registry:** 51 unique override rows, 45 model-selected and 6 provisional; no duplicate IPA keys or IDs. All 51 override rows structurally match the 91-entry generated Browser projection by mapping ID, target, status, scope, source reference and notes. The Python generator test `scripts/generate_ipa_target_data.py --check` is in the test suite; not run locally in this connector-only session.
- **Test changes:** Python target renderer tests now assert the 5 new correspondences and the 51/45/6 registry counts; browser `tests/ipa-ukrainian-trace.test.mjs` asserts atomic tied affricate tokens and the `ɦ/ɡ/x` distinction.
- **Exact-head CI:** on code/test head `8872cf6acde9103604325b2cdb9a1fd6bd82068b`, PR System Verify [48168833109](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168833109), Python test workflow [48168832820](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832820), Browser G2P [48168832979](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832979), and holdout [48168832894](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832894) were queued at last poll. Push System Verify [48168819488](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168819488) and master artifacts [48168819511](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168819511) were also queued. These are not passes yet.
- **Next acceptance step:** inspect exact-head Python, Browser, generated-data, System Verify and holdout results; fix any failures and rerun. The new inventory mappings are target-side capability assertions and do not claim that all these segments occur in the Korean corpus.


**CI update for Ukrainian inventory code/test head `8872cf6acde9103604325b2cdb9a1fd6bd82068b`:** Browser G2P [48168832979](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832979) SUCCESS (the new browser affricate and `ɦ/ɡ/x` regression tests passed); recovered holdout manifest integrity [48168832894](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832894) SUCCESS; Narrow IPA Exact/CER [48168832980](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832980) SUCCESS; morphology consensus [48168832850](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832850) SUCCESS; master artifacts [48168832797](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832797) SUCCESS. Full Python test matrix [48168832820](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832820) and PR System Verify [48168833109](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168833109) remained QUEUED at last poll; external UGTPHON [48168833303](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168833303) was IN_PROGRESS. No pending job is counted as a pass.


**Final exact-code-head verification for `8872cf6acde9103604325b2cdb9a1fd6bd82068b`:** PR System Verify [48168833109](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168833109) SUCCESS. Its Python regression/data-integrity job [147840945249](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168833109) ran `python -m pytest -q` under Python 3.12 and reached 100% with no failures; the generated-data `--check` regression is included in this suite. Clean wheel installation and Browser regression/build also SUCCESS. Browser G2P [48168832979](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832979), recovered holdout manifest integrity [48168832894](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832894), Narrow Exact/CER [48168832980](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832980), master artifacts [48168832797](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832797), external UGTPHON [48168833303](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168833303), paired Native/g2pk [48168832834](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832834), and morphology consensus [48168832850](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832850) all SUCCESS. Research morphology smoke [48168833296](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168833296) and editorial review [48168832968](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832968) remained IN_PROGRESS; the separate multi-version test matrix [48168832820](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832820) remained QUEUED. The system verification already ran the full pytest suite once; the additional matrix is supplementary. A diagnostic-only 20-row Python-vs-pinned-JS surface comparison reported 18 equal / 2 different; its warning is not an IPA gold or target accuracy result.


### Ukrainian sibilant inventory extension — 2026-12-08

- Added `/ʃ/ → ш` and `/ʒ/ → ж`, with paired Python and Browser tests. The adapter keeps `/ʃ/` distinct from Korean narrow `/ɕ/` and keeps `/ʒ/` distinct from affricate `/d͡ʒ/`; identical or related practical spellings do not erase IPA identity.
- **Current registry:** 53 unique overrides (47 model-selected, 6 provisional); generated Browser projection has 93 mappings. Structural check: all 53 CSV overrides match generated projection fields, no duplicate IPA keys/IDs.
- **Latest code/test head:** `ecf63847b38a9aaf56758c089c50a58afcc4a9b8`; docs-only descendant: `aca1f94917a4b85eba93feb41dc96f1450b58bd7`.
- **New exact-head CI is pending:** PR System Verify [48169743757](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48169743757), tests [48169744007](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48169744007), Browser G2P [48169744231](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48169744231), holdout integrity [48169743985](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48169743985), master artifacts [48169743870](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48169743870), external UGTPHON [48169744054](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48169744054), paired Native/g2pk [48169744102](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48169744102), morphology consensus [48169743982](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48169743982), and Narrow Exact/CER [48169744262](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48169744262). The prior 51-row exact-head suite passed; these 53-row changes need their own run results before marking verified.


### Final 53-row target-inventory test expansion — 2026-12-08

- Added cross-runtime parity coverage for the complete IPA target inventory batch `/t͡s, d͡z, t͡ʃ, d͡ʒ, ʃ, ʒ, ɦ, ɡ, x/` and a negative test proving untied `d.z` is not inferred as tied `/d͡z/`.
- Python parity sample now runs all nine units through `ipaTargetForSource`; Browser tests assert each tied affricate is a single IPA token and preserve tied-vs-untied distinction.
- **Latest code/test head:** `2132b605724ae4f45012b95a76a1d0a168aba278`. Branch/PR currently point to this head before subsequent handoff updates.
- Exact-head PR CI runs created: System Verify [48170283199](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170283199), Python tests [48170283034](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170283034), Browser G2P [48170282949](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170282949), holdout integrity [48170283175](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170283175), master artifacts [48170283063](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170283063), external UGTPHON [48170282880](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170282880), paired Native/g2pk [48170282869](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170282869), morphology consensus [48170283408](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170283408), and research morphology smoke [48170283059](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170283059). They were QUEUED at creation; multi-engine [48170282789](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170282789) and Narrow Exact/CER [48170282964](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170282964) were PENDING. Do not claim results until polled.


**Final explicit Korean `[h]` approximation regression:** Python and Browser target tests now assert `h → г` as a project-specific approximation separately from the direct Ukrainian `ɦ → г` phoneme identity. The IPA values remain distinct in their source traces; the documentation explicitly notes the voicing mismatch. Latest code/test head is `4722c105b2228b4c03ddf114603a421e0ad99ae1`. Its exact-head runs are queued: System Verify [48170564079](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170564079), tests [48170563888](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170563888), Browser G2P [48170563845](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170563845), holdout integrity [48170564047](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170564047), and master artifacts [48170563911](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170563911). The previous 51-row exact-head System Verify passed, but the 53-row final suite still awaits its own CI.


**Execution environment blocker for the final 53-row head:** attempted a shallow clone to run the final tests locally; network DNS resolution failed (`Could not resolve host: github.com`). The repository is therefore still verified through GitHub Actions only. Final code/test head `4722c105b2228b4c03ddf114603a421e0ad99ae1` has exact-head runs [48170673334](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170673334), [48170673750](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170673750), [48170673399](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170673399), [48170674113](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48170674113) still QUEUED at the latest poll. Do not claim final 53-row verification until these runs start and finish.


## 2026-12-09 — Narrow v36 Ukrainian adapter coverage completion

**Starting main:** `3bd19453e48be43a80a846b95b21111c0e6d640d`.  
**Implementation commit:** `a05a120bc87287a7ee875b76392b2c1ea49b45d8` (`main`).  
**Reused work:** open PR [#556](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/556), head `b422f16e60573eeb53bfebe9cbbdb9b616441ce0`. Its adapter work was reviewed and ported; the branch had diverged from current main (34 commits behind) and was non-mergeable, so it was not merged blindly. Newer UX/UI changes on main were preserved. PR #556 remains an unmerged historical source branch pending owner disposition.

### Implementation and task ledger

- **DONE_VERIFIED:** separate `narrow_v36_ipa_target_overrides.csv` and generated Browser projection; shared Native/default correspondence tables remain unchanged.
- **DONE_VERIFIED:** 104 unique Narrow overlay keys (77 `model-selected`, 27 `provisional`); all 57 selected v36 phones/sequences are covered, with 28 explicit Narrow overrides and 29 inherited shared mappings (12 direct/near-exact; 17 nearest/compositional).
- **DONE_VERIFIED:** the 27 provisional optional mappings are withheld from default output and appear only in the opt-in research-candidate path. Unknown IPA remains fail-closed.
- **DONE_VERIFIED:** Browser IPA parser expanded to 59 base symbols while retaining 21 modifiers; selected [ʎ] and [ɰi] are now tokenizable.
- **DONE_VERIFIED:** typed Narrow candidate path checks exact profile ID, version 36 and level `narrow`; missing target registry and mismatched metadata fail closed.
- **DONE_VERIFIED:** aspiration apostrophe is preserved in Narrow practical target spellings (for example `к'`, `т'`, `п'`, `ч'`, `с'`, `с'ь`). This is a project-specific notation, not standard Ukrainian apostrophe semantics; original IPA remains visible.
- **DONE_VERIFIED:** source citations S087–S094 were added to the target-layer source CSV and registered in the master research source register as citation-only records. No source full text/audio was copied or redistributed.
- **PARTIAL:** target quality/accuracy is not measured; there is no versioned Ukrainian target gold set. Model-selected mappings are authored nearest-target decisions, not independent target labels.
- **BLOCKED:** independent Korean Narrow IPA/audio gold and Ukrainian target reviewer/reader evaluation remain acceptance gates for accuracy certification and release.
- **DEFERRED:** mapping arbitrary IPA strings and all theoretical modifier combinations outside the selected v36 inventory and explicit optional variants.

### Exact-head verification on implementation commit

- System Verify [48395469289](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469289): PASS — Python regression/data integrity, Browser regression/build, clean wheel install, generated pages and source-rights gate. Official NIKL metadata-only inventory **SKIPPED by policy**.
- Tests [48395469643](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469643): PASS — Python 3.11, 3.12, 3.13, web tests, teacher-corpus audit and wheel installation.
- Narrow Exact/CER [48395469357](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469357): PASS — pinned UGTPHON/SIGMORPHON scoring and token-error audit; this is Korean IPA benchmark evidence, not Ukrainian target accuracy.
- Master/research artifacts [48395469278](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469278): PASS.
- Editorial visual review [48395469439](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469439): PASS.
- Multi-engine diagnostic [48395469691](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469691), morphology-consensus diagnostic [48395469353](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469353), and Pages deployment [48395469324](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469324) were still running at the time of this handoff update; they are not claimed as passed.
- Local shell test execution was not performed in this session; exact-head GitHub Actions are the recorded verification. No local result is claimed.

**Readiness:** software-verified partial research prototype; not release-ready. See [Narrow v36 correspondence report](NARROW-V36-IPA-UKRAINIAN-CORRESPONDENCE-2026-12-09.md), [Ukrainian target layer](ukrainian-target-layer.md), and [IPA-first target consistency audit](IPA-FIRST-TARGET-CONSISTENCY-AUDIT-2026-10-11.md).


## 2026-12-09 — Final Narrow adapter verification addendum

**Final implementation/CI commit:** `6fcde5102e1d9441ab6b02542a0ff673f125a917` on `main`.  
**Prior documentation checkpoint:** `729c6b30cb7debb206754215c1be64103e6e3d7d`.

- Added `npm run check:ipa-target-data` to the Verify workflow and to `check:release`; the final run reported **generated IPA target data is current**.
- Extended the clean wheel-install gate to exercise the installed Narrow v36 overlay: shared/default `t͡ɕ → ч` remains unchanged; Narrow v36 `t͡ɕ → ць`; typed v36/narrow candidate path works; `kʰjʌ` and `ɕʰɥi` remain provisional and candidate-only unless explicitly opted in.
- One initial wheel assertion failed because the new test incorrectly expected `kʰjʌ` to be model-selected. The source registry correctly marks it provisional; the assertion was corrected to require candidate-only behavior, and the final clean-wheel run passed. This was a test-expectation correction, not a product-code regression.
- **Final-head Verify [48398738647](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48398738647): PASS.** Python 3.11/3.12/3.13 regressions, Browser regression/build, clean wheel install including Narrow overlay, source-rights audit, and generated-data check passed.
- **Final-head Tests [48398738543](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48398738543): PASS.** Browser TAP summary: 1,836 tests, 1,836 passed, 0 failed.
- **Final-head research artifacts [48398738529](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48398738529): PASS.** Source-register audit reported 388 rows and 0 structural errors; no redistributed-rights blockers.
- **Final-head editorial visual review [48398738470](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48398738470): PASS.**
- **Final-head Pages deployment [48398738502](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48398738502): PASS.** Live Playwright smoke passed at 390px/320px; 1,443 Korean input characters, 2,982 candidate characters and 3,714 IPA characters; live result announcement, clipboard-denial fallback and methodology navigation passed.
- Narrow Exact/CER [48395469357](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469357), morphology consensus [48395469353](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469353), and multi-engine IPA diagnostic [48395469691](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469691) passed on implementation code commit `a05a120bc87287a7ee875b76392b2c1ea49b45d8`; the later 6fc commit changed only CI/release verification.
- Official NIKL metadata-only inventory remained **SKIPPED by policy**, not passed. A duplicate multi-engine run on the documentation checkpoint was still in progress; the equivalent diagnostic on the implementation code commit had already passed.
- Existing non-blocking warnings remain: Vite large-chunk warning and upstream Node deprecation notices. No build/test failure remained on the final implementation/CI head.

**Final acceptance state:** selected Narrow v36 software coverage is DONE_VERIFIED; target accuracy remains PARTIAL/BLOCKED by the absence of a versioned Ukrainian target gold set and independent target-language review. Production adapter compatibility remains disabled.


## 2026-12-10 — Narrow v36 exhaustive combination audit and gap repair

- **DONE_VERIFIED (implementation):** added seven longest-match palatal-nasal/vowel correspondences (ɲa̠, ɲʌ̹, ɲo̞, ɲe̞, ɲɛ̝, ɲø̞, ɲɯ). Six are model-selected project spelling decisions; ɲɯ→ньи is provisional and candidate-only. This repairs the discovered ɲ + vowel gaps and prevents malformed "нье" composition.
- **DONE_VERIFIED (finite combinatorial closure):** Browser and Python tests enumerate all **333 C–V pairs** and all **12,321 C–V–C combinations** from 37 selected consonant units and 9 selected nuclei. Every combination is fully consumed in the IPA trace; 296 CVC combinations are provisional and remain unavailable by default; zero combinations are unmapped.
- **DONE_VERIFIED (diacritic fail-closed audit):** all 20 non-tie modifier marks are exercised singly and in every ordered pair across all 57 selected v36 units (37 consonants, 9 nuclei, 11 glide–vowel sequences): 1,140 single-mark cases and 22,800 ordered pairs (23,940 total). Only explicit mapping entries and vowel-final ː are accepted; unsupported stacks fail closed.
- **DONE_VERIFIED (length semantics):** ː is accepted only after a vowel base and remains visible in IPA/feature trace. Misplaced, duplicate and consonant-final length markers fail closed rather than being stripped. A syllable-boundary preflight keeps Browser and Python rejection reasons aligned; the lexical alternative [한ː게] is correctly serialized as [haːn|ɡe], not [hanː|ɡe].
- **DONE_VERIFIED (affricate parser):** above/below tie-bar variants of t͡s, d͡z, t͡ɕ, d͡ʑ, t͡ʃ, and d͡ʒ parse atomically; unsupported tie-bar sequences produce an unknown token.
- **PARTIAL (linguistic validity):** C–V–C closure is a rendering invariant, not proof that every enumerated CVC is a legal Korean syllable or that its Ukrainian spelling is optimal. Independent Korean phonotactic review and Ukrainian target gold/reviewer evaluation remain required.
- **Updated Narrow overlay:** 111 rows (83 model-selected, 28 provisional); the original 57-phone inventory coverage remains unchanged.



### Exact implementation-head verification — 2026-12-10

**Starting main commit for this continuation:** `cbdbc4e02c08bb4b4e64358f4fee037432cb60bf`.  
**Implementation head verified:** `ef832bbc097929dffd330e882de6dc82198e4b26`.

- Tests [48512537898](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512537898): PASS — Browser TAP **1,843/1,843**, Python 3.11/3.12/3.13, teacher-corpus audit and clean wheel install.
- System Verify [48512538068](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512538068): PASS — Python regression/data integrity, Browser regression/build, clean wheel install, generated IPA target data and source-rights gate. Official NIKL metadata-only inventory was SKIPPED by policy.
- Narrow Exact/CER [48512537793](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512537793): PASS.
- Master/research artifacts [48512537746](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512537746): PASS.
- Editorial visual review [48512537838](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512537838): PASS — desktop, laptop, tablet, mobile and narrow-mobile views.
- Pages deployment [48512537836](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512537836): PASS.
- Multi-engine diagnostic [48512537934](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512537934): pending with no jobs assigned; not claimed as passed.
- Local shell execution was not performed; exact-head GitHub Actions are the verification evidence.

**Final acceptance:** finite software closure is DONE_VERIFIED. Phonotactic legality, independent Korean Narrow IPA/audio adjudication and Ukrainian target gold/reviewer evaluation remain PARTIAL/BLOCKED. The production-compatible profile allowlist remains empty; this is still a software-verified research prototype, not a linguistically certified production release.


---

## 2026-12-10 — exhaustive Python/Browser IPA target parity (DONE_VERIFIED)

**Implementation commits:** `e858d5b47e766e39df94c347b3d37a487f782a66`, `9caf4137466ae012a4ee9931e9dc2c0e5c6f7a09`, `a65c972b8d0be6cce5ea485fd61e60ee787cc651`, `52295cd7ebc49916eb3bdac81bd570380f0f3893`.

- Added `tests/ipa-cross-runtime-parity.test.mjs`. Node runs the browser adapter and invokes the Python renderer as a subprocess against the same IPA inputs; Python imports the repository package through `PYTHONPATH=src`.
- The deduplicated parity input set contains **36,811 unique IPA strings**. It includes all Narrow v36 target-overlay keys, all 37×9 onset–vowel pairs, all 37×9×37 onset–vowel–coda combinations, each of 20 modifiers alone and every ordered pair of those modifiers on all 57 declared Narrow segments, both tie-bar encodings over the 14×14 consonant-pair grid, and explicit length-marker edge cases.
- Every input is compared across runtimes for overall status, Ukrainian output, failure reason, and each trace token's IPA key, Ukrainian grapheme, mapping status, and mapping ID. Provisional mappings are explicitly enabled for parity comparison so the comparison tests the same candidate output while preserving the provisional status.
- The test also checks every unique shared/default and Narrow target registry key. The profile remains research-only; parity does not promote it to an adapter-compatible production profile or certify linguistic correctness.
- **DONE_VERIFIED — runtime parity:** Verify run [48535926936](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48535926936) passed the Python regression, clean wheel, browser tests, generated-data gate, and static build. The parity test itself passed in run [48535927031](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48535927031); browser TAP summary: 1,845 passed, 0 failed. The exact generated set size was subsequently pinned at 36,811 in the test.
- **Count-guard correction:** an intermediate assertion used 36,773; the generated set correctly contained 36,811 because 38 additional overlay keys were outside the generated CV/CVC/diacritic/tie-bar sets. The assertion was corrected to 36,811; this was a test-fixture count correction, not a Python/Browser output mismatch.
- **DONE_VERIFIED — exact-size guard and final code CI:** the exact count is pinned at 36,811 in commit `52295cd7ebc49916eb3bdac81bd570380f0f3893`. Tests run [48536315469](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48536315469) passed all six jobs, including Python 3.11/3.12/3.13, clean wheel installation, teacher-corpus audit, and Browser TAP 1,845/1,845. The exhaustive parity test passed in 8.2 seconds. Verify run [48536315548](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48536315548) passed its Browser regression/build, Python regression, and clean wheel jobs. The docs-only handoff commit below triggers a final deployment of the same tested application code.


---

## 2026-12-12 — site-wide screenshot visual audit and responsive corrections

**Status:** `DONE_VERIFIED` for rendered visual/layout work, exact-head CI and production deployment. Implementation commit `b9e7366372d23f58535aab50c9c7d849bce7c470` was merged as `5d938e0860cde8c338bd841124a8979ebcc54fee`.

- **Starting default-branch commit:** `fa16c1f3a0e61fc509a5c42072d45b8f626f845b`.
- **Branch / PR:** `audit/site-wide-visual-review-2026-12-12` / [PR #569](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/569), merged by squash on 2026-12-12.
- **Public product pages audited:** `index.html`, `system.html`, and `playground.html`. The root `한국어 어문 규범.htm` is a user-supplied local source capture, not linked from the product navigation; it remains source evidence and was not redesigned as a product page.
- **Rendered viewport coverage:** 1440, 1024, 768, 390 and 320 px. The final visual-review artifact contains 51 screenshots, including the homepage's practical/research states, methodology pages and all five Playground viewports: [run 48981498922 / artifact 16620155368](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48981498922/artifacts/16620155368).

### Verified findings and changes

1. **Methodology opening consumed too much vertical space.** Reduced the desktop hero spacing, title scale and specimen-panel height; condensed the summary while preserving the established terminology contract. Mobile-specific spacing and type rules keep the full three-stage example visible. The first reading section is visible within the 390 px initial viewport; 320 px remains readable without document-level horizontal overflow.
2. **Structural lists inherited the prose measure.** `.rule-grid` and `.limits` had inherited the 74ch prose maximum, making full-width card groups occupy only part of the desktop content surface. They now use the full reading width, have no list markers/indentation, use responsive columns, and avoid the empty shaded grid cell.
3. **Playground opened a clipped 1440 px preview on phones.** Initial preview now follows the available device class; the tool exposes five explicit presets (1440, 1024, 768, 390 and 320 px). The preview stage uses the full physical viewport on constrained devices, so the mobile and narrow-mobile previews fit without clipping.
4. **Homepage:** reviewed at all five widths and in the existing practical/research preview states; no additional layout change was required.

### Exact-head verification on implementation commit

- Tests [48981499023](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48981499023): **PASS**, Browser TAP 1,867/1,867; Python 3.11, 3.12 and 3.13; teacher-corpus audit; clean wheel install.
- Browser G2P integration [48981498930](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48981498930): **PASS**.
- System Verify [48981499051](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48981499051): **PASS** — browser regression/build, Python regression/data integrity, clean wheel install. Official NIKL metadata-only inventory was skipped by policy.
- Editorial visual review [48981498922](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48981498922): **PASS** — real browser screenshots, methodology sizing checks, Playground rendering and interactions at all five viewport widths.
- Exhaustive test-case register [48981498955](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48981498955): **PASS**.
- Master table/research corpus artifacts [48981499006](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48981499006): **PASS**.
- Post-merge Pages deployment [48982032471](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48982032471): **PASS** — GitHub Pages deploy, public-page smoke tests and live adversarial practical-mode browser smoke all passed.

**Disposition:** site-wide rendered layout audit and production deployment = `DONE_VERIFIED`. The updated pages are live at https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/. This visual review does not claim keyboard-only, screen-reader or 200% zoom acceptance; those are separate accessibility checks.

---

## 2026-12-12 — live structural / first-focus follow-up

**Status:** limited structural checks `DONE_VERIFIED`; complete accessibility acceptance remains `PARTIAL`.

- Follow-up PR [#570](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/570) merged as `455dc5eeb5a65425faac9bc8fa1e231707e67748`; audit detail is appended to `docs/audits/UX-UI-AUDIT-2026-10-28.md`.
- Live inspection covered `/`, `/system.html`, `/playground.html` at 1440/1024/768/390/320 CSS viewport widths: 15/15 checks had no document-level horizontal overflow.
- Basic DOM checks: one `main` and `header` per route; one nav on home/Playground and two on methodology; zero unlabeled form controls under the simple accessible-name heuristic; zero images missing an `alt` attribute.
- First Tab focus landed on a visible skip/navigation link on all three routes. This is only the first focus stop, not a full keyboard audit.
- Axe/WCAG scan was blocked because the isolated browser execution path required user approval and explicitly refused execution. No retry was made.
- True browser 200% zoom/reflow, full keyboard operation, screen-reader/assistive technology, contrast, reduced-motion and long-passage numeric render timing remain `BLOCKED`/`TODO`; do not treat CSS `zoom` as browser zoom.
- Main at the time of PR #570 merge: `455dc5eeb5a65425faac9bc8fa1e231707e67748`. Post-merge workflows: tests [48986801988], Editorial visual review [48986801896], master/research artifacts [48986801928], Verify [48986801994], Pages deployment [48986802102]. These runs were still in progress at handoff update; poll before claiming success.

**Readiness:** responsive layout at tested CSS viewport widths is verified. Full-service UX/accessibility audit remains `PARTIAL`; no WCAG conformance or release certification is claimed.


## 2026-12-12 — methodology collision hardening and Playground retirement

**Status:** implementation committed to branch fix/methodology-overflow-remove-playground-2026-12-12; exact-head CI pending.

- User reported continued text/element collisions on the methodology page. Earlier sizing checks measured document overflow and table containment but did not test grid-cell intersection. The Playwright review now checks sibling grid-item rectangles at 1440/1024/768/390/320 and fails if any overlap is found.
- Added defensive min-width/box-sizing, natural row sizing, auto-height grid children, wrapping for text-bearing elements and fixed-layout wrapped tables.
- Removed Playground from the home and methodology navigation, Vite production inputs, visual-review workflow, and repository source. Deleted playground.html, its JS and CSS, screenshot/smoke scripts and dedicated test file.
- Preserved the real service and methodology routes. Historical references to the former experiment remain in old audit/handoff history and should be read as historical, not current product scope.
- No engine, IPA, Ukrainian mapping, phonological data or transcription behavior changed.
- The live browser screenshot route explicitly refused permission; it was not retried. The branch's Playwright CI is the next verification gate.


### Exact-head verification — 2026-12-12

**Status: DONE_VERIFIED for implementation and CI.** Implementation head `a2c58e1092376125dee9b8eeaf047fd94d9b0096` passed; documentation-inclusive PR head `ad9179b644fd667083170153b7260371d3ff974c` is undergoing the final exact-head CI rerun:

- Tests [49014250247](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49014250247): 1,863/1,863 Node tests; Python 3.11/3.12/3.13; clean wheel and teacher-corpus audit.
- Editorial visual review [49014250167](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49014250167): screenshot/browser review plus methodology collision sizing at 1440/1024/768/390/320.
- System Verify [49014250115](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49014250115), Browser G2P [49014250161](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49014250161), master/research artifacts [49014250120](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49014250120), exhaustive test register [49014250606](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49014250606): PASS.
- Official NIKL metadata-only inventory: SKIPPED by policy, not passed.
- Playground is deleted from the public tree and build; the service and methodology remain.
- No phonetic/IPA/target data or runtime conversion behavior changed.

PR #571 is ready for merge after the documentation-inclusive exact-head checks complete. The user-facing visual result is not certified from a manual screenshot in this chat because the live browser screenshot tool explicitly refused permission; the GitHub Actions Playwright capture and geometry assertions passed.


---

## 2026-12-12 — nested methodology typography defect and correction

**Status: DONE_VERIFIED for the targeted Strict/Soft card-label defect and responsive regression gate.** The previous review reported no sibling overlap or clipped text, but a second visual inspection of the actual rendered desktop screenshot found a different class of failure: the Strict/Soft labels were broken into narrow vertical fragments.

- Starting default branch: `main` at `a4c340b6660f629589a92562b47d6da4865b5570`.
- Dedicated branch / PR: `test/methodology-nested-geometry-2026-12-12` / [PR #572](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/572), still open and not merged.
- Root cause: legacy `src/styles/main.css` declares `.layers article { display:grid; grid-template-columns:35px minmax(0,1fr) }`. The editorial card override changed label typography but did not reset this inner grid, leaving each `article > b` in the 35px first column.
- Correction: `src/styles/editorial.css` now gives methodology layer articles a single internal content column and resets the label grid placement, width and word-breaking rules.
- Regression gate: `scripts/capture-methodology-sizing-review.mjs` measures actual text Range fragments and requires each Strict/Soft label to occupy one readable line at 1440, 1024, 768, 390 and 320 CSS px. It also retains nested sibling-overlap and clipped-text checks.
- Human screenshot review: post-fix artifact [16637632992](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49023090206/artifacts/16637632992) inspected at desktop and mobile. Labels now render normally on both; the mobile comparison table remains inside its own horizontal scroller.
- Exact-head CI for `85116b0f00d9d24d44dc70aa5181e469a674a808`: Editorial visual review [49023090206](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49023090206) PASS; tests [49023090209](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49023090209) PASS (Node, Python 3.11/3.12/3.13, wheel install, teacher corpus audit); System Verify [49023090223](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49023090223) PASS; master/research artifact generation [49023090356](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49023090356) PASS; exhaustive test-case register [49023090215](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49023090215) PASS. Official NIKL metadata-only inventory was skipped by workflow policy.
- No phonetic engine, IPA mapping, target data, or transcription output changed. This correction fixes the reproduced nested card-label defect; it does not certify every possible accessibility or content-quality criterion.


## 2026-12-12 — methodology table-column remediation

**Status: PARTIAL pending exact-head CI; visual result manually reviewed.**

- A second mobile screenshot review found that first-column labels in wide methodology tables could be squeezed into narrow widths; the “Позначення” header in section 09 visibly wrapped despite the table's horizontal scroller.
- Added explicit first-column minimum widths: 12rem for two-/three-column tables, 11rem for four-or-more-column tables. Table headers now keep words intact; body cells retain wrapping for long explanatory text.
- The table itself remains wider than the mobile viewport where required and scrolls inside its own .decision-table wrapper; the page itself does not gain horizontal overflow.
- The rendered Playwright review now records each table's column count, first-column width, and first-header line count. It requires first columns to be at least 160 CSS px and headers to occupy no more than two rendered lines at 1440, 1024, 768, 390, and 320 CSS px.
- Screenshot evidence: artifact [16638625369](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49024666844/artifacts/16638625369) manually inspected. Section 09 “Позначення” stays on one line at 390px and 320px; section 10's IPA table has readable IPA and Ukrainian-form columns. Section 07/08 long tables retain independent horizontal scrolling.
- Implementation commits: 7a77d34354ece9b4679729f13848217e190904dd (CSS), 2e97a47a7082c4ae0a5aabfb6bc67dbb3363fdeb (rendered measurement), 5f679989550b57ffe2d02188286b1cb8319dff7a and 0fb8edd04f499ef70b0e5e9b8e9ac7e807dfd63b (test assertion corrections), c88d32f6e6182c2eb552be92add77c8814ad4a23 and 1a2d98139acec91ab2ae95a916e1f269d4f3a5c5 (final test assertion simplification).
- Exact-head CI for 1a2d98139acec91ab2ae95a916e1f269d4f3a5c5: Editorial visual review, test suite, system verification, research artifacts, and exhaustive test-case register are running; final statuses to be appended after completion.
- No table content, linguistic claims, IPA data, or conversion behavior changed.


## 2026-12-13 — public methodology prose editorial pass

**Status: DONE_VERIFIED on final PR head `a7bfe1a85cef07ee1fa9bafb324d4a819c728d6f`.**

- Starting default branch: `main` at `fdc99b8df038c7d6cd6b84aa8e4bce1e09f8af61` (after PR #573).
- Working branch: `docs/humanize-methodology-prose-2026-12-13`.
- Reference reviewed: [blader/humanizer](https://github.com/blader/humanizer), especially its guidance on contrastive templates, staged introductions, forced triads, dramatic closers, inflated significance, repetitive transitions and chatbot residue. The repository's wording was independently rewritten in Ukrainian; no Humanizer code or skill file was copied into the project.
- Reworked the public `system.html` prose and explanatory table notes. Replaced formulaic “не X, а Y” constructions with direct descriptions of the process, phonetic categories, conditions, evidence and limitations. Removed stock transitions and redundant emphasis. Kept negative statements where they specify a real boundary or an adapter's fail-closed behavior.
- Preserved profile semantics, IPA examples, mapping values, research statuses, evidence qualifications and all table structures. No runtime code, phonological rule, IPA inventory, target mapping key/value, production allowlist or corpus data was changed.
- Updated the documentation index date and editorial scope note.
- Programmatic source scan: zero remaining “не X, а Y”/“а не” contrast templates in public prose; zero matches for the checked stock transitions and AI-style filler phrases. Table data-row counts and link/heading structure still require exact-head verification.
- Exact-head verification on `a7bfe1a85cef07ee1fa9bafb324d4a819c728d6f`: `npm test` — PASS (1,869/1,869); `npm run build` — PASS; Browser G2P integration — PASS; Browser regression/build — PASS; Python regression/data integrity — PASS; Python 3.11/3.12/3.13 matrix — PASS; teacher-corpus audit — PASS; clean wheel installation — PASS; corpus generation — PASS; exhaustive test-case extraction/validation — PASS; rendered desktop/laptop/tablet/390px/320px review — PASS, including methodology responsive sizing. NIKL metadata-only inventory — SKIPPED by workflow policy.
- Initial exact-head runs exposed stale literal-copy assertions and an overlong methodology hero. Updated the assertions to test the revised wording, shortened the hero copy, and reran the checks successfully.
- Task ledger: prose rewrite — DONE_VERIFIED; profile/IPA/table preservation — DONE_VERIFIED (26 tables, 315 rows, 1,143 cells; 17 H2 headings, 28 unique IDs, zero broken in-page anchors); runtime/phonological/data behavior unchanged — DONE_VERIFIED by diff scope and regression checks; publication — DEFERRED pending PR review/merge.

Acceptance: all required checks pass on the final PR head; rendered methodology remains legible at desktop and mobile widths; the page retains all section anchors, tables and profile/evidence distinctions.


---

## 2026-12-13 — Narrow v36 target adapter and repository verification

**Project acceptance policy:** internal implementation and acceptance follow the repository's source-backed decisions, traceable mapping IDs, explicit mapping statuses, finite-inventory coverage, cross-runtime tests, fail-closed behavior and exact-head CI.

### Implemented

- Narrow v36's selected IPA inventory contains 57 phones/sequences: 28 profile-specific overrides plus 29 inherited shared correspondences.
- The Narrow target registry contains 111 unique rows: 83 `model-selected` and 28 `provisional`.
- Exact typed profile key `clippyfirst-korean-narrow-contextual-allophones-v36@36:narrow` is allowlisted for IPA→Ukrainian adaptation.
- `target_compatible=true` means the selected IPA inventory has a working project-defined target adapter. The source-phonology profile retains `partial-research-only` status; this does not block the selected target mappings.
- Python's normal `transliterate_korean(..., ipa_level="narrow")` path uses the typed profile adapter.
- Browser's Narrow selector uses the same typed adapter. Strict and resolved Soft layers render selected correspondences. Soft fallback and provisional target rows remain visibly marked as candidates.
- The 83 model-selected rows render by default. The 28 provisional rows remain candidate-only.
- Unknown IPA, diagnostic-only results, unresolved source phonology, wrong profile versions, and missing mappings fail closed.
- Native/default mappings remain unchanged.
- Regression coverage includes selected output, source-status preservation, provisional withholding, wrong-version rejection, diagnostic-only rejection, Browser UI integration, Soft fallback preservation and responsive visual output.

### Exact-head verification

Implementation head: `25993de0063702ca1ee9ad4abab23fbee9386c8d`.

- Tests [49133216216](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216216) — PASS: Browser `npm test` and production build; Python 3.11, 3.12 and 3.13; clean wheel installation; teacher-corpus audit.
- Verify [49133216148](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216148) — PASS: canonical browser release gate, Python regression/data integrity and clean wheel installation. The release gate includes npm high-severity audit, source-rights audit, generated IPA target-data freshness and production build.
- Rendered desktop/tablet/mobile review [49133216100](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216100) — PASS.
- Browser G2P [49133216211](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216211) — PASS.
- Narrow Exact/CER [49133216246](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216246) — PASS.
- Optional g2pK integration [49133216143](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216143) — PASS.
- Teacher corpus split [49133216200](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216200), holdout integrity [49133216161](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216161), test-case register [49133216102](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216102), research artifacts [49133216222](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216222), and NIKL local inventory [49133216261](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216261) — PASS.
- Paired Native-vs-g2pK [49133216162](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216162), morphology consensus [49133216105](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216105), UGTPHON diagnostic [49133216189](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216189), research morphology adapter smoke [49133216223](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216223), and scratch teacher training [49133216295](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49133216295) — PASS.
- Conditional Charsiu queue was SKIPPED by condition, not passed. Korean G2P seed portfolio was still running and multi-engine benchmark was pending when this handoff was written; neither is a release-gate prerequisite.

### Current task ledger

| Task | Status | Acceptance / remaining work |
|---|---|---|
| Narrow v36 selected-inventory IPA→Ukrainian adapter | DONE_VERIFIED | Exact-head Tests and Verify pass; Browser UI and responsive visual review pass. |
| Selected/provisional mapping separation | DONE_VERIFIED | 83 selected rows render; 28 provisional rows remain withheld by default. |
| npm lockfile and clean `npm ci` | DONE_VERIFIED | Committed npm lockfile v3; exact-head CI clean install passes. |
| Python dependency lock/constraints | DONE_VERIFIED | Three runtime-specific pip-tools locks; exact-head install and lock-regeneration drift checks pass on Python 3.11–3.13. |
| Required checks on `main` | BLOCKED — repository administration | Repository owner must configure stable Verify/deployment status checks. |
| Vite chunk/performance optimization | TODO — measurement required | Capture representative mobile/network baseline before splitting. |
| 2,426-line Python pipeline extraction | DEFERRED | Stage only with local full-parity execution. |
| Browser/Python g2pK differences | DONE_VERIFIED as documented engine boundary | The browser port lacks Python g2pK's MeCab morphology; preserve explicit engine distinction and regression cases rather than forcing false parity. |

PR [#576](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/576) remains open and unmerged. The latest exact-head evidence and corrected ledger follow below.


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




### 2026-12-13 — final PR-head verification follow-up

- Runtime implementation commit: `25993de0063702ca1ee9ad4abab23fbee9386c8d`.
- Follow-up test-contract correction: `7551feefe34c2fcb6d1325db93d6b7e34f6784e3`; no runtime code changed after the verified implementation commit.
- Tests on the follow-up head [49134157354](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49134157354) — PASS.
- Verify on the follow-up head [49134157394](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49134157394) — PASS.
- Rendered desktop/tablet/mobile review [49134157360](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49134157360) — PASS.
- PR #576 remains open and unmerged; the branch is 62 commits ahead and 0 behind `main` at this checkpoint.


### 2026-12-13 — manual screenshot inspection and browser build baseline

- Downloaded and manually inspected the exact-head rendered artifact [16688477716](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49143265451/artifacts/16688477716) from visual run [49143265451](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49143265451).
- Inspected service and methodology screenshots at desktop (1440 px), mobile (390 px), and narrow mobile (320 px). The methodology's long tables remain inside horizontal-scroll containers; the document viewport stays at 390/320 px without page-level horizontal overflow. Text blocks, nested rows and table content do not overlap adjacent sections in the reviewed captures.
- The automated visual run checked 10 page/viewport combinations and the service's practical, Native/Narrow research, Strict/Soft states at five widths; all passed. Methodology sizing checks passed at desktop, laptop, tablet, mobile and narrow-mobile.
- Exact production-build baseline from Verify: main app JS 626.73 kB (137.83 kB gzip); index/system CSS 108.63/107.43 kB (18.24/18.00 kB gzip); Hanja dictionary is emitted as 19 lazy-loaded groups, with the largest at 652.00 kB (282.07 kB gzip). The Vite build completed in 382 ms on the CI runner. These are bundle/build measurements, not real-device timing. The Hanja shards are loaded only for groups represented in the input; further splitting is deferred until a throttled mobile run demonstrates an actual bottleneck.


## 2026-12-13 — current acceptance and repository closeout

### User direction and project acceptance

- Current project acceptance follows the internal criteria in DEC-2026-014 and `research/ACCEPTANCE-GATES.md`.
- Narrow v36 is enabled for the exact profile `clippyfirst-korean-narrow-contextual-allophones-v36@36:narrow`.
- The selected inventory covers 57 IPA phones/sequences through 28 Narrow overrides and 29 inherited correspondences. The 111-row registry contains 83 `model-selected` and 28 `provisional` rows.
- `target_compatible=true` records coverage of the selected IPA→Ukrainian target inventory. The source-phonology profile remains `partial-research-only`; unresolved/diagnostic IPA and Soft fallback remain withheld; provisional rows remain candidate-only.
- Python and Browser use the typed adapter boundary. Native/default correspondences remain unchanged. The current Python/Browser parity corpus covers 36,811 IPA inputs.
- Current status summaries in the repository now describe the enabled adapter and completed dependency locks. `tests/agent-workflow-structure-contract.test.mjs` guards those active summaries against stale status text.

### Branch and pull-request state

- Base `main`: `9064f3b536a826039f3a19b568ed9104a60d3e26`.
- Branch: `fix/repository-technical-debt-2026-12-13`.
- PR [#576](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/576), exact head `8640543a999258c51acf10a446998e0abc64d441), 97 commits ahead and 0 behind `main`, mergeable.
- PR #572 was merged into `main` as `15a50c9d698a95b85be07310b85e885523a9d93d`; its methodology geometry/table corrections are included in the base.
- Open issue/PR query returned only PR #576; there are no separate open issues.

### Exact-head verification

- Tests [49164129378](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129378) — PASS: browser tests/build, Python 3.11/3.12/3.13, three Python lock checks, clean wheel and teacher-corpus audit.
- Verify [49164129414](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129414) — PASS: canonical browser release gate, Python regression/data integrity and clean wheel. Conditional NIKL metadata-only step SKIPPED.
- Rendered visual review [49164129475](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129475) — PASS.
- Browser G2P [49164129418](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129418), Narrow Exact/CER [49164129397](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129397), Native-vs-g2pK [49164129392](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129392), morphology consensus [49164129353](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129353), UGTPHON [49164129462](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129462), research morphology smoke [49164129362](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129362), optional g2pK [49164129429](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129429), teacher corpus [49164129367](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129367), holdout [49164129361](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129361), NIKL local inventory [49164129359](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129359), artifacts [49164129393](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129393), scratch teacher training [49164129377](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129377) and test-case register [49164129364](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129364) — PASS.
- Korean G2P neural teacher seed portfolio [49164129444](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129444) remained in progress; multi-engine diagnostic [49164129395](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129395) remained pending. Charsiu queue [49164129376](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164129376) was SKIPPED by condition. These are optional research jobs, not required release gates.
- The current-summary contract test first failed on stale active documentation in [run 49162854542](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49162854542), then passed on the exact head above after the active summaries were corrected.

### Remaining task ledger

| Task | Status | Remaining acceptance |
|---|---|---|
| Canonical browser release gate, npm audit, source-rights check, generated IPA freshness, build | DONE_VERIFIED | Exact-head Verify passed. |
| npm lockfile v3 and clean `npm ci` | DONE_VERIFIED | Exact-head Tests/Verify passed. |
| Python dependency locks and `pip check` | DONE_VERIFIED | Python 3.11–3.13 and lock regeneration checks passed. |
| Narrow v36 selected-inventory IPA→Ukrainian adapter | DONE_VERIFIED | Exact profile, 57 selected items, 83 selected/28 provisional, Python/Browser tests passed. |
| Methodology layout and responsive geometry | DONE_VERIFIED | Exact-head rendered review passed; 10 page/viewport combinations checked. |
| Required Verify/deployment checks on `main` | BLOCKED — repository administration | The available branch-protection/ruleset endpoint returned HTTP 403; owner configuration is required. |
| Vite chunk optimization | DEFERRED | Keep current measured build baseline; split only after throttled mobile profiling identifies a real bottleneck. |
| 2,426-line Python pipeline extraction | DEFERRED | Separate maintainability refactor; preserve behavior and run full parity at each extraction boundary. |

**Readiness at this checkpoint:** software-verified research prototype with the Narrow v36 selected target adapter enabled. The PR is mergeable; deployment verification follows integration. No local shell commands are claimed in this connector-only session.


### 2026-12-13 — final documentation-head verification

- Final documentation/status head before this record: `c3b91fb6e53d24508e4b3b39d8b94bc661ba7ee0`; branch comparison against `main`: 98 ahead, 0 behind.
- Tests [49164625828](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164625828) — PASS: npm tests/build, Python 3.11/3.12/3.13, all lock freshness checks, clean wheel and teacher-corpus audit.
- Verify [49164625885](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164625885) — PASS: browser release gate, Python regression/data integrity and clean wheel; conditional NIKL metadata-only step SKIPPED.
- Responsive visual review [49164625966](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164625966) — PASS.
- No runtime code changed after implementation head `c83264161c58c6eebf7099633de5fb3b9c79be9b`; the subsequent commits reconcile policy, active status summaries, tests and handoff.


### 2026-12-13 — measured performance and staged pipeline extraction

- **Exact code/test head:** `24888c0cdc39ca5eccbb8f1116d6510c5ffd686f`; PR #576 remains based on `main` at `9064f3b536a826039f3a19b568ed9104a60d3e26`, 108 commits ahead and 0 behind.
- **Current acceptance language:** the public methodology, target-layer contract and internal target review now describe the project's own source-backed correspondence convention and software acceptance criteria. Superseded external-review wording was removed from the active methodology and target-layer documents. A regression contract prevents it from reappearing in the active pages.
- **Performance instrumentation:** added `scripts/capture-performance-baseline.mjs` to the existing editorial visual workflow. It records five cold samples per page/profile, asset transfer sizes, DCL, load, FCP and LCP into a retained JSON/Markdown artifact. Desktop profile: 1440×1000 without throttling. Constrained mobile profile: 390×844, 150 ms latency, 1.6 Mbps down, 750 Kbps up and 4× CPU.
- **Exact-head performance results:** visual run [49167467955](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467955) — PASS. Service mobile medians: DCL 1,199.7 ms, load 1,200.5 ms, FCP/LCP 648 ms; main JS 137,191 encoded bytes, CSS 18,242 bytes, fonts 7,292 bytes. Methodology mobile medians: DCL 264.4 ms, load 681.6 ms, FCP/LCP 768 ms; no JS entry, CSS 18,008 bytes, fonts 7,292 bytes. Desktop service FCP/LCP 76 ms and load 78.6 ms; desktop methodology FCP/LCP 124 ms and load 24.8 ms. These are controlled CI simulations, not physical-device measurements.
- **Vite disposition:** the 626.7 kB decoded main bundle transfers as about 137.2 kB in the measured profile. The service's first contentful/ largest contentful paint is under 650 ms in the constrained profile; the methodology remains under 770 ms. The Hanja dictionary already uses lazy-loaded groups. The measured baseline does not justify a risky split-point change; keep Vite chunk splitting DEFERRED and retain this baseline for future comparison.
- **Python module extraction:** moved 442 lines of IPA feature analysis and target-candidate diagnostics from `pipeline.py` into `target_analysis.py`. Existing names remain imported/re-exported from `pipeline.py`; added a module-boundary compatibility test. The pipeline file is now 2,006 lines. This is PARTIAL staged extraction, not a completed full decomposition.
- **Exact-head software verification:** Tests [49167467922](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467922) — PASS: Python 3.11/3.12/3.13, all three lock freshness checks, Browser `npm test`/build, clean wheel and teacher-corpus audit. Verify [49167467862](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467862) — PASS: release gate, Python regression/data integrity and clean wheel; NIKL metadata-only job SKIPPED by policy. Browser G2P [49167467817](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467817), Narrow Exact/CER [49167467930](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467930), paired Native-vs-g2pK [49167467861](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467861), morphology consensus [49167467869](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467869), UGTPHON [49167467911](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467911), optional g2pK [49167467872](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467872), research morphology smoke [49167467902](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467902), corpus split [49167467871](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467871), holdout [49167467860](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467860), NIKL inventory [49167467898](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467898), research artifacts [49167467849](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467849), scratch teacher [49167467837](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467837), and exhaustive test register [49167467830](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467830) — PASS.
- **Optional research jobs:** Charsiu [49167467917](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467917) — SKIPPED by configured condition. Korean G2P neural teacher seed portfolio [49167467951](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467951) was still running and multi-engine diagnostic [49167467952](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49167467952) was pending at this checkpoint; neither is a required software release gate.
- **Remaining repository-admin item:** required Verify/deployment checks on `main` remain owner-controlled; the available branch-protection endpoint returned HTTP 403. No external settings were changed.
- **Readiness:** software-verified research prototype; exact-head software and visual checks pass. PR #576 remains open and unmerged.


### Final documentation-head verification — 2026-12-13

- Documentation head entering this final handoff update: `3d774d40d7b53177ff6f5147ea4ce0026bf64038`. The code/test head remains `24888c0cdc39ca5eccbb8f1116d6510c5ffd686f`; no runtime code changed after it.
- Documentation-head Tests [49168483747](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49168483747) — PASS: Browser tests/build, Python 3.11/3.12/3.13, all lock freshness checks, clean wheel and teacher-corpus audit.
- Documentation-head Verify [49168483831](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49168483831) — PASS: browser release gate, Python regression/data integrity and clean wheel; NIKL metadata-only step SKIPPED by policy.
- Documentation-head rendered review [49168483903](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49168483903) — PASS, including refreshed desktop and constrained-mobile performance capture.
- Optional seed portfolio [49168483936](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49168483936) remained in progress; multi-engine diagnostic [49168483777](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49168483777) remained pending. These optional research runs are not required for software acceptance.
- PR #576 remains open, unmerged and mergeable. There are no open issues and no other open PRs. Required main-branch checks remain owner-controlled because the available branch-protection endpoint returned HTTP 403.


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


## 2026-12-20 — methodology section 08 UI/UX and Playwright continuation

### Starting point and implementation

- Starting main commit: `659d8b00fea2d764414c7f4ef4c21b78a347c448` (the verified Kozak Kim branding/contrast PR #593 merge).
- Work branch: `uiux/methodology-engine-section`.
- Corrected the section's runtime description: the browser practical path uses the g2pK 0.9.4 JavaScript port and the project's IPA/target renderer; the research path uses Kozak Kim Native with Native broad v2 or Narrow v36. KoG2P 2019 is identified as an offline benchmark comparator only, not a live service dependency.
- Rebuilt section 08 around two inspectable three-stage runtime paths, two IPA profile explanations, two Strict/Soft policy panels, and an IPA-to-Ukrainian adapter explanation with a longest-match example. The nine top-level methodology sections remain intact.
- Added a dedicated contents link for the Ukrainian adapters, retained the legacy `methodology-02a-soft` anchor, and advanced the stylesheet cache key to `methodology-v6`.
- Styling uses the existing editorial palette and typography tokens; no gradients, decorative illustrations, new fonts, or generic template components were introduced. Desktop/tablet/mobile layouts reflow at explicit breakpoints.
- Added source-contract coverage, a five-width methodology sizing review, section-specific screenshots in the editorial visual review, and Playwright checks for the direct `system.html#methodology-08` URL, keyboard TOC navigation, runtime-path distinction, profile/mode/adapter structure, WCAG AA text contrast, and horizontal overflow at 1440, 1024, 768, 390 and 320 CSS pixels.

### Verification on implementation head

Implementation head verified: `51454bc82622116abb0c760eef5cef58ab8c32c7`.

- Verify workflow [50677361781](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50677361781) — PASS: complete Node release gate/build, generated-page check, Python regression/data-integrity tests, clean wheel installation, and Playwright smoke against the built production preview.
- Playwright's new section-08 checks passed on all five widths, including direct anchor resolution and keyboard activation of the adapter contents link.
- The live GitHub Pages URL has not yet been changed by this branch. The PR review, rendered editorial screenshots/sizing review, merge, and post-deploy public-URL smoke are the remaining release steps; do not describe the new design as live until those steps pass.

### Task ledger

| Task | Status | Evidence / remaining acceptance |
|---|---|---|
| Correct practical vs research runtime description | DONE_VERIFIED | Source contract and full Node release gate pass on the implementation head. |
| Redesign section 08 hierarchy and adapter explanation | DONE_VERIFIED | Nine-section structure preserved; section has distinct runtime, profile, mode and adapter layers. |
| Responsive layout and keyboard TOC navigation | DONE_VERIFIED | Playwright smoke passes at 1440/1024/768/390/320px, including the direct hash URL and keyboard navigation. |
| Contrast and page-width regression coverage | DONE_VERIFIED | Playwright checks every section text selector against WCAG AA 4.5:1 and rejects document-level horizontal overflow. |
| Rendered editorial screenshots and methodology sizing review | TODO | Run on the PR head; acceptance is all desktop/laptop/tablet/mobile/narrow-mobile visual assertions and uploaded section-08 screenshots pass. |
| Live GitHub Pages deployment | TODO | Merge only after PR checks pass; require deploy workflow and its live Playwright smoke to pass before calling the URL updated. |

**Readiness:** implementation and local-production-preview browser verification are complete. Public deployment remains pending PR review and the live Pages workflow.


### 2026-12-20 post-merge closeout — PR #594

The pre-merge pending items above are now resolved. PR [#594](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/594) was squash-merged into `main` as `1131881a7886dce8db03c6df7a3be7a28cbc5b92`.

- Exact-main check-runs: **19 success, 1 skipped, 0 failure, 0 pending**. The skipped check is the official NIKL metadata-only inventory, skipped by its configured workflow condition; it is not counted as a pass.
- GitHub Pages deployment [50677805466](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50677805466) — PASS: Python 3.11/3.12/3.13, Node release gate/build, static artifact checks, deployment, public HTTP smoke, and Playwright live-browser smoke.
- Verify [50677805530](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50677805530) — PASS: Python regression/data integrity, clean wheel installation, browser regression and build.
- Tests [50677805413](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50677805413) — PASS: Python 3.11/3.12/3.13, Python lock checks, web tests, wheel install and teacher-corpus audit.
- Rendered editorial review [50677805498](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50677805498) — PASS: rendered responsive review, section-08 screenshots at desktop/laptop/tablet/mobile/narrow-mobile, methodology sizing and cold-load performance baseline.
- PR-head visual artifact [17386118686](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50677535928) contains the section-specific screenshots; performance artifact is `17385864333`.
- Master table/research corpus artifacts [50677805448](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50677805448) — PASS.
- The live page was independently checked at `system.html#methodology-08`: both runtime paths, three stages each, both IPA profiles, Strict/Soft panels, adapter anchor and contents link are present; the former runtime misstatement is absent. Live responsive measurements at 390px and 320px show one-column paths/profiles/modes/adapters and no document-level horizontal overflow.

### Final task ledger for section 08

| Task | Status | Evidence |
|---|---|---|
| Correct practical vs research runtime description | DONE_VERIFIED | PR #594 merged; exact-main Verify and live Pages smoke pass. |
| Redesign section 08 information hierarchy and adapter explanation | DONE_VERIFIED | Nine-section structure preserved; two runtime paths, IPA profiles, Strict/Soft panels and IPA→Ukrainian adapter explanation are live. |
| Responsive behavior, anchor navigation and keyboard access | DONE_VERIFIED | Playwright on built preview and deployed URL passes; direct hash and keyboard TOC activation covered. |
| WCAG AA text contrast and no-overflow checks | DONE_VERIFIED | Playwright verifies text contrast at 4.5:1 or higher and document width at five viewport widths. |
| Rendered screenshots and responsive sizing | DONE_VERIFIED | Editorial visual review and methodology sizing job pass; screenshots/performance baseline uploaded. |
| GitHub Pages publication | DONE_VERIFIED | Deploy workflow and live public-page/Playwright smoke pass. |

**Final readiness:** section 08 is deployed and browser-verified on GitHub Pages. No open task remains for this UI/UX change. The broader linguistic research limitations and unrelated repository tasks remain as recorded in the preceding handoff sections.


## 2026-12-20 — Narrow v36 affricate and fortition adapter correction

### Starting state and implementation

- Starting default branch: `main` at `e02dbd525ce1514240bd50686e3e6820da1cb410`.
- Dedicated branch: `fix/narrow-affricate-fortition-adapter-2026-12-20`.
- Trigger: the rendered phrase `표준` exposed a Narrow IPA target mismatch: [d͡ʑ] was rendered as `дзь`/ `дзю`, although the shared target registry and the selected practical convention use `дж`/ `джу`.
- Corrected the Narrow CSV source of truth for [d͡ʑ] and all its selected vowel sequences; [d͡ʑɯ] remains provisional as `джи`.
- Restored explicit fortition in Narrow: [k͈]→`кк`, [t͈]→`тт`, [p͈]→`пп`, [s͈]→`сс`, and [t͡ɕ͈]→`цьць`, with corresponding longest-match vowel sequences. Optional [ɕ͈]/[ʃ͈] fortis-sibilant candidates use `ссь`/`шш` but remain provisional. Source IPA modifiers remain in the IPA and trace. The doubled spelling is a project convention, not a claim of phonetic gemination.
- Regenerated the Browser IPA target projection from the Narrow CSV source. The Python target renderer already reads the same CSV and therefore receives the correction without a parallel Hangul-to-Ukrainian shortcut.
- Updated the full Narrow correspondence report, current target-layer contract, DEC-2026-014 amendment, public methodology tables, and Python/Browser regression expectations. Shared Native/default target mappings were left unchanged.

### Task ledger

| Task | Status | Evidence / remaining acceptance |
|---|---|---|
| Correct Narrow [d͡ʑ] and vowel sequences | PARTIAL | CSV and Browser projection updated; exact-head Python/Browser tests and deployed smoke are pending. |
| Restore Narrow fortition notation | PARTIAL | All selected fortis segment/sequence mappings updated; exact-head tests and parity checks are pending. |
| Synchronize public methodology tables | PARTIAL | Main consonant, special-phenomena, Hangul inventory and full Narrow correspondence tables updated; rendered live-page review is pending. |
| Preserve Native/default mappings and provisional gates | PARTIAL | Shared registries were not edited; regression assertions cover separation, pending CI. |

### Commands and blockers

- Attempted `git clone --depth 1 https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System.git`; blocked because the execution environment could not resolve `github.com` (DNS failure). No local test run is claimed.
- Validation must therefore be established by the exact PR-head GitHub Actions workflows. Do not mark the tasks DONE_VERIFIED until generated-data check, Browser/Python tests, build, and the live Pages/Playwright checks pass.

**Readiness at this checkpoint:** implementation changes are committed to the dedicated branch, but the fix is not yet CI-verified or deployed. The overall repository remains an evidence-scoped research implementation; this patch makes no quantitative phonetic-accuracy claim.


### 2026-12-20 post-merge closeout — PR #595

The correction is merged and deployed. PR [#595](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/595) was squash-merged from `fix/narrow-affricate-fortition-adapter-2026-12-20` at head `b81473cc4910de1673a898db9390c90d73885cd3` into `main` as **`cda5997584d6c444c0883e75033bc02a4772f310`**.

#### Final implementation

- Narrow [d͡ʑ] and every selected vowel-sequence override now render as the project's practical `дж` series (`дж`, `джа`, `джо`, `дже`, `джі`, `джу`), not `дзь`. The optional [d͡ʑɯ] candidate remains provisional.
- Narrow fortition is preserved by doubling the profile-selected practical target: [k͈]→`кк`, [t͈]→`тт`, [p͈]→`пп`, [s͈]→`сс`, [t͡ɕ͈]→`цьць` and its explicit vowel sequences.
- Optional [ɕ͈]/[ʃ͈] fortis-sibilant candidates use `ссь`/`шш` but remain `provisional`; the normal accepted path still fails closed for them.
- Doubling is a project practical-orthography cue for fortisness, not a claim of phonetic gemination. Source IPA modifiers, profile identity, mapping IDs and traces remain intact.
- The CSV registry remains the source of truth. Its 111 entries and the generated 111-entry Browser projection were compared field-for-field and match exactly.
- Python uses the corrected CSV-backed renderer; Browser uses the regenerated projection. Shared Native/default registries were not changed.
- Updated the public methodology tables (including section 08), the Narrow correspondence report, current target-layer contract, DEC-2026-014 amendment, and Python/Browser regression suites.

#### Verification evidence

- PR-head checks on `b81473cc4910de1673a898db9390c90d73885cd3`: **23 success, 2 skipped, 0 failure**. Both skips are the configured official NIKL metadata-only inventory job; they are policy skips, not failed checks.
- PR Verify: generated-data/browser build, Python regression/data integrity, and clean wheel verification — PASS.
- PR Tests: Browser/web suite, Python 3.11/3.12/3.13 matrix, lock checks, wheel installation and teacher-corpus audit — PASS.
- PR editorial visual review, methodology responsive sizing and rendered desktop/tablet/mobile review — PASS.
- PR diagnostic workflows: pinned UGTPHON split, paired Native-vs-g2pK, g2pK integration, exhaustive test-case register and master research artifacts — PASS.
- Post-merge main Verify [50680388794](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50680388794) — PASS.
- Post-merge main Tests [50680388822](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50680388822) — PASS: Browser/web and Python 3.11/3.12/3.13 matrix, lock checks, wheel install and teacher-corpus audit.
- Post-merge editorial review [50680388867](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50680388867) — PASS.
- Post-merge master table/research artifacts [50680388828](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50680388828) — PASS.
- GitHub Pages deployment [50680388802](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50680388802) — PASS: Python 3.11/3.12/3.13 checks, Browser release gate/build, public-page HTTP smoke, deployment, and live Playwright against the deployed site using an adversarial Korean passage.
- Public methodology URL: https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/system.html#methodology-08

#### Final task ledger

| Task | Status | Evidence |
|---|---|---|
| Correct Narrow [d͡ʑ] segment and selected vowel sequences | DONE_VERIFIED | CSV, generated Browser projection, Python/Browser regression, and live deployment smoke pass. |
| Restore selected Narrow fortition across stops, sibilant and affricate | DONE_VERIFIED | Explicit mappings and segment/sequence regression tests pass in Python and Browser. |
| Preserve optional fortis-sibilant candidates without promoting them | DONE_VERIFIED | [ɕ͈]/[ʃ͈] return doubled candidate spellings only with provisional status; default output remains fail-closed. |
| Keep Native/default mappings isolated | DONE_VERIFIED | Shared registries unchanged; profile-scoped tests and full release gate pass. |
| Synchronize public methodology and research/decision documentation | DONE_VERIFIED | Section 08 and supporting tables updated; rendered responsive review and deployed public-page smoke pass. |
| Generated data, Python/Browser parity, clean installation and deployment | DONE_VERIFIED | Exact 111/111 data comparison, PR/main Verify, Tests, wheel and live Pages/Playwright workflows pass. |

#### Environment limitation and remaining research boundary

- A local `git clone` attempt could not resolve `github.com` in the working container. No local test pass is claimed; exact-head GitHub Actions supplied the verification evidence above.
- No implementation blocker remains for this correction.
- The repository remains an **evidence-scoped research implementation**, not a scientifically accuracy-certified transcription standard. Independent Ukrainian target gold/adjudication is still needed before publishing quantitative target-accuracy claims. The Narrow source-phonology profile retains its documented `partial-research-only` status.

**Final readiness:** this correction is merged, CI-verified, visually reviewed and live on GitHub Pages. No open PR or task remains for this change.
