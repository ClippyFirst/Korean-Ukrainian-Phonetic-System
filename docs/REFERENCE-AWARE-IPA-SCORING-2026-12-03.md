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
| Unreleased coda stop | Remove [ ̚ ] only in coda position; preserve aspiration, length and labialization modifiers | Seoul and both K-SPAN tracks |
| Seoul coda obstruent neutralization | In non-prevocalic coda position, labial stops map to [p], velar stops to [k], and coronal stops, fricatives, affricates and /h/ to [t]; coda laryngeal/manner distinctions neutralized by the Seoul rule are not retained | Seoul phonemic reference only |
| Seoul post-coda fortition | [k/t/p/s/tɕ] ↔ [k͈/t͈/p͈/s͈/tɕ͈] only on the next onset after a same-word coda whose representative is ㄱ/ㄷ/ㅂ; exact ㄼ exceptions follow NIKL §23; ㄺ-before-ㄱ is withheld for R016 | Seoul phonemic reference only |
| Lax sibilant palatalization | [ɕ] ↔ [s] (and [ɕʰ] ↔ [sʰ]) only for onset ㅅ before ㅣ/ㅖ/ㅑ; aspiration is preserved by this rule | Seoul and both K-SPAN tracks; tense /s͈/ is excluded |
| Lax sibilant aspiration notation | [sʰ] ↔ [s] only for onset ㅅ before source-described low/mid ㅏ/ㅐ/ㅓ/ㅗ; not before high vowels | Seoul and both K-SPAN tracks; preliminary acoustic source S016 |
| Intervocalic liquid allophony | [ɾ] ↔ [l] only between vowels | Seoul and both K-SPAN tracks |
| Coda lateral retroflexion | [ɭ] ↔ [l] only for a single coda ㄹ after a back-vowel nucleus and before a same-word labial, velar, glottal or lateral onset; word-final and pre-affricate cases are excluded | Seoul and both K-SPAN tracks |
| Coda lateral tap before /h/ | [ɾ] ↔ [l] only for same-word coda ㄹ before onset ㅎ | Seoul and both K-SPAN tracks |
| Geminate lateral palatalization | [ʎ] ↔ [l] only for coda ㄹ + onset ㄹ before a high-front/glide nucleus | Seoul and both K-SPAN tracks |
| Coda nasal palatalization | [ɲ] or [nj] ↔ [n] only for same-word coda ㄴ before onset ㅈ/ㅉ/ㅊ | Seoul and both K-SPAN tracks |
| Front-rounded vowel variation (ㅟ) | [y] ↔ [wi] ↔ [ɥi] ↔ [ø] only when Hangul ㅟ and IPA candidate counts agree; [ø] is not used if the same word also contains ㅚ | Seoul and both K-SPAN tracks |
| Front-mid rounded vowel variation (ㅚ) | [ø] ↔ [we] only when Hangul ㅚ and IPA candidate counts agree; [ø] assignment fails closed if ㅟ is also present | Seoul and both K-SPAN tracks |
| Seoul /h/ allophones | Context-matched [ç], [x], [ɸʷ], [ʝ], [ɣ], [β], [ɦ] ↔ /h/ for a single ㅎ onset; postsonorant [ɦ]/[β] accepted only in documented contexts | Seoul phonemic reference only |
| Lenis stop voicing | [ɡ] → /k/, [d] → /t/ and [b] → /p/ only between voiced segments | Seoul phonemic reference only |
| Lenis affricate voicing | [dʑ] → /tɕ/ only between voiced segments | Seoul phonemic reference only |
| Vowel symbol convention | [ɨ] ↔ /ɯ/ | Seoul phonemic reference only |

K-SPAN remains surface-phonetic: it preserves stop voicing and stop aspiration, and preserves sibilant place outside the explicit onset-ㅅ palatal context. It nevertheless accepts the explicitly bounded coda-liquid, coda-nasal, ㅟ, lax-sibilant and coda-release variants above; these are not blanket collapses.

## Contrasts retained

