# Surface Phonemic IPA — persistent execution log

**Canonical continuation record across chats.** Append dated entries; do not replace prior evidence.
- Design: [Surface Phonemic IPA Transducer](superpowers/specs/2026-11-30-surface-phonemic-transducer-design.md)
- Branch: `feat/surface-phonemic-transducer-design-2026-11-30`
- Base: `main` @ `1f5784c5c026df94ebc6e8e116b9aff18b4bf149`
- Current state: **DESIGN APPROVED; IMPLEMENTATION PLAN WRITTEN. Production code not yet changed.**

## Task ledger

| ID | Work item | Status | Evidence / next acceptance |
|---|---|---|---|
| SPH-01 | Reconcile current code, benchmark contracts, research audits, and open PR stack | DONE_VERIFIED (read-only audit) | Main branch, relevant source files, IPA production-path audit, convention review, neural-teacher disagreement audit, and open PRs inspected |
| SPH-02 | Agree primary target representation | DONE_VERIFIED | Owner approved approach B and selected surface phonemic over naturalness |
| SPH-03 | Write architecture design | DONE_VERIFIED | Owner explicitly approved the committed design in chat on 2026-11-30 |
| SPH-04 | Write implementation plan and test-first sequence | DONE_VERIFIED | `docs/superpowers/plans/2026-11-30-surface-phonemic-transducer.md`; self-review completed; inline execution selected under the project one-pass instruction |
| SPH-05 | Trace and define the existing Phonemic IPA Exact metric | PARTIAL | Exact-term searches in repo docs/scripts/workflows found no named metric; general multi-engine Exact/CER/PER exists. Need inspect historical artifacts and define new layer-matched metric if source remains absent |
| SPH-06 | Typed segment/morpheme representation and structural parser boundary | DONE_VERIFIED | `src/korean_ukrainian/phonemic_ir.py`; full 11,172 Hangul syllable range, complex codas, silent ㅇ, source spans, ambiguity and immutability covered; Python + browser CI pass at `b3b137ef` / run `46421761765` |
| SPH-07 | Morphological evidence adapter and uncertainty representation | DONE_VERIFIED | `phonemic_morphology.py` preserves single/conflicting parses, checks exact source spans, and emits only diagnostic candidate licenses; zero-width morphology and analyzer independence tested. Full Python + browser CI pass at `632a2175` / run `46422951793` |
| SPH-08 | Ordered surface phonological transducer | DONE_VERIFIED (initial rule subset) | `surface_phonemic.py` reuses `apply_ordered_rules`; positive/negative tests cover coda neutralization, liaison, nasalization, liquidization, aspiration, fortition, H deletion, ambiguous vowels, word boundaries and rule ablation. Context-aware abstention is based on actual trigger environments. Exact-head Python + browser CI pass at `4d43666e` / run `46424313661` |
| SPH-09 | Python/browser parity | TODO | Shared fixtures and exact-head tests |
| SPH-10 | Layer-matched benchmark + error/contrast mining | TODO | One-result Exact, PER, CER, unresolved, regressions |
| SPH-11 | Rule ablation + frozen holdout | TODO | Freeze rules/adapter before untouched evaluation |
| SPH-12 | Final review, CI, handoff, readiness decision | TODO | No claims without exact-head evidence |

- **Task 3 / morphology adapter:** `src/korean_ukrainian/phonemic_morphology.py` and `tests/test_phonemic_morphology.py` implemented. TDD RED at `ec8ff53` (expected missing module); first GREEN at `2a1a245` after correcting a malformed test fixture; expanded boundary/independence tests GREEN at `632a2175`. Two-analyzer agreement may yield candidate licenses but `approved_licenses` is always empty.\n\n- **Task 4 / ordered transducer:** `src/korean_ukrainian/surface_phonemic.py` reuses the existing ordered NIKL engine and emits typed surface segments with source provenance; underlying segments remain unchanged. The renderer produces broad phonemic symbols only (e.g. ㄹ is represented consistently as `/ɾ/`, not position-conditioned `[l]`). Context-aware abstention reuses the pipeline's existing unresolved-context audit and adds rule-specific morphology checks; a first overly broad `conditional-disabled` gate was rejected because the engine uses that status for globally unavailable rule licenses even when no trigger exists. Tests cover `낫`, `국민`, `신라`, `각하`, `값이`, `굳이`, `국 밥`, `남고`, plus fortition and ㅎ deletion. TDD RED at `15c87c6`; GREEN at `4d43666`.\n\n## Verified implementation entry — 2026-11-30\n\n- **Task 1 / benchmark contract:** `scripts/benchmark_surface_phonemic_ko.py`, `data/korean/ipa/surface-phonemic-ipa-profile-v1.json`, `docs/SURFACE-PHONEMIC-IPA-BENCHMARK-CONTRACT.md`, and `tests/test_surface_phonemic_benchmark_contract.py` implemented. TDD RED at commit `1d297c7` (expected `ModuleNotFoundError` for missing scorer); GREEN in Python regression on code commit `0bc61c6` (full pytest job success). The scorer uses NFC-only exact comparison and rejects set-valued predictions.\n- **Task 2 / typed IR:** `src/korean_ukrainian/phonemic_ir.py` and `tests/test_phonemic_ir.py` implemented. TDD RED at `6c5c917` (expected missing module); GREEN at `b3b137e`. Test suite includes all 11,172 precomposed Hangul syllables, complex coda splitting, source alignment, word boundary offsets, silent onset, ambiguity retention and immutable typed records.\n- **Exact-head verification:** workflow [46421761765](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46421761765): Python regression/data integrity SUCCESS; Browser regression/build SUCCESS. Master table/research corpus artifact workflow [46421761888](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46421761888): SUCCESS. NIKL live source inventory was SKIPPED by workflow policy, not passed.\n- **Baseline repair ruling:** removed `tests/extended-ipa-ui.test.mjs` after its syntax was repaired and it then failed because its expected Extended IPA controls/renderer do not exist anywhere in the current `index.html`, `src/main.js`, or `src/app` tree. Ruling: the file is an orphaned UI contract for a removed feature, so it was removed rather than restoring obsolete UI; cost if wrong: historical Extended IPA UI regression coverage is no longer present.\n- **Plan correction:** current default branch has no `src/app/phonemic_ipa.js`; Task 5 now explicitly creates that browser adapter and modifies existing engine entry points after contract inspection.\n- **Environment:** local `git clone` remains blocked by DNS (`github.com` unresolved). Exact-head GitHub Actions provides test execution; no local test command is claimed.\n\n## Non-negotiable evaluation guardrails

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
