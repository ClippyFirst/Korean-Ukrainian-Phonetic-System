# Narrow /h/-lenition and liquid interaction v18 Implementation Plan

> **For agentic workers:** Execute inline with Superpowers TDD and verify every step. This plan extends the existing Narrow v17 profile; it does not replace the master execution plan.

**Goal:** Expose a source-grounded, unselected interaction candidate for same-word coda ㄹ + onset ㅎ when /h/ is elided and the preceding liquid is realized as a tap [ɾ].

**Architecture:** Preserve the current Narrow primary output and all Broad/Standard behavior. Add the same whole-word IPA alternative in the Python and browser candidate generators, with source provenance and explicit uncertainty. Do not infer speaker identity, dialect, acoustic timing, or select the candidate automatically.

**Tech Stack:** Python standard library, browser JavaScript ES modules, Node test runner, existing GitHub Actions verification and paired IPA benchmark workflows.

**Spec:** Existing Narrow v17 evidence-gated profile and benchmark interaction findings recorded in `docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md`, `docs/coverage-matrix.md`, and `docs/final-audit.md`.

## Global Constraints

- Keep Standard/Broad outputs and Ukrainian target adaptation unchanged.
- Keep the runtime deterministic and model-free.
- A text-only input must not select speaker-, dialect-, style-, or audio-dependent variants.
- Candidate variants must be explicitly unselected and carry source/evidence provenance.
- Do not treat corpus reference agreement as independently adjudicated Narrow IPA accuracy.
- Preserve Python/browser parity for the new candidate.
- Do not add runtime dependencies or change source datasets/licensing.

## Review Focus

- Coda ㄹ + onset ㅎ across a same-word boundary: candidate must jointly change [l]→[ɾ] and remove the following /h/, not make independent incompatible edits.
- Word boundary or punctuation between ㄹ and ㅎ: no interaction candidate.
- Coda other than ㄹ before ㅎ: no liquid-tap interaction candidate.
- The /h/ onset may be [h] or [ç] in the current primary profile; candidate generation must remove the complete onset realization without damaging the following vowel.
- Candidate must not alter the primary IPA, Broad IPA, target adapter, or selected-variant count.

---

### Task 1: Add a failing Python and browser regression

**Files:**
- Modify: `tests/test_narrow_ipa.py`
- Modify: `tests/extended-ipa-profile.test.mjs`

**Interfaces:**
- Consumes: existing `realize_syllables(..., level="narrow")` and `buildExtendedIpaResult(...)` result contracts.
- Produces: an assertion that same-word ㄹㅎ yields an unselected [ɾ] + /h/-deletion candidate while primary IPA stays unchanged.

- [x] Add Python test for `말하` → primary `mal.ha`, candidate `maɾ.a`; assert evidence status, refs, and selected=false.
- [x] Add browser test with the same primary and candidate outputs.
- [x] Add negative controls for word-separated `말 하`, punctuation-separated `말,하` (browser), and non-liquid sonorant coda + ㅎ.

### Task 2: Implement the joint candidate in both runtimes

**Files:**
- Modify: `src/korean_ukrainian/ipa.py`
- Modify: `src/app/extended_ipa.js`
- Modify: `src/korean_ukrainian/ipa_profiles.py`

**Interfaces:**
- Consumes: existing IPA sequence renderers, candidate variant schema, and Narrow profile registry.
- Produces: Narrow profile v18, retaining v17 primary strings and adding one candidate with status `source-scoped-h-lenition-liquid-interaction-candidate-only`.

- [x] In Python, generate a combined candidate only when coda ㄹ is followed by same-word onset ㅎ; replace coda [l] with [ɾ] and remove the following onset realization while retaining the syllable boundary and vowel.
- [x] In browser JavaScript, add the equivalent source-span-aware candidate site.
- [x] Cite Crosby & Dalola (2021), DOI `10.3765/plsa.v6i1.5002`, for the reported [ɾ]/[l] split conditioned by /h/-lenition; explicitly note the small 12-speaker sample and that the candidate is not selected for unknown speakers.
- [x] Increment the Narrow profile version to 18 in both runtime contracts; do not alter primary realization rules.

