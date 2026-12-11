# Inline Native/Narrow tables — 2026-12-10 (DONE_VERIFIED; awaiting PR merge)

- **Published base:** `main` at `ccc8567c58c826ac91bf4b9da1a13a21edcbf53f` (PR #562 merged).
- **Continuation branch:** `docs/methodology-inline-tables-tdd-2026-12-10`.
- **Current implementation head before this handoff update:** `c17197493388fbf474def2b9a796080b0711255b`.
- **PR:** [#563](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/563), open, ready for review after exact-head checks.
- **Public method:** `system.html` now has 15 ordered sections, five TOC groups and 15 in-page links. Expandable inline reference sections contain 80 Native data rows (initials, vowels, codas, Ukrainian phonetic distinctions) and 136 Narrow v36 data rows (initials, vowels, codas, selected narrow phones and candidates). Markdown copies remain printable appendices; CSV/JSON remain runtime sources of truth.
- **Accessibility:** native `details/summary` disclosures have a 44px minimum touch target, visible keyboard focus, and constrained table layout. The rendered review previously caught a 28px summary at tablet width; CSS was corrected and the subsequent exact-head rendered review passed.
- **Bibliography correction:** the publisher page for “우크라이나 중급 학습자의 한국어 단순모음 발음분석” explicitly lists DOI `10.25022/RSKLE.2021.14.113`, 2021-02, issue 14, pp. 133–168 and the printed English title spelling “Ukraninian”. The repository source register and methodology now use `.113`, mark the publisher spelling [sic], and record the Korean title. Undermind workspace metadata still returns `.133`; the publisher page is the bibliographic authority. Publisher record: https://scholar.kyobobook.co.kr/article/detail/4010028143470.
- **TDD:** inline-table tests were observed RED before the page implementation (14 rather than 15 sections/links, and absent table blocks). The DOI consistency test was observed RED against the old `.133` record. Both were corrected, then rerun.
- **Exact-head CI for implementation/CSS head `c17197493388fbf474def2b9a796080b0711255b`:**
  - Push Verify [48662016909](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48662016909) — PASS: Python regression/data integrity, Browser regression/build, clean wheel. NIKL metadata-only inventory — SKIPPED by policy.
  - PR Verify [48662024926](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48662024926) — PASS: Python, Browser, clean wheel. NIKL metadata-only inventory — SKIPPED by policy.
  - Tests matrix [48662024966](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48662024966) — PASS: Python 3.11/3.12/3.13, Browser, teacher-corpus audit and clean wheel.
  - Editorial rendered review [48662024990](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48662024990) — PASS: desktop, laptop, tablet, 390px mobile and 320px narrow mobile.
  - Browser G2P integration [48662024923](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48662024923) — PASS.
  - Master/research artifacts [48662024921](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48662024921) — PASS.
  - Exhaustive test-case extraction [48662025012](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48662025012) — PASS.
  - Multi-engine diagnostic benchmark [48662024964](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48662024964) — PASS; auxiliary comparative models skipped by workflow policy.
- **Review:** no GitHub review submissions or inline threads existed at inspection. Author self-review was performed against the 8-file diff; no runtime or data changes were introduced.
- **Scope:** no pronunciation rules, IPA profiles, target mapping values, production allowlist, deployment settings or license decisions changed. Narrow v36 remains `target_compatible=false`; no measured Ukrainian target-accuracy claim is made.
- **Publication:** PR #562 is live on GitHub Pages. The inline-table follow-up is not public until PR #563 merges. The repository remains a research prototype, not production-certified.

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

# Current audit update — exhaustive IPA target parity (2026-12-10)

## Task ledger

| Task | Status | Evidence |
|---|---|---|
| Reuse existing exhaustive IPA input inventory | DONE_VERIFIED | Extended canonical `tests/ipa-cross-runtime-parity.test.mjs` inventory of 36,811 unique inputs; no duplicate harness retained. |
| Native/shared Python↔Browser parity | DONE_VERIFIED | Same 36,811 cases compared against Python shared/default renderer. |
| Narrow v36 Python↔Browser parity | DONE_VERIFIED | Same 36,811 cases compared against Python profile overlay renderer. |
| Mapping trace/provenance parity | DONE_VERIFIED | Text, status, reason, tokenization, mapping ID/status, scope, source reference, notes and mapping source compared per input. |
| Strict provisional withholding | DONE_VERIFIED | Every provisional candidate is rechecked without opt-in; both runtimes must withhold accepted text and retain matching candidate/reason. |
| Full exact-head CI | DONE_VERIFIED | Push Verify [48625242505](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48625242505), Tests [48625254942](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48625254942), PR Verify [48625254962](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48625254962), extraction [48625254983](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48625254983), artifacts [48625254999](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48625254999), optional g2pK [48625254922](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48625254922), visual review [48625254925](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48625254925) all PASS. Browser 1,846/1,846; Python 3.11/3.12/3.13 PASS. NIKL metadata-only inventory SKIPPED by policy. |

## Scope boundary

This is deterministic software parity over the repository's declared finite IPA test inventory. It does not prove that the source IPA is correct, that Ukrainian practical spellings are linguistically optimal, or that Narrow v36 is production-compatible. No runtime mappings or target registries were changed.

**Branch / PR:** `test/exhaustive-python-browser-ipa-target-parity-2026-12-10`, [#559](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/559), exact code/test head `67e7d1299d351cc078074a99dddcbde7884a06de`. PR was merged into `main` as `727ba6571e6f92f267e09949da0d95280192479f`.


---

# Current audit update — Native and Narrow correspondence tables (2026-12-10; exact PR-head CI verified)

## Task ledger

| Task | Status | Evidence |
|---|---|---|
| Inspect current Native/Narrow runtime and target registries | DONE_VERIFIED | Read current `phonology.py`, `ipa.py`, canonical correspondence CSV, shared IPA overrides, and Narrow v36 overlay. |
| Publish complete Native table | DONE_VERIFIED | `docs/CLIPPYFIRST-NATIVE-KOREAN-UKRAINIAN-TABLE.md`: 19 onsets, 21 vowels, 27 non-empty codas, context voicing and IPA target distinctions. |
| Publish complete Narrow v36 table | DONE_VERIFIED | `docs/CLIPPYFIRST-NARROW-V36-KOREAN-UKRAINIAN-TABLE.md`: all Hangul components, narrow phones, ㅎ allophones, sequence mappings and candidate-only variants. |
| Explain syllable composition | DONE_VERIFIED | Documents 19×21×28 = 11,172 modern Hangul blocks as a compositional system, not 11,172 unrelated substitutions. |
| Link user-facing methodology and indexes | DONE_VERIFIED | `system.html`, user guide, docs index and root README link both profile tables. |
| Reconcile current project acceptance policy | DONE_VERIFIED | Acceptance gates, roadmap and target-layer contract no longer make external review a prerequisite for this task. |
| Exact-head final CI | DONE_VERIFIED | On PR head `11ffdad64c7c7c96b82beb36067d738622352607`, Verify [48573746192](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48573746192) and five companion workflows [48573745862](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48573745862), [48573745990](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48573745990), [48573745982](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48573745982), [48573746059](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48573746059), [48573745998](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48573745998) all completed successfully. Verify Python regression/data integrity, clean wheel, and Browser regression/build jobs PASS; NIKL metadata-only inventory SKIPPED by policy. |

## Source alignment

- Shared/default target map: 53 IPA overrides (47 model-selected, 6 provisional).
- Narrow v36 overlay: 111 rows (83 model-selected, 28 provisional).
- Selected Narrow inventory: 57 phones/sequences, covered by 28 Narrow-specific overrides plus 29 inherited shared correspondences.
- The Native and Narrow mappings remain separate. Narrow-specific choices do not rewrite Native.
- `model-selected` is an authored project mapping decision; `provisional` remains candidate-only. The tables state the approximated feature and the information that Ukrainian practical spelling loses.

## Verification

- Tests workflow [48571547768](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48571547768): PASS — 1,846 Node tests, Python 3.11/3.12/3.13, clean wheel and teacher-corpus audit.
- System Verify [48571548016](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48571548016): PASS — Python regression/data integrity, Browser regression/build and clean wheel. NIKL metadata-only inventory SKIPPED by policy.
- Browser G2P [48571547906](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48571547906): PASS.
- Master table / research artifacts [48571547812](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48571547812): PASS.
- Editorial desktop/tablet/mobile review [48571548651](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48571548651): PASS.
- Verify run [48571918852](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48571918852) exposed two obsolete wording assertions in `tests/kozak-kim-methodology-contract.test.mjs`; they were updated to assert the current policy and complete table links. Exact PR-head rerun on `11ffdad` passed in Verify [48573746192](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48573746192); see the task ledger above for all six successful workflows.

## Branch and PR

- Base: `main` at `16443d098785e4090a19c194957759b30258deab`.
- Branch: `docs/native-narrow-complete-correspondence-tables-2026-12-10`.
- PR [#558](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/558) is being integrated after #559.
- Runtime code and source CSV registries were not modified.

**Current status:** the two correspondence systems and public navigation are documented; exact PR-head CI passed on `11ffdad`. The current branch head `e4f2bdbfaf0a9390df4ede14d33d335d06a2ca0c` adds only handoff/audit record corrections and has not been represented as a fresh code/test run. PR #560 carries the correspondence-table changes on top of merged parity PR #559; Pages publication awaits #560 merge and deployment.


---


# Historical audit snapshot — public methodology and evidence reconciliation (2026-12-10; superseded by the correspondence-table audit above)

## Task ledger

| Task | Status | Evidence / acceptance |
|---|---|---|
| Replace research-heavy public methodology | DONE_VERIFIED | `system.html` now has six user-oriented sections, four compact navigation groups and a clear IPA-first example. |
| Align user guide with the current UI | DONE_VERIFIED | g2pK, Native broad v2, Narrow v36, Strict/Soft, fallback markers and research-candidate status are documented. |
| Reconcile Ukrainian target status | DONE_VERIFIED | `docs/ukrainian-target-layer.md` records 53 shared/default overrides (47 model-selected, 6 provisional) and 111 Narrow rows (83 model-selected, 28 provisional), with explicit production and evidence boundaries. |
| Preserve technical evidence outside the user page | DONE_VERIFIED | `docs/methodology.md` is labelled a research archive; benchmark, source, rule and corpus records remain intact and linked. |
| Update canonical documentation navigation and status | DONE_VERIFIED | README, docs index, repository structure, roadmap, master directive, acceptance gates and user guide now point to the current method and target contract. |
| Update executable documentation/UX contracts | DONE_VERIFIED | Node/browser test contracts and rendered-review script now expect the six-section methodology rather than the retired 25-link research page. |
| Independent Korean Narrow IPA/audio adjudication | BLOCKED | No independently adjudicated Narrow IPA/audio gold set; acceptance criterion remains speaker-/dialect-/style-matched reviewed evidence. |
| Independent Ukrainian target evaluation | BLOCKED | No versioned Ukrainian target gold set or blind native-reader adjudication; cannot claim accuracy/naturalness certification. |
| Production certification of Narrow v36 | DEFERRED / BLOCKED | `target_compatible=false`; production profile allowlist empty until linguistic acceptance gates are satisfied. |

## Current technical truth

- Browser paths: practical g2pK and detailed ClippyFirst Native broad v2 / Narrow v36.
- Active morphology modes: Strict and Soft. Super-soft and practical legacy values are not current modes.
- Pipeline: Korean orthography → supported structural/morphological analysis → Korean surface IPA → IPA target adapter → Ukrainian practical orthography.
- The Narrow v36 Browser interface may expose an IPA-derived Ukrainian research candidate. Python accepted `ukrainian_orthography` remains withheld for Narrow; candidate output and production-compatible output are not interchangeable.
- Finite renderer closure and 36,811-input Python/Browser parity are software evidence only, not phonetic gold or Ukrainian target validation.

## Verification checkpoint

The exact-head CI checkpoint on `9e37bfaaf6dd52ea0e946a459743c158aafe7cef` passed: Node tests 1,846/1,846; Python regression/data-integrity and clean-wheel jobs; Python 3.11, 3.12 and 3.13 test jobs; Browser regression/build; rendered desktop/tablet/mobile review; and master-table/research-artifact generation. The metadata-only NIKL inventory job was skipped by policy, not passed. The Pages deployment for this exact head was still running at the time this checkpoint was written; final live-smoke evidence is recorded in the latest handoff when available.

Open research PRs were not merged as part of a documentation task: #556 contains an older 105-row Narrow adapter snapshot while main has the expanded 111-row adapter; #532 and #522 remain separate draft research work. No branch was force-pushed, deleted or merged blindly.

**Readiness:** the public methodology and software implementation are research-ready; the repository remains a software-verified research prototype, not independently linguistically certified or production-release-ready.

---

## Historical v34 continuation — primary nucleus-conditioned vowel-quality rules (2026-12-02)

## Current status correction — 2026-12-02

Starting HEAD: e518e52f687ae9bb81dc360b7eca9702bdbb2c01; pre-final-audit HEAD: 9d13c1fc8069568802a7408d5cc9d574e23afe9e on feat/narrow-primary-epsilon-oe-reference-rules-v34-2026-12-02.
Default branch: main at 1f5784c5c026df94ebc6e8e116b9aff18b4bf149; PR #527 remains Draft/Open/Unmerged, with no review threads. At the comparison of 9d13c1fc, the branch was 1,909 commits ahead and 2 behind. The two newer main commits add a separate smaller Extended IPA module/UI test; the PR branch already has a richer implementation and its own test. No blind merge/cherry-pick was made.
Verification: System Verify [46902261075](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46902261075) PASS (Python regression/data integrity, Browser regression/build including new candidate-only assertions, clean wheel); paired Narrow Exact/CER [46902261065](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46902261065) PASS. Standard-vs-Extended artifact [15613715074](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46893746818) uploaded and inspected; Broad is identical by contract, and Extended Narrow remains a separate research layer.
Multi-engine matrix: run [46889211871](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46889211871) completed all 25 main-job steps on ancestor d29904c8; aggregate artifact 15611134507 was downloaded and inspected (ZIP SHA-256 21fd6ec45525f0344fce9c4c5dbd510ce27b296f99ee28c66b8db22d834ca973). Changes d29904c8..e518e52f are documentation-only; e518e52f..39f56bff adds Browser test assertions only; d864640f and 9d13c1fc are documentation/research-only. Runtime and benchmark inputs are unchanged. Ancestor rerun [46893746818](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46893746818) on e518e52f completed all 29 Python-job steps and uploaded aggregate artifact 15617906090. Its manifest and all non-runtime multi-engine metrics match run 46889211871; only latency measurements differ. Duplicate run 46902260846 was cancelled before job allocation by PR concurrency, not a benchmark failure.

| Track | Native Broad Exact | Native Broad CER | Highest Broad Exact engine |
|---|---:|---:|---|
| UGTPHON | 52.6277% | 9.0217% | g2pk 53.0892% |
| SIGMORPHON | 39.7796% | 13.1929% | Native Broad 39.7796% |
| Seoul phonemic IPA | 14.8033% | 39.8430% | KoG2P 21.2000% |
| K-SPAN Modern | 10.8652% | 27.7790% | KoG2P 25.0000% |
| K-SPAN Conservative | 7.5529% | 27.4537% | KoG2P 18.8000% |
| IPA-Dict Korean | 41.2651% | 9.9335% | Native Broad 41.2651% |

K-SPAN's 22,843 parallel key/WorldBet differences remain WARN (Modern 13,078; Conservative 9,765). Seoul is phonemic; K-SPAN is lexical surface-phonetic; IPA-Dict shares Wiktionary lineage with SIGMORPHON. These are Native Broad profile scores (clippyfirst-korean-broad-v1), not Narrow v34 scores; they measure corpus-reference agreement, not acoustic accuracy. CharsiuG2P, ByT5 and metadata-only NIKL jobs were skipped by policy, not passed.

### Current task ledger

| Task | Status | Evidence / acceptance |
|---|---|---|
| v34 primary vowel rules and Python/Browser parity | DONE_VERIFIED | Exact-head System Verify 46902261075 PASS; clean-wheel and new Browser assertions included |
| Narrow primary Exact/CER and diagnostics | DONE_VERIFIED | Run 46902261065 PASS; schema-v6 report and validators |
| h allophone context rules | DONE_VERIFIED | Existing tests cover intervocalic [ɦ]/[ʝ]/[ɣ]/[β], word-initial [ç]/[x]/[ɸʷ]/[h], post-nasal candidates and ㄹ interaction |
| Aspirated velar x/ç spellings | DONE_VERIFIED as candidate-only | Existing tests keep kʰ primary and kx/cç/kç variants unselected |
| Six-track, ten-engine comparison | DONE_VERIFIED | Run 46889211871 all 25 steps PASS; aggregate artifact inspected |
| Exact-doc-head multi-engine rerun | DONE_VERIFIED | Run 46893746818 success; aggregate artifact 15617906090; non-runtime metrics match 46889211871 |
| Mismatch export and tracked-queue comparison | DONE_VERIFIED | 1,280 rows generated; 25 unmapped occurrences / 44 fragments; zero context misses; tracked queue unchanged |
| Exhaustive row-level mismatch adjudication | PARTIAL / EVIDENCE-LIMITED | Token-level CSV/reviewer packets intentionally CI-temp-only; full row-level review not retained in artifact |
| Independent speaker-/dialect-/style-matched Narrow gold | BLOCKED / evidence-limited | Requires licensed matched audio or qualified independent IPA adjudication |
| K-SPAN key/WorldBet reconciliation | BLOCKED / WARN | 22,843 source-field differences; retain source fields and resolve provenance/semantics before any normalization |
| Ukrainian target adaptation and release promotion | DEFERRED | Requires separate adjudicated target references and target-layer acceptance |

### h and aspiration decision record

- Same-word medial /h/ after a preceding open syllable follows the vowel-conditioned voiced series: [ʝ] before /i,j/, [ɣ] before /ɯ/, [β] before /o,u/, and [ɦ] in the remaining licensed contexts. This is contextual, not a global h-to-ɦ rewrite.
- Word-initial /h/ is separate: [ç] before /i,j/, [x] before /ɯ/, [ɸʷ] before /o,u/, otherwise [h].
- After nasal coda sonorants, [ɦ]/[ʝ] voicing and deletion remain unselected candidates. Kang & Lee (2019, DOI 10.17290/jlsk.2019..84.175) report dialect-conditioned weakening/deletion; Um (2014, DOI 10.17959/sppm.2014.20.3.357) finds that the preceding sonorant may shorten even when /h/ is not acoustically manifested. Coda ㄹ + ㅎ is a separate interaction.
- For aspirated velars, kʰ remains primary. kx, cç and kç are alternative candidate spellings only; no global conversion of the aspiration mark ʰ is permitted.

Readiness: still a research-stage partial prototype, not release-ready or independently research-certified. The exact-head software gates and completed multi-engine matrix are verified; independent acoustic IPA gold, K-SPAN source reconciliation and Ukrainian target validation remain open.

**Branch:** `feat/narrow-primary-epsilon-oe-reference-rules-v34-2026-12-02`  
**Parent:** PR #526 head `733f486984916baea6f9987036f4cb409d865746` (itself stacked on PR #525). This is a follow-up stack; it does not change `main`, merge PRs, or alter the release state.  
**Implementation commits:** `c8e9519e` (Python primary), `5ed024b9` (Browser primary), `72dac425` (profile registry), `cb652f66` (Python tests), `f7f9aa40` (Browser tests), `31ee4eb5` (benchmark contract).

### Owner decision and implementation

The owner explicitly selected the reference-profile convention as the Narrow primary for the two unresolved nucleus classes:

- `ㅐ/ㅒ/ㅙ → [ɛ̝]` (replacing the former primary [ɛ]); source-nucleus-scoped, not a global IPA character replacement.
- `ㅚ → [ø̞]` (replacing the former primary [ø]); source-nucleus-scoped, not a global IPA character replacement.

Python `nucleus_ipa()` and Browser `narrowSyllable()` now apply these targets at the nucleus boundary. Narrow profile version is v34. Broad and Phonemic layers remain unchanged; the IPA output remains research-only and is not promoted as Ukrainian target input.

### Benchmark treatment

Strict primary Exact/CER remains unchanged in meaning: it scores exactly one selected primary string and does not accept variants. The incomplete cross-corpus reference annotations are handled in the separate set-valued candidate-oracle diagnostic:

- [ɛ] remains an unselected, nucleus-scoped reference-convention alternative for ㅐ/ㅒ/ㅙ.
- [e̞] remains an unselected, nucleus-scoped reference-convention alternative for ㅚ.
- A gold match to either alternative is counted under `reference_convention_only_matches`, not under primary Exact and not as a source-backed phonetic variant.
- A separate `reference_convention_tolerant` Exact/CER view accepts either the selected primary or these explicitly tagged alternatives. It is distinct from strict primary Exact/CER and the broader all-variant candidate oracle; its score must always be labelled reference-convention-tolerant.
- The benchmark report records the selected primary and accepted diagnostic alternative explicitly. Candidate-oracle recall/minimum CER remains diagnostic-only and must not be reported as strict accuracy.

This preserves the distinction between the engine's deterministic profile decision and a reference corpus that does not encode the same level or convention. It does not rewrite gold labels or infer acoustic truth from spelling.

### Evidence and limits

The paired reference audit found UGTPHON [ɛ̝] for 466/467 observed ㅐ-series nuclei and [ø̞] for 53/53 ㅚ nuclei; SIGMORPHON instead records [ɛ] for 22/22 ㅐ-series nuclei and [e̞] for 23/23 ㅚ nuclei. These are corpus annotation distributions, not independent matched-acoustic measurements. The selected v34 primary is an explicit project profile decision, not a claim of universal Seoul phonetics.

### Historical v34 task ledger (superseded by the current status correction above)

| Task | Status | Evidence / acceptance |
|---|---|---|
| Python nucleus-conditioned primary rules | PARTIAL pending CI | Code updated; exact-head Python regression and data-integrity workflow must pass |
| Browser nucleus-conditioned primary rules | PARTIAL pending CI | Code updated; Browser parity/profile tests and production build must pass |
| Reference-convention alternatives | PARTIAL pending CI | Explicit [ɛ]/[e̞] alternatives emitted with candidate-only provenance; benchmark oracle test added |
| Strict primary scoring contract | PARTIAL pending CI | Strict scorer remains single-primary; tolerant scoring is a separate additional view |
| Python/Browser parity | TODO pending CI | Same expected outputs for 대/얘/왜/외 and trace rule IDs required |
| Narrow paired benchmark | TODO pending CI | Rerun v34 strict primary Exact/CER, reference-convention-tolerant Exact/CER, and general candidate-oracle diagnostics |
| Updated generated report/artifact | TODO pending CI | Exact-head workflow must generate and validate strict, reference-convention-tolerant, and candidate-oracle metrics |
| Reference-convention-tolerant Exact/CER | PARTIAL pending CI | Accepts only the selected primary plus explicit nucleus-scoped [ɛ]/[e̞] conventions; separate from strict primary accuracy |
| Acoustic universality claim | DEFERRED | No speaker-/dialect-/style-matched acoustic gold; profile choice is not a universal phonetic claim |

### Historical verification boundary (superseded)

The former pending-CI statement is superseded by the current status correction at the top of this audit. No local clone or local pytest/npm execution is claimed; the cited GitHub Actions runs are the actual verification evidence.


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

## Benchmark acceptance correction — literal primary-output parity (2026-12-01)

The binding project requirement is exact equality between the engine's one deterministic primary Narrow output and one designated canonical reference. Secondary variants and multi-reference sets must never rescue the headline score; gold-informed oracle matching is forbidden. Headline CER likewise uses only the primary output. Normalization is NFC only: no trimming, syllable-dot removal, tie-bar removal, diacritic/length/tone loss, or `g`/`ɡ` conflation.

**Implemented and verified:** primary Narrow run [46603399715](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46603399715), artifact `15465440360`, report schema 5, tested branch head `1f9c931af47db8565f6826eb35d527f69bf20016`; runtime code unchanged from `86e18a0496eaf5de734f14cc7c44da7f1ab789ac`.

| Dataset | Scored | Primary Exact | Primary CER | Candidate-oracle Exact | Oracle CER | Candidate precision |
|---|---:|---:|---:|---:|---:|---:|
| UGTPHON | 2,702 | **53/2,702 (1.9615%)** | **36.1983%** | 203/2,702 (7.5130%) | 23.6941% | 0.7802% |
| SIGMORPHON 2021 | 998 | **0/998 (0%)** | **36.5178%** | 0/998 (0%) | 21.0035% | 0% |

Candidate precision is micro precision over unique emitted forms: 203/26,020 and 0/7,731. Candidate-oracle recall/Exact, oracle CER, provenance, and cardinality are diagnostic-only; none affect primary Exact or CER.

**Serialization audit explains the strict result:** UGTPHON gold has no syllable dots in 2,702 scored rows, while 2,460 primary outputs contain dots; gold has affricate tie bars in 870 rows while primary output has none. SIGMORPHON gold has no dots in 998 rows and tie bars in 325, while all 998 primary outputs contain dots and none contains tie bars. Only-dot-difference diagnostics find 71 UGTPHON and 39 SIGMORPHON rows. Gold/primary length-bearing token counts are 14/24 and 183/97 respectively; neither has tone marks in the scored strings. These are literal serialized-string parity scores under different reference/engine conventions, not clean pronunciation-accuracy estimates. Historical 98.0015% / 93.4870% figures combined candidate rescue with lossy segment normalization and are not strict Exact.

The strict scorer requires one IPA annotation per eligible token and fails on comma-separated references. The eligible UGTPHON Hangul-token set has one annotation per token; 103 comma-aligned multi-orthographic entries are excluded by token eligibility. SIGMORPHON conversion yields one IPA sequence per unique Hangul word. Neither corpus is independently adjudicated speaker-matched Narrow gold; independent matched audio/adjudication remains BLOCKED. Full System Verify [46603399727](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46603399727) passed Python regression/data integrity, Browser regression/build and clean wheel installation; NIKL metadata-only inventory was skipped by policy.

Implementation is tracked in [PR #523](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/523), stacked on the existing v29 candidate/evidence branch. No merge, release or deployment was performed.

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

## Historical continuation audit — 2026-11-29 — v27 multi-engine and Strict/Soft results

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

### Narrow v34 h/aspiration error interpretation

Run 46906304431 strict primary error audit reports UGTPHON h→ɦ 96, h→β 16, h→ɸ 11, ʰ→x 24, ʰ→ç 21; SIGMORPHON h→ɦ 33, h→β 10, h→ɸ 12, ʰ→x 11, ʰ→ç 0. These are annotation edit operations, not acoustic error counts. Postsonorant h→ɦ remains unselected; the context-conditioned open-syllable [ɦ] primary is already implemented. Aspirated kʰ remains primary; x/ç are output-set alternatives only and do not rescue strict Exact. The token-error audit now dynamically labels the active profile version; artifact 15617897680 correctly identifies Narrow v34.

### Mismatch-ledger disposition

Run 46889211871 generated 1,280 annotated mismatch rows. The 25-row unmapped Broad queue (44 fragments) had zero missing context lookups and matched the tracked 2026-11-05 queue exactly. All rows remain unadjudicated; the row-level CSV/reviewer packets are intentionally CI-temp-only, so exhaustive review is PARTIAL/evidence-limited. Broad candidate sensitivity 86.1584% Exact / 2.1456% CER is lossy and not a primary score; h-voicing/place feature losses (167/89 events) show why it cannot validate Narrow h rules. The examples [ɦ]→[h] and [ç]→[h] are Broad-profile collapses. Post-sonorant [ɦ] remains candidate-only; aspirated kʰ remains primary and x/ç candidates remain unselected. The unresolved lexical item 칡칡이 needs source-backed liaison evidence.

**Readiness:** software-verified deterministic rule-execution increment; not release-ready or independently research-certified. The next real blocker is the absence of reviewed teacher-pattern outputs and typed shared IPA analysis—not a need to embed a neural model in the runtime.

---

## 2026-11-04 — Kozak Kim mainline consolidation audit (MERGED)

The Kozak Kim continuation was consolidated into `main` at `e628096e7d1a06ed355de27936c42fa732f4f6b6`. Dependency order: #415 → #416 → #417 → #419 → #422 → #423 → #426 → #433. PR #422 carries the work formerly stacked in #420/#421; PR #426 carries #424/#425; PR #433 supersedes #432. The intermediate PRs were closed as superseded, not individually merged. Their branches remain intact for the repository owner to delete if desired.

The original g2pK 0.9.4 vendor code was preserved exactly: all 9 files under `src/vendor/g2pk/` match the starting main tree. The Python g2pK adapter now filters `variant-aware-research` and `kozak-research-only` from surface, IPA and diagnostic-status overrides, while preserving source-backed NIKL overrides and the unresolved source-backed `삶의` warning. This is an adapter-isolation fix, not a change to g2pK itself or to Kozak Kim's production phonology.

Post-merge System Verify `41887431814` passed, including Python 3.11/3.12/3.13, web, wheel install, teacher-corpus audit, generated corpus, browser regression/build and generated-page checks. Browser suite on PR #433 head: 1,396/1,396. Optional g2pK: 31 tests passed on Python 3.11 and 31 on Python 3.12. The multi-engine comparison run `41887431384` remained in progress at audit time. Official live NIKL metadata inventory, CharsiuG2P and ByT5 were skipped.

This is not release acceptance. Independent IPA adjudication, Ukrainian-target review, item-level source-rights clearance and mismatch adjudication remain unresolved. The project remains a research prototype.

## 2026-11-04 — g2pK baseline isolation consolidated for mainline (PR #433 pending)

The Kozak Kim research-only lexical overlay is excluded from all three g2pK adapter paths: Hangul surface correction, project IPA override, and diagnostic-only status propagation. The adapter still permits ordinary source-backed NIKL controls and preserves the unresolved `삶의` warning. This avoids allowing Kozak research hypotheses to contaminate the independent g2pK comparison baseline.

Tests cover the real `못잃어` research row, the source-backed `끌다` correction, synthetic `kozak-research-only` and `variant-aware-research` rows, and preservation of source-backed `삶의` uncertainty. The synthetic rows test adapter isolation only, not Korean pronunciation. The g2pK vendor implementation remains unchanged.

Software verification on the underlying code/test snapshot passed: System Verify; Python 3.11/3.12/3.13; browser 1,345/1,345; optional g2pK 30/30 on Python 3.11 and 30/30 on Python 3.12; paired Native/g2pK diagnostic on 2,698 occurrences. The multi-engine neural jobs and official live NIKL inventory were skipped. The paired corpus is not normative IPA gold. Independent IPA adjudication, Ukrainian-target review, source-rights clearance and unresolved mismatch adjudication remain blockers; project readiness remains a research prototype.

## 2026-11-02 current continuation — PR #421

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

# Final audit — 2026-10-03

## Release status

**Version 0.6.0 — computationally research-ready within the documented evidence boundary, with an exhaustive Hangul master-table projection.**

This release closes the implementation layers identified by the original research-system specification and the v0.4.1 adversarial audit. It does not manufacture empirical evidence that is not present in the repository.

## Initial specification → final state

### Core architecture

Implemented as separate layers:

KOR_ORTH → KOR_PHON → KOR_PHON_RULES → KOR_IPA → UA_PHONETIC_TARGET → UA_ORTHOGRAPHY

The implementation keeps orthographic decomposition, phonological structure, contextual rules, IPA, target candidate ranking and target grapheme rendering separately addressable.

### Hangul / Unicode

- 19 leading Jamo positions.
- 21 medial Jamo positions.
- 27 trailing consonant Jamo plus the empty trailing slot.
- 67 actual modern Jamo records.
- Exactly 11,172 modern precomposed Hangul syllable blocks generated deterministically.
- Canonical NFD decomposition metadata.
- Explicit compatibility-Jamo codepoints.
- Exact committed-artifact equality test.

The 11,172 rows are treated as a combinatorial graphic inventory, never as a lexical or phonemic inventory.

### Korean phonology

The repository preserves the 19-consonant and 21-vowel orthographic/segmental baseline, with explicit analysis-dependent contemporary vowel representations and Seoul stop-cue variation.

The computational rule registry is now R001–R015.

### Standard Pronunciation coverage

Sections 9–30 are explicitly classified in data/korean/rule_scope.csv.

- §§9–15: implemented in the core coda/liaison/ㅎ rule system.
- §16: explicitly scoped outside the ordinary lexical-word pipeline because consonant-letter names require a dedicated lexical-name parser.
- §17: implemented as palatalization.
- §§18–20: implemented as nasal/liquid assimilation.
- §21: represented as an explicit negative constraint rather than a positive rewrite.
- §22: variation-only; no deterministic vowel rewrite is fabricated.
- §23: implemented as post-coda fortition.
- §§24–28: implemented as explicit-license conditional rules R010–R014 because morphology/lexical structure cannot safely be inferred from adjacent Hangul alone.
- §29: implemented as explicitly licensed R009; word-boundary crossing requires phrase mode.
- §30: implemented as conditional R015 with explicit saisiot licensing.

This design is evidence-preserving: conditional rules cannot silently fire merely because a phonological shape happens to be adjacent.

### Rule ordering and provenance

R001–R015 are synchronized across runtime rule registry, data/korean/rules.csv, data/korean/rule_ordering.csv, data/korean/rule_scope.csv, tests and rule traces.

Rule traces preserve source, confidence, status and explicit licensing context.

### Adversarial probes

The validation/test layer covers, among others:

- 넋이
- 값이
- 앉아
- 닭을
- 젊어
- 긁는
- 뚫네
- 핥네
- 한여름
- 무슨 일
- 먹이
- 몇 년
- 국밥
- 각하
- 같이
- 가A
- unsupported IPA
- unknown boundary mode
- unlicensed morphology-sensitive rules.

The critical distinction is that positive contextual processes are not inferred when the required lexical/morphological/phrase license is absent.

### IPA

The repository provides phonemic and rule-supported broad IPA.

Narrow IPA is deliberately rejected because the repository does not contain an acoustic/allophonic model capable of supporting a defensible narrow transcription. This is a correctness safeguard, not a missing label.

### Ukrainian target layer

The Korean repository does not duplicate the Ukrainian phonetic inventory.

The target layer is pinned to ukrainian-phonetic-inventory 0.8.0 and explicitly rejects incompatible versions.

Candidate ranking now consumes documented UPI mapping metadata where available:

total_cost = feature_cost + context_penalty + phonotactic_penalty + orthographic_penalty

The score is a heuristic cost, not a probability.

Full sequence-level Ukrainian orthography remains owned by UPI. The Korean repository therefore does not pretend that segmentwise target candidates constitute a universally correct Ukrainian spelling.

### API

The public API exposes the required Hangul, analysis, phonology, phonetics, target mapping, ranking and end-to-end functions.

analyze_korean() now rejects mixed-script input instead of silently discarding unsupported characters.

### Evidence and competing analyses

Current machine-readable evidence includes 6 source records, 13 claim-level evidence records, 4 competing-analysis records, rule-level source references, and explicit status/confidence fields.

Normative NIKL material is separated from peer-reviewed Seoul phonetics and contemporary variation evidence.

### Validation and tests

Fresh verification on the final candidate:

- existing tests workflow: 61 passed, 0 failed;
- new multi-version CI workflow: success across Python 3.11, 3.12 and 3.13;
- package installation succeeded under CI;
- schema validation, generated-artifact equality, foreign-key validation, rule behavior, IPA, target ranking and adversarial tests are included.

Historical v0.4.1 verification (49/49) is retained as history only and was not reused as proof for this release.


## Exhaustive master-table layer

Version 0.6.0 adds the practical table layer requested for direct use.

- deterministic modern Hangul inventory: exactly 11,172 syllable blocks;
- three-column presentation projection: `korean,ipa,ukrainian`;
- IPA is a primary verification column between Korean and Ukrainian;
- canonical isolated-syllable rendering derived from the IPA-centered model;
- separate canonical correspondence basis in `data/korean/canonical_correspondence.csv`;
- deterministic generator in `scripts/generate_master_table.py`;
- primary generated table includes Korean, IPA and Ukrainian;
- audit projection additionally includes decomposition, scope and lexical-status metadata;
- GitHub Actions generates the CSV artifacts reproducibly.

The table is exhaustive for the Unicode combinatorial syllable space, not for the Korean lexicon or all connected-speech contexts. Context-sensitive pronunciation remains governed by the rule system. This boundary is consistent with the NIKL Standard Pronunciation Rules, which explicitly distinguish contextual pronunciation processes.

## Reproducibility

The repository now has an explicit .github/workflows/ci.yml covering pushes and pull requests.

The exact final candidate commit is the subject of fresh CI verification.

## Scientific boundaries that remain intentionally open

These are not silently closed because doing so would require data not present in the repository:

1. exhaustive lexical pronunciation-dictionary coverage;
2. corpus-scale frequency/attestation statistics;
3. a defensible acoustic narrow-IPA model;
4. independent expert adjudication of competing phonological analyses;
5. gold-corpus optimisation and held-out evaluation of correspondence weights;
6. exhaustive lexical/morphological exception lists;
7. sequence-level Ukrainian orthographic evaluation against a gold corpus.

These are empirical research extensions, not defects that should be hidden by hard-coded outputs.

## Initial-vs-final conclusion

The original architecture and implementation requirements are now represented in the repository as implemented computational layers, explicit conditional layers where external lexical/morphological information is required, explicit variation-only or scoped-out layers where deterministic computation would overclaim, machine-readable provenance, adversarial validation, reproducible generated artifacts, and fresh CI verification.

The project should therefore be described as a research-ready computational framework/prototype, not as a universally authoritative Korean→Ukrainian transcription standard.

## External evidence boundary

The normative baseline is the National Institute of Korean Language Standard Pronunciation Rules:
https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002

The Unicode combinatorial model follows Unicode Core Specification Chapter 18:
https://unicode.org/versions/Unicode18.0.0/core-spec/chapter-18/

Peer-reviewed phonetic evidence remains recorded in data/korean/sources.csv.

## Final recommendation for scientific presentation

The repository is suitable for a research demonstration, methodological paper draft, specialist review and further corpus-based validation.

It should not claim that every Korean lexical item has a uniquely determined Ukrainian output, that heuristic ranking is probabilistic, or that the current broad IPA layer is an acoustic narrow transcription.

## Kozak Kim exact-head audit update — 2026-11-03 (PR #424)

- Exact head `dca64251e073c74a61e62dab3cb99c5fdcb36943`; stacked on Draft PR #423, no merge or release.
- Source-backed `끌다` correction and bounded Rule §24 `굶다` entry are implemented with regression coverage. NIKL supplies Hangul readings, not IPA; `끌다` IPA is project-derived and Ukrainian output remains withheld.
- Kozak-only research rows are explicitly prevented from affecting the g2pK comparison adapter. No vendored/upstream g2pK source files changed.
- Exact-head System Verify 41628584922: Browser 1,391/1,391, Python regression/data integrity, Vite build and generated-page checks PASS. g2pK integration 3.11/3.12, morphology consensus, test extraction, UGTPHON, paired Native/g2pK and multi-engine diagnostics PASS. NIKL metadata inventory, CharsiuG2P and ByT5 SKIPPED.
- Paired diagnostic update: UGTPHON n=2,698, Kozak CER 9.0613% vs g2pK 9.2285%, with g2pK +2 exact cases overall; SIGMORPHON n=998, Kozak exact 35.8717% vs g2pK 35.3353%, CER 14.5598% vs 14.8222%. The shared IPA renderer and non-gold corpus references limit claims.
- Remaining acceptance blockers: two independent Korean IPA reviewers/adjudication; item-level NIKL reuse-rights determination; independent Ukrainian target review; C12 primary acoustic/articulatory evidence; 239 unmapped mismatches; adjudicated IPA gold for training. Current disposition remains research prototype, not release-ready.


## Exact-head audit addendum — 2026-11-03 (PR #424, commit 2e6e739)

A source-aware code-path audit found that the Python g2pK adapter filtered `kozak-research-only` rows but not `variant-aware-research`. The latter allowed the provisional `못잃어 → 몬니러` candidate and its project IPA to contaminate the g2pK application adapter. Test-first reproduction failed exactly as expected on `5131e807`; commit `2e6e739` now filters both research-only input kinds in both surface and IPA override paths. Exact-head system verify passed (Browser 1,391/1,391; Python/data integrity; production build; generated pages), as did optional g2pK integration on Python 3.11/3.12. Original vendored/upstream g2pK remains unchanged; raw multi-engine benchmark calls `G2p()` directly.

The prior multi-engine artifact 13226589858 remains valid for the raw benchmark path. Rerun 41637795800 was still in progress at audit time; no new score is claimed. CharsiuG2P, ByT5 and NIKL metadata-only inventory were skipped. Release disposition remains research prototype / not release-ready.


## Kozak Kim exact-head audit — 2026-11-04 (PR #426)

The exact-head multi-engine run [41726881384](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41726881384), artifact `13276390247`, completed the pinned UGTPHON engine comparison but failed the subsequent checked-in mismatch-queue `cmp` at byte 31,117 / line 14. Exporter: 36 unmapped-broad occurrences / 55 fragments; zero missing context lookups. This is a golden-artifact drift failure, not an engine crash. Same-occurrence Browser/parity and SIGMORPHON downstream stages were skipped and remain unverified.

On 2,698 paired UGTPHON scored occurrences, On the shared paired subset n=2,698: Native 1,431/2,698 exact (53.0393%), CER 8.9920%; g2pK 1,433/2,698 exact (53.1134%), CER 9.2304%. Raw g2pK full coverage was 2,703/2,703, 1,435 exact (53.0892%), CER 9.2285%; these raw values are not paired to Native because Native abstained on five occurrences. Paired g2pK-minus-Native exact delta +0.0741 pp (95% CI −0.0824 to +0.2840; inconclusive), CER delta +0.2384 pp (95% CI +0.1392 to +0.3464; g2pK higher). Five Native abstentions are excluded from paired scores. UGTPHON is diagnostic, not normative IPA gold; g2pK surface Hangul is passed through the shared project IPA renderer. No universal superiority claim is warranted.

System Verify 41726881404, Browser G2P 41726881454, paired Native/g2pK 41726881375, UGTPHON 41726881376, morphology consensus 41726881382, morphology adapter smoke 41726881366, and test-case extraction 41726881450 passed on the implementation head. NIKL metadata-only crawl and neural inference were skipped. Original g2pK package/vendor source remains untouched. Current disposition: research prototype, not research-certified or release-ready. Golden queue regeneration/review and exact-head rerun, independent Korean IPA adjudication, item-level NIKL rights, Ukrainian target review, C12 evidence and 239 unmapped mismatch adjudications remain open.


## 2026-11-04 exact-head docs-only verification refresh

Latest documented branch head before this verification note: `528c811224e9725360282441d71ff5b8baac1423`. Exact-head System Verify [41794525526](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41794525526) completed SUCCESS: Python regression/data integrity PASS; Browser regression/build PASS with 1,394/1,394 tests, 0 failures, 0 skips; Vite production build and generated-page checks PASS. NIKL metadata-only inventory was SKIPPED, not passed. Build emitted a non-fatal large-chunk warning (two generated dictionary chunks exceed 500 kB) and Node 20 deprecation warnings from setup actions; no build failure. This is docs-only verification on the current algorithm tree, not a new pronunciation/benchmark result. The multi-engine golden-queue mismatch described above remains unresolved.


## 2026-11-04 mismatch-queue exact-artifact reconciliation (PR #426)

The prior golden-file failure is resolved at data-artifact level on commit `c0cbe3740e734c87d3202cca496b83d9603ea218`. Run [41794874090](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41794874090), artifact [13305816579](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41794874090/artifacts/13305816579), generated 36 unmapped-broad occurrences / 55 fragments with zero missing context lookups. The checked-in queue was reconciled from 43 to 36 rows. All 36 retained records were byte-identical to the generated records under per-row hash comparison. Seven old records were removed only after checking their current broad-profile disposition: five are broad-exact (1406 `팔자걸음`, 1527 `보일거라`, 2001 `물가로`, 2010 `혐오증`, 2533 `안할듯`); 868 `없을듯` now has only a mapped C06 unreleased-coda difference; 2562 `정신병자네` has a mapped C11 sibilant-place difference. These are benchmark-relative dispositions, not expert adjudications. No production rule changed; original g2pK remains untouched.

The refreshed exact-head multi-engine run [41797143756](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41797143756) and associated regression workflows were in progress at audit time. Same-occurrence Browser parity and current-head SIGMORPHON results remain unverified until that run and its artifact complete. Disposition remains research prototype / not research-certified / not release-ready.

## 2026-11-04 — exact-head benchmark completion and phrase-boundary follow-up

The refreshed-queue baseline passed in [run 41797276965](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41797276965), artifact [13306613436](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41797276965/artifacts/13306613436). All 17 steps succeeded: multi-engine UGTPHON, 36-row queue export/cmp, same-occurrence Browser, Native/Browser parity, SIGMORPHON lexical portfolio, and artifact upload. Runtime parity: 2,703/2,703 surface equal; 2,698/2,698 IPA equal.

UGTPHON paired strict n=2,698: Native 1,431 exact / 8.9920% CER; g2pK 1,433 exact / 9.2304% CER. SIGMORPHON paired n=998: Native 358 exact / 14.5598% CER; g2pK 353 exact / 14.8106% CER; five net Native-only exact wins, exact McNemar p=0.0625. Broad sensitivity favors Native on both datasets but remains research-only and non-normative. The holdout packet has 24 cases for two independent reviewers, no engine outputs or IPA gold, annotation pending.

A separate source-backed R013 phrase-boundary extension was added after that baseline run: exact adjacent eojeol pairs `줄 것` and `많을 거`, with Python phrase-mode lookup indexed to the exact word boundary and the Browser map mirrored. Compact forms remain unlicensed. The new code/tests are not covered by run 41797276965 and remain CI-pending; do not mark the extension complete until exact-head tests pass.

## 2026-11-04 — R013 connected-phrase follow-up and current-head evidence

R013 / NIKL §27 exact connected-phrase licenses added for `줄 것` and `많을 거`. Python phrase mode binds each license to the exact adjacent eojeol pair and syllable-pair index; Browser phrase assimilation uses the same exact pair map. Positive cases: `해 줄 것 같다`, `많을 거 같이`. Compact no-space forms remain unlicensed; Browser additionally rejects punctuation-separated pairs. No hidden spaces are reconstructed.

Phrase mode assumes connected speech. NIKL §27 says a pause blocks fortition; the text API cannot infer prosodic pauses. This is rule-derived standard-pronunciation support, not acoustic IPA attestation. Primary evidence: NIKL Standard Pronunciation Rule 27 and official Q&A 310899 for colloquial dependent noun `거`.

Exact-head System Verify [41806844422] PASS: Python regression/data integrity; Browser 1,395/1,395; Vite build. Browser G2P [41806844476], paired Native/g2pK [41806844324], UGTPHON [41806844305], morphology consensus [41806844379], extraction [41806844316], and morphology smoke [41806844503] PASS. Multi-engine run [41806844311] was still in its comparison step at this checkpoint; no pass is claimed. Last completed full comparison: [41797276965], artifact [13306613436].

Comparative diagnostic (run 41797276965): UGTPHON paired n=2,698: Kozak Kim 1,431 exact / 8.9920% CER vs original g2pK 1,433 exact / 9.2304% CER; exact difference inconclusive (95% CI −0.0824 to +0.2840 pp), Kozak Kim CER lower by 0.2384 pp. SIGMORPHON paired n=998: Kozak Kim 358 exact / 14.5598% CER vs g2pK 353 exact / 14.8106% CER; five net Kozak-only exact wins, McNemar p=0.0625. Corpus IPA labels are not normative IPA gold; neither metric measures Ukrainian target quality.

Main is `607dccb46`, advanced through merged PRs #428/#430/#431. The benchmark module restored by #428 is byte-identical on main and this branch. PR #426 remains stacked on #425; no blind rebase. The corrected 36-row queue is already in #426 at `682c3a5`, byte-identical to its generated artifact. #427/#429 closed as superseded/no-op; branches retained.

R013 phrase implementation/tests: DONE_VERIFIED. IPA/prosody adjudication: PARTIAL/BLOCKED. Overall readiness: research prototype only. Independent Korean IPA reviewers, Ukrainian target review, NIKL item-level rights, C12 primary evidence and historical 239-case adjudication remain blocked.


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


## 2026-11-04 focused review correction — R013 phrase mode

The earlier self-review did not cover the interaction between R013 same-eojeol licenses and Python `boundary_mode="phrase"`. A new integration regression exposed the defect; the test failed on red head `873a8e980acc5e4a16d5c0d2c34afe8999f0fc6c` (System Verify 41848156604), then passed after the final correction on `02a72da6534b110d63810c497a6b7fba9b790a3e` (System Verify 41849672939 PASS). Python suite: **652 passed**; Browser: **1,396/1,396**; production build/generated pages: PASS.

The correction preserves exact same-eojeol licenses inside phrase mode. It does not widen the morphology inventory, infer unmarked word boundaries, or claim pause-sensitive accuracy. Independent linguistic review remains required. This remains an author self-review; PR #426 has no independent submitted review.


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
- Reviewer A/B holdout packets were generated without engine outputs; they remain awaiting independent annotation/adjudication.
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

**Audit outcome:** DONE_VERIFIED for implementation and regression/build checks; PARTIAL for benchmark validation; BLOCKED for independent audio-backed phonetic adjudication.

**Implementation:** Added a source-scoped, unselected whole-word Narrow alternative for a same-word coda ㄹ + onset ㅎ sequence: primary `[l.h]` / `[l.ç]` remains unchanged; the candidate jointly realizes the liquid as `[ɾ]` and deletes the following /h/ (e.g. `말하`: `mal.ha` → candidate `maɾ.a`; `말히`: `mal.çi` → candidate `maɾ.i`). The condition is restricted to the same word and coda ㄹ; word boundaries and other sonorants do not trigger it.

**Evidence and interpretation:** Crosby & Dalola (2021), DOI https://doi.org/10.3765/plsa.v6i1.5002, report 59.8% taps and 40.2% laterals before /h/ in their 12-speaker Standard Korean sample; their discussion relates the tap/lateral alternation to /h/-lenition, with [ɾ] when /h/ is elided and [l] when it remains. This is encoded as an unselected candidate only. The text-only engine has no speaker, dialect, speech-style, or audio evidence to select it. The benchmark co-occurrence of liquid and /h/ edits is therefore not treated as evidence for a universal [ɾɦ] sequence or as permission to change primary output.

**Runtime/version:** Python and browser candidate generators now agree; Narrow profile metadata is v18 in both runtimes. Standard/Broad IPA and Ukrainian target adapter are unchanged.

**TDD and verification:** Test-first RED was observed on test-only commit `207dfcfaa2e26f5dd3cdeb2f2791b879093cf98a`: Python raised `StopIteration` because the candidate was absent; browser assertion `assert.ok(candidate)` failed. The implementation passed the complete Python suite and all 1,514 browser tests on code/test head `fdf30826a899494fc04d24cce5b0e43c5af25d55` (including the punctuation-boundary negative control). Final System Verify run `46130856422` on documentation head `765c969670a87170589e5d060588c379a4424384`: Python regression/data integrity PASS; browser tests PASS (1,514/1,514); redistribution-rights gate PASS; public build PASS; generated-page checks PASS; official NIKL metadata-only inventory SKIPPED BY POLICY. Intermediate profile-contract failures exposed stale v17 metadata in `ipa.py` and `tests/test_ipa.py`; both were corrected and the final exact-head run passed.

**Benchmark status:** External UGTPHON broad diagnostic run `46130487284` completed successfully, but it evaluates the Broad profile and does not validate Narrow candidate rescue. The refreshed multi-engine/Narrow benchmark `46130856408` remains pending. Earlier run `46128961225` has completed, but its source head predates v18; intermediate queued runs `46130487292` and `46130848033` were cancelled by workflow concurrency before producing artifacts. No Narrow accuracy uplift or candidate-rescue count is claimed until run `46130856408` uploads and its v18 artifact is inspected.

**Branch/PR:** `feat/narrow-h-lenition-liquid-interaction-v18-2026-11-28`; draft PR #513 against the diagnostic branch; deliberately unmerged. Independent audio-backed Narrow adjudication remains unavailable.

**Current-head corpus cross-check (not a Narrow score):** The UGTPHON browser diagnostic artifact from run `46130487284` (artifact `15257810089`) contains 28 occurrences across 26 unique tokens with source coda ㄹ + onset ㅎ. All 28 corresponding reference strings retain an h-like segment (27 use [ɦ], one uses [ʝ]); none demonstrates the source-described /h/-deletion path in this artifact. This Broad-profile artifact cannot score the Narrow candidate, but it shows a corpus-label convention mismatch and reinforces keeping the [ɾ] + deletion path unselected. No candidate-rescue or Narrow exact-match uplift is claimed.


## Narrow v19 — retained /h/ lenition × coda-liquid interaction (2026-11-28)

**Audit outcome:** PARTIAL — Python/browser implementation and regression tests added; exact-head System Verify and v19 paired benchmark are queued. DONE_VERIFIED — v18 paired artifact inspected and established that the deletion-only candidate had zero exact oracle rescues in both datasets. BLOCKED — independent audio-backed Narrow adjudication and speaker/dialect metadata remain unavailable.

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


## Audit disposition

- **Implementation and required regression gates:** DONE_VERIFIED on current branch head 7f7d65c.
- **Paired Standard/Extended A/B:** DONE_VERIFIED for runtime code head 4d0a89b; no runtime source changed afterward. Artifact 15278687067 records unchanged primary Narrow metrics and +61/+19 candidate-oracle rescues, all from voiced/lenited candidates.
- **Supplemental open-corpus matrix:** PARTIAL while its workflow step remains in progress. It is supplemental to the completed core A/B artifact.
- **Independent acoustic validation:** BLOCKED by unavailable audio/speaker/task-matched evidence and independent expert review. This prevents production promotion, not candidate-only research representation.
- **Release disposition:** not release-ready; research-only candidate extension with fail-closed selection.


## v22 continuation audit — 2026-11-28

- **Implementation:** DONE_VERIFIED. Profile v22 adds a narrowly scoped, unselected [ɲi] candidate for non-word-initial ㄴ+ㅢ after /ɨy/ monophthongization. Python and browser engines agree; source orthography is preserved across ordered surface rules.
- **Evidence:** DONE_VERIFIED. Added S058/E025 (Choi & Oh 2014) and E026 (Crosby & Dalola 2021 F2 coarticulation evidence). No source text or model weights were redistributed.
- **Benchmark tooling:** DONE_VERIFIED. IPA segment-token alignment and partial candidate segment-gain diagnostics are implemented and unit-tested (schema v2). Legacy codepoint diagnostics remain labelled as symbol-level only.
- **Current-head System Verify:** PASS on `8df943ca1b8fb0bd67815637b92aa1ccb7381ba3`; Python/data integrity PASS; browser 1520/1520 PASS; source-rights audit PASS; clean wheel v22 PASS; production build PASS; generated-page verification PASS. Master table/research corpus run 46189447900 PASS.
- **Paired A/B baseline:** DONE_VERIFIED for artifact 15278687067. Primary Narrow exact/CER unchanged from v20; candidate-oracle exact 89.8224% UGTPHON and 68.5371% SIGMORPHON. These are oracle upper bounds, not accuracy.
- **Open-corpus matrix:** DONE_VERIFIED aggregate-only (run 46180199631, artifact 15279646280). Seoul gold is phonemic; K-SPAN has a key/WorldBet integrity warning; IPA-Dict is Wiktionary-derived and not independent from SIGMORPHON.
- **Partial segment-gain A/B:** PARTIAL; run 46189174139 is still in progress. Do not invent totals; append the actual artifact metrics when uploaded.
- **External diagnostics:** UGTPHON, morphology consensus, native-vs-g2pk, optional g2pK integration, exhaustive case register, and morphology adapter smoke PASS on code-equivalent/current head. Charsiu/ByT5 inference and NIKL live metadata inventory are SKIPPED by policy/licensing.
- **Release disposition:** research-ready, not release-ready. Independent audio/speaker/task-matched Narrow evidence or expert acoustic review remains the blocker for selecting variants.


## v23 word-internal ㅎ/rounding audit — 2026-11-28

- **Research finding:** DONE_VERIFIED. The saved paired A/B records show 24 UGTPHON and 18 SIGMORPHON primary misses with gold [β]; all 42 are same-word medial ㅎ after a vowel/sonorant coda before rounded vowels or /w/-initial nuclei. A one-segment counterfactual replacement is exact for 11 and 6 rows, respectively; this is diagnostic, not a benchmark or accuracy claim.
- **Residual lateral finding:** DONE_VERIFIED (diagnostic). Of 35 SIGMORPHON [l]→[ʎ] mismatch types, 22 are already-covered geminate contexts and 13 are coda ㄹ before ㅈ/ㅉ/ㅊ. No categorical rule was promoted for the latter.
- **v23 implementation:** PARTIAL pending CI. Added unselected [β] candidate for the rounded medial ㅎ context and composed [ɾβ] for coda ㄹ+ㅎ+rounded context; Python/browser parity tests and E027/S056 evidence entry added. Primary Narrow output and Ukrainian adaptation remain unchanged.
- **Packaging:** clean wheel v23 check PASS in run 46191251015; Python regression on that commit exposed a stale profile assertion in tests/test_ipa.py, corrected in commit 30e8766319f1642237ac8d4ce8e2b31a036d9bd2. Full System Verify 46191817032 is queued; prior browser run 46191613570 failed the composed [ɾβ] evidence-status assertion, corrected in commit 61acb5b33eb057c36665bf65abf0795c40536086. Do not mark browser parity DONE_VERIFIED until the new run passes.
- **Benchmark:** DONE_VERIFIED for the v22 core paired schema-v2 artifact 15282005148 (run 46189174139): UGTPHON 1,063→372 segment-error units, 595 tokens/473 types improved; SIGMORPHON 718→399, 275 tokens/types improved. The open-corpus add-on failed on K-SPAN Dataverse HTTP 403; the core artifact uploaded. v23 delta remains PARTIAL; run 46191616482 is pending. No v23 performance uplift is claimed yet.
- **Release disposition:** research-ready, not release-ready. Independent audio/speaker/task-matched Narrow adjudication remains the blocker for selecting candidates.



## v23 verification correction — 2026-11-28

- **v23 runtime:** DONE_VERIFIED. System Verify 46192358831 on d27da6581a54f7cc0117fc33a02258da5bbdd43a passed Python regression/data integrity, browser regression, clean wheel v23, source redistribution rights gate, production build and generated-page verification.
- **Research data:** DONE_VERIFIED. S059/E028 (Lee & Sohn 2025, abstract-only) validated by the same Python/data and source-rights gates. Full-text/effect-size review remains evidence-limited; no runtime rule was added from this abstract.
- **Corpus diagnostics:** external UGTPHON run 46192165787 PASS (2,702 scored tokens, exact 52.7387%, CER 9.0130%, one unresolved token, zero engine errors); morphology consensus 46192165736 PASS; native engine vs g2pk 46192165755 PASS. These are diagnostics, not rule-promotion evidence.
- **Benchmark:** v22 core partial-gain artifact 15282005148 remains DONE_VERIFIED; K-SPAN add-on in that workflow was BLOCKED by Dataverse HTTP 403. v23 paired multi-engine run 46192165745 is in progress; no v23 candidate uplift claimed.
- **Release disposition:** research-ready, not release-ready. Audio/speaker/task-matched Narrow adjudication remains the blocker for selecting variants.



## v25 audit — Korean ㅚ [we] and medial ㅎ interaction (2026-11-29)

- **Benchmark interpretation:** DONE_VERIFIED (diagnostic). Word-level examples demonstrate that the apparent [ø] → [e] edits often represent diphthongal [we], and medial ㅎ contexts may require the composed sequence [βwe]. Do not promote a global [ø] → [e] replacement.
- **Runtime implementation:** PARTIAL. Python and browser Narrow expose [we] as an unselected ㅚ variant and [βwe] as an unselected same-word medial ㅎ+ㅚ interaction hypothesis. Primary [ø] remains unchanged. Profile metadata is v25.
- **Evidence:** DONE_VERIFIED (citation/abstract scope). Added S060/S061 and E030/E031. Oh (2012) explicitly presents [ø/we]; Eychenne & Jang (2015, introduction pp. 119–120) state that most researchers analyze ㅚ/ㅟ as /we/ and /wi/. Their experiment is about ㅔ/ㅐ, so it does not establish a speaker-independent ㅚ output. [βwe] is a composed candidate, not directly adjudicated.
- **Tests/packaging:** PARTIAL. Clean wheel v25 check PASS in run 46196450434. Python tests in that run failed only because tests/test_ipa.py retained the v24 profile ID; corrected in commit a4ed4aa87f94069d57a4653100d603d88c0deddb. System Verify 46196513195 is queued; browser/Python results on the corrected head are not yet available.
- **Benchmark:** TODO. Paired multi-engine v25 run 46196513165 is pending. Do not claim any score increase until its artifact is downloaded, its candidate/primary metrics separated, and regressions reviewed.
- **Release disposition:** research-ready, not release-ready. Automatic selection of variable [ɭ], [ʎ], [ɲ], [ɦ], [β] and lexical [ɘː] remains evidence-limited without independent audio/speaker/lexical adjudication.


## v25 CI follow-up — 2026-11-29

- **Clean wheel:** DONE_VERIFIED. v25 profile and ㅚ candidate assertions passed in run 46196450434.
- **Python/browser test contract:** PARTIAL. Initial Python run exposed stale v24 profile ID and version expectations in tests/test_ipa.py; initial browser run exposed a stale v24 assertion in tests/benchmark-extended-ipa-ab.test.mjs and source-register expected row count 270 after two valid new source rows. Corrected in commits a4ed4aa, 9a5f81b, a89eeea and 18ca740.
- **Rerun:** System Verify / browser / Python / clean-wheel and paired UGTPHON runs on the corrected head are queued as 46196720746 and 46196720796. Full CI remains PARTIAL until pass evidence is available.


## v25 latest verification checkpoint — 2026-11-29

- **Previous code/test head 18ca7407:** DONE_VERIFIED for its exact head. System Verify 46196720746 passed Python regression/data integrity, clean wheel v25, browser 1,523/1,523, source redistribution rights gate, public-page build and generated-page verification. NIKL live metadata inventory was skipped by policy.
- **Supporting diagnostics:** DONE_VERIFIED for runs 46196720796 (native-vs-g2pk), 46196720857 (external UGTPHON), 46196720752 (morphology consensus), and 46196720723 (test-case register extraction). These are diagnostic and do not establish independent Narrow IPA accuracy.
- **Final head c646baa25:** PARTIAL pending exact-head System Verify 46196843813. It adds two no-grapheme-wide-length regression tests for 건물 after the previous 1,523/1,523 browser pass.
- **Multi-engine benchmark:** TODO pending run 46196843803. Run 46196720914 was cancelled by branch concurrency and is not accepted as evidence.


## v25 final code-head audit — 2026-11-29

- **System Verify:** DONE_VERIFIED on code head 680fdaf2a5d0fc9b9b304e154af48071af676f2f, run 46197068089 PASS.
- **Python/data integrity:** DONE_VERIFIED.
- **Clean wheel:** DONE_VERIFIED; v25 profile metadata and ㅚ candidates passed.
- **Browser/build:** DONE_VERIFIED; 1,524/1,524 tests passed, including Python/browser parity, [we]/[βwe] candidates and no-inferred-length guard. Production build and generated pages passed.
- **Source rights:** DONE_VERIFIED for the new citation-only records S060/S061; official NIKL live inventory was skipped and is not claimed.
- **Benchmark:** TODO. Run latest PR #518 multi-engine run (pending; check current PR checks; cancelled attempts are not evidence) is pending; baseline v24 run 46194629677 remains in progress. No accuracy gain or regression claim until the paired artifact is inspected.
- **Research boundary:** automatic promotion of [ɭ], [ʎ], [ɲ], [ɦ]/[β] and lexical [ɘː] remains evidence-limited; benchmark references are not independently adjudicated Narrow gold.
- **Release disposition:** research-ready, not release-ready.


## Benchmark queue correction — 2026-11-29

The previously listed v25 multi-engine run 46197072152 was cancelled during PR-head updates. The current PR #518 multi-engine run is pending; check the live PR checks for the active run ID. The v24 baseline run 46194629677 remains in progress. No benchmark uplift is accepted until a completed artifact is inspected.


## Narrow v26 contextual audit — 2026-11-29

- **Context analysis:** DONE_VERIFIED for the v21 artifact as a diagnostic review. Exact corpus counts, Hangul position classes and limitations are recorded in `research/NARROW-V21-CONTEXTUAL-ERROR-ANALYSIS.md`.
- **Python/browser implementation:** PARTIAL pending exact-head CI. Added optional word-initial ㅟ [ɥi] alongside [wi], and optional word-initial ㅎ+ㅚ [ɸwe]. Primary outputs remain [y], [ø] and [h]; no candidate is selected.
- **[n]→[ɲ]:** existing candidate correctly matches same-word coda ㄴ before ㅈ/ㅉ/ㅊ; SIGMORPHON shows 41 edits in this environment. No general nasal-palatalization rule added.
- **[l]→[ɭ]:** existing optional coda variants are context-restricted; 491/543 UGTPHON and 165/192 SIGMORPHON edits are coda ㄹ. Do not select without speaker/audio/prosodic evidence.
- **[l]→[ʎ]:** geminate/high-front-vocoid candidate exists. The separate coda ㄹ-before-affricate cluster is not directly adjudicated; remains evidence-limited and unimplemented as a categorical rule.
- **[ʌ]→[ɘː]:** 39 SIGMORPHON tokens align to quality+length change and all are token-initial; lexical length cannot be inferred from ㅓ or word position alone. No general rule added.
- **[h]→[ɦ]:** existing same-word postsonorant candidates remain unselected. Morphology, dialect, speech rate and Accentual Phrase position remain unknown; cross-word sandhi was not tested by the token-level paired artifact.
- **[y]→[i] / [ø]→[e]:** reinterpreted as diphthongal ㅟ [ɥi]/[wi] and ㅚ [we] contexts, not simple vowel replacement. v26 adds the two word-initial candidates noted above.
- **Release disposition:** research-ready, not release-ready. v26 exact-head System Verify and paired benchmark remain pending; independent Narrow gold is still unavailable.


## v27 contextual coronal-palatalization update — 2026-11-29

- **New source-backed candidates:** Chung (2007), Chapter 2 §4, pp. 27–31 describes /s, s', n, l, r/ as alveolo-palatal before /i, y, ɨ/. Python and browser now expose unselected candidates for onset ㄴ before ㅣ/ㅟ/ㅡ ([ɲ]), onset ㄹ before ㅣ/ㅟ/ㅡ ([ɾʲ]), and ㅅ/ㅆ before ㅟ/ㅡ ([ɕʰ]/[ɕ͈]). The existing geminate-lateral candidates also include ㅟ/ㅡ.
- **No primary output changes:** candidates remain unselected; [ɾʲ] is explicitly an IPA approximation of the source's [rʲ]. No candidate-oracle metric is presented as accuracy.
- **Still evidence-limited:** coda ㄹ before ㅈ/ㅉ/ㅊ [ʎ] is not directly supported by the new source; lexical [ʌ]→[ɘː] cannot be inferred from word position; cross-word /h/ is outside the token-level benchmark.
- **v26 benchmark:** exact primary Narrow score was 72.21% (UGTPHON) and 51.30% (SIGMORPHON), identical to v21; CER 4.55% and 9.88%, respectively. The v26 changes were candidate-only. Corpus references are not independently adjudicated Narrow gold.
- **v27 disposition:** PARTIAL pending exact-head Python, browser, wheel, source-integrity and paired benchmark CI. Do not call this release-ready until v27 checks complete and the candidate expansion is reviewed for false positives and runtime parity.


## v27 exact-head verification result — 2026-11-29

- Exact code head verified: f2e67c91deb10bbcf21b73c8eb994b708f5d4ca5.
- Initial v27 CI exposed a stale Python result version (26), an overbroad onset ㄴ→[ɲ] candidate for 니, and a clean-wheel script pinned to v25. These were corrected. The onset ㄴ candidate is now limited to ㅟ/ㅡ; the existing non-word-initial 늬 candidate remains distinct.
- System Verify 46245412395: PASS. Python regression/data integrity PASS; browser regression/build PASS with 1,529/1,529 tests; clean wheel installation PASS; public-page build and generated-page verification PASS; source redistribution rights gate PASS.
- UGTPHON validation 46245412401: PASS, 275 rows. Native-vs-g2pk diagnostic 46245412405: PASS, 2,702 paired tokens; native exact 52.7387%, CER 9.0130%; g2pk exact 53.1088%, CER 9.2337%. This is a broad diagnostic and is not the Narrow benchmark.
- External broad IPA diagnostic: 2,702 scored, exact 52.7387%, CER 9.0130%, one unresolved, zero engine errors. Browser broad output matches. This does not establish Narrow accuracy.
- Comprehensive v27 Narrow benchmark remains pending. Run 46243831604 is executing the multi-engine comparison on a preceding code head; exact-head run 46245412394 is queued behind it under non-cancelling workflow concurrency. Do not cancel the active run or claim v27 benchmark uplift until exact-head A/B artifacts are inspected.
- Disposition: code/test/build acceptance gates are DONE_VERIFIED; comprehensive benchmark is TODO / concurrency wait; release readiness remains blocked on paired multi-engine evidence and independent Narrow adjudication.


## v27 compositional Narrow Exact correction — 2026-11-29

- **Exact head:** `fb3117cbe1b89f6ecdf62ae37a507f14aa5cac27` for the verified Narrow/composition implementation; subsequent validation-only and documentation commits are on the same PR branch.
- **Narrow benchmark:** run [46272187711](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46272187711), artifact `15314432896`, PASS. UGTPHON **205/2,702 = 7.6240% Exact**, **19.1652% CER**. SIGMORPHON **71/998 = 7.1142% Exact**, **20.6253% CER**. Exact/CER use the same primary-plus-variant output set and preserve IPA diacritics.
- **Compositional set:** Narrow Exact now includes all compatible combinations of non-overlapping variant sites within one eojeol. The output-set contract explicitly declares `eojeol-local-compositional-closure`; cross-eojeol Cartesian products are omitted. No separate alternative-coverage score is used.
- **Why earlier 90% values are invalid:** 90.5625% / 70.6413% set-membership and 72.2058% / 51.3026% primary-form values came from a pre-diacritic-preserving normalization path. Those numbers are historical lossy-normalization diagnostics, not current Narrow Exact and not phonetic accuracy. The new normalizer preserves all diacritics and only normalizes tie-bar and boundary notation.
- **Exact-head software verification:** Browser G2P [46272187633](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46272187633) PASS, 1,537/1,537 tests. System Verify [46272187620](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46272187620) PASS: Python regression/data integrity, clean wheel, Browser regression/build, source redistribution rights and generated-page checks. Official NIKL metadata-only inventory SKIPPED by policy.
- **Remaining evidence gate:** UGTPHON and SIGMORPHON are lexical IPA references, not independently adjudicated speaker-/dialect-/style-specific Narrow gold. Dominant vowel-quality mismatches (`a/a̠`, `ʌ/ʌ̹`, `o/o̞`, `ɛ/ɛ̝`, `e/e̞`) are not converted into blanket rules from the corpus labels. Need independent source/context evidence or matched audio adjudication.
- **Still pending:** exact-head multi-engine Strict/Soft comparison [46272187601](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46272187601) is queued behind the earlier non-cancelling run 46269579361. No current Strict/Soft score is claimed from the pending run.
- **Disposition:** compositional Narrow output and its benchmark are DONE_VERIFIED; independent Narrow accuracy remains BLOCKED by reference adjudication; multi-engine Strict/Soft comparison remains TODO / concurrency wait. Research prototype, not release-ready.


## v27 final exact-head refresh — 2026-11-29 15:20 UTC

- **Latest branch head:** `7a23f5cb2b10230ac71fccd91953f082387c41dd`; latest code/test head remains `004e41c0cdf2d65e9ee9454a4ee0bf42c99454ae` (subsequent commits updated the coverage matrix, handoff and this audit only).
- **Narrow Exact/CER:** [run 46277679444](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46277679444), artifact `15317076517`, PASS on latest branch head. UGTPHON 206/2,702 = **7.6240%**, CER **19.1616%**; SIGMORPHON 73/998 = **7.3146%**, CER **20.5628%**. Profile v27, set-valued Exact/CER, diacritic-preserving normalization, eojeol-local compositional closure.
- **System Verify:** [run 46277672701](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46277672701), PASS on latest branch head. Browser tests **1,542/1,542**, Python regression/data integrity, clean wheel, source redistribution rights, build and generated-page verification passed. Official NIKL metadata-only inventory was SKIPPED by policy.
- **Master/research artifacts:** [run 46277672693](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46277672693), PASS; corpus artifact uploaded.
- **Full multi-engine Strict/Soft:** [run 46277679387](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46277679387) remains pending with no jobs/artifact at last inspection; do not claim a current full-corpus paired score.
- **External UGTPHON diagnostic:** [run 46277679329](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46277679329) remains in progress at the pinned test-split step.
- **Disposition:** the compositional Narrow Exact implementation and current software verification are DONE_VERIFIED. Full Strict/Soft multi-engine comparison and independent layer-matched Narrow gold remain PARTIAL/BLOCKED. Research prototype, not release-ready.

## 2026-11-30 continuation audit — v28.1

**Repository state:** work remains on PR #518 branch `feat/narrow-oe-glide-beta-context-v25-2026-11-29-currenthead`; latest documented checkpoint before this audit update is commit `e54bbc0115773398ce67cd21844392e6fd320748`. PR #518 is still a feature/research branch, not a release. The completed paired benchmark is on earlier code head `8c7f50cc3189032dd9aec12a552427f60ccc8041` (run 46372472238): UGTPHON 97.1873% / CER 0.3885%; SIGMORPHON 90.0802% / CER 1.3757%.

**DONE_VERIFIED**
- The paired benchmark above completed and produced artifact `15354698856`.
- Direct comparison of the pinned SIGMORPHON test split and pinned WikiPron Korean narrow TSV found exact sequence matches for all 183 length-marked rows.
- The 39 `ɘː` rows have separate item-level Wiktionary optional `ɘ(ː)` review; the other 133 are not asserted optional.
- UGTPHON contains a repeated post-coda, non-initial ㅢ reference pattern. The evidence record separates 15 [i] benchmark-style cases from the one [e] NIKL-supported case.

**PARTIAL — awaiting current-head CI**
- JS now projects marked broad IPA vowel candidates (NIKL §4/§5 and research-only mid-front merger) into the Narrow Exact output set instead of leaving them stranded in the broad layer.
- Python Narrow now promotes the corresponding broad IPA candidates into its own Narrow variant set.
- Post-coda non-initial ㅢ [i] is labelled `benchmark-correlated-IPA-notation-candidate-only`; it is not described as a normative phonological rule and is never selected automatically.
- New JS and Python tests assert that these candidates are members of Narrow Exact and retain their evidence status.
- The 183-row lineage audit is now executable in `scripts/audit_sigmorphon_wikipron_optional_length.py`; its exact-head run is still pending.

**TODO / BLOCKED**
- Re-run paired UGTPHON/SIGMORPHON Narrow Exact and CER on the latest branch head; acceptance: both benchmark jobs green, artifact available, no regressions in primary IPA, and the new candidate memberships visible in the report.
- Complete Python/browser parity and full regression suites; acceptance: all relevant CI jobs green and no schema/generated-artifact drift.
- Review the remaining 133 SIGMORPHON length entries against exact Wiktionary page revisions before adding optional-length candidates; acceptance: item-level optionality evidence and attribution, not merely exact WikiPron lineage.
- Obtain speaker-matched audio or specialist adjudication for the residual allophone/reference-style cases; until then, keep hypotheses and reference conventions unselected.

**Readiness:** still a research prototype. The prior completed benchmark is strong set-valued coverage, but the newest engine changes are not yet benchmark-verified and source-style candidates must not be represented as independently validated pronunciation rules.

## Narrow v29 exact-head verification — 2026-11-30

- **DONE_VERIFIED:** PR #521 code head 22b6413271e18c6ad28e08673639e0fd770c910f; System Verify [46521622162](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521622162) passed Python regression/data integrity, Browser regression/build and clean wheel installation. NIKL metadata-only inventory was skipped by policy.
- **DONE_VERIFIED:** paired Narrow Exact/CER [46521622454](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521622454), artifact 15426389314: UGTPHON 2,648/2,702 (98.0015%), CER 0.3037%; SIGMORPHON 933/998 (93.4870%), CER 0.7608%; zero engine errors. The audit verified 183/183 length-bearing SIGMORPHON↔WikiPron rows and 11/11 exact optional first-syllable Wiktionary headwords.
- Against v28, exact matches increase by 5 UGTPHON and 34 SIGMORPHON; CER improves by 0.0177 and 0.6149 percentage points. Eleven newly audited optional first-syllable entries account for 11 SIGMORPHON matches. Do not describe these gains as acoustic accuracy.
- Provenance of exact matches: UGTPHON 165 primary, 585 source-backed phonetic, 1,891 reference-convention-only, 7 research-hypothesis-only; SIGMORPHON 54, 278, 598, 3 respectively. Reference-convention-only matches dominate both totals.
- Output-set cardinality remains median 4 / p95 36 / max 801 for UGTPHON (15 tokens >100), median 4 / p95 24 / max 90 for SIGMORPHON. The maximum 801 predates v29 and is not a new regression; long-token composition remains a TODO requiring evidence-group diagnosis before any deterministic cap/pruning change.
- **PARTIAL:** multi-engine parity run [46521621828](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46521621828) is pending without jobs/artifact.
- **BLOCKED:** independently adjudicated speaker-/dialect-/style-matched Narrow IPA gold/audio is unavailable. The other 133 length-bearing rows lack page-level optionality review; 22 of the 39 ɘ(ː) cases remain unpromoted without independent lexical evidence.
- **Disposition:** software-verified research prototype; not release-ready or independently research-certified.

## 2026-12-01 — Narrow IPA serialization diagnostic

- **DONE_VERIFIED:** downloaded and inspected schema-v5 artifact 15465440360 from run 46603399715; formatting-only sensitivity counts were recomputed on the same scored rows.
- Literal NFC Exact remains 53/2,702 UGTPHON (1.9615%) and 0/998 SIGMORPHON. Deleting dots and tie bars together, solely as a non-scoring diagnostic, yields 165/2,702 (6.1066%) and 54/998 (5.4108%). These counterfactuals are not Exact and must not replace the headline.
- The artifact's largest residual segment edits are a→a̠, ʌ→ʌ̹, o→o̞, l→ɭ, ɛ→ɛ̝ and e→e̞; these encode phone/feature differences and are not serialization normalization targets.
- **TODO:** specify and test a source/profile-specific affricate segment inventory; preserve syllable-boundary annotation as a separate dimension and represent missing gold boundaries as unknown.
- **BLOCKED:** independent speaker-/dialect-/style-matched Narrow gold remains unavailable. No engine behavior or scoring changed; research prototype, not release-ready.
- Full methodology and counts: [Narrow IPA serialization diagnostic](../research/NARROW-IPA-SERIALIZATION-DIAGNOSTIC-2026-12-01.md).


## 2026-12-01 — Narrow v30 affricate serialization verification

- **DONE_VERIFIED:** explicit tie-bar serialization for Korean affricates implemented in both Python and Browser Narrow profiles; profile registry/version is v30. Rule matching and candidate generation happen before serialization. Broad and Phonemic are unchanged.
- **DONE_VERIFIED:** clean wheel installation, Python regression/data integrity, Browser regression/build and redistribution-rights gate passed in System Verify [46641890276](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46641890276).
- **DONE_VERIFIED:** strict single-primary NFC Narrow benchmark [46641890328](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46641890328), artifact 15486157200: UGTPHON 58/2,702 Exact (2.1466%), CER 32.6466%; SIGMORPHON 0/998 Exact (0%), CER 32.8249%.
- Against v29, UGTPHON gains five primary Exact matches; SIGMORPHON remains at zero. CER improves by 3.5517 percentage points (UGTPHON) and 3.6929 points (SIGMORPHON). Tie-bar counts now match gold (870/870 and 325/325). This is serialization/reference agreement, not acoustic accuracy.
- Remaining dominant segment edits: a→a̠ (2,058/768 occurrences), ʌ→ʌ̹ (1,266/363), o→o̞ (897/291), l→ɭ (543/192), ɛ→ɛ̝ (463/—), e→e̞ (436/92); SIGMORPHON additionally l→ʎ (57), n→ɲ (43), h→ɦ (33). These are not global normalization targets. Vowel marks may reflect reference transcription conventions; lateral/nasal/h distinctions require exact-environment primary evidence or matched audio before promotion.
- Syllable dots remain intentionally present; gold has no explicit dots, and absent boundaries are unknown rather than absent. Typed explicit/unknown boundary representation remains **TODO**.
- **BLOCKED:** independent speaker-/dialect-/style-matched Narrow gold/audio is still unavailable. The project remains a research prototype, not release-ready or independently acoustically certified.
- Full counts and methodology: [Narrow IPA v30 serialization diagnostic](../research/NARROW-IPA-SERIALIZATION-DIAGNOSTIC-2026-12-01.md).


## 2026-12-01 — literature review of remaining Narrow IPA errors

- **DONE_VERIFIED:** 20-paper search and synthesis (13 included) stored in [the Korean Narrow IPA evidence review](../research/Research%20the%20phonetic%20causes%20of%20the%20remaining%20Korean%20Narrow%20IPA%20discrepancies%20in.md), with exact citations and quoted evidence preserved.
- **Decision:** no residual allophone was promoted to primary. Vowel diacritics are not established as universal acoustic targets; Seoul vowel change and /ɛ/–/e/ overlap make them unsafe as orthography-only rules. Coda [ɭ] is variable and prosody-conditioned; lateral palatalization is gradient. Direct empirical support for the exact coda [ɲ], /h/, [kx]/[ç] and ㅟ [ɥ]/[wi] environments was insufficient in the reviewed sources. Sibilant fronting is empirically supported but socially/contextually variable.
- **Disposition:** retain evidence-backed variable candidates as unselected; defer unsupported exact-environment hypotheses. Require matched audio or direct primary evidence before deterministic promotion. The v30 tie-bar serializer remains the only new primary change from this discrepancy review.
- Full paper list, quotes and recommendation matrix: [evidence review](../research/Research%20the%20phonetic%20causes%20of%20the%20remaining%20Korean%20Narrow%20IPA%20discrepancies%20in.md).


## 2026-12-01 — terminal boundary metadata correction

- **DONE_VERIFIED:** removed false terminal syllable boundaries. The pipeline now emits an internal syllable boundary only when a next syllable exists, and emits word boundaries only when explicitly marked by the parser.
- Regression cases cover a one-syllable word, a multisyllabic word, a two-word input and mixed syllable/word boundaries.
- System Verify [46644068487](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46644068487): Python regression/data integrity, Browser regression/build and clean wheel all PASS. Official NIKL metadata-only inventory skipped by policy.
- Strict Narrow benchmark [46644068549](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46644068549) PASS; v30 IPA scores unchanged.
- **TODO:** explicit-vs-unknown boundary annotation status and IPA-offset mapping; this is distinct from the now-correct source-offset boundary list.


## 2026-12-01 — Narrow v31 nucleus-conditioned vowel-quality rules

- **IMPLEMENTED:** Python and Browser Narrow now apply the shared reference-profile mappings: ㅏ/ㅑ/ㅘ→[a̠], ㅓ/ㅕ/ㅝ→[ʌ̹], ㅗ→[o̞] (but ㅛ /jo/ remains [jo]), and ㅔ/ㅖ/ㅞ→[e̞]. Broad and Phonemic are unchanged.
- **Evidence:** v30 scored rows show 100% agreement for each of these nucleus classes across UGTPHON and SIGMORPHON: [a̠] 2,070/2,070 and 820/820; [ʌ̹] for short vowels 1,274/1,276 and 364/403, with remaining [ɘː] cases all length-marked; [o̞] 899/899 and 313/313; [o] for ㅛ 49/49 and 32/32; [e̞] 438/438 and 102/102.
- **Not generalized:** ㅐ/ㅒ/ㅙ and ㅚ differ systematically between corpora and remain profile/evidence-limited. Optional [ɘː] remains unselected unless engine lexical data attests length.
- **Offline counterfactual only:** same v30 scored rows yield UGTPHON 183/2,702 Exact and 23.8984% CER; SIGMORPHON 0/998 Exact and 23.4420% CER. These are not official v31 benchmark results.
- **Acceptance pending:** Python/browser CI and official strict v31 benchmark. Full distribution table and method: [vowel-quality context analysis](../research/NARROW-VOWEL-QUALITY-CONTEXT-ANALYSIS-2026-12-01.md).


## 2026-12-01 — v31 primary-literature scope clarification

The earlier statement that no vowel marks were promoted is superseded by the v31 source-nucleus-conditioned reference rules. These are deterministic Narrow primary outputs, but they are reference-profile targets rather than universal acoustic laws. Umeda (2022) documents generation-conditioned changes in /əː/ and an unstable /e/–/ɛ/ contrast among younger Seoul speakers (https://doi.org/10.11435/gengo.Supplement.2.0_25); Kim & Park (2019) find vowel-length distinction in late-stage loss among Seoul/Gyeonggi speakers (https://doi.org/10.18842/klaces.2019.15.3.004); Kang & Kong (2016) report age-/gender-conditioned /o/-raising (https://doi.org/10.13064/KSSS.2016.8.4.039). The v31 [o̞] mark is therefore a corpus/reference serialization target, not a universal claim about contemporary Seoul /o/. [a̠]/[ʌ̹] remain reference targets pending matched acoustic validation; [ɛ̝]/[ɛ] and [ø̞]/[e̞] remain cross-corpus alternatives; [ɘː] requires lexical length evidence and an explicitly conservative reference profile. See the [full vowel context analysis](../research/NARROW-VOWEL-QUALITY-CONTEXT-ANALYSIS-2026-12-01.md).


## Follow-up — Narrow consonant and glide discrepancy reconciliation (2026-12-01)

The user's requested consonant/glide families were reconciled against the current Python and Browser Narrow implementations and the existing v20–v22 evidence reviews. This is not a new engine architecture and does not duplicate the existing rule handlers. The full mapping, source scope, and acceptance boundaries are recorded in [Narrow consonant and glide discrepancy analysis](../research/NARROW-CONSONANT-AND-GLIDE-DISCREPANCY-ANALYSIS-2026-12-01.md).

- **Already primary in the declared Narrow profile:** vowel-conditioned word-initial /h/ [ç]/[x]/[ɸʷ]; intervocalic voiced /h/ [ʝ]/[ɣ]/[β]/[ɦ]; restricted onset ㄴ→[ɲ] before glide-initial nuclei; and restricted /s/ palatalization before ㅣ/ㅖ/ㅑ. These are source-/nucleus-/position-conditioned, not global substitutions.
- **Already represented as unselected variants:** coda ㄹ [ɭ] with source-conditioning metadata; geminate/high-front lateral [lʲ]/[ʎ]; coda ㄴ [ɲ]/[nj] before ㅈ/ㅉ/ㅊ; post-sonorant /h/ [ɦ]/[ʝ]/deletion and ㄹ+ㅎ interactions; /s͈/→[ɕ͈] alternatives; /kʰ/→[kx] before ㅡ and [cç]/[kç] before ㅣ; and ㅟ [wi]/[ɥi] alternatives.
- **Not promoted:** categorical coda [ɭ], generalized [ʎ], coda [ɲ] before affricates, fortis [ɕ͈], [kx]/[cç], or one universal ㅟ realization. These need exact-context, speaker/task-matched acoustic evidence or a named reference profile.
- **Verification correction:** current-head System Verify [46654727701](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46654727701) FAILED (Browser: 19 assertions; Python: 3 assertions; clean wheel installation passed). Strict primary benchmark [46654727774](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46654727774) FAILED before producing its Exact/CER report; its artifact contains only the optional-length audit. Multi-engine diagnostic [46654727952](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46654727952) and external UGTPHON diagnostic [46654728144](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46654728144) passed, but do not satisfy strict benchmark acceptance.
- **Historical v31 next-step note — superseded:** stale assertions were repaired; current-head System Verify and strict v31 primary Exact/CER passed (46678055628 and 46678054930). The active acceptance gate is now the v32 coda-n rule on the current PR head.



## 2026-12-01 continuation — v31 and requested consonant/glide families

**Audit status: PARTIAL, not release-ready.** v31 vowel-quality mappings are in the Narrow primary output in Python and Browser runtimes. The diagnostic artifact at head `10513ca51ff8258b19a06404af140cb46e24aecb` reports UGTPHON 183/2,702 Exact (6.7728%), CER 23.8984%, and SIGMORPHON 0/998 Exact, CER 23.4420%; this is diagnostic-only, not the accepted strict benchmark. A later strict benchmark failed on stale tests before producing the report; the tests were reconciled and current-head CI is pending.

The expanded consonant/glide audit is documented in `research/NARROW-CONSONANT-AND-GLIDE-DISCREPANCY-ANALYSIS-2026-12-01.md`. Existing deterministic Narrow rules for context-conditioned `ㅎ` and restricted lenis `ㅅ` were preserved. Coda lateral retroflexion/palatalization, coda nasal palatalization before affricates, post-sonorant `ㅎ`, fortis `ㅆ`, aspirated velar frication, and ㅟ variants remain unselected alternatives where exact realization is speaker-, dialect-, generation- or prosody-dependent.

Primary-source update: Crosby & Dalola (2021), DOI 10.3765/plsa.v6i1.5002, supports lateral palatalization before high-front vocoids and finds retroflexion especially near pauses. Ha & Hwang (2025), DOI 10.15811/jkl.2025..115.010, reports alveolar /n/ before /i/, mostly partial /s/ retraction before /i/, and variable palatal shift of /k/ before /i/; its abstract does not support categorical [ɲ], [ɕ͈], [cç] or [kx]. The ㅟ sources confirm [y]/[wi] speaker/variety alternatives; [ɥ] belongs to a contraction path when /ㅟ/ is monophthongal, not a universal standalone output.

Acceptance gates still open: current-head System Verify, Browser regression, Python regression/data integrity, strict primary Exact/CER benchmark, and Python/Browser contextual-alternative parity. Do not mark the consonant families DONE_VERIFIED until these gates and source-specific tests pass.


## 2026-12-01 — v31 current-head verification correction

The earlier note reporting v31 test failures is superseded. Current PR head 633c3ec36ade9805a59aa5867b43227d2d5b0696 passed System Verify [46678055628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46678055628): Python regression/data integrity, Browser regression/build and clean wheel installation all passed; NIKL metadata-only inventory was skipped by policy. Strict primary Narrow Exact/CER [46678054930](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46678054930) also passed and produced report artifact 15503762225.

Verified scores (single primary output, strict NFC-only): UGTPHON 183/2,702 Exact (6.7728%), CER 23.8984%; SIGMORPHON 0/998 Exact, CER 23.4420%. These are strict reference-string agreement metrics, not independent acoustic accuracy. Candidate-oracle results remain diagnostic only. No blanket l→ɭ rule was promoted: a global offline replacement improves CER but collapses coda, geminate/onset, speaker and prosodic distinctions. The exact contextual disposition and updated ledger are in [the consonant/glide discrepancy analysis](../research/NARROW-CONSONANT-AND-GLIDE-DISCREPANCY-ANALYSIS-2026-12-01.md).



## Final verification on the expanded-analysis head — 2026-12-01

The final research addendum is committed at head b27bd024d421987e21a48275fbc2abe357661d1d. On this exact head:
- System Verify [46680897990](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46680897990) PASSED: Python regression/data integrity, Browser regression/build, clean wheel installation; NIKL metadata-only inventory skipped by policy.
- Strict primary Narrow Exact/CER [46680920828](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46680920828) PASSED; inspected artifact 15504518917.
- Results are unchanged: UGTPHON 183/2,702 Exact (6.7728%), CER 23.8984%; SIGMORPHON 0/998 Exact, CER 23.4420%.
- Multi-engine diagnostic [46680920760](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46680920760) remained pending at final check; it is supplementary, not a release gate.


## 2026-12-01 — v32 coda nasal palatalization implementation

Implemented a new exact-environment Narrow rule: same-word coda ㄴ before ㅈ/ㅉ/ㅊ selects [ɲ], retaining [nj] as an unselected alternative. Evidence: Kim (2011, Chapter 2 §2.3, pp. 23–24) summarizes Lee (1996) as describing /n/→[nj]/[ɲ] before /i,j,tɕ,tɕ͈,tɕʰ/. This is a descriptive second-hand source, not matched acoustic evidence; the selected compact [ɲ] is a declared profile choice, not a universal speaker claim. Python and Browser implementations were changed together; profile ID/version is v32. Regression tests cover four positive forms, two negative controls, multi-site composition and lexical-length composition. Current-head System Verify and strict benchmark were pending at the time of this note; task remains PARTIAL until those gates pass. Full details: [research addendum](../research/NARROW-CONSONANT-AND-GLIDE-DISCREPANCY-ANALYSIS-2026-12-01.md).


## 2026-12-01 — v33 geminate lateral palatalization

Implemented primary [ʎ] for the second member of a same-word ㄹㄹ geminate before /i,j/; [lʲ] remains an unselected gradient alternative and the first coda member remains [l]. The environment is limited to ㅣ/ㅑ/ㅒ/ㅕ/ㅖ/ㅛ/ㅠ; ㅟ and ㅡ are excluded. Crosby & Dalola (2021) provide direct F2 evidence for gradient palatalization; the categorical [ʎ] description is Kang (2017) as summarized in that study. This is a profile-level selection, not a universal speaker claim. Python/Browser trace provenance and positive/negative tests are added. Current-head System Verify and strict primary benchmark remain pending; v33 is PARTIAL until those gates pass. Details: [research analysis](../research/NARROW-CONSONANT-AND-GLIDE-DISCREPANCY-ANALYSIS-2026-12-01.md).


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


## v33 dot-normalized diagnostic and residual phonetic review — 2026-12-01

**Research evidence:** v33 strict benchmark [46723993899](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993899), artifact 15527368259, was reanalysed directly from scored primary records. After NFC and removal of literal syllable dots only:

| Dataset | Strict Exact | Dot-normalized Exact | Strict CER | Dot-normalized CER |
|---|---:|---:|---:|---:|
| UGTPHON | 183/2,702 (6.7728%) | 1,529/2,702 (56.5877%) | 24.1844% | 5.6562% |
| SIGMORPHON | 0/998 (0%) | 591/998 (59.2184%) | 22.8199% | 6.7035% |

The dot-normalized result is a diagnostic, not a new strict score and not an acoustic-accuracy estimate. It removes only literal dots; all phonetic symbols and diacritics remain significant.

**Residual discrepancy disposition:** [l] vs [ɭ] remains prosody/speaker/dialect-conditioned; [h] vs [ɦ] remains variable after sonorants; [ɲ] vs [n] is a cross-corpus annotation disagreement within the scoped coda-affricate environment; [s͈] vs [ɕ͈] remains unselected due age/gender/position-conditioned evidence; [ɛ̝] vs [ɛ] and [ø̞] vs [e̞] remain corpus/generation conventions; [kx]/[kç] and [ɥi] remain candidates. No primary phonetic rule was changed because the available evidence does not identify a deterministic Hangul-only selection for these tokens.

**Implementation:** draft PR #525 adds a primary-only dot-normalized Exact/CER diagnostic to the existing strict benchmark, bumps the report schema to v6, and adds a CI validator. Strict scoring remains unchanged. Unit tests cover dot-only removal and preservation of tie bars, aspiration, diacritics and length.

**Status:** DONE_VERIFIED for the dual-metric implementation on code SHA 527a68f51097db6d18bb8d6e0e83694ca7499e13. Narrow benchmark run 46736185951 PASS (schema v6; artifact 15533814636); System Verify run 46736200114 PASS (Python regression/data integrity, Browser 1,689/1,689, clean wheel); exhaustive test-case register extraction run 46736200054 PASS. Multi-engine diagnostic run 46736319338 remains BLOCKED/CANCELLED before any job was allocated. The acoustic-validation gate remains BLOCKED on independent matched audio/expert adjudication.

## 2026-12-02 — Narrow v34 six-corpus scoring gate

The former paired Narrow v34 workflow reported only UGTPHON and SIGMORPHON, while the repository's pinned open-corpus preparation already produced Seoul SLR113, K-SPAN Modern, K-SPAN Conservative, and IPA-Dict Korean. The benchmark CLI now accepts all six tracks, and the existing multi-engine workflow invokes the same Browser Narrow v34 scorer after the four supplemental corpora have been prepared.

The benchmark preserves two distinct metrics: strict NFC primary-only Exact/CER and a diagnostic that removes only literal syllable dots. IPA-Dict multi-pronunciation entries are excluded from primary-only scoring with explicit counts; the code never chooses the first variant as if it were canonical. Seoul's gold is phonemic word-level IPA, not narrow phonetic gold. These are reference-agreement measurements, not independent acoustic accuracy.

**Audit disposition: PARTIAL / verification pending.** The code and test changes are committed on PR #527 at implementation checkpoint `0e8fe9bf4c9bbb973f321a7a1293917cc1977633`. No six-corpus run or scores have yet been verified. The workflow is configured to upload only the six-track aggregate metrics and a machine-readable BLOCKED status if supplemental preparation is unavailable. Release readiness is unchanged: Narrow remains a research profile pending independent acoustic adjudication and other existing release gates.


### 2026-12-02 CI feedback — scorer eligibility ordering

The first exact-head CI attempt (`7bc9ad843b957b32caf44a01ac1b59c18bbeb344`) failed in both Narrow benchmark workflows because the ambiguity filter inspected comma-separated IPA before checking Hangul-token eligibility. UGTPHON's aligned multi-orthographic record `크크,키키,킥킥` therefore triggered a false ambiguous-reference error. Contract/adapter tests themselves passed (24/24 and 14/14 respectively); no benchmark metrics were produced and downstream multi-engine jobs were skipped.

The scorer now checks `canonical` against the single-Hangul-token contract first. Ineligible multi-orthographic rows proceed to the existing scorer eligibility filter; ambiguous IPA references on eligible Hangul tokens are still not resolved by arbitrary first-choice selection. The exact-shape regression test is committed. Scorer commit `292907fab358698e1e2c978c2a4232070f0904af`; test commit/current head `22dcd978eca7c97346ac8f91e1218fc5590b9de6`.

**Status: PARTIAL.** Corrected-head CI is not yet available through the connected GitHub API, and no workflow-dispatch action is exposed. The paired Narrow and full multi-engine workflows must run on the corrected SHA before six-corpus scores can be accepted. No score is inferred from the failed attempt.


## 2026-12-02 — Narrow v35 contextual mismatch-rule integration

The v35 continuation implements two missing, tightly scoped candidate paths identified by the v34 mismatch audit:

- `ɲ → n`: same-word coda `ㄴ` before `ㅈ/ㅉ/ㅊ` now exposes unselected `[n]` alongside primary `[ɲ]` and existing `[nj]`. This is specifically a UGTPHON-correlated reference-notation alternative; SIGMORPHON aligns with `[ɲ]`. It is not selected as a universal phonetic realization.
- `h → ɦ`: post-sonorant voicing candidates now include same-word coda `ㄹ` as well as `ㄴ/ㅁ/ㅇ`; `[ʝ]` remains a compositional hypothesis only when the onset is already palatalized `[ç]`. Primary `[h]/[ç]` is unchanged. Existing liquid interaction candidates remain distinct.

The v34 `[ɛ̝]`/`[ø̞]` primary targets and `[ɛ]`/`[e̞]` reference alternatives are preserved. The two `[ɘː]` patterns remain limited to the exact 39-word optional-length subset or an already dictionary-length-marked lexical candidate. No general short-`[ʌ̹]` lengthening rule was introduced.

**Status:** PARTIAL — Python and Browser implementations, provenance metadata, v35 profile identifiers, and regression tests are committed in PR #528. Exact-head CI is not available yet; local tests could not run because the session has no GitHub DNS/network checkout. Do not report v35 benchmark gains or mark the new rules DONE_VERIFIED until exact-head CI and the paired Narrow artifacts are inspected.


## v35 final verification

Exact implementation head `50970a88e31bf366902e1b98249f123a78077778` passed System Verify and paired Narrow workflows. Python and Browser regression suites, clean-wheel profile check, redistribution-rights gate, generated-page verification, pinned corpus preparation, optional-length audit, scoring contract, primary Exact/CER and full token-error audit all passed. Dot-normalized primary results: UGTPHON 68.43% Exact / 3.90% CER; SIGMORPHON 58.12% Exact / 6.61% CER; no engine errors.

The six-corpus multi-engine workflow has been updated from v34 to v35 but is still queued behind an older long-running run. Its six dataset scores remain BLOCKED/PENDING. The repository is therefore research-ready for the next benchmark iteration, not release-ready: independent audio-backed adjudication and Ukrainian target-adaptation validation remain outstanding.
