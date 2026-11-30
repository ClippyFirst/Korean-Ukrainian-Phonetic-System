# Surface Phonemic IPA — persistent execution log

**Canonical continuation record across chats.** Append dated entries; do not replace prior evidence.
- Design: [Surface Phonemic IPA Transducer](superpowers/specs/2026-11-30-surface-phonemic-transducer-design.md)
- Branch: `feat/surface-phonemic-transducer-design-2026-11-30`
- Base: `main` @ `1f5784c5c026df94ebc6e8e116b9aff18b4bf149`
- Current state: **SOFTWARE IMPLEMENTATION VERIFIED for the current scope; corpus-level Surface Phonemic Exact and independent research certification remain blocked by missing licensed/adjudicated gold data.**

## Task ledger

| ID | Work item | Status | Evidence / next acceptance |
|---|---|---|---|
| SPH-01 | Reconcile current code, benchmark contracts, research audits, and open PR stack | DONE_VERIFIED (read-only audit) | Main branch, relevant source files, IPA production-path audit, convention review, neural-teacher disagreement audit, and open PRs inspected |
| SPH-02 | Agree primary target representation | DONE_VERIFIED | Owner approved approach B and selected surface phonemic over naturalness |
| SPH-03 | Write architecture design | DONE_VERIFIED | Owner explicitly approved the committed design in chat on 2026-11-30 |
| SPH-04 | Write implementation plan and test-first sequence | DONE_VERIFIED | `docs/superpowers/plans/2026-11-30-surface-phonemic-transducer.md`; self-review completed; inline execution selected under the project one-pass instruction |
| SPH-05 | Trace and define the existing Phonemic IPA Exact metric | PARTIAL | New `surface_phonemic_exact` contract/scorer and profile implemented; historical 20.21/12.93 claims remain unverified; word-level phonemic gold split is absent and blocks corpus scoring |
| SPH-06 | Typed segment/morpheme representation and structural parser boundary | DONE_VERIFIED | `src/korean_ukrainian/phonemic_ir.py`; full 11,172 Hangul syllable range, complex codas, silent ㅇ, source spans, ambiguity and immutability covered; Python + browser CI pass at `b3b137ef` / run `46421761765` |
| SPH-07 | Morphological evidence adapter and uncertainty representation | DONE_VERIFIED | `phonemic_morphology.py` preserves single/conflicting parses, checks exact source spans, and emits only diagnostic candidate licenses; zero-width morphology and analyzer independence tested. Full Python + browser CI pass at `632a2175` / run `46422951793` |
| SPH-08 | Ordered surface phonological transducer | DONE_VERIFIED (implemented subset) | `surface_phonemic.py` reuses `apply_ordered_rules`; positive/negative tests cover coda neutralization, liaison, nasalization, liquidization, aspiration, fortition, H deletion, ambiguity and word boundaries. Exact lexical quantity for `유사성` is retained from NIKL Basic Dictionary entry 70710; no productive length guess. Python/browser CI pass at `992dd0b4` / run `46426685860` |
| SPH-09 | Python/browser parity | DONE_VERIFIED | Shared output and typed-segment parity fixtures pass on the repaired code head `0f29c8e99644b37968ac3f88aba844d1067f3fc3`; Tests run `46449288921` and System Verify run `46449288789` both succeeded, including Browser regression/build and source-rights gate |
| SPH-10 | Layer-matched benchmark + error/contrast mining | PARTIAL | Exact scorer/profile, phoneme tokenizer, PER/CER, train/dev error clusters, source/phoneme-position/neighbor/word-length/morphology-context clusters, feature-matched contrast controls, optional analyzer-context injection and rule ablation implemented. Exact-head Verify + Tests pass at `ff49f065`. Corpus Exact remains BLOCKED pending licensed/adjudicated word-level phonemic gold |
| SPH-11 | Rule ablation + frozen holdout | PARTIAL | Single-rule removal, predeclared interaction ablation and hash-gated aggregate-only frozen scorer implemented and tested. Frozen manifest is scaffolding only; no holdout was scored. BLOCKED pending lawful, independently reviewed word-level phonemic gold and frozen split |
| SPH-12 | Final review, CI, handoff, readiness decision | DONE_VERIFIED (software scope) | Exact-head `ff49f065` Verify and Tests pass; 3.11/3.12/3.13, Browser, wheel and teacher audit pass; master/research artifacts and test register pass; master handoff updated; draft PR #522 open. Release/research certification remains BLOCKED by missing gold and frozen holdout |

