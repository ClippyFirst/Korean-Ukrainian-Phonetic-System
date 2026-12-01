# Narrow consonant and front-rounded-glide discrepancy analysis — 2026-12-01

## Scope and conclusion

This note reconciles the user's requested discrepancy families with the existing Narrow v31 implementation, the v20–v22 token-level benchmark analyses, and the available phonetic sources. It is not a new universal Seoul pronunciation standard. The engine already contains deterministic source-conditioned primary rules for some environments and explicit unselected variants for genuinely speaker-, dialect-, style-, or reference-convention-dependent outcomes.

**Important distinction:** a context rule can be deterministic inside a declared reference profile without claiming that every speaker produces that phone. Conversely, a repeated benchmark edit is not sufficient to promote a categorical phonetic rule when the reference layer or speaker population is not independently matched.

## Current implementation map

| Discrepancy family | Existing Narrow behavior | Evidence interpretation | Decision |
|---|---|---|---|
| coda ㄹ: [l] → [ɭ] | Primary remains [l]. Optional [ɭ] is generated with preceding-vowel class, following place, word position and geminate metadata. | Crosby & Dalola (2021) report place-classified retroflex rates of 6.8% preconsonantally, 11.7% before /h/, and 51.7% before pauses. Crosby & Seo (2025) find group-level CoG effects for back vowels, labial/velar/glottal followers and polysyllabic positions, but CoG is continuous, not a categorical [ɭ] label. Speaker/dialect/style and pause are not recoverable from spelling. | Keep [ɭ] optional. Do not globally replace coda [l]. |
| onset/geminate ㄹ: [l] → [ʎ] | Primary onset flap [ɾ] and assimilated lateral [l] are retained. [lʲ]/[ʎ] variants exist for geminate lateral before high-front vocoids. A coda-[l] before ㅈ/ㅉ/ㅊ [ʎ] hypothesis is separately benchmark-correlated. | Crosby & Dalola (2021) support gradient F2 coarticulation before high-front vocoids and summarize an earlier [ʎ] description before /i,j/; they do not establish a categorical [ʎ] for all geminates. The SIGMORPHON-only coda-before-affricate cluster lacks independent acoustic adjudication; the 2025 CoG study found no significant post-alveolar vs alveolar effect (p=.090). | Keep high-front [lʲ]/[ʎ] variants unselected. Coda-before-affricate [ʎ] remains BLOCKED pending exact-context audio-backed labels. |
| onset ㄴ: [n] → [ɲ] | Primary [ɲ] is already selected for onset ㄴ before the configured glide-initial nuclei. | The source-conditioned primary path is restricted; it is not a global /n/ replacement. | Preserve the restricted primary rule. |
| coda ㄴ → [ɲ]/[nj] before ㅈ/ㅉ/ㅊ | Optional [ɲ] and [nj] variants only. | The current basis is a secondary description (Lee 1996 as summarized by Kim 2011), not direct token-level acoustic evidence for every coda-before-affricate case. The v22 corpus analysis found a SIGMORPHON coda ㄴ + affricate cluster. | Keep variants unselected; acquire primary exact-context evidence before promotion. |
| non-word-initial 늬: [nɨy] → [ɲi] | Exact non-word-initial ㄴ+ㅢ [ɲi] candidate is implemented. | Choi & Oh (2014), DOI 10.17959/sppm.2014.20.2.229, directly tested non-word-initial 늬 in two production experiments and reports [ɲi] after /ɨy/ monophthongization to [i]. It does not license word-initial 늬, 니, or arbitrary /n+i/. | Keep the narrowly scoped candidate; do not generalize it to all onset ㄴ. |
| ㅎ word-initial allophones | Narrow primary: [ç] before ㅣ and /j/-initial nuclei; [x] before ㅡ; [ɸʷ] before ㅗ/ㅜ; [h] elsewhere. | The reviewed description (Shin, Kiaer & Cha 2012, p.77, cited in the project sources) explicitly conditions initial /h/ by following vowel. The [ɸʷ] notation preserves the labialization rather than flattening it to [ɸ]. | Keep deterministic source-nucleus-conditioned primary rules. |
| ㅎ intervocalic voiced allophones | Narrow primary: [ʝ] before front/glide nuclei, [ɣ] before ㅡ, [β] before ㅗ/ㅜ, [ɦ] elsewhere. | The same source describes voiced medial counterparts conditioned by vowel. These are position- and vowel-conditioned mappings, not a global h→ɦ replacement. | Keep deterministic primary rules in this declared Narrow reference profile. |
| ㅎ after sonorant coda | Primary remains [h] or [ç] according to following vowel; optional [ɦ], compositional [ʝ], and segmental deletion candidates exist. Separate ㄹ+ㅎ tap/lenition interaction variants are present. | Cha, Jung & Shin (2003), Oh (2008), Kang & Lee (2019), and Um (2014) describe variable post-sonorant weakening/voicing/deletion and conditioning by speech rate, phrase position, dialect, morphology and nasal place. NIKL survey responses are lexical response data, not acoustic production rates. The v21 A/B artifact showed deletion candidates rescued zero rows; voiced/lenited variants supplied the candidate-oracle rescues. | Keep [ɦ]/[ʝ]/deletion unselected. Never infer speaker, phrase position or deletion from spelling. |
| ㅅ: [sʰ] → [ɕʰ] | Existing primary Narrow path applies the project's lenis-sibilant convention and selects [ɕʰ] in its restricted ㅣ/ㅖ/ㅑ contexts. Additional ㅟ/ㅡ/ㅢ variants are separately generated. | Kang (2010), DOI 10.17959/sppm.2010.16.1.3, measured palatal coarticulation in /s/ before /i, ye, ya/; Kang (2010), DOI 10.17959/sppm.2010.2.4.022, reports a distinct labio-palatalized pattern when high-front and rounded segments co-occur. Holliday & Reidy (2016) show dynamic and speaker variation. The v22 audit found 22/28 benchmark edits concentrated in one repeated token type; edit totals alone do not justify extending the rule. | Preserve the narrow primary contexts already supported. Do not expand to every high or rounded vowel based on edit counts. |
| ㅆ: [s͈] → [ɕ͈] | Optional source-conditioned [ɕ͈] candidates exist before ㅣ/ㅟ/ㅡ/ㅢ; it is not a global primary replacement. | Literature and reference descriptions conflict on fortis palatalization. Holliday & Reidy (2016) and the Routledge handbook review describe individual and source disagreement; there is no adequate basis for a categorical all-speaker rule. | Keep optional. Do not promote [ɕ͈] globally or simply mirror lenis /s/. |
| aspirated ㅋ: [kʰ] → [kx] / [cç] / [kç] | Optional [kx] before ㅡ and [cç] before ㅣ are implemented; [kç] is a distinct benchmark notation candidate, not treated as phonetic identity. | The current source is the Korean pronunciation appendix (community-maintained), while the paired benchmark references use a different [kç] transcription. No matched speaker audio adjudicates the exact tokens. | Keep source-scoped variants unselected. [kx], [cç], and [kç] must remain distinct labels. |
| ㅟ: [y] vs [wi] vs [ɥi] | Existing candidate generation exposes [wi] and [ɥi] variants for onsetless ㅟ and [ɥi] for relevant postconsonantal contexts; sibilant+ㅟ compositions are separately labelled. | Contemporary Seoul descriptions differ: some sources describe [wi] as the prevalent modern glide-vowel form; other descriptions use [ɥi] and report variation, while conservative Standard Korean preserves monophthongal [y]. A 2021/2022 secondary review notes [ɥi] and monophthongal [y] alongside /wi/. Position and speaker profile matter. | Preserve source-conditioned variants until a named reference profile is selected. Do not collapse [y], [wi] and [ɥi] into one output. |