The scorer does not globally merge stop aspiration, fortisness, vowel length, unconditioned [ɡ]/[k], [d]/[t], [dʑ]/[tɕ], [ʌ̹] with [ə]/[ɐ], onset unreleased-stop notation, or coda /l/ before affricates. Seoul's lax [ɕ]~ /s/ rule is limited to Hangul onset ㅅ before ㅣ/ㅖ/ㅑ; tense /s͈/ remains distinct there. In contrast, Seoul coda neutralization is a separate licensed process: laryngeal and manner distinctions of coda obstruents neutralize to homorganic [p], [t] or [k] before another consonant or a word boundary. The context rules fail closed when their Hangul or IPA environment is absent or ambiguous.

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

- **Coda obstruent neutralization:** in non-prevocalic coda position, Korean obstruents neutralize to unreleased homorganic [p̚]/[k̚] or coronal [t̚]. This includes coda /h/ and coronal fricatives/affricates. The scorer now canonicalizes the coda category on the Seoul phonemic track only. It does not apply this collapse to K-SPAN's surface-phonetic WorldBet references. Fortis/tense and aspirated coda distinctions are neutralized where the Seoul coda rule applies; the source literature notes that some underlying tense coda stops are distributionally restricted, but the surface neutralization itself is not excluded.
- **Lax /s/ palatalization:** Seoul /s/ has a context-conditioned [ɕ] realization before high-front /i/ (and the cited descriptions include /j/ contexts). The scorer accepts [ɕ]~ /s/ only before /i, j/ on the Seoul phonemic track. It does not collapse the tense /s͈/ series because its palatalization is less consistent across speakers and descriptions. K-SPAN remains unchanged until its WorldBet transcription convention is independently established for this detail.

The IPA tokenizer now attaches modifier letters (e.g. aspiration, labialization, palatalization and length) to their segment for context-aware rule application. The reported CER remains codepoint-based, as defined by the benchmark contract; grouping modifiers does not itself create an equivalence or change the CER unit.

