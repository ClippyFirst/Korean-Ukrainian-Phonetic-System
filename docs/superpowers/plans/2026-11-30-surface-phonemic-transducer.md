# Surface Phonemic IPA Transducer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Add a separately versioned, evidence-gated Surface Phonemic IPA output and a layer-matched evaluation path without changing existing underlying, broad/narrow IPA, or Ukrainian output contracts.

**Architecture:** Reuse the current Hangul parser, NIKL rule engine, exact-form/morpheme licenses, and provenance traces. Add a typed phonemic intermediate representation and a phonemic rendering path that applies only licensed normative surface alternations, then serialize through a named phonemic profile. Keep Python as the first authoritative implementation; add browser parity only through shared fixtures and an independently tested browser adapter, never by copying a second set of rules.

**Tech Stack:** Python 3.11+, existing JavaScript browser modules, pytest, Node test suite, JSON fixtures, existing GitHub Actions workflows; no new mandatory runtime dependency.

**Spec:** `docs/superpowers/specs/2026-11-30-surface-phonemic-transducer-design.md`

## Global Constraints

- Primary output is one-result Surface Phonemic IPA; underlying phonemic, broad phonetic, and narrow phonetic layers remain distinct.
- Normative phonemic correctness is preferred over maximum naturalness / narrow phonetic realism.
- Every rule requires a source, exact environment, positive and negative contrasts, exceptions, ordering tests, provenance, and ablation.
- Ambiguous analyses must preserve multiple typed hypotheses or abstain; no silent guess.
- No blind corpus-to-engine IPA normalization; phonemic contrasts may not be erased.
- Discovery and rule selection use train/dev only; holdout remains untouched until rules and adapter are frozen.
- Do not change existing `phonemic`, broad/narrow IPA, or Ukrainian target contracts in the first implementation.
- Do not add mandatory dependencies; optional morphology analyzers remain optional and versioned.
- Never use set-valued candidate recall as the primary Exact score.

## Review Focus

- Word/phrase boundaries: identical adjacent Hangul syllables across whitespace must not trigger within-word liaison or assimilation.
- Morphological ambiguity: homographs such as noun/verb forms must not receive a stem-ending rule without an explicit licensed parse.
- Complex codas: splitting a cluster for liaison must preserve the residual coda and segment provenance.
- Rule chains: aspiration, ㅎ deletion, nasalization, liquidization and fortition must run in the declared order and must not reapply cyclically.
- IPA serialization: combining marks, affricate tie bars, syllable dots and length must follow the named phonemic profile, not broad/narrow conventions.

---

### Task 1: Trace and freeze the Phonemic Exact measurement contract

**Status: DONE_VERIFIED for scorer/contract; corpus-level scoring remains BLOCKED.** Exact-term searches found no existing named Phonemic Exact implementation; the new one-result scorer and versioned normalization contract are implemented and covered by the passing full Python suite. No word-level phonemic gold split is present in the repository.

**Files:**
- Create: `docs/SURFACE-PHONEMIC-IPA-BENCHMARK-CONTRACT.md`
- Create: `tests/test_surface_phonemic_benchmark_contract.py`
- Inspect: `data/korean/ipa/seoul-corpus-phonemic-ipa-v1.json`, existing UGTPHON/SIGMORPHON benchmark scripts and workflow artifacts

**Interfaces:**
- Produces profile ID `korean-surface-phonemic-ipa-v1`, benchmark metric key `surface_phonemic_exact`, and a documented normalization/tokenization contract.
- Consumes only corpus rows whose reference level and source convention are verified as phonemic.

- [x] **Step 1: Write failing contract tests** for required metadata, phonemic reference level, explicit exclusions, normalization version, and exact denominator reporting.
- [x] **Step 2: Run the focused tests** and verify they fail because the contract/profile is absent.
- [x] **Step 3: Trace the reported “Phonemic IPA Exact” value** through repository docs, benchmark scripts, Actions artifacts and source metadata. If no reproducible source exists, record that fact and do not reuse an unverified headline score.
- [x] **Step 4: Define the layer-matched contract**. Use the existing Seoul phonemic inventory mapping only as an inventory reference; do not assume it provides a word-level gold corpus. Identify the first legally usable word-level phonemic reference split; otherwise mark the benchmark data dependency BLOCKED and build a fixture-only metric harness.
- [x] **Step 5: Implement profile validation and exact scoring** with explicit scored/excluded/unresolved counts, denominator, Unicode normalization, IPA tokenization, and profile/version metadata.
- [x] **Step 6: Run focused tests and commit** as `test(benchmark): define surface phonemic exact contract`.