## Key sources and what they actually support

- Crosby & Dalola (2021), “A perceptual and acoustic study of Korean laterals”, DOI 10.3765/plsa.v6i1.5002. Supports gradient coarticulation and context-conditioned coda lateral variation; does not license universal categorical [ɭ] or [ʎ].
- Crosby (2024), DOI 10.20405/kl.2024.02.102.63. Reports sociolinguistic conditioning of coda retroflexion; spelling does not reveal speaker/dialect/style.
- Crosby & Seo (2025), DOI 10.13064/ksss.2025.17.3.001. Quantifies continuous CoG effects; it is not a categorical IPA classifier.
- Shibata, Hsieh & Chang (2024), DOI 10.21437/issp.2024-5. EMA evidence from four speakers shows substantial inter-speaker and vowel-context variation in coda /l/.
- Choi & Oh (2014), DOI 10.17959/sppm.2014.20.2.229. Direct production experiments for non-word-initial 늬 [ɲi]; narrow environment only.
- Kang (2010), DOI 10.17959/sppm.2010.16.1.3 and DOI 10.17959/sppm.2010.2.4.022. Acoustic evidence for /s/ coarticulation before high-front and high-front-plus-rounded segments; does not settle every fortis /s͈/ context.
- Holliday & Reidy (2016), “Dynamic aspects of the production and perception of Korean sibilant fricatives”. Demonstrates time-varying and speaker-dependent sibilant patterns; does not support a universal categorical [ɕ͈] rule.
- Routledge Handbook of Korean as a Second Language (2021/2022), Jeffrey J. Holliday chapter on vowels/fricatives. Summarizes modern Seoul vowel and sibilant variation; secondary synthesis, not a substitute for the primary acoustic data.
- Shin, Kiaer & Cha (2012), p.77, as cited in the project evidence registry. Documents vowel-conditioned initial and medial /h/ allophones; project keeps the scope explicit.
- Korean pronunciation appendix, pinned Wiktionary revision 80470052. Used only as a source-scoped transcription reference for [kx], [cç], [ɸ], [x], [ç], [ɥi] and some lateral/sibilant variants; it is community-maintained and shares lineage with WikiPron/SIGMORPHON, so it is not independent acoustic evidence.

## Implementation and acceptance status on current head

Current branch: `fix/narrow-affricate-tiebar-serialization-2026-12-01`, code head before this note: `10513ca51ff8258b19a06404af140cb46e24aecb`, PR #524 (draft).

