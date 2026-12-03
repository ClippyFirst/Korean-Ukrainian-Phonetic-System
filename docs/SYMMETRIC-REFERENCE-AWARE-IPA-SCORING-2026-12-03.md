# Symmetric reference-profile IPA scoring — 2026-12-03

## Owner-approved scope

Apply one evidence-bounded reference-equivalence profile to predictions and references for every engine on:
- Seoul SLR113 phonemic IPA;
- K-SPAN Modern WorldBet;
- K-SPAN Conservative WorldBet.

The profile is track-specific. It must not be selected by engine identity or used to favour Narrow v35.

## Scoring contract

For each eligible occurrence, the prediction and reference are transformed by the same profile. Exact is true when the normalized prediction equals the normalized primary reference or one of its explicitly serialized comma-separated alternatives. CER uses the minimum character edit distance to the nearest accepted reference, divided by that reference's normalized character length. Coverage-adjusted Exact divides exact matches by all eligible occurrences; scored-only Exact and CER retain the resolved-output denominator. Missing/abstained outputs do not become zero-distance matches.

Dots, whitespace and affricate tie bars are treated as serialization only. Context-conditioned rules fail closed outside their stated environment.

## Track boundaries

- Seoul is phonemic, not narrow acoustic gold. The profile permits intervocalic lenis stop/affricate voicing correspondences only between voiced segments and the documented /ɯ/–[ɨ] symbol crosswalk.
- K-SPAN Modern and Conservative are separate surface-phonetic references. They retain voicing contrasts; the scorer does not use ModernKey or ConservativeKey as additional gold. The existing 22,843 Key/WorldBet integrity discrepancies remain a warning requiring source-semantic resolution.
- Selected narrow vowel-quality marks, coda unreleased-stop notation and intervocalic liquid realization are handled only by the existing explicit profile rules. No equivalence is introduced merely because one engine emitted it.

## Implementation and verification

The aggregate baseline scorer is implemented in scripts/score_reference_aware_engine_matrix.mjs and integrated into the open Korean benchmark matrix. It validates complete, ordered per-engine occurrence ledgers and adds aggregate-only metrics to each report. scripts/summarize_korean_benchmark_reports.py carries those metrics into the aggregate-only artifact.

Regression coverage is in tests/reference-aware-engine-matrix.test.mjs. Workflow execution and artifact inspection are still pending. This branch currently computes the ten baseline engines; the Narrow v35 primary reference-aware metrics are produced separately on PR #531 and must be joined under the same profile contract before any new 11-engine ranking is published.

No corpus-level multi-reference uplift is claimed until the exact-head CI artifacts are available and inspected. This is reference-convention compatibility, not independent acoustic adjudication or Ukrainian target accuracy.
