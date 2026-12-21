# Decision Log

Record consequential linguistic, data, architecture, testing, licensing, and release decisions. Keep entries append-only. If a decision changes, add a superseding entry rather than erasing history.

## Entry template
### DEC-YYYY-NNN — Short title
- Date:
- Status: proposed / accepted / rejected / superseded
- Context/problem:
- Evidence and sources:
- Options considered:
- Decision:
- Consequences and trade-offs:
- Affected files/rule IDs/runtimes:
- Validation/tests:
- Revisit when:

---

## DEC-2026-001 — Preserve IPA-first architecture
- **Date:** 2026-10-15
- **Status:** accepted as a project invariant; verify actual compliance during Phase 0.
- **Context:** Parallel Hangul-to-Ukrainian substitution can diverge from pronunciation analysis and makes output difficult to explain and validate.
- **Evidence:** Existing project architecture and master directive; Phase 0 must verify all execution paths.
- **Options:** Direct orthographic substitution; independent Ukrainian conversion; conversion through pronunciation representation and IPA.
- **Decision:** Keep the canonical path pronunciation analysis → IPA → Ukrainian rendering. No independent Hangul-to-Ukrainian shortcut may bypass it.
- **Consequences:** Clearer diagnostics and layer-specific tests; IPA representation and mapping must be explicit and well tested.
- **Validation:** Add architecture/contract tests after runtime entry points are inventoried.
- **Revisit when:** Only if evidence requires a formally equivalent representation that preserves the IPA-first contract.

## DEC-2026-002 — Keep heuristic morphology explicitly lower-confidence
- **Date:** 2026-10-15
- **Status:** accepted as a transparency invariant; implementation must be verified.
- **Context:** Surface-form heuristics can license alternations without sufficient lexical or morphological evidence.
- **Evidence:** Existing soft morphology design documentation; exact current code and behavior remain to be audited.
- **Options:** Apply heuristics silently; disable all uncertain cases; provide opt-in, marked, fail-closed heuristic output.
- **Decision:** Heuristic results must remain explicitly labelled and must not be presented as official normative certainty. Strict behavior remains the default unless the audited product contract says otherwise.
- **Consequences:** Some cases remain unresolved, but users are not given unsupported confidence.
- **Validation:** Verify confidence/status propagation, strict-mode defaults, and that heuristics cannot license excluded rule classes.
- **Revisit when:** A validated lexical/morphological analyzer and independent evaluation justify a revised policy.

## DEC-2026-003 — Practical browser mode is strict to the pinned JavaScript port
- **Date:** 2026-10-21
- **Status:** accepted and merged to main in PR #167.
- **Context/problem:** Research lexical corrections after G2P made the public practical mode cease to reproduce the chosen upstream JavaScript port.
- **Evidence:** Direct adapter-vs-port regression gate over 18 fixed cases; exact-head CI runs 39597726122, 39597726175, 39597726128, and 39597726141; merged implementation commit fde3113fe97a34582228abcd870e64a690cf9d09.
- **Options considered:** silently correct upstream output; keep port output and document divergences; route practical mode through the native research engine.
- **Decision:** Practical mode preserves pinned port output, then maps that surface through the IPA adapter. Research mode remains separate. No lexical override may rewrite the practical surface or IPA.
- **Consequences and trade-offs:** Exact behavioral parity is reproducible, but upstream output is not treated as normative gold. Known divergences include 값어치 (port 갑써치; NIKL 가버치), 넓죽하다 (port 널쭈카다; NIKL 넙쭈카다), and 읽고 (port 익꼬; NIKL 일꼬).
- **Affected files/rule IDs/runtimes:** src/app/g2pk_web.js; src/main.js; tests/g2pk-browser-parity-gate.test.mjs; tests/fixtures/g2pk-surface-regression.json; public browser runtime.
- **Validation/tests:** All four exact-head CI groups passed before merge; main deployment workflow passed on merge commit.
- **Revisit when:** The user explicitly changes the practical-mode contract or a versioned port upgrade is proposed with a new parity corpus.

## DEC-2026-004 — Ukrainian target output remains an explicitly provisional project policy
- **Date:** 2026-10-21
- **Status:** accepted as a documentation/claim boundary; empirical validation remains open.
- **Context/problem:** Ukrainian transcription scholarship reviewed by the project addresses mainly proper names and includes disagreements; it does not establish one universal mapping for all Korean vocabulary.
- **Evidence:** docs/ukrainian-target-review-2026-10-10.md; research/UKRAINIAN-TARGET-LAYER-COMPARISON-2026-10-16.md; mechanical IPA-to-target consistency test; source register entries for Shchehel (2009) and Kovalchuk (2011).
- **Options considered:** claim one mapping is authoritative; silently adopt one proper-name proposal for all words; preserve current mapping as a project policy and label it provisional.
- **Decision:** Preserve the inspectable IPA layer and the existing explicit IPA-to-Ukrainian mapping as a practical project approximation. Do not call it an official Ukrainian standard, an empirically optimal mapping, or a validated universal proper-name policy. Do not rewrite individual lexical targets without evidence.
- **Consequences and trade-offs:** Mechanical consistency can be tested now, while perceptual quality and policy preferences remain unresolved. A reader study and independent review are required before stronger claims.
- **Affected files/rule IDs/runtimes:** data/korean/canonical_correspondence.csv; src/app/engine_ipa.js; src/korean_ukrainian/ukrainian_adapter.py; README.md; index.html.
- **Validation/tests:** Existing model-wide IPA/target consistency tests validate reproducibility only, not target optimality.
- **Revisit when:** At least two independent Korean/Ukrainian reviewers and reader-evaluation evidence are available.

