# Current continuation — 2026-12-29 Native/Narrow parity and K-SPAN evidence reconciliation

- **Current mainline implementation/test commit:** `c4ac53902270ee430d0e540c3cb68a8ba24912ab` on `main; PR #600 is merged. Subsequent commits in this closeout update current status summaries and handoff only.
- **Latest verified mainline baseline at start of the 2026-12-21 adapter audit:** `02f5ccd0fbd4611227b3dca72ddf006deffd5df8` (historical baseline; not the current implementation/test head).
- **Narrow v36 target adapter:** `target_compatible=true` for 57 selected phones/sequences; 111 rows in the registry (83 `model-selected`, 28 `provisional`); 36,811 cross-runtime IPA inputs. Source phonology remains `partial-research-only`.
- **Native/Narrow shared-analysis implementation:** DONE_VERIFIED on `ad03154`; profile-specific IPA traces and mapping inventories are retained, Narrow alternatives pass through the typed target adapter, and unresolved/provisional/Soft fallback states remain distinct and fail closed. Exact-head Tests, Verify, Pages/live smoke, artifact generation and responsive review passed (1,906/1,906 Browser tests): [Tests](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52603426790), [Verify](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52603426639), [Pages](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52603426753), [artifacts](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52603426760), [visual review](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52603426946).
- **Native/Narrow application-level feature parity follow-up:** DONE_VERIFIED and merged in PR [#600](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/600) as `c4ac53902270ee430d0e540c3cb68a8ba24912ab`. FastAPI exposes Broad/Narrow profile selection with a valid JSON request schema; CLI and API structural decomposition are profile-independent; CLI batch preserves Narrow v36; the Browser Narrow view retains shared structural analysis and profile-specific candidate-availability diagnostics. PR Tests [52620760912](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760912), Verify [52620760984](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52620760984), and post-merge Tests [52621207589](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207589), Verify [52621207784](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207784), Pages/live smoke [52621207763](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207763), responsive review [52621207652](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621207652) and Browser G2P [52621209875](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52621209875) passed. NIKL metadata-only inventory was skipped by policy.
- **Current docs checkpoint before this continuation:** `12d52d8ebd169389753a971cfc99758b62cc7226`; exact-head Tests [52605239959](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52605239959), Verify [52605239945](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52605239945), Pages [52605239964](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52605239964), research artifacts [52605240057](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52605240057) and responsive review [52605239944](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52605239944) passed.
- **K-SPAN 2.1 encoding adapter:** DONE_VERIFIED at the mapping boundary. The official `kspan_doc.pdf` Table 1 defines all single-character Key→WorldBet correspondences; the complete table is now asserted in `tests/test_korean_open_benchmarks.py`. The published documentation distinguishes `ModernKey`/`ConservativeKey` keystroke fields from `ModernPhon`/`ConservativePhon` WorldBet fields. The original source WorldBet fields continue to be converted directly to IPA.
- **K-SPAN parallel-field integrity:** PARTIAL / SOURCE-DATA-WARN. The pinned source audit reports 22,843 Key→WorldBet discrepancies (Modern 13,078; Conservative 9,765). Since the complete official conversion table is now verified, this is not evidence of a missing mapping-table entry. Do not rewrite either source field or promote Key-derived output over the WorldBet reference. Acceptance requires an independently verified source revision or author-level clarification of the contradictory row values.
- **Six-corpus Narrow v36 sampled benchmark:** DONE_VERIFIED as an existing aggregate artifact, not as independent phonetic gold. [Run 50690401140](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50690401140) contains `narrow-v36-six-corpus-summary.json` for UGTPHON (2,703 eligible), SIGMORPHON (999), Seoul SLR113 (1,000), K-SPAN Modern (1,000), K-SPAN Conservative (1,000), and IPA-Dict Korean (1,000). K-SPAN reference-aware primary metrics: Modern 120/994 Exact (12.07%), CER 24.26%; Conservative 135/993 Exact (13.60%), CER 24.62%. Seoul reference-aware primary: 306/966 Exact (31.68%), CER 25.60%. UGTPHON strict: 197/2,702 Exact (7.29%), CER 23.65%; SIGMORPHON strict: 0/998, CER 22.88%; IPA-Dict strict: 14/996 Exact (1.41%), CER 23.47%. Metrics use different source-specific reference contracts and are not directly rank-comparable. Every reference layer remains `not-independently-adjudicated-here`; none establishes normative or speaker-level accuracy.
- **Source retrieval reproducibility:** the official Dataverse dataset page confirms v2.1, 63,836 observations, 19 variables and CC0. The original-format API endpoint remains HTTP 403 in current external retrieval attempts; the archival tabular representation is readable through the web retrieval layer, but no byte-exact original CSV was obtained to replace the pinned MD5 safely. The CI workflow's canonical-source retrieval and institutional mirror remain an external reproducibility limitation; existing pinned benchmark artifacts remain valid evidence for their recorded run.
- **K-SPAN regression verification:** complete Table 1 mapping assertion added in commit `1e0f5c4568f7f20d74b9da5b3128bbb398f1cafa`. Tests [52607917481](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52607917481), Verify [52607917348](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52607917348), Pages [52607917372](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52607917372), research artifacts [52607917552](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52607917552) and responsive review [52607917419](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52607917419) passed. Multi-engine diagnostic run [52607917376](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/52607917376) was still in progress when this checkpoint was written.
- **Other research limits:** independent Korean broad/narrow IPA/audio adjudication remains BLOCKED pending qualified reviewers and rights-cleared matched evidence; Ukrainian target accuracy/reader evaluation remains TODO/EVIDENCE-LIMITED pending independent target references and held-out review. Required status checks remain BLOCKED pending repository-owner configuration. ByT5/Charsiu and Vite chunk splitting remain DEFERRED.
- **Preserved:** IPA-first pipeline, profile-specific source phonology, target registry, provenance and rights boundaries. No phonological rule, benchmark gold label, target mapping or source record was rewritten.
- **Local execution:** unavailable in this environment due unreliable GitHub DNS; hosted exact-head CI is the execution evidence.

**Readiness:** software implementation and the six-corpus sampled benchmark artifact are verified within their stated contracts. Independent Korean phonetic adjudication, Ukrainian target-accuracy evaluation and clean external-source retrieval remain open; this is still an evidence-scoped research implementation, not a phonetic-certified standard.

---

# Current continuation — public methodology and target-adapter reconciliation (2026-12-21)

- **Latest verified mainline baseline at start of this audit:** `02f5ccd0fbd4611227b3dca72ddf006deffd5df8`.
- **Baseline:** main started at `02f5ccd0fbd4611227b3dca72ddf006deffd5df8`; PR [#599](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/599) merged as `045ecce9ab834bec78926a2e66d6c8dc7f13d3be`.
- **Implementation:** public methodology, shared/Narrow target tables, linked contract, evidence register and tests now describe the actual IPA-first target adapter. Source Korean phonology was not broadened to force a green result.
- **DONE_VERIFIED on code head — shared aspiration and fortition:** shared/default and Narrow [sʰ]→с'; selected fortis targets кк, тт, пп, сс, чч; doubling is explicitly a project marker, not phonetic gemination.
- **DONE_VERIFIED on code head — methodology corrections:** [il.k͈o]→ілкко; coda rows ㄳ [k̚]→к, ㄷ [t̚]→т, ㅄ [p̚]→п; shared [ɕʰ]→ш vs Narrow [ɕʰ]→с'ь; profile-specific vowels, qualified palatalization and Narrow-scoped ㅎ approximations.
- **DONE_VERIFIED on code head — target contract:** `target_compatible=true` for the selected 57 Narrow phones/sequences, which remain covered by 28 profile overrides and 29 inherited shared mappings; 83 selected and 28 provisional rows retain their statuses. Narrow source phonology remains `partial-research-only`.
- **Current benchmark — run [50690401140](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50690401140):** Broad, Phonemic and Narrow primary Exact/CER are refreshed on UGTPHON and SIGMORPHON. Broad Standard and Extended Broad are identical by contract. Narrow primary Exact is 7.29% on UGTPHON and 0% on SIGMORPHON; corpus-reference agreement is not speaker-level acoustic accuracy.
- **Historical matrix:** the public 11×6 table remains a dated 2026-12-07 snapshot, not current performance. No replacement 11×6 run was produced.
- **BLOCKED_EXTERNAL_SOURCE:** supplemental Seoul/K-SPAN/IPA-Dict Narrow matrix has no scores because K-SPAN v2.1 returns HTTP 403 at canonical endpoints and the institutional mirror fails DNS.
- **DONE_VERIFIED — regression protection:** methodology tests include paired benchmark figures, exact examples, coda rows, fortition and profile-specific IPA target mappings. Exact-head Tests/Verify [50751768900](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50751768900) passed Python, Browser release-gate, generated-page, Playwright and clean-wheel checks.
- **Preserved:** IPA-first target adapter boundary, source IPA, morphological licenses, provenance, selected/provisional states and fail-closed handling.
- **Research limits:** independent ㅎ speaker/audio validation and Ukrainian target-accuracy adjudication remain open; these are research certification limits, not blockers to internal adapter software acceptance.
- **Acceptance — DONE_VERIFIED:** post-merge Tests [50754210356](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210356), Verify [50754210341](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210341), responsive review [50754210350](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210350), research artifacts [50754210354](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210354), and Pages deployment/live practical-mode smoke [50754210338](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50754210338) passed. PR #599 merge commit: `045ecce9ab834bec78926a2e66d6c8dc7f13d3be`.
- **Local execution:** local clone and npm/pytest commands remain unavailable because this environment cannot resolve `github.com`; hosted GitHub CI is used.

**Readiness:** merged and deployed research implementation; software acceptance is verified. Independent speaker/audio validation and Ukrainian target-accuracy adjudication remain research limits; supplemental K-SPAN matrix remains externally blocked.
---

# Historical continuation — comprehensive repository audit (2026-12-14; superseded)

- **Latest verified mainline baseline at audit start:** `c9f4327b239cc20836f0c6db34c6327f8924b13e`; PR #587 merge commit: `4806c0ba7f6d280ab76af115f5ece71d690ee628`.
- **DONE_VERIFIED — mainline software release:** exact-main Tests, Verify, Pages, responsive review and research artifact runs passed; 1,879/1,879 browser tests were recorded in the pre-audit baseline suite.
- **DONE_VERIFIED — Narrow v36 target adapter:** accepted under DEC-2026-014 for 57 selected IPA phones/sequences; 83 selected rows and 28 provisional candidate-only rows.
- **Adapter status:** `target_compatible=true` for the declared selected inventory; source-phonology profile remains `partial-research-only`; no target-accuracy claim.
- **DONE_VERIFIED — merged audit PR #587:** Node 24 action migration across 23 workflow files, accessible mobile table scrolling, PEP 639 wheel license metadata and status-document reconciliation passed post-merge Tests [49277173977](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173977), Verify [49277173846](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173846), Pages/live-browser deployment [49277173878](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173878), rendered review [49277173876](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173876) and Narrow Exact/CER [49277173920](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173920). Core multi-engine [49277173990](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173990) and MFA [49277173907](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49277173907) also passed; supplemental six-corpus Narrow remains externally blocked.
- **DONE_VERIFIED — Seoul label archive:** 240/240 TextGrid files parsed, no audio downloaded; 231,626 aligned Hangul pairs and 231,625 phonemic-IPA pairs.
- **BLOCKED_EXTERNAL_SOURCE — K-SPAN six-corpus aggregate:** K-SPAN v2.1 download requests return HTTP 403; institutional mirror DNS fails. No six-corpus scores are claimed.
- **BLOCKED — required status checks on main:** GitHub reports `protected=false`; no repository rulesets exist. Owner-level settings are required.
- **PARTIAL — Python structure:** dedicated modules cover target analysis, Soft fallbacks, lexical pronunciations, structural analysis, Narrow reference variants and pronunciation diagnostics. `pipeline.py` remains 676 lines.
- **DEFERRED — ByT5/Charsiu:** comparative inference is disabled by workflow policy.
- **DEFERRED — Vite chunk splitting:** performance baseline does not justify split-point changes.

**Readiness:** PR #587 is merged and deployed. Post-merge software, wheel, responsive-review, live-browser and core research benchmark gates passed. The supplemental six-corpus matrix remains externally blocked; the language engine remains a research implementation with explicit evidence and mapping-status boundaries.


---

# Historical continuation — public methodology and target adapter (2026-12-10; superseded)

- **DONE_VERIFIED — public methodology rewrite:** `system.html` is now a concise user-facing guide. Technical benchmark history and detailed evidence remain in research documents.
- **DONE_VERIFIED — current user guide:** g2pK, Native broad v2, Narrow v36, Strict/Soft and target-status explanations are aligned with the browser UI.
- **DONE_VERIFIED — Narrow v36 target software closure:** 111 overlay rows (83 model-selected, 28 provisional); 57 selected phones/sequences covered by 28 Narrow overrides and 29 inherited shared mappings. Finite CV/CVC, modifier, length and affricate tests are recorded in the latest handoff.
- **DONE_VERIFIED — cross-runtime parity:** Python and Browser were compared over 36,811 unique IPA inputs, including target output, status, failure reason and trace fields.
- **DONE_VERIFIED — complete user-readable correspondence tables:** Native and Narrow v36 now each document all 19 onsets, 21 vowels and 27 non-empty codas, context-conditioned IPA values, Ukrainian target choices and feature losses.
- **DONE_VERIFIED — methodology navigation:** both tables are linked from `system.html`, the user guide, docs index and root README.
- **Runtime boundary retained:** Narrow remains `target_compatible=false` and the production allowlist is empty; this is an existing runtime policy, not a blocker to the authored correspondence tables.
- **Acceptance approach:** internal completion uses source registries, explicit mapping decisions/statuses, provenance, fail-closed behavior, regression coverage and Python/Browser parity. No measured target-accuracy claim is made.
- **DEFERRED:** optional neural inference and arbitrary IPA strings outside the declared Narrow inventory.

**Readiness:** software-verified research prototype; not production-release-ready while the Narrow production allowlist remains empty. The latest [acceptance gates](ACCEPTANCE-GATES.md), [Ukrainian target contract](../docs/ukrainian-target-layer.md) and [master handoff](../docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md) are authoritative for continuation.


---


# Historical continuation — benchmark integration and research gates (2026-11-10) (superseded)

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

# Current continuation — mainline status (2026-11-08)

**Starting main:** e24cf7caff745fb612080aef6a33c8058f4144cc. **Latest runtime integration:** PR #461, squash merge b014d0107a47c3117c7dcbdd8d403f7fca3c7d41.

- **DONE_VERIFIED — 40 source-policy decisions:** all 17 adjudication families / 40 occurrence IDs are represented in shared browser and Python runtime metadata. This is provenance/policy metadata, not a phonological or IPA rewrite. Two raw ㅠ rows remain unmatched until offsets are validated.
- **DONE_VERIFIED — latest UGTPHON pair:** Native 1,425/2,702 exact (52.7387%), CER 9.0130%; g2pK 1,435/2,703 (53.0892%), CER 9.2328%. Paired g2pK exact +0.3701 pp; Native CER lower by 0.2198 pp.
- **DONE_VERIFIED — latest SIGMORPHON pair:** Native 359/998 exact (35.9719%), CER 14.5347%; g2pK 353/999 (35.3353%), CER 14.8222%. Native leads on both paired metrics.
- **DONE_VERIFIED — full multi-engine benchmark:** PR #457 run 42416681855 passed mandatory deterministic/phonemizer comparisons, mismatch export, Browser same-occurrence and Native/Browser parity. CharsiuG2P and ByT5 inference skipped by policy. PR #461 multi-engine attempt cancelled.
- **DONE_VERIFIED — main CI after PR #461:** tests 42464216274, system verification 42464216259, master/research artifacts 42464216261 and Pages deployment 42464216267 all succeeded on starting main.
- **Renderer:** downstream IPA-to-Ukrainian adapter remains separately tested (644 canonical + 46 alternate rows, 28 overrides), but its 24-form holdout lacks IPA/Ukrainian gold. Independent target accuracy is not established.
- **Native trend:** no general regression proven. UGTPHON exact match lower than 2026-10-24 but CER better; SIGMORPHON exact match and CER both better. Profiles/counts differ; controlled same-occurrence old/new comparison needed for causal attribution.
- **BLOCKED:** independent Ukrainian target validation; original historical 236/239 selector proof; raw ㅠ offset validation.
- **DEFERRED:** speaker-specific narrow IPA for the 40 source-policy cases; no audio is required for the accepted source-based policy and no audio/reviewer outreach was initiated.
- **Readiness:** software-verified bounded research prototype; not independently research-certified or release-ready.

See [acceptance gates](ACCEPTANCE-GATES.md), [research index](README.md), and the [current repository audit](../docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md#current-main-continuation--2026-11-08-documentation-and-benchmark-reconciliation).

---

# Historical continuation — mainline status (2026-11-07; superseded by 2026-11-08)

**Current main:** `1f220fcd7e3b44dab7302b37e2fe225812ee18a6` (documentation continuation after PR #454, merged as `d2f942d0615df3da2a973a2709f8738f65da18d9`).

- **DONE_VERIFIED — PR #454 exact-form recovery:** three typo-preserving morphology licenses are implemented in Python and Browser for 쫒아내면, 많앗구나유유유, and 무서웟어. Positive and near-form negative controls passed. No spelling normalization or productive generalization was added.
- **DONE_VERIFIED — UGTPHON paired diagnostic:** Native 1,435/2,701 exact (53.1285%), CER 8.9418%; g2pK 1,435/2,703 exact (53.0892%), CER 9.2328%. Native has two explicit abstentions; paired exact counts are equal.
- **DONE_VERIFIED — multi-engine SIGMORPHON diagnostic:** Native 358/998 exact (35.8717%), CER 14.5598%; g2pK 353/999 exact (35.3353%), CER 14.8222%. This remains a diagnostic comparison, not normative IPA gold.
- **DONE_VERIFIED — exact-head software CI:** Python 3.11/3.12/3.13, wheel install, browser tests/build, source-rights gate, generated research artifacts, exhaustive extraction, morphology diagnostics and multi-engine comparison passed.
- **DONE_VERIFIED — 40 engine-policy dispositions:** all 40 no-audio cases have explicit policy decisions; 40/40 speaker-specific IPA gold claims remain unresolved.
- **PARTIAL — source-only 40-case adjudication:** all 17 distinct token spellings across the 40 occurrences now have a source-based structural/broad-profile decision and occurrence crosswalk; exact-head CI for this continuation is still pending. No speaker-level IPA gold is fabricated; conditional prosodic and narrow allophonic choices remain unselected.
- **PARTIAL — five UGTPHON abstentions:** three exact typo-preserving runtime recoveries remain verified; `삶의` now has source-adjudicated standard variants and a research-only IPA crosswalk with provisional Ukrainian mapping; the generic R002/IPA pipeline now preserves ㅢ when a coda resyllabifies into its onset; `칡칡이` is directly attested as a distinct title at printed p. 586 of the Busan volume; `칭칭이` is a separate entry at p. 548. The earlier mismatch conclusion is withdrawn. Preserve the raw title; IPA remains unassigned.
- **PARTIAL — NIKL Rule 5 / ㅢ liaison interaction:** Python and Browser now track coda-to-onset provenance through R002 and preserve the diphthong for resyllabified ㅢ, while retaining [i] for ordinary consonant-onset ㅢ. Positive and negative regressions are added; exact-head CI is pending. The Ukrainian /ɰi/ mapping remains provisional. See [source-only report](../docs/KOZAK-KIM-40-SOURCE-ONLY-ADJUDICATION-2026-11-07.md) and [17-token register](kozak-kim-40-source-adjudication-2026-11-07.csv).
- **DONE_VERIFIED — reconstructed 239 candidate set:** independent replay of the pinned pre-C11/C12 Broad-only historical aggregate label function (C01–C07/C09/C10; C08 not encoded) returns 239 unique IDs and matches the candidate snapshot 239/239. **PARTIAL — replay tooling:** committed compact input/script/full regression await exact-head CI. **PARTIAL — original historical identity:** the original contemporaneous selector/member snapshot was not preserved, so the replay proves the reconstructed cohort, not the original manual selection procedure. The 236-case post-FIX crosswalk remains 15 exact runtime dispositions, 181 bounded profile-convention decisions, 12 abstentions + 28 residual cases.
- **DEFERRED — external research review:** no reviewer outreach or correspondence is undertaken. Independent IPA/target validation remains necessary before research certification or authoritative release claims.
- **DONE_VERIFIED — latest Pages live smoke on main:** [run 42366560823](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42366560823) deployed the current main site and passed the live browser smoke. This PR does not modify site assets.

The project remains a bounded research prototype. Optional CharsiuG2P and ByT5 inference were skipped by policy; no neural benchmark score is claimed. See [acceptance gates](ACCEPTANCE-GATES.md), [the 236-case integration record](../docs/KOZAK-KIM-236-ENGINE-INTEGRATION-2026-11-06.md), and [the latest repository audit](../docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md).

---


---

# Historical continuation — 2026-11-06 (PR #443 merged; superseded by 2026-11-07 status)

**Current `main`:** `bb972871a207b1f703503ade980a36cf3b976085`.  
**Merged PR:** [#443](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/443).  
**Verified PR head:** `625d6e3171e30ae7a6aae525dfdd4ded2c5249f8`.

- **DONE_VERIFIED — mandatory multi-engine benchmark:** [run 42226435101](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42226435101) completed pinned comparison, mismatch export, same-occurrence Browser run, Native/Browser parity and SIGMORPHON lexical-gold comparison. Optional CharsiuG2P and ByT5 inference jobs were skipped by policy.
- **DONE_VERIFIED — exact-head software verification:** [run 42226435403](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42226435403) passed browser tests, source-redistribution gate, build and generated-page checks; Python regression/data integrity passed.
- **DONE_VERIFIED — scoped source-rights release gate:** no unresolved positively recorded redistribution item. Citation-only and non-redistributed sources remain informational review records, not redistribution grants or blanket clearance.
- **DONE_VERIFIED — bounded 236-case runtime disposition:** 15 exact standard-form occurrences have runtime dispositions (10 new exact integrations + 5 pre-existing licenses); 181 are profile-convention decisions and are not promoted to categorical rules.
- **BLOCKED — independent Korean IPA:** 12 abstentions + 28 not-individually-adjudicated occurrences remain open pending token/source/audio/speaker/prosodic evidence and independent annotation.
- **BLOCKED — Ukrainian target review:** requires a separate independent reader/phonetic review on frozen IPA inputs.
- **PARTIAL — historical cohort identity:** the 236-row candidate inventory is reproducible but does not prove the original historical 236/239 selector/member list.
- **DEFERRED — release:** the system remains a research prototype; optional model inference and full independent research certification are not prerequisites for ordinary software CI but remain outside the completed evidence set.

The detailed per-case counts, source-rights interpretation and verification boundary are in [the current repository audit](../docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md), [236-case integration record](../docs/KOZAK-KIM-236-ENGINE-INTEGRATION-2026-11-06.md), and [acceptance gates](ACCEPTANCE-GATES.md).

---

## 2026-11-05 — 236-candidate occurrence review and evidence correction

**Starting main:** `043754498f3ad8a17aa6c13b5f643b197536da8a`. **Working branch / draft PR:** `research/236-candidate-review-2026-11-05`, [PR #436](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/436). The branch is research-only. It narrows the optional [ɕ] research variant and selectable partial narrow-profile contexts to /i, ye, ya/; canonical broad [s], phonemic output, and Ukrainian target mapping remain unchanged. This is a profile-scope correction, not a confirmed categorical pronunciation rule.

- **DONE_VERIFIED as a derived inventory:** 239 replayed IDs join 239/239 to the pinned 370-row context superset; removing the three already-implemented FIX overlaps (37, 704, 2031) yields 236 unique candidate occurrences. The reproducible generator, CSV and regression are included in PR #436.
- **PARTIAL / EVIDENCE-LIMITED:** 213 occurrences have no individual disposition in the existing narrow registers; 22 overlap existing ABSTAIN records; one (1140, 출산) is provisional RETAIN. None of these 236 is independently IPA-adjudicated by this inventory. The original historical 239 selector/member list is still not proven.
- **Case-family triage:** 236 rows contain 254 Broad edit operations across 24 signatures; 184 are lenis ɕ→s and 24 are fortis ɕ͈→s͈. C11's optional [ɕ] candidate is lenis-only; fortis mismatches require a separate stratum. The inherited C04 tag on 206 rows is stale; current C04 has zero residual occurrences after C12 reclassification.
- **Source metadata correction:** Cambridge's primary record identifies S018 as Hyun Bok Lee (1993), JIPA 23(1), pp. 28–31. The prior 1999 / Sohn 2008 metadata was corrected in PR #436. This corrects bibliography only; it does not adjudicate any corpus token.
- **BLOCKED:** two independent Korean IPA reviews, token-to-source/audio/speaker/dialect/prosody crosswalk, and separately reviewed Ukrainian target remain necessary. Broad-v2/IPA-Dict strings are comparator annotations, not normative IPA gold.
- **Exact code/evidence head `52586302f305dfd2b81184cef81f0c68def0c4f2`:** Python 3.11/3.12/3.13, browser regression/build, wheel install, teacher-corpus audit, web, Python/data integrity, corpus generation, exhaustive test extraction, external UGTPHON IPA diagnostic, paired native/g2pk diagnostic, and Kiwi/MeCab morphology consensus **PASS**. The pinned multi-engine comparison is still running (run `42029149673`, 25-minute job timeout); no score is claimed until its artifact exists. CharsiuG2P, ByT5, Charsiu train/dev, and official NIKL metadata-only jobs are **SKIPPED**, not passed. Local pytest/npm were not run.

**Acceptance:** the 236-row inventory is complete only as a reproducible review queue. Linguistic closure requires a traceable per-occurrence or defensibly grouped decision, source/reviewer provenance, explicit variant/profile convention, and negative controls. Unsupported rows remain abstentions. The repository remains a partial research prototype, not release-ready.

---


---

## 2026-11-05 follow-up — context-restored mismatch corrections

**Verified implementation/test head:** `be65ee71b9d3f224876875830b30be856f96126f`.

- **DONE_VERIFIED — four NIKL §27 exact-form corrections:** `해줄것` (`줄>것`), `많을거같이` (`을>거`), `내릴수있는` (`릴>수`), and `존중시킬수도있지만` (`킬>수`). Each is licensed only as an exact same-eojeol form with recovered UGTPHON context; no productive suffix-wide rule was introduced.
- **DONE_VERIFIED — context/evidence tests:** Python tests verify each exact license and full source sentence; browser tests verify the same Kozak Kim rule; Python/browser g2pK tests confirm these NIKL licenses do not leak into the independent g2pK baseline.
- **PARTIAL — 36-row current review queue:** four exact-form fixes, one provisional retain decision for `출산` under existing R012 / NIKL §26, and 31 rows not individually adjudicated in this pass. See `research/kozak-kim-context-adjudication-2026-11-05.csv`.
- **PARTIAL / EVIDENCE-LIMITED — historical 239:** this was a pre-C11/C12 count relative to C01–C10, not a current unresolved-defect count. Later clusters reclassified large subsets. A complete occurrence-level ledger with all source contexts and fix/retain/abstain decisions is still absent.
- **BLOCKED — full post-fix benchmark:** the 2,703-record multi-engine report and 1,266-row fragment export are historical artifacts; no full UGTPHON benchmark was rerun on `be65ee7`. Do not reuse old scores as post-fix metrics.
- **PARTIAL — trace granularity:** Python `RuleTrace` currently stores one scalar `license_context` per rule pass. For a sentence with multiple R013 licenses, the IPA output is tested for all changes and each form is tested in isolation, but the scalar trace may expose only the last context. Per-occurrence license-context arrays remain a follow-up.
- **DEFERRED / BLOCKED — independent review:** independent Korean IPA adjudication, Ukrainian target review, C12 context/acoustic crosswalk, and NIKL reuse-rights/authenticity remain open.

**Execution rule:** apply only exact, source-supported NIKL environments in Kozak Kim; keep g2pK unmodified; treat Broad-v2 as a comparator rather than normative gold; preserve abstentions for the remaining cases.

---

## 2026-11-05 — NIKL scope isolation and historical mismatch gate

**Verified implementation/test head:** `1869b8936c17077ac4fde308644d8588c132404c` (documentation continuation follows).

- **DONE_VERIFIED — NIKL ownership:** R001–R016 and exact-form/morphological licenses remain in Kozak Kim's rule modules. The browser and Python g2pK adapters preserve the raw pinned g2pK surface and derive IPA without NIKL surface corrections, lexical IPA overrides, or NIKL variant overlays.
- **DONE_VERIFIED — regression boundary:** browser g2pK tests assert raw-port surface parity; Python tests assert that source-backed and diagnostic-only Kozak Kim lexical entries do not leak into the g2pK adapter. Exact NIKL exceptions remain covered by Kozak Kim's own tests.
- **DONE_VERIFIED — CI at 1869b:** browser suite 1,393/1,393 PASS; Python 3.11/3.12/3.13 PASS; wheel install, teacher-corpus audit, system browser/Python regression and master-table/corpus artifact jobs PASS. Live NIKL inventory job SKIPPED. Pages deployment was still running at this audit point and must be checked on the final documentation head.
- **PARTIAL — NIKL coverage:** the machine-readable rule matrix contains 16 rule groups plus NIKL article inventory and IPA→Ukrainian mapping. The finite article audit covers 30 numbered articles (29 finite-example statuses verified; Article 1 not applicable), but it is not independent expert adjudication of every subparagraph or every lexical/morphological environment.
- **PARTIAL / EVIDENCE-LIMITED — historical 239:** 239 historical Broad-v2 mismatch occurrences are not 239 confirmed software defects. The 36-row current unmapped queue, 1,266-row archived fragment export, 13 cluster rows and 38 paired-discrepancy rows are distinct data grains. Full source-context reconstruction and a hash-pinned 239-case adjudication ledger are still required.
- **BLOCKED — independent evidence:** independent Korean IPA reviewers, independent Ukrainian target review, C12 context/acoustic crosswalk, item-level NIKL reuse rights and pristine capture authenticity remain open. The existing local NIKL HTML is retained; no fresh snapshot was created.
- **DEFERRED — neural training:** do not train or claim supervised IPA quality until independent adjudicated IPA gold and corpus rights are available.

**Execution rule:** fix only source-supported Korean phonology defects in Kozak Kim; keep the g2pK baseline independent; do not convert corpus disagreement into normative truth. Preserve abstentions when evidence is insufficient.

---

## 2026-11-02 — Active continuation: Kozak Kim runtime parity

1. **Finish exact-head verification.** Read the paired multi-engine CI artifact. Require matching Native/Browser IPA profile contract, stable occurrence IDs, and inspect surface/IPA parity. Do not claim 99.9% without the actual report.
2. **Close the Broad IPA v2 evidence loop.** Publish all-engine strict and broad exact/CER, coverage-adjusted exact, and feature-loss tables from the exact-head artifact. The old recomputation is diagnostic only; 90% exact and <=2% CER are not yet met.
3. **Resolve discrepancy-ledger cases by source.** Preserve R012 `출산[출싼]`; preserve C09-supported lexical length for `없는`, `없어`, and `알다`; review the newly registered NIKL `대한민국[대ː한민국]` without guessing IPA vowel quality. Do not add general rules just to chase UGTPHON.
4. **Complete independent gold.** Send reviewer A/B templates to two qualified reviewers, freeze both submissions, then adjudicate. Keep the 24 items out of tuning and do not call the current manifest IPA gold.
5. **Keep g2pK untouched.** Continue to report it as the original comparison baseline; it is not a substitute for independent IPA gold.

## Current continuation status — 2026-11-02

Current focused work remains Kozak Kim discrepancy-driven verification. Verified implementation/test base is `fb5e1686bd86fd012d63cc92ad0261efe1a38113`, a descendant of current main `7bbbd7e7ce888a9c995bb70959e17858263c07a8`. Documentation/test continuation head is `4225cea7d6e7af271d5fc9858ae89e4b55f56a5b`, Draft PR #419 stacked on #417. Original g2pK is unchanged and comparison-only.

- PR chain #415 → #416 → #417 remains open/Draft. PR #418 was closed unmerged because its exploratory `중심닮음` candidate was not in the actual discrepancy ledger or native-abstention audit; its branch is preserved. Other open PRs #411/#414/#371 remain untouched as out of scope.
- Exact-head run 41420395798 passed Python/data integrity, browser regression/build/generated-page verification; browser tests 1,374/1,374. Browser G2P 41420395791, extraction 41420395790, paired native 41420395800, pinned UGTPHON 41420395792, morphology consensus 41420395813, morphology adapter 41420395784 and multi-engine 41420395805 also passed. NIKL metadata inventory, CharsiuG2P and ByT5 inference were skipped.
- Browser pair (run 41420395792 / artifact 13129915994): 2,699 shared; exact match tied at 53.4272%; CER 8.0794% vs g2pK 8.2138%; delta −0.1344 pp; 95% sentence-cluster CI [−0.2246, −0.0531].
- Native pair (run 41420395800 / artifact 13130305158): 2,698 shared; Kozak exact 53.0393% / CER 9.0744%; g2pK exact 53.1134% / CER 9.2304%; five native abstentions, zero engine errors. g2pK has a small exact point edge; Kozak has lower CER.
- Multi-engine run 41420395805 / artifact 13129993707: UGTPHON native 2,698 scored (exact 53.0393%, CER 9.0744%, PER 9.5378%) vs g2pK 2,703 (exact 53.0892%, CER 9.2285%, PER 9.6472%); SIGMORPHON native 998 (exact 35.8717%, CER 14.6100%, PER 16.1721%) vs g2pK 999 (exact 35.3353%, CER 14.8222%, PER 16.3126%). Different denominators; no aggregate paired-delta claim. Both datasets are diagnostic, not normative IPA gold.
- Five UGTPHON native abstentions: `칡칡이`, `쫒아내면`, `많앗구나유유유`, `삶의`, `무서웟어`. Three require exact R002 morpheme evidence, one noisy form requires R003 ending evidence, and `삶의` already has NIKL Hangul readings [살믜]/[살메] but remains IPA-unresolved. Existing project IPA variants `sal.mi`/`sal.me` are provisional; do not promote the corpus IPA annotation to gold.
- New regression `test_actual_native_abstentions_remain_fail_closed_without_exact_morphology` pins the four R002/R003 cases; the existing `삶의` regression protects both official Hangul variants and its unresolved IPA gate. Push/PR system runs 41425704134 and 41425711289 and extraction run 41425711296 PASS; browser 1,374/1,374.
- No new production phonology rule is justified by these five cases. Preserve abstention pending independent evidence. C01–C07 packet preparation remains DONE_VERIFIED, but two independent IPA submissions are still BLOCKED; C08 source extraction/prosody and `유사성` remain open; C09/C10, rights and Ukrainian target review remain blockers.
- Readiness: research prototype, not research-certified or release-ready. Local pytest/npm were not run; GitHub Actions evidence is recorded above.

## Operating model
Work in bounded phases. Each phase must produce durable artifacts and satisfy exit criteria before closure. Parallel research is acceptable, but shared runtime changes should wait until source and behavior contracts are sufficiently clear. Use focused branches; avoid creating many branches without an integration plan.

| Phase | Objective | Main outputs | Exit criteria |
|---|---|---|---|
| 0. Baseline reconstruction | Establish what exists and works | repository inventory, branch ledger, baseline report, runtime map | branches, PRs, tests, build and deployment checked with evidence |
| 1. Source discovery | Find and assess standards, dictionaries, papers, corpora, engines | source register, license review, source coverage map | source classes searched systematically; candidates dispositioned with reasons |
| 2. Evidence normalization | Turn materials into atomic traceable claims | claim ledger, exact citations, conflict log | in-scope claims have evidence or explicit project-policy status |
| 3. Linguistic specification | Formalize conditions, boundaries, rule order, counterexamples | rule specification, interaction graph, open questions | scope is clear; conflicting evidence recorded |
| 4. Architecture audit | Identify duplicated logic, divergent data, runtime mismatches | architecture map, data-flow diagram, API contract, parity matrix | runtimes and data paths documented; canonical sources designated |
| 5. Implementation | Fix defects and add high-value missing capabilities | code/data changes, migration notes | every change has rationale, provenance, tests, reviewable diff |
| 6. Independent corpus | Build source-grounded evaluation data | normative, lexical, context, negative, adversarial, holdout suites | provenance and expected-value review recorded; leakage risks assessed |
| 7. Verification | Measure accuracy and regressions | evaluation, differential, regression reports | required suites run; failures triaged; metrics and corpus limits disclosed |
| 8. Integration | Reconcile useful branch work | branch disposition ledger, PRs/merge records | no valuable branch work left unreviewed; conflicts resolved or deferred |
| 9. Product and release | Verify UX, browser bundle, API/CLI, accessibility, deployment | acceptance checklist, deployment evidence, docs | public artifact corresponds to reviewed commit; limitations documented |
| 10. Independent review | Challenge completeness and claims | final audit, residual risk register, next backlog | critical claims trace source → code → test and checks are reproducible |

## Priority order
1. Preserve and inventory existing work before changing it.
2. Identify unmerged high-value changes and baseline failures.
3. Establish source/rule/runtime traceability.
4. Fix correctness defects and architectural divergence.
5. Expand independently verified coverage.
6. Improve user-facing explanations and product quality.
7. Perform final release and deployment verification.

Do not prioritize rule quantity over correctness. Do not bulk-import third-party rules without verifying semantics, licensing, compatibility, and interactions.

## Task definition template
Every task should state: ID/title; observed problem or gap; evidence/source; scope/non-goals; affected files/modules; acceptance criteria; tests to add/run; affected runtimes; risk/dependency; status; result and commit/PR.

## Session protocol
Before work: read this roadmap and README; inspect current branch and repository state; select the earliest unresolved high-priority task whose dependencies are satisfied.
After work: record actual changes, exact commands and outcomes, update affected registers, set next action, and do not label planned work as done.

## Initial Phase 0 tasks
- [x] Inspect repository tree and record default branch commit (main at a50ce37cb6052d74ea8ad34c0baf74a91bac7378 at follow-up start).
- [x] Enumerate branches across both API pages (173 branch refs at inspection); note that historical branches are not all individually diff-reviewed.
- [x] Check open PRs and issues (none at inspection); relevant historical PR/branch history is summarized in the handoff.
- [x] Compare 16 relevant branches against main; highly divergent/old branches were left untouched rather than merged blindly.
- [x] Inventory test suites, scripts, CI workflows, runtime entry points, generated data, and core research/docs registries.
- [x] Obtain exact-head GitHub Actions test/build/corpus/system/deployment results; local checkout is unavailable in this API-only environment.
- [ ] Verify deployed site against expected source revision.
- [x] Create a first-pass source-by-source assessment and expand the source register/discovery queue; this is triage only, not full-text verification.
- [x] Populate research/RULE-COVERAGE.csv for R001–R016, the article inventory, and IPA-to-Ukrainian target mapping with observed implementation/test status.
- [x] Publish the prioritized remaining gaps in the completion audit, acceptance gates, and surface source-adjudication report.

## Source review work recorded on 2026-10-15

- Added research/SOURCE-ASSESSMENT-2026-10-15.md with row-by-row dispositions for S001–S011 and all rows in the existing Slavic comparative source table, plus assessments of dictionaries, G2P engines, corpora, phonetic studies, Ukrainian target evidence, UPI, and official romanization.
- Added research/SOURCE-DISCOVERY-QUEUE.csv with priorities, expected value, access/license risks, decisions, statuses, and next actions.
- Expanded research/SOURCE-REGISTER.csv with additional official APIs, G2P/corpus candidates, Ukrainian precedent, target dependency, and comparators.
- These are evidence-based triage decisions, not claims that every source has been read in full, every license verified, or every candidate implemented.

These checkboxes remain open until evidence is recorded.

## One-pass execution update — 2026-10-21

### DONE_VERIFIED on mainline
- Strict practical-mode JS-port behavior merged as `fde3113fe97a34582228abcd870e64a690cf9d09`; exact-head CI and Pages deployment succeeded.
- Follow-up documentation handoff merged as `a50ce37cb6052d74ea8ad34c0baf74a91bac7378`; its mainline test/build/system/corpus workflows passed. The subsequent Pages deployment was running at the last API poll and must not be reported as complete until its workflow concludes.
- Branches enumerated across two API pages (173 refs), open PRs/issues checked (none at the snapshot), and 16 relevant historical branches compared with main. Old divergent branches were left untouched where current main already carries newer integrated implementations; no destructive cleanup performed.
- The rule coverage matrix is populated for R001–R016 plus NIKL article inventory and IPA→Ukrainian mapping.
- The 18-case surface fixture now separates JS-port output from normative comparators: 11 directly attested NIKL cases/Q&A and 7 rule-derived candidates. This does not create an IPA gold set.

### DONE_VERIFIED / exact-head CI
Branch `fix/soft-morphology-parity-and-release-gates-2026-10-21`, head `14bca46c7431bc8ed273f0cb1d6f693f17838abc`, passed tests/build/Python 3.11–3.13 [39601258671](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39601258671), browser G2P integration [39601258672](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39601258672), system verification [39601258670](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39601258670), and corpus artifacts [39601258668](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39601258668). These are remote CI results; no local tests are claimed.

### BLOCKED / evidence-limited
- Independent IPA gold and Ukrainian target-policy review; exact phonetic judgments require qualified independent review.
- Direct public-site interactive smoke test of the user's long passage; current browser/web access path could not complete it.
- Root project-wide LICENSE and CITATION.cff require owner decisions; no project-wide license is inferred from vendored Apache-2.0 notices.
- Seven surface cases remain rule-derived rather than direct lexical gold; all 18 IPA rows remain not independently adjudicated.
- Full branch-level archaeology of every old branch is out of scope for this continuation; no open PR was left unreviewed, and no historical branch was deleted.

### Release disposition
**Technically deployed research preview; not a scientifically validated or release-ready transcription standard.** A headless Chromium test passed against the live page using the repository's 1,443-character adversarial Korean fixture; it produced 2,782 Ukrainian characters and 3,731 IPA characters with `g2pK JS` status and no browser errors. The exact earlier passage pasted by the user, if different from this repository fixture, remains unverified. Independent IPA gold and Ukrainian target review remain the next scientific acceptance work.


### Final exact-head CI evidence — 2026-10-21

The code/deployment commit `dae8ebdabb396d1be51afbe891d80c9c48a29f1c` and code-equivalent mainline commit `a8996112a01ec43f90b7c297b975906e4b44ab83` passed tests/build/Python 3.11–3.13 [39604039126](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39604039126), system verification [39604039157](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39604039157), corpus artifacts [39604039164](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39604039164), and Pages deployment plus HTTP/headless-browser smoke [39604039154](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39604039154). The repository's 1,443-character adversarial fixture yielded 2,782 Ukrainian and 3,731 IPA characters with no page errors. Independent IPA and target-policy validation remain open.


## Native research-engine continuation — 2026-10-23
The current bounded task is native Python surface-boundary observability, not the practical JS port. PR #255, branch `research/native-engine-surface-boundary-2026-10-23`, was squash-merged to `main` as `6df6a5d2e5d8a472ce7b8ceee7365b57451ccfcd`. It adds a composer that exposes the rule/lexicon-derived Korean surface string before IPA in `phoneticize_korean`, plus source-attested surface regressions and word-boundary checks. Evidence report: `research/NATIVE-ENGINE-SURFACE-IPA-BOUNDARY-2026-10-23.md`. DONE_VERIFIED: final PR head `6ed03a0f5c5b26c0afb8764a6dfc94eaf8eadc36` passed tests/build/Python 3.11–3.13, system verification, and corpus artifacts. No local tests are claimed because this session has API-only repository access. Next: review exact diff and CI, fix failures, then continue independent IPA gold and target-adaptation evaluation. This change does not validate the provisional IPA or Ukrainian target values.


## 2026-10-23 native research-engine verification update

- **DONE_VERIFIED:** PR #258 merged as `f2cfda570d424c23425fdf948edc91cea65a6d7b`. Exact PR-head Python 3.11–3.13/web tests, Python data integrity, browser/build, generated artifacts, and optional g2pK integration passed. Evidence is recorded in `research/NATIVE-ENGINE-SURFACE-IPA-BOUNDARY-2026-10-23.md`.
- The native IPA adapter now fails closed on duplicate length marks, misplaced/duplicate unreleased-stop diacritics, and unsupported modifiers. The test suite inspects the raw base lexicon and every `lexical_additions_*.csv` file, including alternate IPA rows that were previously hidden by the merged dictionary.
- CI exposed and enabled correction of one alternate IPA ASCII-`r` typo in `발음의` and a stale regression assertion. The final exact-head CI passed.
- **Still BLOCKED:** independent IPA gold (20-case queue unadjudicated), independent Ukrainian adaptation review, full article/subparagraph/exception coverage, item-level KOGL checks, and live NIKL crawl (HTTP 403/optional step skipped).
- Status remains **research preview / partial prototype**, not a fully validated transcription standard.


## 2026-10-23 follow-up — IPA feature and boundary propagation

- **DONE_VERIFIED:** PR #259 (`25c098ce46a355b810a60550ea77f1a026bc1c7d`) adds a raw-registry gate requiring every primary/alternate IPA segment to have a source feature vector.
- **DONE_VERIFIED:** PR #260 (`a378cb28068fe645b4a68bcc587dd94c39514501`) carries syllable/word boundary metadata through native IPA→target analysis and preserves word spaces in Ukrainian rendering. Exact code/test commit passed Python 3.11–3.13, web, system/browser, corpus artifact, and optional g2pK CI; links and exact SHAs are in the native-engine report.
- **CI surfaced and fixed:** hidden alternate IPA typo, stale regression fixture, and missing import in the new boundary E2E test. The corrected exact code/test heads passed.
- **Still BLOCKED:** independent broad IPA adjudication (20 queued cases), independent Ukrainian target review, full article/subparagraph/exception review, item-level KOGL verification, and live NIKL crawl. Optional source inventory is skipped, not passed.
- **Readiness remains:** research preview / partial prototype, not a fully scientifically validated transcriber.


## Follow-up completed — native empty-input fail-closed contract (2026-10-23)

PR #261 adds consistent non-empty Hangul input validation across the native public analysis stages and prevents an empty IPA segment list from being treated as a successful Ukrainian target selection. Tests cover empty strings, whitespace-only strings including a non-breaking space, non-Hangul input, and empty target selection.

The implementation/test head `052f8ef0155be23ad86b8f58f94b8c7a5ffa3af6` passed the Python 3.11–3.13/web, system/browser, corpus-artifact, and optional g2pK CI runs linked in the canonical handoff. CI failures caught a validation-order issue and a malformed whitespace fixture; both were fixed before the recorded passing head. Live NIKL inventory was skipped. PR #261 then merged as `1860616a15a664ef189ffdaff50fe559aa1339a5` after exact final-head CI passed.

Next genuine priority remains evidence-limited: secure permitted primary-source intake and independent specialist review for the 20-case IPA adjudication queue; do not generate guessed IPA gold to unblock it.


## Follow-up completed — native IPA fortis feature preservation (2026-10-23)

PR #262 adds an explicit `fortis` feature to supported source IPA vectors, distinguishes fortis from aspiration, requires this field across every raw base/overlay IPA entry, and preserves source feature vectors through target candidate selection. It intentionally does not add a target weight or alter candidate order because the reviewed Ukrainian target inventory has no explicit fortis feature.

The implementation/test head `a7b159baccba147837d979e3428a6cca486662b1` passed Python 3.11–3.13/web, system/browser, corpus artifact, and optional g2pK CI. Live NIKL inventory was skipped; local tests were not run. Final exact PR-head CI is required after documentation updates.

The target-language treatment of Korean fortisness remains an explicit open research question; preserving the source feature is not equivalent to claiming it can or should be rendered as Ukrainian consonant doubling.


## Follow-up completed at code/test head — direct IPA adapter empty input (2026-10-23)

PR #264 ports the direct-adapter empty-input guard from the non-mergeable, one-commit-behind PR #263 onto current mainline. `map_ipa_to_ukrainian` now rejects non-string input before loading the optional target inventory and rejects empty/whitespace/boundary-only tokenization results. Regression coverage includes a valid segment as a positive control.

The implementation/test head passed Python 3.11–3.13/web, system/browser, corpus-artifact, and optional g2pK CI. The live NIKL inventory job was skipped. PR #264 merged as `5bb9178243604d169c2209671a953f8683b48408` after final exact-head CI passed. PR #263 was closed as superseded after its code/test change was ported; its branch was retained. The remaining priority is independent source access and specialist adjudication, not inventing IPA gold.

## Scientific release blocker ledger and Pages smoke assertion — 2026-10-23

The current blocker ledger is in research/SCIENTIFIC-RELEASE-BLOCKERS-2026-10-23.md. The existing IPA adjudication queue has 20 cases and 0/20 independent reviewer submissions from each of two reviewer slots. The current source register has 100 data rows with item-level KOGL review incomplete. The dedicated standard-pronunciation-rule-coverage.json fixture maps articles 1–30 (29 finite-example statuses verified, Article 1 not applicable); research/RULE-COVERAGE.csv has 18 data rows (NIKL-INDEX, R001–R016, IPA-UKR-MAPPING) as a separate cross-runtime phenomenon matrix. Neither proves exhaustive atomic coverage of every NIKL subparagraph, exception, variant, productive environment, or morphology interaction.

PR #265 was inspected rather than merged blindly because its branch was one commit behind and overlapped the updated handoff. Its useful .github/workflows/deploy-pages.yml smoke assertion fix and blocker ledger were ported into PR #266, which also reconciles PR #264's merged status. The baseline deployment did reach the deploy step; the job failed on a stale grep for wording the current UI no longer uses. Post-merge Pages run [40009408019](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40009408019) then passed the Python 3.11/3.12/3.13 matrix, browser tests/build, public HTTP smoke, and live Playwright practical-mode interaction on main commit `dae9ed1bf5806fd8d33d86e70e0fb607b998d04e`.

The project remains a research preview / partial prototype. Next acceptance blockers are qualified independent IPA review, separate Ukrainian target review, atomic normative-rule coverage, item-level KOGL evidence, authorized source intake, and verified live deployment.

### Deployment gate update — 2026-10-23

Pages deployment smoke is `DONE_VERIFIED` for main commit `dae9ed1bf5806fd8d33d86e70e0fb607b998d04e` based on [run 40009408019](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40009408019). The separate NIKL live inventory job was skipped/blocked. Independent IPA and Ukrainian-target review and item-level rights evidence remain release blockers.

### Next executable batch — source register audit

The current main/deployment gates passed on `b795575c0d8b122123561c682e510ed5c171b5cc`. A dedicated branch now implements a no-dependency source-register auditor and regression tests. It should be merged only after exact-head CI passes and the reported row count / rights triage is inspected. This tool improves auditability; it does not resolve the underlying item-level licensing blocker. Next independent blockers remain IPA adjudication, Ukrainian target review, exhaustive atomic NIKL coverage, and permitted live-source access.

Initial rights-triage result: 96 of 100 records need review, 2 need manual classification, 1 explicitly records a verified license, and 1 is marked not applicable. Treat this as a review queue, not a legal decision. Do not close source-rights acceptance based on this report alone.

### Next executable batch — independent IPA review handoff

The 20-case queue remains the canonical source of truth. A new branch prepares blinded reviewer packets for slot A/B from that queue, preserving source-backed Hangul surface evidence while excluding any candidate IPA, other reviewer record, reconciliation and target-layer data. This is a preparation tool only; merge after exact-head CI and then recruit qualified reviewers. Do not fabricate independent IPA or count packet generation as adjudication.

### Latest integration checkpoint — 2026-10-23

PR #270 and PR #271 are merged. Main is `df733c7f7afdf1262bea6c46d07876d6f315ccaf`. The source-register audit and blinded IPA packet generator are now in the canonical branch. Exact-head CI for the packet branch passed 1,195 Node tests with zero failures, Python 3.11–3.13, system verification, browser G2P, and corpus artifact checks. Mainline equivalents passed after merge. Public Pages deployment, HTTP smoke, and live Playwright practical-mode smoke all passed in run [40012736801](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40012736801).

Current source-rights triage flags 96 of 100 rows for review and 2 for manual classification. IPA remains 0/20 independent submissions per reviewer slot. This improves the audit/review workflow but does not close scientific acceptance.

### Reviewer workflow hardening — 2026-10-23

The next branch adds a fail-closed validator for returned blinded IPA packets. Acceptance is structural only: packet must match the exact canonical queue hash; contain each expected case once; preserve source-backed evidence unchanged; avoid candidate/other-reviewer fields; and provide reviewer ID, qualification, timezone-bearing timestamp, method reference, broad IPA, syllable-boundary record, and explicit length assessment. This reduces handoff errors but does not replace specialist adjudication.

### NIKL coverage visibility — 2026-10-23

Add a deterministic index of explicit NIKL article references in tests, with one row per article 1–30 and no range extrapolation. Use it to navigate existing evidence and identify absent references, not to claim exhaustive coverage. The remaining acceptance unit is each source-grounded paragraph/subparagraph/exception/variant and its implementation/test/review evidence.

### Current implementation and acceptance status — 2026-10-23

Verified code snapshot: `3a2052c9c27d7af6b5efa7c744d9e2ef14a70d41`. CI: 1205 Node tests pass; Python 3.11/3.12/3.13, browser G2P integration, system verification, and research artifact generation pass. Pages run [40015664039](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40015664039) subsequently passed deployment, public HTTP smoke, and live Playwright practical-mode smoke; official NIKL crawl remains blocked by HTTP 403.

The workstream is now stronger in reproducibility and reviewer handoff, but not scientifically release-ready. Outstanding acceptance depends on independent IPA and Ukrainian-target review, atomic rule/variant coverage from permitted primary-source evidence, item-level rights resolution, and permitted source access. The article-reference index must not be mistaken for complete rule coverage.

## Architecture correction: shared Ukrainian target renderer (2026-10-24)

- **Status:** DONE_VERIFIED on the PR branch for implementation and automated verification; integration remains pending because PR #296 is open and unmerged.
- **Problem:** the optional `g2pk_engine.transliterate_with_g2pk()` contained its own IPA-to-Ukrainian mapping / selection / orthographic rendering loop, which blurred the ownership boundary between an external pronunciation provider and the ClippyFirst engine.
- **Change:** `pipeline.render_ipa_analysis_to_ukrainian()` is now the shared core renderer; the g2pK adapter delegates to it. The core preserves punctuation and spacing and fails closed when IPA word analyses are missing, empty, or misaligned.
- **Tests added:** shared renderer ownership and punctuation preservation; missing-word-analysis fail-closed regression.
- **Verification evidence:** exact-head CI on the PR branch passed `pytest -q` on Python 3.11, 3.12, and 3.13, `tests/test_g2pk_engine.py` on Python 3.11 and 3.12, `npm test`, `npm run build`, and the Python regression/data-integrity job. Runs: [tests](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40087128047), [system verification](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40087127940), [optional g2pK integration](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40087128014). The official NIKL metadata inventory job was skipped, not passed. No local test run is claimed because this session used the GitHub API rather than a local checkout.
- **Remaining integration task:** PR #296 is still unmerged. Confirm its latest-head checks remain green after the final documentation update, review output compatibility for `transliterate_with_g2pk`, and merge only through the normal repository process. Scientific IPA/target validation remains separate and is not closed by these software tests.

## Benchmark review after shared IPA target-renderer integration — 2026-10-24

- **Status:** PARTIAL — exact-code CI and benchmark artifacts reviewed; a consolidated report is now available at `docs/BENCHMARK-REVIEW-2026-10-24.md`.
- **Merged code:** `b87e78c702e9278c8a84592b8d054113f74f18b9`. Multi-engine/native-vs-g2pK/morphology benchmarks ran successfully on the PR head `9f9509b6617de7d0e4cfaef40f31b6bd74c28885`, whose executable source/tests are identical to the merged commit; benchmark workflows were not rerun on the merge commit itself.
- **Multi-engine IPA:** on pinned UGTPHON (2,703 eligible occurrences), native strict scored 2,655, coverage 98.2242%, exact 24.4068%, CER 17.0648%; g2pK scored all 2,703, exact 24.9723%, CER 16.6931%. Other pinned baselines are detailed in the report. Corpus is noisy user-generated text, not normative NIKL gold.
- **Native strict/soft:** soft raised coverage to 99.0381% but exact rate fell to 24.2809% and CER worsened to 17.0906%; paired strict/soft common subset was identical. No accuracy improvement claimed.
- **Morphology:** Kiwi and MeCab-Ko each processed 1,907/1,907 unique words; naive boundary-gated counterfactuals did not improve paired IPA scores. This is not production rule licensing.
- **Regression gates:** main-commit CI passed Python 3.11/3.12/3.13, browser tests/build (1,213 tests passed), and system verification. Python/browser surface differential remains 18/20 equal with known discrepancies at `넓죽하다` and `읽고`; NIKL live inventory job was skipped.
- **Remaining TODO:** rerun manual-dispatch multi-engine/morphology benchmarks against main commit; build an independently adjudicated IPA-to-Ukrainian target corpus; resolve two surface mismatches with exact NIKL source evidence. Production morphology licensing remains BLOCKED on reviewed gold segmentation and rule-specific licenses.


## Korean Revised Romanization audit view — 2026-10-28

- **Status:** PARTIAL / in review. PR [#354](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/354), branch `feat/korean-revised-romanization-2026-10-28`, head `1cbbf4300b09d5faadeed46ac448ccb473622338` at the time of this entry.
- **Implemented:** isolated RR rendering adapter; service result card and methodology explanation; copy support; fail-closed display when the G2P path supplies no resolved surface form; official NIKL examples in unit tests; all 11,172 modern Hangul syllables swept for empty/undefined mappings.
- **Source:** [NIKL Romanization of Korean](https://www.korean.go.kr/front_eng/roman/roman_01.do) and [official sound-change examples](https://www.korean.go.kr/front/page/pageView.do?mn_id=97&page_id=P000150).
- **Local verification:** isolated Node.js harness passed 6/6 tests, including the exhaustive syllable sweep. The harness copied the adapter into a temporary directory; it is not the repository's full test suite.
- **CI:** the code/test snapshot `0dcde24374f1a67c38f00f44687c7a1e4a024a51` passed GitHub Actions browser regression/build, Python regression/data integrity, `npm test`, `npm run build`, Python 3.11/3.12/3.13, corpus artifact and teacher-corpus audit jobs ([system verification](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40680654498), [browser G2P](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40680654450), [tests](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40680654400), [corpus generation](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40680654469), [test-case register](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40680654475)). Official NIKL source inventory was skipped. Subsequent commits updated documentation only; exact latest-head checks have not been rerun.
- **Critical scope boundary:** RR is rendered from the pronunciation path's surface Hangul. This checks the romanization adapter conditional on the upstream surface form; it does not validate G2P, IPA, or Ukrainian targets. The current code is basic RR coverage, not a standards-certified implementation of every NIKL convention.
- **Remaining acceptance:** exact-head CI must pass; manually inspect the live/browser card and copy action; complete an official-rule matrix for coda allophones, liquid handling, sound changes, word boundaries, capitalization and mixed scripts; independently compare a broader official NIKL example set; keep Latin-to-Hangul reverse conversion deferred until ambiguity/status handling has a separate specification.
- **Disposition:** do not merge or describe as fully NIKL-conformant until these gates are met.


## UX refresh: Korean service workbench (2026-10-28)

- **Status: PARTIAL — implementation on branch; exact-head CI and rendered-browser review pending.**
- **Baseline:** `main` at `88f9bcc581d51756f6344961ef3ebc9951aaf3eb`; Thai reference repository inspected at `d39fc9e2c40db4a9f760069099c1f45973d592c8`.
- **Preserved:** the current editorial hero and Korean/Ukraine identity; all engine modes, examples, live conversion, copy controls, IPA and RR outputs, research warnings, trace data contract, two-page navigation and local-only CSP.
- **Implemented:** single-column input-to-output flow; larger, calmer input; clearer usage guidance; mode choices rendered as selectable cards; Ukrainian output promoted above supporting IPA/RR/analysis cards; detailed syllable trace moved into a native collapsed disclosure; mobile result cards collapse to one column.
- **Evidence added:** `tests/web-ui-contract.test.mjs` checks the accessible input hint, disclosure structure, output hierarchy and responsive CSS; `docs/WEB-SERVICE-QA.md` records acceptance criteria.
- **Acceptance still required:** exact-head CI (all existing tests and static build), deployment smoke check after merge, and visual inspection at desktop/mobile widths. The connector-only environment does not provide a local checkout or actual browser screenshot capture in this pass; CSS-source tests do not prove rendered visual quality.
- **Next action:** run PR CI, repair any regression, then review the deployed result before marking UX work DONE_VERIFIED.


## Provisional UA candidate UX correction (2026-10-28)

- **Status: PARTIAL — code and UI contract tests committed on branch; CI and rendered-page verification pending.**
- **Problem:** a candidate was surfaced as the primary UA result with a "copy candidate" action while a second warning block repeated the same candidate and said not to use it. This created two competing result locations and made the copy action appear endorsed.
- **Decision:** when the UA target is provisional/unavailable, show a neutral status in the primary result slot and suppress its copy action. Show the candidate once in a distinct research panel with explicit "not confirmed" wording and a separate "Копіювати кандидата" control. Copy feedback also names it as an unconfirmed research candidate.
- **Preserved:** engine behavior, IPA-first mapping, candidate value, IPA/RR/analysis/trace, status reporting, confirmed-target copy path.
- **Evidence:** new source-level assertions in `tests/web-ui-contract.test.mjs`; acceptance criteria in `docs/WEB-SERVICE-QA.md`.
- **Remaining gate:** PR CI, browser/static build, and actual visual review of candidate and confirmed states. No linguistic status is upgraded by this UI change.

## Live deployment follow-up — 2026-10-28

- UX correction for provisional Ukrainian output was merged in `c4fbe4f223f0017aeda2e3bae414a39e889f65b4` (PR #356). Mainline tests, system verification, corpus/artifact workflow, and browser G2P integration passed on that exact commit.
- GitHub Pages deployment and public-page smoke checks succeeded, but the final live Playwright adversarial-passage step failed because `scripts/smoke-live-pages-browser.mjs` still expected the pre-redesign label `Попередній український кандидат` in the primary result slot. The deployed page correctly showed `Немає підтвердженого запису`; this is a stale acceptance assertion, not evidence that deployment failed.
- Follow-up task: update live smoke assertions to recognize the neutral primary status, ensure the primary copy control is hidden, and verify the candidate has its own visible copy action. Re-run deployment workflow and verify the exact published revision before marking this gate DONE_VERIFIED.
- Current status: `PARTIAL` until the updated live browser smoke passes on the deployed revision.

## Live smoke finding — 2026-10-28 follow-up

- The revised live smoke reached the newly deployed UI and exposed a real render defect: when a candidate existed, the primary result text was blank because `hasCandidate` took precedence over the neutral unconfirmed status. The earlier source-level UI contract had encoded that same defect.
- Corrected the render precedence so any unconfirmed/unavailable target shows `Немає підтвердженого запису` in the primary slot while the candidate remains isolated in its research panel. Updated the UI contract test to guard this exact behavior.
- Acceptance was `PARTIAL` pending final verification; the closure record below supersedes this interim status.


## Final verification — 2026-10-28

- Status: `DONE_VERIFIED` for the provisional-result UX and live deployment gate.
- PR #356 separated the unconfirmed candidate from the primary result. PR #357 aligned the live smoke contract. PR #358 fixed a render-precedence defect found by the live smoke.
- Final main commit: `4a7b5fdf7bf1de3ec0aca775696bfa0506dd040d`.
- All exact-head main checks passed: tests `40690480342`; system verification `40690480409`; browser G2P integration `40690480626`; research corpus/artifacts `40690480597`; Pages deploy and live browser smoke `40690480644`.
- The live adversarial-passage smoke verified the neutral unconfirmed status, separate candidate panel/copy action, IPA output, practical JS G2P mode, and no browser runtime errors.
- Scope note: this closes only the UX/deployment gate; broader linguistic evidence and independent IPA review remain open.

## UX/UI audit — 2026-10-28

- Status: `PARTIAL` — source/contract audit recorded in `docs/audits/UX-UI-AUDIT-2026-10-28.md`; the live screenshot-first phase is blocked by exhausted Firecrawl credits and the public-page viewer returning cache misses.
- Findings are prioritized and include evidence, user impact, proposed remediation, and acceptance criteria. No runtime change was made on the strength of unverified visual hypotheses.
- Do not mark this audit `DONE_VERIFIED` until current desktop/mobile screenshots, keyboard/accessibility checks, and representative long-input performance observations have been recorded.

## UX/UI remediation — 2026-10-28

- Implementation PR: #362 (`fix/ux-ui-accessibility-rebased-2026-10-28`).
- Source-level changes: concise debounced result announcements; user-oriented mode descriptions with progressive technical disclosure; responsive in-page methodology navigation; visible clipboard recovery; labelled mobile trace fields; regression contracts.
- Status: implementation present; acceptance remains `PARTIAL` until real desktop/mobile and assistive-technology verification. Performance optimization remains pending representative measurements (short, ~1,000 characters, 5,198 characters); do not change synchronous behavior without evidence.
- Evidence and detailed acceptance gates: `docs/audits/UX-UI-AUDIT-2026-10-28.md`.

## Live UX smoke evidence — 2026-10-28

- Post-deployment Playwright smoke passed on commit `49160487f25e6c9569cecf24bbb234155932ba2c` (run #40703251527): meaningful live result announcement, technical disclosure, simulated clipboard denial and exact selection fallback, trace labels/no horizontal overflow at 390×844, and methodology anchor navigation.
- Remaining: actual screen-reader and manual keyboard evaluation, screenshots/visual review, 320 px layout, human comprehension check, and measured latency for short, ~1,000-character, and 5,198-character inputs. Do not close the audit until these acceptance criteria are met.


## Output hierarchy and Hanja abstention — 2026-10-30

- **Implementation status: PARTIAL pending exact-head CI and deployed smoke.**
- Ukrainian practical output is now the first result card. Romanization and IPA stay as supporting cards, and Hanja occupies the prior Ukrainian-card position after them.
- Hanja remains a deterministic dictionary annotation, not a complete Korean-to-Hanja conversion. Native Korean vocabulary and grammatical particles are intentionally preserved in Hangul when no supported lexical Hanja mapping exists; the regression fixture `현대 한국어의 표준 발음 값이` checks that known terms can be annotated while `값이` stays Hangul.
- **Acceptance:** run `npm test`, `npm run build`, inspect exact-head GitHub Actions, then verify the deployed Pages output order and the mixed-script example. Do not mark the UX gate DONE_VERIFIED before those checks pass.
- **Preserved limits:** no neural models or runtime API calls; contextual homograph disambiguation and measured dictionary accuracy remain deferred/TODO as documented in `docs/HANJA-RESEARCH-LAYER-2026-10-29.md`.


## UI follow-up: Hanja before wide IPA — 2026-10-30

- **Status:** PARTIAL pending exact-head CI and deployed smoke.
- **Requested output order:** Ukrainian → Romanization → 漢字 (Hanja · dictionary annotation) → IPA (wide IPA) → Analysis.
- **Change:** swapped the Hanja and IPA result-card positions only; output IDs, labels, rendering, and copy controls are unchanged.
- **Regression:** `tests/hanja-ui-contract.test.mjs` asserts the new DOM order.
- **Acceptance:** exact-head `npm test` and `npm run build` must pass; Pages deployment and live smoke must verify Hanja appears immediately before wide IPA.


## 2026-10-30 — Super-soft 100% technical coverage mode

- **DONE_VERIFIED (browser runtime, PR head c57f34c52e15e5a55fc5943e4069c019bfb12a07):** implementation added on `feat/super-soft-100-percent-coverage-2026-10-30`: deterministic opt-in mode, existing Soft/Practical rule reuse, typed orthographic-phonemic fallback for unresolved morphology, IPA-first target adaptation, literal/Jamo preservation, source-span coverage counters, and research-only UI toggle.
- **DONE_VERIFIED:** exact-head CI passed exhaustive 11,172-syllable IPA + Ukrainian candidate coverage, 13 strict morphology gaps, full NIKL master passage coverage, trace accounting, provisional lexical target candidate-only behavior, unresolved-morphology provenance, mutually exclusive UI controls, methodology documentation, regression suite (1326/1326), and static build. Coverage is not pronunciation accuracy. Deployment smoke remains pending merge.
- **BLOCKED / EVIDENCE-LIMITED:** independent accuracy evaluation needs adjudicated held-out Korean pronunciation gold. No neural runtime or remote service is introduced.

- **DEFERRED:** Python CLI/API do not expose Super-soft and remain strict/soft; no cross-runtime parity claim.

## Kozak Kim browser G2P and benchmark improvement — 2026-11-01

- **DONE_VERIFIED (PR #415, code head `d66d02889ffcf405dc9f927a61d3da69fbfe8697`):** separate Korean pronunciation resolution from IPA→Ukrainian target status; preserve resolved IPA when only the target mapping is provisional/unavailable; preserve literal/Jamo content in explicit Super-soft mode.
- **DONE_VERIFIED:** add two exact NIKL-backed lexical surface entries: 사건[사ː껀] and 인기[인끼], retaining the optional non-fortis 인기[인기] alternative. IPA is project-derived from the attested Hangul surfaces; Ukrainian target remains provisional.
- **DONE_VERIFIED (diagnostic only):** direct browser UGTPHON test-split run: 1,428/2,699 exact (52.9085%), CER 8.2571%, coverage 99.852%, 4 unresolved, 0 engine errors. Paired Python comparison on 2,698 common tokens: native 53.0393% exact / 9.1351% CER; g2pK 53.1134% / 9.2304%. No clear engine winner.
- **PARTIAL / RESEARCH-ONLY:** broad IPA sensitivity profile yields 2,495/2,699 exact (92.4416%) and CER 1.3562% after collapsing selected narrow allophones and sibilant aspiration. This is a comparison convention analysis, not a change to engine output or a new accuracy claim; independent phonetics adjudication remains blocked.
- **Research result:** UGTPHON's Korean task requires canonical-form inference from raw user-generated text. The EMNLP 2026 paper's Korean ablation shows sentence context is the dominant factor (word-to-word PERnc 47.5 vs sentence-to-word 28.1); retrieval adds only a small improvement (27.7), while staged decoding worsens the Korean result (33.1 / 32.0). If pursued, build a separate sentence-context lexical-normalization stage with train-only evidence and abstention, not a generic phonological rule.
- **BLOCKED:** independent Korean IPA profile review; independent Ukrainian target review; NIKL item-level reuse verification and IPA-Dict/UGTPHON source-license compatibility review.
- **IN_PROGRESS:** multi-engine comparison workflow 41309605046; CharsiuG2P and ByT5 remain skipped under default-off gates.
- **Release status:** research prototype / diagnostic engine; not research-certified or release-ready. Full ledger and exact run evidence: `docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md` and `research/ACCEPTANCE-GATES.md`.



## 2026-11-01 — Kozak Kim exact-form G2P corrections (PR #415)

- **PARTIAL pending exact-head CI:** add NIKL Q&A-backed exact §26 form `실수[실쑤]` to both browser and Python rule inventories; no productive rule expansion.
- **PARTIAL pending exact-head CI:** add dictionary-backed `한자[한ː짜]` with long-vowel length preserved, IPA derived by the project, and Ukrainian target marked provisional.
- **PARTIAL pending exact-head CI:** Python target adapter now withholds any candidate orthography for provisional lexical targets even when no target-reference string exists.
- **Source register:** 139 records, 12 columns; rights counts 1 recorded, 1 not applicable, 130 review-required, 7 manual-classification-required.
- **Projected only:** prior artifact recalculation estimates strict CER 8.2571% → 8.2441% (exact match unchanged) and broad-candidate exact 92.4416% → 92.4787%. No updated score may be published until current-head browser benchmark completes.
- **BLOCKED:** connector commits have not triggered new CI runs; exact-head tests/build/system/benchmark require manual Actions dispatch or an event-triggering push. Korean phonetics adjudication, Ukrainian target review and item-level rights verification remain open.
- **Release status:** research prototype; not research-certified or release-ready. See the latest continuation in `docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md`.


## 2026-11-01 — Canonical IPA benchmark error taxonomy (PR #415)

- Direct browser run 41309605083: 2,699 tokens; strict exact 52.9085%, CER 8.2571%.
- Research-only broad-candidate sensitivity: 92.4416% exact, CER 1.3562%; 1,067/1,271 strict mismatches (83.95%) normalize to exact; 204 remain.
- Broad normalization is unadjudicated and must not be promoted as the official score. Review remaining cases with Korean sources and preserve length/allophone detail unless an adjudicated standard permits normalization.
- New 실수 and 한자 corrections have projected, not measured, deltas pending exact-head CI and benchmark rerun.


## 2026-11-01 — Measured source-backed G2P corrections (PR #415)

- **DONE_VERIFIED diagnostic:** direct browser run 41311996175 on 2,699 tokens (99.852% coverage): strict exact 52.9085% unchanged; strict CER improved 8.2571% → 8.2441%; broad-candidate exact 92.4416% → 92.4787%, CER 1.3562% → 1.3427%.
- \`실수\` now produces \`ɕil.s͈u\` and is broad-candidate exact; strict mismatch is annotation allophone. \`한자\` now produces \`haːn.tɕ͈a\`, preserving dictionary length; benchmark gold omits length, so distance 1 remains.
- Paired native/g2pK: native 53.0393% exact / 9.1220% CER vs g2pK 53.1134% / 9.2304%; keep native as default.
- Exact-head unit/system CI remains required before these changes can be promoted from benchmark-verified to fully verified.


## 2026-11-01 — measured raw-surface and morphology follow-up (PR #415)

- **DONE_VERIFIED:** restored the existing raw-surface benchmark implementation and corrected its Python regression contract; Python 3.11/3.12/3.13, wheel, web, teacher-corpus, browser regression/build and system verification passed in runs 41325015110 / 41325014981 / 41325014980.
- **DONE_VERIFIED diagnostic:** exact pinned UGTPHON train/test split integrity and Apache-2.0 declaration checked in run 41325015010. Train 1,976 rows; test 275 rows; both Git blob hashes match the repository's pinned manifest.
- **DONE_VERIFIED research result:** train-only raw-surface retrieval improves the paired 2,624-token subset from 51.3720% to 51.6006% exact (+0.2287 pp) and CER 10.0783% to 9.9730% (−0.1054 pp); 6 exact improvements, 0 regressions, 15 rescued, 0 lost. Only 22/722 noncanonical tokens hit; exact-context retrieval produced 0 hits. Do not promote to standard runtime.
- **DONE_VERIFIED diagnostic / no adoption:** Kiwi + MeCab consensus changed 4 unique words, gave no exact-match gain and worsened paired CER by 0.000087. Preserve strict engine.
- **Research direction:** EMNLP 2026's Korean ablation identifies sentence context as the main UGT lever; retrieval adds little after context and staged decoding worsens Korean. If continuing UGT, prototype a context-conditioned train-only candidate stage with canonical controls and calibrated abstention, not broad phonological rules.
- **Benchmark interpretation:** direct browser canonical test remains 52.9085% exact / 8.2441% CER at 99.852% coverage. Broad-candidate sensitivity (92.4787% exact / 1.3427% CER) is not normative engine accuracy. Paired native/g2pK still favours native CER; no reason to replace Kozak Kim.
- **BLOCKED:** independent Korean IPA adjudication, independent Ukrainian target review, NIKL item-level rights and IPA-Dict/UGTPHON license compatibility.
- **IN_PROGRESS at last check:** latest post-test-only head workflows were still running; verify the current tip before merge. Multi-engine Charsiu/ByT5 jobs remain skipped by default.
- **Release status:** research prototype; not research-certified or release-ready. Canonical handoff and exact artifact details remain in `docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md`.


## 2026-11-01 — Kozak Kim browser parity and direct original-g2pK comparison

- **DONE_VERIFIED implementation:** browser IPA now mirrors the existing Python broad-profile handling of NIKL Standard Pronunciation Rule 5, exception 1. The correction removes the prohibited [j] glide in the covered ㅈ/ㅉ/ㅊ + ㅕ forms and adds an inspectable trace entry. The g2pK vendor source is unchanged.
- **DONE_VERIFIED measured browser regression:** strict exact 1,428→1,442 (+14), strict CER 8.2441%→8.1358%; broad-candidate exact 2,496→2,521 (+25), broad-candidate CER 1.3427%→1.2301%. Broad-candidate results remain sensitivity analysis only.
- **DONE_VERIFIED paired diagnostic:** on 2,699 shared UGTPHON occurrences, Kozak Kim and original g2pK both score 53.4272% exact. Kozak Kim CER is 8.1358%, g2pK CER 8.2138%. Four exact discordances favour each engine. A 264-row-cluster, 2,000-resample bootstrap gives exact-delta 95% CI [−0.207,+0.201] pp and CER-delta CI [−0.166,0.000] pp. Do not claim statistically robust overall superiority.
- **Source adjudication:** all four apparent g2pK-only exacts are 없는; the NIKL §18 quoted example preserves vowel length [엄ː는], which UGTPHON gold omits. 못잃어 has two survey-attested readings; 인기 has optional fortition. 닮다 and 넘게 are supported §24 Kozak Kim wins. Existing 넓죽하다 and 읽고 source-backed regressions remain.
- **Residual rule work:** keep R010/R012/R013/R028 conservative until a morphology-boundary model can distinguish verb stems, bound nouns, Sino-Korean compounds and lexicalized compounds. Do not add test-specific exact entries. Remaining IPA notation groups (ㅟ, aspiration notation, coda release marks, liquids) need convention adjudication, not blind normalization.
- **Exact-head verification at implementation commit c7e2ce435960856a9382e79e71a8d49dc51c4e09:** system, JavaScript tests (1,364/1,364), Python 3.11/3.12/3.13, wheel/clean install, teacher corpus audit, browser build/integration, external UGTPHON benchmark, paired browser g2pK benchmark, morphology smoke/consensus, exhaustive register extraction and master-table artifacts passed.
- **Status:** research prototype; not release-ready. Independent Korean IPA review, Ukrainian target review and item-level licensing remain blockers. PR #415 remains draft and unmerged.


## 2026-11-01 — Kozak Kim discrepancy-driven exact-form corrections

- **DONE_VERIFIED:** complete `-ㄹ게` ending boundary in native Kozak Kim; positive controls (`할게`, `할게요`, `다를게`, `안타까울게`) and substring-only negative control (`올게이`).
- **DONE_VERIFIED (bounded R012 original set):** source-backed §26 fortition licenses for `출산`, `출산율`, `출산하다`, and `비출산`; Python/browser tests and negative lookalike `비출고` passed on run 41336800458.
- **PARTIAL follow-up:** add dictionary-attested `저출산` and negative `저출고` controls in Python/browser; exact-head CI and benchmark runs 41339399132/41339399053/41339399044 were queued/in progress at handoff.
- **DONE_VERIFIED diagnostic:** on 2,699 shared UGTPHON occurrences, exact match remains tied at 1,442/2,699; Kozak Kim CER improves 8.1271%→8.1228%, original g2pK CER 8.2138%; `비출산` improves one IPA edit and `출산` gains the NIKL-attested fortis surface despite an IPA convention mismatch in gold.
- **PARTIAL / TODO:** remaining §26 candidates (`실시간`, `유사성`, `이중성`) and §27 phrase candidates (`했을 시`, `일 수`) require lexical/morpheme-boundary evidence; no blanket generalization.
- **BLOCKED:** broad IPA mismatch classes need independent Korean phonetic/IPA adjudication; item-level NIKL/KOGL rights, Ukrainian target review and independent holdout remain open.
- **Release status:** research prototype; not research-certified or release-ready. Detailed paired ledger, artifact IDs and acceptance status are in `docs/KOZAK-KIM-DISCREPANCY-DRIVEN-IMPROVEMENT-2026-11-01.md` and the master handoff.



## 2026-11-01 — Kozak Kim source-backed discrepancy follow-up

- **DONE_VERIFIED §26:** exact Sino-Korean 실>시 license for 실시간, based on NIKL lexical source 實時間 plus Standard Pronunciation Rule §26. Browser/Python regression controls pass; paired browser IPA distance improves 3→2.
- **DONE_VERIFIED lexical IPA:** NIKL Basic Dictionary directly attests 이중성[이ː중썽]. Added as an exact IPA-first lexical reading in the dated additions file; long vowel and fortisness are preserved. Ukrainian target remains provisional and cannot be accepted as confirmed.
- **PARTIAL C08:** 3 of the initial 11 fortition mismatches now have source-backed repairs (비출산, 실시간, 이중성); 8 residual occurrences remain. Do not infer 했을 시 or 일 수 from unspaced corpus strings. 유사성 lacks direct exact-word attestation; no generic -성 rule.
- **DONE_VERIFIED paired diagnostic:** exact 1,442/2,699 for both; Kozak Kim CER 8.1184%, g2pK 8.2138%; paired CER delta −0.09536 pp; exact CI still crosses zero. Only two native Kozak Kim output changes vs previous post-§26 snapshot: 실시간 3→2 edit distance and source-backed 이중성 surface/IPA (distance remains 1 because gold omits length). Original g2pK unchanged.
- **DONE_VERIFIED software checks:** system 41342127230, browser g2pK integration 41342127246, native-vs-g2pK 41342127228, morphology consensus 41342127218, morphology adapter 41342127131, test-case extraction 41342127140 all PASS. Browser tests 1,368/1,368; build/generated-page checks and Python regression/data integrity PASS.
- **IN_PROGRESS:** multi-engine Charsiu/ByT5 diagnostic 41342127137 at last check; do not claim a result until completed.
- **BLOCKED:** item-level NIKL/KOGL rights (source register 147 rows; 138 review-required; metadata-only job skipped), independent Korean IPA review, Ukrainian target review, and specialist-adjudicated holdout.
- **Release status:** research prototype, not release-ready. PR #416 remains draft and unmerged.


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


## C01–C07 source-context restoration — 2026-11-01

The earlier blocker “source utterance context unavailable” is superseded. All **39 unique source-row IDs** across the seven six-item pilot packets were matched to the official `naver-ai/UGTPHON/ko/test.json` (275-row Korean test split); every target token is present in its included raw sentence. UGTPHON's `ko/LICENSE` explicitly states Apache-2.0 for the Korean subset. Packets now include raw sentence context only, plus source-row provenance and attribution to UGTPHON, KoMultiText, and MultiLexNorm++; they exclude canonical text, phoneme annotations, IPA-Dict data, system outputs, and reference IPA.

**Updated status:** packet preparation is `DONE_VERIFIED`; the packets are `READY_FOR_INDEPENDENT_REVIEW_PILOT`. Independent reviewer assignment and first-pass submissions remain `TODO`. These six-item-per-cluster samples are not full cluster censuses. Preserve the Apache-2.0 notice and attribution; no raw gated MultiLexNorm++ files are redistributed. Upstream provenance/terms remain a documented limitation for broader reuse.


Training gate: the latest readiness audit finds 644 unique lexical rows but zero explicitly independently adjudicated IPA gold rows and 24 frozen holdout cases without IPA gold. Supervised IPA training remains blocked until provenance review, independent annotation/adjudication and frozen train/dev/test splits are complete.

- Exact-head Python/data integrity and browser regression/build passed on code/test head `8b22f778112442024f876061bd0e576af762e761` (push run 41358504664; PR run 41358508399). Latest native pair: run 41358508325, artifact 13104257589; native CER 9.1047% vs g2pK 9.2304%, exact match 53.0393% vs 53.1134%.


## 2026-11-03 — Kozak Kim lexical and morphology correction (PR #424)

- **DONE_VERIFIED:** exact `끌다` source-backed Hangul surface correction to `끌다` with long first syllable and plain ㄷ; official Korean Basic Dictionary ParaWordNo=62281 and NIKL §7 teaching material agree on `[끌ː다]`. IPA remains project-derived and Ukrainian target withheld pending independent review.
- **DONE_VERIFIED:** bounded §24 `굶다` rule application for stem-final ㄻ + `-다`; explicit `굶기다` -기- negative control retained. No generalized ㄻ rule.
- **DONE_VERIFIED:** Kozak-only lexical research entries are excluded from g2pK comparison-adapter overrides; vendored/upstream g2pK 0.9.4 remains untouched.
- **DONE_VERIFIED:** exact-head system Verify 41628584922 (Browser 1,391/1,391, Python/data integrity, production build and generated pages); g2pK integration 3.11/3.12; morphology consensus, extraction, UGTPHON, Native/g2pK and multi-engine workflows all PASS. CharsiuG2P, ByT5 and NIKL metadata inventory SKIPPED.
- **DONE_VERIFIED diagnostic:** UGTPHON paired n=2,698: Kozak 1,431 exact (53.0393%), CER 9.0613%; g2pK 1,433 exact (53.1134%), CER 9.2304%. Paired g2pK−Kozak exact delta +0.0741 pp (CI crosses zero), CER delta +0.1691 pp; raw g2pK also scored five unpaired tokens, so raw counts/rates are not directly comparable. SIGMORPHON paired CER 14.5598% vs 14.8222%, exact 35.8717% vs 35.3353% (n=998); Kozak leads both. These are corpus-label diagnostics, not independent IPA gold; see master handoff.
- **BLOCKED:** independent Korean IPA adjudication, NIKL item-level reuse rights, Ukrainian target review, C12 acoustic/articulatory evidence, 239 unmapped mismatches, and supervised training without adjudicated IPA gold.
- **Release status:** research prototype; not research-certified or release-ready. PR #424 remains Draft/open/unmerged.


## 2026-11-03 — research-overlay isolation correction (PR #424)

- **DONE_VERIFIED:** Python g2pK application adapter now excludes both `kozak-research-only` and `variant-aware-research` rows from surface and IPA lexical overrides. Red/green regression: test-only head `5131e807` failed because `못잃어` was rewritten to provisional `몬니러`; minimal fix `2e6e739` passes.
- **DONE_VERIFIED:** original g2pK package and vendored source unchanged. Raw multi-engine benchmark calls `G2p()` directly, so the baseline is not contaminated by the app adapter's research data.
- **DONE_VERIFIED:** exact-head System Verify 41637788167 / 41637795909, g2pK integration 41637795791 (3.11/3.12), extraction 41637795740, UGTPHON 41637795766, paired benchmark 41637795818, morphology consensus 41637795832, and morphology adapter smoke 41637795861 all PASS.
- **PARTIAL:** multi-engine rerun 41637795800 remained in progress; no new artifact/score claimed. Existing raw-path artifact 13226589858 remains valid.
- **BLOCKED:** independent Korean IPA adjudication, NIKL item-level reuse rights, Ukrainian target review, C12 acoustic/articulatory evidence, 239 mismatch occurrences, and adjudicated IPA gold for training.
- **Disposition:** research prototype; not research-certified or release-ready. PR #424 remains Draft/open/unmerged.


## 2026-11-05 — Mainline merge and next research execution batch

**Integrated documentation work:** PR #434 is merged into `main` at merge commit `56318e8a293d6f92dc307256430279d386a77d33`. The repository audit/navigation, independent browser/Python versioning policy, and owner-approved custom ClippyFirst Project License are now part of main. The owner-approved licence permits attributed scientific use of public-service results and the Korean→Ukrainian table; technical reuse requires prior written permission. It is a custom, non-OSI-approved licence; third-party terms remain separate. See `LICENSE`, `docs/LICENSING-AND-PERMISSIONS.md`, and DEC-2026-007.

**Current disposition:** partial research prototype; not research-certified or release-ready. Software CI passed on the exact PR head before merge, but no post-merge Actions result is claimed. The NIKL metadata-only inventory was skipped.

### Next tasks, in dependency order
1. **NIKL local inventory (DONE_VERIFIED) / capture authenticity and rights (PARTIAL/BLOCKED):** the repository-held HTML file now reproducibly yields all 30 articles of Part 2, Standard Pronunciation Rules, and the metadata-only manifest passes schema/reproducibility checks. The saved HTML contains a likely DeepL extension-injected node after `</body>` and references 17 local assets absent from the repository; make a clean recapture with extensions disabled and compare its byte hash before claiming pristine archival authenticity. Inspect page-specific KOGL marking and item-level terms. Live HTTP automation remains blocked (403); do not infer blanket clearance from the site-wide Article 24-2 policy.
2. **Independent Korean IPA gold (BLOCKED):** restore licensed source utterance/context for reviewer packets; recruit two qualified independent reviewers; define the transcription convention; annotate and adjudicate the frozen holdout. Existing engine/corpus agreement is diagnostic, not normative gold.
3. **Independent Ukrainian target review (BLOCKED):** freeze IPA inputs, compare the current target layer with Shchegel (2009), Kovalchuk (2011) and other admissible Ukrainian evidence; resolve disputed mappings with a separate reviewer and tests.
4. **C12 source-context crosswalk (BLOCKED):** connect affected occurrences to source rows, utterances/audio, speaker, dialect, and prosodic environment. Do not add a production phonological rule until these data support it.
5. **Historical 239-case reconciliation (PARTIAL/EVIDENCE-LIMITED):** recover occurrence/source identities and create a hash-pinned ledger with dataset/profile/engine versions, reference convention, context and adjudication. The 36-row Broad queue, 1,267 fragment rows, 13 cluster rows and 38 paired-discrepancy rows are different grains and are not substitutes.
6. **Cross-runtime parity and coverage (PARTIAL):** extend rule-by-rule browser/Python/CLI/API parity beyond the pinned UGTPHON subset. The rule coverage matrix explicitly records that CLI/API per-rule outputs are not exhaustively enumerated and that several morphology-sensitive rules remain only partially independently reviewed. Resolve documented JS/Python divergences only with source-backed evidence.
7. **Coverage expansion (TODO/PARTIAL):** close names, loanwords, Hanja, regional-style and other input coverage gaps with explicit source scope and negative controls.
8. **Neural training (DEFERRED):** do not train or claim supervised IPA quality until independent adjudicated IPA gold exists and corpus rights are established.

**Execution rule:** prioritize evidence acquisition and independent review before code changes. Promote only independently supported corrections into production; retain abstentions where evidence is insufficient. Each batch must update the source register, rule coverage, acceptance gates, tests and exact-head verification evidence.


## 2026-11-05 execution update — current queue and RuleTrace

- **Current 36-row queue:** all rows now have explicit dispositions: four exact R013 fixes, one provisional R012 retain, and 31 individual evidence-limited `ABSTAIN` decisions in `kozak-kim-31-row-individual-abstentions-2026-11-05.csv`. These abstentions mean “insufficient independent evidence to change production”, not “the engine is linguistically correct”.
- **Python provenance:** `RuleTrace` now emits per-occurrence `applied_occurrences` and `license_contexts` while preserving the legacy scalar `license_context`. This resolves the multi-license sentence trace loss at the Python boundary.
- **Historical 239:** remains BLOCKED. The original occurrence-level population and its historical engine/normalizer run metadata are not present in the tracked 1,267 fragment rows or 36-row queue. Recover the original benchmark artifact/run or reproduce it from its exact historical commit, pinned source split, profile and normalizer before generating the complete ledger. Do not manufacture missing rows or provenance.


## 2026-11-06 — residual 40 occurrence evidence pass

The 12 abstentions and 28 unadjudicated occurrences were re-reviewed. A 28-row residual register is now the row-level evidence companion to the canonical 236-candidate ledger; the generator and regression tests enforce the exact occurrence set and preserve the 12/28 status split. No runtime change is justified. The next dependency is still original audio + speaker crosswalk + two independent Korean IPA annotations, followed by separate Ukrainian target review. See `kozak-kim-236-residual-review-2026-11-06.csv` and the 2026-11-06 section of the candidate review.


Runtime guard follow-through: native and browser shared-Broad regressions now cover all six unresolved sibilant token strings and ensure no unsupported [ɕ] is emitted; the `대한민국` optional vowel candidate preserves length and carries the Lee (2023) source citation. These tests prevent evidence-limited cases from silently becoming production rules.


## 2026-11-10 — execution update after five-dataset benchmark merge

**DONE_VERIFIED:** PR #465 merged into main as `e8ebed5b9ccb67255209ccb20efa45ae0236bcbe`. Its exact-head CI passed across Python 3.11/3.12/3.13, Browser, wheel installation, teacher-corpus audit, system verification, research artifact generation, exhaustive register extraction, UGTPHON diagnostic and the complete five-dataset matrix.

**DONE_VERIFIED:** six ten-engine reference tracks and fifteen Browser Strict/Soft/Super-soft reports are generated. K-SPAN's 63,836-row join retains all records with zero unmatched WordNums; its 22,843 key/WorldBet differences remain WARN. The current aggregate-only artifact was inspected and contains only the summary JSON and source checksums.

**TODO:** verify post-merge and final-documentation exact-main CI. Do not infer mainline verification from PR-head results.

**BLOCKED:** independent Korean IPA gold review; independent Ukrainian target review; original 236/239 selector provenance and raw ㅠ offsets; authorized KsponSpeech/NIKL speech-corpus acquisition and exact terms.

**DEFERRED:** optional ByT5/CharsiuG2P inference. These jobs were skipped under the default-off policy and are not required for deterministic matrix completion.

**Readiness:** research prototype with software-verified benchmark infrastructure; not release-ready or independently research-certified.


## 2026-12-09 — Narrow v36 IPA-to-Ukrainian adapter coverage

- **DONE_VERIFIED:** profile-isolated Narrow v36 target overlay added and generated from CSV; Native/default target maps remain unchanged.
- **DONE_VERIFIED:** 57 selected phones/sequences covered (28 Narrow overrides +29 inherited shared correspondences); 104 overlay keys (77 model-selected, 27 provisional).
- **DONE_VERIFIED:** all provisional rows remain candidate-only by default; profile ID/version/level are checked; missing registry and unknown IPA fail closed.
- **DONE_VERIFIED:** Python/Browser parity, parser, clean wheel, build, generated-page, source-rights and Narrow Exact/CER workflows passed on implementation commit `a05a120bc87287a7ee875b76392b2c1ea49b45d8` (runs 48395469289, 48395469643, 48395469357, 48395469278, 48395469439). Official NIKL metadata-only inventory was skipped by policy.
- **PARTIAL:** target accuracy remains unmeasured because no versioned Ukrainian target gold set exists; model-selected entries are project decisions, not gold.
- **BLOCKED:** independent Korean Narrow IPA/audio gold and Ukrainian target review/reader evaluation are needed before accuracy certification or production release claims.
- **DEFERRED:** unbounded IPA strings and theoretical modifier combinations outside the actual v36 inventory.
- **Next genuine dependency:** obtain qualified target-language review and a versioned target gold/evaluation set; do not expand mappings merely to make every theoretical IPA combination appear covered.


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


## 2026-12-29 — Native/Narrow analysis-surface parity closeout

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
