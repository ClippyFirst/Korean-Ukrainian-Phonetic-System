# Korean–Ukrainian Phonetic System

## Start here

- **Using the service:** [public web app](https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/) · [short user guide](docs/WEB-SERVICE-USER-GUIDE.md)
- **Running programmatically:** [CLI and JSON API guide](docs/cli-and-api.md) · [Broad API example](examples/api-request.json) · [Narrow v36 API example](examples/api-request-narrow.json)
- **Understanding the method:** [self-contained public methodology with inline Native/Narrow tables](system.html) · [printable Native table](docs/CLIPPYFIRST-NATIVE-KOREAN-UKRAINIAN-TABLE.md) · [printable Narrow v36 table](docs/CLIPPYFIRST-NARROW-V36-KOREAN-UKRAINIAN-TABLE.md)
- **Technical implementation and evidence:** [documentation index](docs/README.md) · [IPA→Ukrainian target contract](docs/ukrainian-target-layer.md) · [research acceptance gates](research/ACCEPTANCE-GATES.md)

This README retains detailed engineering notes, dated benchmark snapshots and historical research checkpoints. For the current user-facing explanation, start with `system.html`; do not treat old dated sections below as current runtime documentation. Current Narrow v36 target-adapter acceptance is governed by DEC-2026-014; older dated notes that list an external reference set as a prerequisite for enabling the selected mappings are historical and superseded.

## Current repository state — 2026-12-30

