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

## v34 primary disposition — owner-approved reference-profile choice

The project owner selected the UGTPHON-style notation as the deterministic Narrow profile primary for these two nucleus classes. This is a profile decision, not an assertion that the notation is universally or acoustically correct for every speaker:

- ㅐ / ㅒ / ㅙ → primary [ɛ̝]; SIGMORPHON-style [ɛ] remains an explicit unselected reference-convention alternative.
- ㅚ → primary [ø̞]; SIGMORPHON-style [e̞] remains an explicit unselected reference-convention alternative.
- Rules are source-nucleus-conditioned in both Python and Browser. No global replacement of IPA [ɛ] or [ø] is allowed.
- The two alternatives are counted in `reference_convention_only_matches` and a separate `reference_convention_tolerant` Exact/CER view. Neither rescues strict primary Exact/CER.

Optional [ɘː] remains separate: all observed examples are long-marked, but SIGMORPHON's pinned source marks first-syllable [ɘ(ː)] as optional. The engine keeps it as a candidate unless its own lexical pronunciation record attests length.

The v34 default therefore resolves the engine's profile choice while preserving the known cross-corpus annotation mismatch and the lack of independent matched-acoustic evidence. The tolerant score treats these alternatives as correct only in its explicitly labelled convention-aware view.

## Benchmark counterfactual before CI

Applying only the v31 source-nucleus mapping to the exact v30 scored primary rows (same rows, same literal NFC scoring, no candidate selection and no boundary/tie-bar normalization) predicts:

| Dataset | v30 baseline | Nucleus-conditioned mapping counterfactual |
|---|---:|---:|
| UGTPHON | 58/2,702 Exact; CER 32.6466% | 183/2,702 Exact; CER 23.8984% |
| SIGMORPHON | 0/998 Exact; CER 32.8249% | 0/998 Exact; CER 23.4421% |

This is a historical v31 deterministic offline counterfactual, not the v34 benchmark. v34 strict primary Exact/CER, reference-convention-tolerant Exact/CER, and candidate-oracle outputs must be regenerated on the exact PR head before acceptance. Exact remains limited by syllable dots and other phone-level differences; zero SIGMORPHON Exact does not mean the vowel rules failed.

## Acceptance and remaining research

- **PARTIAL pending exact-head CI:** same rule and outputs in Python and Browser; Broad/Phonemic invariance; strict and reference-convention-tolerant benchmark rerun.
- **DONE as an explicit profile decision; acoustic universality remains evidence-limited:** v34 selects [ɛ̝] for ㅐ/ㅒ/ㅙ and [ø̞] for ㅚ, while retaining [ɛ] and [e̞] as reference-convention alternatives for the labelled candidate-oracle and reference-convention-tolerant diagnostics. This does not claim matched-speaker acoustic validation.
- **Still evidence-limited:** choose optional [ɘː] as primary beyond dictionary-attested lexical length. Acceptance requires mandatory, not parenthesized/optional, source length or matched audio.
- Do not globally replace IPA characters; the rule is explicitly Hangul-nucleus-conditioned and preserves /jo/ [o].


## Primary-literature interpretation and limits

The corpus-conditioned rules above are useful deterministic **reference-profile** rules, but the diacritics must not be misrepresented as universal Seoul acoustic targets.

- **/o/ is sociophonetic and changing.** Kang & Kong (2016), using spontaneous speech from 30 Seoul speakers across teens, 20s and 40s, report /o/-raising, stronger among younger speakers and women. That direction is not the same as the reference IPA's [o̞] notation. Therefore v31's [o̞] for Hangul ㅗ is a corpus/reference serialization target, not a claim that contemporary Seoul speakers universally lower /o/. DOI: https://doi.org/10.13064/KSSS.2016.8.4.039.
- **/e/–/ɛ/ depends on generation.** Umeda (2022) reports a nine-vowel system and initial-syllable quantity opposition among older Seoul speakers, versus a simpler seven-vowel system without initial quantity opposition among younger speakers; the /e/–/ɛ/ distinction is unstable for most of the younger groups. This is consistent with, but does not prove the cause of, the UGTPHON [ɛ̝] versus SIGMORPHON [ɛ] difference. DOI: https://doi.org/10.11435/gengo.Supplement.2.0_25.
- **Long /ə/ is not a generic short-/ʌ/ allophone.** Umeda documents generation- and lexical-style-conditioned changes in older Seoul long /əː/, including shifts through [ɨː]/[ɔː] and shortening in younger speakers. Kim & Park (2019) report that vowel-length distinction among Seoul/Gyeonggi speakers is at a late stage of loss; perception corresponded to measured realization only weakly in their sample. Thus [ɘː] should only be considered when the engine's own lexical source attests length and the chosen profile explicitly targets the conservative/older reference convention. An optional WikiPron/Wiktionary parenthesized [ɘ(ː)] form is not sufficient to select it. DOI: https://doi.org/10.18842/klaces.2019.15.3.004.
- **[a̠] and [ʌ̹] remain reference conventions.** The paired corpora are highly consistent in their nucleus-conditioned marking, but this audit did not find independent matched-acoustic evidence that every speaker realizes all ㅏ-series tokens as [a̠] or all short ㅓ-series tokens as [ʌ̹]. Keep these mappings explicitly scoped to the v31 Narrow reference profile; do not present them as universal allophonic laws.
- **ㅛ /jo/ is a structural exception, not a global character replacement.** The glide-bearing Hangul nucleus maps to [jo], while monophthongal ㅗ maps to the corpus [o̞] convention. The engine therefore keys on the source Hangul nucleus, not on the output IPA character o.

### Practical engine contract

The v31 rules remain primary because the engine's Narrow target currently includes this explicit reference-transcription profile and the two paired datasets share the mappings. The profile metadata and UI should describe them as *nucleus-conditioned reference targets*. If a future user selects a named speaker/dialect/age profile, that profile may override these defaults. Until then, do not infer age, gender, speaker identity, or a particular acoustic formant value from spelling alone.
