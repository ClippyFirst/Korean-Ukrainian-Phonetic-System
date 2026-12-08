# Narrow IPA serialization diagnostic — 2026-12-01

**Purpose:** distinguish formatting-convention mismatches from phonetic/segmental mismatches in the schema-v5 primary-only benchmark. This is a diagnostic of the already-produced artifact, not a new scoring contract and not a replacement for literal primary Exact/CER.

## Evidence inspected

- Benchmark run: [46603399715](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46603399715)
- Artifact: 15465440360, narrow-exact-report.json, schema 5
- Tested branch docs head: 0fb6c50d7a93f0f2ce02056f00e882c4f19a193c
- Runtime code head recorded by the benchmark handoff: 430614ffd2c0f943f25192673a903696b1583352
- The artifact was downloaded and its per-row primary outputs and serialization/error diagnostics were inspected. The calculations below use scored rows only and NFC before comparison.

## Formatting-only sensitivity check (diagnostic, never headline scoring)

The following counterfactuals were calculated on the exact same scored rows. Each row still compares exactly one deterministic primary output with exactly one reference. The only changes are the explicitly named string transforms:

| Dataset | Literal NFC | Remove syllable dots only | Remove tie bar only | Remove dots + tie bar |
|---|---:|---:|---:|---:|
| UGTPHON (2,702) | 53 (1.9615%) | 124 (4.5892%) | 58 (2.1466%) | 165 (6.1066%) |
| SIGMORPHON (998) | 0 (0%) | 39 (3.9078%) | 0 (0%) | 54 (5.4108%) |

**Interpretation:** even the deliberately permissive combined diagnostic leaves 2,537/2,702 UGTPHON and 944/998 SIGMORPHON rows non-identical. It must not be called Exact and must not replace the NFC-only headline. Removing a syllable dot is not necessarily harmless: it discards an explicitly serialized syllable boundary. Removing a tie bar is only potentially a representational equivalence when a profile's segment inventory explicitly identifies the untied sequence as the same affricate; global character deletion is not a safe canonicalizer.

The artifact's independent audit confirms:
- UGTPHON: gold dots 0/2,702; primary dots 2,460/2,702; gold affricate tie bars 870/2,702; primary tie bars 0; gold/primary length 14/24.
- SIGMORPHON: gold dots 0/998; primary dots 998/998; gold tie bars 325/998; primary tie bars 0; gold/primary length 183/97.
- Tone marks are absent in both; IPA script g is used in both gold and primary output.

## Dominant residual differences are not serialization

The report's segment-token diagnostic (NFD tokenization, longest-match affricates, modifiers retained) shows high-frequency symbol/feature differences, not merely Unicode spelling:

| Edit | UGTPHON occurrences / token types | SIGMORPHON occurrences / token types |
|---|---:|---:|
| a → a̠ | 2,058 / 1,059 | 768 / 554 |
| ʌ → ʌ̹ | 1,266 / 743 | 363 / 310 |
| o → o̞ | 897 / 581 | 291 / 260 |
| l → ɭ | 543 / 372 | 192 / 158 |
| ɛ → ɛ̝ | 463 / 328 | — |
| e → e̞ | 436 / 324 | 92 / 89 |
| l → ʎ | — | 57 / 35 |
| n → ɲ | — | 43 / 42 |
| h → ɦ | 95 / 85 | 33 / 33 |
| ʌ → ɘː | — | 24 / 24 |

These counts are edit occurrences and unique token types in the artifact's segment-level alignment; they are not independent observations or rule-accuracy estimates. In particular, a/a̠, ʌ/ʌ̹, o/o̞, ɛ/ɛ̝, and e/e̞ encode phonetic quality detail; l/ɭ, l/ʎ, n/ɲ, and h/ɦ are phone differences. They must not be erased by a serialization normalizer.

## Canonicalization decision

**No new permissive normalizer is justified by this artifact.** Keep narrow-strict-nfc-preserving-v1 as the benchmark's literal primary Exact/CER contract.