### Task 2: Add typed phonemic IR and preserve the underlying layer

**Status: DONE_VERIFIED on exact head `b3b137ef292a0b047aef02ceb94044edddbe2c86`; full Python regression and browser regression/build passed in workflow `46421761765`.**

**Files:**
- Create: `src/korean_ukrainian/phonemic_ir.py`
- Modify: `src/korean_ukrainian/phonology.py` only where a non-breaking adapter is needed
- Create: `tests/test_phonemic_ir.py`
- Preserve: existing underlying phonemic contract tests

**Interfaces:**
- `PhonemeSegment`: immutable typed segment with `segment_id`, `symbol` (nullable when ambiguous), `alternatives`, `phoneme_id`, `features`, `source_jamo`, `source_span`, `syllable_index`, `role`, and `provenance`.
- `MorphemeSpan`: `start`, `end`, `morpheme_type`, `source`, `confidence`, `status`, `form`, `tag`, `lemma`, `surface`, `analyzer`; zero-width morphemes are allowed only with `status="zero_width_morph"`.
- `PhonemicAnalysis`: `input_text`, `underlying_segments`, `surface_segments`, `morpheme_spans`, `hypotheses`, `word_boundaries`, `status`, `profile_id`, `rule_trace`.
- `build_underlying_phonemic_analysis(text: str) -> PhonemicAnalysis`.

- [x] **Step 1: Write failing tests** for all 19 onset jamo, 21 medial jamo, 27 coda indices, all complex codas, silent onset ㅇ, whitespace/word boundaries, stable source spans, and immutable underlying segments.
- [x] **Step 2: Run focused tests** and verify expected missing-type failures.
- [x] **Step 3: Implement typed immutable IR** using standard-library dataclasses/enums and adapt existing `parse_syllables` output; do not alter its existing serialized schema.
- [x] **Step 4: Add explicit validation** for unsupported characters and invalid spans; preserve the exact input orthography.
- [x] **Step 5: Run IR and existing phonology/pipeline tests** and commit as `feat(phonology): add typed phonemic intermediate representation`.

### Task 3: Add an evidence-gated morphology boundary adapter

**Status: DONE_VERIFIED on exact head `632a21752bc28af0e3d1858467078df1e315f66e`; full Python regression and browser regression/build passed in workflow `46422951793`.**

**Files:**
- Create: `src/korean_ukrainian/phonemic_morphology.py`
- Modify only if required: `src/korean_ukrainian/research_morphology.py`, `src/korean_ukrainian/morphology_rule_licenses.py`
- Create: `tests/test_phonemic_morphology.py`
- Reuse: existing exact-form licenses, analyzer consensus and soft morphology provenance

**Interfaces:**
- `analyze_phonemic_morphemes(text: str, *, analyzer_results: Sequence[Mapping | MorphologyResult] | None = None) -> MorphologyAnalysis`.
- Result carries zero or more alternative parses, explicit morpheme boundaries, analyzer source, confidence/status, and diagnostic candidate license IDs. `approved_licenses` remains empty; analyzer consensus never auto-licenses a normative rule.
- Existing exact lexical/morpheme licenses remain distinct from productive analyzer output.

- [x] **Step 1: Write failing tests** for explicit licensed stem+ending and stem+particle forms, unknown analyzer, conflicting analyzers, homographs, compounds, whitespace boundaries, and research-only heuristic analyses.
- [x] **Step 2: Run tests** and verify they fail on the missing adapter.
- [x] **Step 3: Inspect existing analyzer result schemas** (Kiwi/MeCab-Ko consensus and current soft morphology) and adapt them without introducing a mandatory dependency.
- [x] **Step 4: Implement fail-closed morphology**: exact source-backed licenses may enable their scoped rule; productive analyzer output is accepted only when its boundary/class is explicit and confidence/status meets the declared policy; ambiguous/conflicting parses remain alternatives or unresolved.
- [x] **Step 5: Run morphology and license tests** and commit as `feat(phonology): add evidence-gated morpheme analysis adapter`.

### Task 4: Implement the ordered Surface Phonemic transducer

**Status: DONE_VERIFIED for the implemented rule subset on exact head `4d43666e818baab8ef6cb37abd363b4395b5bc9e`; Python regression and browser regression/build passed in workflow `46424313661`. The existing NIKL engine supplies the ordered rule sequence; ambiguous contexts are detected from actual rule environments, not from globally disabled rule-pass statuses.**