Evidence:
- Kim & Jongman (1996), “Acoustic and perceptual evidence for complete neutralization of manner of articulation in Korean,” *Journal of Phonetics* 24(3), DOI: [10.1006/jpho.1996.0016](https://doi.org/10.1006/jpho.1996.0016).
- *The Cambridge Handbook of Korean Linguistics* (2022), “Phonology: An Overview,” DOI: [10.1017/9781108292351.003](https://doi.org/10.1017/9781108292351.003), discussion of unreleasing and coda neutralization.
- Kang (2010), “Coarticulation effects of Korean sibilant /s/ before a high front segment,” DOI: [10.17959/sppm.2010.16.1.3](https://doi.org/10.17959/sppm.2010.16.1.3).
- Kong & Kang (2021), “Age and gender differences in the spectral characteristics of Korean sibilants,” *Phonetics and Speech Sciences* 13(1), DOI: [10.13064/KSSS.2021.13.1.037](https://doi.org/10.13064/KSSS.2021.13.1.037).

The sources establish the phonological/phonetic processes, not that every dataset transcribes every variant. The implementation is therefore profile-scoped rather than globally applied.


### 2026-12-04 scoring correction — preserve /ɛ/ versus /e/

The first scorer implementation had a special case mapping raised [ɛ̝] directly to [e]. That was too permissive: removing the narrow raising diacritic must recover the base vowel [ɛ], not change its phonemic identity to [e]. The normalizer now applies the same base-preserving rule to [ɛ̝] as to other selected narrow vowel-quality marks. Regression tests require [ɛ̝]~[ɛ] to match and [ɛ̝]~[e] to remain distinct in both Seoul and K-SPAN profiles. This is particularly important because K-SPAN's WorldBet mapping separately encodes E as [ɛ] and e as [e].


## 2026-12-04 Hangul-conditioned accepted alternatives

The scorer now receives the aligned Hangul token from every engine occurrence row. This is necessary because several Korean variants cannot safely be recognized from IPA strings alone. The context is used symmetrically for the prediction and every gold reference; it is not used to select an engine candidate.

New accepted classes:

- **Coda ㄴ before ㅈ/ㅉ/ㅊ:** [ɲ] and [nj] are accepted against [n] only in that same-word environment. The basis is the source-scoped Lee (1996) description summarized by Kim (2011); this is a reference-compatibility alternative, not a claim that every speaker palatalizes the nasal.
- **Coda ㄹ retroflexion:** [ɭ] is accepted against [l] only after a back-vowel nucleus and before a same-word labial, velar, glottal or lateral onset. Word-final cases are not accepted because the benchmark has no pause/prosodic-boundary evidence. Coda ㄹ before affricates is excluded.
- **Geminate lateral:** [ʎ] is accepted against [l] only in same-word coda ㄹ + onset ㄹ before a high-front/glide nucleus. The separate coda-ㄹ-before-affricate [ʎ] hypothesis remains excluded.
- **Coda ㄹ before onset ㅎ:** [ɾ] is accepted against [l] only in that exact same-word context.
- **ㅟ:** [y], [wi], [ɥi] and source-attested [ø] are accepted as alternatives only when the number of Hangul ㅟ nuclei equals the number of IPA candidate sequences. If ㅚ is also present, [ø] is not assigned to either vowel class without an unambiguous pattern count. This prevents a word-level ㅟ somewhere from licensing unrelated /wi/ sequences elsewhere.
- **Lax /s/ place and aspiration notation:** [ɕ]~[s] is accepted only for onset ㅅ before ㅣ/ㅖ/ㅑ. Predictable [sʰ] aspiration is ignored only on a single Hangul onset ㅅ because WorldBet/broad phonemic references do not consistently mark it. Stop aspiration and the tense /s͈/ series remain distinct.
- **Seoul /h/ allophones:** the phonemic Seoul profile accepts [ç], [x], [ɸʷ], [ʝ], [ɣ], [β] and [ɦ] only when the single Hangul ㅎ onset and following nucleus license that allophone. After a sonorant coda, [ɦ] and the source-scoped rounded [β] variant are accepted; postsonorant [ʝ], deletion, and ambiguous multiple-ㅎ words remain excluded.

Context handling is fail-closed: ambiguous multiple lateral, sibilant or /h/ sites are not normalized. The matrix now passes the aligned Hangul token to all baseline-engine and Narrow-primary comparisons, while the output summary continues to omit row-level corpus strings.

Evidence register:
- Coda neutralization: Kim & Jongman (1996), DOI 10.1006/jpho.1996.0016; *Cambridge Handbook of Korean Linguistics* (2022), DOI 10.1017/9781108292351.003.
- Coda nasal palatalization: Kim (2011), UCL thesis, [full text](https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf), summarizing Lee (1996).
- Coda lateral retroflexion: Crosby & Dalola (2021), DOI 10.3765/plsa.v6i1.5002; Shibata et al. (2024), DOI 10.21437/issp.2024-5; Lee & Sohn (2025), DOI 10.15738/kjell.25..202509.1281.
- Geminate lateral palatalization: Kang (2017), as summarized in Crosby & Dalola (2021), DOI 10.3765/plsa.v6i1.5002.
- /h/ allophones and postsonorant variation: Shin, Kiaer & Cha (2012), DOI 10.1017/CBO9781139342858.006; Kang & Lee (2019), DOI 10.17290/jlsk.2019..84.175; Oh (2008), source PDF linked from the project's evidence registry.
- /s/ coarticulation: Kang (2010), DOI 10.17959/sppm.2010.16.1.3; lax-sibilant aspiration before low/mid vowels and its absence before high vowels: Holliday & Reidy (2016), “Dynamic aspects of the production and perception of Korean sibilant fricatives,” LabPhon 15 Satellite Workshop poster (2016), [poster PDF](https://jjholliday.github.io/files/Holliday%20%26%20Reidy%202016.pdf).
- ㅟ variation: *Cambridge Handbook of Korean Linguistics* (2022), DOI 10.1017/9781108292351.003, and Kim (2011), UCL thesis above, which also notes [ø] among variable /wi/ realizations.
- ㅚ variation: Oh (2012), BanGyo-eoMunYeonGu 32, pp. 173–202 (source S060/E030); Eychenne & Jang (2015), Phonetics and Speech Sciences 7(2), pp. 119–129 (source S061/E031).

These correspondences are alternative-aware scoring rules, not deterministic engine-output rules or acoustic adjudications. In particular, gradient [ɭ] and variable postsonorant [ɦ] are not treated as universal pronunciations.


### Coda release normalization guardrail

Removing the unreleased marker [ ̚ ] no longer discards other modifiers on the same segment. For example, K-SPAN accepts [pʰ̚]~[pʰ] but not [pʰ̚]~[p], [pː̚]~[p] or [pʷ̚]~[p]. Seoul's separate coda-neutralization rule may collapse a licensed aspirated coda stop after release notation is normalized; K-SPAN preserves stop aspiration. This prevents the serialization rule from silently erasing independent phonetic features.


The Hangul context parser preserves word boundaries. Same-word processes (coda nasal/lateral interactions and /h/ allophones) are disabled when the supplied token contains multiple words; the scorer does not infer cross-word sandhi from an IPA string with stripped separators.


R006 liquid-assimilation correction: uniqueness is evaluated on the actual IPA coda–onset match, not by requiring the entire word to contain exactly one lateral. The prior whole-word lateral-count guard incorrectly rejected `설날` (`sʌlnal`~`sʌllal`) because a separate final /l/ is present. The scorer now permits unrelated laterals elsewhere in the same word while still requiring exactly one matching R006 coda–onset sequence; the existing regression test covers this case. Same-word Hangul boundary checks remain mandatory.


Coda-neutralization evidence clarifies an important scope distinction: tense /s͈/ is excluded from the onset palatalization equivalence, but coda /s͈/ may still neutralize to [t] under the separate Seoul coda rule. The same positional distinction applies to stop laryngeal contrasts. See the coda-neutralization analysis in Kim & Jongman (1996), DOI 10.1006/jpho.1996.0016, and the Seoul phonology discussion in the Cambridge Handbook of Korean Linguistics (2022), DOI 10.1017/9781108292351.003.


### 2026-12-04 — R008 post-coda fortition as a Seoul phonemic crosswalk

A narrow-to-broad reference mismatch also arises when the primary output records predictable tensification after a same-word obstruent coda but the Seoul SLR113 phonemic reference retains the underlying lenis onset. The scorer now accepts [k͈]~[k], [t͈]~[t], [p͈]~[p], [s͈]~[s] and [tɕ͈]~[tɕ] only on the onset immediately following a same-word coda whose NIKL representative is ㄱ, ㄷ or ㅂ. It does not collapse onset fortisness elsewhere, does not cross Hangul word boundaries, and is not applied to K-SPAN's surface-phonetic WorldBet profiles. The R008 Hangul context mirrors the executable rule implementation, including the special 밟- and 넓죽/넓둥/넓적 representatives and the ㄺ-before-ㄱ R016 exception. Tests cover 학교, 국밥, 밟고, a non-triggering 넓고 case, word-boundary negative control and K-SPAN negative control. Evidence: NIKL Standard Pronunciation Rules §23 (the repository's R008 rule scope and source register); the general Seoul coda/fortition interactions are also discussed in the Cambridge Handbook of Korean Linguistics (2022), DOI 10.1017/9781108292351.003.


### 2026-12-04 — source-attested rounded-vowel alternatives

The accepted class for ㅟ now includes source-described monophthongal [ø] in addition to [y], [wi] and [ɥi] (Kim 2011, S020/E083). Hangul context and pattern counts are required; if ㅚ is also present, [ø] is not assigned to ㅟ because the IPA symbol is shared. The ㅚ class separately accepts [ø]~[we] from Oh (2012, S060/E030) and contemporary diphthong descriptions (Eychenne & Jang 2015, S061/E031). These are bounded pronunciation alternatives, not universal replacements. Tests include missing-context, wrong-vowel and mixed-ㅟ/ㅚ ambiguity controls.
