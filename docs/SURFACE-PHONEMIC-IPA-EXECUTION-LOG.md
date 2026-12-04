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


### Evidence clarification — Seoul SLR113 phonemic reference and typed length parity — 2026-11-30

- **Correction to earlier blocker wording:** a human-labelled, word-level broad-phonemic diagnostic reference does exist. Seoul Corpus / OpenSLR SLR113 yields 231,625 Hangul `pWord.ortho.` → `phoneme` IPA pairs through the versioned 36-symbol Table 3 adapter. The 2015 corpus paper describes 40 native Seoul speakers, nine trained human labelers who manually corrected the phoneme labels, and 98.1% inter-labeler agreement on a separate 5,152-phoneme/eight-minute consistency sample. That agreement statistic is not a per-row adjudication record for every corpus token.
- SLR113 is licensed **CC BY-NC 2.0**. The workflow keeps the label archive and pair files temporary and uploads aggregate metadata/metrics only. The source profile is broad phonemic, spontaneous phrasal-word speech, not narrow phonetic gold.
- Historical full-corpus Browser run [42496539257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257), artifact [13623457737](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257/artifacts/13623457737), reported Strict 14.1166% scored-only Exact / 13.6984% coverage-adjusted Exact / 39.9210% CER; Soft 14.7969% / 12.8734% / 40.8696%; Super-soft 15.3788% / 12.8402% / 40.4053%. These are historical diagnostic metrics from an earlier code head, not current-head acceptance scores.
- The corpus Table 3 merges categories that the project profile may distinguish (e.g. ㅐ/ㅔ and ㅚ/ㅙ/ㅞ), and the full corpus has already been benchmarked. It cannot now be represented as a blind frozen holdout. Disposition: **DONE_VERIFIED as an external broad-phonemic diagnostic reference; BLOCKED as an acceptance-grade frozen, profile-harmonized holdout**. No blind normalization, retuning, or current-head score is claimed.
- The benchmark report was corrected in commits `a539cb8d09461dc37c716d2b44aab0e550fc349c` and `13b3091ab9db6390403ef4794d2b0910873811b6` to supersede the older “no word-level reference exists” wording and distinguish diagnostic Exact from frozen acceptance Exact.
- **Typed length representation:** browser segments now keep the base vowel in `symbol` (e.g. `ju`) and carry length/source in typed `features`; the renderer adds `ː`. The test-first Browser failure was [46454315711](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46454315711) (web job failed on `juː` vs `ju` in the segment symbol); the fix commit is `1d9b7fee145849b3c95c360152b91bf2cdcf5570`. Browser regression/build [46454618991](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46454618991) and web tests [46454619078](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46454619078) passed. The Python suite on that intermediate head failed on stale R007 expected cases; those cases and IPA fixtures were corrected in the later six-example NIKL §17 continuation. The lexical-length assertion itself was not among the failures.
- Current code/test head remains the NIKL §17 + R008 + lexical-length implementation `f38c596e930134413f7dc52f17021e3d70b15370`. Exact-head Verify [46456448114](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46456448114), full Tests [46456463992](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46456463992), and documentation-head checks [46456912099](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46456912099) were queued at last inspection; they are not passes. NIKL metadata-only inventory is skipped by workflow policy.
- **Updated task ledger:** R007/R008 exact-form and source-scoped lexical-length implementation remains PARTIAL pending exact-head CI. Seoul broad-phonemic diagnostic reference is DONE_VERIFIED (historical run); frozen profile-matched holdout remains BLOCKED. No new gold rows or current-head Exact/PER/CER score were created.


### Super-soft mode clarified + NIKL R007 test repair (2026-11-30)

- Correct product-mode contract: Strict uses exact/source-backed contextual rules; Soft is the opt-in low-confidence morphology heuristic path; Super-soft is the distinct grapheme-only IPA fallback and deliberately does not infer contextual phonology. Do not conflate Super-soft with Soft or with the separate Surface Phonemic IPA research API.
- Super-soft must be evaluated as a high-coverage practical fallback: report candidate-output availability, source-resolved coverage, heuristic/fallback share, and Ukrainian target availability separately. Candidate availability is not pronunciation accuracy. Historical Seoul mode figures are not current-head results.
- Exact-head CI on prior head 61e723de exposed stale test expectations: the test treated normative 밭이, 굳이 as unlicensed after exact NIKL §17 entries had been added; the new 곧이듣다 expected syllabification also placed the fortis onset in the wrong syllable. Corrected the nonce/unlicensed controls to 낟이 and 훑이, and corrected 곧이듣다 to ko.tɕi.tɯt.t͈a.
- Added standalone 같이 as a separate exact R007 license, grounded in NIKL Online Q&A 327454 (2026-02-19: adverb/particle 같이 [가치]); registered source S029. Python and browser inventories plus regression tests now include 같이 → ka.tɕʰi.
- Latest code/data/test head: 6a01198e4107850ce0b16afedfc739dccdac0599. Exact-head Verify run 46463203594 and full Tests run 46463203525 were queued at last inspection. No pass is claimed yet.