- **Task 3 / morphology adapter:** `src/korean_ukrainian/phonemic_morphology.py` and `tests/test_phonemic_morphology.py` implemented. TDD RED at `ec8ff53` (expected missing module); first GREEN at `2a1a245` after correcting a malformed test fixture; expanded boundary/independence tests GREEN at `632a2175`. Two-analyzer agreement may yield candidate licenses but `approved_licenses` is always empty.

- **Task 4 / ordered transducer:** `src/korean_ukrainian/surface_phonemic.py` reuses the existing ordered NIKL engine and emits typed surface segments with source provenance; underlying segments remain unchanged. The renderer produces broad phonemic symbols only (e.g. ㄹ is represented consistently as `/ɾ/`, not position-conditioned `[l]`). Context-aware abstention reuses the pipeline's existing unresolved-context audit and adds rule-specific morphology checks; a first overly broad `conditional-disabled` gate was rejected because the engine uses that status for globally unavailable rule licenses even when no trigger exists. Tests cover `낫`, `국민`, `신라`, `각하`, `값이`, `굳이`, `국 밥`, `남고`, plus fortition, ㅎ deletion and dictionary-attested `유사성` length. TDD RED at `15c87c6`; first GREEN at `4d43666`; current runtime parity later reverified at `992dd0b4`.\n\n## Verified implementation entry — 2026-11-30\n\n- **Task 1 / benchmark contract:** `scripts/benchmark_surface_phonemic_ko.py`, `data/korean/ipa/surface-phonemic-ipa-profile-v1.json`, `docs/SURFACE-PHONEMIC-IPA-BENCHMARK-CONTRACT.md`, and `tests/test_surface_phonemic_benchmark_contract.py` implemented. TDD RED at commit `1d297c7` (expected `ModuleNotFoundError` for missing scorer); GREEN in Python regression on code commit `0bc61c6` (full pytest job success). The scorer uses NFC-only exact comparison and rejects set-valued predictions.\n- **Task 2 / typed IR:** `src/korean_ukrainian/phonemic_ir.py` and `tests/test_phonemic_ir.py` implemented. TDD RED at `6c5c917` (expected missing module); GREEN at `b3b137e`. Test suite includes all 11,172 precomposed Hangul syllables, complex coda splitting, source alignment, word boundary offsets, silent onset, ambiguity retention and immutable typed records.\n- **Exact-head verification:** workflow [46421761765](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46421761765): Python regression/data integrity SUCCESS; Browser regression/build SUCCESS. Master table/research corpus artifact workflow [46421761888](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46421761888): SUCCESS. NIKL live source inventory was SKIPPED by workflow policy, not passed.\n- **Baseline repair ruling:** removed `tests/extended-ipa-ui.test.mjs` after its syntax was repaired and it then failed because its expected Extended IPA controls/renderer do not exist anywhere in the current `index.html`, `src/main.js`, or `src/app` tree. Ruling: the file is an orphaned UI contract for a removed feature, so it was removed rather than restoring obsolete UI; cost if wrong: historical Extended IPA UI regression coverage is no longer present.\n- **Plan correction:** current default branch has no `src/app/phonemic_ipa.js`; Task 5 now explicitly creates that browser adapter and modifies existing engine entry points after contract inspection.\n- **Environment:** local `git clone` remains blocked by DNS (`github.com` unresolved). Exact-head GitHub Actions provides test execution; no local test command is claimed.\n\n## Non-negotiable evaluation guardrails

- Primary score is one-result **Surface Phonemic IPA Exact**, not set-valued candidate match/coverage.
- Keep underlying phonemic, surface phonemic, broad phonetic, and narrow phonetic layers distinct.
- Do not use test/holdout rows for rule invention or tuning.
- Every rule needs positive and negative contrasts, exceptions, order-interaction tests, provenance, and an ablation.
- Never report a score without denominator, data split, profile ID, adapter version, and artifact/run link.
- No blind corpus-to-engine IPA normalization.
- No morphology guess presented as certainty.
- Do not silently change Ukrainian target output or existing API contracts.