- The v31 vowel-quality primary mappings and v30 affricate serialization are present in Python and Browser code.
- The consonant/glide rules listed above are already present in the current implementation as restricted primary mappings or provenance-bearing unselected variants; this note does not duplicate them or promote candidates automatically.
- System Verify run 46654727701 **FAILED**: Browser job reported 19 failing assertions and Python job reported 3 failing assertions. Some assertions still expect pre-v31 unmarked vowels; other failures concern missing/composed candidate expectations and require actual parity debugging. Clean wheel installation passed, but the overall System Verify is not green.
- Strict Narrow Exact/CER run 46654727774 **FAILED before producing the primary benchmark report**; its uploaded artifact contains only the optional-length audit. Therefore no official v31 Exact/CER result is available.
- Multi-engine diagnostic run 46654727952 **PASSED**; external UGTPHON diagnostic run 46654728144 **PASSED**. These do not replace System Verify or the strict primary Exact/CER acceptance gate.

## Next executable work

1. Repair the current v31 Python/Browser test failures against actual runtime outputs; do not merely weaken assertions. Preserve all existing candidate provenance, source spans, and Python/Browser parity.
2. Rerun System Verify and strict primary Exact/CER on the exact same head; inspect the produced report artifact before reporting any score.
3. Add paired segment-level error alignment for the families in this note, separating true segment substitutions from reference-layer notation differences and repeated token types.
4. Promote only the deterministic source-conditioned mappings already supported by the declared Narrow reference profile. Do not promote [ɭ], generalized [ʎ], coda [ɲ] before affricates, fortis [ɕ͈], [kx]/[cç], or a single universal ㅟ realization without exact-context acoustic adjudication.
5. Keep Narrow profile explicitly partial/research-only until the independent audio/speaker/task-matched IPA gate is satisfied.

No primary output change is claimed in this note. No benchmark score is inferred from candidate-oracle diagnostics.

## Addendum — 2025 ultrasound evidence and benchmark alignment (2026-12-01)

A newer primary articulatory study changes how three requested families should be interpreted:

- Ha & Hwang (2025), “An Exploratory Study on the Articulatory Positions and Variations of Korean Consonants”, *Journal of Korean Linguistics* 115, 329–364, DOI https://doi.org/10.15811/jkl.2025..115.010, used 3D/4D ultrasound to examine /t, n, s, tɕ, k/. Its abstract reports that /n/ remains alveolar and does **not** retract before /i/; /s/ retracts toward the palatal region before /i/, but this is usually partial and full palatal articulation is rare; /k/ shows the greatest place variability and may shift toward the palatal region before /i/. The abstract does not identify the speaker population/dialect or provide token counts, so those details remain unverified until the full paper is obtained.
- This is evidence **against a generalized orthography-only /n/→[ɲ] before front vowels**. It does not directly test coda /n/ immediately before /tɕ,dʑ,tɕʰ/, so it neither proves nor disproves that narrower environment. Kim (2011, p.23) only reports that rule in a literature-review summary attributed to Lee (1996); it is not the thesis's own experiment. The benchmark cluster is real, but without matched acoustic evidence it remains a reference-transcription variant, not a categorical primary rule.
- The same 2025 study supports a measurable /s/ retraction effect before /i/, but specifically describes mostly partial retraction. Therefore [ɕʰ] is a useful Narrow reference notation in the already restricted contexts, not a claim that every token is fully postalveolar. Do not extend it to every high/front/rounded nucleus, and do not infer the fortis /s͈/ result from lenis /s/.
- The /k/ result supports place movement before /i/, not the specific fricated transcriptions [cç], [kç] or [kx]; those remain source-scoped IPA conventions until an acoustic study of aspirated /kʰ/ in the exact contexts is available.

### Updated benchmark error profile (v31 diagnostic artifact, not accepted release benchmark)

The multi-engine diagnostic artifact for code head 10513ca51ff8258b19a06404af140cb46e24aecb reports strict primary Narrow metrics of UGTPHON 183/2,702 Exact (6.7728%), CER 23.8984%, and SIGMORPHON 0/998 Exact, CER 23.4420%. This artifact is a diagnostic report, not the acceptance run: the strict benchmark workflow on the later test-only head failed before emitting its primary report. Candidate-oracle diagnostics are excluded from these headline values.

Phone-aligned top substitutions in that diagnostic are:

| Family | UGTPHON | SIGMORPHON | Interpretation |
|---|---:|---:|---|
| l → ɭ | 543 / 372 types | 192 / 158 types | Large, but place/prosody/speaker-conditioned; not text-deterministic |
| l → ʎ | 33 / 33 types | 57 / 35 types | Mix of geminate/high-front coarticulation and reference notation; exact environment must be split |
| n → ɲ | not among top 25 | 43 / 42 types | SIGMORPHON-heavy; descriptive source support but no direct matched coda experiment |
| h → ɦ | 96 / 86 types | 33 / 33 types | Existing intervocalic primary covers some; post-sonorant cases remain variable |
| sʰ → ɕʰ | 28 / 7 types | not among top 25 | Concentrated in a small repeated type set; avoid treating occurrence count as independent evidence |
| s͈ → ɕ͈ | 34 / 26 types | 7 / 7 types | Fortis evidence remains mixed and is not inferred from lenis /s/ |
| kʰ → kx | 24 / 14 types | 11 / 11 types | Consistent reference spelling cluster, but exact aspirated-frication acoustics unverified |
| kʰ → ç | 21 / 16 types | not among top 25 | Separate IPA notation; not interchangeable with [kx] |
| h → β | 16 / 16 types | 10 / 10 types | Rounded medial /h/ allophone already represented by the source-conditioned profile |
| h → ɸ | 11 / 6 types | 11 / 11 types | Initial /hw/ reference convention; preserve distinction from [ɸʷ] |
| y → ɥ | not among top 25 | 11 / 11 types | ㅟ realization varies; no text-only speaker selector |