- **Mainline implementation commit:** c4ac53902270ee430d0e540c3cb68a8ba24912ab (PR [#600](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/600)); follow-up parity regression tests merged as PR [#602](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/602), final mainline commit 1113934380fba85f8b2b8cbb00571eb9f0db25e9.
- **Latest verified mainline baseline at start of this audit:** 02f5ccd0fbd4611227b3dca72ddf006deffd5df8 (historical; not the current implementation/test commit).
- **Previous exact-main release evidence (historical):** Tests 49240074346; Verify 49240074318; Pages 49240074337; artifacts 49240074326; responsive review 49240074245.
- **Native/Narrow application parity:** both profiles use the same input, structural-analysis, Strict/Soft morphology, validation, diagnostics and API/CLI service surfaces. FastAPI exposes ipa_level=broad|narrow (Broad is the backward-compatible default); CLI single/batch paths preserve the selected profile; decomposition is profile-independent; the Browser Narrow view retains shared structural analysis and reports its own candidate availability/fallback count.
- **Profile boundaries:** Native Broad and Narrow v36 retain distinct IPA inventories, traces and Ukrainian target correspondence layers. g2pK remains a separate provider and rejects Narrow/Native Soft-only options. Unresolved/provisional segments remain fail-closed.
- **Narrow v36 target contract:** target_compatible=true for 57 selected phones/sequences; the registry has 111 rows (83 model-selected, 28 provisional); cross-runtime parity covers 36,811 IPA inputs. Source phonology remains partial-research-only.
- **PR-wide verification:** Tests [52620760912](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760912) passed Python 3.11/3.12/3.13, all runtime lock checks, Browser tests, clean wheel and teacher-corpus audit. Verify [52620760984](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760984), Browser G2P [52620760943](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760943), responsive review [52620761009](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620761009) and Narrow primary Exact/CER [52620760911](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760911) passed on the PR head.
- **Post-merge mainline verification after PR #602:** Tests [52626921759](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921759), Verify [52626921636](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921636), Pages deployment with live adversarial browser smoke [52626921681](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921681), responsive review [52626921633](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921633) and research artifacts [52626921654](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52626921654) all passed. NIKL metadata-only inventory was skipped by policy.
- **Research evidence:** the six-corpus Narrow v36 sample is in [run 50690401140](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50690401140). K-SPAN reference-aware primary Exact/CER: Modern 12.07%/24.26%; Conservative 13.60%/24.62%. These are corpus-reference comparisons, not independent speaker-level accuracy.
- **K-SPAN source integrity:** the full official v2.1 Key→WorldBet Table 1 is regression-tested. The pinned source still has 22,843 parallel-field discrepancies (Modern 13,078; Conservative 9,765); source WorldBet fields remain authoritative and are not silently replaced by Key-derived forms.
- **Remaining limits:** independent Korean IPA/audio adjudication and Ukrainian target-accuracy/reader evaluation need external reviewers and suitable reference evidence. Clean CI retrieval of the original K-SPAN file remains blocked by the Dataverse HTTP 403 and institutional-mirror DNS failure; main branch protection/rulesets remain owner-level configuration. Optional ByT5/Charsiu inference and Vite chunk splitting remain deferred.

**Readiness:** Native/Narrow application feature parity is merged and post-merge software-verified. The project remains an evidence-scoped research implementation, not an independently phonetic-certified standard.
---

## Historical repository state — methodology/adapter reconciliation 2026-12-21 (superseded)

- **Latest verified mainline baseline at start of this audit:** `02f5ccd0fbd4611227b3dca72ddf006deffd5df8`.
- **Current work:** PR #599 was squash-merged into `main` as `045ecce9ab834bec78926a2e66d6c8dc7f13d3be`. Exact-head Tests/Verify [50752089670](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50752089670) passed on PR head `962dbdce86c0665ac99ef14b6442997e5edbfcb9`; post-merge Tests [50754210356](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210356), Verify [50754210341](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210341), responsive review [50754210350](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210350), master/research artifacts [50754210354](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210354) and Pages deployment/live smoke [50754210338](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210338) all passed.
- **Target adapter:** `target_compatible=true` for the declared 57 selected Narrow v36 phones/sequences (83 model-selected rows, 28 provisional candidate-only rows); source phonology remains `partial-research-only`.
- **Shared aspiration:** [sʰ] maps to `с'` in shared/default and Narrow v36. Selected fortis outputs use project doubling (`кк тт пп сс чч`), explicitly not phonetic gemination.
- **Methodology corrections:** [il.k͈o]→`ілкко`; complex coda rows, profile-specific [ɕʰ], ㅎ approximations, palatalization conditions and vowel variant statuses follow the active implementation.
- **Current paired benchmark:** run [50690401140](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50690401140) reports Broad/Phonemic/Narrow primary Exact and CER on UGTPHON and SIGMORPHON; Broad Standard and Extended Broad are identical by contract. Narrow strict Exact is 7.29% on UGTPHON and 0% on SIGMORPHON. These are corpus-annotation agreement scores, not independent acoustic or Ukrainian target-accuracy scores.
- **Benchmark boundary:** the 11×6 table below remains a historical 2026-12-07 snapshot. The post-merge multi-engine run [50754210347](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210347) is still processing its supplemental Seoul/K-SPAN/IPA-Dict matrix; the previous current-code run recorded K-SPAN v2.1 HTTP 403 and institutional-mirror DNS failure, so no six-corpus scores are claimed.

## Historical repository state — 2026-12-14 (superseded)

- **Public service:** GitHub Pages is deployed; the mainline Pages and live practical-mode browser smoke passed.
- **Latest verified mainline baseline at start of this audit:** `c9f4327b239cc20836f0c6db34c6327f8924b13e`. PR #587 was squash-merged into `main` as `4806c0ba7f6d280ab76af115f5ece71d690ee628`.
- **Closeout:** PRs #584–#587 are merged; there are no open PRs or issues.
- **Runtime contract:** practical conversion uses browser g2pK; detailed research uses Native broad v2 or Narrow v36; only Strict and Soft morphology policies are active.
- **Narrow v36 target adapter:** `target_compatible=true` for the 57 selected phones/sequences under DEC-2026-014; 83 model-selected rows are accepted, 28 provisional rows remain candidate-only. The source-phonology profile remains `partial-research-only`; no Ukrainian target-accuracy score is claimed.
- **Seoul diagnostic:** 240/240 TextGrid files parsed; no audio downloaded. Strict source-resolved coverage was 97.037%; Soft candidate availability was 100% while source-resolved scoring coverage stayed 97.037%.
- **Exact-main verification at the audit baseline:**
- Tests [49240074346](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49240074346) — PASS on main baseline: Browser suite, Python 3.11–3.13, lock freshness, clean wheel and teacher-corpus audit.
- Verify [49240074318](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49240074318) — PASS: browser release gate, Python regression/data integrity and clean wheel; NIKL metadata-only job SKIPPED by policy.
- Pages [49240074337](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49240074337) — PASS: production deploy, public-page smoke and live browser smoke.
- Responsive review [49240074326](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49240074326) — PASS at the time; this audit adds a separate visible/keyboard table-scroll affordance.
- Research artifacts [49240074245](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49240074245) — PASS.
- Seoul corpus benchmark [49238905227](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49238905227), artifact 16728542303 — PASS: 240/240 TextGrid files parsed; 231,626 Hangul pairs and 231,625 phonemic-IPA pairs; Strict source-resolved coverage 97.037%; Soft candidate availability 100% while source-resolved scoring coverage remains 97.037%. Corpus-specific diagnostic only.
- **Repository protection:** GitHub reports `main.protected=false`; the repository rulesets collection is empty. Required status checks are therefore not enforced. Enabling branch protection/rulesets is an owner-level settings action and is intentionally not changed here.
- **CI runtime remediation — DONE_VERIFIED:** all 23 workflow files were reviewed; remaining Pages, artifact, MFA and teacher-workflow actions now use maintained Node 24-compatible majors. PEP 639 wheel license metadata and keyboard-accessible scroll cues for wide methodology tables passed exact-head and post-merge verification.
- **External/research limits:** K-SPAN v2.1 retrieval is blocked by HTTP 403 and the institutional mirror fails DNS. ByT5/Charsiu inference remains disabled by policy; NIKL metadata-only crawling is conditional and skipped in the default workflow.
- **Readiness:** PR #587 is merged and deployed; post-merge Tests, Verify, Pages/live-browser smoke, visual review, Narrow Exact/CER, core multi-engine and MFA gates passed. The supplemental six-corpus matrix remains externally blocked. The language engine remains an evidence-scoped research implementation, with target-adapter software acceptance distinct from measured target accuracy.

> **Benchmark snapshot (2026-12-07; historical diagnostic):** Native broad is v2 and Python/Browser Extended Narrow is v36. Reference-aware Exact/CER removes only U+031D, U+0339, U+031E and U+0320 from captured predictions for all 11 engine identities; gold IPA is immutable and all other phonetic distinctions remain significant. Other Narrow Type 1 allowances remain Narrow-only; Type 2 notation crosswalks remain profile-scoped; Type 3/4 changes remain research-only. The exact-head 11-engine × six-track matrix (66 cells) was regenerated successfully in [workflow 47853915868](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915868), artifact 16078073276 (SHA-256 `d167d00663058c33f6044c1ef37ad6db3bcd49303f3d10402500361faa7c798d`). Exact-head Verify [47853915876](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47853915876) passed. The new artifact reproduces the prior normalized 66-cell matrix exactly; comparison with the pre-change artifact shows only three changed cells (Narrow SIGMORPHON +1 Exact, Narrow Seoul −14 Exact, Narrow K-SPAN Conservative CER −0.0106 pp). See the [authoritative matrix report](docs/SIX-CORPUS-ALTERNATIVE-AWARE-EXACT-MATRIX-2026-12-06.md), [PR #543](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/543) (Draft/Open, stacked on PR #542), and the [execution handoff](docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md). The historical Native Broad 52.7387% is not comparable because its old scorer also normalized gold IPA. Older v35/v34 rows remain historical and must not be cited as v36 results.

> **Current morphology-mode contract (2026-11-29): exactly two modes — Strict and Soft.** Strict applies only evidence-backed rules and reports `rule_coverage`; Soft preserves every Strict-resolved IPA result and uses the nearest low-confidence fallback only for Strict-unresolved spans, targeting 100% IPA `output_coverage`. Ukrainian `target_coverage` and `fallback_coverage` are separate metrics. The research selector, public API and benchmark expose only Strict/Soft; the public API accepts only `strict` and `soft` and rejects legacy `super-soft` and `practical` morphology values. Practical fallback is included in Soft. Ordinary g2pK selection is a separate engine choice, not a third morphology mode. See [the canonical methodology contract](docs/methodology.md).

> **Web research-engine selector (2026-12-09):** the research mode exposes two ClippyFirst profiles, Native broad and Narrow v36, each with Strict/Soft. Both profiles now render Ukrainian transcription through the project's IPA → Ukrainian target adapter. Narrow v36 uses its typed v36 IPA profile; unknown segments and diagnostic-only IPA fail closed rather than being guessed. Provisional mappings remain explicitly marked in the segment trace. Soft may include low-confidence source-phonology fallbacks; this is output availability, not an acoustic-accuracy score. The default practical g2pK mode remains unchanged. See [the browser profile contract](docs/NATIVE-NARROW-SOFT-MODE-CONTRACT-2026-12-08.md), [the Ukrainian target layer](docs/ukrainian-target-layer.md), and [the methodology page](system.html#methodology-02c-kozak-kim).

> **Latest completed Narrow v35 benchmark (historical):** exact-head CI run [46966030176](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46966030176) completed primary-only scoring on all six repository IPA tracks. Exact counts, strict and dot-only metrics, and reference-layer caveats are recorded in [the Narrow v35 six-corpus benchmark note](docs/NARROW-V35-SIX-CORPUS-BENCHMARK-2026-12-02.md). A same-normalizer comparison diagnostic is under review in [PR #531](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/531); its scores are not yet claimed. Exact-head System Verify [46274827794](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46274827794) passed. Browser G2P [46274827776](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46274827776) passed. The set-valued Narrow run [46274827808](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46274827808) is historical; the current v34 single-primary scoring contract and exact-head evidence are recorded below. The pinned 10-engine workflow [46889211871](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46889211871) completed all 25 main-job steps, including UGTPHON, SIGMORPHON, Seoul, K-SPAN Modern/Conservative, IPA-Dict, mismatch export, Browser parity and aggregate artifact 15611134507. The e518e52f ancestor rerun [46893746818](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46893746818) completed all 29 Python-job steps (25 main steps plus post-actions) and uploaded aggregate artifact 15617906090. Its manifest and all non-runtime multi-engine metrics are identical to run 46889211871; only measured latency values differ. Standard-vs-Extended artifact 15613715074 is also uploaded. Changes e518e52f..39f56bff add Browser assertions; 39f56bff..85299630 updates only the Narrow audit report generator and its regression test so the generated title/profile metadata follow the active version; d864640f, 9d13c1fc and ea240a37 are documentation/research only. IPA runtime rules and benchmark scoring inputs are unchanged. Duplicate run 46902260846 was cancelled before job allocation by PR concurrency (scheduler outcome, not benchmark failure). Optional neural inference and metadata-only NIKL jobs were skipped by policy, not passed.

 > **Historical browser mode semantics (merged PR #466; superseded 2026-11-29):** the three-tier design below records the earlier Strict/Soft/Super-soft implementation. Its scores and coverage contracts are retained only as historical evidence; the current public API rejects Super-soft and Soft now means Strict-preserving fallback.


> **Current Narrow scoring contract (benchmark report schema 6, v36):** Strict Exact/CER compare only the selected primary IPA string against one source annotation per eligible token after NFC; variants never rescue strict mismatches. A separately labelled dot-normalized diagnostic removes literal `.` only, preserving tie bars, aspiration, other diacritics, length, tone and IPA letter distinctions. Two additional diagnostics are reported separately: all-variant candidate-oracle recall/minimum CER, and reference-convention-tolerant Exact/CER accepting only the primary or explicitly nucleus-conditioned `[ɛ]`/`[e̞]` alternatives. None replaces strict primary scoring or constitutes speaker-level phonetic accuracy. These corpora are not independently adjudicated speaker-matched Narrow gold.

**Historical v34 exact-head benchmark:** [Narrow run 46906304431](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46906304431), artifact `15617897680`, code/test SHA `852996301902763721ab55935462bbcdc316337c`; System Verify [46906326573](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46906326573) passed (Python, Browser, clean wheel). The generated token audit is now titled `Narrow v34` and its JSON records the active profile id/version; its strict and dot-normalized metrics are unchanged from the preceding v34 artifact. External UGTPHON [46906326161](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46906326161), paired native-vs-g2pk [46906326220](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46906326220), morphology consensus [46906326395](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46906326395), morphology smoke [46906326312](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46906326312), test-case register extraction [46906326403](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46906326403), and optional g2pK [46906326165](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46906326165) also passed.

| Dataset | Strict Exact | Strict CER | Dot-normalized Exact | Dot-normalized CER | Candidate-oracle Exact |
|---|---:|---:|---:|---:|---:|
| UGTPHON | 197/2,702 (7.2909%) | 23.6498% | 1,849/2,702 (68.4308%) | 3.8957% | 239/2,702 (8.8453%) |
| SIGMORPHON 2021 | 0/998 (0%) | 22.8801% | 580/998 (58.1162%) | 6.6131% | 0/998 (0%) |

The reference-convention-tolerant view yielded 197/2,702 (7.2909%), CER 23.1901% for UGTPHON and 0/998, CER 21.3447% for SIGMORPHON; it produced zero reference-convention-only exact matches. v34 improves UGTPHON strict Exact 183→197 and dot-normalized Exact 1,529→1,849 versus v33; SIGMORPHON strict Exact remains zero and dot-normalized Exact changes 591→580. The selected primaries are `ㅐ/ㅒ/ㅙ → [ɛ̝]` and `ㅚ → [ø̞]`; alternatives `[ɛ]`/`[e̞]` remain unselected and source-nucleus-scoped. This is an explicit profile decision informed by corpus annotation distributions, not a universal Seoul phonetic claim.

**v33 serialization sensitivity (same scored primary rows, artifact 15527368259):**

| Dataset | Strict Exact | Dot-normalized Exact | Strict CER | Dot-normalized CER |
|---|---:|---:|---:|---:|
| UGTPHON | 183/2,702 (6.7728%) | 1,529/2,702 (56.5877%) | 24.1844% | 5.6562% |
| SIGMORPHON | 0/998 (0%) | 591/998 (59.2184%) | 22.8199% | 6.7035% |

The v33 dot-only metric above is historical and isolates syllable-boundary serialization. v34 is implemented in draft PR #527, stacked on #526 and #525; final code/test head 85299630 passed exact-head System Verify [46906326573](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46906326573) and paired Narrow Exact/CER [46906304431](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46906304431), artifact 15617897680. The report generator now derives `Narrow v34` from the active profile metadata instead of a stale v33 literal. The completed multi-engine matrices [46889211871](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46889211871) and [46893746818](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46893746818) agree on all non-runtime metrics and manifest; the latter's aggregate is artifact 15617906090. Runtime latency measurements vary between runs. The 85299630 report-generator/test fix does not alter IPA runtime rules or scoring inputs; strict and dot-normalized benchmark metrics match the preceding v34 artifact exactly.

### Completed independent multi-engine matrix — run 46889211871

The 10-engine comparison uses ClippyFirst Native Broad profile clippyfirst-korean-broad-v1 (status unadjudicated-cross-runtime), not Narrow v34. It completed all 25 main-job steps and uploaded aggregate artifact [15611134507](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46889211871). The artifact was downloaded and inspected (ZIP SHA-256 21fd6ec45525f0344fce9c4c5dbd510ce27b296f99ee28c66b8db22d834ca973). Exact-match and CER values below are source-annotation agreement, not independent acoustic accuracy.

| Track | Native Broad scored | Native Broad Exact | Native Broad CER | Highest Broad Exact engine |
|---|---:|---:|---:|---|
| UGTPHON | 2,702/2,703 | 52.6277% | 9.0217% | g2pk 0.9.4 — 53.0892% |
| SIGMORPHON | 998/999 | 39.7796% | 13.1929% | Native Broad — 39.7796% |
| Seoul phonemic IPA | 966/1,000 | 14.8033% | 39.8430% | KoG2P — 21.2000% |
| K-SPAN Modern | 994/1,000 | 10.8652% | 27.7790% | KoG2P — 25.0000% |
| K-SPAN Conservative | 993/1,000 | 7.5529% | 27.4537% | KoG2P — 18.8000% |
| IPA-Dict Korean | 996/1,000 | 41.2651% | 9.9335% | Native Broad — 41.2651% |

Native Broad leads the Exact ranking on SIGMORPHON and IPA-Dict. On UGTPHON, g2pk's Exact lead is only +0.4811 percentage points and its 95% paired interval crosses zero; Native Broad has the lower paired CER by 0.2077 points (95% CI +0.0629 to +0.3417 points for g2pk minus Native). The six tracks have different annotation layers and conventions and must not be collapsed into a single leaderboard.

K-SPAN source integrity remains WARN, not PASS: 22,843 differences between parallel key and WorldBet fields (Modern 13,078; Conservative 9,765). Scoring uses the source WorldBet fields and retains all rows; no silent reconciliation is applied. Seoul is phonemic IPA; K-SPAN is lexical surface-phonetic; IPA-Dict shares Wiktionary lineage with SIGMORPHON. Optional CharsiuG2P and ByT5 inference, and metadata-only NIKL inventory, were skipped by policy—not passed.

### Contextual h and aspiration policy

In the Narrow profile, same-word medial /h/ after a preceding open syllable uses the vowel-conditioned voiced series: [ʝ] before /i,j/, [ɣ] before /ɯ/, [β] before /o,u/, and [ɦ] in the remaining licensed contexts. Word-initial /h/ has its separately conditioned [ç], [x], [ɸʷ] or [h] output. After a nasal coda sonorant, [ɦ]/[ʝ] and deletion remain unselected variants because the literature reports speaker-/dialect-conditioned weakening and optionality; coda ㄹ + ㅎ has its own liquid-interaction candidates. For aspirated velars, kʰ remains primary: kx, cç, and kç are candidate-only spellings, never primary substitutions.

**Historical schema-5 strict benchmark (pre-v34; superseded by the schema-6 v34 report above):** [run 46603399715](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46603399715), artifact `15465440360`, tested branch head `1f9c931af47db8565f6826eb35d527f69bf20016` (runtime code unchanged from `86e18a0496eaf5de734f14cc7c44da7f1ab789ac`).

| Dataset | Scored | Primary Exact | Primary CER | Candidate-oracle Exact | Oracle CER | Candidate precision |
|---|---:|---:|---:|---:|---:|---:|
| UGTPHON | 2,702 | **53/2,702 (1.9615%)** | **36.1983%** | 203/2,702 (7.5130%) | 23.6941% | 0.7802% |
| SIGMORPHON 2021 | 998 | **0/998 (0%)** | **36.5178%** | 0/998 (0%) | 21.0035% | 0% |

Coverage-adjusted primary Exact is 1.9608% for UGTPHON and 0% for SIGMORPHON. Candidate precision is micro precision over unique emitted forms: 203/26,020 and 0/7,731. Candidate cardinality remains UGTPHON median 4 / p95 36 / max 801, SIGMORPHON median 4 / p95 24 / max 90.

**Why literal Exact is low — serialization audit in the artifact:**

| Serialization feature | UGTPHON gold / primary | SIGMORPHON gold / primary |
|---|---:|---:|
| Tokens with syllable dots | 0 / 2,460 | 0 / 998 |
| Tokens with affricate tie bars | 870 / 0 | 325 / 0 |
| Tokens with length marks | 14 / 24 | 183 / 97 |
| Tokens with tone marks | 0 / 0 | 0 / 0 |
| Tokens with IPA `ɡ` | 617 / 618 | 127 / 132 |
| Same string after deleting dots only (diagnostic, not scoring) | 71 | 39 |

The corpora do not encode syllable dots, while the engine emits them in most or all multi-syllable forms; the gold also uses affricate tie bars absent from the engine output. These distinctions are deliberately preserved. The literal score is therefore a strict serialized-string parity result, not a clean measure of pronunciation accuracy. The earlier 98.0015% / 93.4870% results came from candidate rescue plus lossy segment normalization and must not be used as Exact.

**Reference eligibility:** the pinned UGTPHON split contains 103 comma-aligned multi-orthographic token entries; these are excluded by the existing single-Hangul-token eligibility filter, leaving eligible Hangul tokens with one IPA annotation each. The pinned SIGMORPHON converter emits one IPA sequence per unique Hangul word. The strict Narrow scorer rejects comma-separated references.

**Verification:** benchmark scoring tests, corpus validation, strict-output validator, serialization-audit validator and artifact upload all PASS in run 46603399715. System Verify [46603399727](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46603399727) PASS: Python regression/data integrity, Browser regression/build, clean wheel. NIKL metadata-only inventory SKIPPED by policy. Independent matched Narrow gold remains BLOCKED; see the [canonical execution handoff](docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md).

## Historical benchmark baseline — PR #465 (2026-11-10)

**Default branch:** `main`. **Merged PR:** [#465](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/465). **Merge commit:** `e8ebed5b9ccb67255209ccb20efa45ae0236bcbe`. **PR head tested:** `18bafbe9d998f7fe818c9b65ec84d3b5098d6dfa`.

The five-dataset benchmark implementation is integrated. Exact-head CI passed on PR #465: [tests](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42810042726), [System Verify](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42810042823), [master/research artifacts](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42810042775), [exhaustive register](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42810043038), [UGTPHON diagnostic](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42810042906), and [full matrix](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42810042908). Post-merge/final-documentation exact-main checks are recorded in the latest audit/handoff; Tests, System Verify and master/research artifacts now pass on the final docs checkpoint. PR #466 is merged as `fa2998acaa0fdd154c9b4d3c1927778f77bac199`. Its Pages deployment and public-page smoke test passed in run [42858765455](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42858765455); final live practical-mode browser smoke is still running.

- Six ten-engine tracks: UGTPHON, SIGMORPHON, Seoul phonemic IPA, K-SPAN Modern, K-SPAN Conservative and IPA-Dict.
- Fifteen **historical pre-refactor** Browser Strict/Soft/Super-soft reports across five datasets.
- K-SPAN retains all 63,836 rows and has zero unmatched WordNums; its 22,843 key/WorldBet differences remain **WARN** (Modern 13,078; Conservative 9,765).
- Browser engine errors: zero. One external `g2p-ko` error on IPA-Dict is recorded (999/1,000 scored).
- Legacy Super-soft reported 100% candidate availability on five Browser-tested tracks. That is archival evidence only; Super-soft is retired and there is no current third-mode equivalent.
- Aggregate artifact [13766007256](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42810042908) was inspected: exactly the aggregate JSON and source SHA-256 file; no token-level examples or IPA labels. Schema validation passed in the summary-builder step.
- Optional ByT5/CharsiuG2P inference was **SKIPPED**, not passed. Legacy artifacts remain until expiry/manual cleanup; see [artifact policy](docs/BENCHMARK-ARTIFACT-POLICY.md).

**Readiness:** software-verified research prototype and benchmark infrastructure, not release-ready or independently research-certified. Independent Korean IPA gold, Ukrainian target review, historical 236/239 provenance, raw `ㅠ` offsets and restricted corpus terms remain separate gates.

## Historical integration checkpoint — superseded by the verified 2026-11-10 integration above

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
- Legacy workflow artifacts with row-level material remain subject to their expiry/manual-cleanup boundary; see [benchmark artifact policy](docs/BENCHMARK-ARTIFACT-POLICY.md).

### Task ledger and readiness

- **DONE_VERIFIED:** scoring matrix, Seoul full-corpus Browser runs, source joins and aggregate source preparation on their cited runs.
- **PARTIAL:** aggregate-only workflow integration; summary builder import fix and final artifact ZIP inspection remain.
- **TODO:** repair CSV quoting and documentation contract issues; rerun Python 3.11/3.12/3.13, Browser, Verify and full matrix on the final exact head; inspect uploaded artifact contents.
- **WARN:** K-SPAN parallel key/WorldBet source disagreement; preserve counts and source fields.
- **BLOCKED:** independent Korean IPA gold and independent Ukrainian target review; raw audio/speaker crosswalk and restricted corpus terms remain unavailable.
- **DEFERRED:** optional neural inference; not required for deterministic matrix acceptance.

**Readiness:** software-verified, evidence-scoped research prototype. Not independently research-certified or release-ready. Do not merge PR #465 until exact-head required CI is green and the aggregate artifact is inspected.

## Previous integration checkpoint — 2026-11-10 (superseded)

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

Historical checkpoint note: PR #465 was subsequently merged; PRs #463 and #462 were closed as superseded after their unique scope was reconciled. No historical branch was deleted or force-updated.

The repository remains a software-verified, evidence-scoped research prototype, not release-ready or independently research-certified. Independent Korean IPA review, separate Ukrainian target review, historical membership/raw-offset evidence and restricted-dataset access remain separate acceptance gates.


A research-oriented Korean-to-Ukrainian pronunciation system. It analyzes Korean structure and pronunciation, represents the result as IPA (or an explicitly typed unresolved result), and only then adapts that result to Ukrainian practical orthography.

> **Project status:** software-verified, evidence-scoped research prototype. The Narrow v36 IPA→Ukrainian adapter is accepted for its selected inventory under DEC-2026-014. The 83 model-selected correspondences are accepted project decisions; 28 provisional rows remain candidate-only. Software CI verifies implementation, provenance, mapping coverage and cross-runtime behavior. Corpus metrics do not measure speaker-level acoustic accuracy or quantitative Ukrainian target accuracy; source rights remain tracked per dataset.

## Historical integration snapshot — 2026-11-10 (PR head d71, superseded)

**Default branch:** `main` — `920b6365539058b658348855c5daddc066558b15`.  
**Active integration:** [PR #465](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/465), branch `benchmark/five-dataset-matrix-reconciled-2026-11-09`, based on `main`; no changes have been merged to `main`. The exact-head results below refer to verification snapshot `d71ef50f`; subsequent commits in this branch are documentation-only.

**Exact-head verification on PR head `d71ef50f`:**
- [Tests #42775887452](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887452) — **PASS** (Python 3.11/3.12/3.13, Browser, wheel install, teacher-corpus audit).
- [System Verify #42775887811](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887811) — Python and Browser **PASS**; NIKL metadata-only inventory **SKIPPED** by policy.
- [Master/research artifacts #42775887930](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887930) — **PASS**.
- [Exhaustive test-case register #42775887402](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887402) — **PASS**.
- [External UGTPHON diagnostic #42775887380](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887380) — **PASS**.
- [Multi-engine/open-dataset matrix #42775887397](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775887397) — **CANCELLED**, not a pass. The preceding runtime/test head `c42b7f9` has a separate [matrix run #42775642949](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42775642949), which was **IN_PROGRESS** at the last inspection. Its final artifact and schema must be inspected; green supporting workflows do not imply matrix completion.

**K-SPAN:** the official K-SPAN 2.1 mapping is versioned `kspan-worldbet-to-ipa-v2`. The previous full-matrix failure exposed WorldBet `wi`; the adapter now maps `wi → wi`, with regression coverage for `wi` and `kanixnkwi`. The 63,836-row source join still contains 22,843 parallel key/WorldBet discrepancies (Modern 13,078; Conservative 9,765). These remain `WARN`, not a clean integrity pass. Scoring uses source `ModernPhon` / `ConservativePhon`; key fields are audited independently.

**Fallback policy:** Browser Super-soft may emit a low-confidence, typed `orthographic-phonemic-fallback` candidate from the project correspondence table. It is not source-resolved IPA gold and is excluded from accuracy scoring. Python parity remains TODO.

**Task ledger:** mainline software/docs baseline — `DONE_VERIFIED`; benchmark adapters/preparation and source diagnostics — `PARTIAL`; full five-dataset matrix and aggregate schema acceptance — `PARTIAL`; Python fallback parity — `TODO`; independent Korean IPA and Ukrainian target review — `BLOCKED` pending qualified reviewers and frozen review sets. PRs [#463](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/463) and [#462](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/462) remain open and untouched pending #465 acceptance and unique-scope reconciliation.

**Readiness:** software-verified, evidence-scoped research prototype; not release-ready or independently research-certified.

## At a glance

- **Primary purpose:** render Korean pronunciation in Ukrainian script, not perform ordinary letter-by-letter romanization.
- **Pipeline:** Korean source orthography → structural and supported morphological analysis → Korean phonology → IPA / typed uncertainty → Ukrainian target adaptation → Ukrainian practical orthography.
- **Runtimes:** browser application and Python package, with CLI/API and research adapters documented separately.
- **Core principle:** Korean phonology and IPA remain separate from the Ukrainian receiving-language layer. Unsupported or uncertain cases must remain visible; external G2P models are comparison baselines, not silent production fallbacks.
- **Research evidence:** source register, rule coverage, benchmark suite register, acceptance gates and decision log are maintained as distinct canonical records.
- **Licensing:** the root project uses a custom, purpose-limited licence; it is **not** an OSI-approved open-source licence. Third-party code and datasets retain their own terms.

## Start here

| Goal | Entry point |
|---|---|
| Understand the project and current measured results | This README — [current integration checkpoint](#current-integration-checkpoint--2026-11-10), [status and readiness](#current-integration-checkpoint--2026-11-10) |
| Navigate all documentation | [Documentation map](docs/README.md) |
| Understand directories, modules and data ownership | [Repository structure guide](docs/REPOSITORY-STRUCTURE.md) |
| Contribute code, documentation or research evidence | [Contributing guide](CONTRIBUTING.md) |
| Understand the processing architecture | [Architecture](docs/architecture.md), [methodology](docs/methodology.md) |
| Review Korean rules and evidence | [Korean phonology](docs/korean-phonology.md), [source register](research/SOURCE-REGISTER.csv), [rule coverage](research/RULE-COVERAGE.csv) |
| Review Ukrainian adaptation | [Ukrainian target layer](docs/ukrainian-target-layer.md) |
| Reproduce or assess benchmarks | [Benchmark suite register](docs/KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md), [acceptance gates](research/ACCEPTANCE-GATES.md) |
| Understand research status and next steps | [Research programme](research/README.md), [current repository audit](docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md) |
| Understand agent/developer workflows | [AGENTS.md](AGENTS.md), [agent workflow guide](docs/AGENT-WORKFLOWS.md) |
| Compare the four supplied engineering workflow references | [Pinned reference audit](docs/ENGINEERING-WORKFLOW-REFERENCE-AUDIT-2026-11-06.md) |
| Understand reuse permissions | [LICENSE](LICENSE), [licensing guide](docs/LICENSING-AND-PERMISSIONS.md) |

## Historical repository checkpoint — 2026-11-09 (superseded)

**Current default branch:** `main` at `920b6365539058b658348855c5daddc066558b15`.  
**Documentation/navigation foundation:** PR [#464](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/464) is merged; the documentation map, repository structure guide, contributor instructions and agent workflow guide remain the canonical navigation layer.  
**Current benchmark integration:** PR [#465](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/465), branch `benchmark/five-dataset-matrix-reconciled-2026-11-09`, head `253b0757f2043d9acf2ccaf191ce676e1161ee2d`. The branch is **9 commits ahead / 0 behind** main; GitHub reports it mergeable, but it is not accepted or merged while the full matrix is running.  
**Exact-head verification:** Tests [42692169587](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169587), System Verify [42692169687](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169687), master/research artifacts [42692169326](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169326), exhaustive test-case register [42692169308](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169308), and external UGTPHON diagnostic [42692169248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169248) all completed successfully. System Verify's NIKL metadata-only inventory was **SKIPPED** by policy.  
**Full matrix:** [run 42692169459](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42692169459) is **IN_PROGRESS** on this exact head. UGTPHON multi-engine, Native/Browser parity, SIGMORPHON multi-engine, Browser Strict/Soft/Super-soft and Browser regression stages passed; the open Seoul + K-SPAN + IPA-Dict matrix is still running. No final five-dataset score, aggregate artifact or schema acceptance is claimed yet.

### K-SPAN source-data integrity — explicit warning, not a pass

The pinned K-SPAN 2.1 source contains 63,836 joined rows. Its official Table 1 provides the keystroke / WorldBet / IPA / jamo mapping; the implementation now scores the source `ModernPhon` and `ConservativePhon` WorldBet fields directly, while `ModernKey` and `ConservativeKey` are audited as parallel representations. The current audit finds **22,843 key/WorldBet discrepancies** (Modern 13,078; Conservative 9,765). They are retained as `WARN` metadata with per-track counts; no row is silently discarded or rewritten. Unknown symbols, missing NIKL WordNum joins, row-count drift and invalid source representations remain hard failures. This does not establish that the parallel source fields are semantically equivalent.

The current IPA mapping is versioned as `kspan-worldbet-to-ipa-v2`; the `wi` sequence is supported by the cited WorldBet source table. Keep the primary-source citation and mapping tests with the adapter.

### Open PRs and branch disposition

- PR #465 is the active controlled port from current main. Merge only after the exact-head full matrix, aggregate-only summary, JSON Schema validation and required checks pass.
- PR [#463](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/463) remains open and unmerged as the older divergent implementation. Do not merge it separately; reconcile or close it as superseded only after #465 is accepted.
- PR [#462](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/462) remains open and untouched; it is a narrower Browser/SIGMORPHON verification change that overlaps the consolidated work.
- Do not delete historical branches or force-update refs.

**Readiness:** software verification is green on the current PR head, but the five-dataset benchmark remains **PARTIAL** until run 42692169459 completes and its artifacts are inspected. Independent Korean IPA review, independent Ukrainian target review, historical cohort membership proof, raw `ㅠ` span validation and access/terms-gated speech corpora remain separate research gates. The repository is not release-ready or independently research-certified.



### Superseded historical documentation checkpoint

The following records describe the earlier PR #463 state before the controlled #465 port. They are retained because the append-only audit and documentation contract tests use them as historical evidence; they are not the current branch state.

- Audited baseline before PR #464: `45a02a62ce955c3db10eb0faaaa1ce8d9f2c9cdb`.
- Documentation merge: PR #464, `d2699911dbc70ef9978e5af06643b1281725a71a`.
- Post-merge main verification: `5c12f92c36ecae455dc4281dd7a8c0217f5dc4dc`; Tests [42679091769](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42679091769) and Pages live smoke [42679091977](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42679091977) passed.
- Superseded PR #463 head: `167c12a7e9945dc757a57ea734e9745aa69032f3`; its earlier full-matrix run [42665749678](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42665749678) failed in adapter tests before Seoul/K-SPAN/IPA-Dict execution. The current PR #465 uses corrected fixtures and current-main base; do not attribute that earlier failure to #465.

## Quick start

### Browser application

Requires Node.js **22.12.0 or newer**.

```bash
npm ci
npm run dev
```

Run the browser tests and production build:

```bash
npm test
npm run build
```

The release-oriented local check is:

```bash
npm run check:release
```

It runs the browser test suite, source-rights audit and production build. It does not replace the Python test matrix or specialist linguistic review.

### Python package

Requires Python **3.11 or newer**.

```bash
python -m pip install -e ".[dev]"
python -m pytest
```

Optional research extras and CLI/API dependencies are listed in `pyproject.toml`; install only the extras needed for the task. See [CLI and API documentation](docs/cli-and-api.md) before using those interfaces.

## Benchmark results — one place for all engines and modes

The complete consolidated score tables are now in the [Korean benchmark results dashboard](docs/BENCHMARK-RESULTS-2026-11-08.md): 10 engines × Strict/Broad on UGTPHON and SIGMORPHON, all executed Kozak Kim modes on UGTPHON and Seoul SLR113, and MFA Hangul/Jamo. The page also marks unexecuted mode/dataset combinations explicitly. The [full benchmark suite register](docs/KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md) remains the detailed evidence and history source.

## Benchmark interpretation

The repository includes multiple different evaluation tracks. Keep these distinctions intact:

- internal unit/regression suites are not independent public benchmark datasets;
- model-card numbers are not scores measured by this repository;
- Hangul/Jamo variants of one model family are not independent engines;
- candidate availability is not source-resolved accuracy coverage;
- phonemic IPA references are not narrow phonetic gold;
- Korean G2P accuracy does not validate Ukrainian target rendering.

The isolated MFA v2.0.0 Hangul/Jamo diagnostic is recorded as **DONE_VERIFIED** in the [benchmark register](docs/KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md). It is comparison-only and still has open phone-inventory interpretation and training-data overlap reviews.

---


## Historical exact-main benchmark checkpoint — 2026-11-08 (superseded)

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

Evidence: [Seoul preflight, surface and phonemic-IPA benchmark run 42496539257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257), artifact `13623457737`. The artifact contains metadata and aggregate metrics only; raw word/IPA pairs remain temporary CI data.



**Candidate output availability is now reported separately from source-resolved scoring coverage.** It counts non-abstained candidate outputs (including explicitly labelled heuristic and typed fallback) and is not an accuracy metric. On the Hangul surface track, candidate output availability is Strict **224,764/231,626 (97.0375%)**, Soft **227,573/231,626 (98.2502%)**, Super-soft **231,626/231,626 (100%)**. On the phonemic-IPA track it is Strict **224,763/231,625 (97.0375%)**, Soft **227,572/231,625 (98.2502%)**, Super-soft **231,625/231,625 (100%)**. Source-resolved scored coverage remains 97.0375% / 87.0006% / 83.4924% (surface) and 97.0375% / 87.0005% / 83.4923% (IPA) for Strict / Soft / Super-soft. The additional availability comes from heuristic/fallback outputs; it does not change Exact/CER numerators or establish accuracy gains. Unresolved source passthrough is not counted as an available candidate.

### Remaining evidence limits

- The Broad sensitivity profile remains `research-only-unadjudicated`; its feature collapses are documented and are not normative IPA gold.
- UGTPHON has been inspected during project research; SIGMORPHON is a public paired lexical file with transcription-convention and possible training-overlap limitations.
- The two benchmark datasets do not validate Ukrainian target rendering.
- Neural ByT5 and CharsiuG2P jobs were skipped under the existing default-off research policy.
- Seoul Corpus is now included in two separate three-mode tracks (Hangul surface and phonemic IPA) in run 42496539257. KsponSpeech and NIKL 2022 remain access/terms-gated and unscored.

Reproduce from [run 42487350896](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487350896), artifact `13621335293`.

Evidence-scoped Korean → Ukrainian phonetic rendering research prototype with a two-page browser service. The system separates Korean phonology and IPA from Ukrainian target adaptation, and preserves typed uncertainty rather than guessing unsupported pronunciations.

## Historical project status snapshot — 2026-11-08 (superseded)

**Integration branch:** `main`. **Latest runtime integration:** PR [#461](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/461), squash merge `b014d0107a47c3117c7dcbdd8d403f7fca3c7d41` (40 source adjudications). **Audio acceptance clarification:** PR [#460](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/460), squash merge `1e97152e505c75fe294d56befd978789b719d59e`. Earlier feature and maintenance integrations remain documented in the audit history.

### What the 236 cases mean

The reconstructed 236-row cohort is **not 236 independently confirmed phonological rules**:

| Cohort disposition | Rows | What is actually established |
|---|---:|---|
| Exact standard-form runtime dispositions | 15 | Ten exact integrations plus five pre-existing exact licenses; no spelling rewrite |
| Profile-convention decisions | 181 | Bounded broad/narrow or transcription-profile distinctions; not 181 new categorical rules or speaker-level IPA gold |
| Original abstentions | 12 | Engine policy explicitly decided under the no-audio constraint; speaker-specific IPA remains unresolved |
| Previously unadjudicated residuals | 28 | Engine policy explicitly decided under the no-audio constraint; speaker-specific IPA remains unresolved |
| **Total** | **236** | Reconstructed candidate cohort; original historical selector membership is not independently proven |

Thus, **15/236 have exact standard-form runtime dispositions**. The 181 are handled as bounded profile decisions/non-promotions, not as a set of new production rules. The remaining 40 have accepted source-based engine-policy dispositions without audio (including conditional phrase-mode behavior where word boundaries are explicit), while **40/40 speaker-specific narrow IPA annotations remain optional and out of scope**. PR [#461](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/461) integrates all 17 adjudication families / 40 occurrence IDs into the browser and Python runtime metadata registry; the two normalized `ㅠ` emoticon rows remain non-matched until raw-span offsets are revalidated. The original 236/239 cohort membership is reconstructed, not proven from the original selector/member list. The 2026-11-07 source-only matrix crosswalks 17 spellings to all 40 residual occurrences. NIKL Rule 5 liaison provenance is retained through the IPA adapter: `삶의` has source-supported [살믜]/[살메] variants and `협의` has [혀븨]/[혀비]; ordinary consonant-onset `ㅢ` remains distinct. These are standard/source-backed policy variants, not speaker-specific IPA gold. See the [236-case integration record](docs/KOZAK-KIM-236-ENGINE-INTEGRATION-2026-11-06.md), [40-case policy record](docs/KOZAK-KIM-40-NO-AUDIO-ADJUDICATION-2026-11-06.md), [40-case source-only matrix](docs/KOZAK-KIM-40-SOURCE-ONLY-ADJUDICATION-2026-11-07.md), and machine-readable registers.

### Historical Kozak Kim three-mode benchmark contract — superseded 2026-11-29

Kozak Kim is one deterministic engine with three operating policies—not three independent engines. They must be reported separately:

| Mode | Contract | Benchmark status |
|---|---|---|
| **Strict** | Source-licensed rules and exact lexical evidence; abstains/marks unresolved when the evidence does not license a decision. | **Measured diagnostic.** Current ten-engine UGTPHON and SIGMORPHON comparisons measure this strict path; they do not measure Ukrainian target accuracy. |
| **Soft** | Inherits the former Super-soft maximum-coverage heuristic path: formal-ending hypotheses (R002/R003/R007), broader practical heuristics, and typed IPA fallback for unresolved transitions. All such fragments remain low-confidence candidates. | **RERUN_REQUIRED.** The linked historical Soft metrics used the former narrow Soft policy and do not measure this definition. |
| **Super-soft** | New grapheme-only path: decomposes Hangul into onset/vowel/coda Jamo, builds an underlying IPA candidate without contextual phonological or morphological inference, then uses the IPA → Ukrainian adapter. | **SOFTWARE_COVERAGE_VERIFIED; ACCURACY_UNMEASURED.** New exact-head tests cover all 11,172 modern syllable blocks. This is candidate availability, not a pronunciation-accuracy result. |

Do not transfer Strict scores to Soft or Super-soft. Each mode needs its own coverage, abstention/fallback, Exact and CER report on identical occurrence IDs, plus paired mode deltas and a separate broad-IPA sensitivity view. Super-soft fallback outputs must be stratified and must not be counted as source-resolved IPA accuracy. The 236-case cohort is not a 236-row gold set: retain the 15 exact standard-form, 181 profile-convention, and 40 source-policy strata, and leave unsupported rows unscored rather than manufacturing broad-IPA gold. The ordinary g2pK path is a separate comparator, not a fourth Kozak mode. Full contracts and acceptance criteria: [three-mode methodology and benchmark protocol](docs/methodology.md#mode-specific-benchmark-contract-three-separate-kozak-kim-result-sets).

### Latest measured pronunciation benchmarks

The latest paired Native/g2pK diagnostic is from PR #456; the complete multi-engine diagnostic was rerun successfully on PR #457. These are Korean G2P comparisons, **not Ukrainian transcription accuracy**:

| Dataset / engine | Scored | Exact match | CER | Coverage |
|---|---:|---:|---:|---:|
| UGTPHON Korean test — Native | 2,702 | 52.7387% (1,425) | 9.0130% | 99.9630% |
| UGTPHON Korean test — g2pK 0.9.4 | 2,703 | 53.0892% (1,435) | 9.2328% | 100% |
| SIGMORPHON 2021 Korean test — Native | 998 | 35.9719% (359) | 14.5347% | 99.90% of 999 eligible |
| SIGMORPHON 2021 Korean test — g2pK 0.9.4 | 999 | 35.3353% (353) | 14.8222% | 100% |

- UGTPHON paired comparison (run [42414467883](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42414467883)): 2,702 shared occurrences; g2pK coverage-adjusted exact-match delta versus Native `+0.003701`, while its CER delta is `+0.002207` (higher is worse). Native abstained on one occurrence; g2pK abstained on none. Diagnostic only, not normative gold.
- SIGMORPHON paired comparison in [multi-engine run 42416681855](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42416681855): 998 shared words: Native 359/998 (35.9719%) versus g2pK 353/998 (35.3707%) on the paired denominator, so Native leads exact match by 0.6012 percentage points; paired CER is 14.5347% versus 14.8106%, a 0.2759-point Native advantage. The Native engine abstained on one word.
- Multi-engine SIGMORPHON diagnostic: Native was 359/998 exact (35.9719%), ahead of g2pK (353/999; 35.3353%) and the other installed deterministic/phonemizer baselines in that run. This is a dataset- and convention-specific diagnostic, not proof of normative accuracy.
- CharsiuG2P and ByT5 inference were skipped by policy; no neural score is claimed.

Evidence: [latest paired Native/g2pK diagnostic](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42414467883), [source-only PR #456](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/456), and its exact-head [system verification](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42414467840). The complete [multi-engine diagnostic PR #457 run](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42416681855) passed, including the queue byte comparison, Browser Kozak Kim parity, and SIGMORPHON lexical benchmark. The earlier run [42414467825](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42414467825) failed only because generated CSV line endings differed from the committed canonical representation; PR #457 pins the format and verifies the exact output. PR #457's [system verification](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42416681845), [Python/browser test matrix](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42416681848), [research artifacts](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42416681843), and [exhaustive test-case extraction](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42416681889) all passed. Historical mandatory baseline runs [42226435101](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42226435101) and [42226435403](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42226435403) remain linked as earlier evidence, not as the latest benchmark.



### Latest full multi-engine diagnostic

The successful pinned run 42416681855 also compared ten engines, not only Native and g2pK:

| Engine | UGTPHON exact | UGTPHON CER | SIGMORPHON exact | SIGMORPHON CER |
|---|---:|---:|---:|---:|
| ClippyFirst Native | 52.7387% | 9.0130% | 35.9719% | 14.5347% |
| g2pK 0.9.4 | 53.0892% | 9.2328% | 35.3353% | 14.8222% |
| g2p-ko 1.0.0 | 52.4602% | 9.3928% | 35.6356% | 14.6970% |
| KoG2Padvanced 2022 | 47.3178% | 10.6815% | 32.6326% | 15.8237% |
| phonemize 2.0.1 | 42.5453% | 14.3531% | 28.9289% | 17.4387% |
| KoG2P 2019 | 27.3030% | 19.5122% | 18.7187% | 21.8327% |
| kokorog2p 0.9.15 | 18.3130% | 26.5352% | 9.6096% | 30.7336% |
| HAMA 1.7.0 | 16.9071% | 25.1081% | 12.7127% | 27.6164% |
| hangul_to_ipa 2026 | 16.2412% | 24.8054% | 8.9089% | 29.8448% |
| eSpeak NG Korean | 8.1391% | 33.6101% | 4.3043% | 40.7236% |


#### Broad-profile sensitivity re-score (research-only)

The same PR #457 artifact also contains a separately versioned `broad-candidate-ipa-v2` sensitivity score using `korean-broad-candidate-sensitivity-v1`. This is **not** a blanket removal of IPA diacritics: it records feature loss and retains stop aspiration, fortisness, vowel length, unreleased codas, and the /s–ɕ–ʃ/ place distinctions. It does collapse selected distinctions (including lateral place, palatal nasality, several h-realizations, fricative aspiration, stress, and selected quality diacritics). These values are historical PR #457 artifact results, not yet the replacement exact-main run 42487350896, which subsequently completed successfully; see the historical exact-main benchmark checkpoint below for its artifact and results.

| Engine | UGTPHON broad exact | UGTPHON CER | SIGMORPHON broad exact | SIGMORPHON CER |
|---|---:|---:|---:|---:|
| ClippyFirst Native | 86.23% (2,330/2,702) | 2.14% | 69.84% (697/998) | 6.15% |
| g2pK 0.9.4 | 85.72% (2,317/2,703) | 2.37% | 68.67% (686/999) | 6.46% |
| g2p-ko 1.0.0 | 84.83% (2,293/2,703) | 2.54% | 69.07% (690/999) | 6.31% |
| KoG2Padvanced 2022 | 70.29% (1,900/2,703) | 4.93% | 59.76% (597/999) | 8.78% |
| phonemize 2.0.1 | 70.33% (1,901/2,703) | 7.73% | 58.26% (582/999) | 9.31% |
| KoG2P 2019 | 40.77% (1,102/2,703) | 13.35% | 34.53% (345/999) | 14.39% |
| kokorog2p 0.9.15 | 28.49% (770/2,703) | 20.39% | 20.42% (204/999) | 23.18% |
| HAMA 1.7.0 | 28.30% (765/2,703) | 18.98% | 27.53% (275/999) | 19.99% |
| hangul_to_ipa 2026 | 25.75% (696/2,703) | 19.61% | 17.22% (172/999) | 23.48% |
| eSpeak NG Korean | 12.06% (326/2,703) | 29.92% | 6.71% (67/999) | 36.34% |

Interpretation: under this broad sensitivity profile Native leads Exact and CER on both corpora; g2pK and g2p-ko remain close. These are not independent normative IPA gold results, and they do not establish Ukrainian target accuracy. Do not compare this table directly with the Strict table above as if the references were unchanged: the sensitivity profile deliberately collapses a declared subset of reference/prediction features. The exact-main rerun is [42487350896](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42487350896); its final artifact supersedes this historical PR artifact after review.

These are Korean IPA diagnostics under the pinned datasets and normalization, not Ukrainian target scores or normative gold. CharsiuG2P and ByT5 inference were skipped by policy. Full scored counts and methodological limitations are in the [current audit](docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md#current-main-continuation--2026-11-08-documentation-and-benchmark-reconciliation).
### IPA-to-Ukrainian renderer — separate validation status

The repository has two distinct IPA stages, and the phrase “project IPA renderer” must be qualified:

- Korean surface Hangul → broad IPA: src/korean_ukrainian/ipa.py, function realize_syllables(). The g2pK adapter first receives g2pK's Hangul pronunciation spelling and then uses this shared project module to derive IPA. Native also uses this IPA realization layer after its own Korean analysis. Therefore the Native/g2pK comparison does not compare two independently implemented IPA encoders.
- IPA → Ukrainian: src/korean_ukrainian/ipa_target_renderer.py. This downstream target adapter is not used to calculate Korean IPA exact-match/CER benchmark scores.

The full multi-engine comparison has further adapter dependencies: g2p-ko and KoG2Padvanced surface outputs are also converted through the shared project broad-IPA adapter; kokorog2p is g2pK-derived rather than a fully independent algorithm lineage. Read the ten-engine table as a comparison of pronunciation-surface systems under a shared, explicit IPA representation layer, not ten independent IPA encoders.

The ClippyFirst IPA renderer is the downstream target adapter, not a Korean G2P engine:

**Korean text → Korean phonological analysis → IPA → ClippyFirst IPA renderer → Ukrainian practical orthography.**

- Python: src/korean_ukrainian/ipa_target_renderer.py; browser: src/app/engine_ipa.js.
- The renderer accepts IPA and returns Ukrainian target text with mapping status/trace. It does not independently derive Korean pronunciation from Hangul.
- Regression tests reproduce 644 canonical lexical pronunciation rows and 46 alternate IPA rows. The Native layer retains its explicit 28-row override registry.
- Narrow v36 has a typed adapter for its 57-phone/sequence selected inventory: 28 profile-specific overrides plus 29 inherited correspondences. The target registry contains 111 rows: 83 `model-selected` and 28 `provisional`.
- `target_compatible=true` means every selected phone/sequence has a project-defined IPA→Ukrainian mapping. The source-phonology profile retains `partial-research-only` status; these fields describe separate pipeline stages.
- The 83 model-selected correspondences render in Python and Browser. The 28 provisional rows remain candidate-only. Unknown/ambiguous IPA, unresolved source pronunciation and diagnostic-only output fail closed.
- The recovered 24-form target-renderer holdout has no labelled target score, so the project reports no numeric target-accuracy metric. The selected correspondence convention is covered by typed-profile and regression tests. Length is retained in IPA/provenance and is not automatically written as an extra Ukrainian grapheme.

**Native trend interpretation:** the latest UGTPHON exact-match rate is lower than the 2026-10-24 snapshot, but its CER is better; SIGMORPHON exact match and CER are both better. Since historical profile/reference conventions and eligible counts are not perfectly identical, this does not establish a general Native regression. Current paired results remain mixed by metric: g2pK has a small UGTPHON exact-match lead, while Native has lower UGTPHON CER and leads on SIGMORPHON exact match/CER. See the [current audit reconciliation](docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md#current-main-continuation--2026-11-08-documentation-and-benchmark-reconciliation).


### Readiness and remaining work

**Current status:** software-verified research prototype. Narrow v36's selected IPA inventory has a typed IPA→Ukrainian adapter: 83 model-selected correspondences are active and 28 provisional rows remain candidate-only. The source-phonology profile retains its `partial-research-only` status. The project does not publish a numeric target-accuracy score. Remaining repository work includes the original 236/239 cohort provenance, raw `ㅠ` span evidence, broader source-backed rule coverage, measured mobile performance and the final live adversarial browser smoke on the default branch. The repository is not yet release-ready as an authoritative transcription standard.

## Documentation and repository map

- [Documentation index](docs/README.md) — canonical navigation for users, developers and researchers.
- [Agent workflows](docs/AGENT-WORKFLOWS.md) — task routing, repository-local skills, evidence/verification lifecycle and upstream practice decisions.
- [Agent instructions](AGENTS.md) — repository-wide entry contract and skill router.
- [Versioning policy](docs/VERSIONING-POLICY.md) — separate version streams for the private browser app and installable Python package.
- [Repository structure guide](docs/REPOSITORY-STRUCTURE.md) — current component map, data ownership, runtime entry points, development commands and safe navigation.
- [Repository audit and structure — 2026-11-06](docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md) — canonical continuation, current implementation, CI, rights and readiness status.
- [UGTPHON Korean-subset source-rights audit](docs/KOZAK-236-SOURCE-RIGHTS-AUDIT-2026-11-06.md) and [third-party licences](licenses/README.md) — source-specific licence scope, attribution and reviewer-packet boundary.
- [236-candidate review](research/kozak-kim-236-candidate-review-2026-11-05.md) and [engine integration](docs/KOZAK-KIM-236-ENGINE-INTEGRATION-2026-11-06.md) — evidence disposition and exact runtime changes.
- [Previous repository audit — 2026-11-04](docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-04.md) — historical audit and earlier exact-head status.

- [Engineering workflow reference audit — 2026-11-06](docs/ENGINEERING-WORKFLOW-REFERENCE-AUDIT-2026-11-06.md) — four upstream references and explicit adoption boundaries.

## Development and agent workflows

Contributors and coding agents should start with [AGENTS.md](AGENTS.md), then use the [agent workflow guide](docs/AGENT-WORKFLOWS.md) to select the maintained skill and canonical research/engineering record. The guide adapts selected practices from Unlazy, Superpowers, Matt Pocock's skills and Ponytail without copying or vendoring their implementations.

## Author, licensing and permissions

The project is authored by **Vitalii Volodymyrovych Tkachuk** under the authorial pseudonym **ClippyFirst**. The original project materials are governed by the custom [ClippyFirst Project License](LICENSE); a practical explanation is in [Licensing and permissions](docs/LICENSING-AND-PERMISSIONS.md). Scientific use of the public service's results and the Korean-to-Ukrainian correspondence table is permitted with attribution. Reuse, integration, self-hosting, modification or redistribution of the technical implementation requires the author's prior written permission. Third-party components and datasets retain their own licences and notices.

## Public web service

The project has two public-facing pages:

- **Service** — Korean text → practical Ukrainian reading.
- **System** — full researcher-facing methodology: the g2pK ordinary path, the three Kozak Kim modes, IPA-first Ukrainian adaptation, RR/Hanja side layers, benchmarks, tests, evidence and limitations.

- [Open the live service](https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/index.html)
- [Read the methodology and edge-case registry](https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/system.html#methodology-02c-kozak-kim)

The service is intentionally modelled on the functional architecture of the Chinese-for-Ukrainians project: the tool is the centre of the page, typography carries hierarchy, results are inspectable and there is no marketing/AI decoration.

The Korean visual identity uses South Korean national colours: Taegeuk red #CD2E3A and Taegeuk blue #0047A0.

## Sentence-level adversarial corpus

The system page now publishes a five-line running-text test corpus that stresses complex-coda liaison, coda neutralization, fortition, palatalization, the particle `의`, and the contracted form `설명했어요`. The regression fixture and tests keep the normative Korean surface form separate from the provisional Ukrainian target.

- [View the corpus on the live methodology page](https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/system.html#sentence-adversarial-corpus)
- [Corpus fixture](tests/fixtures/adversarial-sentence-corpus.txt)
- [Regression tests](tests/adversarial-sentence-corpus.test.mjs)

A third adversarial window adds a longer text stressing `흙을`, `밟으며`, `낡은`, `놓인`, `맑은`, `햇빛이`, `젊은`, `신라`, `설날`, `독립문`, and `종로`. It records Korean surface-form controls separately from Ukrainian target choices.

- [Third corpus on the live methodology page](https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/system.html#third-adversarial-corpus)
- [Third corpus fixture](tests/fixtures/adversarial-sentence-corpus-3.txt)
- [Third corpus tests](tests/adversarial-sentence-corpus-3.test.mjs)

Passing tests demonstrates reproducibility of declared model outputs and absence of unresolved placeholders in this fixture; it does not validate the Ukrainian approximations through an independent reader study.

## Complex-coda liaison audit (2026-10-10)

A follow-up NIKL source sweep added twelve exact regression cases for complex-coda liaison, fortis [ㅆ], and the conjugation patterns of `넓다` / `짧다`, including `넓어[널버]`, `넓으니[널브니]`, and `짧아[짤바]`. The new entries are narrow lexical controls, not general morphology guesses.

- [Read the audit report](docs/complex-coda-liaison-followup-2026-10-10.md)
- [Regression test](tests/adversarial-complex-coda-liaison-2026-10-10.test.mjs)

## NIKL audit: exceptions to automatic ㄴ insertion (2026-10-10)

A test-first audit exposed a missing standard surface form for `값있다[가빋따]`. Three lexical controls are now included: `값있다[가빋따]`, `곧이어[고디어]`, and `음용[으묭]`. They encode NIKL's caution that ㄴ insertion is not automatic in every similar phonological environment.

- [Audit report](docs/n-insertion-exceptions-audit-2026-10-10.md)
- [Regression test](tests/adversarial-n-insertion-exceptions-2026-10-10.test.mjs)

## NIKL Rule 29: liquid assimilation

Added eight official examples from the attached note to Rule 29, including `들일[들ː릴]`, `솔잎[솔립]`, `설익다[설릭따]`, `물약[물략]`, `불여우[불려우]`, `물엿[물렫]`, `휘발유[휘발류]`, and `유들유들[유들류들]`. The exact surface-form controls are source-backed; Ukrainian targets remain provisional.

- [Audit report](docs/rule29-liquid-assimilation-audit-2026-10-10.md)
- [Regression test](tests/adversarial-rule29-liquid-assimilation-2026-10-10.test.mjs)

### NIKL local source capture (2026-11-05)

The repository contains the user-supplied local HTML capture `한국어 어문 규범.htm`. The metadata-only manifest records a complete structural inventory of the 30 articles in Part 2, `표준 발음법`; see [the capture and inventory report](docs/NIKL-LOCAL-CAPTURE-AND-INVENTORY-2026-10-24.md). This is a local-file import, not a live HTTP fetch. The per-page KOGL/reuse marking remains unverified, and the saved HTML contains a likely extension-injected `deepl-input-controller` node; do not treat the capture as a verified pristine server response or redistribute its contents on that basis.

## Benchmark review after renderer integration (2026-10-24)

- [Consolidated benchmark review, exact metrics, interpretation and remaining gates](docs/BENCHMARK-REVIEW-2026-10-24.md)
- [Current Korean benchmark suite register](docs/KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md)
- [Methodology claims-and-evidence register](docs/METHODOLOGY-CLAIMS-AND-EVIDENCE-REGISTER-2026-10-30.md)
- [Methodology review and adjudication record](docs/METHODOLOGY-DEBATE-REVIEW-2026-10-30.md)

## Teacher-guided improvement of the neural-free Strict engine (2026-10-26)

CharsiuG2P can be used as a research teacher to identify contexts where a deterministic engine disagrees with a neural model; it is not added to the Strict runtime. The new offline tool `scripts/mine_deterministic_rule_candidates.py` preserves raw outputs, records model/data provenance, rejects known benchmark/holdout splits, and produces review-only context associations. It does not generate or activate rules automatically. A rule can enter production only after independent NIKL/source review, positive and negative-control tests, and a separate development-set improvement.

- [Teacher-guided rule-discovery protocol and acceptance gates](docs/TEACHER-GUIDED-STRICT-RULE-MINING-2026-10-26.md)
- [Rule candidate mining script](scripts/mine_deterministic_rule_candidates.py)
- [Regression tests](tests/test_mine_deterministic_rule_candidates.py)
- [Pinned train/dev corpus builder](scripts/prepare_korean_g2p_corpus.py) — emits provenance-bearing SIGMORPHON JSONL while preserving raw tokenized IPA; test records are never exported.
- [Corpus preparation tests](tests/test_prepare_korean_g2p_corpus.py)
- [Conservative UGTPHON Korean token corpus builder](scripts/prepare_ugtphon_korean_corpus.py) — uses aligned token-level fields and excludes ambiguous/noisy targets rather than guessing.
- [UGTPHON preparation tests](tests/test_prepare_ugtphon_korean_corpus.py)
- [Cross-corpus overlap and target-compatibility audit](scripts/audit_korean_corpus_compatibility.py) — reports source-form intersections and raw target-string relations without merging incompatible IPA conventions.
- [Compatibility audit tests](tests/test_audit_korean_corpus_compatibility.py)
- [Scratch G2P teacher training](scripts/train_korean_g2p_teacher.py) — trains from random initialization on SIGMORPHON train, selects on dev, and never loads test or pretrained weights.
- [Scratch teacher tests](tests/test_train_korean_g2p_teacher.py)
- [Dev-only teacher error analyzer](scripts/analyze_korean_g2p_teacher_errors.py) — groups errors by token sequence, length-mark differences, and source shape without producing rules.
- [Teacher error-analysis tests](tests/test_analyze_korean_g2p_teacher_errors.py)
- [CPU training workflow](.github/workflows/train-korean-g2p-teacher.yml) — uploads a short-lived research checkpoint and dev-only predictions.

**Metric interpretation:** the latest saved checkpoint is 59.6% (596/1,000) exact token-sequence match of the separate, randomly initialized research-only GRU teacher on the SIGMORPHON dev convention. A distinct earlier checkpoint trained on the same pinned 8,000-row train / 1,000-row dev data scored 60.2% (602/1,000); the checkpoint hashes differ, so these are run-to-run training variation, not conflicting dataset versions. Neither score is an accuracy measure for the deterministic ClippyFirst Strict engine, the browser G2P path, the IPA-to-Ukrainian adapter, or Ukrainian transcription. The dev split selected the checkpoint, so neither score is an independent final evaluation. A valid Strict-versus-teacher score remains blocked until the source IPA conventions are independently mapped and a separate eligible evaluation set is established.

The current CharsiuG2P checkpoint's weights-license status and training-data overlap remain unresolved. Do not redistribute its weights or use test/holdout predictions to tune Strict.

## Research-only morphological analyzers (2026-10-24)

The Python research package has optional adapters for [Kiwi](https://github.com/bab2min/kiwi) and MeCab-Ko. The adapters return inspectable morpheme forms, tags and source offsets; the separate `morphology_rule_licenses.py` layer can consume two analyzer results and emit **low-confidence, exact-form licenses** for source-backed R002/R003/R007 and stem rules R010/R011/R016. It can also extend a registered R012/R014/R015 lexical root across a particle/ending only when both analyzers agree on that attached grammatical boundary. This is not pronunciation gold, not a default runtime path, and does not automatically certify IPA or Ukrainian output. The public browser practical mode does not load or call these adapters.

- [Research morphology integration contract and acceptance gates](docs/RESEARCH-MORPHOLOGY-ADAPTERS-2026-10-24.md)
- Adapter: `src/korean_ukrainian/research_morphology.py`
- Tests with fake engines: `tests/test_research_morphology.py`
- Diagnostic inputs (unlabelled, not gold): `data/korean/morphology-review-corpus.txt`
- Diagnostic runner on the 16-item review list: `scripts/benchmark_research_morphology.py`
- [Paired full-corpus IPA/morphology benchmark and measured results](docs/RESEARCH-MORPHOLOGY-ADAPTERS-2026-10-24.md#same-corpus-benchmark-results--2026-10-24): `scripts/benchmark_morphology_ipa_delta.py`
- Pairwise Kiwi-vs-MeCab boundary comparison (agreement is not accuracy): `scripts/compare_morphology_analyzers.py`
- [Consensus morphology rule-license adapter](src/korean_ukrainian/morphology_rule_licenses.py) and [regression tests](tests/test_morphology_rule_licenses.py).

The pinned UGTPHON benchmark found that the existing native soft mode raised coverage from 98.22% to 99.04% but lowered exact-match rate from 24.41% to 24.28% and slightly worsened CER. Kiwi and MeCab-Ko each analyzed all 1,907 unique words, but their outputs are not yet used by the IPA engine. See the report for detailed limits and pairwise boundary agreement.

Install Kiwi with `uv pip install -e '.[research-kiwi]'`; install MeCab-Ko bindings with `uv pip install -e '.[research-mecab-ko]'`. A real-engine CI smoke run successfully installed and ran both adapters against the 16-input diagnostic list (Kiwi: 40 tokens; MeCab-Ko: 37 tokens). These counts and runtime are diagnostic only, not accuracy metrics: no independently adjudicated gold segmentation/POS set exists. The MeCab adapter records its selected binding and never substitutes a different analyzer family; see the research document for the evidence gates.

## Pronunciation engines: browser and Python

### Browser service — JavaScript G2P (default practical mode)

The public GitHub Pages service now uses a browser-only, vendored subset adapted from `ntdgo/korean-pronunciation` 1.0.1, a JavaScript port of g2pK. It retains Korean rule tables and heuristic annotation while excluding the unused CMU English pronunciation dictionary, English transliteration, and numeral conversion. This avoids shipping a multi-megabyte dictionary to the browser. It runs locally without a server, Python, MeCab, network calls, or native binaries. Attribution and the Apache 2.0 license are bundled in `public/THIRD_PARTY_NOTICES.txt` and `public/LICENSES/Apache-2.0.txt`. The path is:

`Hangul input → JS G2P surface spelling → project IPA conversion → IPA-to-Ukrainian mapping`.

The browser preserves Latin text, digits, punctuation, and whitespace. Practical mode passes Korean-bearing spans through the pinned JavaScript g2pK port and derives IPA from its raw Hangul surface. It does not apply NIKL rule licenses, Kozak Kim lexical surface corrections, lexical IPA overrides, or NIKL pronunciation variants. NIKL R001–R016 and their exact-form/morphological licenses belong exclusively to Kozak Kim's research engine. This keeps g2pK an independent comparison baseline; the Ukrainian target is still generated from IPA, never directly from Hangul.

**Important limitation:** the JavaScript port implements rule-based G2P and idiom handling, but does not reproduce the original Python g2pK's MeCab-based morphological analysis. It is therefore a browser-compatible reference engine, not a claim of exact parity with Python g2pK on morphology-dependent homographs. Those cases must be covered by source-backed lexical controls and adversarial regression tests.

### Python / CLI / API

The native Python research pipeline uses the **author-owned ClippyFirst IPA-to-Ukrainian renderer** in `src/korean_ukrainian/ipa_target_renderer.py` for practical output. It consumes source IPA only and applies this repository's canonical correspondence table plus explicit, traceable sequence overrides. The separate `ClippyFirst/Ukrainian-Phonetic-Inventory` package (expected version `0.8.0`) remains optional and is used only for Ukrainian feature/candidate diagnostics, never to choose the practical output. See [the target-layer contract](docs/ukrainian-target-layer.md).

The browser renderer uses a generated projection of the same two CSV sources; it carries mapping IDs/statuses into the trace and reports provisional target mappings separately from Korean pronunciation status. Regenerate with `npm run generate:ipa-target-data` and verify no drift with `npm run check:ipa-target-data` (also enforced by Python tests).

A clean installation can therefore render IPA sequences covered by local correspondence data without UPI. If UPI is unavailable, its candidate-analysis diagnostics are marked unavailable separately; this does not make unmapped IPA renderable or validate the Ukrainian mapping linguistically. Stored lexical Ukrainian forms remain audit references only and never bypass the IPA boundary.

**Native IPA status contract:** `phoneticize_korean()` and `transliterate_korean()` expose `ipa_status`, `ipa_is_diagnostic_only`, and `ipa_status_reason` at the analysis root and mirror equivalent `status`, `is_diagnostic_only`, and `status_reason` fields inside the IPA object. When a source/morphology-dependent context cannot be resolved, the IPA string remains available for inspection but is explicitly marked `diagnostic_only_unresolved_pronunciation`; Ukrainian target selection is blocked and the rendered target is `null`. Otherwise the result is `provisional`, not expert-adjudicated gold. Consumers must check the status fields rather than treating the presence of an IPA string as proof of a resolved pronunciation.

The Python package, CLI, and optional FastAPI backend can use the original pinned g2pK engine as an optional pronunciation provider. The g2pK adapter returns the engine's surface spelling and derives project IPA from it; it does not import Kozak Kim's NIKL lexical, surface, IPA, or diagnostic-status overlays. Install with `python -m pip install -e ".[g2pk]"`, then run `korean-ua analyze "넋이 굳이" --pronunciation-engine g2pk`. The native Kozak Kim Python engine remains the default unless g2pK is explicitly selected; missing dependencies never trigger a silent fallback.

Both runtimes preserve the same methodological boundary: the Ukrainian target is generated from IPA, never by a parallel Hangul-to-Ukrainian substitution. See [the Python integration and validation boundary](docs/G2PK-INTEGRATION-2026-10-15.md).

## Scientific pipeline

Korean orthography → Korean phonology → contextual rules → Korean surface representation / IPA → Ukrainian phonetic target → Ukrainian orthography

The web service is a practical runtime projection of this research model. It is **not** an official Ukrainian national standard and it does not translate Korean meaning. Ukrainian correspondences are model decisions: for example, ㅎ → г is a documented approximation with a stated phonetic trade-off, not a claim of exact equivalence.

## Research layers

- Unicode Hangul decomposition/composition.
- Exact 19 × 21 × 28 = 11,172 modern precomposed Hangul blocks.
- Modern Jamo inventory and structured onset/nucleus/coda representation.
- 11 complex codas as explicit component sequences.
- Rule registry R001–R016 with evidence/provenance.
- Context-sensitive sequence corpus.
- Ukrainian target layer separated from Ukrainian graphemic realization.
- Comparative Slavic evidence with provenance controls.
- Adversarial regression tests and reproducible generated artifacts.
- Shared, provenance-carrying lexical pronunciation overrides for high-risk exceptions (see [lexical coverage audit](docs/LEXICAL-PRONUNCIATION-COVERAGE-2026-10-09.md)).

## Web runtime boundary

The browser practical adapter uses the reduced browser-only G2P core; the native research adapter implements:

- Unicode-safe Hangul decomposition;
- canonical onset/vowel/coda mappings from data/korean/canonical_correspondence.csv, including the explicitly model-selected onset target ㅎ [h] → Ukrainian г [ɦ] (glottal place retained, voicelessness not retained);
- ㅅ/ㅆ → ш in the relevant i/j-like environments;
- simple-coda liaison where the outcome is unambiguous, and exact sourced complex-coda pronunciations; codas whose representative changes under §15 are withheld before ㅏ/ㅓ/ㅗ/ㅜ/ㅟ when morphology is unknown; unknown non-ㅎ complex-coda + vowel sequences are also marked unresolved; ㄶ/ㅀ retain their special ㅎ behavior;
- ㅎ deletion and ㅎ-driven aspiration; §12(4) ㅎ/ㄶ/ㅀ deletion before vowels is resolved through exact sourced lexical entries, and unknown morphology-dependent forms are marked unresolved; the direct complex-coda + ㅎ suffix pattern is also lexical-evidence gated;
- nasal assimilation, liquid assimilation and palatalization in the documented environments; §§18–20 assimilation can cross plain whitespace as connected phrase speech, but punctuation blocks cross-boundary rules;
- selected lexical coda exceptions such as 밟- and 넓죽-/넓둥글-/넓적- where standard pronunciation cannot be inferred from the coda inventory alone;
- selected contextual voicing;
- practical tensification neutralization;
- normative [ɰi] default for ㅇ+ㅢ, [i] for consonant-onset ㅢ, and documented optional readings;
- preservation of non-Hangul text;
- an inspectable rule/status trace.


- Optional `morphology_mode=soft` (UI checkbox **М’яка морфологія**) may propose
  high-frequency formal-ending readings (이 / 을 / 어 / 았 / 고 / …) with status
  `heuristic-low-confidence`. Default remains **strict** (exact evidence only).
  Soft never selects §15 substantive neutralization and never licenses
  R009 / R010–R016. Full contract:
  [docs/SOFT-HEURISTIC-MORPHOLOGY-LAYER-2026-10-11.md](docs/SOFT-HEURISTIC-MORPHOLOGY-LAYER-2026-10-11.md).

The Python CLI and FastAPI expose this choice explicitly; strict remains the default, and soft-mode rule traces remain low-confidence. Examples:

```sh
korean-ua analyze "좋아" --morphology-mode strict
korean-ua analyze "좋아" --morphology-mode soft
```

For the API, send `"morphology_mode": "soft"` with `"pronunciation_engine": "native"` to `/v1/transliterate`. The `g2pk` engine does not accept this native morphology setting. Compare modes with the pinned diagnostic workflow and inspect both coverage and coverage-adjusted exact match; do not judge the soft mode by abstention count alone. See [the native abstention audit](docs/NATIVE-ABSTENTION-AUDIT-2026-10-25.md).

The native Python R009 implementation additionally applies a finite, exact-form license list for examples explicitly enumerated in NIKL §29 (including 한여름, 솜이불, 꽃잎, 색연필, 서울역); listed cross-word examples require explicit `boundary_mode="phrase"`. This is not a productive n-insertion heuristic: unlisted forms still require exact licensing. See [the native Rule 29 license audit](docs/NATIVE-ENGINE-NIKL-RULE-29-EXACT-LICENSES-2026-10-23.md).

The native Python engine also has exact, source-backed Rule 28 compound-fortition and Rule 30 saisiot licenses for listed examples; each license is full-form and pair-specific, and ambiguous homographs are not automatically guessed. See [the Rule 28/30 license audit](docs/NATIVE-ENGINE-NIKL-RULE-28-30-EXACT-LICENSES-2026-10-23.md).

It deliberately does **not** claim to be a complete lexical, morphological or acoustic Korean pronunciation engine. Research-layer rules that require lexical or morphological licensing remain outside the browser's automatic scope. For §17 palatalization, the browser accepts exact sourced lexical entries; an unlisted ㄷ/ㅌ/ㄾ + 이-looking sequence is marked unresolved instead of inferring a formal-morpheme boundary from spelling alone. The Python §29 n-insertion rule requires a full-form and pair-specific license rather than a global boolean. The Python research layer and browser both require exact full-form/pair evidence for morphologically ambiguous complex-coda liaison and for simple-coda cases where §15 neutralization could change the result; sourced lexical entries cover known examples.

## Exhaustive Hangul inventory

19 × 21 × 28 = **11,172 modern Hangul syllable blocks** are generated deterministically.

This is a Unicode combinatorial inventory, not a lexical dictionary and not 11,172 unique pronunciations.

Generate the research artifacts with:

    python scripts/generate_korean_corpus.py --strict

## Development

Requirements: Node.js 22+ and Python 3.11+ for the research layer.

Web service:

    npm ci
    npm test
    npm run build
    npm run dev

The GitHub Pages workflow in `.github/workflows/deploy-pages.yml` runs browser tests, Python pipeline/data-integrity tests, builds the static site, and deploys the `dist/` artifact on pushes to `main`.
Research layer:

    python scripts/generate_korean_corpus.py --strict
    pytest

## Documentation

### Research
- docs/NIKL-STANDARD-PRONUNCIATION-AUDIT-2026-10-09.md — article-by-article audit of all 30 official Standard Pronunciation Rules, implementation boundary, and regression cases
- docs/USER-CORPUS-REGRESSION-AUDIT-2026-10-10.md — regression audit for the user-supplied Korean corpus, with high-priority normative surface readings and release acceptance criteria
- The web interface now shows a separate **Нормативна корейська вимова** line for exact source-backed lexical entries; it is kept distinct from the provisional Ukrainian transcription. The user corpus has new §9–§23 regression fixtures and explicit surface-reading assertions.
- docs/methodology.md
- docs/slavic-comparative-master-table.md
- docs/comparative-evidence-methodology.md
- docs/multilevel-corpus.md
- docs/superpowers/specs/2026-10-04-korean-ukrainian-target-design.md
- docs/superpowers/plans/2026-10-04-korean-ukrainian-target-implementation.md

### Web service
- docs/WEB-SERVICE-REQUIREMENTS.md
- docs/WEB-SERVICE.md
- docs/WEB-SERVICE-ARCHITECTURE.md
- docs/WEB-SERVICE-QA.md
- docs/WEB-SERVICE-USER-GUIDE.md

## Research integrity

The repository explicitly distinguishes:

- source-language fact;
- documented external system;
- project model decision;
- conditional rule;
- hypothesis;
- unresolved analysis.

Missing evidence is not converted into a fabricated one-to-one correspondence.

## Status

**Research layer:** a tested project implementation with source-backed rule coverage, versioned IPA profiles and a project-approved Narrow v36 target adapter for its selected inventory. Per-case uncertainty and provisional statuses remain explicit. No quantitative speaker-level acoustic or Ukrainian target-accuracy claim is made.

**Web layer:** a deployed service with a passing live-browser smoke. Practical mode uses the pinned JavaScript g2pK port without NIKL or Kozak Kim overlays; its raw surface is regression-tested and passed to the shared IPA/target adapter. Kozak Kim's research modes own the project's NIKL rule inventory and evidence-scoped licenses. Both paths preserve source-profile and target-mapping statuses; unresolved IPA remains unavailable and provisional target rows remain candidate-only. The deployment workflow verifies public-page interaction and output behavior, not universal pronunciation accuracy.

The project does not claim official Ukrainian standardisation or exhaustive lexical coverage. Its accepted target mappings are the documented project convention in DEC-2026-014; a separate reference set is relevant only when reporting quantitative target accuracy.

## License / attribution

The repository includes a root-level [ClippyFirst Project License](LICENSE), version 1.0 (2026). It is a purpose-limited custom licence, not an OSI-approved open-source licence; it does not replace third-party licences or establish reuse rights for external corpora and source extracts. See [licensing and permissions](docs/LICENSING-AND-PERMISSIONS.md).


### Surface regression source adjudication (2026-10-21)

The 20-case practical-port fixture separates the pinned JavaScript output from NIKL normative comparators. Nineteen comparators are directly attested official examples/Q&A; one (`숲이`) remains rule-derived and is not treated as a direct lexical attestation. Independently adjudicated IPA gold remains 0/20, and Ukrainian target review is separate. See the [source-adjudication report](docs/audits/SURFACE-REGRESSION-SOURCE-ADJUDICATION-2026-10-21.md) and [metadata regression test](tests/normative-surface-evidence-fixture.test.mjs).

### Model-wide target consistency audit

The lexical layer has a dedicated regression suite for Ukrainian target segmentation, non-duplication of fortisness, word-initial onset choices, and IPA/target consistency in high-risk forms.

- [Audit summary on the methodology page](https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/system.html#model-wide-target-consistency)
- [Regression tests](tests/model-wide-target-consistency.test.mjs)

## Research programme and completion roadmap

The durable project plan, evidence registers, rule-coverage matrix, architecture decisions, and release acceptance criteria are maintained in the repository so that work can continue consistently across sessions.

- [Research programme index](research/README.md)
- [Master directive](research/MASTER-DIRECTIVE.md)
- [Staged roadmap and current work queue](research/ROADMAP.md)
- [External source register](research/SOURCE-REGISTER.csv)
- [Rule-to-implementation coverage matrix](research/RULE-COVERAGE.csv)
- [Architecture decision log](research/DECISION-LOG.md)
- [Release acceptance gates](research/ACCEPTANCE-GATES.md)

The initial Phase 0 reconstruction is substantially complete for the current mainline: current CI covers browser tests/build, Python 3.11/3.12/3.13, corpus artifacts and system verification. Remaining acceptance gaps and their evidence are tracked in the handoff, completion audit, and research/ACCEPTANCE-GATES.md.


## Official NIKL Standard Pronunciation Rules collector

The metadata-first collector for the official Korean-language norms portal is implemented in [scripts/nikl-norm-crawler.mjs](scripts/nikl-norm-crawler.mjs). It scopes extraction to the 30 articles in 제2부 표준 발음법, checks robots.txt, records source/HTTP and per-article hashes, and fails closed on incomplete inventories. By default it stores metadata only; source terms remain explicitly unassessed and article text is not retained. See the [collector guide](docs/NIKL-NORM-CRAWLER.md) and run `npm run crawl:nikl` locally when network/policy checks are available. If automated access is denied but the official page opens normally in a browser, the collector also supports an auditable `--input-html` import that does not claim a live fetch. The live crawl remains subject to source availability; the collector uses the canonical official desktop full-text route, and HTTP 403 remains a documented BLOCKED state rather than a reason to bypass access controls. For the remaining cited Q&A/FAQ pages, [the metadata-only batch importer](scripts/nikl-evidence-import.mjs) can inventory ordinary browser-saved official pages without retaining page text or marking citations reviewed; see [the batch-import guide](docs/NIKL-EVIDENCE-BATCH-IMPORT.md). The three cited NIKL-hosted PDFs have a separate local binary-metadata intake ([guide](docs/NIKL-PDF-IMPORT.md), `npm run template:nikl-pdf`, `npm run import:nikl-pdf`) that never extracts document text or asserts claim support.

## Repository-local agent skills

Specialized agent workflows for official NIKL scraping, article-by-article rule coverage, and evidence-gated pronunciation adjudication are documented in [docs/AGENT-SKILLS-NIKL.md](docs/AGENT-SKILLS-NIKL.md) and installed under `.agents/skills/`. These are workflow instructions; they do not claim that a live crawl or new linguistic validation has already run.


## Human review of official Standard Pronunciation Rules (2026-10-24)

The committed official-source HTML is now paired with a machine-readable review of all 30 article lead-ins and their separately labelled `해설` paragraphs. The regression checks preserve the boundary between normative Korean text, explanatory commentary, broad IPA, and provisional Ukrainian adaptation.

- [Human-review record](docs/NIKL-HUMAN-REVIEW-2026-10-24.md)
- [Machine-readable review fixture](tests/fixtures/nikl-article-review-1-30.json)
- [Source-boundary regression test](tests/nikl-article-review-1-30.test.mjs)
- [Cross-rule engine surface/IPA regression (24 source-backed project-IPA cases)](tests/nikl-human-review-surface-regression.test.mjs)

- [Surface-only evidence for unresolved 긁고](tests/fixtures/nikl-surface-only-complex-coda.json)
- [Guard test keeping that case out of IPA/target gold](tests/nikl-surface-only-complex-coda.test.mjs)


## Research: neural teacher and IPA corpus reconciliation

The research-only scratch G2P teacher, source-pinned SIGMORPHON/UGTPHON train/dev builders, and lossless typed IPA packets are available through [PR #339](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/339). The [neural-teacher candidate rule register](docs/NEURAL-TEACHER-CANDIDATE-RULE-REGISTER-2026-10-26.md) is the separate ledger for measured teacher findings, candidate families, evidence gates, and the unresolved total of genuinely missing rules. The [source-convention review](docs/KOREAN-IPA-CONVENTION-REVIEW-2026-10-26.md) and [train-only adjudication queue](scripts/build_korean_ipa_adjudication_queue.py) preserve disagreements for review instead of treating either corpus as automatic IPA gold. The neural model is not in runtime; no production rules are changed by this research path.

The teacher workflow also emits same-input raw IPA pairs for the scratch model and native Strict engine on the SIGMORPHON dev forms using [`scripts/compare_korean_teacher_strict_dev.py`](scripts/compare_korean_teacher_strict_dev.py). It intentionally computes no cross-engine accuracy metric: source IPA conventions are not yet reconciled, and the teacher was selected on this dev split. See the [IPA convention review](docs/KOREAN-IPA-CONVENTION-REVIEW-2026-10-26.md).

The corpus workflow now also emits a source-specific [IPA symbol inventory audit](scripts/audit_korean_ipa_symbol_inventories.py). It counts literal Unicode code points and preserves SIGMORPHON's source whitespace tokens without inventing phoneme segmentation; see the [convention review](docs/KOREAN-IPA-CONVENTION-REVIEW-2026-10-26.md) for the measured inventory differences and remaining adapter gate.

The source inventory review also checked the pinned upstream UGTPHON README, which itself shows `kçikçi` and `kçik̚kçik̚` for Korean examples. This confirms `ç` is part of the upstream annotation notation; it must be preserved until its ClippyFirst mapping is reviewed, not dropped as a suspected typo.

A second-stage conflict triage report is generated by [`scripts/analyze_korean_ipa_conflict_patterns.py`](scripts/analyze_korean_ipa_conflict_patterns.py). It preserves multiple UGTPHON candidate annotations per form and reports literal-symbol/variant counts without pretending to align phones or adjudicate either source as gold; see the [source-convention review](docs/KOREAN-IPA-CONVENTION-REVIEW-2026-10-26.md).


### Productive morphology licensing (research-only, 2026-10-26)

The analyzer-consensus adapter now goes beyond exact word-list coverage without broadening the default strict engine. When Kiwi and MeCab-Ko agree on an exact surface-aligned grammatical boundary, it may create a full-form license for source-backed R002/R003/R007 and for VV/VA stem + ending environments in R010/R011/R016. It may also carry a registered R012/R014/R015 lexical root's internal rule across an analyzer-confirmed attached particle/ending (for example, a licensed compound root followed by a particle). Noun-to-noun lookalikes, analyzer boundary disagreements, zero-width morphemes, spaces, and unregistered roots remain fail-closed.

Every such application is marked `analyzer-supported-low-confidence` and the IPA remains diagnostic-only. This is a controlled way to use morphology to make existing sourced rules productive; it is **not** evidence that the analyzers are gold, and it does not change the default browser or strict runtime.


## Korean Revised Romanization as a parallel audit view (2026-10-28)

The service now displays a **basic Revised Romanization (RR) rendering** beside IPA and Ukrainian output. It romanizes the resolved Hangul surface form emitted by the selected pronunciation path; it is not English phonetic spelling, and it is not an input to the IPA-to-Ukrainian adapter.

The pipeline remains:

`Hangul → Korean surface pronunciation → IPA → Ukrainian target`

The RR display is a separate diagnostic branch:

`resolved Hangul surface → RR letter-value rendering`

**Scope limitation:** this initial adapter covers standard Hangul syllable decomposition, core RR onset/vowel/coda letter values, adjacent ㄹ handling, and preservation of whitespace/punctuation/non-Hangul text. It is not yet independently validated as a complete implementation of every NIKL Revised Romanization rule, and it does not reverse-convert Latin text to Hangul. Do not use it as pronunciation gold or infer IPA from the Latin output. See [the implementation contract and validation gaps](docs/KOREAN-ROMANIZATION-RR-2026-10-28.md).

Normative reference: [National Institute of Korean Language — Romanization of Korean](https://www.korean.go.kr/front_eng/roman/roman_01.do).

## Optional Hanja output (deterministic preview)

The browser shows the outputs in the order **Romanization → IPA → Ukrainian transcription → Hanja annotation**. Hanja uses a deterministic word dictionary derived from the BSD-licensed libhangul data inventory, fetched at a pinned revision and integrity-checked only during development/build preparation. The deployed browser lazily loads only the generated dictionary chunks matching the initial consonants present in the current input; it makes no external network/API calls and does not affect the three existing conversion results. Candidate selection is deterministic but context-insensitive, so homographs can still be wrong; unknown Hangul runs are preserved unless they can be fully segmented. This is a research feature, not a complete Korean morphological analyzer. See [the implementation and evidence ledger](docs/HANJA-RESEARCH-LAYER-2026-10-29.md).


## Korean UGT raw-surface benchmark (research-only)

The raw-surface UGTPHON benchmark is implemented in [`scripts/benchmark_ugtphon_ko_surface.py`](scripts/benchmark_ugtphon_ko_surface.py), with regression tests in [`tests/test_ugtphon_surface_benchmark.py`](tests/test_ugtphon_surface_benchmark.py). It is deliberately separate from canonical lexical G2P: predictions start from `token.text`, optional exact/context/lengthening retrieval is learned from the training split only, ambiguous mappings and canonical collisions are withheld, and test `canonical` labels are never used for prediction. The report compares raw G2P with train-only normalization on the same tokens and reports category-level coverage, exact match, CER, abstentions and potential canonical false rewrites. This is a diagnostic for noisy user-generated text, not a change to the default standard-Korean pronunciation engine and not normative IPA accuracy.

Latest pinned train/test diagnostic (2026-11-01): on 2,624 paired tokens, train-only retrieval improves exact match from 51.3720% to 51.6006% (+0.2287 pp) and CER from 10.0783% to 9.9730% (−0.1054 pp), with 6 exact improvements and 0 regressions. Coverage remains limited (22 hits among 722 noncanonical tokens), so the stage stays research-only. [Workflow and artifacts](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/41325015010).


### Long-term five-corpus acquisition portfolio

The earlier long-term acquisition portfolio selected UGTPHON, SIGMORPHON 2021, Seoul Corpus, KsponSpeech and NIKL Daily Conversation Speech Corpus 2022. KsponSpeech and NIKL remain access/terms-gated future candidates; they are **not** part of the current executable five-dataset matrix. See the dated [long-term acquisition record](docs/KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md#2026-11-08--long-term-five-corpus-acquisition-portfolio).


## 2026-11-09 — executable five-dataset benchmark matrix

The current benchmark target is **UGTPHON, SIGMORPHON 2021 Korean, Seoul Corpus SLR113, K-SPAN 2.1 and IPA-Dict Korean**. This is distinct from the long-term speech-corpus acquisition portfolio above.

- **UGTPHON:** existing ten-engine Strict/Broad comparison and Browser Strict/Soft/Super-soft evidence.
- **SIGMORPHON 2021:** existing ten-engine Strict/Broad comparison; the three Browser modes are under consolidated verification.
- **Seoul Corpus:** existing full three-mode Hangul-surface and phonemic-IPA tracks; a 1,000-occurrence ten-engine diagnostic sample is being added.
- **K-SPAN 2.1:** 1,000-word Modern and 1,000-word Conservative reference tracks from one CC0 dataset, with explicit key→Worldbet→IPA mapping and source-row integrity checks.
- **IPA-Dict Korean:** 1,000-word residual sample from a pinned CC BY-SA 4.0 source. It shares Wiktionary lineage with SIGMORPHON; exact overlap with UGTPHON, SIGMORPHON and K-SPAN is excluded, but it is not an independent gold lineage.

The matrix contains **five datasets and seven reference tracks**: one UGTPHON, one SIGMORPHON, two Seoul (surface / phonemic IPA), two K-SPAN (Modern / Conservative), and one IPA-Dict. Do not count K-SPAN's two tracks as two datasets.

Ten external engines are compared only under compatible Strict-IPA and Broad diagnostic profiles. Strict / Soft / Super-soft are ClippyFirst runtime policies, not external-engine modes. Candidate availability must be monotonic Strict ≤ Soft ≤ Super-soft, with Super-soft returning a typed candidate for 100% of eligible inputs; source-resolved IPA coverage and accuracy remain separate.

PR [#463](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/463) implements the consolidated matrix but remains open, unmerged and non-mergeable until its failing tests and branch divergence are resolved. Its latest recorded exact-head run [42665749678](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42665749678) failed during benchmark-adapter tests: the CSV delimiter fixture is invalid and a K-SPAN IPA expectation is stale. Later engine, Browser and open-matrix stages were skipped. K-SPAN and IPA-Dict are therefore not claimed as executed. See the latest repository checkpoint above and the current audit for the exact failures. KsponSpeech and NIKL Daily Conversation remain separate access/terms-gated future candidates; the NIKL MKUFS2 word index used to join K-SPAN identifiers is not a scored NIKL speech dataset.

See the [canonical five-dataset matrix and source/rights pins](docs/KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md#2026-11-09--executable-five-dataset-korean-g2p-matrix).

## 2026-11-08 benchmark-mode completeness correction

## Current two-mode benchmark contract — 2026-11-29

The active Kozak Kim morphology-mode matrix has exactly two policies:

- **Strict:** evidence-gated phonological rules only; unresolved spans remain unresolved. Report rule coverage, IPA output coverage, target mapping coverage and source-resolved Exact/CER separately.
- **Soft:** executes the same Strict rule sequence first, preserves every Strict-resolved IPA output, then fills only Strict-unresolved spans with a nearest low-confidence fallback. Soft targets 100% IPA output coverage, but fallback never increases Strict rule coverage or source-resolved Exact/CER.

| Benchmark | Strict | Soft | State |
|---|---:|---:|---|
| UGTPHON Korean test | Required | Required | Exact-head two-mode benchmark queued behind prior comparison; see current PR checks |
| SIGMORPHON 2021 Korean test | Required | Required | Exact-head two-mode benchmark queued behind prior comparison; see current PR checks |
| Seoul Corpus Hangul surface | Required | Required | Historical three-mode results retained; two-mode rerun pending |
| Seoul Corpus phonemic IPA | Required | Required | Historical three-mode results retained; two-mode rerun pending |
| External-engine comparisons | Strict-compatible baseline | Not applicable | External engines do not implement Kozak Kim Soft |

**Historical Narrow v27 set-valued Exact (diacritic-preserving, compositional; superseded by v28):** UGTPHON **7.6240%** (205/2,702), CER **19.1652%**; SIGMORPHON **7.1142%** (71/998), CER **20.6253%**. Run [46272187711](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46272187711) passed on code head `fb3117cbe1b89f6ecdf62ae37a507f14aa5cac27`. Narrow Exact scores the primary IPA plus every emitted evidence-tagged variant and every compatible combination of non-overlapping variant sites inside the same eojeol (`output_set_scope: eojeol-local-compositional-closure`). No separate alternative-coverage score is used. The 90.56%/70.64% figures shown in earlier records came from a lossy, diacritic-collapsing normalizer and are superseded; they are not valid Narrow Exact. These scores remain cross-layer agreement diagnostics because neither corpus is independently adjudicated speaker-specific Narrow gold. See [methodology](docs/methodology.md).

Exact-head two-mode verification: Browser G2P [46272187633](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46272187633) and System Verify [46272187620](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46272187620) **PASS** (Browser 1,537/1,537; Python regression/data integrity, clean wheel, public build and generated-page checks passed; NIKL metadata-only inventory skipped). The exact-head multi-engine Strict/Soft benchmark [46272187601](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46272187601) remains queued behind an earlier non-cancelling comparison; no new Strict/Soft score is claimed yet.

## Historical three-tier research-mode refactor — 2026-11-10 (PR #466; superseded 2026-11-29)

The browser research engine now distinguishes three levels by confidence/coverage:

- **Strict:** unchanged evidence-gated path; unresolved morphology still fails closed.
- **Soft:** inherits the former Super-soft maximum-coverage heuristic path (formal morphology, broader practical heuristics and typed IPA fallback). Candidate spans remain explicitly low-confidence.
- **Super-soft:** new grapheme-only IPA fallback. It decomposes modern Hangul syllable blocks into onset/vowel/coda Jamo, constructs an underlying IPA candidate without inferring contextual assimilation, liaison, fortition, palatalization or morphology, then uses the existing IPA → Ukrainian adapter. Exact source-backed lexical readings remain available.

**Exact-head verification:** PR #466 exact head `191aa01c7eb2d937aae83c82e1a6e620f0a8d149`; Verify workflow [42846413288](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42846413288) **PASS** — Python regression/data integrity, full browser regression suite, source redistribution rights gate, Vite build and generated-page checks. The new Super-soft regression exercises all 11,172 modern Hangul syllable blocks through IPA → Ukrainian mapping; existing Soft coverage/adversarial tests preserve the former broad heuristic behavior. NIKL metadata-only inventory remains **SKIPPED**.

**Evidence boundary:** 100% Super-soft coverage is availability of a typed grapheme-derived candidate, not 100% correct Korean pronunciation. Earlier benchmark reports predate this mode reassignment and must not be relabelled as measurements of the new Soft/Super-soft definitions. A fresh three-mode benchmark is running on merged main (run [42858765799](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42858765799)); do not publish comparative scores until its artifact is inspected. Pages deployment and public-page smoke have passed on merged main (run [42858765455](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42858765455)); the final live adversarial practical-mode smoke is still in progress.


## Historical three-tier browser modes — deployed 2026-11-10 (superseded 2026-11-29)

- **Strict:** evidence-gated path, unchanged.
- **Soft:** former Super-soft broad heuristic path, including formal morphology hypotheses, wider practical heuristics and typed IPA fallback; heuristic fragments remain low-confidence.
- **Super-soft:** grapheme-only decomposition of modern Hangul onset/vowel/coda Jamo → underlying IPA → Ukrainian adapter. No contextual assimilation, liaison, fortition, palatalization, morphology or lexical vowel-length inference is added by this fallback.

PR #466 merged to `main` as `fa2998acaa0fdd154c9b4d3c1927778f77bac199`. Exact-head PR checks passed: Verify, tests, Browser G2P, UGTPHON diagnostic, exhaustive test register and master/research artifacts. Mainline Pages run [42858765455](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42858765455): Python 3.11/3.12/3.13 checks, browser regression/build, deployment and public-page smoke test **PASS**; live adversarial practical-mode browser smoke remains in progress. Fresh three-mode benchmark [42858765799](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42858765799) is still running; do not attribute old benchmark scores to the new mode semantics. Neural inference jobs and NIKL metadata-only inventory are skipped by their configured policy, not passed.


## Extended IPA research preview (Kozak Kim)

A draft, opt-in Extended IPA research view is being developed under Kozak Kim's Research mode. It separates phonemic, broad and narrow IPA layers; exposes source-aligned rule traces, contextual variants and uncertainty; and provides separate nullable speaker/prosody context and acoustic-measurement annotations.

Current limitations are explicit: the browser phonemic display is a deterministic underlying onset–nucleus–coda inventory adapter; the broad layer uses the shared versioned strict profile in both runtimes, with canonical /s/ and an optional source-scoped [ɕ] variant before /i, ye, ya/. The Narrow v36 source-phonology profile remains partial/research-only, while its declared selected IPA inventory is supported by the typed Ukrainian target adapter. The Extended IPA panel itself is not on the target-adapter allowlist; it uses its own strict broad profile and does not inherit Soft fallback heuristics. Text-only input does not invent speaker or acoustic data. The existing Ukrainian output and practical g2pK mode remain separate; the active research morphology modes are Strict and Soft only.

The feature is under draft PR #509 and is not release-ready. See docs/EXTENDED-IPA-EVIDENCE-REVIEW-2026-11-26.md, docs/KOREAN-IPA-RUNTIME-PROFILE-CONTRACT-2026-10-27.md and schemas/ipa-profile-result.schema.json for scope, evidence, contract and acceptance gates.


## Narrow IPA profile v34

The research-only Narrow v34 profile selects `[ɛ̝]` for source Hangul nuclei `ㅐ/ㅒ/ㅙ` and `[ø̞]` for `ㅚ`, implemented as context-conditioned Python and Browser rules. The former `[ɛ]` and `[e̞]` transcriptions remain explicit, unselected reference-convention alternatives at the corresponding nuclei. Strict primary Exact/CER remains single-output; candidate-oracle and reference-convention-tolerant views are separately labelled diagnostics. The profile is not approved as a universal Seoul phonetic description or as input to the Ukrainian target adapter. See the [v34 execution handoff](docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md), [acceptance gates](research/ACCEPTANCE-GATES.md) and [coverage matrix](docs/coverage-matrix.md).

## Narrow IPA profile v33

The research-only Narrow profile now selects [ɲ] for same-word coda ㄴ immediately before ㅈ/ㅉ/ㅊ, retaining [nj] as an unselected alternative. This follows a descriptive account in Lee (1996), summarized by Kim (2011, §2.3); it is not a speaker-matched acoustic claim and is not generalized to other following consonants or word boundaries. The profile remains partial and not target-compatible. Current implementation acceptance is tracked by PR #524 and the research handoff.

 
Current v33 implementation and CI status: the same-word coda ㄴ→[ɲ] rule before ㅈ/ㅉ/ㅊ is now implemented in Python and Browser, with [nj] retained as an unselected alternative. The second member of a same-word ㄹㄹ geminate before /i,j/ selects [ʎ], retaining [lʲ] as an unselected gradient alternative; ㅟ and ㅡ are excluded. Coda [ɭ] remains a separate speaker-/pause-conditioned candidate. Python, Browser (1,688 tests), clean-wheel, and strict primary Exact/CER checks pass on PR #524 HEAD. v33 remains research-only: Exact counts did not improve over v31, and CER effects are mixed across UGTPHON and SIGMORPHON. See the current-head acceptance record in the master handoff and Narrow discrepancy analysis.


## Narrow IPA profile v35 — coda-n and post-sonorant h alternatives

The research-only Narrow v35 profile preserves v34 selected vowel primaries `ㅐ/ㅒ/ㅙ → [ɛ̝]` and `ㅚ → [ø̞]`, with `[ɛ]` and `[e̞]` as source-nucleus-conditioned unselected reference alternatives. It adds an unselected corpus-reference `[n]` alternative for same-word coda `ㄴ` before `ㅈ/ㅉ/ㅊ` (primary remains `[ɲ]`) and extends the post-sonorant `[ɦ]/[ʝ]` candidate to coda `ㄹ` as well as nasals (primary remains `[h]/[ç]`). Lexical `[ɘː]` remains limited to exact documented optional-length/lexical-length candidates; no short vowel receives global length insertion. Strict benchmark scoring remains primary-only. Core v35 System Verify and paired Narrow CI pass; the six-corpus multi-engine v35 run remains queued behind an earlier long-running benchmark. See [the v35 rule/evidence note](research/NARROW-V35-CODA-N-H-REFERENCE-VARIANTS-2026-12-02.md).


## PR #540 — Native broad v2 / Narrow v36 checkpoint (2026-12-06)

The exact-head System Verify on `f44f1d1fb45dc95b22789e22e5578ac380c378d3` passes: Python regression/data integrity, Browser regression (1,772/1,772), Browser build, public-page verification, source redistribution gate, and clean-wheel v36 installation. Narrow primary Exact/CER run [47576265531](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47576265531) also passes; its inspected schema-v6 artifact identifies Narrow profile v36 and reports UGTPHON 2,702/2,703 scored, 197 exact, CER 23.6498%; SIGMORPHON 998/999 scored, 0 exact, CER 22.8801%.

The full 11-engine × 6-track matrix is still executing in [run 47576265505](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47576265505). Do not reuse historical v35 results or publish new engine rankings until the aggregate artifact is inspected and all 66 engine/track cells and denominators are validated. Coda `ㄴ` before affricates remains a source-scoped, evidence-limited profile decision; direct matched acoustic evidence is still outstanding. Ukrainian target mapping for `ɲ` remains unchanged. PR #540 remains Draft and stacked on PR #539.