### Super-soft span-fallback refactor rejected and reverted (2026-11-30)

- A temporary refactor interpreted the target-layer document's typed fallback paragraph as the definition of the user-facing Super-soft mode. That was incorrect: the main system guide, current UI contract and exhaustive tests define **Soft** as strict rules plus morphology/practical heuristics and typed fallback, while **Super-soft** is a separate global grapheme-only IPA candidate mode.
- The temporary strict-preserving span-fallback refactor was reverted. Current runtime and tests again preserve the approved Super-soft contract: every Hangul syllable is decomposed into onset/nucleus/coda and mapped through the grapheme→IPA→Ukrainian pipeline without contextual assimilation, palatalization, liaison or fortition.
- Corrected docs/ukrainian-target-layer.md: its typed fallback paragraph now describes the Browser Soft candidate path; legacy trace status super-soft-orthographic-fallback is not the user-facing Super-soft mode.
- No Super-soft profile v2 is shipped. Current profile remains browser-super-soft-grapheme-ipa-v1. The temporary v2 code and tests were reverted before acceptance; do not report them as current behavior.
- This clarification preserves the user's explicit distinction and the historical benchmark: 100% output availability is the Super-soft objective; source-resolved Exact/CER must be reported separately and is not the mode's coverage target.


### Seoul three-mode benchmark — global grapheme-only Super-soft baseline (run 46463496351, commit c184085661c482bb52afc8f6599e2ebe31458060)

- The label archive was successfully downloaded and parsed; archive SHA-256: 63c3f8ffa6976307a732689d6c5be7b2db4ec20f14bf276faf98c886add0d24b. Surface pairs: 231,626; phonemic IPA pairs: 231,625. No audio was downloaded or used; no corpus rows were committed.
- Global grapheme-only Super-soft v1: candidate availability 100%; source-resolved surface coverage 3.7802% (8,756/231,626); typed fallback 222,870. Exact 58.0402% scored-only / 2.1941% coverage-adjusted; CER 23.2167% scored-only / 97.4408% with abstentions as deletions. The tiny scored subset is not a useful accuracy summary; the mode's purpose is full candidate availability, with the large fallback share kept explicit.
- Soft (not Super-soft): candidate availability 100%; source-resolved coverage 83.4924%; 38,207 heuristic outputs + 29 typed fallbacks; Exact 56.8509% scored-only / 47.4662% coverage-adjusted; CER 26.3118% scored-only. This corrects earlier notes that accidentally assigned 83.49% to Super-soft.
- Strict surface diagnostic: source-resolved coverage 97.0375%; Exact 57.1537% scored-only / 55.4605% coverage-adjusted; CER 24.5421%.
- Phonemic-IPA diagnostic: Strict Exact 14.1166% scored-only / 13.6984% coverage-adjusted, CER 39.9210%; Soft Exact 15.3788% / 12.8402%, CER 40.4053%. Super-soft v1 Exact 7.9488% scored-only / 0.3005% coverage-adjusted, CER 37.7675% scored-only / 98.0222% with abstentions.
- These are measured diagnostics for v1 at commit c184085661c482bb52afc8f6599e2ebe31458060, not current-head results or gold acceptance. The current branch has restored the same global grapheme-only semantics; rerun the benchmark at the final head to verify no regression. No Super-soft v2 span-fallback profile is shipped.
- Artifact: run 46463496351, artifact 15399287976; inspected. Raw word/IPA pair data remained ephemeral in CI and was not committed.



### Final Super-soft v1 restoration checkpoint (2026-11-30)