**Files:**
- Create: `src/korean_ukrainian/surface_phonemic.py`
- Reuse: `src/korean_ukrainian/rules.py`, `src/korean_ukrainian/phonology.py`, `src/korean_ukrainian/phonemic_ir.py`
- Create: `tests/test_surface_phonemic.py`
- Modify: `data/korean/sources.csv` and rule evidence registries only for independently verified new evidence

**Interfaces:**
- `surface_phonemicize(text: str, *, morphology=None, rule_ids=None) -> PhonemicAnalysis`.
- Rule trace entries include stable rule ID, phase/order, before/after segment IDs, exact environment, morpheme condition, evidence/source, status, and reason for abstention.
- Renderer: `render_surface_phonemic_ipa(analysis, *, profile_id="korean-surface-phonemic-ipa-v1") -> str`.

- [x] **Step 1: Write failing positive/negative/exception tests** for coda neutralization, liaison, nasalization, liquidization, fortition, aspiration, palatalization, ㅎ deletion, and vowel/glide alternatives.
- [x] **Step 2: Add interaction tests** for ordered chains and ensure each rule runs at most in its declared phase; verify no cross-word leakage.
- [x] **Step 3: Run focused tests** and verify failures reflect missing surface-phonemic API/behavior.
- [x] **Step 4: Implement the transducer** by adapting existing licensed rule outputs into typed segments; preserve original underlying segments and source provenance. Do not reuse narrow allophone mappings or broad phonetic length/voicing detail.
- [x] **Step 5: Implement profile-specific phonemic serialization** with explicit symbol inventory and no lossy normalization of phonemic contrasts.
- [x] **Step 6: Add bounded hypothesis handling** for genuinely documented variants; return unresolved when morphology or source evidence cannot choose safely.
- [x] **Step 7: Run transducer, rule-order, and existing pipeline tests** and commit as `feat(phonology): add ordered surface phonemic transducer`.

### Task 5: Expose the new layer in Python and browser runtimes

**Status: PARTIAL — public APIs and output-level shared-fixture parity are implemented and passed exact-head Python/browser CI at `992dd0b4` / workflow `46426685860`. Full typed-segment/provenance/stable-rule-ID parity remains open.**

**Files:**
- Modify: `src/korean_ukrainian/pipeline.py`
- Create: `src/app/phonemic_ipa.js` (this module does not exist on the current default branch)
- Modify: `src/app/engine.js` and `src/app/engine_convert.js` only after inspecting current browser contracts
- Create: `tests/test_surface_phonemic_pipeline.py`
- Create: `tests/surface-phonemic-parity.test.mjs`
- Create: `tests/fixtures/surface-phonemic-parity-v1.json`

**Interfaces:**
- Python public API: `phonemicize_korean(text: str, *, morphology_mode="strict") -> dict`.
- Result fields: `underlying_phonemic`, `surface_phonemic`, `profile_id`, `status`, `morphology`, `rules`, `alternatives`, `unresolved_reasons`.
- Browser result uses the same field names and profile ID; no existing output fields are renamed.

- [x] **Step 1: Write shared-fixture tests** for both runtimes, including underlying preservation, surface transformations, abstentions and provenance.
- [x] **Step 2: Run Python and Node tests** and verify the new public API/adapter is absent.
- [x] **Step 3: Implement Python API** as a thin orchestrator over Tasks 2–4.
- [x] **Step 4: Implement browser adapter** only after mapping the current `phonemic_ipa.js` and contextual rules; consume the same fixture and profile contract. Avoid an independent rule inventory: use the existing browser rule implementation and exact shared data.
- [ ] **Step 5: Run exact Python/JS parity tests**; compare typed segments, rule IDs, status and rendered IPA, not only final strings.
- [x] **Step 6: Run all existing browser G2P and Python pipeline tests** and commit as `feat(phonology): expose surface phonemic output cross-runtime`.

### Task 6: Add error mining, contrast mining, ablation and frozen evaluation

**Status: PARTIAL — train/dev-only Exact/PER/CER evaluator, IPA tokenization, context-rich error clusters, feature-matched contrast controls, optional morphology-context injection, and single-rule/interaction ablation runners are implemented and pass exact-head CI at `ff49f065`. Corpus-level scoring and frozen holdout remain BLOCKED because no licensed/adjudicated word-level phonemic gold split is present.**