### Task 3: Verify and update evidence records

- [x] Run complete Python and Node suites, rights gate, production build and generated-page checks through GitHub Actions (run 46148710792; Python PASS, browser 1,514/1,514 PASS, rights PASS, build PASS, generated pages PASS; NIKL metadata-only skipped by policy).
- [ ] Run and inspect the exact v19 paired multi-engine benchmark; workflow 46148710780 is pending behind older run 46148305266 (still processing SIGMORPHON/browser/open-matrix steps).
- [x] Update the existing master handoff, coverage matrix, and final audit with exact CI evidence and the pending benchmark blocker.
- [x] Self-review the full diff; Python/browser parity, source spans, boundaries, unselected status and primary-output invariance checked; PR #513 remains draft and unmerged.

## Acceptance

- The new candidate exists in Python and browser for same-word ㄹㅎ contexts and is byte-for-byte equivalent after normalization.
- No candidate appears across a word boundary or for non-ㄹ sonorants.
- Primary Narrow, Broad/Standard, and Ukrainian target outputs remain unchanged.
- All applicable regression/build/rights checks pass; benchmark artifacts are inspected before any uplift claim.


## Follow-up v19 — retained-frication /h/-lenition candidate

**Intent:** Extend the v18 same-word coda ㄹ + onset ㅎ interaction so it models both deletion and retained-frication paths. The v18 paired benchmark shows the deletion-only candidate has zero exact oracle rescues, while [h→ɦ] + [l→ɾ] co-occurs in 11 UGTPHON and 4 SIGMORPHON tokens.

**Approaches considered:** (1) promote [ɾɦ] to primary output — rejected because the benchmark labels are not independent Narrow gold and speaker/audio context is absent; (2) add a retained-frication candidate alongside the existing deletion candidate — chosen because it models the observed joint error signature while preserving deterministic primary output; (3) change only the benchmark scorer — rejected because the diagnostic exposed a missing runtime candidate path.

**Implementation contract:** Python and browser expose the same unselected whole-word candidates [ɾ.ɦ]/[ɾ.ʝ] for tap + retained lenited frication, and [ɭ.ɦ]/[ɭ.ʝ] for retroflex lateral + retained lenited frication, depending on the existing /h/ allophone. Preserve source span and syllable boundary. Retain v18 deletion candidate. Do not change primary IPA or Ukrainian output. Narrow profile version becomes v19.

**Acceptance:** Python and browser tests assert both retained variants, unselected status, same-word boundary, primary output unchanged, and profile v19 contract. Run complete System Verify and inspect exact-head v19 paired benchmark; compare candidate-oracle rescues by dataset and verify no unrelated candidate counts or primary scores changed.


**Verification update (latest state):** Test-only RED for the retroflex-retained interaction was observed on commit `bdebe5eb7f1593910d41c6d3bd13cc34d129bf5f`, workflow `46148620818`: Python `StopIteration` for missing `maɭ.ɦa`; browser `assert.ok(retroflexRetained)` failed. After implementation, System Verify `46148710792` completed PASS on documentation head `51c19e45ff15a2692fed7743cf9257070cde7093` (code/test tree `48e405aa481f6d13e601793f282e568f99db771a`): `python -m pytest -q` PASS; `npm test` PASS (1,514/1,514); `npm run audit:source-rights` PASS; `npm run build` PASS; generated-page checks PASS. NIKL metadata-only inventory skipped by policy. The Python job emitted only existing differential diagnostics and dependency deprecation warnings; no test failure.

**Benchmark blocker:** v19 paired multi-engine workflow `46148710780` is still pending behind older workflow `46148305266`, which is completing its SIGMORPHON/browser/open-matrix steps on a pre-v19 test-only commit. The current v19 artifact has not been produced. Do not treat the offline candidate-shape cross-check as benchmark evidence; no v19 score or rescue uplift is claimed.

**Review:** Self-review of Python/browser parity, source-span coverage, boundary scoping, unselected status, and unchanged primary/target outputs found no Critical or Important defect. No independent subagent reviewer was available. PR #513 remains draft and unmerged.
