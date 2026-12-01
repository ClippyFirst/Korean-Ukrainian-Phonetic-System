# Korean narrow-IPA discrepancy evidence addendum — 2026-12-01

## Scope and evidence status

This addendum records a second literature pass against the v33 benchmark discrepancy families. It supplements, rather than replaces, the existing discrepancy analysis and source register. The full Consensus synthesis and cited references are preserved in the Undermind workspace file [Consensus discrepancy-family evidence review 2026-12-01](https://app.undermind.ai/projects/de353992-202a-4b09-bf19-47932f80e426?path=/repository-continuation/Consensus%20discrepancy-family%20evidence%20review%202026-12-01.md). Full-text extraction was performed for Shibata et al. (2024), Kang & Kong (2016), Sung (2014), and Schweizer, Ahn & Kwon (2026). Abstract-level evidence from the broader search is labelled accordingly below.

## Findings that change or sharpen implementation decisions

### 1. Korean /l/: keep syllable-position allophony; do not promote [ɭ]

The familiar broad distinction /l/ → [ɾ] in onset versus [l] in coda/geminate remains the safe baseline. Narrow retroflexion is not a universal coda rule. Shibata et al. (2024; DOI 10.21437/issp.2024-5) used EMA with four standard-Korean speakers in their 20s (two women, two men), with /l/ and /n/ in onset and coda before /a, i, u/. Coda /l/ tended to be lateralized, while onset lateralization varied by speaker. Raised tongue tip and [ɭ]-like evidence was especially restricted to coda /al/ in only some speakers; two speakers' tongue-tip data were unusable. The paper does not independently test intervocalic /l/.

A separate 2025 acoustic study (Crosby & Seo, DOI 10.13064/ksss.2025.17.3.001) reports greater retroflexion associated with following bilabial/velar/glottal rather than coronal consonants, preceding back rather than front vowels, geminate/monosyllabic status, and gender. The 2021 Crosby & Dalola study reports retroflexion particularly near pauses/utterance-finally. These results make retroflexion more, not less, context-dependent.

**Disposition:** retain the current broad positional rule; keep [ɭ] as a narrow candidate unless a declared speaker/prosody profile or acoustic observation selects it. Do not hard-code coda /al/ → [ɭ] from a four-speaker study.

### 2. /h/ after sonorants: deletion is not equivalent to [ɦ]

Um (2014) tested Korean /h/ after a sonorant using two-syllable minimal pairs such as /kamhi/ versus /kami/. The sonorant preceding underlying /h/ was shorter even when /h/ itself was not acoustically manifested. Thus apparent deletion can leave coarticulatory/temporal residue; this is not evidence that the target should instead be universally voiced [ɦ]. Evidence for glottal voicing more generally also cautions that [h] can be phonetically underspecified for voicing, but this is not a Korean-specific categorical mapping.

**Disposition:** do not apply post-sonorant [h] → [ɦ]. Keep source-/dialect-specific deletion/weakening candidates and preserve underlying-rule provenance. A future audio-conditioned layer may model glottal voicing and residual effects separately.

### 3. Sibilants before high front vocoids: real coarticulation, not a universal narrow target

Kang (2010; DOI 10.17959/SPPM.2010.16.1.3) found spectral differences in the first 30 ms of /s/ before /i, ye, ya/ (peaks around 4 kHz) versus before open vowels such as /e, a/ (around 6 kHz), consistent with anticipatory coarticulation. Sung (2014; DOI 10.21437/Interspeech.2014-27) used ultrasound with four women from Seoul, Busan and Ulsan. It found postlexical /s/ palatalization before /i/, but speaker-specific tongue gestures; it did not test /s/ before /j/ and did not establish a uniform lexical /s/ palatalization rule. Kong & Kang (2021; DOI 10.13064/KSSS.2021.13.1.037) report age-, gender- and position-conditioned sibilant spectral fronting. Their results are not a categorical [s͈] → [ɕ͈] rule.

**Disposition:** preserve the phonemic alveolar sibilant and any already justified broad convention. Keep [ɕ]/[ɕ͈] as contextual/narrow candidates; do not promote a universal [ɕ͈] primary. The distinction between phonological place and measured spectral fronting must remain explicit.

### 4. Seoul vowels: do not read a narrow symbol into formant trends

Kang & Kong (2016; DOI 10.13064/KSSS.2016.8.4.039) analyzed spontaneous Seoul speech from 30 speakers (teens, 20s, 40s; five women and five men per group). Crucially, their seven-vowel inventory used a single /e/ category and did not separately analyze /ɛ/. It therefore cannot justify [ɛ̝] as a universal narrow output. The study found age-/gender-associated /o/-raising and fronting tendencies, but /o/ and /u/ remained differentiated; /ʌ/ was measured but no [ɘ] or [ɘː] output rule was established. Its duration threshold was a token-selection criterion, not evidence for a long [ɘː].

**Disposition:** keep [ɛ̝], [ɘ], [ɘː] corpus/reference-specific unless matched audio and a clearly scoped annotation convention support them. Do not infer vowel length or a narrow target from this formant study.

### 5. Laryngeal realization: keep phonemic categories separate from acoustic cues

Schweizer, Ahn & Kwon (2026; DOI 10.1017/S002510032510087X) studied nine native Seoul–Gyeonggi speakers in controlled production and 15 young female Seoul speakers in a reading corpus. The three phonemic laryngeal categories showed different cue weighting across IP-initial, AP-initial and word-medial inter-sonorant positions. Word-medial voicing was gradient and overlapping: closure voicing occurred in all categories, although lax stops tended to have a greater voiced proportion. Some lax tokens lacked a discernible closure or burst. The study does not license a deterministic conversion of every inter-sonorant lax stop to [b d ɡ], nor does it redefine phonemic categories.

**Disposition:** maintain phonemic IPA identity in the deterministic layer. Prosodic and acoustic cues belong to a context-/audio-conditioned narrow layer, not a universal text-only segment rewrite.

## Consolidated decision matrix

| Discrepancy family | What can be encoded deterministically | What must remain contextual/candidate-only |
|---|---|---|
| /l/ onset vs coda/geminate | Broad [ɾ] vs [l] positional baseline | Retroflex [ɭ], velarization, detailed lateral place |
| /h/ after sonorants | Established morphophonological alternation only where its exact boundary/rule applies | [ɦ], deletion/weakening degree and residual sonorant effects |
| /s, s͈/ before /i, j/ | Preserve underlying sibilant and phonological fortis distinction | Narrow [ɕ]/[ɕ͈] selection and degree of fronting |
| /ɲ/ vs /n/ | Normalize to the project's declared broad IPA convention | Do not infer [ɲ] as a categorical phone solely from a palatal context; distinguish it from actual n-insertion |
| [ɛ̝], [ɘ], [ɘː] | Preserve phonemic/broad vowel categories and explicit length when encoded | Narrow vowel quality and cohort-/speaker-specific shifts |
| [kʰ], [kx], [kç] | Keep aspirated velar category | Place/manner of release needs matched acoustic evidence |
| /y/, /ɥi/ | Normalize only if two sources use different notation for the same declared representation | Do not collapse genuine glide-vowel sequences without lexical/phonological evidence |

## Minimal future context interface

Do not add speculative fields to the current public API. For a future optional narrow-realization profile, the evidence points to these explicit inputs:

- `dialect_profile` (e.g. Seoul standard; never silently default regional data into Seoul);
- `speaker_profile` (age cohort and optional speaker-specific calibration; avoid treating sex/gender as a deterministic predictor);
- `morpheme_boundaries` and `word_boundaries`;
- `syllable_position` and `geminate_status`;
- `prosodic_boundary` (AP/IP edge, utterance-final, pause adjacency);
- neighboring segment features (vowel backness/height, following consonant place);
- optional audio-derived observations (F0, VOT/burst, closure voicing, spectral moments, formants, duration, tongue/articulatory features where available).

Missing context must result in the broad deterministic output plus explicitly typed alternatives/uncertainty—not a guessed narrow phone.

## Engine action

No primary phonetic rule is promoted by this evidence pass. Preserve v33 primary outputs and the already implemented strict plus dot-only benchmark metrics. The new work is an evidence clarification that narrows unsafe rule proposals and identifies what contextual metadata a future narrow layer would require. In particular, do not reintroduce a universal [ɕ͈] rule, do not turn [ɦ] into the default after sonorants, and do not force [ɭ] in all codas.