Counts are segment-token substitutions / unique token types, not independent speakers or accuracy estimates. The corpora are not speaker-matched acoustic gold. l→ɭ is the largest residual family, but its magnitude does not override the pause/prosody evidence. n→ɲ is concentrated in SIGMORPHON and must not be generalized from a benchmark-specific IPA convention.

### Revised implementation disposition

- **Keep as deterministic Narrow profile rules:** shared v31 vowel-quality mapping; word-initial and intervocalic vowel-conditioned /h/ mappings already implemented; the restricted onset /n/ and /s/ rules already implemented. Their status is profile-level, not universal speaker truth.
- **Keep as inspectable alternatives, not candidate-only dead ends:** coda /l/ [ɭ], high-front lateral [lʲ]/[ʎ], coda /n/ [ɲ]/[nj] before affricates, post-sonorant /h/ [ɦ]/[ʝ] and deletion, fortis [ɕ͈], aspirated velar [kx]/[cç]/[kç], and ㅟ [y]/[wi]/[ɥi]. These should be grouped by exact environment and profile; they cannot be selected from Hangul alone without choosing a speaker/reference convention.
- **Do not conflate IPA symbols:** [ɭ] is a retroflex lateral, [ʎ] a palatal lateral; [lʲ] is a palatalized alveolar lateral. [ɲ] is a palatal nasal, [nj] is a nasal plus glide; [ɥi] and [wi] are different glide sequences. [kx], [cç] and [kç] are not interchangeable. [ɸ] and [ɸʷ] retain different labialization information.
- The next actual engine improvement is not a blanket promotion: make each emitted alternative traceable to an exact Hangul environment, ensure Python/Browser parity, and expose profile choice explicitly when the realization depends on speaker or source convention. A candidate must not be emitted without an environment, provenance, and an explanation of why text cannot select it.


## Addendum — current-head strict v31 acceptance rerun (2026-12-01, 17:30 local)

The previously failing v31 tests were reconciled and the exact current PR head 633c3ec36ade9805a59aa5867b43227d2d5b0696 now has successful required CI:

- System Verify [46678055628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46678055628): Python regression/data integrity PASS; Browser regression/build PASS; clean wheel installation PASS; NIKL metadata-only inventory SKIPPED by workflow policy.
- Strict primary Narrow Exact/CER [46678054930](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46678054930): PASS, report artifact 15503762225.

| Dataset | Primary Exact | Primary CER |
|---|---:|---:|
| UGTPHON | 183 / 2,702 (6.7728%) | 23.8984% |
| SIGMORPHON | 0 / 998 (0%) | 23.4420% |

This is the first successful strict v31 report after the stale-test failures. It does not certify acoustic correctness: these are reference-string agreement scores against corpora with differing transcription conventions and no speaker/task-matched independent Narrow gold.

The strict report's character-level alignment mixes IPA phones with syllable-dot differences because the references omit syllable dots. For example, .→ɭ can appear as one edit even though the underlying phone contrast is /l/ vs [ɭ]. Do not treat the report's top character substitutions as phone-level counts; use the earlier phone-aligned diagnostic table for segment-family prioritization. The strict score itself must retain dots and all other symbols unchanged.

A deliberately over-broad offline sensitivity check replacing every primary l with ɭ reduced CER from 23.8984% to 22.0527% on UGTPHON and from 23.4420% to 21.5253% on SIGMORPHON; UGTPHON Exact rose from 183 to 218, while SIGMORPHON Exact remained 0. This is not an acceptable engine rule or benchmark score: the replacement ignores the distinction between coda [ɭ], geminate/onset [l]/[ʎ], prosody and speaker variation. It demonstrates that the lateral family is high impact, not that blanket retroflexion is linguistically justified.

### Updated execution ledger

- DONE_VERIFIED: v31 Python and Browser regression, build and parity checks covered by System Verify; clean wheel install; strict primary Exact/CER report generated and inspected.
- PARTIAL: contextual consonant/glide alternatives remain implemented with source environments and provenance, but their primary selection is not speaker-/audio-adjudicated.
- BLOCKED/EVIDENCE-LIMITED: choosing coda [ɭ], [ʎ], coda [ɲ], post-sonorant [ɦ]/[β]/[ɸ], fortis [ɕ͈], [kx]/[cç], or [y]/[wi]/[ɥi] for a particular token without a named speaker/reference profile or matched audio.
- DEFERRED: full independent speaker-/dialect-/style-matched Narrow IPA gold and acoustic validation.

