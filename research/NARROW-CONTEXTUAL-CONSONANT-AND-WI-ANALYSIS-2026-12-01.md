# Narrow contextual consonant and ㅟ allophone review — 2026-12-01

## Scope and decision rule

This review covers the non-vowel mismatches requested for Narrow IPA: coda/geminate lateral [l ~ ɭ ~ ʎ], nasal [n ~ ɲ], /h/ place and voicing variants [ç, x, ɸ(ʷ), β, ɦ], sibilant fronting [sʰ ~ ɕʰ] and [s͈ ~ ɕ͈], aspirated velar frication [kʰ ~ kx/cç], and the front-rounded nucleus ㅟ [y ~ wi ~ ɥi].

A deterministic primary rule is permitted only when the source environment is observable from Hangul and the cited source supports that environment. If the realization depends on pause/prosodic phrasing, speaker, dialect, age, speech rate, morphology not represented in the input, or acoustic detail, retain a typed unselected variant. Corpus correlations are not token-level acoustic adjudication.

## Findings and engine disposition

### 1. Korean liquid ㄹ: [l], [ɭ], [ʎ]

- The stable positional baseline remains [ɾ] in ordinary onset position and [l] in coda and geminate positions.
- Crosby & Dalola (2021) confirm gradient lateral palatalization before high-front vocoids and find retroflexion particularly near pauses. The latter is therefore not reliably inferable from Hangul alone; a word-final character is not proof of an utterance-final pause.
- Their study supports a distinction between a gradient [lʲ]-like realization and categorical [ʎ]; the categorical [ʎ] description is reported through earlier literature. Do not replace every /l/ with [ɭ] or [ʎ].
- The current engine appropriately keeps coda [ɭ] as an unselected prosody-/speaker-conditioned variant and exposes [lʲ], [ʎ], and composed [ɭ.ʎ] variants in geminate contexts. The remaining actionable work is to adjudicate the geminate [ʎː] profile against a primary description and to ensure the Python and Browser paths agree. Do not promote coda [ɭ] to primary from orthography alone.

Sources:
- Crosby & Dalola 2021, *Phonetic variation in the Korean liquid phoneme*, PLSA 6(1), DOI 10.3765/plsa.v6i1.5002. CC BY 4.0: https://doi.org/10.3765/plsa.v6i1.5002
- Shibata, Hsieh & Chang 2024, *Allophones of Korean /l/: a classification using EMA*, four Standard Korean speakers; substantial within- and between-speaker variation: https://www.isca-archive.org/issp_2024/shibata24_issp.html
- Ahn 2017, *An Acoustic Study of the Word-final Lateral Approximant in Korea*, DOI 10.30961/lr.2017.53.2.231: https://doi.org/10.30961/lr.2017.53.2.231

### 2. Nasal ㄴ: [n] ~ [ɲ]

- The UCL thesis review describes /n/ as [nj]/[ɲ] before /i, j/ and alveolo-palatal affricates, with other contexts retaining [n]. It also distinguishes /wi/ contexts with labial-palatalized nasals [nɥ]/[ɲw].
- This supports a source-conditioned rule, but it does not license blanket replacement of every coda or onset /n/. Morphological /n/-insertion before [j] is a separate process and must not be confused with allophonic palatalization of an existing /n/.
- Current primary onset palatalization before glide-initial nuclei is implemented. Coda /n/ before an alveolo-palatal affricate remains an unselected candidate in the current engine. Promotion should be limited to same-word, directly adjacent /n + tɕ, tɕ͈, tɕʰ/ environments after the coda/onset representation and cross-runtime parity are verified; do not infer morphology across spaces.

Sources:
- Kim 2011, UCL dissertation, *An acoustic, aerodynamic and perceptual investigation of word-initial denasalization in Korean*, especially the literature review of contextual nasal place: https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf
- Ahn 2008, *The Korean /n/-insertion before [j] as [nasal] insertion*, DOI 10.17959/sppm.2008.14.3.371: https://doi.org/10.17959/sppm.2008.14.3.371
- Ahn 2009, *Two distinct patterns of Korean /n/-insertion*: https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001373412

### 3. /h/ allophones: [ç], [x], [ɸʷ], [ʝ], [ɣ], [β], [ɦ]

- The source's principal conditioning is position plus following vowel: word-initial /h/ has [ç] before /i,j/, [x] before /ɯ/, [ɸʷ] before /u,o,w/, and [h] elsewhere; word-medial intervocalic /h/ has voiced counterparts [ʝ,ɣ,β,ɦ] in the corresponding vowel classes.
- This is an appropriate deterministic Narrow rule because position and following Hangul nucleus are visible in the input. Preserve the distinction between word-initial and intervocalic contexts. In particular, [β] is the voiced rounded-vowel counterpart; [ɸʷ] is the word-initial rounded counterpart.
- After a sonorant coda, the realization/weakening/deletion of /h/ is more variable and depends on morphology, dialect, prosody and speech rate. Keep [ɦ]/[ʝ], deletion, and liquid interactions as unselected variants; do not extend the intervocalic rule to every postsonorant context.
- The Python and Browser runtimes already contain the main position-/vowel-conditioned mapping. The current CI failures include regression in the Python candidate-composition tests, not evidence that these main allophones should be removed.