**Files:**
- Create: `scripts/benchmark_surface_phonemic_ko.py`
- Create: `scripts/mine_surface_phonemic_errors.py`
- Create: `scripts/ablate_surface_phonemic_rules.py`
- Create: `tests/test_surface_phonemic_benchmark.py`
- Create: `tests/test_surface_phonemic_error_mining.py`
- Create: `docs/SURFACE-PHONEMIC-IPA-BENCHMARK-REPORT.md`
- Modify: relevant benchmark workflow only after reproducible data and licensing checks

**Interfaces:**
- Benchmark emits one-result `surface_phonemic_exact`, phoneme error rate, CER, resolved/unresolved counts, regression/improvement counts, per-source and per-rule metrics, profile/adapter versions, split identity and artifact hashes.
- Mining groups errors by phoneme, edit and prediction position, typed syllable role, source Jamo/grapheme and neighbors, neighboring phonemes, word length, optional morphology class/tag, and rule-chain signature; correct controls are ranked by shared context dimensions.
- Ablation supports each rule individually and selected ordered combinations without modifying the frozen reference.

- [x] **Step 1: Write tests** for scorer denominators, unresolved rows, convention mismatches, error clusters, contrast pairs, and rule-ablation reproducibility.
- [x] **Step 2: Run tests** and verify the evaluator/miner contracts; final exact-head regression is green.
- [x] **Step 3: Implement the scorer and fixture/dev diagnostics**; no suitable word-level gold split is currently available, so corpus scoring is explicitly BLOCKED. External source/licensing candidates and their access constraints are recorded in the benchmark contract.
- [x] **Step 4: Implement error and contrast mining** on train/dev only, emitting reviewable case IDs and source/phonological/morphology contexts.
- [x] **Step 5: Implement rule ablation** and report all single-rule and predeclared interaction deltas, including regressions.
- [ ] **Step 6: Freeze rule table, convention adapter and dev artifacts** with commit/hash metadata before any holdout run.
- [ ] **Step 7: Run holdout once only if its split and use rights are independently verified**; otherwise mark BLOCKED and do not claim generalization.
- [x] **Step 8: Run benchmark tests and produce a source-backed report**; software contract verified, no corpus Exact claimed.

### Task 7: Final verification, review and handoff

**Status: DONE_VERIFIED for implemented software scope at `ff49f065`; release readiness remains blocked by the missing phonemic gold/holdout evidence.**

**Files:**
- Modify: `docs/SURFACE-PHONEMIC-IPA-EXECUTION-LOG.md`
- Modify: `docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md`
- Modify: `README.md` only after API and readiness are verified

- [x] Run relevant pytest tests (Python 3.11/3.12/3.13), Node/browser tests, Python/browser parity, data/schema validators, clean wheel install, teacher-corpus audit, and exact-head GitHub Actions.
- [x] Run a whole-branch review against the design and plan; fix Critical/Important issues found in CI and add regression tests.
- [x] Verify generated master/research artifacts and exhaustive test register; discovery scorer rejects holdout/test splits and no holdout data was used for rule selection.
- [x] Update the persistent execution log and master handoff with exact commits, workflow/artifact IDs, results, blockers and next acceptance criteria.
- [x] Create draft PR #522 for the verified implementation; do not merge, publish, or change the default branch.
- [x] Decide readiness from evidence: research prototype, not release-ready or independently research-certified until a valid frozen holdout and licensing review pass.

---

## Pre-flight interface checks

- Task 2 → Task 4: typed underlying segments must retain a reversible mapping to existing `Syllable` objects so `apply_ordered_rules` can be reused without losing source spans.
- Task 3 → Task 4: morphology result must expose exact rule-license IDs and explicit boundary classes; transducer must not infer a license from a heuristic segmentation.
- Task 4 → Task 5: `PhonemicAnalysis` and profile serializer signatures above are the only allowed source of the new API's IPA.
- Task 1 → Task 6: benchmark contract defines profile/tokenization/denominators; benchmark runner may not redefine them.
- Task 5 → Task 6: shared parity fixtures pin the exact same rule IDs and status semantics that benchmark traces report.

## Execution choice

Execute inline in this session using `superpowers:executing-plans`; there is no available subagent dispatch tool in this harness. Preserve all work on the dedicated feature branch. Any unavailable local execution or external corpus rights are explicit blockers, not inferred passes.