The current PR remains a draft stacked on PR #523. Do not merge or call the prototype release-ready solely because these CI gates passed.


### Current strict-report phone-token alignment by requested family

The strict report artifact also contains a separate IPA-token alignment (longest-match affricates; dots removed for this diagnostic only; modifiers retained). This is not the scorer and does not alter Exact/CER. Counts below are phone-token substitutions / unique token types:

| Family | UGTPHON | SIGMORPHON | What the distribution says |
|---|---:|---:|---|
| l → ɭ | 543 / 372 | 192 / 158 | High-impact coda-lateral reference difference in both sets; still not a text-only categorical rule |
| l → ʎ | 33 / 33 | 57 / 35 | Separate palatal-lateral cluster; SIGMORPHON has more |
| n → ɲ | not in top 25 | 43 / 42 | Almost entirely SIGMORPHON-specific; not evidence for a shared primary rule |
| h → ɦ | 96 / 86 | 33 / 33 | Includes medial and post-sonorant contexts; separate those before any promotion |
| h → β | 16 / 16 | 10 / 10 | Rounded-vowel/approximant contexts; existing profile has conditioned [β] elsewhere, but not all /hw/ cases |
| h → ɸ | 11 / 6 | 11 / 11 | Primarily word-initial ㅎ + ㅘ/ㅝ/ㅙ/ㅞ reference notation; [ɸ] differs from [ɸʷ] |
| sʰ → ɕʰ | 28 / 7 | not in top 25 | UGTPHON count is concentrated in a small repeated-type set |
| s͈ → ɕ͈ | 34 / 26 | 7 / 7 | Cross-corpus fortis notation; cannot inherit lenis /s/ rule |
| kʰ → kx | 24 / 14 | 11 / 11 | Recurrent before ㅡ in both, but the exact [kx] acoustic realization is not independently validated |
| kʰ → cç | 21 / 16 | not in top 25 | Separate source-specific palatal-frication notation, not interchangeable with [kx] |
| y → ɥi | insertions: 34 / 31 types | insertions: 22 / 22 types | The reference often includes [ɥi] where primary is [y]; [ɥ] is a glide plus [i], not a simple substitution for [y] |

The UGTPHON and SIGMORPHON phone-level profiles are not symmetric: the coda nasal [ɲ] and fortis [ɕ͈] discrepancies are disproportionately SIGMORPHON, while lenis [ɕʰ] is disproportionately UGTPHON. A shared universal primary rule would therefore be a poor explanation. The [ɭ] discrepancy is shared and large, but its known pause/prosody/speaker conditioning still blocks automatic selection from spelling. The [ɸ] discrepancies cluster around /w/-initial ㅎ contexts, which should remain distinct from word-initial [ɸʷ] before ㅗ/ㅜ and intervocalic [β] before rounded nuclei.

**Implementation decision after this alignment:** no new consonant rule is promoted on this evidence alone. Existing rules and candidates are preserved; next admissible change must either (a) use an independently named reference profile with an explicit convention, or (b) be supported by matched audio and speaker metadata. The exact contexts already represented in Python and Browser should continue to be regression-tested; candidate existence is not primary accuracy.



## Addendum — v32 coda nasal palatalization before alveolopalatal affricates (2026-12-01)

### Evidence and rule boundary

Kim (2011), Chapter 2 §2.3, pp. 23–24, summarizes Ho-Young Lee (1996), *Korean Phonetics*: alveolar /n/ is described as palatalized [nj]/[ɲ] before /i, j, tɕ, tɕ͈, tɕʰ/, and [n] elsewhere. The accessible source is the thesis's literature review, not the original Lee volume and not a new acoustic experiment on these tokens. Source passage: https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf (printed pp. 23–24).

The v32 profile now applies the exact same-word coda environment /n/ before Hangul onsets ㅈ/ㅉ/ㅊ and selects compact [ɲ] as its primary profile representation; [nj] remains an explicit unselected alternative because the source describes both. This does not generalize to coda /n/ before other consonants, across spaces/word boundaries, or to all onset /n/ before /i/. It is a profile-level interpretation of a descriptive allophonic account, not a claim that every speaker/token has the same measured realization.

The strict v31 phone-aligned SIGMORPHON diagnostic contained 43 /n/→[ɲ] substitutions across 42 token types, with examples including 건축학, 관점, 군주 and 권총. UGTPHON did not place this edit in its top 25. These corpus observations motivated prioritization but are not treated as independent phonetic evidence and were not used to infer the rule environment.

### Implementation

- Python Narrow sequence post-pass changes the coda nasal to [ɲ] only when the following syllable is in the same word and has onset ㅈ/ㅉ/ㅊ.
- Python retains [nj] as the source-described unselected variant.
- Browser Narrow performs the same sequence-level update and updates the preceding narrow trace segment so IPA output and provenance stay aligned; [nj] is retained as a variant.
- The profile identifier/version is now `clippyfirst-korean-narrow-contextual-allophones-v32` / 32.
- Regression coverage includes 군주, 관점, 건축학, 권총; negative controls 관 다 and 관사; multi-site composition in 전자레인지; and lexical vowel-length composition in 전철.
- Broad/phonemic output and the separate Ukrainian adaptation path are unchanged.

