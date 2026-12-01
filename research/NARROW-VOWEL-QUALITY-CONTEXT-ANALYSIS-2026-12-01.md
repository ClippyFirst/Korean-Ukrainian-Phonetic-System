# Narrow vowel-quality context analysis and v31 primary rules — 2026-12-01

## Question

Do the recurring IPA pairs (a/a̠, ʌ/ʌ̹, o/o̞, e/e̞, etc.) vary by a discoverable Hangul/phonological environment, or are they systematic reference-transcription conventions? The answer must be derived from scored token rows, not from edit totals alone.

## Data and method

- Source: paired Narrow v30 benchmark artifact 15487025750 from run [46644068549](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46644068549).
- Datasets: UGTPHON (2,702 scored rows) and SIGMORPHON (998 scored rows).
- Aligned each Hangul syllable's decomposed vowel nucleus with the corresponding IPA nucleus in the reference string. Two UGTPHON rows with a non-one-to-one syllable/vowel alignment were excluded from the vowel-context counts; no scored benchmark rows were removed from the official Exact/CER denominator.
- Counts below are reference IPA annotations, not independent acoustic measurements. IPA marks after the nucleus (e.g. nasalization/fortis/coda modifiers) were retained when counting the nucleus quality.

## Observed distributions

| Hangul nucleus class | UGTPHON reference | SIGMORPHON reference | Interpretation |
|---|---:|---:|---|
| ㅏ / ㅑ / ㅘ | [a̠] 2,070/2,070 | [a̠] 820/820 | Stable shared profile mapping |
| ㅓ / ㅕ / ㅝ | [ʌ̹] 1,274/1,276; [ɘː] 2/1,276 | [ʌ̹] 364/403; [ɘː] 39/403 | Shared short-vowel target; [ɘː] is always length-marked |
| ㅗ | [o̞] 899/899 | [o̞] 313/313 | Stable shared profile mapping |
| ㅛ (/jo/) | [o] 49/49 | [o] 32/32 | The /j/-glide nucleus is deliberately not lowered |
| ㅔ / ㅖ / ㅞ | [e̞] 438/438 | [e̞] 102/102 | Stable shared profile mapping |
| ㅐ / ㅒ / ㅙ | [ɛ̝] 466/467; one [e̞] | [ɛ] 22/22 | Corpus-level transcription convention differs |
| ㅚ | [ø̞] 53/53 | [e̞] 23/23 | Corpus-level/dialect transcription differs; not safely inferable from orthography alone |

The key point is that the common marks are not randomly distributed by token. They are highly consistent with the Hangul nucleus class. There is also a real conditioned contrast inside the reference conventions: monophthongal ㅗ is [o̞], while glide-bearing ㅛ /jo/ remains [jo]. The corpus rows do **not** support blindly replacing every IPA character o with o̞.

All ɘ tokens in these rows carry the length mark [ː]: UGTPHON 2/2 and SIGMORPHON 39/39. They are not short-vowel /ʌ/ variants. SIGMORPHON's 39-word optional-length list is a reference-source convention and remains unselected unless the engine's own lexical source independently attests length.

## v31 deterministic primary rule

The engine now applies this shared, nucleus-conditioned Narrow reference profile in both Python and Browser runtimes:

- ㅏ / ㅑ / ㅘ: [a̠]
- ㅓ / ㅕ / ㅝ: [ʌ̹]
- ㅗ: [o̞]
- ㅛ /jo/: [jo] (no [o̞] mark)
- ㅔ / ㅖ / ㅞ: [e̞]

The rule is applied only to the Narrow IPA layer. Phonemic and Broad output are unchanged. It runs within nucleus realization, before candidate composition, so candidate-site offsets and typed IPA segment alignment remain valid. The profile is versioned as clippyfirst-korean-narrow-contextual-allophones-v31.

## Deliberately not promoted

- ㅐ / ㅒ / ㅙ: UGTPHON consistently uses [ɛ̝], SIGMORPHON consistently uses [ɛ]. This is a cross-corpus transcription-style difference; no speaker-matched audio establishes which should be universal.
- ㅚ: UGTPHON uses [ø̞], SIGMORPHON uses [e̞]. This could reflect dialect/generation or reference convention; orthography alone cannot select one.
- Optional [ɘː]: all observed examples are long-marked, but SIGMORPHON's pinned source marks the first-syllable [ɘ(ː)] as optional. The engine keeps this as a candidate unless its own lexical pronunciation record attests length.

These remaining differences are not abandoned: they have explicit distributions and known reasons for not being collapsed into a universal orthography-only rule.

## Benchmark counterfactual before CI

Applying only the v31 source-nucleus mapping to the exact v30 scored primary rows (same rows, same literal NFC scoring, no candidate selection and no boundary/tie-bar normalization) predicts:

| Dataset | v30 baseline | Nucleus-conditioned mapping counterfactual |
|---|---:|---:|
| UGTPHON | 58/2,702 Exact; CER 32.6466% | 183/2,702 Exact; CER 23.8984% |
| SIGMORPHON | 0/998 Exact; CER 32.8249% | 0/998 Exact; CER 23.4421% |

This is a deterministic offline counterfactual, not the final CI benchmark. The official v31 run is the acceptance evidence. Exact remains limited by syllable dots and other phone-level differences; zero SIGMORPHON Exact does not mean the vowel rules failed.

## Acceptance and remaining research

- **DONE_VERIFIED after CI:** same rule and outputs in Python and Browser; Broad/Phonemic invariance; strict benchmark rerun.
- **Still evidence-limited:** select [ɛ̝] vs [ɛ] and [ø̞] vs [e̞] without corpus-specific mode. Acceptance requires a declared reference profile or speaker-/dialect-matched audio.
- **Still evidence-limited:** choose optional [ɘː] as primary beyond dictionary-attested lexical length. Acceptance requires mandatory, not parenthesized/optional, source length or matched audio.
- Do not globally replace IPA characters; the rule is explicitly Hangul-nucleus-conditioned and preserves /jo/ [o].
