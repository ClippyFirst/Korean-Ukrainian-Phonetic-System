# Surface Phonemic IPA benchmark report

**Status: EXTERNAL WORD-LEVEL PHONEMIC DIAGNOSTIC AVAILABLE; FROZEN PROFILE-ALIGNED HOLDOUT NOT ADMITTED.**

## What is implemented

- Metric: one-result `surface_phonemic_exact`, profile `korean-surface-phonemic-ipa-v1`.
- Exact normalization: NFC and outer trimming only. Phonemic contrasts, length, tie bars, diacritics and separators are retained.
- One prediction per input. Set-valued candidate matching is rejected.
- Diagnostic evaluator: `scripts/phonemic_eval_common.py` reports Exact, phoneme error rate (PER), character error rate (CER), unresolved and ambiguous counts.
- Error/contrast miner: `scripts/mine_surface_phonemic_errors.py` groups substitutions, insertions and deletions with applied-rule signatures and selects reviewable correct controls. The evaluator now maps edit positions back to typed source segments and records neighboring phonemes/graphemes, source Jamo/span, word length, morphology status/class/tag and rule chain. Separate context clusters and feature-matched contrast pairs are emitted. Optional external analyzer hypotheses can be supplied by row ID for diagnostic context only; approved licenses remain empty.
- Rule ablation: `scripts/ablate_surface_phonemic_rules.py` removes each ordered rule individually and accepts predeclared interaction groups. It reports Exact/PER deltas, regressions, improvements and changes in unresolved/ambiguous counts.
- Frozen scorer: `scripts/score_frozen_surface_phonemic_holdout.py` accepts only one declared test/holdout split, verifies SHA-256 hashes for rules, IR, morphology adapter/licenses, Python/browser adapters, profile and dataset split, requires convention and source-licensing review IDs, requires independently adjudicated/source-attested rows, and emits aggregate metrics only. Its manifest schema is `data/korean/ipa/surface-phonemic-freeze-manifest-v1.schema.json`.
- Discovery scripts accept **train/dev only** and reject test/holdout rows. This is a code-level guardrail, not evidence that a real holdout split exists.
- Gold-row provenance schema: `data/korean/ipa/surface-phonemic-gold-row-v1.schema.json`. It requires reference level/profile, source ID/URL/license, convention ID, adjudication status, annotator ID and split.

## Verification

- Exact code head `ff49f06537073fa587807d08863b318097a10ebe`: Tests workflow [46441450811](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450811) **PASS** — Python 3.11/3.12/3.13, Browser/Node, wheel install and teacher-corpus audit.
- System Verify [46441450681](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450681) **PASS** — Python regression/data integrity and Browser regression/build. NIKL metadata-only inventory **SKIPPED** by policy.
- Master/research artifacts [46441450639](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450639) and exhaustive register [46441450579](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450579): **PASS**.
- Research morphology smoke [46441450698](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450698): Kiwi and MeCab-Ko real-engine/adapter tests **PASS**. 16 diagnostic forms: Kiwi 14 aligned / 2 rejected-but-preserved; MeCab-Ko 16 aligned / 0 rejected; approved rule licenses 0.
- Pairwise analyzer artifact [15389651090](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46440433418): 1,907 words; exact boundary-set agreement 80.6502%; pairwise boundary F1 85.7861%; native Soft rule-boundary event agreement 94.0092% across 217 events. This is pairwise diagnostic agreement, not gold accuracy.
- External UGTPHON [46441450889](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450889), optional g2pK [46441450907](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450907), native-vs-g2pk [46441450758](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450758), morphology consensus [46441450762](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450762), editorial visual review [46441450673](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450673): **PASS**. Charsiu rule-review queue **SKIPPED** by policy. Multi-engine broad/narrow benchmark [46441450663](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46441450663) remained pending and is not a surface-phonemic Exact measurement.

## Seoul Corpus: human-labelled phonemic diagnostic, not frozen acceptance gold

A word-level phonemic reference **does exist** in Seoul Corpus / OpenSLR SLR113. The previous statement that the repository had only an inventory/symbol map is superseded by the TextGrid extraction workflow and the separate phonemic-IPA benchmark.

- The corpus paper describes 40 native Seoul Korean speakers and says the corpus was phonemically labelled. Nine trained human labelers manually corrected the labels. The reported inter-labeler agreement is 98.1% over a separate 5,152-phoneme, eight-minute consistency sample; this is not a per-row adjudication record for every corpus token. Primary source: Yun et al. (2015), DOI 10.13064/KSSS.2015.7.2.103.
- The paper's Table 3 defines a 36-symbol broad phonemic inventory. The versioned adapter is `seoul-corpus-phonemic-ipa-v1`; it expands the paper's affricate notation ʨ to tɕ and serializes its asterisk fortis mark with IPA ͈.
- The TextGrid pipeline aligns Hangul `pWord.ortho.` intervals to fully contained `phoneme` intervals. It produced **231,625 word-level Hangul→phonemic-IPA pairs** after excluding cross-boundary intervals and words with non-phone/unmapped labels. The paired files remain temporary CI data; only aggregate metadata and scores are retained.
- OpenSLR declares the archive **CC BY-NC 2.0**. It is therefore usable for non-commercial research with attribution, not unrestricted commercial use or raw-data redistribution. The workflow downloads labels only, verifies the archive SHA-256, and does not upload the raw word/IPA pairs or audio.

