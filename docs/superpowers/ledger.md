# 2026-12-29 Native/Narrow functional parity — post-merge closeout

**Starting main:** 2722dd4a1a3b199222065465fad97592fa9a5765  
**Core implementation commit:** c4ac53902270ee430d0e540c3cb68a8ba24912ab  
**Final mainline commit:** 1113934380fba85f8b2b8cbb00571eb9f0db25e9  
**Merged PRs:** [#600](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/600), [#602](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/602)

- PR Tests [52620760912](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760912) PASS: Python 3.11/3.12/3.13, lock checks, Browser, clean wheel and teacher-corpus audit.
- PR Verify [52620760984](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760984) PASS; Browser G2P [52620760943](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760943), responsive review [52620761009](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620761009), Narrow Exact/CER [52620760911](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760911) PASS.
- PR #602 exact-head Tests [52626592655](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626592655), Verify [52626592577](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626592577), responsive review [52626592631](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626592631), exhaustive register [52626592600](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626592600) and artifacts [52626592671](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626592671) PASS.
- Post-merge Tests [52626921759](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921759), Verify [52626921636](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921636), Pages/live adversarial smoke [52626921681](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921681), responsive review [52626921633](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921633) and artifacts [52626921654](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921654) PASS. NIKL metadata-only inventory SKIPPED by policy.

| Work item | Status |
|---|---|
| Native/Narrow API profile parity and JSON schema | DONE_VERIFIED |
| CLI single/batch profile propagation | DONE_VERIFIED |
| Profile-independent structural decomposition | DONE_VERIFIED |
| Browser shared analysis and Narrow diagnostics | DONE_VERIFIED |
| Strict/Soft shared morphology | DONE_VERIFIED |
| Regression coverage, documentation and handoff | DONE_VERIFIED |
| PR merge and post-merge verification | DONE_VERIFIED |
| Independent Narrow source-phonology/audio validation | BLOCKED / EVIDENCE-LIMITED |
| Measured Ukrainian target accuracy | TODO / EVIDENCE-LIMITED |
| Clean CI retrieval of K-SPAN source | BLOCKED_EXTERNAL_SOURCE |
| Main branch protection / required checks | BLOCKED — OWNER CONFIGURATION |
| ByT5/Charsiu inference and Vite chunk splitting | DEFERRED |

No pronunciation rules, IPA gold, target mapping values, benchmark scores, source data, licensing permissions or repository settings were changed. Narrow v36 remains partial/research-only at the source-phonology layer; candidate availability is not an accuracy metric.

---

# Pre-merge Native/Narrow functional parity task ledger — 2026-12-29

**Starting main:** 2722dd4a1a3b199222065465fad97592fa9a5765  
**Working branch:** fix/native-narrow-functional-parity-2026-12-29  
**Implementation/test commit:** 75357fb4e2736d32cbf5ce941422af883b3b075c  
**Exact-head Verify:** [52619294347](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52619294347) PASS

| Work item | Status | Evidence |
|---|---|---|
| Compare Native and Narrow capabilities | DONE_VERIFIED | Inspected browser, Python, API, CLI, target adapters, diagnostics and regression suites; confirmed the common core was already shared. |
| Add API profile selector and request schema | DONE_VERIFIED | ipa_level broad/narrow, default broad; API passes it to the common pipeline; OpenAPI schema test verifies requestBody and ipa_level. |
| Preserve g2pK boundary | DONE_VERIFIED | g2pK rejects Narrow and Native Soft options; invalid profile names return 422. |
| Make decompose profile-independent | DONE_VERIFIED | CLI and API accept Narrow with decompose and retain the existing structural analysis payload. |
| Propagate Narrow in CLI batch mode | DONE_VERIFIED | TXT batch regression checks profile version 36 in serialized result_json. |
| Restore shared Browser analysis and Narrow diagnostics | DONE_VERIFIED | Narrow uses shared r.analysis and its own candidate-availability/fallback metrics; metric explicitly disclaims accuracy. |
| API/CLI documentation and request examples | DONE_VERIFIED | docs/cli-and-api.md and broad/Narrow JSON examples updated. |
| Exact-head Python/Browser/wheel verification | DONE_VERIFIED | Verify 52619294347: Python regression/data integrity PASS; Browser 1,907/1,907 PASS; clean wheel PASS. NIKL metadata-only source inventory SKIPPED by policy. |
| PR-wide matrix and merge | TODO | Create PR; run Python 3.11/3.12/3.13 matrix and PR Verify; merge only after exact-head green; verify post-merge mainline and Pages. |
| Independent Narrow source-phonology/audio validation | BLOCKED / EVIDENCE-LIMITED | Qualified reviewers and rights-cleared matched audio/aligned annotations required. |
| Ukrainian target accuracy | TODO / EVIDENCE-LIMITED | Independent target references, held-out evaluation and reviewer/reader agreement required. |

No pronunciation rules, IPA gold, target mappings, benchmarks, source datasets, licensing permissions or repository settings were changed. Merged PRs #596, #597 and #599 were preserved. Narrow v36 remains partial/research-only at the source-phonology layer; candidate availability is not an accuracy metric.

---

# 2026-11-11 UI correction task ledger

## Unified paper surfaces and Cyrillic typography

**Starting main:** `d49a93544c4b49d4f3046fee5e9280c65356a0b5`  
**Implementation head:** `e5633cb04bc7e3d757527806acc0721a8a4a0fd9`  
**Merged main commit:** `e3fd592f373597dfbbabee7bddf12c11e88458da`  
**Branch:** `fix/unified-paper-surfaces-cyrillic-font-2026-11-11`  
**PR:** [#485](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/485) — merged  
**GitHub Pages:** [live service](https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/) — deployment [43106616657](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43106616657) PASS

| Work item | Status | Evidence |
|---|---|---|
| Reproduce the mixed dark/light surface problem | DONE_VERIFIED | Baseline CSS used dark panel tokens for workbench, input controls, main answer and methodology index while adjacent cards used paper surfaces. |
| Confirm the Ukrainian font fallback defect | DONE_VERIFIED | Baseline had no bundled font or `@font-face`; Ukrainian glyphs depended on system fallback despite explicit regular-weight declarations. |
| Add/update design regression contracts | DONE_VERIFIED | Exact-head Node suite: 1,458 tests passed, 0 failed (run [43105710769](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710769)). |
| Bundle licensed Cyrillic font and verify glyph map | DONE_VERIFIED | Same-origin Noto Sans Ukrainian WOFF2 (7,292 bytes), OFL 1.1 and third-party notice; cmap audit confirmed all eight uppercase/lowercase Ukrainian letters (run [43105710901](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710901)). |
| Unify large working/reading surfaces and contrast | DONE_VERIFIED | Workbench, input, controls, primary answer and methodology index now resolve to shared warm paper/surface/ink roles; contrast checks pass. |
| Browser verification on both pages and five viewport classes | DONE_VERIFIED | Playwright reviewed desktop, laptop, tablet, mobile and 320px narrow mobile for both pages; font loaded, weight 400, synthesis disabled, no horizontal page overflow, touch targets and focus checks pass; screenshots manually inspected. |
| Reconcile handoff and audit records | DONE_VERIFIED | Master handoff, execution plan, task ledger and UX/UI audit updated in this continuation. |

### Exact-head verification

- Tests [43105710769](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710769) — PASS; 1,458/1,458 Node tests; Python 3.11/3.12/3.13, wheel-install and teacher-corpus audit passed.
- Verify [43105710859](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710859) — PASS; browser regression tests, redistribution-rights gate, public build and generated-page verification passed; Python regression/data-integrity passed.
- Editorial visual review [43105710901](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710901) — PASS; font cmap audit and 10 page/viewport combinations passed.
- Browser G2P integration [43105710936](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710936) — PASS.
- Master table/research artifacts [43105710890](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710890) — PASS.
- Exhaustive test-case register [43105710680](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710680) — PASS.
- Official NIKL metadata-only source inventory — SKIPPED by its credential gate; unrelated to this UI task and not counted as a pass.
- Mainline deployment [43106616657](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43106616657) — PASS; Pages HTTP smoke and live Playwright smoke passed. Live exercise covered a 1,443-character Korean input, 2,982-character inline candidate and 3,731-character IPA output. The app correctly labelled the candidate provisional/unconfirmed.

No local shell test/build is claimed: this session used the GitHub connector without a verified local checkout. No Korean pronunciation, IPA, Ukrainian mapping, corpus or engine code changed.

---

# 2026-11-05 task ledger — reconstructed 236-candidate review and repository audit

## 2026-11-05 — 236-candidate review, S018 source correction and documentation continuation

**Starting default branch:** `main` at `043754498f3ad8a17aa6c13b5f643b197536da8a`.  
**Working branch:** `research/236-candidate-review-2026-11-05`.  
**Draft PR:** [#436](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/436).  
**Latest PR head:** `169e008bd0aabee34efe05385bcc5f6179f4cc70` (research inventory, tests and documentation).

### Task ledger

| Work item | Status | Evidence / acceptance |
|---|---|---|
| Reconstruct 239 candidate IDs | PARTIAL / EVIDENCE-LIMITED | A pinned pre-C11/C12 Broad-only aggregate replay yields 239 unique IDs and all 239 join to the pinned 370-row context superset. Original historical selector/member list is not preserved, so historical identity is not proven. |
| Materialize 236 remaining occurrences | DONE_VERIFIED as a derived inventory | Exclude existing exact-form FIX overlaps 37, 704, 2031. Deterministic generator, 236-row CSV, source context, IPA comparator strings and provenance are in PR #436; exact 236/213/22/1, 254/24 signature and inherited-tag regressions passed on implementation/test head e253de4. |
| Individual disposition coverage | PARTIAL | 213 have no individual disposition in current narrow registers; 22 overlap the 31-row ABSTAIN register; one is provisional RETAIN (1140, 출산). ABSTAIN and RETAIN are not solved cases. |
| Broad mismatch-family triage | DONE_VERIFIED as a descriptive snapshot | 254 edit operations across 24 signatures: 184 lenis ɕ→s and 24 fortis ɕ͈→s͈. Fortis operations are not covered by the lenis-only C11 optional variant. |
| Historical cluster-label interpretation | DONE_VERIFIED as a data-quality finding | The inherited C04 tag appears on 206 candidate rows but is stale; current C04 has zero residual occurrences after the former aspirated-velar set moved to C12. The new ledger labels inherited tags as historical-only. |
| Cambridge S018 bibliography | DONE_VERIFIED as metadata correction on PR branch; exact-head CI pending | Corrected to Hyun Bok Lee, JIPA 23(1), June 1993, pp. 28–31, first published online 6 February 2009. The prior catalog year 1999 and source-register attribution Sohn (2008) were incorrect. |
| Runtime IPA / Ukrainian behavior | DONE_VERIFIED as unchanged by this batch | Only source comments, research records, generated review inventory, tests and documentation changed. No phonological production rule, IPA gold, or Ukrainian target mapping changed. |
| Independent Korean IPA adjudication | BLOCKED | Two independent qualified reviewers, exact source convention and per-token/context evidence are required. |
| Fortis sibilant review | BLOCKED | Review the 24 ɕ͈→s͈ operations separately from lenis C11; do not inherit the lenis optional variant. |
| S018 page-31 lenis sibilant scope | DONE_VERIFIED as source-environment support; token adjudication BLOCKED | Lee (1993, p.31) explicitly describes lenis /s/ [ɕ] before /i/ or a diphthong beginning [j]. The 184 lenis candidate edit operations map to 184 Hangul contexts across 183 rows. Kang (2010) reports different /yu,yo/ spectral patterns, so keep acoustic variation in scope. This does not confirm individual tokens; fortis /s͈/ remains a separate 24-operation review. |
| C12 audio/speaker/prosody crosswalk | BLOCKED | The current context ledger lacks source audio and speaker metadata. |
| Ukrainian target review | BLOCKED | Requires independent Ukrainian phonetic/orthographic review on adjudicated IPA inputs. |
| NIKL item-level reuse rights / capture authenticity | BLOCKED / PARTIAL | Site-wide policy is recorded; exact page/item KOGL markings and pristine original capture authenticity remain unverified. |
| Post-adjudication benchmark | TODO | Run only after evidence-backed IPA decisions; PR-triggered comparative diagnostics are not normative accuracy. |
| Neural teacher training | DEFERRED | Requires independent IPA gold and corpus-rights clearance. |

### 236-case inventory

The 236 candidate occurrences cover 151 distinct token strings, 110 source rows/contexts and 168 source-row/token pairs. The full operation-signature distribution and source-context rows are in `research/kozak-kim-236-candidate-review-2026-11-05.md` and the adjacent CSV. The rows are occurrence-level diagnostics, not 236 independent lexical or phonological defects. Repeated forms must be grouped before evidence is counted.

### Source correction

Cambridge's primary bibliographic record identifies S018 as Hyun Bok Lee's *Korean*, JIPA 23(1), June 1993, pp. 28–31, first published online 6 February 2009. The repository's S018 catalog year and Cambridge source-register attribution were inconsistent; PR #436 corrects both, the cited research records and the Python profile comment, with a bibliographic regression. This does not establish per-token IPA or reuse rights.

### Verification history and commands

- PR #436 initial head `51b7bce8dcf8fd7bac1bf87193e220dd48233ead`: Python 3.11/3.12/3.13, Browser regression/build, wheel install, teacher-corpus audit, web and generated-artifact workflows **PASS**.
- Intermediate head `c7d95e64082a45e13c062c78c977e347d72fcbfc`: Python tests **FAIL** on three synchronization issues (field rename not yet propagated, source-register coverage text had lost existing assertions, and S018 catalog year had not yet been updated); Browser passed. These issues were corrected in later commits.
- Head `7b2f1dc72b0e7e21ac86d720ca3606d3a6e442ee`: Python 3.11/3.12/3.13 and Browser regression/build **PASS**; research corpus artifacts, external UGTPHON diagnostic, exhaustive test-case extraction, system verification, paired native/g2pk diagnostic and morphology consensus **PASS**; multi-engine diagnostic was still running at last inspection. Official NIKL metadata-only and Charsiu inference jobs were **SKIPPED**, not passed.
- Implementation/test head `e253de40d97135ad5e61ba7e49546e2d4641b0a1`: Python 3.11/3.12/3.13, Browser regression/build, wheel install, teacher-corpus audit and paired UGTPHON comparison **PASS**. Research artifacts, external UGTPHON, exhaustive test-case extraction, system verification and morphology consensus **PASS**. The multi-engine diagnostic was cancelled after a subsequent branch update and is not counted as a pass. NIKL metadata-only and Charsiu inference were **SKIPPED**.
- Latest documentation-only head `2877027d557d4ee725ac63f6a4d990c7e9e6702b`: system verification **PASS** for Python regression/data integrity and Browser regression/build; NIKL inventory **SKIPPED**.
- Local pytest/npm were not run in this connector-only session. GitHub Actions is the available execution environment.

### Acceptance

The 236-row inventory is complete as a reproducible review queue, not as a linguistic adjudication. Closure requires traceable individual or defensibly grouped decisions, source and reviewer provenance, explicit broad/narrow profile conventions, negative controls, and separately reviewed Ukrainian targets. Unsupported cases remain abstentions.

**Readiness:** partial research prototype, not research-certified and not release-ready. No release, merge, branch deletion, force-push, or external setting change was performed.

---

# 2026-11-02 task ledger — Kozak Kim cross-runtime continuation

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

---

## 2026-11-02 continuation ledger — PR #420

**Starting point:** PR #419 head `88cae4bdeefce66ee8026bb1380f17271c85630d` (itself stacked on the existing #417 chain).  
**Working branch:** `research/kozak-kim-runtime-parity-broad-v2-2026-11-02`  
**PR:** [#420](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/420), draft, based on #419.  
**Scope:** Kozak Kim only. Original g2pK is preserved as a comparator baseline; no g2pK/vendor files are changed.

| Priority | Status | Evidence / remaining acceptance |
|---|---|---|
| 1. Native/Browser runtime parity | PARTIAL | Explicit shared profile selected for Browser benchmark; Browser metadata fixed and direct report confirms `clippyfirst-korean-broad-v1`. Browser shared-profile UGTPHON: 2,699 scored, strict exact 53.0196%, CER 9.0720%; Broad exact 86.2912%, CER 2.2078%. Same-occurrence Native/Browser audit and 99.9% gate still pending in multi-engine run 41441868695. |
| 2. Broad IPA benchmark v2 | PARTIAL | Shared versioned sensitivity profile and per-engine feature/serialization loss counts implemented; adapter parity tests PASS. Exact-head ten-engine UGTPHON + SIGMORPHON report still running in 41441868695. Historical Native scores remain below 90% exact / 2% CER; do not treat them as final v2 results. |
| 3. Native error analysis vs g2pK and g2p-ko | PARTIAL | Added occurrence-level pairwise and three-way loss reports. Historical raw-artifact review shows many apparent losses are reference-convention omissions; see the discrepancy report. Re-run after the narrow R013 ending-boundary tightening before final counts. |
| 4. Independent IPA gold | PARTIAL / BLOCKED | Frozen 24-item holdout remains prediction-free. Separate reviewer A/B templates and a reproducible packet builder are ready. Two qualified independent annotations and adjudication remain external blockers. |
| Preserve original g2pK | DONE_VERIFIED | PR #420 changed-file list contains no g2pK or vendor-g2pK paths. Paired Native diagnostic: 2,697 shared; Native 53.0590% exact / 9.0633% CER vs original g2pK 53.0892% / 9.2285%. g2pK retains a tiny exact point edge; Native has lower CER. |
| Avoid unsupported general rule expansion | DONE_VERIFIED | No new general rule was added. This continuation does include one narrow correction to existing, NIKL-backed R013: require the complete attached -ㄹ게 ending (or attested -ㄹ게요) rather than matching an internal ㄹ+게 substring. Positive/negative controls are present; exact-head System Verify 41843473006 passed on current head 4fa02996aca22926902b1954c93a19037f0160f6. |

### Reproducible baseline recomputation (pre-R013-fix raw artifact)

The old multi-engine artifact did not serialize broad metrics, so broad scores below were recomputed from its per-occurrence raw IPA predictions using the repository's versioned `korean-broad-candidate-sensitivity-v1` normalizer. These are historical diagnostic values, not the final v2 artifact and not adjudicated accuracy.

| Engine | UGTPHON broad exact (scored) | UGTPHON broad CER | SIGMORPHON broad exact (scored) | SIGMORPHON broad CER |
|---|---:|---:|---:|---:|
| Kozak Kim Native | 2327/2698 (86.25%; coverage 2698/2703) | 2.22% | 695/998 (69.64%; coverage 998/999) | 6.23% |
| g2pK 0.9.4 | 2317/2703 (85.72%) | 2.37% | 686/999 (68.67%) | 6.46% |
| g2p-ko 1.0.0 | 2293/2703 (84.83%) | 2.54% | 690/999 (69.07%) | 6.31% |
| KoG2Padvanced | 1900/2703 (70.29%) | 4.92% | 597/999 (59.76%) | 8.78% |
| phonemize | 1901/2703 (70.33%) | 7.73% | 582/999 (58.26%) | 9.31% |
| KoG2P 2019 | 1102/2703 (40.77%) | 13.35% | 345/999 (34.53%) | 14.39% |
| kokorog2p | 770/2703 (28.49%) | 20.39% | 204/999 (20.42%) | 23.18% |
| hama | 765/2703 (28.30%) | 18.98% | 275/999 (27.53%) | 19.99% |
| hangul_to_ipa | 696/2703 (25.75%) | 19.61% | 172/999 (17.22%) | 23.48% |
| espeak-ng | 326/2703 (12.06%) | 29.92% | 67/999 (6.71%) | 36.33% |

The Native target of 90%+ broad exact and <=2% broad CER is **not yet met** on either historical set. Coverage-adjusted exact is 86.09% UGTPHON and 69.57% SIGMORPHON for Native. Broad profile status remains research-only/unadjudicated; the profile removes documented distinctions and its feature-loss report must accompany every score.

### Runtime root cause found

On the old paired UGTPHON artifact, 2698 occurrences were scored by both runtimes: 2466 raw IPA outputs matched and 232 differed. Of the 232 differences, 231 were only `s` vs `ɕ`; one was the old `올게이` / R013 boundary false positive. The Python Native profile was `clippyfirst-korean-broad-v1`; Browser was `browser-legacy-contextual-v1`. Therefore the former 93.81% Browser broad score was not comparable with Native 86.25% and must not be presented as a runtime advantage. The benchmark now explicitly selects the shared broad IPA profile and leaves Browser's default behavior unchanged. The new audit must verify the full profile contract and complete surface output before any 99.9% parity claim.

### Error triage found in the same historical artifact

- `출산`: NIKL §26 / existing R012 supports `[출싼]`; the corpus gold omits the fortis distinction. Existing rule/test retained.
- `없는`, `없어`, `알다`: source-backed lexical length is present in Kozak Kim but omitted by the corpus annotation. Existing C09 evidence retained; do not strip length to improve exact match.
- `올게이`: old R013 substring false positive is fixed by the current boundary guard and regression coverage.
- `대한민국`: NIKL Basic Dictionary entry 70041 records `[대ː한민국]` (source S017). Native and both baselines omit length in the old artifact; the IPA vowel-quality choice still requires expert review, so no speculative lexical IPA was added.

### Independent review packet

`research/ipa-holdout-review-packets/reviewer-a.csv` and `reviewer-b.csv` are separate blank templates with no engine outputs or IPA gold. `scripts/build_ipa_holdout_review_packets.py` records manifest and packet SHA-256 hashes and refuses to overwrite existing annotations. The 24 items remain a frozen holdout with tuning prohibited.

### Review follow-ups on the implementation branch

- **R013 scope clarification:** the branch does not add a new general phonological process. It tightens the existing Q&A 330963-backed -ㄹ게 fortition license so it applies only to the complete attached ending or the attested -ㄹ게요 extension. 올게이/할게이 are explicit negative controls. This is a production rule correction in this continuation, not a pre-existing change.
- **Browser profile metadata:** fixed the ordinary convertText() return path so an explicit clippyfirst-korean-broad-v1 selection is reflected in ipa_profile and ipa_profile_level; the multi-part/lexical return path already exposed those fields. The existing browser benchmark test covers an ordinary non-lexical token.
- **Normalizer parity:** added a Python test that invokes the Browser JavaScript normalizer against the same edge-case inputs and compares normalized IPA, feature-loss counts, and serialization-normalization counts. The test skips only when Node.js is unavailable; the multi-engine CI job installs Node 22.12.0.
- **Code/test head:** 5247ee778741ff0a438e3b304ffd3837fabb2f83. Follow-up code commits: 321672de41853d8562578f6676302ff08005fdd4 (Browser metadata fix), b69737d5da49e3f2845b40a15b42562bdbbe5d31 (Python/Browser normalizer parity test), ff62260010a4a188acea1aaf151f23ff5ccb99eb (preserve sibilant-place contrast in regression), and 5247ee778741ff0a438e3b304ffd3837fabb2f83 (source-register count expectations). Documentation commits follow the code/test head.
- **Exact-head verification:** Browser G2P 41441868581 PASS (npm 1,379/1,379 + build); system 41441868736 PASS (Python regression/data integrity, Browser 1,379/1,379, production build and generated-page checks); paired Native/g2pK 41441868606 PASS; UGTPHON 41441868613 PASS; extraction 41441869064 PASS; morphology consensus 41441868622 PASS; Kiwi and MeCab-Ko smoke 41441868796 PASS. CharsiuG2P, ByT5 and live NIKL metadata inventory SKIPPED. Multi-engine v2 + same-occurrence Native/Browser audit 41441868695 is still in progress; do not mark broad v2 or runtime parity complete until its artifact is inspected. Local git ls-remote failed because the container cannot resolve github.com; local pytest/npm were therefore not run.

### Verification state

- A prior system verification run passed on the assertion-correction head; later exact-head runs are pending and must be read before marking this continuation complete.
- Multi-engine workflow now runs Native and Browser on the same pinned UGTPHON test occurrences, validates occurrence-ledger schema v2, checks profile-contract equality, prints broad metrics and feature losses, and uploads the runtime-parity report.
- The final commit SHA and exact-head CI outcomes are to be filled after the current workflow completes. Do not mark parity or release gates complete based on historical artifacts.
- No local test run is claimed; verification is through repository CI.

# Superpowers execution ledger — latest continuation 2026-11-02

## Latest verified status — discrepancy-ledger audit and evidence-gated revalidation

- **Scope:** Kozak Kim only; original/vendor g2pK remains unchanged and comparison-only.
- **Base:** current `main` is `7bbbd7e7ce888a9c995bb70959e17858263c07a8`; verified PR #417 head is `fb5e1686bd86fd012d63cc92ad0261efe1a38113`, a descendant of main.
- **Current branch/PR:** `research/kozak-kim-abstention-audit-2026-11-02`, Draft PR #419 stacked on #417; documentation plus regression tests only, no production phonology rule changed.
- **PR stack:** #415 → #416 → #417 remains open/Draft. Exploratory PR #418 was closed unmerged because `중심닮음` was not present in the discrepancy ledger or the five-item native-abstention audit; its branch remains preserved for auditability. PRs #411/#414/#371 were inspected and left untouched as out of scope.
- **Exact-head verification on fb5:** system run 41420395798 PASS (Python/data, browser/build/generated pages, 1,374/1,374 browser tests); browser G2P 41420395791 PASS; extraction 41420395790 PASS; native pair 41420395800 PASS; pinned UGTPHON 41420395792 PASS; morphology consensus 41420395813 PASS; adapter smoke 41420395784 PASS; multi-engine 41420395805 PASS. NIKL metadata inventory, CharsiuG2P and ByT5 SKIPPED.
- **Browser pair:** run 41420395792 / artifact 13129915994; 2,699 shared; exact 53.4272% each; CER 8.0794% vs g2pK 8.2138%; delta −0.1344 pp, 95% sentence-cluster CI [−0.2246, −0.0531].
- **Native pair:** run 41420395800 / artifact 13130305158; 2,698 shared; Kozak exact 53.0393% / CER 9.0744%; g2pK on shared subset exact 53.1134% / CER 9.2304%; five native abstentions, zero engine errors. g2pK has a small exact point edge; Kozak has lower CER.
- **Multi-engine:** run 41420395805 / artifact 13129993707. UGTPHON: native 2,698 scored, exact 53.0393%, CER 9.0744%, PER 9.5378%; g2pK 2,703 scored, exact 53.0892%, CER 9.2285%, PER 9.6472%. SIGMORPHON: native 998 scored, exact 35.8717%, CER 14.6100%, PER 16.1721%; g2pK 999 scored, exact 35.3353%, CER 14.8222%, PER 16.3126%. Different denominators; no aggregate paired-delta claim. Both datasets remain diagnostic, not normative IPA gold; g2pK output uses the shared segment renderer.
- **Five real UGTPHON native abstentions:** `칡칡이` (R002 boundary unknown), `쫒아내면` (nonstandard spelling; do not normalize), `많앗구나유유유` (R003 ending boundary unknown), `삶의` (Hangul surface sourced but IPA unadjudicated), `무서웟어` (nonstandard spelling and R002 boundary unknown). No safe global or exact new rule is justified.
- **Abstention regression:** `test_actual_native_abstentions_remain_fail_closed_without_exact_morphology` covers the four morphophonological forms; the existing `삶의` test protects its two official Hangul variants and unresolved IPA gate. Push run 41425704134, PR run 41425711289 and extraction run 41425711296 all PASS on code/test head `4225cea7` (browser 1,374/1,374).
- **삶의 evidence:** NIKL MCFAQ 5716 gives `[살믜]` and permitted `[살메]`; current lexical row already preserves project-derived `sal.mi` and `sal.me` as provisional. NIKL supplies Hangul surface forms, not IPA. Existing test correctly keeps IPA diagnostic-only/unresolved and withholds Ukrainian output pending independent IPA review.
- **Rejected exploration:** `중심닮음` was not a project discrepancy or one of the five abstentions; PR #418 closed without merge. Do not count it as a product improvement.
- **Readiness:** research prototype; not research-certified/release-ready. Blockers: two independent C01–C07 submissions, C08 source extraction/prosody, C09 IPA quality/syllabification, C10 AP/IP contract, item-level NIKL rights, Ukrainian target review, and skipped optional source/neural jobs.
- **Local verification:** no local pytest/npm run; evidence is from GitHub Actions. Do not claim local test success. NIKL metadata inventory remains SKIPPED.

## Canonical task ledger — 2026-11-02

| Task | Status | Evidence / acceptance criterion |
|---|---|---|
| Current default/main ancestry and PR stack | DONE_VERIFIED | Main `7bbbd7e7`; working base `fb5e1686` descends from main; PR #419 is stacked on #417. No merge/release performed. |
| Original g2pK baseline preservation | DONE_VERIFIED | No original/vendor g2pK files changed in this continuation; g2pK remains comparison-only. |
| Exact-head software verification | DONE_VERIFIED | Code/test head `4225cea7`: push system 41425704134 and PR system 41425711289 PASS; browser 1,374/1,374; extraction 41425711296 PASS. Subsequent commits on this branch are documentation-only and preserve that verified test state. |
| Paired/multi-engine evidence refresh | DONE_VERIFIED | Runs 41420395792, 41420395800 and 41420395805 plus artifacts 13129915994, 13130305158 and 13129993707 inspected; diagnostic limitations recorded. |
| Native abstention regression protection | DONE_VERIFIED | New test pins four R002/R003 abstentions; existing `삶의` test pins both NIKL Hangul variants and independent-IPA abstention. |
| C01–C07 review packet preparation | DONE_VERIFIED | Seven blind/reference-withheld packets, 42 entries / 39 source rows; acceptance still requires two independent reviewer submissions. |
| C01–C07 independent IPA adjudication | BLOCKED | No independent reviewer submissions; criterion is two qualified independent transcriptions and reconciled disagreements. |
| C08 source extraction / lexical / prosody | PARTIAL | Eight contexts mapped; five memberships reconstructed because original extraction table is missing; `유사성` unresolved. Criterion: original extraction provenance plus token-level IPA/prosody review. |
| C09 lexical length | PARTIAL | Seven source-backed forms; length retained. Criterion: independent IPA vowel-quality and syllable-boundary review, including contemporary length realization. |
| C10 AP/IP prosody contract | TODO | Define whether phrase-level prosody is in product scope; if yes, specify AP/IP representation and obtain specialist review. |
| Four morphophonological native abstentions | BLOCKED | `칡칡이`, `쫒아내면`, `많앗구나유유유`, `무서웟어`; require exact lexical/morpheme/audio evidence before rule licensing. |
| `삶의` IPA | PARTIAL | NIKL MCFAQ 5716 confirms [살믜]/[살메]; project IPA variants remain provisional. Criterion: independent IPA adjudication; until then no Ukrainian output. |
| Source and item-level rights | PARTIAL | 168-row register; 158 review-required, 7 manual classifications, 2 item-level licenses, 1 not applicable. Criterion: complete item-level rights review and attribution. The new NIKL dictionary entry is citation-only; rights are not cleared. |
| Ukrainian target adaptation | BLOCKED | No independent Ukrainian target review; criterion: documented target-policy review and accepted gold examples. |
| Optional CharsiuG2P / ByT5 / live NIKL inventory | BLOCKED / NOT RUN | Workflows SKIPPED; not counted as successful. Criterion: licensed weights/data and available source inventory service. |
| Research certification / release | BLOCKED | Research prototype only; requires all specialist, rights, target and product gates above. |

## Current next actions

1. Obtain two independent blind IPA submissions for C01–C07.
2. Recover the original C08 extraction table or preserve five mappings as inferred; obtain token-level IPA/prosody review; keep `유사성` unresolved.
3. Obtain independent IPA adjudication for `삶의` variants and the other source-backed lexical forms; do not treat NIKL Hangul readings as IPA.
4. Obtain source/context evidence for `칡칡이`, `쫒아내면`, `많앗구나유유유`, and `무서웟어`; preserve abstention until then.
5. Finish C09/C10, NIKL item-level rights, and Ukrainian target review; rerun exact-head CI and paired benchmarks after any future production change.

## Historical snapshots

## Kozak Kim continuation — 2026-11-01

- Reconcile main and PR #415/#416: DONE_VERIFIED (inspection); dedicated branch created from main and fast-forwarded to PR #416 descendant.
- C01–C07 blind packets: PARTIAL; seven separate pilot packet manifests created. Blocked for external scoring by missing utterance context and reviewer-sharing rights; no IPA predictions or references disclosed.
- C08 source triage: PARTIAL / EVIDENCE-LIMITED; Q&A 312649 confirms 의외성 only; §27 requires exact -(으)ㄹ morphology; no exact parse/source for 했을시 or 무고일수도있다는. No production changes.
- g2pK baseline: DONE_VERIFIED as scope check; original/vendor implementation untouched.
- CI evidence: PR #416 runs 41344976774, 41344981229, 41344981425, 41344981248, 41344981271, 41344981311, 41344981284, 41344981338 inspected; 41344981358 was still running. Current main run 41334227038 fails Python collection because benchmark helper is absent on main; see master handoff.

- C08 follow-up (2026-11-01): official NIKL Q&A 327466 supports the morphology of `일 수도`; NIKL 2021 guideline p.106 confirms dependent-noun `시` after `-을`. Both are rule-environment evidence, not direct lexical pronunciation records for the corpus strings. `유사성` remains unconfirmed; no `-성` generalization and no production patch. Added two source-register entries; item-level rights/context remain pending.

- C08 occurrence mapping gap: mass-cluster register claims 8 occurrences, but the 27-row paired occurrence ledger contains no C08 entries. Three source rows recovered from artifact 13097847614 (multilexnorm2026_1953, multilexnorm2026_1979, dc_inside_2024); five more remain unidentified. Corrected stale "remaining cases in paired ledger" text; acceptance requires recovery of all eight source-row IDs and contexts.


## Kozak Kim discrepancy review continuation — 2026-11-01

- Continuation branch: `research/kozak-kim-independent-ipa-packets-2026-11-01`; final branch head: `17647b219aa4310e37d77a8dd457c73c0871ace0`.
- Stacked Draft PR #417 targets the PR #416 branch, is mergeable, and contains only the incremental review-packet, evidence-register, test, and handoff changes. PR #416 and PR #415 remain open; neither was merged or modified.
- C01–C07: seven separate source-blind pilot JSON packets (six pilot forms each), separate reviewer instructions, and an internal-only cluster/provenance index. Browser regression test verifies no system/baseline names, candidate/reference IPA, or internal artifact identifiers leak into packet JSON. Packets remain PARTIAL/BLOCKED for scoring until exact source utterances and item-level reviewer-sharing rights are restored and verified.
- C08: NIKL Q&A 327466 supports the morphology of `일 수도`; NIKL 2021 guideline p.106 confirms dependent noun `시` after `-을`; Standard Pronunciation Rule §27 supplies conditional fortition. These are conditional morphology/rule-environment leads, not exact pronunciation attestations. No production phonology change; no generalized `-성` rule.
- C08 traceability correction: cluster summary reports eight cases, but the 27-row occurrence ledger contains no C08 entries. Three source-row IDs recovered (`multilexnorm2026_1953`, `multilexnorm2026_1979`, `dc_inside_2024`); five remain unidentified. Stale “remaining cases in paired ledger” wording was corrected.
- Exact-head GitHub Actions run `41346666445`: browser regression/build PASS; Python regression/data integrity PASS; 1,369 browser tests, 0 failures; NIKL metadata-only inventory SKIPPED. Extractor run `41346594433`: PASS. Multi-engine comparison run `41344981358` completed PASS; artifact `13099523369` inspected. ByT5 and Charsiu jobs were SKIPPED.
- Current main workflow `41334227038` has a Python collection failure because `scripts.benchmark_ugtphon_ko_surface` is absent from main; the inherited PR #416 branch contains it and passes Python regression/data integrity.
- No local shell/npm/pytest/build commands were executed; all test evidence is from GitHub Actions. No original g2pK implementation file was changed.

**Disposition:** research prototype. Independent linguistic adjudication, source context, item-level rights, five missing C08 occurrence IDs, and Ukrainian target review remain open. Not release-ready.


## Supplementary paired benchmark — SIGMORPHON 2021 Korean lexical test (run 41344981358)

The completed multi-engine diagnostic artifact `13099523369` was downloaded and inspected. It pins g2pK 0.9.4 and compares the native Kozak Kim path with the same 998 paired word-level inputs:

| Metric | Kozak Kim (clippyfirst_native) | Original g2pK 0.9.4 | Paired delta (g2pK − Kozak) |
|---|---:|---:|---:|
| Exact match | 358/998 = 35.8717% | 353/998 = 35.3707% | −0.5010 pp |
| CER | 14.6225% | 14.8106% | +0.1881 pp |

Paired row-cluster bootstrap (1,000 replicates): exact-match delta 95% interval `[-1.0020, -0.1002]` pp; CER delta interval `[+0.0250, +0.3859]` pp. Pairwise audit: 5 native-only exact cases, 0 g2pK-only exact cases, 353 both exact, 640 both non-exact, and 1 native abstention while g2pK returned a non-exact output. This is a **small diagnostic advantage**, not proof of universal superiority.

**Mandatory limitations:** SIGMORPHON is a lexical word-level set, not a sentence-context or normative NIKL set; IPA conventions differ from the reference; g2pK outputs pass through the project's shared segment renderer, which may bias comparison; the benchmark does not score Ukrainian output. The bootstrap intervals are diagnostic uncertainty intervals, not a substitute for independent gold adjudication or a preregistered statistical claim. ByT5 and CharsiuG2P inference jobs were SKIPPED. g2pK source/version remained unchanged.

- C01–C07 packet preparation: DONE_VERIFIED. 39/39 unique source-row IDs matched to official UGTPHON Korean test; every target token present; raw sentence context included, no canonical/IPA/system outputs. UGTPHON ko/LICENSE states Apache-2.0; attribution included. Packets READY_FOR_INDEPENDENT_REVIEW_PILOT; reviewer assignment/submissions remain TODO.


## Analyzer evidence and training-data gate

Kiwi/MeCab-Ko run 41353171166 is diagnostic only: partial boundary agreement for 무고일수도있다는; disagreement for 했을시 and 유사성. The training-readiness artifact 13101748305 records 644 unique lexical rows, no explicitly adjudicated IPA gold, 24 frozen holdout cases without IPA gold, and no overlap. Supervised IPA training remains blocked.


## C08 evidence follow-up — 2026-11-02

- Reconstructed the five previously missing C08 target/context rows from the pinned UGTPHON Korean test split: `해줄것` (`multilexnorm2026_1916`), `많을거같이` (`multilexnorm2026_2011`), `보일거라` (`dc_inside_2186`), `내릴수있는` (`dc_inside_2266`), and `안할듯` (`dc_inside_2557`). Together with the three earlier rows, all eight working contexts are now recorded.
- Three NIKL Q&A sources were added to SOURCE-REGISTER: 317798, 310899, 331601. Their claims are deliberately scoped to rule environment/morphology, not exact UGC IPA.
- The five memberships are inferred from exact token/context matches and the fortis mismatch signature because the original C08 extraction table was not preserved. Keep this traceability caveat explicit.
- Pre/post artifact comparison of 13097847614 and 13102456604 confirms only two Kozak Kim outputs changed: `무고일수도있다는` and `했을시`; all g2pK outputs are unchanged.
- No new production phonology rules were added. Independent IPA/prosody review, `유사성` lexical evidence, item-level NIKL rights, C09/C10 and Ukrainian target review remain open.


**Evidence-source correction (2026-11-02):** the earlier provisional references to NIKL Q&A 335204 and 336313 were removed from the active source register because their direct pages could not be independently retrieved in this verification pass. The current active basis is NIKL Q&A 317798 (Rule §27 examples and pause caveat), 310899 (colloquial dependent noun 거), 331601 (알 수 없는[알쑤엄는]), plus the already registered 307960/327466/313481/333044 and the official Rule §27 page. Older historical mentions of 335204/336313 are superseded and are not current evidence claims.

- Native diagnostic [run 41358508325](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41358508325), artifact `13104257589`: 2,698 paired; native CER 9.1047% vs g2pK 9.2304%; exact match 53.0393% vs 53.1134%; five native abstentions and zero engine errors. Separate profile from browser.

## Final continuation record — 2026-11-02

- Engine/data/test head: `d5008af0901628c36b43d627ea52c52a22c265c0`; this ledger refresh is documentation-only.
- Source register 165 rows: 155 REVIEW_REQUIRED, 7 MANUAL_CLASSIFICATION_REQUIRED, 2 item-level licenses recorded, 1 not applicable. The unverified Q&A locator 302689 was removed; the official §14 source is used for 없어[업ː써].
- Production source-code head unchanged: `bc7b1474eecfe8df8006572abf0f07957f829647`; production lexical data now adds source-backed C09 long-vowel entries for 사람, 모르다 and 괴성 (with variants), all with provisional Ukrainian targets. No general phonology rule changed. Original g2pK untouched.
- Exact-head system verification run `41414231979` on `d5008af0901628c36b43d627ea52c52a22c265c0` was QUEUED when recorded; Python/data and browser/build outcomes are not yet verified. NIKL metadata-only inventory skipped. Local tests not run due clone DNS failure.
- Stop status: research prototype; all new source claims are scope-limited and tests added, but no release certification.


## Follow-up — 2026-11-02

- C09 now explicitly separates official dictionary vowel-length notation from contemporary Seoul/Gyeonggi surface realization. Added the abstract-reviewed Kim & Park (2019) source record; no word-specific short variants are inferred.
- Corrected stale test expectations for quoted CSV source rows, the 괴성 dictionary result locator, C06 source citation, and source-register count. Exact-head system CI run `41418730591` passed Python/data integrity and browser regression/build; NIKL metadata inventory skipped.
- Source register: 166 rows; 156 REVIEW_REQUIRED, 7 MANUAL_CLASSIFICATION_REQUIRED, 2 item-level licenses, 1 not applicable. Engine remains a research prototype; no production phonology rule or g2pK source changed.


## Follow-up — 2026-11-02 (C05)

- Added Lee (2017) as independent contextual evidence for /y, ø/ diphthongization. C05 remains partial; no global /y/→[ɥi] rule or token IPA was inferred.
- Source register: 167 rows; 157 REVIEW_REQUIRED, 7 MANUAL_CLASSIFICATION_REQUIRED, 2 item-level licenses, 1 not applicable. No production phonology rule changed and g2pK remains untouched.


## Final continuation record — 2026-11-02 (head 84e4200)

- Exact-head push/PR system verification passed Python/data integrity and browser/build; browser 1,374/1,374, zero failures/skips; production build and generated pages passed. NIKL metadata-only inventory skipped.
- Latest browser pair: run 41419733723, artifact 13129795347; exact tied 53.4272%, CER 8.0794% vs g2pK 8.2138%, paired CER CI [−0.2246, −0.0531] pp. Latest native pair: artifact 13129641115; Kozak exact 53.0393%, CER 9.0744%; g2pK exact 53.0892%, CER 9.2285%. Kozak has lower CER; g2pK a small exact point edge. Shared IPA renderer caveat remains.
- Morphology, browser, extraction and paired diagnostics passed. Optional neural inference skipped. Source register 167 rows; 157 REVIEW_REQUIRED, 7 MANUAL_CLASSIFICATION_REQUIRED, 2 item-level licenses, 1 not applicable.
- No production phonology rule changed in this follow-up; original g2pK remains untouched. Research prototype, not release-ready.


## 2026-11-03 exact-head continuation — PR #424 (`dca64251`)

| Task | Status | Evidence / acceptance criterion |
|---|---|---|
| Correct `끌다` Korean surface to `끌다` and retain first-syllable length/plain ㄷ | DONE_VERIFIED | NIKL Basic Dictionary ParaWordNo=62281 `[끌ː다]`, plus official NIKL §7 teaching material; exact-head Native/Browser/CSV tests pass. Project IPA is derived, not supplied by NIKL. |
| `끌다` IPA adjudication and Ukrainian target acceptance | PARTIAL | Independent Korean IPA and Ukrainian target review still required; canonical Ukrainian target withheld. |
| Exact §24 `굶다` application | DONE_VERIFIED | ㄻ stem + `-다` rule environment recorded; `굶기다` retained as negative control; Native/Browser parity tests pass. Rule-derived exact form, not direct lexical citation. |
| g2pK baseline isolation from Kozak-only lexical candidates | DONE_VERIFIED | Adapter guard and Python/Browser regressions pass; vendored/upstream g2pK implementation unchanged. |
| Exact-head verification | DONE_VERIFIED | Run 41628584922: 1,391 Browser tests, Python/data integrity, production build and generated-page checks PASS; g2pK integration 3.11/3.12 PASS. |
| Paired benchmark refresh | DONE_VERIFIED | UGTPHON and SIGMORPHON paired artifacts from 41628584865/41628584832 inspected; diagnostic-only caveats retained. |
| Independent Korean IPA review; NIKL item-level rights; Ukrainian target review | BLOCKED | Need external qualified reviewers, rights determination, and accepted Ukrainian target examples. |
| C12, 239 unmapped mismatches, supervised training | BLOCKED / TODO | Need exact-context primary phonetic evidence, occurrence adjudication, and independently adjudicated IPA gold. |
| Optional CharsiuG2P, ByT5, NIKL metadata inventory | DEFERRED / SKIPPED | No result claimed; run only when service/dependency/license gates are satisfied. |

Benchmark update: UGTPHON raw outputs have different denominators: Kozak n=2,698, 1,431 exact (53.0393%), CER 9.0613%; g2pK n=2,703, 1,435 exact (53.0892%), CER 9.2285%. On paired n=2,698, g2pK scored 1,433 exact (53.1134%), CER 9.2304%, versus Kozak 1,431 exact (53.0393%), CER 9.0613%; paired g2pK−Kozak deltas are +0.0741 pp exact and +0.1691 pp CER. SIGMORPHON paired (n=998), Kozak CER 14.5598% vs g2pK 14.8222%, exact 35.8717% vs 35.3353%; Kozak ahead on both paired metrics. Neither dataset is independent normative IPA gold; g2pK is still passed through the shared IPA renderer. See master handoff for confidence intervals, abstention and parity details. SIGMORPHON paired (n=998), Kozak CER 14.5598% vs g2pK 14.8222%, exact 35.8717% vs 35.3353%; Kozak ahead on both paired metrics. Neither dataset is independent normative IPA gold; g2pK is still passed through the shared IPA renderer. See master handoff for confidence intervals, abstention and parity details.


## 2026-11-03 — baseline-isolation TDD follow-up (PR #424)

| Task | Status | Evidence / acceptance |
|---|---|---|
| Exclude all Kozak research-only input kinds from Python g2pK adapter surface overrides | DONE_VERIFIED | Shared set covers `kozak-research-only` and `variant-aware-research`; test reproduces `못잃어 → 몬니러` defect before fix and passes after commit `2e6e739`. |
| Exclude research-only IPA lexical overrides from g2pK adapter | DONE_VERIFIED | Same shared predicate gates `_surface_ipa`; no provisional `mon.ni.ɾʌ` overlay on `못잃어`. |
| Preserve original g2pK 0.9.4 baseline | DONE_VERIFIED | No vendor/upstream source changes; benchmark script calls raw `G2p()` directly, not the research-aware application adapter. |
| Exact-head system verification after adapter fix | DONE_VERIFIED | Runs 41637788167 and 41637795909 PASS; Browser 1,391/1,391, Python/data integrity, production build and generated-page checks PASS. |
| g2pK integration / morphology / corpus checks | DONE_VERIFIED | Runs 41637795791, 41637795740, 41637795766, 41637795818, 41637795832, 41637795861 PASS. |
| New multi-engine rerun | PARTIAL / IN PROGRESS | Run 41637795800 not complete at handoff; prior raw-path artifact 13226589858 remains valid because the code fix only affects the separate Python application adapter. |
| Independent Korean IPA review, NIKL item-level rights, Ukrainian target review, C12 evidence, 239 mismatch occurrences, adjudicated IPA gold | BLOCKED / TODO | External review, rights evidence, exact acoustic/articulatory source, context adjudication and independent holdout labels remain absent. |

TDD evidence: test-only commit `5131e807` failed with the intended assertion `'몬니러' == '못잃어'`; minimal implementation commit `2e6e739` passes. No new dependency, phonological generalization, or parallel adapter was introduced.


## 2026-11-03 exact-eojeol sentence-context follow-up — PR #426

| Task | Status | Evidence / acceptance |
|---|---|---|
| Apply existing exact NIKL compound/Sino-Korean licenses inside complete eojeols in sentence context | DONE_VERIFIED | Python Native regressions and Browser integration tests pass on exact head `92519699`; positive forms `물가로`, `팔자걸음`, `정신병자네` and negative control `결과로` are asserted with rule trace provenance. |
| Keep licenses scoped to the exact eojeol rather than arbitrary sentence substrings | DONE_VERIFIED | Existing R002/R003/R007/R009–R016 exact-form matching was revised and covered by positive/negative regression assertions; no broad productive generalization added. |
| Source-catalog CSV integrity | DONE_VERIFIED | Added Python schema/unique-ID validation; repaired S001 locator containing commas by quoting the CSV field. |
| Browser regression and generated pages | DONE_VERIFIED | Run 41723435274, Browser regression/build job: 1,394/1,394 tests PASS; public-page build and generated-page verification PASS. |
| Python regression and data integrity | DONE_VERIFIED | Run 41723435274, Python regression/data-integrity job PASS, including source-catalog shape test. |
| Paired Native vs original g2pK diagnostic | DONE_VERIFIED | Run 41723446261 PASS. |
| External UGTPHON diagnostic; morphology consensus; research morphology smoke; test-case extraction | DONE_VERIFIED | Runs 41723446132, 41723446066, 41723445936, 41723446543 PASS. |
| Full multi-engine diagnostic and fresh blind-packet/mismatch artifacts | PARTIAL / IN PROGRESS | Run 41723446626: dependency/license checks, pinned UGTPHON and SIGMORPHON holdout fetch/validation, benchmark adapter tests, training-readiness/frozen-holdout audit, and independent reviewer-packet generation PASS; final multi-engine comparison still running at this checkpoint. |
| g2pK 0.9.4 original engine and vendored upstream source | DONE_VERIFIED | Vendor and adapter source unchanged by this follow-up; baseline isolation remains intact. |
| Independent Korean IPA gold, item-level NIKL rights, Ukrainian target review | BLOCKED | Requires qualified independent adjudication, rights determination and accepted target review; no synthetic gold substituted. |
| Remaining unmapped mismatches / C12 and supervised training | BLOCKED / TODO | Requires exact-context primary evidence, occurrence adjudication and independently adjudicated IPA gold. |
| Hanja/RR research modes and regional/style variation | DEFERRED | Not changed in this Kozak-only phonology follow-up; keep explicitly separate from core transcription claims. |

Verification note: an earlier intermediate head reported 1,395 Browser tests; the final documented head `92519699` has 1,394 tests because the redundant sentence-context Browser duplicate was removed after equivalent Native coverage and a dedicated Browser test path were already present. The final CI count, not the intermediate count, is authoritative. No merge or release.


Final review (2026-11-03): self-review (no subagent tool available). Reviewed the complete 29-commit PR #426 delta, with focused inspection of exact eojeol license generation/application, Python trace provenance, Browser lexical license inventory, CSV parser/schema validation, and the g2pK adapter boundary. No Critical or Important code defect identified in the reviewed scope. Review limitation: this is author self-review, not an independent fresh-context review; human review remains appropriate before merge. The only external baseline source file `src/vendor/g2pk/g2p-browser.ts` is byte-identical to `main`; the project-owned Python adapter differs only to exclude Kozak research-only lexical overlays from the g2pK comparison path. Multi-engine benchmark run 41725895705 remains in progress and is not accepted as verified evidence.

## 2026-11-04 — exact-head evidence and TDD phrase-boundary continuation

- Applied the integrated Superpowers/Matt Pocock/Ponytail methodology without copying those repositories wholesale: inspected the red/green boundary in the existing R013 tests, added exact phrase-boundary positives and compact/punctuation negatives, and kept the change restricted to the Kozak Kim IPA rule adapter.
- The source rule is NIKL §27. Q&A 310899 supports the dependent-noun analysis of colloquial `거`; Q&A 317798 documents the §27 rule and its pause caveat. The implementation only licenses exact adjacent eojeol pairs `줄 것` and `많을 거`; it does not infer missing spaces in `해줄것` or `많을거같이`.
- Python phrase-license lookup is now index-scoped to the exact adjacent word boundary, matching the Browser phrase map rather than accepting a syllable pair elsewhere in the sentence. Tests assert the license context and negative controls.
- Baseline run 41797276965 / artifact 13306613436 passed all 17 steps, including queue cmp, same-occurrence Browser, 2,703 surface/2,698 IPA parity, and SIGMORPHON. That run predates the new phrase code; the phrase extension remains CI-pending.
- No original g2pK source, adapter, or baseline data changed.

## 2026-11-04 — R013 phrase license evidence and verification

- Source basis: NIKL Standard Pronunciation Rule 27 (connected adnominal -(으)ㄹ + ㄱ/ㄷ/ㅂ/ㅅ/ㅈ fortition; pausing blocks it); official Q&A 310899 confirms colloquial `거` is a dependent noun equivalent to `것`.
- Implementation: exact adjacent eojeol pair licenses `줄 것` and `많을 거`; Python phrase mode records exact pair index and trace context; Browser uses the same pair map. No hidden-space reconstruction. Browser punctuation and compact no-space forms are negative controls.
- Phrase mode is a connected-speech assumption, not pause detection. No acoustic IPA claim is made.
- Exact-head e29f756f System Verify [41806844422] PASS (Python regression/data integrity, Browser 1,395/1,395, Vite build); Browser G2P [41806844476], paired Native/g2pK [41806844324], UGTPHON [41806844305], morphology consensus [41806844379], extraction [41806844316], and morphology smoke [41806844503] PASS.
- Multi-engine run [41806844311] was still in comparison at the checkpoint; do not mark it pass. Last completed full comparison is [41797276965] / artifact [13306613436].
- Method: red-green tests, exact eojeol boundary modeling, explicit negative controls, and verification-before-completion. No wholesale copying from Superpowers, Matt Pocock Skills, or Ponytail; existing integrated phonetic-engineering skill remains canonical.


## 2026-11-04 — exact-head verification and discrepancy benchmark refresh

**Verified branch head:** `9803eef502ea655319954520b984fe33049ffe8e` (PR #426; code/test tree includes the exact R013 connected-phrase implementation). This supersedes the earlier checkpoint that described the current multi-engine rerun as still in progress.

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
| R013 `-ㄹ게` license must remain inside the exact eligible occurrence | DONE_VERIFIED | Red failure 41841891363; occurrence-indexed fix 3358b814; Python and Browser full verification on current head `4fa02996aca22926902b1954c93a19037f0160f6`, System Verify 41843473006 PASS, Browser 1,396/1,396. Independent Korean morphology/IPA review remains open. |
| R013 explicit phrase pair licenses `줄 것` / `많을 거` | DONE_VERIFIED for software behavior | Exact adjacent-eojeol matching, Python phrase mode, Browser parity, positive and compact/punctuation negative controls; System Verify 41843473006 PASS on current head. Linguistic pause/cohesion remains conditional because the text API has no pause annotation. |
| Multi-engine benchmark on the R013 occurrence-scope fix | PARTIAL / IN_PROGRESS | Current-head run 41843472619: multi-engine comparison, mismatch-queue export, same-occurrence Browser run and runtime parity completed; SIGMORPHON lexical-gold portfolio step 17 remains in progress, artifact upload pending. ByT5 and CharsiuG2P inference explicitly SKIPPED. |
| Independent Korean IPA / Ukrainian target review | BLOCKED | Human reviewers and adjudication still absent. |
| C12 acoustic interpretation and NIKL item-level rights | BLOCKED | Source audio/metadata and item-specific rights evidence remain unavailable. |

No g2pK source, dependency pin, or vendor blob was modified. PR #426 remains Draft/open, stacked on PR #425. No merge, release, deployment, force-push or branch deletion. Readiness remains research prototype, not research-certified or release-ready.


## 2026-11-04 — R013 phrase-mode same-eojeol license regression

**Current verified code/test head:** `02a72da6534b110d63810c497a6b7fba9b790a3e`.

A fresh caller-path review found that the Python R013 license collector and application gate treated phrase mode as phrase-only: exact same-eojeol licenses were collected/applied only for `same_word` and `morpheme`, even though phrase mode should extend eligible boundaries rather than suppress valid within-eojeol rules.

- RED test commit `873a8e980acc5e4a16d5c0d2c34afe8999f0fc6c`, System Verify [41848156604](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41848156604): the new test `test_r013_same_eojeol_license_is_retained_when_phrase_mode_is_enabled` failed as expected; `보일거라 생각한다` remained plain instead of licensed `보일꺼라`.
- An initial partial implementation still failed because `word_exact_pair_contexts` retained the same_word/morpheme-only gate. The final fix added phrase mode to the exact word-context gate and kept the license collector scoped to supported modes.
- Final System Verify [41849672939](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41849672939) PASS on `02a72da6534b110d63810c497a6b7fba9b790a3e`: Python **652 passed**, Browser **1,396/1,396**, production build and generated-page checks PASS.
- The Browser already applied exact same-eojeol rules in sentence context; no Browser production change was needed. The Python phrase mode now matches that behavior while retaining exact pair/occurrence constraints.

This is a software-behavior correction, not evidence that all C08 morphology or phrase prosody is solved. NIKL §27 pause conditions remain unobservable from plain text, and independent Korean IPA review remains outstanding.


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


## 2026-11-04 exact-head ledger — `e2131ad93dd58049aa68ccf1b88563acfe185ef5`

| Work item | Status | Evidence / acceptance |
|---|---|---|
| Python regression, source/data integrity, browser regression and production build | DONE_VERIFIED | System Verify 41872601794; Browser 1,396/1,396; Python command and build/generated-page checks passed. |
| Python/Browser surface + raw IPA parity | DONE_VERIFIED for pinned UGTPHON split | Run 41872601963 artifact 13347030495: 2,703/2,703 surface identical; 2,698/2,698 scored IPA identical; five shared abstentions. Broader profiles/splits remain outside this claim. |
| Kozak Kim vs original g2pK diagnostic | DONE_VERIFIED as a paired diagnostic | Same artifact: UGTPHON paired n=2,698; SIGMORPHON paired n=998; lower Kozak CER on both, higher exact rate only on SIGMORPHON. No universal/normative accuracy claim. |
| NIKL listed-rule and interaction coverage | PARTIAL | Exact listed examples and multiple interactions are regression-locked; the engine is not a full morphological parser and unknown morphology remains fail-closed. |
| IPA profile contract / phonemic-vs-phonetic representation | PARTIAL | Broad profile IDs and levels match across runtimes; profile remains unadjudicated, and no shared structured segment/feature/boundary object or approved target-adapter gate exists. |
| C12 [kx]/[kç] residual | BLOCKED for production change | 37 text/IPA rows, 29 tokens; no linked audio/speaker data; cited acoustic study lacks /ɯ,j/ context and [kx]/[kç] target notation. Need original recordings, annotation protocol, two independent Korean IPA reviews. |
| 36-row unmapped Broad queue | PARTIAL / evidence-limited | Current generated and tracked queue share the same 36 occurrence IDs; every row remains unadjudicated and no-change pending evidence. |
| Neural teacher / CharsiuG2P / ByT5 | DEFERRED / SKIPPED | Inference and pairing jobs skipped. Training audit reports zero independently adjudicated IPA additions and no holdout IPA gold. |
| Names, loans, Hanja contextual readings, regional/style variation | TODO / PARTIAL | Existing separate side layers and lexical cases do not constitute broad contextual core-G2P coverage. Require sourced, balanced evaluation sets and independent review. |
| Independent Ukrainian target review and NIKL item-level reuse rights | BLOCKED | No reviewed target gold; item-level KOGL/reuse marks remain unchecked for multiple NIKL entries. |
| Release gate | BLOCKED | Research prototype only; independent Korean IPA holdout, Ukrainian target review, complete rights audit, and final deployment gates remain unmet. |

No production phonology change was justified by the latest benchmark-only run. Keep the original g2pK baseline unchanged.


### Additional paired-discordance review — 2026-11-04

| Work item | Status | Evidence / acceptance |
|---|---|---|
| Explain g2pK-only exact wins on UGTPHON | DONE_VERIFIED as diagnostic categorization | All 4 g2pK-only exact occurrences are repeated `없는`; Kozak-only exact cases are `못잃어` and `인기`; 5 Kozak abstentions remain explicit. No general phonological conclusion from repeated rows. |
| SIGMORPHON Kozak-only exact wins | DONE_VERIFIED as diagnostic categorization | Five: `값어치`, `놓치다`, `많다`, `맛없다`, `인기`; no g2pK-only exact among 998 paired occurrences. |
| SIGMORPHON `중심닮음` R002 abstention | BLOCKED for production license | Wiktionary secondary source suggests `중심 + 닮- + -음`, but identifies a North Korean mathematical term; its IPA matches the SIGMORPHON gold and is not independent. Need independent Korean expert and suitable standard-language evidence. Source is registered research-only; no production lexical row added. |
| Kiwi/MeCab morphology consensus | DEFERRED / diagnostic only | 80.5978% exact boundary-set agreement on 1,907 words; 94.0092% observed rule-event boundary agreement; 24 phrase boundaries withheld; no gold-score improvement. Do not switch production to analyzer consensus. |


## 2026-11-05 — case-family triage and exact-head verification refresh

The 236-row inventory has been reviewed by occurrence identity, source context, disposition, IPA edit signature and provenance. The lenis `ɕ→s` stratum contains 184 operations across 183 occurrence rows / 110 tokens; 182 rows lack an individual disposition and one is ABSTAIN. The fortis `ɕ͈→s͈` stratum contains 24 operations across 24 occurrence rows / 17 tokens; 23 lack an individual disposition and one is ABSTAIN. The remaining 46 operations span 22 heterogeneous signatures. The 22 ABSTAIN rows all carry `UNMAPPED_FRAGMENT_AND_NO_INDEPENDENT_IPA_GOLD`, spanning 18 tokens and 15 source rows. Occurrence 1140 (`출산`) remains provisional RETAIN because the existing R012 / NIKL §26 license is source-backed; independent review is pending. Repeated observations are not independent evidence.

PR #436 exact-head verification at `169e008bd0aabee34efe05385bcc5f6179f4cc70`: Python 3.11/3.12/3.13, Browser regression/build, wheel install, teacher audit, web, paired UGTPHON, pinned UGTPHON, morphology consensus, corpus generation, external UGTPHON IPA, artifact generation and exhaustive test-case extraction passed. The multi-engine IPA comparison remains in progress. CharsiuG2P, ByT5 and official NIKL metadata-only checks were skipped, not passed. Local pytest/npm were not run. See the current 236-candidate review note for artifact IDs and interpretation.

The workflow reference comparison is in `docs/ENGINEERING-WORKFLOW-REFERENCE-AUDIT-2026-11-05.md`; it adopts requirements clarification, TDD, systematic debugging, exact-head verification and small composable procedures without copying third-party code or duplicating the project's research framework.


## 2026-11-06 — 236-case engine integration verification refresh

The current 236-case integration is now reflected in the dedicated implementation ledger and acceptance gates. The 236 rows are occurrences, not rules: 14/15 source-confirmed occurrences have runtime coverage, five by existing exact licenses and nine by new exact licenses; `머리속에` remains blocked for a separate spelling/semantic-normalization feature. The 181 profile-convention cases and 40 evidence-limited cases were not promoted into production rules.

The generated unmapped-Broad diagnostic queue was refreshed from 32 to 26 rows after six exact rule-confirmed occurrences gained runtime coverage. The 236-row adjudication ledger is unchanged. The exact `그놈의` comparator mismatch remains visible because corpus text is not speaker-level IPA gold; the engine uses the NIKL principal reading and offers its licensed alternate.

Exact-head CI on `59e31ac63467280d345ee95533854b61608059f6`: Verify, Python/browser regression, build, browser G2P, web/Python version matrix, wheel install, teacher audit, master artifacts, exhaustive extraction, external UGTPHON, paired native/g2pk, morphology consensus and adapter smoke passed. Multi-engine comparison remained in progress; official NIKL metadata and neural inference were skipped. See the handoff addendum for run links and precise scope.