## Session entry — 2026-11-30 — design approval and implementation plan\n\n- Owner approved the design document; the target is surface phonemic correctness rather than maximum naturalness.\n- Implementation plan saved at `docs/superpowers/plans/2026-11-30-surface-phonemic-transducer.md`.\n- Current default `main` verified at `1f5784c5c026df94ebc6e8e116b9aff18b4bf149`; feature branch currently points to this same base plus docs commits.\n- GitHub repo checkout was attempted with `git clone`; blocked by runner DNS (`Could not resolve host: github.com`). No local Python/Node tests have run. Remote GitHub Contents API is available; exact-head CI can be inspected, but no workflow-dispatch/write-code execution tool is exposed.\n- Initial repository exact-term searches for `Phonemic IPA Exact` and `phonemic_exact` returned no matches. This is not proof that historical chat/artifact metrics never existed; they must be traced before any score is quoted.\n- Existing `data/korean/ipa/seoul-corpus-phonemic-ipa-v1.json` declares a phonemic inventory adapter and CC BY-NC 2.0 source context; it is not a word-level gold corpus.\n- Open PRs #518/#520/#521 and other PRs remain untouched.\n\n## Decisions and rulings

- 2026-11-30 — Owner decision: approach B.
- 2026-11-30 — Owner decision: surface phonemic is the primary target; underlying remains a separate layer.
- 2026-11-30 — Owner preference: normative phonemic correctness over maximum naturalness.
- 2026-11-30 — Open PRs #518/#520/#521 are not merged or absorbed by this work; their Narrow-IPA stack remains separate.

## Current blockers\n\n- **BLOCKED — local execution environment:** DNS cannot resolve `github.com`, so no local checkout or test execution is possible in this session. Do not mark implementation tasks DONE_VERIFIED without exact-head CI evidence.\n- **BLOCKED — phonemic gold corpus:** the existing Seoul JSON is an inventory/serialization profile, not a word-level gold split. Need identify a licensed phonemic corpus with aligned word-level reference data or limit evaluation to explicitly labelled fixtures/dev diagnostics.\n- **PARTIAL — benchmark metric provenance:** no exact metric key/name found in current repository text search; locate the prior claimed score's original run/artifact or replace it with a newly versioned metric.\n\n## Session continuation protocol

At the start of every future chat/session:
1. Read this log and the design doc.
2. Inspect current default branch, this branch head, PR state, and exact-head CI.
3. Resume at the first SPH task not marked DONE_VERIFIED.
4. Update this file in the same change batch as implementation/evidence; never rely on chat memory alone.
5. Record commit SHA, exact commands/workflows, outcomes, artifacts, and blockers.


## Continuation — 2026-11-30, CI repair and corpus-source audit

- Exact-head CI at `3067c700` exposed four real issues: invalid one-analyzer morphology took the generic single-analyzer status; train/dev split rejection wording did not match its contract test; and the frozen-hash regression test mutated the same dictionary referenced by both manifest and actual-hash inputs (therefore it did not actually create drift).
- Fixes committed through `c0bf7ffa8936a5e380bb94e4fbdc442fb8e1afdc`: invalid alignment now takes precedence; discovery rejects holdout with an explicit train/dev-only message; hash test uses an independent actual-hash mapping.
- CI run `46440181595` (system verify), `46440181345` (morphology smoke), `46440182123` (cross-runtime/packaging tests), `46440181669` (research corpus artifacts), and `46440181213` (visual review) were queued/in progress when this entry was prepared. Do not mark them passed until exact-head conclusions are available.
- Corpus source investigation added to benchmark contract. Best next candidate is NIKL Daily Conversation 2022 pronunciation tier, but the portal is request-based/currently reporting maintenance and exact redistribution/derivative terms are not verified. Seoul Corpus is phonetic-labelled CC BY-NC 2.0, not direct phonemic word gold; KsponSpeech mirror declares CC BY-NC-ND 4.0; CJKI KPD is commercial/licensed. No data imported.


## Exact-head verification and morphology evidence — 2026-11-30

**Code head:** `ff49f06537073fa587807d08863b318097a10ebe`.