Sources:
- Shin, Kiaer & Cha 2012, *The Sounds of Korean*, chapter 4, Table 4.6, p.77, DOI 10.1017/CBO9781139342858.006: https://doi.org/10.1017/CBO9781139342858.006
- Chung 2007, *Ecology of PF*: https://linguistics.uconn.edu/wp-content/uploads/sites/1842/2020/05/ChungI-2007-Ecology-of-PF-A-study-of-Korean-Phonology-and-Morphology-in-a-Derivational-Approach.pdf
- Oh 2008, *The Phonetics and Phonology of Korean /h/*: https://www.krm.or.kr/data/frbr/file/2008/KoreaUniv/pdf2/20081110155125841236.pdf
- Kang & Lee 2019, DOI 10.17290/jlsk.2019..84.175: https://doi.org/10.17290/jlsk.2019..84.175

### 4. Sibilants: [sʰ] ~ [ɕʰ], [s͈] ~ [ɕ͈]

- Shin, Kiaer & Cha (2012), Table 4.6, describes lax /s/ as [ɕ] before /j, i, wi/ and [s] elsewhere; tense /s͈/ is [ɕ͈] before /j, i/ and [s͈] elsewhere.
- The current project retains aspiration in its Narrow corpus convention for lax /s/, so the corresponding output spellings are [ɕʰ] and [sʰ]. That aspiration is a project/corpus transcription convention and should not be attributed to the cited book's table.
- The current primary rule covers only a subset of glide-initial nuclei and ㅣ. The cited table supports extending the lax palatalization environment to the full /j/-initial set and ㅟ (/wi/), subject to verifying the runtime's source-nucleus parsing. The ㅟ combination may instead surface as [ɕʰɥi] or [ʃʰɥi] under further iterative palatalization; keep that combination separately evidenced.
- Fortis [ɕ͈] is less settled: the current evidence register identifies conflicting acoustic reports and only a limited word-initial study. Keep [ɕ͈] optional until the conflicting evidence is reconciled; do not apply it indiscriminately to all /j/ contexts.

Sources:
- Shin, Kiaer & Cha 2012, Table 4.6, DOI 10.1017/CBO9781139342858.006: https://doi.org/10.1017/CBO9781139342858.006
- Holliday & Reidy 2016, preliminary fortis sibilant discussion: https://jjholliday.github.io/files/Holliday%20%26%20Reidy%202016.pdf
- Seoul fortis sibilant study, DOI 10.13064/KSSS.2021.13.1.037: https://doi.org/10.13064/KSSS.2021.13.1.037
- Gradual Korean palatalization as coarticulation, Journal of Phonetics 40(1), DOI 10.1016/j.wocn.2011.07.004: https://doi.org/10.1016/j.wocn.2011.07.004

### 5. Aspirated velar ㅋ: [kʰ], [kx], [cç]

- The current engine exposes [kx] before ㅡ and [cç]/[kç] before ㅣ or /j/-initial nuclei as unselected variants, based primarily on the Korean pronunciation appendix. This is weaker evidence than the peer-reviewed /h/ and liquid sources.
- Do not promote [kx] or [cç] to primary until a primary acoustic/articulatory source and a clear transcription convention are pinned. Keep [cç] (the source's palatalized release) distinct from benchmark [kç] spelling; they are not interchangeable strings.

Source:
- Pinned Korean pronunciation appendix (community-maintained; candidate evidence only): https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052

### 6. ㅟ: [y] ~ [wi] ~ [ɥi]

- ㅟ must not be globally rewritten to one phone. The current reference profile uses [y] as primary, with a source-conditioned [wi] alternative in strong word-/syllable-initial position and [ɥi] after consonants. Speaker, dialect, age and style affect the glide's realization.
- Kim-Renaud's synthesis describes [wi] and [ɥi] variants and notes contextual weakening/assimilation. The UCL thesis also describes [nɥ]/[ɲw] before /wi/ and [ɥi] as one realization. This justifies retaining both [wi] and [ɥi] with explicit environment metadata, not collapsing them.
- In particular, /s + ㅟ/ may show iterative palatalization, so [ɕʰɥi] is a composed context variant rather than a generic mapping for all ㅟ.
- Current engine already exposes positional [wi]/[ɥi] variants and composed sibilant+ㅟ variants. Keep [y] primary unless the selected target profile explicitly chooses a contemporary speaker cohort.

Sources:
- Kim-Renaud 2022, *Korean: A Linguistic Introduction*, DOI 10.1017/9781108292351: https://doi.org/10.1017/9781108292351
- Kim 2011, UCL dissertation: https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf
- Suh & Hwang 2016, *The Korean Prevocalic Palatal Glide*, DOI 10.1159/000444189: https://doi.org/10.1159/000444189

## Current implementation / verification status

- Existing deterministic Narrow rules preserved: onset ㄴ before glide-initial nuclei; the main word-initial/intervocalic /h/ allophone map; current partial /s/ fronting; shared v31 vowel-quality mapping.
- Existing variants preserved: coda [ɭ], geminate [lʲ]/[ʎ], coda-nasal palatalization before affricates, postsonorant /h/ voicing/deletion and liquid interactions, ㅋ [kx]/[cç], ㅟ [wi]/[ɥi], and iterative sibilant+ㅟ combinations.
- No new primary allophone was promoted in this review because the active v31 branch currently fails its System Verify and strict Narrow benchmark workflows. The failures include old test expectations, corrupted metadata test strings (e.g. "than" changed to "tha̠n"), and candidate-composition regressions. These must be fixed and all relevant CI rerun before a new profile version is accepted.
- The aggregate-only diagnostic artifact for run 46654727952 completed successfully. It is explicitly diagnostic and aggregate-only; it does not provide token-level adjudication or authorize changing primary rules. The strict benchmark run 46654727774 failed, so no v31 strict Exact/CER result is claimed.
- This document is a research disposition, not a claim that v32 implementation or verification is complete.
