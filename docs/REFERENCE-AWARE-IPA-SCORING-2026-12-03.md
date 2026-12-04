# Narrow v35 accepted-alternative primary scoring — 2026-12-03 (clarified 2026-12-04)

## Purpose and metric separation

The **accepted-alternative Exact/CER is the primary engine-comparison score** for the single primary output of every engine on Seoul SLR113, K-SPAN Modern and K-SPAN Conservative. It accepts an output when it matches the canonical reference or any explicitly documented, context-conditioned equivalent form. The same accepted-reference equivalence rules apply symmetrically to every engine.

Strict literal Exact/CER remains available as a secondary audit/control metric. It must not veto a match accepted by the alternative-aware reference class. Narrow's unselected `output_set` remains separate and is never used to rescue the primary output. It is separate from:
- strict Narrow primary Exact/CER;
- dot-only serialization sensitivity;
- shared legacy-normalization comparison;
- the best-of-output-set candidate oracle;
- the existing source-nucleus reference-convention candidate diagnostic.

The new metric evaluates the Narrow **primary only**, not the best emitted candidate.

## Normalization and accepted correspondences

Before phonetic comparison, the profile normalizer canonicalizes g/ɡ and ignores syllable dots, affricate tie bars and whitespace. These are serialization differences, not phonetic alternatives.

| Family | Rule | Scope |
|---|---|---|
| Narrow vowel quality | Remove selected narrow vowel quality marks (retraction, lowering, raising, less-rounded) from vowel tokens; map raised [ɛ̝] to [e] | Seoul and both K-SPAN tracks |
| Unreleased coda stop | [p̚ t̚ k̚] → [p t k] only in coda position | Seoul and both K-SPAN tracks |
| Intervocalic liquid allophony | [ɾ] ↔ [l] only between vowels | Seoul and both K-SPAN tracks |
| Lenis stop voicing | [ɡ] → /k/ and [d] → /t/ only between voiced segments | Seoul phonemic reference only |
| Lenis affricate voicing | [dʑ] → /tɕ/ only between voiced segments | Seoul phonemic reference only |
| Vowel symbol convention | [ɨ] ↔ /ɯ/ | Seoul phonemic reference only |

K-SPAN is treated as surface-phonetic: the scorer does not collapse voiced/voiceless contrasts there.

## Contrasts retained

The scorer does not globally merge aspiration, sibilant place, fortisness, vowel length, unconditioned [ɡ]/[k], [d]/[t], [dʑ]/[tɕ], [ʌ̹] with [ə]/[ɐ], or onset unreleased-stop notation. The context rules fail closed when their stated phonetic environment is absent.

## Metric fields

For each of the three tracks, the retained summary contains:
- scored_tokens and exact_matches;
- exact_match_rate among resolved primary outputs;
- coverage_adjusted_exact_match_rate over all eligible tokens;
- character_error_rate;
- additional_matches_vs_strict, the number of primary rows that fail strict Exact but pass the profile-aware score;
- aggregate counts by accepted alternative family, attributed from both the prediction and selected gold reference so reporting is direction-independent.

No row-level Hangul, IPA predictions, gold strings, or token examples are added to the downloadable summary. The scoring is performed while benchmark rows are in memory.

## Implementation

- Rules: scripts/reference_aware_ipa_scoring.mjs.
- Narrow v35 primary integration: scripts/benchmark_extended_ipa_ab.mjs (summarizeNarrowVariants).
- Aggregate artifact gate: .github/workflows/multi-engine-ipa-benchmark.yml, six-corpus Narrow v35 scoring step.
- Regression tests: tests/reference-aware-ipa-scoring.test.mjs and tests/benchmark-extended-ipa-ab.test.mjs.

## Verification status

Focused synthetic scorer tests: **8/8 PASS** in the helper suite. On exact head `0d94b381c31027656bd56b0eab6bb67535759a8c`, System Verify passed and the Browser regression suite reported **1,716/1,716 tests passing (0 failures)**, including both Narrow-v35 primary integration tests and all eight helper tests. The Narrow IPA primary Exact/CER workflow also passed. The six-corpus multi-engine workflow is running as run [47198989661](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47198989661); the corpus-level reference-aware percentages remain unverified until its aggregate artifact is available.

**No corpus-level reference-aware percentages are claimed until the updated six-corpus workflow completes and narrow-v35-six-corpus-summary.json is inspected.** Historical artifacts do not contain the necessary per-token predictions, so the new metric must be calculated in the rerun.

This is the primary accepted-alternative reference-compatibility score, not proof that Narrow is acoustically closer to the speaker. Independent acoustic adjudication still requires matched, rights-cleared audio and qualified phonetic review. Seoul remains broad phonemic gold; K-SPAN remains non-adjudicated WorldBet surface-phonetic reference with the existing Key/WorldBet integrity warning.
