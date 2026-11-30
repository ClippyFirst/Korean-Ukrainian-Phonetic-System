# Surface Phonemic IPA benchmark report

**Status: NO CORPUS SCORE REPORTED — word-level phonemic gold data is not yet admitted.**

## What is implemented

- Metric: one-result `surface_phonemic_exact`, profile `korean-surface-phonemic-ipa-v1`.
- Exact normalization: NFC and outer trimming only. Phonemic contrasts, length, tie bars, diacritics and separators are retained.
- One prediction per input. Set-valued candidate matching is rejected.
- Diagnostic evaluator: `scripts/phonemic_eval_common.py` reports Exact, phoneme error rate (PER), character error rate (CER), unresolved and ambiguous counts.
- Error/contrast miner: `scripts/mine_surface_phonemic_errors.py` groups substitutions, insertions and deletions with applied-rule signatures and selects reviewable correct controls.
- Rule ablation: `scripts/ablate_surface_phonemic_rules.py` removes each ordered rule individually and accepts predeclared interaction groups. It reports Exact/PER deltas, regressions, improvements and changes in unresolved/ambiguous counts.
- Frozen scorer: `scripts/score_frozen_surface_phonemic_holdout.py` accepts only one declared test/holdout split, verifies SHA-256 hashes for rules, IR, morphology adapter/licenses, Python/browser adapters, profile and dataset split, requires convention and source-licensing review IDs, requires independently adjudicated/source-attested rows, and emits aggregate metrics only. Its manifest schema is `data/korean/ipa/surface-phonemic-freeze-manifest-v1.schema.json`.
- Discovery scripts accept **train/dev only** and reject test/holdout rows. This is a code-level guardrail, not evidence that a real holdout split exists.
- Gold-row provenance schema: `data/korean/ipa/surface-phonemic-gold-row-v1.schema.json`. It requires reference level/profile, source ID/URL/license, convention ID, adjudication status, annotator ID and split.

## Verification

- Python + browser output-level parity passed at code head `992dd0b4deaba4ae358d9b73b78bbe6fa451b1db`, workflow [46426685860](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46426685860).
- Diagnostic mining/ablation suite passed at code head `01f18e82a1ae1751825549bfdb1336db1283cdd3`, workflow [46426932084](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46426932084): Python regression/data integrity SUCCESS; browser regression/build SUCCESS. NIKL inventory job SKIPPED by policy.
- Subsequent change separates ambiguous from unresolved counts; latest exact-head CI is being rerun before final status is promoted.

## Why there is no numeric corpus Exact yet

The repository's Seoul Corpus phonemic JSON is an **inventory/symbol mapping**, not a word-level aligned gold split. Existing UGTPHON/SIGMORPHON benchmarks use broader IPA conventions and cannot be treated as a surface-phonemic reference without a reviewed, lossless convention adapter. No blind global normalization is permitted.

Historical values previously described as “Phonemic IPA Exact” were not traceable to a reproducible metric declaration, word-level corpus, profile and denominator in the inspected repository. They remain **UNVERIFIED** and are not repeated here.

## Acceptance gate for a real score

1. Admit only a legally usable word-level source whose phonemic level and exact transcription conventions are documented.
2. Preserve source license, source URL/ID, annotator/adjudication status and immutable split IDs using the gold-row schema.
3. Audit source-to-project IPA differences without deleting phonemic contrasts.
4. Freeze train/dev/test assignment and publish hashes before rule selection.
5. Use train/dev for error mining, contrast mining and ablation; never use test/holdout to invent or tune rules.
6. Freeze rule table, morphology licenses, profile and adapter hashes.
7. Run the frozen test split once; report numerator, denominator, Exact, PER, CER, unresolved and ambiguous rates, regressions, profile ID, source/split hashes and CI artifact.

Until those gates pass, this project remains a research prototype and no corpus-level Phonemic Exact percentage is justified.