### Verification state at this addendum

The test-first commits produced the expected red results on the old implementation. The first implementation CI exposed two expected composition updates: the lexical-length alternative for 전철 now composes with [ɲ], and Browser tests that formerly expected the coda nasal candidate as a separate output must now assert the new primary plus [nj] alternative. Those tests were updated. Current branch head after the implementation/test updates is recorded in the GitHub branch; the newest System Verify and strict benchmark are queued/pending at the time of this note. Therefore v32 is **PARTIAL pending current-head Python, Browser/build, clean-wheel and strict benchmark verification**. Do not claim the new rule has passed acceptance until those jobs complete successfully.


### Why v32 does not promote fortis /s͈/ → [ɕ͈]

Kong & Kang (2021), *Age and gender differences in the spectral characteristics of Korean sibilants*, is a directly relevant Seoul Korean production study: 39 adult speakers (19 female), 1,832 sibilant tokens, with word-initial and word-medial /s,s͈,tɕ,tɕ͈/ before /a,i/. The results are not a simple categorical /s͈/→[ɕ͈] rule. Older speakers' /s,s͈/ fricatives show lower spectral peaks before /i/ than before /a/, consistent with the conventional more retracted/palatalized realization. But young female word-initial tense fricatives before /i/ show age-related spectral fronting, with the paper explicitly describing these as closer to alveolar [s] than post-alveolar [ɕ]. Young male word-medial tense fricatives show a separate fronting pattern before /a/. Thus the direction and degree of the acoustic shift depend on age, gender and prosodic position; a higher spectral peak is not evidence for [ɕ͈] (it points in the opposite, more anterior direction).

Source: https://doi.org/10.13064/KSSS.2021.13.1.037; full text inspected at https://www.eksss.org/archive/view_article?pid=pss-13-1-37 (especially §§1–3, 39-speaker sample, stimulus design and results). The project source register already records this source as citation-only and non-adjudicating for the benchmark cohort.

**Implementation disposition:** keep s͈ → ɕ͈ as a source-scoped, unselected alternative, distinct from lenis sʰ → ɕʰ. Do not make it a global or merely /i/-conditioned primary rule without speaker/age/gender/position profile or matched audio. The same logic applies to s͈ → ʃ͈ before /y,ɥ/: it remains marginal and is not inferred from the lenis rule.


### Lateral error decomposition: coda/geminate retroflexion is not the same rule as palatalization

The v31 phone-aligned benchmark examples separate two phenomena that should not be merged:

- /l/→[ɭ] examples include 사진들 (word-final coda), 굴러가고 (geminate /ll/), 클래스급 (preconsonantal/geminate sequence), and 정말 (word-final coda).
- /l/→[ʎ] examples include 올린, 달린, 꼴리다, and 기술력인줄. These contain a lateral geminate whose second member precedes /i/ or /j/ (e.g. /ll+i/, /ll+jʌ/); the first coda member and the palatalized second member are distinct positions.

Crosby & Dalola (2021), *Phonetic variation in the Korean liquid phoneme*, provides unusually useful direct evidence (12 standard-Korean speakers, six female/six male, under 40; 74 target words, with liquids in initial, intervocalic singleton, geminate, pre-coronal, pre-/h/ and word-final positions). It found: 99.3% tap intervocalically; 99.3% lateral in geminates; 100% lateral before pauses; 100% lateral before non-/h/ consonants; but word-final /l/ without a pause was only 45.5% lateral and 54.5% tap. Retroflexion was 54.839 times more likely before a pause, 3.204 times more likely preconsonantally, and 6.972 times more likely before /h/ than in the word-initial reference position. Speaker variation in utterance-final /kʌl/ ranged from 2.5% to 100% retroflex. The study also found significantly higher F2 before high-front vocoids (+254.49 Hz), supporting coarticulatory palatalization; it cites Kang (2017) for the more specific [ʎ] description before /i,j/.

Sources: https://doi.org/10.3765/plsa.v6i1.5002 (full text: https://journals.linguisticsociety.org/proceedings/index.php/PLSA/article/download/5002/4592/9038), especially pp. 701–710, Tables 1–5. The paper is CC BY 4.0.

**Implementation decision:** do not make [ɭ] a universal coda/geminate primary output. Text can identify coda, geminate and preconsonantal structure, but it cannot reliably infer an actual pause or the speaker-specific probability of retroflexion; punctuation is not a measured pause. The separate deterministic v33 rule for the second member of a same-word lateral geminate before /i,j/ has now been implemented: primary [ʎ], conservative gradient [lʲ] alternative, first coda member [l]. The implementation has positive cases 올린/달린/꼴리다/달려 and negative controls 몰라 (non-high-front geminate) and 라면 (singleton onset). The exact high-front set was narrowed to /i,j/; ㅟ and ㅡ are excluded. Current-head Python/Browser trace parity and strict benchmark are still required before acceptance.


### v33 implementation — geminate second-member [ʎ] before /i,j/

