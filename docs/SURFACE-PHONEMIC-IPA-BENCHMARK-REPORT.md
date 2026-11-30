# Surface Phonemic IPA benchmark report

**Status: NO CORPUS SCORE REPORTED — word-level phonemic gold data is not yet admitted.**

## What is implemented

- Metric: one-result `surface_phonemic_exact`, profile `korean-surface-phonemic-ipa-v1`.
- Exact normalization: NFC and outer trimming only. Phonemic contrasts, length, tie bars, diacritics and separators are retained.
- One prediction per input. Set-valued candidate matching is rejected.
- Diagnostic evaluator: `scripts/phonemic_eval_common.py` reports Exact, phoneme error rate (PER), character error rate (CER), unresolved and ambiguous counts.
- Error/contrast miner: `scripts/mine_surface_phonemic_errors.py` groups substitutions, insertions and deletions with applied-rule signatures and selects reviewable correct controls. The evaluator now maps edit positions back to typed source segments and records neighboring phonemes/graphemes, source Jamo/span, word length, morphology status/class/tag and rule chain. Separate context clusters and feature-matched contrast pairs are emitted. Optional external analyzer hypotheses can be supplied by row ID for diagnostic context only; approved licenses remain empty.
- Rule ablation: `scripts/ablate_surface_phonemic_rules.py` removes each ordered rule individually and accepts predeclared interaction groups. It reports Exact/PER deltas, regressions, improvements and changes in unresolved/ambiguous counts.
- Frozen scorer: `scripts/score_frozen_surface_phonemic_holdout.py` accepts only one declared test/holdout split, verifies SHA-256 hashes for rules, IR, morphology adapter/licenses, Python/browser adapters, profile and dataset split, requires convention and source-licensing review IDs, requires independently adjudicated/source-attested rows, and emits aggregate metrics only. Its manifest schema is `data/korean/ipa/surface-phonemic-freeze-manifest-v1.schema.json`.
- Discovery scripts accept **train/dev only** and reject test/holdout rows. This is a code-level guardrail, not evidence that a real holdout split exists.
- Gold-row provenance schema: `data/korean/ipa/surface-phonemic-gold-row-v1.schema.json`. It requires reference level/profile, source ID/URL/license, convention ID, adjudication status, annotator ID and split.

## Verification

- Exact code head `ff49f06537073fa587807d08863b318097a10ebe`: Tests workflow [46441450811](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450811) **PASS** — Python 3.11/3.12/3.13, Browser/Node, wheel install and teacher-corpus audit.
- System Verify [46441450681](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450681) **PASS** — Python regression/data integrity and Browser regression/build. NIKL metadata-only inventory **SKIPPED** by policy.
- Master/research artifacts [46441450639](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450639) and exhaustive register [46441450579](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450579): **PASS**.
- Research morphology smoke [46441450698](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450698): Kiwi and MeCab-Ko real-engine/adapter tests **PASS**. 16 diagnostic forms: Kiwi 14 aligned / 2 rejected-but-preserved; MeCab-Ko 16 aligned / 0 rejected; approved rule licenses 0.
- Pairwise analyzer artifact [15389651090](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46440433418): 1,907 words; exact boundary-set agreement 80.6502%; pairwise boundary F1 85.7861%; native Soft rule-boundary event agreement 94.0092% across 217 events. This is pairwise diagnostic agreement, not gold accuracy.
- External UGTPHON [46441450889](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450889), optional g2pK [46441450907](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450907), native-vs-g2pk [46441450758](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450758), morphology consensus [46441450762](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450762), editorial visual review [46441450673](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450673): **PASS**. Charsiu rule-review queue **SKIPPED** by policy. Multi-engine broad/narrow benchmark [46441450663](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450663) remained pending and is not a surface-phonemic Exact measurement.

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


## Morphology evidence and interpretation

The real-analyzer smoke confirms that both optional engines can feed the typed adapter, but their outputs are not gold. On the 16-form diagnostic fixture, Kiwi's 2 malformed/overlapping parses are retained as raw hypotheses and rejected for boundary use; MeCab-Ko's 16 parses pass exact surface-span validation. Neither engine produces an approved normative rule license.

The same-corpus comparison uses 1,907 common UGTPHON words and yields 80.6502% exact boundary-set agreement and 85.7861% pairwise boundary F1. The result is useful as an uncertainty signal, not an accuracy estimate: two analyzers can agree and both still be wrong, and their disagreements are frequent enough that analyzer consensus must not become a rule license automatically. The observed 94.0092% alignment of 217 native Soft rule-boundary events is likewise descriptive, not validation against independent morphology gold.

The context miner maps an edit's prediction position to the typed segment stream. Insertions map to the inserted segment; deletions are explicitly anchored to the nearest predicted neighbor and carry that alignment label, rather than claiming a false exact source match. Context fields include source span/Jamo/grapheme, adjacent graphemes and phonemes, word length, and optional analyzer-derived morpheme class/tag.
