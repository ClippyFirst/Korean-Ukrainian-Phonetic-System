# Reference-aware IPA scoring — 2026-12-03

## Purpose

Add a second, explicitly profile-aware score for Seoul SLR113 and K-SPAN Modern / Conservative. It does **not** replace strict Exact/CER, change Narrow runtime output, or claim acoustic adjudication. It asks whether a narrow IPA prediction and a broader/source-convention reference are compatible under documented, context-conditioned correspondences.

The benchmark computes these values while row-level predictions and references are already in memory. The aggregate summary retains counts and rates only; it does not upload token strings, IPA pairs, or row-level occurrence records.

## Metric contract

For every eligible, resolved prediction:

- **Strict Exact/CER** remains the existing primary benchmark result, unchanged.
- **Reference-aware Exact/CER** applies the selected reference profile to both prediction and reference, then calculates Exact and character edit distance.
- **Additional matches vs strict** counts rows that were non-exact under strict scoring and exact under the reference-aware profile.
- **Accepted alternative families** counts which documented transformations were encountered. These are aggregate diagnostic counts, not evidence that every transformed realization is acoustically correct.
- Coverage-adjusted Exact uses all eligible occurrences, including abstentions as non-matches. Scored-only Exact/CER use resolved rows only.
- Comma-separated gold alternatives, where present, are evaluated as the minimum distance across the listed references. No new gold variants are fabricated.

## Accepted correspondences

| Family | Rule | Scope | Rationale / guardrail |
|---|---|---|---|
| Narrow vowel quality | Remove selected narrow vowel quality marks (retraction, lowering, raising, less-rounded) from vowel tokens; map raised [ɛ̝] to [e] | Seoul and both K-SPAN tracks | These are narrow quality specifications against less-detailed reference spellings. Does not merge unmarked /ɛ/ and /e/, nor [ʌ̹] with [ə]/[ɐ]. |
| Unreleased coda stop | [p̚ t̚ k̚] → [p t k] only in coda position (word-final or before a consonant) | Seoul and both K-SPAN tracks | The unreleased diacritic adds phonetic detail to a coda stop; it is not removed in onset position. |
| Intervocalic liquid allophony | [ɾ] ↔ [l] only between vowels | Seoul and both K-SPAN tracks | Korean liquid realization is context-conditioned; no global /ɾ/–/l/ merge. |
| Lenis stop voicing | [ɡ] → /k/ and [d] → /t/ only between voiced segments | Seoul phonemic reference only | Broad phonemic Seoul reference does not encode predictable intervocalic voicing. K-SPAN is surface-phonetic and keeps this contrast visible. |
| Lenis affricate voicing | [dʑ] → /tɕ/ only between voiced segments | Seoul phonemic reference only | Same phonemic-versus-allophonic distinction; context required. |
| Vowel symbol convention | [ɨ] ↔ /ɯ/ | Seoul phonemic reference only | Explicit broad-IPA transcription crosswalk; not applied to K-SPAN WorldBet. |

## Contrasts deliberately retained

The scorer does **not** globally collapse:

- aspiration, including [sʰ] vs [s] and aspirated stops;
- sibilant place ([s], [ɕ], [ʃ]) or fortisness;
- vowel length;
- [ʌ̹] vs [ə] or [ɐ];
- unconditioned [ɡ]/[k], [d]/[t], or [dʑ]/[tɕ];
- intervocalic [ɾ]/[l] outside the stated vowel environment;
- onset unreleased-stop notation.

This keeps potentially real phonological contrasts visible rather than optimizing scores by erasing them.

## Implementation and verification

- Scorer: `scripts/reference_aware_ipa_scoring.mjs`.
- Browser benchmark integration: `scripts/benchmark_kozak_kim_browser.mjs`.
- Dedicated Seoul phonemic benchmark integration: `scripts/benchmark_kozak_kim_seoul_ipa.mjs`.
- Aggregate-only summary retention: `scripts/summarize_korean_benchmark_reports.py`.
- Regression tests: `tests/reference-aware-ipa-scoring.test.mjs` and `tests/test_summarize_korean_benchmark_reports.py`.

Local focused scorer tests: **7/7 PASS** (Node test runner, synthetic fixtures). These validate the scoring rules, fail-closed profile selection, and aggregate-only output shape. They are not corpus benchmark results.

**Corpus recalculation status: PENDING CI.** The prior benchmark artifacts contain aggregate summaries only, not the row-level pairs needed to recompute these metrics retrospectively. The updated benchmark now calculates the alternative-aware aggregates during the pinned CI run, before row-level data is discarded. No alternative-aware corpus percentages are claimed until that run completes and its aggregate artifact is inspected.

## Interpretation limits

This score measures compatibility with a declared reference convention. It is not a substitute for matched audio, speaker/dialect metadata, or independent phonetic adjudication. In particular, it cannot establish that every Narrow output is acoustically closer to the speaker than the corpus reference. It does establish a reproducible way to avoid penalizing only those narrow-vs-broad differences explicitly admitted by the profile.

The existing K-SPAN Key/WorldBet integrity warning remains unchanged. Modern and Conservative remain separate tracks. The Seoul reference remains phonemic, not narrow acoustic gold.