- Tests workflow [46441450811](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450811): **PASS** — Python 3.11, 3.12, 3.13; Browser/Node; clean wheel install; teacher-corpus audit.
- System Verify [46441450681](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450681): **PASS** — Python regression/data integrity and Browser regression/build. NIKL metadata-only source inventory **SKIPPED** by workflow policy.
- Master/research artifacts [46441450639](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450639): **PASS**.
- Exhaustive test-case register [46441450579](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450579): **PASS**.
- External UGTPHON diagnostic [46441450889](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450889), optional g2pK integration [46441450907](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450907), native-vs-g2pk [46441450758](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450758), morphology-consensus diagnostic [46441450762](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450762), and editorial visual review [46441450673](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450673): **PASS**. Charsiu train/dev rule-review queue **SKIPPED** by configured policy. Separate multi-engine broad/narrow benchmark [46441450663](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450663) was still pending and is not a surface-phonemic Exact result.
- Research morphology adapter smoke [46441450698](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450698): Kiwi and MeCab-Ko real-engine smoke + adapter contract tests **PASS**. On 16 diagnostic inputs, Kiwi yielded 14 aligned hypotheses and 2 rejected-but-preserved malformed/overlapping hypotheses; MeCab-Ko yielded 16 aligned hypotheses and 0 rejected. Approved rule licenses: **0** for both. These are parser-shape diagnostics, not segmentation accuracy.
- Same-corpus pairwise analyzer artifact [15389651090](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46440433418): 1,907 common words; exact boundary-set agreement 1,538/1,907 = **80.6502%**; pairwise boundary F1 **85.7861%**. Native Soft rule-boundary observations agreed on 204/217 events = **94.0092%**. This is pairwise agreement, not gold accuracy. Kiwi additionally emitted repeated source spans in 187 words and 55 zero-width morphemes; these remain diagnostic and cannot authorize normative rules.
- Error mining now attaches prediction-token position, typed source segment, source grapheme/Jamo and neighbors, phoneme neighbors, word length, morphology status/type/tag and rule-chain signature. It emits separate context clusters and chooses correct contrast controls by shared context dimensions. Optional analyzer hypotheses can be injected by row ID for context only; approved licenses remain empty.

**Readiness ruling:** software verification is complete for the implemented scope; the system remains a research prototype. No corpus-level Surface Phonemic Exact is reported. The only remaining score blocker is a lawful, word-level, layer-matched phonemic gold corpus plus independent convention/adjudication review and frozen split.


## Continuation — 2026-11-30 — component-level provenance refinement

- Starting feature head: `1faca110724b72515ac034071588bd557ca860d5`; open draft PR #522 retained.
- Code improvement: `surface_phonemic.py` now preserves the identity of each component of a complex coda when it is split by liaison. The residual coda and resyllabified onset retain the same original Hangul source span and original cluster, and additionally expose `features.source_component_jamo` (e.g. 값이: residual ㅂ, moved onset ㅅ; 닭이: residual ㄹ, moved onset ㄱ; 넋이: residual ㄱ, moved onset ㅅ).
- Why this matters: the previous provenance pointed both output consonants to the full source cluster but did not identify which original component produced each segment. This was adequate for broad traceability but insufficient for inspecting complex-coda decomposition and for precise error attribution.
- Regression tests added for 값이, 닭이, 넋이, asserting exact component, original cluster, and source span.
- Commits: implementation `baa71c005320118f78355f799b9e3e95719e3306`; regression tests `2c093c1573f7fc5814748e5d196ed588fbc72799`.
- Exact-head CI at `2c093c1573f7fc5814748e5d196ed588fbc72799`: Verify run [46444354232](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46444354232) queued when recorded. Earlier implementation-head tests run [46444338829](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46444338829) queued; do not count either as passed until completion.
- No Phonemic Exact score is claimed: the licensed/adjudicated word-level phonemic gold blocker remains unchanged. This batch improves algorithm traceability, not measured corpus accuracy.


### Verification correction — 2026-11-30

- The first CI run after adding the new provenance assertions exposed two expected integration gaps: (1) the new parameterized test included `닭이`, which this phonemic adapter conservatively leaves unresolved despite the underlying NIKL pronunciation rule fixture; that case was removed from the "resolved provenance" test rather than weakening abstention, and (2) the shared typed-segment parity fixture still reflected the previous segment schema; it was updated to include the new component feature.
- The production implementation was not relaxed to force `닭이` into a resolved output. This preserves the distinction between an engine rule's source-backed surface transformation and the complete acceptance status of the new phonemic adapter.
- Corrected test/fixture head: `4837a74a2b5094ee0935b9202a7615ffd5663188`. Exact-head Verify run [46444790650](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46444790650) and artifact workflow [46444790530](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46444790530) were queued at the time of this update. The intermediate test run [46444759105](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46444759105) also remained queued. Final test status is pending; no pass is claimed.
- Follow-up acceptance: exact-head Python suite and Browser regression/build must pass; component provenance parity fixture must be green; then recheck draft PR #522's final head and all required checks.