## DEC-2026-005 — Soft morphology must fail closed on ambiguous liaison and keep cross-runtime status parity
- **Date:** 2026-10-21
- **Status:** implemented and verified by exact-head CI on 2026-10-21; PR #169 is the integration vehicle.
- **Context/problem:** Python soft_formal_licenses could emit a generic R002 formal license for ambiguous 어/아 sequences such as 값어치, while the browser layer deliberately refuses to guess §15-sensitive liaison.
- **Evidence:** Existing browser negative controls in tests/soft-heuristic-morphology-formal-endings.test.mjs; shared fixture tests/fixtures/soft-morphology-parity.json added in this branch.
- **Options considered:** loosen the browser guard; let Python guess; align Python with the browser fail-closed boundary and test both.
- **Decision:** Python soft mode no longer emits generic R002 licenses for 어/아, for ㅎ clusters handled by R003, or for simple-coda §15-sensitive environments. A shared fixture checks positive low-confidence cases and negative ambiguity/boundary cases in Python and JavaScript.
- **Consequences and trade-offs:** Some forms remain unresolved rather than guessed; this is intentional. This decision is not complete until exact-head CI passes.
- **Affected files/rule IDs/runtimes:** src/korean_ukrainian/soft_morphology.py; tests/test_soft_morphology_parity.py; src/app/soft_morphology.js; tests/soft-morphology-parity.test.mjs.
- **Validation/tests:** tests/build/Python 3.11–3.13 passed [39601258671](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39601258671); browser G2P integration passed [39601258672](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39601258672); system verification passed [39601258670](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39601258670); corpus artifacts passed [39601258668](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39601258668). Local execution remains unavailable in the API-only environment.
- **Revisit when:** A source-backed morphological analyzer or independent evidence supports a narrower rule for a previously blocked form.

## Decision: Revised Romanization is a parallel audit output, not an IPA intermediate (2026-10-28)