The v33 Narrow profile now selects [ʎ] on the second member of a same-word ㄹㄹ geminate when the following nucleus begins with /i/ or /j/ (ㅣ, ㅑ, ㅒ, ㅕ, ㅖ, ㅛ, ㅠ). The first/coda member remains [l]; it is not changed to [ɭ] by this rule. The conservative [lʲ] realization remains an unselected gradient alternative. The previous candidate set incorrectly included ㅟ and ㅡ; v33 narrows it to the actual /i,j/ environments studied/described by the cited sources.

Implementation is sequence-level in Python and Browser, with a shared rule ID `narrow-geminate-lateral-palatalization-before-high-front-vocoid`, trace provenance, and profile version 33. The existing [ɭ.ʎ] and [ʎ.ʎ] interaction candidates are retained separately from the new primary [ʎ] selection; [ɭ] remains an optional sociophonetic variant. Regression cases: 올린, 달린, 꼴리다, 달려; negative controls 몰라 and 라면; [lʲ] alternative and trace provenance assertions.

**Evidence boundary:** Crosby & Dalola (2021) directly measured a significant F2 increase (+254.49 Hz) before high-front vocoids, supporting gradient palatalization. The categorical [ʎ] description is Kang (2017) as summarized by Crosby & Dalola, not an independently inspected original source. Thus [ʎ] is a declared v33 reference-profile choice for this exact environment, not a universal speaker-level acoustic claim. Current-head System Verify and strict primary Exact/CER are pending; v33 remains PARTIAL until those gates pass.


 
## v33 current-head acceptance and interpretation (2026-12-01)

Current PR #524 HEAD: `6f899d7c60c461bce40a75f71f9b5024e9d53cab`.

The v33 implementation and its Python/Browser regression suite now pass on the same HEAD. System Verify [46721879395](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46721879395) passed Python regression/data integrity, Browser regression/build (1,688/1,688 tests), and clean wheel installation. Strict primary-only Exact/CER [46721879464](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46721879464) also passed.

| Dataset | Eligible | Scored | Primary Exact | Primary CER |
|---|---:|---:|---:|---:|
| UGTPHON | 2,703 | 2,702 | 183/2,702 (6.7728%) | 24.1844% |
| SIGMORPHON | 999 | 998 | 0/998 (0%) | 22.8199% |

Compared with v31, primary Exact counts are unchanged. UGTPHON CER is 0.2860 percentage points worse; SIGMORPHON CER is 0.6221 points better. This is mixed corpus behaviour, not an aggregate accuracy win. The strict scorer continues to preserve syllable dots and all IPA distinctions.

The remaining multi-engine IPA diagnostic [46721879391](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46721879391) is still pending without an allocated job. External UGTPHON, native-vs-g2pk, MeCab-Ko/kiwi morphology smoke/boundary agreement, morphology consensus, and exhaustive test-register extraction have completed successfully. These diagnostics do not establish acoustic correctness.

The v33 primary [ʎ] selection remains a declared reference-profile choice: Crosby & Dalola (2021) measured gradient F2 enhancement before high-front vocoids, while the categorical [ʎ] description is secondary (Kang 2017 as summarized in Crosby & Dalola). It is not an independently inspected source or token-matched audio validation. The nasal [ɲ] selection likewise relies on Lee (1996) as summarized by Kim (2011), not a matched acoustic experiment. Keep [ɭ] distinct and optional; do not infer pauses or speaker-specific retroflexion from spelling.

**Disposition:** code/CI acceptance is DONE_VERIFIED; phonetic validity remains PARTIAL and the profile is research-only. Do not merge/release on the strength of CI alone.

 
**Documentation-only follow-up:** subsequent commits on this branch update the README, master handoff, coverage matrix, audit and discrepancy analysis. They do not change the Python/Browser engine, datasets, profile or tests. The implementation and test state represented by this acceptance snapshot is the verified code state at `6f899d7c60c461bce40a75f71f9b5024e9d53cab`; PR #524 now has documentation-only descendants. Do not mistake the earlier 6f899d7 code SHA for the final branch HEAD.

 
## Residual consonant-family decision gate — v33 artifact review (2026-12-01)

The v33 strict report's row-level output sets were inspected for the remaining `h→ɦ`, `l→ɭ`, and aspirated-velar families. The figures below are a deliberately permissive *candidate-coverage diagnostic*: for each gold row, check whether any primary/variant output matches after removing syllable dots. This is not Exact, is not CER, is not candidate precision, and cannot change the strict NFC-preserving benchmark.

| Gold sequence | Gold rows | Primary Exact | Candidate-set matches after dot removal |
|---|---:|---:|---:|
| `ɦ` | 164 | 0 | 152 |
| `ɭ` | 491 | 0 | 467 |
| `kx` | 17 | 0 | 17 |
| `kç` | 21 | 0 | 18 |
| `cç` | 0 | 0 | 0 |

### Decisions

