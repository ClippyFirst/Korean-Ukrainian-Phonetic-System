# Surface Phonemic IPA benchmark contract

**Status: PARTIAL — scorer contract implemented; word-level gold corpus not yet available.**

## Metric provenance audit

Repository text searches on 2026-11-30 for `Phonemic IPA Exact`, `phonemic_exact`, and phonemic/exact combinations in benchmark scripts and workflows returned no matching metric declaration. The existing multi-engine benchmark reports general IPA Exact/CER/PER, not a clearly layer-matched, named surface-phonemic Exact metric. No unverified historical headline score is adopted here.

The existing `data/korean/ipa/seoul-corpus-phonemic-ipa-v1.json` identifies a phonemic inventory and maps corpus phone labels to the project's IPA serialization. It is **not** a word-level gold corpus and cannot support a word-level Exact score by itself. Its source context records CC BY-NC 2.0; any future corpus data import must preserve that license and verify the exact dataset terms and split provenance.

## Metric contract

- Metric key: `surface_phonemic_exact`.
- Profile: `korean-surface-phonemic-ipa-v1`, version 1.
- Unit: one word / one output per input.
- Reference and prediction must both identify the same profile.
- Exact normalization: Unicode NFC and trimming outer whitespace only.
- Internal whitespace, syllable separators, tie bars, aspiration, fortisness, length marks and combining diacritics are preserved. There is no global `g→ɡ`, tie-bar removal, diacritic stripping, or narrow-to-broad rewrite.
- A row is `resolved`, `unresolved`, or `excluded`. Exact denominator is resolved rows only; unresolved rows are reported separately against eligible rows; excluded rows are reported separately.
- Candidate arrays / set-valued matching are rejected. Candidate recall is not this metric.

## Scorer

`scripts/benchmark_surface_phonemic_ko.py` exposes `load_phonemic_profile()`, `validate_phonemic_profile(profile)`, and `score_surface_phonemic_rows(rows, profile=None)`. Discovery diagnostics live in `scripts/phonemic_eval_common.py`, `scripts/mine_surface_phonemic_errors.py`, and `scripts/ablate_surface_phonemic_rules.py`; these report one-result Exact, PER, CER, unresolved/ambiguous counts, error clusters, contrast controls and rule ablations. They refuse test/holdout rows. The gold-row provenance gate is `data/korean/ipa/surface-phonemic-gold-row-v1.schema.json`. Frozen evaluation is a separate API: `score_frozen_surface_phonemic_holdout()` and `scripts/score_frozen_surface_phonemic_holdout.py` require a frozen manifest with matching component and dataset hashes, convention/source-license review IDs, one declared test/holdout split, and independently adjudicated or source-attested references. It emits aggregate metrics only. The manifest contract is `data/korean/ipa/surface-phonemic-freeze-manifest-v1.schema.json`. No corpus benchmark is claimed until a word-level phonemic gold split with verified licensing and split provenance is integrated.

## Current acceptance state

- Contract/profile/scorer and diagnostic tooling: implemented; exact-head CI for the latest diagnostics is being rerun.
- Fixture tests: exact one-result semantics, denominator handling, profile mismatch, duplicate IDs, unknown status, and preservation of phonemic contrasts.
- Corpus benchmark: **BLOCKED** pending a licensed, word-level, phonemic gold dataset with explicit train/dev/test splits and reference convention review.
- Historical reported Phonemic IPA Exact values: **UNVERIFIED** until their original run/artifact and scoring contract are located.