For any future profile-aware analysis, keep three independent dimensions:
1. **Segment identity:** tokenize using an explicit, versioned Korean IPA inventory. Treat a tied and untied affricate as equivalent only where the profile declares both spellings to encode the same single affricate segment; never globally delete the tie bar.
2. **Syllable-boundary annotation:** preserve dots and compare boundary agreement only where the reference actually annotates boundaries. An absent dot is unannotated evidence, not proof that the boundary does not exist. Do not award full serialized Exact by silently deleting engine boundaries.
3. **Phonetic features:** retain vowel quality, place/manner distinctions, palatalization, velarization, voicing, aspiration, fortis, length and tone. These are not formatting differences.

A profile-aware segment/boundary diagnostic may be reported separately from literal Exact, with separate denominators and explicit unknown-boundary handling. It must not influence the primary Exact/CER, select among engine candidates, or certify acoustic accuracy.

## Task ledger and next acceptance

| Work item | Status | Acceptance criterion |
|---|---|---|
| Inspect schema-v5 row-level artifact and reproduce formatting-only sensitivity counts | **DONE_VERIFIED** | Artifact 15465440360; counts above recomputed from its scored rows |
| Retain literal primary-only NFC Exact/CER | **DONE_VERIFIED** | Run 46603399715 and schema-v5 validator |
| Define a source/profile-specific IPA segment inventory for gold and engine serialization | **TODO** | Primary-source-backed inventory; explicit affricate tokenization; tests for tied/untied affricates and true stop+fricative sequences |
| Represent unannotated syllable boundaries as unknown rather than absent | **TODO** | Typed boundary status and tests; no implicit dot deletion |
| Add a separate segment/boundary diagnostic, if it materially helps interpretation | **DEFERRED** | Must have independent denominator, no effect on headline metrics, and tests proving phonetic features remain distinct |
| Obtain independent speaker-/dialect-/style-matched Narrow gold | **BLOCKED / evidence-limited** | Rights-cleared matched audio or independent expert IPA adjudication |

**Disposition:** the low literal scores are not explained away by serialization. Most remaining disagreement is phonetic/segmental and cannot be fixed by a canonical string serializer. This audit changes no engine behavior, scoring, source data, candidate selection, Ukrainian target output, or release status.


## Follow-up — Narrow v30 affricate serialization and benchmark verification (2026-12-01)

### Confirmed cause and implementation

The previous row-level audit showed that the engine represented Korean alveolo-palatal affricates as untied sequences (tɕ, dʑ), while the corpus IPA convention used tied single-segment spellings (t͡ɕ, d͡ʑ). This was a serialization inconsistency, not a change in the underlying consonant or its phonetic realization. Both Python and browser segment inventories already recognize tied and untied affricates as the same single affricate segment.

Implemented profile v30 in both runtimes:
- Narrow primary IPA and Narrow candidate strings now serialize affricates with explicit tie bars.
- Internal rule matching and candidate composition remain on the pre-serialization forms; tie bars are applied only after generation.
- Broad and Phonemic output are unchanged.
- The segment IR continues to expose the affricate as one segment with base tɕ or dʑ, rather than splitting it into stop + fricative.
- The strict benchmark remains literal NFC, single-primary-output Exact/CER. No permissive normalization, candidate-oracle selection, dot deletion or phonetic-feature removal was introduced.

### Exact-head benchmark comparison

| Dataset | v29 Exact | v30 Exact | v29 CER | v30 CER |
|---|---:|---:|---:|---:|
| UGTPHON | 53/2,702 (1.9615%) | **58/2,702 (2.1466%)** | 36.1983% | **32.6466%** |
| SIGMORPHON | 0/998 (0%) | **0/998 (0%)** | 36.5178% | **32.8249%** |