- **Post-sonorant `h→ɦ`: keep candidate-only.** The existing generator is restricted to same-word sonorant-coda + ㅎ contexts and retains separate voiced/lenited, deletion, and composed [ʝ] hypotheses. Kang & Lee (2019) studied only three Seoul and three Gwangju speakers in their 50s reading five stories; weakening/deletion differed by dialect and was treated as optionality. Um (2014) shows that even when /h/ is not acoustically manifested, the preceding sonorant remains shorter, so an IPA deletion candidate does not mean acoustic silence. Orthographic input lacks speaker dialect, speech rate, accentual-phrase position and secure stem/non-stem affiliation. No orthography-only primary [ɦ] rule is justified.
- **Coda `l→ɭ`: keep candidate-only.** The existing candidate conditions on preceding-vowel class, following place, syllable/word position and geminate structure. Crosby & Dalola (2021) find retroflexion particularly prevalent near pauses; Crosby (2024) reports dialect/gender/style conditioning; Crosby & Seo (2025) measure continuous CoG effects, not a categorical phone decision. Pause, speaker and dialect cannot be inferred from spelling. Do not promote all word-final or all preconsonantal codas to [ɭ].
- **Aspirated velar `kʰ→kx/cç`: keep candidate-only and keep the symbols distinct.** The existing rule exposes [kx] before ㅡ /ɯ/ and [cç] before /i,j/, with [kç] retained separately as a benchmark-correlated notation candidate. The appendix source is community-maintained, not a speaker-matched acoustic study. Song, Kim & Cho (2023; 22 speakers) find gender-conditioned weakening of the lenis–aspirated velar distinction, but do not establish a categorical [kx] or [cç] release in those vowel contexts. The corpus's 17 [kx] and 21 [kç] rows are reference evidence, not independent acoustic confirmation; there are no [cç] gold rows in this benchmark. No new primary rule is added.
- **Coda `n→ɲ`: v33's scoped rule remains in place**, but the five illustrative words 군주/관점/건축학/권총/한쪽 are not present in the UGTPHON scored split. Its evidence and positive/negative regression tests are therefore separate from the reported corpus score.

**Interpretation:** these are not cases where the engine simply lacks a conditional. The conditions are partly known and are already represented in the candidate generator. The missing variables (pause, dialect, speaker, morphology, speech rate, accentual phrase, or independently adjudicated release gesture) are not reliably available from ordinary Hangul text. The next legitimate promotion gate is a named speaker/dialect/prosodic profile or rights-cleared matched audio/expert narrow-IPA adjudication—not a global replacement based on benchmark frequency.

**Research sources:** Kang & Lee (2019), DOI 10.17290/jlsk.2019..84.175; Um (2014), DOI 10.17959/sppm.2014.20.3.357; Crosby & Dalola (2021), DOI 10.3765/plsa.v6i1.5002 (CC BY 4.0); Crosby (2024), DOI 10.20405/kl.2024.02.102.63; Song, Kim & Cho (2023), DOI 10.13064/KSSS.2023.15.1.019 (CC BY-NC 4.0). These are source-backed contextual constraints, not proof that every candidate token realizes the candidate phone.


## v33 exact-head residual review — 2026-12-01

The paired v33 artifact 15527368259 (run [46723993899](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993899)) was reanalysed after removing only syllable dots from both primary and gold strings. This avoids Levenshtein alignment drift caused by a separator being present on only one side.

| Residual family | UGTPHON aligned edits | SIGMORPHON aligned edits | Decision |
|---|---:|---:|---|
| [l] versus [ɭ] | 545 | 190 | Keep [ɭ] context-/speaker-/pause-conditioned; no orthography-only primary replacement |
| [ɲ] versus [n] | 123 | 43 | Retain scoped [ɲ] primary and document corpus notation disagreement |
| [h] versus [ɦ] | 98 | 37 | Keep [ɦ] and deletion unselected after sonorant codas |
| Sibilant place [s] versus [ɕ] | 64 | 12 | Do not infer fortis [ɕ͈] from lenis [ɕʰ]; retain source-scoped candidates |
| [kʰ] versus [kx]/[kç] | candidate-correlated | candidate-correlated | Keep distinct candidates; no direct matched acoustic evidence |
| [y] versus [ɥi] | 0 | 22 | Preserve /ㅟ/ alternatives; source and cohort differences remain |
| [ɛ] versus [ɛ̝] | 463 | 0 | Preserve corpus-specific nucleus convention; no universal choice |
| [ʌ̹] versus [ɘː] | 0 | 24 | Treat as length-/lexeme-specific reference notation, not short-vowel allophony |

Counts are character-alignment diagnostics, not independently adjudicated phone errors. In particular, [h]→[ɦ] rows are overwhelmingly coda-sonorant + ㅎ, but Kang & Lee (2019) show that voicing/deletion varies by dialect and speaker, while Um (2014) demonstrates that apparent deletion can leave measurable effects on the preceding sonorant. The benchmark transcription is not sufficient to select [ɦ] for every token.

The [s͈] decision remains unchanged. Kong & Kang (2021) is not evidence for a categorical [ɕ͈] primary: the study reports age-, gender- and position-conditioned spectral variation, including younger-female word-initial fronting toward alveolar [s]. The existing [ɕ͈] remains an unselected candidate; no new primary rule is justified.

**Outcome:** v33 phonetic primary rules are preserved. The only accepted change in this continuation is the separate strict and dot-normalized primary scoring contract. This is intentional evidence gating, not a claim that residual errors have been solved.
