# Reference-aware alternative-family audit — 2026-12-05

## Scope and evidence boundary

This audit reviews the reference-aware IPA equivalence families used for ClippyFirst Native and ClippyFirst Narrow v35 on the Seoul SLR113, K-SPAN Modern and K-SPAN Conservative tracks.

Inspected:
- benchmark code and regression tests on PR #539 head `6ffb18961ad6fa391f83c263f6f698f5a3e8ec5f`;
- completed workflow run [47551658303](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47551658303);
- artifact `multi-engine-korean-ipa-diagnostic`, including `narrow-v35-six-corpus-summary.json` and `korean-reference-aware-mismatch-diagnostic.json`;
- source records in `research/SOURCE-REGISTER.csv`;
- `scripts/reference_aware_ipa_scoring.mjs` and `tests/reference-aware-ipa-scoring.test.mjs).

This is an evidence audit, not an independent acoustic adjudication. The aggregate artifact intentionally contains no row-level Hangul/IPA pairs or audio. Therefore it can identify family-level risk and implementation scope, but cannot prove that a particular benchmark token realizes a particular allophone.

The reference-aware profiles cover only Seoul and the two K-SPAN tracks. UGTPHON, SIGMORPHON and IPA-Dict remain outside this family-level reference-aware scoring. Their reference layers are also not independently adjudicated as speaker-matched narrow-phonetic gold.

## Current Narrow v35 reference-aware outcomes

| Track | Strict/dot-only Exact | Reference-aware Exact | Reference-aware CER | Additional accepted matches |
|---|---:|---:|---:|---:|
| Seoul SLR113 | 6/966 (0.62%) | 519/966 (53.73%) | 13.86% | 513 |
| K-SPAN Modern | 0/994 (0.00%) | 536/994 (53.92%) | 7.65% | 536 |
| K-SPAN Conservative | 0/993 (0.00%) | 417/993 (41.99%) | 11.21% | 417 |

The first column is the dot-only comparison (dots removed for ClippyFirst engines); it is not the fully strict raw serialization score. The reference-aware values are a separate accepted-equivalence diagnostic and must not replace the primary strict/dot-only matrix or be described as independently measured acoustic accuracy.

Family counts below are attribution counts on accepted/rescued rows. Families can co-occur on one row; **do not sum family counts as if they were unique words or unique rescued matches**.

### Narrow v35 family counts in the completed artifact

| Family | Seoul | K-SPAN Modern | K-SPAN Conservative |
|---|---:|---:|---:|
| narrow_vowel_quality_diacritic | 453 | 516 | 394 |
| phonemic_vowel_symbol_crosswalk | 157 | — | — |
| seoul_schwa_open_mid_vowel_crosswalk | 139 | — | — |
| intervocalic_lenis_stop_voicing | 119 | — | — |
| kspan_predictable_lenis_stop_voicing | — | 266 | 188 |
| intervocalic_liquid_allophony | 63 | 79 | 73 |
| seoul_ae_vowel_symbol_crosswalk | 47 | — | — |
| lax_sibilant_aspiration_notation | 43 | 74 | 52 |
| unreleased_coda_stop | 39 | 148 | 164 |
| intervocalic_lenis_affricate_voicing | 34 | — | — |
| kspan_predictable_lenis_affricate_voicing | — | 82 | 57 |
| coda_nasal_palatalization_before_affricate | 11 | 27 | 21 |
| seoul_post_coda_fortition | 10 | — | — |
| front_mid_rounded_vowel_monophthong_diphthong_variation | 5 | — | — |
| seoul_wae_vowel_symbol_crosswalk | 3 | — | — |
| seoul_yae_vowel_symbol_crosswalk | 3 | — | — |
| kspan_modern_rounded_mid_vowel_neutralization | — | 39 | — |
| kspan_modern_mid_front_vowel_merger | — | 37 | — |
| front_rounded_vowel_glide_variation | 3 | 16 | 12 |
| seoul_h_vowel_conditioned_allophony | 3 | — | — |
| kspan_modern_palatal_mid_front_vowel_merger | — | 4 | — |
| geminate_lateral_palatalization | — | 2 | 7 |

Native's accepted/rescued-row diagnostics show the same broad families: Seoul includes phonemic vowel crosswalks, lenis voicing, liquid allophony, coda release and post-coda fortition; K-SPAN Modern includes lenis-stop/affricate voicing, coda release, liquid allophony and Modern vowel mappings; Conservative includes lenis-stop/affricate voicing, coda release and liquid allophony. Native has no large narrow-vowel-diacritic family because its primary output does not emit those marks. The detailed Native family counts are in the same aggregate-only mismatch artifact; they are not a separate accuracy denominator.

## Disposition by evidence class

### A. Supported as corpus/reference conventions — retain, but label as convention compatibility

| Family | Evidence | Disposition |
|---|---|---|
| Seoul phonemic vowel crosswalks: schwa/open-mid, ㅐ, ㅒ, ㅙ and the corresponding phonemic symbol mapping | `SRC-YUN-2015-SEOUL-CORPUS`, Table 3: SLR113 labels are phonemic and explicitly map the relevant Hangul nuclei to the corpus IPA inventory | **SUPPORTED for Seoul reference compatibility only.** Keep Hangul-conditioned mappings. They do not prove that the two symbols are acoustically identical. |
| K-SPAN Modern /e~ɛ/, /je~jɛ/ and rounded-mid mappings | `SRC-KSPAN-2016`, §2, Table 1 and Table 5 | **SUPPORTED as the Modern dataset's transcription convention.** Do not transfer these mergers to Conservative. They are not proof of a categorical contemporary Seoul phonological merger; `SRC-CHUNG-2022-MID-FRONT-PHONEMIC-STATUS` is relevant counterevidence to a categorical /e/-/ɛ/ merger. |
| K-SPAN predictable lenis-stop voicing | `SRC-KSPAN-2016`, footnote 4 explicitly says the surface forms omit predictable lenis-stop voicing between voiced segments | **SUPPORTED in both K-SPAN profiles**, only with matching Hangul lenis ㄱ/ㄷ/ㅂ and voiced IPA neighbours. Keep word-initial and mismatched contexts rejected. |
| K-SPAN lax /s/ palatalization before /i,j/ | `SRC-KSPAN-2016`, footnote 4 | **SUPPORTED as a K-SPAN transcription convention**, only for the documented lax onset and matching high-front/glide environment. Keep fortis /s͈/ distinct. |
| Seoul vowel-conditioned /h/ allophones | `SRC-SHIN-KIAER-CHA-2012`, Table 4.6; cross-check `SRC-PROCHAZKA-2020-KOREAN-ROMANIZATION` | **SUPPORTED for the listed vowel-conditioned initial and word-medial environments.** Do not conflate this with post-sonorant weakening/deletion. |
| Seoul post-coda fortition | `SRC-NIKL-PRON` and exact rule/example records; scorer has Hangul coda and same-word gates | **SUPPORTED only in the documented same-word coda-trigger environments and exceptions.** Do not generalize to onset fortisness. |

### B. Phonetically plausible, but token/reference equivalence remains conditional

These may remain as separately labelled research diagnostics, but they should not be described as independently confirmed benchmark equivalences until exact source alignment and/or speaker-matched acoustic review is available.

| Family | Evidence and limitation | Audit status |
|---|---|---|
| `narrow_vowel_quality_diacritic` | The implementation strips U+0320, U+031E, U+031D and U+0339 from any vowel in every profile. Base-vowel identity is retained, but retraction, lowering, raising and rounding detail is discarded. The source register has no per-mark, per-profile adjudication for these four transformations. The family is attributed on 453 Seoul, 516 Modern and 394 Conservative Narrow rescued rows. | **CONDITIONAL / HIGH IMPACT.** Do not treat this as proven phonetic equivalence. Keep strict/dot-only visible and add an ablation with this family disabled before using reference-aware scores for ranking. Seoul's phonemic-vs-narrow layer difference explains why such a crosswalk may be useful, but does not validate every mark in every token. |
| `unreleased_coda_stop` | The code removes only U+031A on a coda p/t/k and preserves aspiration/fortis modifiers. `SRC-KIM-JONGMAN-1996-CODA-NEUTRALIZATION` reports bursts after 83% of word-final stops in a four-speaker study; `SRC-CHA-2026-KOREAN-CODA-NEUTRALIZATION` reports measurable incomplete neutralization. Neither establishes a universal release value or K-SPAN's exact transcription policy. | **CONDITIONAL.** Reasonable as a release-detail sensitivity comparison, not token-level acoustic equivalence. Do not infer that every coda is categorically unreleased. |
| `intervocalic_liquid_allophony` | `SRC-PLSA-KOREAN-LIQUID-2021` reports 99.3% intervocalic taps in a 12-speaker, 74-word sample. This supports the positional allophonic relation, but there is no audio or speaker metadata for the benchmark tokens. | **CONDITIONALLY SUPPORTED.** Keep the strict intervocalic V_V gate; do not extend to onset, coda or pause-conditioned positions. |
| `kspan_predictable_lenis_affricate_voicing` | `SRC-PARK-DEJONG-2017-KOREAN-OBSTRUENT-ALLOPHONES`, Table 1 sketches lenis [tɕ] in onset and [dʑ] intervocalically. It is general phonetic evidence, not a K-SPAN source statement or token-matched acoustic adjudication. K-SPAN footnote 4 names lenis stops, not affricate voicing. The family is attributed on 82 Modern and 57 Conservative Narrow rescued rows (Native: 109 and 77). | **CONDITIONAL / HIGH IMPACT.** Keep only as a separately visible evidence-backed sensitivity layer until K-SPAN's own transcription convention or matched audio is adjudicated. Do not call it a K-SPAN-documented omission. |
| `coda_nasal_palatalization_before_affricate` | `SRC-UCL-KOREAN-PHONETICS-THESIS` summarizes the /n/ palatalization literature; the scorer also requires Hangul coda ㄴ before a same-word affricate and a unique IPA candidate. The thesis is secondary synthesis, not audio from these benchmark speakers. | **CONDITIONAL.** Keep the exact Hangul and same-word gate; do not generalize to other following consonants or word boundaries. |
| `front_rounded_vowel_glide_variation` and `front_mid_rounded_vowel_monophthong_diphthong_variation` | `SRC-NIKL-QNA-326554` directly confirms ㅟ [y] and diphthongal [wi]; `SRC-KIM-RENAUD-2022-ROUNDED-GLIDE-INTERACTION` and `SRC-KOREAN-OE-IPA-2012` support additional [ɥi], [ø] and [we] descriptions. [ø] can be ambiguous between ㅟ and ㅚ; the code fails closed when both occur. | **CONDITIONAL by variant.** [y]~[wi] has the strongest direct normative support; [ɥi] and [ø] need profile- and context-specific review. Preserve the ambiguity guard. |
| `lax_sibilant_palatalization` in Seoul | `SRC-KANG-2010-KOREAN-SIBILANT-COARTICULATION`, `SRC-CAMBRIDGE-KOREAN-IPA` and `SRC-KOREAN-H-PALATAL-CHUNG-2007` describe conditioned palatal/coarticulatory realizations, but sources differ in whether the described /s/ is the fortis series and do not adjudicate these tokens. | **CONDITIONAL for Seoul.** Keep source-context restrictions; do not treat a general /s/~[ɕ] merger as confirmed. K-SPAN's own footnote-4 convention is stronger for its limited /i,j/ scope. |
| `lax_sibilant_aspiration_notation` in Seoul | `SRC-HOLLIDAY-2012-SEOUL-DAEGU-SIBILANTS` reports a robust aspiration interval before non-high vowels and little/no interval before high vowels. Seoul's reference is phonemic, so a broad-vs-narrow notation difference is possible, but the source describes a real phonetic interval. | **CONDITIONAL for Seoul only.** Treat as a phonemic-reference transcription tolerance, not proof that [sʰ] and [s] are acoustically identical. |
| `geminate_lateral_palatalization` | `SRC-PLSA-KOREAN-LIQUID-2021` supports coarticulatory palatalization before high-front vocoids, but does not establish categorical [ʎ] for every geminate. | **CONDITIONAL / low-count.** Keep only exact geminate + high-front context; do not promote to a general /l/~[ʎ] equivalence. |
| `seoul_coda_obstruent_neutralization` | Seoul SLR113 is phonemic; `SRC-KIM-JONGMAN-1996-CODA-NEUTRALIZATION` and `SRC-CHA-2026-KOREAN-CODA-NEUTRALIZATION` show the relation is more complex acoustically than a universal categorical neutralization. | **CONDITIONAL as phonemic-to-surface crosswalk.** Do not claim that the acoustic outputs are identical. |

### C. Not supported for the current K-SPAN primary reference-aware score

**K-SPAN `lax_sibilant_aspiration_notation` is the clearest current scoring defect/risk.**

The scorer's aspiration branch is not profile-gated: it accepts [sʰ]~[s] for onset ㅅ before ㅏ/ㅐ/ㅓ/ㅗ in all profiles. The regression suite explicitly asserts K-SPAN Modern acceptance for [sʰ]~[s] in these low/mid-vowel contexts. Yet:

- K-SPAN footnote 4 (`SRC-KSPAN-2016`) names predictable lenis-stop voicing and /s/ palatalization before /i,j/; it does not name /s/ aspiration as an omitted surface detail.
- `SRC-HOLLIDAY-2012-SEOUL-DAEGU-SIBILANTS` reports that the aspiration interval is robust before non-high /a, ʌ, ɛ, o/ and barely present, if at all, before high /i, u, ɨ/. That supports the presence of the aspiration interval in exactly the environments the current K-SPAN rule ignores.
- The current Narrow artifact attributes this family on **74 K-SPAN Modern** and **52 K-SPAN Conservative** rescued rows. These are family-attribution counts, not necessarily 126 unique words.

**Disposition: NOT ACCEPTED for K-SPAN Modern or Conservative pending a K-SPAN-specific source or adjudication.** The Seoul profile may retain it as a conditional phonemic-vs-narrow notation tolerance, separately labelled. Do not claim the current K-SPAN reference-aware totals are fully source-adjudicated while this rule remains active.

No score correction is calculated in this audit. The exact effect requires changing the profile gate, adding negative/positive tests, and rerunning the full three-track, eleven-engine reference-aware matrix. The six-track strict/dot-only matrix is not changed by this finding.

## Additional scope controls

- `SRC-HIERONYMUS-1994-WORLDBET` confirms WorldBet `^` maps to IPA /ʌ/, not /ɐ/. The K-SPAN adapter correction is a source-encoding fix, not a new phonetic alternative.
- Post-sonorant /h/ weakening or deletion is documented as variable in `SRC-KANG-LEE-2019-H-REALIZATIONS` and `SRC-EOM-2014-H-SONORANT`; these sources do not justify deterministic [ɦ] or deletion for every token. Keep it separate from the vowel-conditioned /h/ allophones supported by `SRC-SHIN-KIAER-CHA-2012`.
- Preserve nasal place (/m n ŋ/), fortis/lenis/aspirated contrasts, vowel base identity, and vowel length in K-SPAN Conservative unless an exact profile-scoped source says otherwise.
- K-SPAN Modern/Conservative are two profiles of one corpus, not independent datasets. Seoul is phonemic word-level reference, not narrow phonetic gold.
- The set-valued oracle remains a separate optimistic diagnostic and never rescues primary Exact/CER.

## Recommended remediation and acceptance gates

1. **P0 — fix K-SPAN aspiration scope.** Gate `lax_sibilant_aspiration_notation` to the Seoul phonemic profile only, or remove it from primary accepted scoring until K-SPAN-specific evidence is supplied. Add regression tests asserting K-SPAN Modern and Conservative reject [sʰ]~[s] before low/mid vowels, while Seoul's separately labelled tolerance behaves as documented.
2. **P1 — quantify vowel-mark sensitivity.** Produce per-profile ablations with `narrow_vowel_quality_diacritic` enabled/disabled, preserving the four individual marks in the diagnostic. Do not merge all four marks into one "harmless diacritic" claim.
3. **P1 — isolate conditional K-SPAN lenis-affricate voicing.** Report the main K-SPAN reference-aware result both with and without `kspan_predictable_lenis_affricate_voicing` until K-SPAN convention/token evidence is independently adjudicated.
4. **P1 — separate release and liquid sensitivity.** Report `unreleased_coda_stop`, `intervocalic_liquid_allophony`, `coda_nasal_palatalization_before_affricate` and `geminate_lateral_palatalization` as individually inspectable families with exact-context negative controls.
5. **P2 — adjudicate rounded-vowel alternatives individually.** Distinguish directly attested [wi] from secondary [ɥi]/[ø] candidates; preserve the ㅟ/ㅚ ambiguity guard.
6. **P2 — keep /h/ and sibilant profiles source-scoped.** Do not transfer Seoul-specific post-sonorant or vowel-conditioned variants into K-SPAN without a matching source contract.

Acceptance criteria for promotion into a primary reference-aware score:
- exact source-syllable alignment for the edited IPA segment, not merely token-level Hangul co-occurrence;
- a primary source that supports the exact phone relation and environment;
- source-profile compatibility (phonemic vs surface-phonetic; Modern vs Conservative);
- positive and negative regression fixtures for the same environment;
- an independently reviewed sample of actual benchmark occurrences or matched audio where the claim is acoustic;
- regenerated artifact and all-engine matrix after any scoring change.

## Task ledger

| Work item | Status | Evidence / acceptance |
|---|---|---|
| Inspect completed exact-head artifact and extract family counts | DONE_VERIFIED | Run 47551658303; JSON parsed and inspected |
| Reconcile source records, scorer implementation and regression fixtures | DONE_VERIFIED | Source IDs and exact code/test paths cited above |
| Classify current alternative families by evidence scope | DONE_VERIFIED | This audit; family counts remain aggregate-only |
| K-SPAN low/mid-vowel /s/ aspiration acceptance | TODO | Remove/gate the family; add K-SPAN negative tests; rerun 11 engines × 3 reference-aware tracks |
| Narrow vowel-mark per-profile ablation | TODO | Report four marks separately and quantify exact/CER changes |
| K-SPAN lenis-affricate source adjudication | PARTIAL | General phonetic source exists; K-SPAN convention/token evidence is missing |
| Speaker-/dialect-/style-matched acoustic adjudication | BLOCKED | No matched audio/speaker metadata in the benchmark artifact |
| Ukrainian practical-transcription gold | BLOCKED | Outside this source-side IPA audit; no independent target gold |

**Disposition:** the reference-aware system is a useful research diagnostic, but its current scores are not fully evidence-adjudicated. The most actionable scoring defect is K-SPAN acceptance of low/mid-vowel /s/ aspiration omission. The generic vowel-mark normalization is the largest sensitivity risk by family count. Keep the project classified as a partial research prototype, not release-ready or independently acoustically validated.