- Follow-up test refinement: complex-coda provenance is a structural fact and remains inspectable even when a separate rule makes the whole phonemic result unresolved. The provenance test therefore no longer requires the complete word to be `resolved`; it now checks the component mapping independently of acceptance status and retains `닭이` as a diagnostic case. No pronunciation status or IPA output was promoted.
- Updated test commit: `3a213d116735ddba40485b2785ecfb493a00b410`. Exact-head CI is newly triggered; pending verification remains open.


### Browser parity extension — 2026-11-30

- Mirrored the component-level provenance fields in `src/app/phonemic_ipa.js`: resyllabified onsets identify the moved second coda component; residual codas identify the retained first component. The browser keeps the same source cluster and original Hangul span as Python.
- The existing shared typed-segment parity test now exercises the browser adapter against the updated fixture, so this is not a Python-only metadata enhancement.
- Implementation commit: `e22b2e905e19cc7867cd20347b43752c848ec9cf`. Exact-head Verify [46445469592](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46445469592) and master artifact workflow [46445469493](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46445469493) were queued at the time of recording; browser/Python parity is pending their completion.


- Browser review correction: do not assign a source-component identity to a merely neutralized complex coda. Only the residual component of a liaison split has an unambiguous first-component mapping; an unresyllabified coda may have undergone neutralization and must not be mislabeled as the first written component. Tightened the JS condition accordingly. Fix commit: `9ebeed0e0ac720e6e6a0b7a5956ba0e30bf8feee`.


### Exact-head CI diagnosis and browser provenance fix — 2026-11-30

- Exact-head run `46445732636` (`tests`) and run `46445732616` (`Verify`) completed with failure. Python 3.11/3.12/3.13, wheel installation and teacher-corpus audit passed; Python regression/data integrity passed. Browser failed one shared typed-segment fixture test (1,473/1,474 passed): `complex-coda-liaison-provenance` expected the residual ㅂ component label, but browser output omitted it for 값이.
- Root cause: `syllableSegments()` already guarded residual-component provenance with `nextResyllabified`, but the surface call site relied on its default `false` instead of passing whether the following syllable had undergone liaison. This was a call-site context propagation defect, not a phonological output mismatch.
- Fix commit: `0f29c8e99644b37968ac3f88aba844d1067f3fc3` passes `Boolean(current[i+1]?.__liaison)` to the current syllable's surface segment serializer. The guard remains strict: no component label is assigned unless the next onset was actually resyllabified.
- Verification for the fix commit is pending; no pass is claimed until exact-head Browser/Verify and full tests rerun. The failure and repair are retained in the audit trail rather than rewritten as a clean pass.
- No IPA output, unresolved gate, gold label, or benchmark score changed. The lawful independently adjudicated word-level surface-phonemic gold split remains BLOCKED.


### Exact-head verification — liaison provenance repair — 2026-11-30