- **Status:** adopted for the PR implementation; full standards conformance remains PARTIAL.
- **Decision:** expose Korean Revised Romanization (RR) as a separate diagnostic display derived from the resolved Hangul surface form. Keep the production chain Hangul → Korean phonology → IPA → Ukrainian adaptation unchanged. Never derive IPA or Ukrainian output from Roman letters.
- **Rationale:** RR is a Latin-script standard based on standard Korean pronunciation, not an English pronunciation guide. It can help users cross-check a resolved Korean form, but its letter sequence does not preserve all IPA distinctions. Reverse conversion is ambiguous and is not part of this change.
- **Official source:** [NIKL Romanization of Korean](https://www.korean.go.kr/front_eng/roman/roman_01.do); official sound-change examples include 백마[뱅마], 신문로[신문노], 종로[종노], 왕십리[왕심니], 별내[별래], 신라[실라], 같이[가치], and 굳히다[구치다].
- **Implementation:** `src/app/romanization.js`; UI in `index.html` and `src/main.js`; methodology in `system.html`; tests in `tests/romanization.test.mjs`; details and acceptance gaps in `docs/KOREAN-ROMANIZATION-RR-2026-10-28.md`.
- **Safety against false certainty:** if the upstream G2P path supplies no surface form, the UI displays an em dash instead of romanizing the original spelling as if pronunciation had been resolved.
- **Verification:** isolated Node.js harness passed 6/6 tests, including all 11,172 modern precomposed Hangul syllables. Full repository test/build/browser verification is not yet confirmed.
- **Revisit/acceptance:** before merge, pass exact-head CI and browser checks; complete a source-backed NIKL RR conformance matrix. The current implementation is a basic RR renderer, not a claim of complete conformance.


## DEC-2026-006 — Version browser and Python artifacts independently
- **Date:** 2026-11-04
- **Status:** accepted as the prospective repository policy; historical intent not established.
- **Context/problem:** `package.json` is version 1.0.0 and private, while `pyproject.toml` is version 0.6.0 and defines an installable Python distribution. Treating the numeric difference as drift would incorrectly assume a single shared release artifact.
- **Evidence:** current package metadata and scripts; browser Vite/Pages role; Python distribution metadata and CLI entry point.
- **Options considered:** force both values to match; leave the difference undocumented; define two independent version streams.
- **Decision:** maintain independent browser-application and Python-distribution versions. Bump only affected artifacts; coordinated releases may record both versions without requiring equal numbers. Do not publish the private npm package unless the owner changes that policy.
- **Consequences and trade-offs:** avoids meaningless synchronized bumps and accurately reflects separate release surfaces. It does not prove why the original values were chosen.
- **Affected files:** `package.json`, `pyproject.toml`, `docs/VERSIONING-POLICY.md`.
- **Validation/tests:** metadata and package roles inspected; no version value changed. Exact-head CI remains required for any future metadata/runtime change.
- **Revisit when:** the project adopts one unified release artifact or changes the browser package's private/public distribution status.


## DEC-2026-007 — Adopt ClippyFirst purpose-limited project licence
- **Date:** 2026-11-05
- **Status:** accepted by project owner; implementation committed on the documentation/licensing continuation branch, pending PR review and merge.
- **Author identity:** Vitalii Volodymyrovych Tkachuk, publishing under the authorial pseudonym **ClippyFirst**. Project start year: 2026.
- **Context/problem:** The repository had no root project licence. The owner wants scientific reuse of published service results and the Korean-to-Ukrainian correspondence table, while retaining control over reuse of the technical implementation.
- **Decision:** Apply one custom ClippyFirst Project License to original project materials controlled by the author. Permit ordinary use of the official public web service and attributed use, quotation, citation and scholarly reproduction of individual service results and the correspondence table solely for genuine scientific research. Require the author's prior written permission for source-code reuse, self-hosting, mirroring, integration, modification, porting, redistribution, or other technical reuse not expressly granted.
- **Attribution:** Credit “ClippyFirst (Vitalii Volodymyrovych Tkachuk)” and link to the repository. Substantial table reproduction/adaptation must identify the project table and disclose changes.
- **Third-party boundary:** The custom licence does not override vendored Apache-2.0 software, BSD-3-Clause Hanja data, external corpora, dictionaries, or other third-party rights; their own terms remain applicable.
- **Consequences and trade-offs:** This is a custom, purpose-limited licence and is not an OSI-approved open-source licence. It is not compatible with workflows requiring unrestricted open-source reuse. The licence states the author's intended permissions only for rights the author controls; legal enforceability of table/data restrictions and jurisdiction-specific effects have not been independently assessed.
- **Affected files:** `LICENSE`, `docs/LICENSING-AND-PERMISSIONS.md`, `README.md`, `docs/README.md`, `docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-04.md`, `research/ACCEPTANCE-GATES.md`.
- **Validation:** File presence, links, scope wording and third-party carve-outs must be checked on the final branch head; no code/runtime behaviour is changed by this policy update.
- **Revisit when:** The owner changes scientific-use scope, wants commercial/institutional licensing, accepts third-party contributions under additional terms, or requests a standard open-source licence.


## 2026-11-05 — NIKL normative rules are exclusive to Kozak Kim

- **Status:** accepted owner instruction; implemented and regression-tested on main.
- **Context:** earlier g2pK adapters carried a small set of NIKL-backed surface corrections, lexical IPA overrides and variant/diagnostic overlays. This made the ordinary g2pK path dependent on Kozak Kim's normative evidence and weakened the independence of the comparison baseline.
- **Decision:** NIKL Standard Pronunciation Rules R001–R016 and their exact-form/morphological licenses are owned exclusively by Kozak Kim. The browser and Python g2pK adapters must preserve the raw pinned g2pK Hangul surface and derive IPA from that surface without importing Kozak Kim NIKL rules, lexical surface corrections, IPA overrides, variant surfaces or diagnostic-only lexical statuses. The vendored upstream code is not modified.
- **Implementation:** `src/app/g2pk_web.js` and `src/korean_ukrainian/g2pk_engine.py` now implement the isolated baseline; Kozak Kim retains its source-backed rule and lexical paths. Regression tests explicitly compare the two behaviors.
- **Consequences:** ordinary g2pK output can differ from NIKL even where a source-backed Kozak Kim form is available. This is intentional; it is not a claim that g2pK is normatively correct. Compare the engines as separate systems and label the reference convention.
- **Validation:** browser suite 1,393/1,393 PASS; Python 3.11/3.12/3.13, wheel installation, teacher-corpus audit, system verification and master artifacts PASS at implementation/test head `1869b8936c17077ac4fde308644d8588c132404c`. Live NIKL inventory was SKIPPED.
- **Revisit/acceptance:** before changing this boundary, obtain explicit owner direction and add a separate engine/profile rather than silently reintroducing NIKL overlays into g2pK.


## 2026-11-05 — exact NIKL §27 forms recovered from UGTPHON context

- **Decision:** add four exact same-eojeol R013 licenses to Kozak Kim only: `해줄것` (`줄>것`), `많을거같이` (`을>거`), `내릴수있는` (`릴>수`), and `존중시킬수도있지만` (`킬>수`).
- **Evidence:** full contexts recovered from `naver-ai/UGTPHON:ko/test.json` at pinned commit `ef0d5a09c2ea1874c7206020f875cbd9cfea2f54`; source registry `SRC-UGTPHON-EMNLP-2026`. NIKL Standard Pronunciation Rule §27 supplies the rule; NIKL Q&A 310899 confirms colloquial `거` as a dependent noun. UGTPHON IPA remains a comparator, not normative gold.
- **Scope:** exact-form gates only; no generalization to arbitrary `ㄹ + plain onset` strings. No changes to vendored g2pK or either g2pK adapter.
- **Verification:** Python isolated-form and full-context tests, browser rule tests, negative controls, and Python/browser g2pK isolation tests pass on implementation/test head `be65ee71b9d3f224876875830b30be856f96126f`.
- **Separate retain decision:** `출산` (row `dc_inside_2107`) remains under the existing R012 / NIKL §26 license pending independent review. Do not remove fortition solely to match a single Broad-v2 annotation.
- **Limit:** the historical 239 count is pre-C11/C12; the current 36-row queue is narrower. Four fixes and one provisional retain do not complete the 239-case adjudication. The full post-fix benchmark was not rerun.

## 2026-11-06 — Rule 29 phrase-level candidate remains evidence-limited

- **Decision:** retain ABSTAIN for the three repeated `한국여자로` occurrences (1805/1832/1859) and `홍콩영화들` (643); do not add phrase-level n-insertion runtime rules.
- **New primary evidence:** NIKL Online Q&A 330322 confirms Rule 29 [붙임 2] can apply across two words when they are pronounced as one connected phrase. Registered as `SRC-NIKL-QNA-330322`.
- **Why this does not resolve the cases:** the UGC strings omit standard inter-word spacing and provide no audio or prosodic-boundary annotation. The benchmark IPA is a diagnostic comparator, not independent gold. The NIKL Q&A gives a conditional phrase-level rule, not an exact pronunciation for `한국여자` or `홍콩영화`.
- **Acceptance:** require token-level audio or independently adjudicated IPA plus a defensible phrase/morpheme boundary before changing the engine. The exact compound `연전연패` remains separately licensed; no broad Rule 29 phrase heuristic is added.


## 2026-11-06 — integrate evidence-confirmed 236-candidate rules in Kozak Kim

**Decision:** Treat the 236-row set as benchmark occurrences, not 236 independent phonological rules. Promote only source-backed exact forms and rule environments. Keep profile-convention mismatches, unresolved cases and orthographic normalization outside production phonology.

- Cohort: 15 RULE_CONFIRMED_STANDARD_VARIANT; 181 PROFILE_CONVENTION_MISMATCH_CONFIRMED; 12 ABSTAIN; 28 UNADJUDICATED.
- Runtime coverage: 9 new occurrence-level licenses across seven exact eojeols; five rule-confirmed cases already implemented on the starting branch; one 머리속에 case blocked pending an explicit spelling/semantic normalization contract.
- Exact additions: Rule 5 genitive particles 그놈의 and 자신의; R008 정권, 유사성, 혐오증; NIKL §29 연전연패; NIKL §26 출시미정에. All are exact-word/pair scoped; no productive -권/-성/-증, broad ㄹ+ㅅ, or phrase-level heuristic was added.
- The 40 evidence-limited occurrences are 17 unique token forms; 22 repeats of 아끼셔 and three repeats of 한국여자로 are not independent speakers. The 27 lenis-sibilant mismatches outside Kang (2010)'s /i, ye, ya/ contexts remain unadjudicated; the 쇼 /yo/ case is a separate high-front+round coarticulation candidate, not evidence for a categorical [ɕ] rule.
- The browser/Python parity test checks all seven exact forms and passes on the exact code head. Dictionary long-vowel feature for 유ː사썽 is preserved as IPA length; no speaker-specific acoustic IPA gold is claimed.

**No inference from benchmark metrics:** the paired native/g2pk diagnostic and morphology-consensus ablation remain research-only; the latter shows no exact-rate gain and a small CER regression. Do not promote analyzer consensus or external comparator output to production rules.

**Rights / research blockers:** source register now has 24 items requiring manual classification; NIKL item-level KOGL classification remains unresolved. Official NIKL metadata-only inventory was skipped by workflow policy. Independent acoustic IPA and Ukrainian-reader review remain open.

**Implementation/verification:** PR #436 branch research/236-candidate-review-2026-11-05, exact code head 8a5e6b83f7b6b1377200be3c4bdb330dc4d16de0; system Verify [42180312202](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312202), Tests [42180312303](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312303), browser G2P [42180312258](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312258), research artifacts [42180312182](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312182), test register [42180312181](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312181), external UGTPHON [42180312221](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312221), paired native/g2pk [42180312228](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312228), morphology consensus [42180312341](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312341), morphology adapter smoke [42180312291](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312291). Multi-engine [42180312294](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42180312294) was in progress; its result is deliberately not asserted here.

## 2026-11-06 — decision: refresh the derived unmapped queue after exact engine integration

- **Decision:** update the derived `kozak-kim-unmapped-mismatch-review-queue-2026-11-05.csv` snapshot to reflect the current Kozak Kim engine rather than retain stale pre-integration outputs.
- **Observed delta:** six occurrences (`545`, `826`, `1610`, `1816`, `1843`, `1870`) no longer have unmapped Broad fragments after exact source-backed rules were integrated. The current queue is 26 rows.
- **Row 341 (`그놈의`):** remains diagnostic. The exact genitive-particle implementation uses the NIKL principal `/ɰi/` and exposes [e] as a permitted variant. The corpus comparator's [e] is not speaker-specific acoustic gold and does not justify replacing the principal reading or removing the occurrence from review.
- **Guardrail:** this is a derived benchmark-output refresh only. The 236-row candidate ledger, source dispositions and g2pk baseline are unchanged. No profile convention or unresolved candidate was promoted to a production rule.
- **Verification:** the committed 26-row CSV was compared row-by-row with the generated queue artifact from run 42181660273 (matching row hashes for all 26 rows); exact-head CI on 59e31ac is rerunning the export/cmp and downstream diagnostics. The multi-engine workflow was still in progress at this snapshot.


## DEC-2026-008 — preserve coda-resyllabification provenance through the ㅢ IPA adapter and scope C14 narrowly

- **Date:** 2026-11-07
- **Status:** accepted for the Korean source/IPA layer; Ukrainian target rendering remains provisional.
- **Context/problem:** the non-initial `ㅢ` → [i] exception was being applied to cases where a preceding coda is resyllabified as the onset. This incorrectly collapsed the NIKL-attested /ɰi/ variants in `삶의` and `협의`.
- **Evidence and sources:** NIKL pronunciation FAQ `mcfaq_seq=5716` and the source-only 40-case adjudication report. NIKL records `삶의` [살믜]/[살메] and `협의` [혀븨]/[혀비].
- **Decision:** preserve coda-origin onset provenance through the IPA adapter (`onset_from_coda` in Python; `__liaison` in Browser). Apply ordinary [i] only to the non-resyllabified consonant-onset case. Keep the internal flags out of the public schema.
- **C14 classification:** reserve `C14_NIKL_GENITIVE_UI_PARTICLE` for the exact, conservative genitive-particle allowlist. It is not a generic resyllabification label; C13 remains the existing lexical-vowel-length cluster. `협의` remains a separate liaison case, not a genitive-particle instance. `그놈의` remains in the broad review queue because its independent e/i mismatch is still unresolved.
- **Consequences:** no productive general-purpose rule or automatic Ukrainian output is licensed by this decision. The /ɰi/ → Ukrainian target choice remains provisional/candidate-only. All 40 residual occurrences remain unresolved as speaker-specific IPA gold.
- **Validation:** exact-head Python/browser regressions, Python 3.11–3.13 tests, browser tests/build, wheel install, source-rights gate and research artifact checks passed on PR #456 head. The long multi-engine run 42414467825 was still running at the last check.
- **Revisit when:** independent speaker-level IPA evidence or qualified review becomes available, or the official NIKL rule/FAQ is superseded.


## DEC-2026-009 — deterministic model-free runtime; neural patterns are offline research only

- **Date:** 2026-11-27
- **Status:** accepted owner instruction; implemented and software-verified on PR #509, not merged.
- **Context/problem:** neural G2P can reveal useful context patterns, but embedding a model, model weights or inference runtime would violate the desired deterministic execution contract and make outputs less inspectable.
- **Evidence:** existing Korean G2P rule catalogue/order data; prior literature review of morphology-aware and multistage rule systems; current rule-plan tests and exact-head CI. The Charsiu model-inference workflow was skipped by its existing policy gate, so no new teacher outputs or model-derived production rules are claimed.
- **Options considered:** embed a neural G2P model; use a hybrid runtime with model ranking; use neural outputs only as offline research evidence and compile reviewed patterns into explicit deterministic rules. The third option was selected.
- **Decision:** the core runtime must not execute neural networks or depend on inference packages, weights, embeddings, remote model APIs, sampling or probabilistic ranking. Neural teacher outputs may be consumed offline by research scripts only. A discovered pattern is not a rule until primary linguistic evidence, scope, positive/negative controls and held-out development evaluation are reviewed.
- **Implementation:** default rule order is compiled from validated rules.csv + rule_ordering.csv. The offline teacher-pattern miner now requires explicit dot-delimited IPA syllable alignment with Hangul syllable counts before attributing disagreement to context pairs; unaligned rows remain in the report but do not contribute to context candidate rates. No automatic rule promotion is permitted.
- **Consequences and trade-offs:** runtime behavior is reproducible and explainable; potential statistical gains from neural teachers are not available until their outputs are reviewed and translated into deterministic rules. Current changes do not claim improved benchmark accuracy.
- **Affected files/rule IDs/runtimes:** src/korean_ukrainian/rule_plan.py; src/korean_ukrainian/rules.py; data/korean/rules.csv; data/korean/rule_ordering.csv; scripts/mine_deterministic_rule_candidates.py; tests/test_rule_execution_plan.py; tests/test_mine_deterministic_rule_candidates.py; .github/workflows/test.yml.
- **Validation/tests:** Tests/Python 3.11–3.13, wheel and web PASS (run 45904119310); System Verify PASS (45904119391); Browser G2P PASS (45904119145); relevant diagnostics and research smoke PASS as recorded in the 2026-11-27 master handoff. Charsiu train/dev inference SKIPPED by policy (45904119457); multi-engine benchmark remained pending at the last check (45904119230).
- **Revisit when:** a rights-cleared and convention-reviewed teacher output set is available, or the owner changes the runtime contract.


## DEC-2026-010 — explicit empty rule sequences must not activate defaults

- **Date:** 2026-11-27
- **Status:** accepted and implemented; exact-head CI passed on PR #509.
- **Problem:** `rule_ids or default_rule_ids()` treated an explicitly supplied empty list as though no argument had been supplied, unexpectedly executing the full canonical rule sequence.
- **Decision:** only `rule_ids is None` selects the canonical default. An explicit sequence is preserved exactly, including `[]` (zero rules).
- **Implementation:** `ids = default_rule_ids() if rule_ids is None else tuple(rule_ids)`; regression test proves that input `낫` retains coda ㅅ and yields no rule traces when passed an empty list.
- **Validation:** Tests 45905259115 PASS; System Verify 45905259144 PASS; Master/research artifacts 45905259115 PASS.
- **Scope:** no phonological rule content/order or IPA/UA correspondence was changed.


## DEC-2026-011 — Report strict and dot-normalized Narrow metrics separately

- **Date:** 2026-12-01
- **Status:** DONE_VERIFIED; implementation and exact-head CI passed on code SHA 527a68f51097db6d18bb8d6e0e83694ca7499e13.
- **Context/problem:** v33 Narrow strict Exact/CER is heavily affected by syllable dots that are absent from both paired reference corpora. A single score hides the difference between boundary serialization and segmental correspondence.
- **Evidence:** v33 artifact 15527368259 from run 46723993899; recomputation on the same 2,702 UGTPHON and 998 SIGMORPHON primary records yields dot-normalized Exact 1,529/2,702 (56.5877%) and 591/998 (59.2184%), and CER 5.6562% and 6.7035%, respectively.
- **Options considered:** remove dots globally; replace strict scoring; retain strict score and add a separately labelled dot-only diagnostic.
- **Decision:** keep strict Exact/CER unchanged (NFC only, all symbols significant) and add a second primary-only diagnostic that removes literal dot only after NFC. It must use the same scored rows, same primary output, and same denominator. Tie bars, aspiration, diacritics, length, tone and IPA letter distinctions remain significant.
- **Consequences and trade-offs:** users can see serialization impact without losing the strict contract. Dot-normalized scores are not phonetic accuracy and cannot replace strict Exact/CER or be used as a release claim.
- **Affected files/rule IDs/runtimes:** scripts/benchmark_extended_ipa_ab.mjs; .github/workflows/narrow-exact-ipa-benchmark.yml; tests/benchmark_extended_ipa_ab.test.mjs; research serialization diagnostic and handoff.
- **Validation/tests:** dot-only normalization unit test PASS; schema-v6 workflow PASS; Narrow run 46736185951 PASS; System Verify run 46736200114 PASS (Python regression/data integrity, Browser 1,689/1,689, clean wheel). Multi-engine run 46736319338 remains BLOCKED with zero jobs.
- **Revisit when:** syllable boundaries are represented structurally in all consumers and a versioned serialization contract is agreed.


## DEC-2026-012 — Profile-isolated Narrow v36 IPA-to-Ukrainian target map

- **Date:** 2026-12-09
- **Status:** accepted as an authored project adaptation convention; not an independently validated Ukrainian target standard.
- **Context/problem:** the shared IPA target map did not provide a complete profile-specific correspondence layer for the actual Narrow v36 selected phones and explicitly exposed optional variants. A global rewrite would have changed Native/default behavior and mixed profile conventions.
- **Evidence:** repository-derived selected inventory in `src/korean_ukrainian/ipa.py`; 57 selected phones/sequences; separate 104-row Narrow registry (77 model-selected, 27 provisional); 59-base/21-modifier Browser parser; source references S087–S094 registered in both the target-layer source CSV and the master source register. These sources provide contextual literature, not an independently adjudicated Ukrainian target gold set.
- **Options considered:** rewrite shared/default IPA correspondences; render Narrow output from Hangul/graphemes in parallel; add a profile-isolated IPA→Ukrainian overlay with explicit provenance and fail-closed status.
- **Decision:** keep the IPA-first pipeline and add the versioned Narrow v36 overlay only for the exact profile ID `clippyfirst-korean-narrow-contextual-allophones-v36`, version 36, level `narrow`. All 57 selected items are covered: 28 by profile-specific override and 29 by inherited shared correspondences (12 direct/near-exact, 17 nearest/compositional). The overlay contains 104 unique keys, of which 77 are authored model-selected spellings and 27 are provisional optional candidates. Provisional entries remain withheld by default; unknown IPA, missing registry and mismatched profile metadata fail closed. Native/default maps are unchanged.
- **Aspiration notation:** retain an apostrophe immediately after the practical target consonant for explicitly mapped aspirated phones (including Narrow [kʰ tʰ pʰ t͡ɕʰ sʰ]); this is a project-specific transcription marker, not a claim about standard Ukrainian orthographic apostrophe semantics. Preserve original IPA and aspiration modifiers in the trace.
- **Consequences and trade-offs:** coverage and deterministic behavior can be tested, but nearest spellings may neutralize source features and are not accuracy labels. The production adapter allowlist remains empty; Narrow results stay research candidates. No universal or exhaustive mapping of arbitrary IPA strings is claimed.
- **Affected files/rule IDs/runtimes:** `data/korean/narrow_v36_ipa_target_overrides.csv`; `src/app/ipa_target_data.js`; `scripts/generate_ipa_target_data.py`; `src/app/engine_ipa.js`; `src/app/ipa_segments.js`; `src/korean_ukrainian/ipa_target_renderer.py`; Python and Browser target tests; target-layer documentation and source registers.
- **Validation/tests:** implementation commit `a05a120bc87287a7ee875b76392b2c1ea49b45d8`; System Verify [48395469289](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469289), Tests [48395469643](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469643), Narrow Exact/CER [48395469357](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469357), artifact generation [48395469278](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469278), and editorial review [48395469439](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48395469439) passed. Official NIKL metadata-only inventory was skipped by policy. These checks prove software behavior, not Ukrainian target accuracy.
- **Revisit when:** a Narrow profile version changes, a versioned Ukrainian target gold set is assembled, or qualified Korean/Ukrainian reviewers and reader evaluation justify a policy revision.


## DEC-2026-013 — Reconcile Narrow v36 registry count and active service contracts

- **Date:** 2026-12-13
- **Status:** accepted; supersedes earlier Narrow v36 inventory counts and stale service-contract summaries where they conflict with the current generated registry and runtime.
- **Context:** older decision records and architecture notes retain historical counts and mix morphology policies with IPA pronunciation profiles.
- **Evidence:** current `docs/methodology.md` records 111 Narrow v36 overlay mappings (83 model-selected, 28 provisional) and 29 inherited shared correspondences. The generated target-data check is `npm run check:ipa-target-data`. The current morphology contract has exactly Strict and Soft; Native broad and Narrow v36 are IPA profiles. The browser research path and practical g2pK path remain separate.
- **Decision:** use the current registry and generated-data validator as the count authority. Keep old counts in dated history, labelled as superseded. Describe Strict/Soft as morphology policies and Native/Narrow as IPA profiles. Do not treat historical Super-soft benchmark outputs as an active morphology mode.
- **Consequences:** historical benchmark reports remain interpretable without being mistaken for the current API contract.
- **Validation:** exact-head CI must pass `npm run check:ipa-target-data`, browser tests, Python regression tests and clean wheel installation.
- **Revisit when:** the Narrow v36 registry changes or the active morphology/profile contract is explicitly revised.


## DEC-2026-014 — Project acceptance of the Narrow v36 target adapter

- **Date:** 2026-12-13
- **Status:** accepted; supersedes the empty production-allowlist and external-review prerequisites recorded in DEC-2026-012 for the selected IPA→Ukrainian adapter.
- **Context:** DEC-2026-012 established the Narrow v36 correspondence overlay as an authored project convention, but older status summaries continued to treat external review and a separate target gold set as prerequisites for enabling its selected mappings. The project owner has confirmed that the adapter is accepted under the project's documented internal criteria.
- **Evidence:** the current Narrow v36 overlay contains 111 rows (83 `model-selected`, 28 `provisional`). Its selected inventory covers 57 IPA phones/sequences through 28 Narrow-specific overrides and 29 inherited shared correspondences. The exact profile key is `clippyfirst-korean-narrow-contextual-allophones-v36@36:narrow`. Python/Browser parity covers 36,811 IPA inputs; generated-data, trace, status, fail-closed, and exact-head regression gates are maintained in the repository.
- **Decision:** accept the selected Narrow v36 IPA→Ukrainian adapter under the project's internal criteria: traceable source/decision provenance, stable mapping IDs, explicit mapping statuses, finite selected-inventory coverage, selected/provisional separation, exact profile/version/level guard, generated-data integrity, Python/Browser parity, regression tests, and fail-closed handling. The selected inventory is accepted as an authored project convention under those criteria. No quantitative target-accuracy claim is made by this decision.
- **Acceptance boundary:** a separate Ukrainian reference set or external review is not required to implement, enable or accept the selected inventory. Such references are relevant only if the project chooses to publish quantitative target-accuracy results.
- **Consequences:** `target_compatible=true` describes the target adapter's coverage for the selected inventory. It does not change the source-phonology profile's `partial-research-only` status, make provisional rows accepted, or resolve unknown/diagnostic IPA. Native/default correspondences remain unchanged.
- **Affected files/runtimes:** `src/korean_ukrainian/ipa_profiles.py`, `src/korean_ukrainian/ipa_target_renderer.py`, `src/korean_ukrainian/pipeline.py`, `src/app/engine_ipa.js`, `src/app/extended_ipa.js`, `src/main.js`, Narrow target registry and Python/Browser regression suites.
- **Validation:** implementation head `c83264161c58c6eebf7099633de5fb3b9c79be9b`; exact-head Tests [49145679335](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49145679335), Verify [49145679367](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49145679367), and responsive review [49145679398](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49145679398) passed.
- **Revisit when:** the Narrow v36 registry/profile changes, the project elects to publish a quantitative target-accuracy result, or the authored Ukrainian correspondence convention is revised.


## DEC-2026-014 amendment — Narrow voiced affricate and fortition notation (2026-12-20)

- **Status:** accepted project-policy amendment; the original DEC-2026-014 acceptance boundary and source-profile status remain unchanged.
- **Supersession:** the [t͡ɕ] and [t͡ɕ͈] outputs in this amendment are superseded by DEC-2026-015; the voiced-affricate and stop/sibilant fortition decisions remain in force.
- **Context:** review of the Narrow [d͡ʑ] output found a practical target mismatch: the Narrow overlay selected `дзь` while the shared IPA target correspondence and established project convention use `дж`. The Narrow overlay also contradicted the canonical fortition convention by collapsing selected fortis phones to single consonants.
- **Decision:** use [d͡ʑ] → `дж` throughout the Narrow segment and vowel-sequence overrides. Preserve source place in IPA/trace and describe `дж` as a practical approximation, not phonetic identity. Represent selected Narrow fortis phones by doubling their chosen target: [k͈] → `кк`, [t͈] → `тт`, [p͈] → `пп`, [s͈] → `сс`, and [t͡ɕ͈] → `цьць` with matching longest-match vowel sequences (historical Narrow value, superseded by DEC-2026-015; the current output is `чч`). Optional [ɕ͈] and [ʃ͈] candidates use `ссь` and `шш` respectively, but remain provisional.
- **Boundary:** this is an authored practical-orthography policy. Doubling is not a claim that Korean fortisness is phonetic gemination. IPA modifiers and mapping provenance remain inspectable. Provisional candidates remain provisional; Native/default mappings and the source-phonology profile are not promoted or otherwise changed.
- **Affected files:** `data/korean/narrow_v36_ipa_target_overrides.csv`, generated `src/app/ipa_target_data.js`, `src/korean_ukrainian/ipa_target_renderer.py` (CSV-backed runtime), Browser adapter, methodology tables, and Python/Browser tests.
- **Validation required:** `npm run check:ipa-target-data`, full Browser test suite/build, Python regression/data-integrity tests, clean wheel install, and exact-head PR Verify/Pages Playwright checks.
- **Revisit when:** the project changes its practical fortition notation, the Narrow selected inventory changes, or independent Ukrainian target evaluation is commissioned.


## DEC-2026-015 — Unify alveolo-palatal affricate targets across all engines

- **Date:** 2026-12-20
- **Status:** accepted and implemented; exact-head CI passed and PR #597 was squash-merged as `63a72c52fc55051792e034856fabbf0b28f5ce84`.
- **Context:** the shared/default IPA adapter already rendered the tied alveolo-palatal affricate series as [t͡ɕ] → `ч`, [t͡ɕ͈] → `чч`, and [t͡ɕʰ] → `ч'`. Narrow v36 retained an older profile-specific [t͡ɕ] → `ць` choice and [t͡ɕ͈] → `цць`, so equivalent source phones produced different Ukrainian spellings depending on the engine/profile.
- **Decision:** all engines and target profiles must use one consistent practical target series: [t͡ɕ] → `ч`, [t͡ɕ͈] → `чч`, [t͡ɕʰ] → `ч'`. Narrow v36 retains its source-conditioned vowel sequence keys, but their Ukrainian outputs must preserve the same consonant base: [t͡ɕV] → `чV`, [t͡ɕ͈V] → `ччV`, and [t͡ɕʰV] → `ч'V` for selected sequences. The [ɯ] combinations remain provisional.
- **Boundary:** this is a project-wide practical-orthography consistency decision, not a claim that Ukrainian [t͡ʃ] and Korean [t͡ɕ] are phonetically identical. The original IPA, tie bar, fortis modifier, aspiration modifier, and mapping trace remain intact. Fortis doubling remains a project notation, not a claim of phonetic gemination.
- **Affected files/runtimes:** Narrow v36 source registry and generated Browser projection; Python and Browser IPA target tests; public methodology page; target-layer and Narrow correspondence documentation. The shared canonical/default mapping is unchanged because it already follows this policy.
- **Validation:** Verify [50683951126](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50683951126), Tests [50683951133](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50683951133), editorial review [50683951169](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50683951169), Browser G2P integration [50683951172](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50683951172), master artifacts [50683951248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50683951248), exhaustive register [50683951184](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50683951184), external UGTPHON [50683951125](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50683951125), paired Native/g2pk [50683951115](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50683951115), and optional g2pK [50683951263](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50683951263) all passed. NIKL metadata-only inventory was skipped by policy. Mainline Verify [50684247021](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50684247021), Tests [50684247146](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50684247146), Pages deployment/live smoke [50684247132](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50684247132), editorial review [50684247142](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50684247142), and master artifacts [50684247163](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/50684247163) also passed. Multi-engine IPA diagnostic remains separate from this target-only acceptance.
- **Revisit when:** the project explicitly changes the practical target policy or commissions independent Ukrainian target evaluation.


## DEC-2026-016 — Preserve aspiration in shared [sʰ] target output

- **Date:** 2026-12-21
- **Status:** accepted project practical-transcription convention; implementation and exact-head verification pending.
- **Context:** the Narrow v36 overlay already mapped [sʰ] to `с'`, while the shared/default IPA target registry mapped the same aspirated phone to plain `с`. That discarded the project's explicit aspiration cue in the shared path and made equivalent IPA phones depend on the selected adapter.
- **Decision:** map shared/default [sʰ] to `с'`, matching Narrow v36. The apostrophe immediately after `с` is the project's visual aspiration marker; it is not read as a separate `г` or `х`, and it is not claimed to be a standard Ukrainian orthographic aspiration mark. Keep the exact [sʰ] in IPA and trace. Keep [ɕʰ] profile-specific: shared/default `ш`, Narrow v36 `с'ь` with its explicit longest-match vowel sequences.
- **Affected files/runtimes:** `data/korean/ipa_target_overrides.csv`, generated `src/app/ipa_target_data.js`, Python CSV-backed IPA target renderer, Browser IPA target adapter, Python/Browser tests, public methodology and target-layer documentation.
- **Boundary:** this changes only the Ukrainian practical target correspondence for [sʰ]. It does not alter source Korean phonology, the Narrow v36 selected/provisional inventory, or the IPA representation. Fortis doubling remains a separate project convention.
- **Validation:** exact-head Python, Browser, generated-data, wheel, release-gate and rendered-review checks are required before marking this decision implementation-verified.
- **Revisit when:** the project revises its aspiration marker or an independently adjudicated Ukrainian target reference supports a different practical convention.
