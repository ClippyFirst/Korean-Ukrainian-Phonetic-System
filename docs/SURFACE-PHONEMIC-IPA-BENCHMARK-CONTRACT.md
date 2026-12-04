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


## Gold-corpus source investigation (2026-11-30)

The following sources were checked as potential ways to obtain a genuine word-level pronunciation reference. None is imported into the repository by this change; the phonemic-vs-phonetic convention and redistribution rights must be resolved first.

| Source | What it provides | Rights/access finding | Decision |
|---|---|---|---|
| [NIKL Daily Conversation Speech Corpus 2022](https://kli.korean.go.kr/corpus/main/requestMain.do?lang=en) and the 2026 study using it | Speech corpus with orthographic and pronunciation tiers; the cited study analyzes 54,536 utterances and filters coda-cluster contexts | NIKL corpus portal is request-based; its current page reports service maintenance. The exact corpus license and permitted derivative/redistribution scope were not established in this review | **Best next candidate**, but BLOCKED pending access, corpus documentation, and written license/derivative-rights verification. Its pronunciation tier still needs conversion/adjudication to this project's broad surface-phonemic profile |
| [Seoul Corpus / OpenSLR SLR113](https://openslr.org/113/) | Phonetically labelled spontaneous Korean speech with Praat TextGrid tiers | CC BY-NC 2.0; non-commercial conditions apply. Existing project data already has a phonemic inventory adapter, but this source is phonetic and not a word-level phonemic gold list | Useful for rule-discovery and acoustic/phonetic diagnostics only after tier inspection; not a direct Exact gold source |
| [KsponSpeech](https://huggingface.co/datasets/jubang0219/KsponSpeech) | Orthographic and phonetic transcription fields alongside audio; the hosted mirror exposes evaluation splits | The surfaced mirror declares CC BY-NC-ND 4.0. No-derivatives terms make transformed/adjudicated IPA gold unsuitable without explicit permission; the small hosted mirror is not the full 969-hour corpus | Do not import or transform under the surfaced license. May inform non-derivative inspection only if terms allow |
| [CJKI Korean Phonetic Database](https://www.cjk.org/data/korean/nlp/korean-phonetic-database/) | Advertises 120,000+ lexical entries with IPA transcriptions, phonological attributes and POS | Commercial/licensed database; no open redistribution grant established | Strong technical candidate if the owner authorizes purchase/licensing; not an open-data solution |

**Research implication:** do not manufacture a word-level gold set by converting the existing Seoul inventory JSON, model outputs, or rule-generated predictions. The most promising next step is to request the NIKL Daily Conversation 2022 pronunciation-tier documentation and sample, then verify the license and manually adjudicate a held-out word-level phonemic subset. Until then, fixtures support software parity and rule regression, not a corpus-level Phonemic Exact claim.