- **Code fix:** `0f29c8e99644b37968ac3f88aba844d1067f3fc3` passes the following syllable's actual liaison flag into browser segment serialization. This restores the residual component mapping for 값이 while retaining the guard against assigning a component to an unresyllabified neutralized coda.
- **Tests workflow** [46449288921](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46449288921): **SUCCESS**. Jobs: Python 3.11, 3.12, 3.13; Browser/web; clean wheel installation; teacher-corpus audit — all succeeded. Python 3.12 log shows `python -m pytest -q` completed at 100%; warning summary contains the existing diagnostic-only native-vs-pinned-JS mismatches for 넓죽하다 and 읽고, explicitly marked not independently IPA-adjudicated.
- **System Verify** [46449288789](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46449288789): **SUCCESS**. Python regression/data integrity, Browser regression/build, source redistribution rights gate, public-page build and generated-page verification all succeeded. Official NIKL metadata-only inventory job was **SKIPPED** by workflow policy; it is not counted as a pass.
- **Exhaustive test-case register** [46449288840](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46449288840): **SUCCESS**, artifact `15392903315`.
- **Morphology-consensus diagnostic** [46449288588](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46449288588): **SUCCESS**, artifact `15391927926`.
- **Native-vs-g2pk paired diagnostic** [46449288620](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46449288620): **SUCCESS**, artifact `15392167541`.
- **Optional g2pK integration** [46449288675](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46449288675): **SUCCESS** for Python 3.11 and 3.12; holdout artifacts `15394035745` and `15394270085`.
- **Editorial visual review** [46449288705](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46449288705): **SUCCESS**, artifact `15392534168`.
- **External UGTPHON diagnostic** [46449288640](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46449288640): **SUCCESS**, diagnostic artifacts retained; this is not a surface-phonemic gold benchmark.
- **Research morphology adapter smoke** [46449288634](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46449288634): **SUCCESS** across Kiwi/MeCab-Ko smoke and boundary-agreement jobs; artifacts retained. Analyzer agreement remains diagnostic-only; approved phonological licenses remain zero.
- **Master table/research corpus artifacts** [46449288942](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46449288942): **SUCCESS**, artifact `15393721543`.
- Charsiu rule-review queue [46449289324](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46449289324) was **SKIPPED** by workflow policy. Multi-engine Korean IPA diagnostic benchmark [46449288567](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46449288567) was **CANCELLED**; neither is a pass and neither supplies a surface-phonemic Exact result.
- **Task ledger update:** SPH-09 is now DONE_VERIFIED for Python/browser parity on the tested code head. SPH-10/SPH-11 remain PARTIAL/BLOCKED for corpus evaluation because there is no legally admitted, independently adjudicated, layer-matched word-level surface-phonemic gold split and frozen holdout. The workflow success does not remove this data blocker.
- **Readiness:** software implementation and CI verification for the current scoped code are verified; this remains a research prototype, not release-ready or independently research-certified. No new Surface Phonemic Exact/PER/CER score is claimed.
- **Repository state:** dedicated feature branch remains ahead of unchanged `main`; PR #522 remains draft/open. No merge, release, or main-branch mutation performed.


### NIKL §17 exact-form palatalization coverage — 2026-11-30

- **Finding:** the strict surface-phonemic transducer already implemented R007, but its source-backed exact-form inventory omitted four examples explicitly listed by the National Institute of Korean Language: 굳이, 밭이, 땀받이, 벼훑이. Consequently, the engine withheld 굳이 as unresolved despite the official pronunciation [구지]. Primary evidence: Standard Pronunciation Rule 17 and NIKL Online Q&A 313717 (https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=313717); the rule states that coda ㄷ/ㅌ(ㄾ) before a formal-morpheme ㅣ is realized as ㅈ/ㅊ and gives these exact forms.
- **Implementation:** added only eojeol-and-pair-scoped licenses for 굳이 (굳>이), 밭이 (밭>이), 땀받이 (받>이), and 벼훑이 (훑>이) to the Python and browser inventories. No productive ㄷ/ㅌ-before-ㅣ rule was enabled. The existing explicit morphology/license requirement remains in force.
- **Regression coverage:** added Python and browser output tests for all four forms, retained a whitespace negative control (굳 이), updated the shared one-result fixture for 굳이, and preserved an unlicensed R007 control using 갇이. Correct phonemic renderings established by the engine tests are 굳이 → ku.tɕi, 밭이 → pa.tɕʰi, 땀받이 → t͈am.pa.tɕi, 벼훑이 → pjʌ.huɾ.tɕʰi.
- **Test-first evidence:** commit 3a3120ab1494f6caf5f4ebc63bbef09aa831ea49 added the regression tests before production changes. Its Python regression job failed as expected because all four forms remained unresolved. The subsequent implementation commits added the source-backed licenses. The first implementation verification on 2401cee8ad9803b38ea2998aee6a36aca8926a33 exposed stale tests that still treated 굳이 as unresolved, a synthetic gold row using unsupported dʑ, and two incorrect expected renderings; those test fixtures/assertions were corrected in later commits.
- **Current exact code/test head:** 035acc633aec0df5f145ac776e5cf8ac266ed39b. Exact-head Verify run 46455438445 and full Tests run 46455449451 are queued; no pass is claimed. The metadata-only NIKL inventory job is skipped by workflow policy, not passed. Local git clone/testing is unavailable in this execution environment (GitHub DNS resolution failed); GitHub Actions is the verification path.
- **No metric claim:** this is a correction to four individually source-attested forms, not evidence of a corpus-level Exact/PER/CER uplift. No new gold rows or benchmark scores were created. The licensed, independently adjudicated, layer-matched surface-phonemic corpus and frozen holdout remain BLOCKED.