The improvement is attributable to consistent tie-bar serialization: the v30 audit reports exact parity in tie-bar-bearing tokens (UGTPHON 870 gold / 870 primary; SIGMORPHON 325 / 325). This is a reference-agreement improvement, not evidence of higher acoustic accuracy. The benchmark still reports no primary Exact matches on SIGMORPHON.

Syllable-boundary notation remains a separate unresolved serialization difference: the references contain no explicit syllable dots, while the engine retains them. The v30 report identifies 107 UGTPHON and 54 SIGMORPHON rows whose remaining difference is only dot placement. Dots were not removed; absent reference boundaries remain unannotated/unknown, not proof that syllable boundaries do not exist.

### Remaining error causes after v30

The dominant segment-level differences remain phonetic-feature or phone differences, not affricate formatting:

| Edit | UGTPHON occurrences / token types | SIGMORPHON occurrences / token types |
|---|---:|---:|
| a → a̠ | 2,058 / 1,059 | 768 / 554 |
| ʌ → ʌ̹ | 1,266 / 743 | 363 / 310 |
| o → o̞ | 897 / 581 | 291 / 260 |
| l → ɭ | 543 / 372 | 192 / 158 |
| ɛ → ɛ̝ | 463 / 328 | — |
| e → e̞ | 436 / 324 | 92 / 89 |
| l → ʎ | — | 57 / 35 |
| n → ɲ | — | 43 / 42 |
| h → ɦ | 95 / 85 | 33 / 33 |

The vowel marks are systematic in the reference strings but do not establish a universal token-level allophone rule; the engine retains them as unselected reference-convention candidates. The lateral, nasal and /h/ differences are genuine phone distinctions with potentially speaker-, dialect-, prosody- or context-conditioned distributions. They remain unselected until independent primary-source review and/or speaker-matched audio supports a deterministic environment.

### Verification and task ledger

- **DONE_VERIFIED:** Python Narrow v30 serializer, version registry and candidate serialization.
- **DONE_VERIFIED:** Browser Narrow v30 serializer, output-set/candidate serialization and typed segment representation.
- **DONE_VERIFIED:** regression coverage for initial and intervocalic affricates; Broad/Phonemic invariance; tied-affricate segment parsing; lexical and composed candidate outputs.
- **DONE_VERIFIED:** clean wheel build and install, Python regression/data-integrity suite, Browser regression suite/build and source-redistribution rights gate — System Verify run [46641890276](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46641890276).
- **DONE_VERIFIED:** paired strict Narrow Exact/CER benchmark — run [46641890328](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46641890328), artifact 15486157200.
- **TODO:** explicit/unknown syllable-boundary status in the typed IPA representation; retain dots until this is implemented and verified.
- **BLOCKED / evidence-limited:** selecting vowel-quality, lateral, coda-nasal and post-sonorant /h/ variants as primary requires primary-source adjudication and/or speaker-/dialect-/style-matched audio.

**Disposition:** the v30 serialization fix is verified in both runtimes. Strict primary agreement improved modestly on UGTPHON and CER improved on both corpora, but the large residual gap is still dominated by reference transcription conventions and phonetic differences. The engine remains a research prototype; no acoustic-accuracy or release-readiness claim follows from these benchmarks.


## Follow-up — independent literature review of residual phonetic discrepancies (2026-12-01)