### Historical full-corpus Browser diagnostic

Run [42496539257](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257), aggregate artifact [13623457737](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42496539257/artifacts/13623457737), scored the three Browser modes against the 231,625 phonemic pairs. These are historical results from the code/profile at that run, **not a rerun of the current PR head**.

| Mode | Source-resolved scored | Coverage | Exact, scored-only | Exact, coverage-adjusted | CER, scored-only | Broad-candidate Exact | Broad-candidate CER | Heuristic | Typed fallback |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Strict | 224,763 / 231,625 | 97.0375% | 14.1166% | 13.6984% | 39.9210% | 14.1224% | 40.1832% | 0 | 0 |
| Soft | 201,515 / 231,625 | 87.0005% | 14.7969% | 12.8734% | 40.8696% | 14.8034% | 41.1359% | 26,057 | 0 |
| Super-soft | 193,389 / 231,625 | 83.4923% | 15.3788% | 12.8402% | 40.4053% | 15.3856% | 40.6759% | 38,207 | 29 |

Candidate output availability is a separate non-accuracy metric: Strict 224,763/231,625 (97.0375%), Soft 227,572/231,625 (98.2502%), Super-soft 231,625/231,625 (100%). The higher scored-only Exact in Soft/Super-soft is a selection effect: they score fewer source-resolved rows and classify many cases as heuristic. Strict has the best coverage-adjusted Exact and lowest CER in this diagnostic.

### Why this is not yet a frozen, profile-matched acceptance holdout

1. The source is spontaneous speech annotated at the phrasal-word level, not a controlled citation-form lexicon. It contains context-conditioned and speaker-specific spoken forms.
2. The source's 36-symbol inventory merges contrasts that the project profile may preserve: Table 3 maps both ㅔ and ㅐ to `e`, and ㅚ/ㅙ/ㅞ to `we`. A raw exact comparison can therefore penalize a valid project-side contrast or reward a lossy collapse. No blind normalization is allowed.
3. The historical full-corpus scores have already been observed. The entire corpus cannot now be represented as a blind/frozen holdout. The extraction workflow also does not retain a speaker-separated immutable split with per-row adjudication metadata.
4. The historical benchmark used an earlier runtime head. The current R007/R008 and lexical-length changes have not yet been re-scored on this full corpus.

Disposition: retain Seoul as a **human-labelled external broad-phonemic diagnostic/dev reference**, with its source convention and license explicit. Do not call it narrow-IPA gold, do not treat the old scores as current-head acceptance, and do not tune on it then claim an untouched holdout. A future acceptance benchmark needs a new speaker-separated frozen split or a separate profile-matched source, exact convention mapping, per-row provenance/adjudication status, and predeclared hashes.

Historical values previously reported to the user as “Phonemic IPA Exact” remain **UNVERIFIED** unless they have a reproducible dataset, profile, denominator, normalization and commit. The Seoul values above are traceable diagnostic results, not validation of Ukrainian target adaptation or a release-level accuracy claim.

## Acceptance gate for a real score

1. Admit only a legally usable word-level source whose phonemic level and exact transcription conventions are documented.
2. Preserve source license, source URL/ID, annotator/adjudication status and immutable split IDs using the gold-row schema.
3. Audit source-to-project IPA differences without deleting phonemic contrasts.
4. Freeze train/dev/test assignment and publish hashes before rule selection.
5. Use train/dev for error mining, contrast mining and ablation; never use test/holdout to invent or tune rules.
6. Freeze rule table, morphology licenses, profile and adapter hashes.
7. Run the frozen test split once; report numerator, denominator, Exact, PER, CER, unresolved and ambiguous rates, regressions, profile ID, source/split hashes and CI artifact.

Until those gates pass, this project remains a research prototype and no acceptance-grade frozen-holdout Phonemic Exact percentage is justified. The historical Seoul score above is a traceable external diagnostic, not a current-head or release-acceptance score.


## Morphology evidence and interpretation

The real-analyzer smoke confirms that both optional engines can feed the typed adapter, but their outputs are not gold. On the 16-form diagnostic fixture, Kiwi's 2 malformed/overlapping parses are retained as raw hypotheses and rejected for boundary use; MeCab-Ko's 16 parses pass exact surface-span validation. Neither engine produces an approved normative rule license.

The same-corpus comparison uses 1,907 common UGTPHON words and yields 80.6502% exact boundary-set agreement and 85.7861% pairwise boundary F1. The result is useful as an uncertainty signal, not an accuracy estimate: two analyzers can agree and both still be wrong, and their disagreements are frequent enough that analyzer consensus must not become a rule license automatically. The observed 94.0092% alignment of 217 native Soft rule-boundary events is likewise descriptive, not validation against independent morphology gold.

The context miner maps an edit's prediction position to the typed segment stream. Insertions map to the inserted segment; deletions are explicitly anchored to the nearest predicted neighbor and carry that alignment label, rather than claiming a false exact source match. Context fields include source span/Jamo/grapheme, adjacent graphemes and phonemes, word length, and optional analyzer-derived morpheme class/tag.