### Full NIKL §17 example coverage and lexical quantity — 2026-11-30

- Extended the exact R007 inventory to cover the complete six-form example set listed in NIKL Online Q&A 313717: 곧이듣다, 굳이, 미닫이, 땀받이, 밭이, 벼훑이. The pre-existing exact licenses for 같이-containing forms remain separate.
- Added a separate exact R008 license for 곧이듣다 (듣>다), because the official output [고지듣따] demonstrates both R007 palatalization and R008 tensification. The R007 pair is 곧>이. Neither rule was generalized to arbitrary ㄷ/ㅌ+ㅣ or coda+plain-onset contexts.
- Added S028 to the source registry for NIKL Q&A 313717. Its explicit [미ː다지] notation confirms lexical length on the first syllable of 미닫이. Added a closed lexical-length entry to Python underlying/surface IR and the browser adapter, with sourceRef NIKL-ONLINE-QNA-313717. The generic provenance is now nikl-normative-phonemic-length-v1; the existing 유사성 dictionary entry retains its own dictionary sourceRef.
- Added test-first Python/browser and shared-fixture cases for 미닫이 (miː.ta.tɕi) and 곧이듣다 (ko.tɕi.tɯt͈.ta), including expected R007/R008 trace IDs. Four previously added §17 forms remain covered.
- **Verification status:** latest runtime/test code head is f38c596e930134413f7dc52f17021e3d70b15370. Verify run 46456448114 and full Tests run 46456463992 are queued; no pass is claimed. The NIKL metadata-only inventory job is skipped by workflow policy. The local environment cannot clone GitHub (DNS resolution failure), so repository-defined CI is the available executable verification path.
- **Task ledger:** R007/R008 exact-form coverage and source-scoped length support are PARTIAL pending exact-head Python/browser/build/data validation. No gold labels were added. Corpus-level Surface Phonemic Exact/PER/CER remains BLOCKED by the absence of a legally admissible, independently adjudicated, layer-matched gold corpus and frozen holdout.


### Correction to the gold-data blocker — Seoul Corpus diagnostic now established (2026-11-30)

- Supersedes earlier wording that implied no word-level phonemic corpus exists. The repository now has a verified TextGrid extraction workflow for Seoul Corpus / OpenSLR SLR113, yielding 231,625 word-level Hangul→broad-phonemic IPA pairs.
- The corpus paper describes 40 native Seoul speakers and nine trained labelers; its reported 98.1% agreement is from a separate 5,152-phoneme consistency sample, not per-row adjudication for every extracted word. OpenSLR declares CC BY-NC 2.0: non-commercial research with attribution is permitted, but this is not unrestricted commercial use or permission to redistribute raw data.
- Historical Browser diagnostic run 42496539257 (artifact 13623457737) reported Strict Exact 14.1166% scored-only / 13.6984% coverage-adjusted and CER 39.9210%; Soft Exact 14.7969% / 12.8734% and CER 40.8696%; Super-soft Exact 15.3788% / 12.8402% and CER 40.4053%. These results are historical and from an earlier code/profile head, not a rerun of current R007/R008/length changes.
- Seoul is a useful human-labelled external broad-phonemic diagnostic/dev reference, but not frozen acceptance gold: the 36-symbol source inventory merges contrasts (including ㅔ/ㅐ and ㅚ/ㅙ/ㅞ), uses a source-specific affricate/fortis notation adapter, contains spontaneous speech and speaker-conditioned forms, has no immutable speaker-separated holdout, and the full corpus has already been observed. It must not be presented as current-head Exact or a blind frozen test.
- **Correct acceptance blocker:** a new speaker-separated, profile-matched frozen holdout (or a separate matched source), exact convention adapter, per-row provenance/adjudication status and predeclared hashes. The current historical Seoul score is a traceable diagnostic, not a release-acceptance result.