A separate literature synthesis reviewed 20 papers and included 13 in its evidence review. The full response, exact quote markers, paper metadata and references are preserved verbatim in [the research review file](Research%20the%20phonetic%20causes%20of%20the%20remaining%20Korean%20Narrow%20IPA%20discrepancies%20in.md); the interactive research thread is [available in Consensus](https://consensus.app/search/research-the-phonetic-causes-of-the-remaining-kore/_thUXoBCR5KWIrl0BAO0jg/).

### Evidence-gated interpretation

- **Vowel marks a̠, ʌ̹, o̞, e̞, ɛ̝ and ø̞:** the reviewed studies do not establish these exact diacritic targets as universal acoustic outputs. They document active Seoul vowel change and /ɛ/–/e/ overlap/neutralization, including strong speaker and generation effects. Keep the marks as reference-convention candidates; do not select them as token-level allophones from orthography or corpus frequency.
- **Coda /l/→[ɭ]:** articulatory and acoustic evidence supports multiple places of articulation, with retroflexion more common near utterance boundaries/pauses. This is prosody-conditioned variation, not a categorical coda rule. Keep the existing source-conditioned candidate unselected.
- **/l/→[ʎ] before /i,j/ and geminate /ll/:** evidence supports gradient palatalization before high-front vocoids, but not a discrete obligatory [ʎ] allophone. Keep as a research candidate; do not promote.
- **Coda /n/→[ɲ] before /tɕ,dʑ,j/:** the retrieved empirical literature does not directly test this exact palatalization environment. Defer promotion pending direct evidence and speaker-matched audio.
- **/h/→[ɦ, ʝ, β, ɸ, ç, x]:** the retrieved review did not find direct empirical evidence covering the engine's exact position-by-vowel mapping. Keep source-scoped hypotheses unselected and audit the code's descriptive references before any promotion.
- **/sʰ,s͈/→[ɕʰ,ɕ͈]:** acoustic work supports sibilant fronting in some Seoul Korean contexts, but effects are age-, gender- and context-conditioned. Retain optional candidates; orthography alone cannot choose the variant.
- **/kʰ/→[kx,ç] before /ɯ,j/:** no direct empirical support for these exact environments was found in the retrieved review. Defer promotion.
- **ㅟ→[ɥ]/[wi]:** the retrieved sources discuss Korean glides as part of the nucleus and note context variation, but do not directly adjudicate [ɥ] versus [wi] for ㅟ. Defer promotion.

### Implementation disposition

The v30 tie-bar change is the only residual discrepancy promoted to deterministic primary output because it corrects a profile-specific IPA representation of one affricate segment without choosing a pronunciation variant. No vowel, lateral, nasal, sibilant, /h/, aspirated-velar or ㅟ rule was promoted. The evidence review therefore confirms the current engine policy: preserve source-backed, context-rich candidates; keep them unselected where variation cannot be inferred from orthography; do not tune the primary output to a corpus's editorial transcription style.

| Research item | Status | Acceptance boundary |
|---|---|---|
| Literature review of vowel, liquid, nasal, sibilant, /h/, aspirated-velar and ㅟ discrepancies | **DONE_VERIFIED** | Review document stored verbatim with its citations and quote markers |
| Promote vowel diacritics to primary | **DEFERRED / evidence-limited** | Requires speaker-matched acoustic evidence and a stable target definition |
| Promote [ɭ]/[ʎ] to primary | **DEFERRED / evidence-limited** | Requires prosodic and speaker-conditioned evidence; current studies show variation/gradient effects |
| Promote coda [ɲ], /h/ variants, [kx]/[ç], or [ɥ]/[wi] | **BLOCKED / evidence-limited** | Exact environment lacks sufficient direct empirical adjudication in the reviewed sources |
| Promote palatalized sibilants | **DEFERRED / evidence-limited** | Acoustic evidence exists but is socially and contextually variable; no orthography-only selection |


## Follow-up — terminal boundary metadata correction (2026-12-01)

The boundary audit found that pipeline.py emitted a syllable boundary after the final syllable of every word because the final Syllable retained the default same_word marker. This created a false boundary for one-syllable inputs and a false trailing boundary for every word. A test-first regression now covers a single syllable, a multisyllabic word, a two-word input and a mixed syllable/word boundary. The pipeline now emits an internal syllable boundary only when a following syllable exists, and emits word boundaries only when the parser explicitly marks one.

**Verification:** Python regression/data-integrity, Browser regression/build and clean-wheel checks passed in System Verify [46644068487](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46644068487). The strict benchmark [46644068549](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46644068549) also passed; the IPA string and v30 benchmark scores are unchanged.

This fixes a real metadata defect but does not yet add an explicit-vs-unknown annotation status or IPA-offset map. Those remain separate schema work. Syllable dots remain in Narrow IPA until a versioned serialization decision preserves the boundaries structurally and updates consumers.


## v33 artifact reanalysis — dot-only diagnostic (2026-12-01, supersedes older v31/v32 sensitivity counts)

**Evidence:** strict Narrow run [46723993899](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46723993899), artifact 15527368259, schema 5, v33 profile. Recomputed directly from all scored primary records using NFC and removal of the literal dot only. The same rows, one primary output and one reference per token are used throughout.

| Dataset | Scored | Strict Exact | Dot-normalized Exact | Strict CER | Dot-normalized CER |
|---|---:|---:|---:|---:|---:|
| UGTPHON | 2,702 | 183 (6.7728%) | **1,529 (56.5877%)** | 24.1844% | **5.6562%** |
| SIGMORPHON 2021 | 998 | 0 (0%) | **591 (59.2184%)** | 22.8199% | **6.7035%** |

The audit's only-syllable-dot-difference count is 1,346 UGTPHON rows and 591 SIGMORPHON rows. Adding these to strict Exact yields the dot-normalized Exact counts above. This corrects the earlier sensitivity table in this document, which was based on an older artifact and must not be used to describe v33.

**Interpretation:** syllable-dot serialization explains a large fraction of the low literal scores. It does not explain the remaining 1,173 UGTPHON or 407 SIGMORPHON dot-normalized errors. The dot-normalized score is a diagnostic only: deleting a syllable boundary is not a phonetic equivalence and must never replace the strict score.

The current benchmark implementation reports both metrics separately. Strict remains NFC-only and preserves all dots; dot-normalized removes only literal dot after NFC and preserves tie bars, aspiration, all diacritics, length, tone, and IPA letter distinctions. Both use the same primary output and denominator. No candidate/oracle matching is used.

### Residual error families after dot normalization

- Lateral place: primary [l] versus reference [ɭ] is the largest remaining family. Pause, speaker, dialect and position are not inferable from Hangul alone.
- /h/ voicing: [h] versus [ɦ] is predominantly same-word sonorant-coda + ㅎ. Kang & Lee (2019) show Seoul/Gwangju optionality; Um (2014) shows residual effects even when /h/ is not acoustically present. Do not select one universal output.
- Nasal place: [ɲ] versus [n] occurs in the same narrow coda-affricate family, but the two corpora use different levels of palatalization notation. Retain the existing scoped [ɲ] rule and report the reference disagreement.
- Fortis sibilant: [s͈] versus [ɕ͈] remains candidate-only. Kong & Kang (2021) show age/gender/position-conditioned spectral fronting, not a universal categorical [ɕ͈] assignment.
- Vowel quality: [ɛ̝] versus [ɛ], and [ø̞] versus [e̞], remain corpus/generation/reference conventions, not safe Hangul-only rules.
- Aspirated velar and ㅟ: [kx]/[kç] and [ɥi] remain separately labelled candidates pending matched acoustic adjudication.

**Engine disposition:** no primary phonetic rule is changed by this reanalysis. The candidate/primary boundary already encodes the current evidence limits; changing primary to chase corpus annotations would overfit. The implementation change in this continuation is the durable dual-metric report and CI acceptance gate.


### Schema-v6 implementation verification

The dual-metric implementation was executed on code SHA 527a68f51097db6d18bb8d6e0e83694ca7499e13. Narrow workflow run [46736185951](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46736185951) passed and uploaded artifact 15533814636. Schema version 6 was present; the strict scores were unchanged (UGTPHON 183/2,702, CER 24.1844%; SIGMORPHON 0/998, CER 22.8199%); dot-normalized scores exactly matched the independent v33 recomputation above. System Verify [46736200114](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46736200114) passed Python regression/data integrity, Browser regression/build (1,689/1,689), and clean wheel installation. Multi-engine run 46736319338 remains without any allocated job and is not counted as a pass.
