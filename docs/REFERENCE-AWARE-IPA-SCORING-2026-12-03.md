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
| Narrow vowel quality | Remove selected narrow vowel-quality marks while preserving the base vowel identity ([ɛ̝] → [ɛ], [e̞] → [e]); never merge /ɛ/ with /e/ | Seoul and both K-SPAN tracks |
| Unreleased coda stop | [p̚ t̚ k̚] → [p t k] only in coda position | Seoul and both K-SPAN tracks |
| Seoul coda obstruent neutralization | In non-prevocalic coda position, lenis/aspirated labial and velar stops map to [p]/[k]; coronal stops, lax fricatives, affricates and /h/ map to [t] | Seoul phonemic reference only; fortis-marked codas are excluded |
| Lax sibilant palatalization | [ɕ] ↔ /s/ only before /i, j/ | Seoul phonemic reference only; tense /s͈/ is excluded pending speaker/convention evidence |
| Intervocalic liquid allophony | [ɾ] ↔ [l] only between vowels | Seoul and both K-SPAN tracks |
| Lenis stop voicing | [ɡ] → /k/ and [d] → /t/ only between voiced segments | Seoul phonemic reference only |
| Lenis affricate voicing | [dʑ] → /tɕ/ only between voiced segments | Seoul phonemic reference only |
| Vowel symbol convention | [ɨ] ↔ /ɯ/ | Seoul phonemic reference only |

K-SPAN is treated as surface-phonetic: the scorer does not collapse voiced/voiceless contrasts or apply Seoul's phonemic coda neutralization/palatalization rules there. WorldBet's source-specific treatment of palatalized /s/ still needs a separate convention audit.

## Contrasts retained

The scorer does not globally merge aspiration, sibilant place, fortisness, vowel length, unconditioned [ɡ]/[k], [d]/[t], [dʑ]/[tɕ], [ʌ̹] with [ə]/[ɐ], or onset unreleased-stop notation. Seoul's [ɕ]~ /s/ rule is limited to /i, j/; coda neutralization is limited to non-prevocalic position and does not accept fortis-marked codas. The context rules fail closed when their stated phonetic environment is absent.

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


## 2026-12-04 phonological coverage expansion — source-backed Seoul rules

A closer review of the reference's phonemic contract found two high-confidence Seoul correspondences missing from the first rule inventory:

- **Coda obstruent neutralization:** in non-prevocalic coda position, Korean obstruents neutralize to unreleased homorganic [p̚]/[k̚] or coronal [t̚]. This includes coda /h/ and coronal fricatives/affricates. The scorer now canonicalizes the coda category on the Seoul phonemic track only. It does not apply this collapse to K-SPAN's surface-phonetic WorldBet references. Fortis-marked codas are deliberately excluded because their occurrence in this position is rare/debated in the source literature.
- **Lax /s/ palatalization:** Seoul /s/ has a context-conditioned [ɕ] realization before high-front /i/ (and the cited descriptions include /j/ contexts). The scorer accepts [ɕ]~ /s/ only before /i, j/ on the Seoul phonemic track. It does not collapse the tense /s͈/ series because its palatalization is less consistent across speakers and descriptions. K-SPAN remains unchanged until its WorldBet transcription convention is independently established for this detail.

The IPA tokenizer now attaches modifier letters (e.g. aspiration, labialization, palatalization and length) to their segment. This preserves aspiration and length contrasts while giving CER a segment-aware edit unit; modifier grouping is not itself an equivalence.

Evidence:
- Kim & Jongman (1996), “Acoustic and perceptual evidence for complete neutralization of manner of articulation in Korean,” *Journal of Phonetics* 24(3), DOI: [10.1006/jpho.1996.0016](https://doi.org/10.1006/jpho.1996.0016).
- *The Cambridge Handbook of Korean Linguistics* (2022), “Phonology: An Overview,” DOI: [10.1017/9781108292351.003](https://doi.org/10.1017/9781108292351.003), discussion of unreleasing and coda neutralization.
- Kang (2010), “Coarticulation effects of Korean sibilant /s/ before a high front segment,” DOI: [10.17959/sppm.2010.16.1.3](https://doi.org/10.17959/sppm.2010.16.1.3).
- Kong & Kang (2021), “Age and gender differences in the spectral characteristics of Korean sibilants,” *Phonetics and Speech Sciences* 13(1), DOI: [10.13064/KSSS.2021.13.1.037](https://doi.org/10.13064/KSSS.2021.13.1.037).

The sources establish the phonological/phonetic processes, not that every dataset transcribes every variant. The implementation is therefore profile-scoped rather than globally applied.


### 2026-12-04 scoring correction — preserve /ɛ/ versus /e/

The first scorer implementation had a special case mapping raised [ɛ̝] directly to [e]. That was too permissive: removing the narrow raising diacritic must recover the base vowel [ɛ], not change its phonemic identity to [e]. The normalizer now applies the same base-preserving rule to [ɛ̝] as to other selected narrow vowel-quality marks. Regression tests require [ɛ̝]~[ɛ] to match and [ɛ̝]~[e] to remain distinct in both Seoul and K-SPAN profiles. This is particularly important because K-SPAN's WorldBet mapping separately encodes E as [ɛ] and e as [e].