- Restored engine_convert.js and super-soft-coverage.test.mjs to the pre-refactor global grapheme-only Super-soft implementation from verified branch revision 6a01198e4107850ce0b16afedfc739dccdac0599. This preserves the user-facing contract in system.html and the exhaustive tests.
- Latest restored runtime commit: 1fd773a653266b763931f0130b6caeb4e4556713. Restored Super-soft test commit: 2270e5ebb51e74e034585646f9b16eadb5b0daa7. Latest branch head: 820aca445362183391dd3066387ab064de233c04.
- Exact code/test head Verify run 46465646738 and full Tests run 46465646713 are queued. NIKL metadata-only inventory is skipped. No pass is claimed.
- Temporary strict-preserving span-fallback Seoul run 46464986906 was cancelled and is obsolete; do not use it. No new Seoul run was created for restored v1. The successful v1 baseline remains run 46463496351 / artifact 15399287976; current-head rerun is still pending.
- main remains 1f5784c5c026df94ebc6e8e116b9aff18b4bf149; PR #522 remains Draft/Open/Unmerged.


### Super-soft exhaustive trace and benchmark gates (2026-11-30)

- Expanded the 11,172-syllable Super-soft test: every syllable must have typed low-confidence grapheme-fallback IPA, no contextual assimilation/palatalization/liaison/fortition/tensification rule, no unmapped IPA, and exact mapping-ID parity between the per-syllable trace and the IPA-only Ukrainian target renderer. The display candidate must bracket all 11,172 syllables.
- Both Seoul benchmark scripts now enforce the approved profile contract: Super-soft profile ID browser-super-soft-grapheme-ipa-v1/version 1, 100% candidate output availability, typed grapheme fallback present, and no Soft morphology heuristics counted as Super-soft.
- Test commit: 312363bc1755b041c5e243fdccaef93275b061c7. Benchmark gate commits: cb44279058c633a34ca648230b9b1d6254341d28 and 6d62dd1c7761af563ba245988eddde33ccb5dd55.
- Current branch head: 6d62dd1c7761af563ba245988eddde33ccb5dd55. Full Tests run 46466154005 and Verify run 46466154422 are queued; Seoul benchmark run 46466323841 is queued. No pass or current-head metric is claimed.


### Super-soft v1 trace-to-table acceptance status (2026-11-30)

- The exhaustive Browser test now checks all 11,172 Hangul syllables individually: each must emit orthographic-phonemic-fallback IPA, carry low confidence and the super-soft-grapheme-ipa-fallback trace rule, avoid contextual rule IDs, map fully through traceIpaMappingDetailed, and expose exactly the same mapping IDs as the per-syllable targetMappings. The rendered candidate must contain 11,172 opening and 11,172 closing uncertainty brackets.
- This is a verification-strengthening change, not a claim that source-resolved accuracy improved. Candidate availability and target mapping coverage are the Super-soft contract; scored-only Exact/CER remain separate diagnostics.
- Test commit 312363bc1755b041c5e243fdccaef93275b061c7. Benchmark contract commits cb44279058c633a34ca648230b9b1d6254341d28 and 6d62dd1c7761af563ba245988eddde33ccb5dd55.
- Full Tests run 46466154005: all jobs queued. Verify run 46466154422: Python and Browser jobs queued; NIKL metadata-only job skipped by policy. Seoul v1 benchmark run 46466323841: archive inspection queued. No pass or current-head benchmark score is claimed.


### Latest source and provisional-target controls (2026-11-30)

- Registered S029 as normative_online_qna with the verified canonical NIKL URL for Q&A 327454 (answer dated 2026-02-19), which explicitly states adverb/particle 같이 is [가치] under Rule 17. This grounds the exact 같이>이 license; no general ㄷ/ㅌ-before-ㅣ rule was added.
- Super-soft provisional-target test now covers all four provisional IPA overrides: KUA-IPA-015 kʰjʌ→к'хьо, KUA-IPA-025 ɰi→ий, KUA-IPA-026 ø→ве, and KUA-IPA-027 y→ві. Each remains candidate-only with provisional target status.
- Latest provisional-target test commit: 3f531cb74500d1679810bdd5ebefc8a793c0bc6b. Latest source URL correction: 1510fd176781b8aac6d6350edc56456cbdf1dc42.
- Current Verify run 46467298945 (head 1510fd1) and full Tests run 46467209857 (head b418c08, includes the new provisional tests) are queued. Seoul benchmark run 46466323841 is queued. No pass/current-head score is claimed.
