# v34 continuation — verified primary nucleus-conditioned vowel-quality rules (2026-12-02)

**Branch:** `feat/narrow-primary-epsilon-oe-reference-rules-v34-2026-12-02`  
**Starting head:** `d399e61f2166e29edbe9b295792782d69fc3e0fd`; **latest verified code/test SHA:** `852996301902763721ab55935462bbcdc316337c`. PR #527 remains Draft/Open/Unmerged, stacked on #526 and #525.

The v34 primary is source-Hangul-nucleus-conditioned: `ㅐ/ㅒ/ㅙ → [ɛ̝]`, `ㅚ → [ø̞]`. Unselected `[ɛ]` and `[e̞]` alternatives are emitted only at matching nuclei with explicit reference-convention provenance. Strict primary Exact/CER scores one selected output; candidate-oracle and reference-convention-tolerant metrics are separate diagnostics.

**Exact-head evidence:** System Verify [46906326573](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46906326573) PASS (Browser, Python, clean wheel); Narrow primary Exact/CER [46906304431](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46906304431), artifact `15617897680`, PASS; the generated Markdown/JSON audit now records Narrow v34 from the active profile. External UGTPHON, paired native-vs-g2pk, optional g2pK, morphology smoke/consensus, and exhaustive test-case register extraction also PASS. Charsiu and metadata-only NIKL jobs were skipped by policy. Multi-engine run 46893746818 completed all 29 Python-job steps with artifact 15617906090; non-runtime metrics match run 46889211871. A duplicate current-head matrix run 46906326374 remained pending with zero jobs at the checkpoint; no result is claimed from it.

| Dataset | Strict primary Exact | Strict CER | Dot-normalized Exact | Dot-normalized CER | Candidate-oracle Exact |
|---|---:|---:|---:|---:|---:|
| UGTPHON | 197/2,702 (7.2909%) | 23.6498% | 1,849/2,702 (68.4308%) | 3.8957% | 239/2,702 (8.8453%) |
| SIGMORPHON | 0/998 (0%) | 22.8801% | 580/998 (58.1162%) | 6.6131% | 0/998 (0%) |

Reference-convention-tolerant CER is 23.1901% for UGTPHON and 21.3447% for SIGMORPHON; exact counts remain 197 and 0 respectively, with zero reference-convention-only exact matches. Compared with v33, UGTPHON strict Exact rises 183→197 and dot-normalized Exact 1,529→1,849; SIGMORPHON dot-normalized Exact changes 591→580 while CER improves 6.7035%→6.6131%. These are corpus-agreement diagnostics, not independent speaker-matched phonetic accuracy.

**Research boundary:** v34 implementation/CI/benchmark acceptance and the independent six-track multi-engine comparison are DONE_VERIFIED. Independent speaker-/dialect-/style-matched Narrow gold remains BLOCKED/evidence-limited; exhaustive row-level mismatch adjudication remains PARTIAL because token-level CSVs are CI-temp-only; universal Seoul claims and Ukrainian target promotion remain DEFERRED. The repository remains a research-stage partial prototype, not release-ready.

---

# Narrow v33 primary-output token error audit — 2026-12-01

## Scope and method

Audited the schema-v6 paired benchmark artifact from run 46736185951 (artifact 15533814636), generated against runtime code SHA 527a68f51097db6d18bb8d6e0e83694ca7499e13. Only resolved rows whose score provenance is the deterministic primary output are included. No candidate, variant, or gold-informed selection is used.

The audit reuses the benchmark IPA segment tokenizer and Levenshtein tie-break order. It reports occurrence counts separately from unique source Hangul token types. Predicted IPA syllable chunks are mapped to surface Hangul syllables only when their counts agree; otherwise context is explicitly unavailable. Source spelling and the engine surface Hangul form are kept separate. Morphological boundaries are not present in schema-v6 records and are not inferred.

The full row-level JSON and Markdown are emitted by the paired benchmark workflow as narrow-token-error-audit.json and narrow-token-error-audit.md. The audit checks that its row denominator and Exact count agree with the strict benchmark summary and that each row's primary Exact flag equals literal NFC string equality.

## Primary-output results

| Dataset | Scored primary rows | Strict incorrect occurrences | Unique incorrect token types | Dot-only | Dot-vs-space only | Other serialization only | Segmentally incorrect rows | Segment edit operations |
|---|---:|---:|---:|---:|---:|---:|---:|
| UGTPHON | 2,702 | 2,519 | 1,833 | 1,346 | 2 | 0 | 1,171 | 1,668 |
| SIGMORPHON | 998 | 998 | 998 | 591 | 0 | 0 | 407 | 579 |

Strict CER is 24.1844% for UGTPHON and 22.8199% for SIGMORPHON. The dot-only diagnostic CER is 5.6562% and 6.7035% respectively. Dot-only rows are not phonetic errors; the two UGTPHON dot-vs-space cases are a separate boundary-serialization mismatch. The strict metric remains unchanged.

Source-to-surface Hangul differs in 870 incorrect UGTPHON occurrences and 210 SIGMORPHON occurrences. This is useful phonological context, but it is not a morphological segmentation.

## Highest-frequency segment disagreements

| Dataset | Primary → reference | Edit occurrences | Affected rows | Unique token types | Context |
|---|---|---:|---:|---:|---|
| UGTPHON | l → ɭ | 543 | 485 | 372 | 512 coda ㄹ; 31 onset ㄹ |
| UGTPHON | ɛ → ɛ̝ | 463 | 425 | 328 | 448 nucleus ㅐ; 15 nucleus ㅙ |
| UGTPHON | ɲ → n | 123 | 123 | 80 | 118 coda ㄴ before ㅈ/ㅊ/ㅉ; 5 onset ㄴ |
| UGTPHON | h → ɦ | 96 | 93 | 86 | After coda ㄴ (33), ㅇ (30), ㄹ (26), ㅁ (7) |
| UGTPHON | ø → ø̞ | 52 | 52 | 45 | Nucleus ㅚ |
| UGTPHON | y → i | 37 | 37 | 34 | Nucleus ㅟ |
| UGTPHON | s͈ → ɕ͈ | 34 | 34 | 26 | Mostly onset ㅆ + nucleus ㅣ |
| UGTPHON | sʰ → ɕʰ | 28 | 28 | 7 | 27 of 28 at onset ㅅ + nucleus ㅕ |
| UGTPHON | kʰ → kx | 24 | 17 | 14 | Onset ㅋ + nucleus ㅡ |
| UGTPHON | kʰ → ç | 21 | 21 | 16 | Onset ㅋ before several front/rounded nuclei |
| SIGMORPHON | l → ɭ | 192 | 158 | 158 | 170 coda ㄹ; 22 onset ㄹ |
| SIGMORPHON | l → ʎ | 35 | 35 | 35 | Coda ㄹ before onset ㄹ (22), ㅈ (6), ㅉ (5), ㅊ (2) |
| SIGMORPHON | h → ɦ | 33 | 33 | 33 | After coda ㄴ (16), ㅇ (9), ㄹ (4), ㅁ (4) |
| SIGMORPHON | ʌ̹ → ɘː | 24 | 24 | 24 | Exact-word lexical/annotation cases; no productive context isolated |
| SIGMORPHON | ʌ̹ː → ɘː | 15 | 15 | 15 | Quality/length annotation disagreement |
| SIGMORPHON | y → i | 20 | 20 | 20 | Nucleus ㅟ |

Edit occurrences, affected rows and unique token types are distinct counts. One row can contain multiple edit operations from the same family; repeated corpus occurrences are retained in occurrence-weighted benchmark metrics. None of these counts is a count of independent speakers or proven phonetic events.

## Cross-corpus checks and rule decisions

### Coda ㄴ before affricates: preserve [ɲ] as the primary profile

UGTPHON contains 118 coda ㄴ-before-affricate contexts across 76 token types; all 118 align as primary [ɲ] versus reference [n]. SIGMORPHON contains 43 corresponding contexts across 42 rows, with no [ɲ]→[n] segment mismatch. This is a direct corpus-convention conflict in the same orthographic environment. Replacing [ɲ] with [n] globally would trade one benchmark's agreement for the other's and would undo the already implemented evidence-scoped rule. Do not change the primary rule or create corpus-specific output selection.

### Coda /l/: keep [l], [ɭ] and [ʎ] distinct; no categorical promotion

The [ɭ] disagreements are mostly coda ㄹ, but occur across word-final and many following-consonant contexts. The [ʎ] SIGMORPHON cluster is more narrowly distributed: coda ㄹ before onset ㄹ, ㅈ, ㅉ and ㅊ. Literature supports gradient, speaker- and context-conditioned lateral place variation and retroflexion; it does not directly establish a categorical [ʎ] realization before Korean alveolo-palatal affricates. The new evidence review is in NARROW-V33-LATERAL-AND-H-LENITION-EVIDENCE-REVIEW-2026-12-01.md. No primary [ɭ] or [ʎ] rule is promoted.

### Post-sonorant /h/: keep [ɦ] diagnostic/candidate-only

Both corpora show [h]→[ɦ] disagreements after coda sonorants, especially ㄴ, ㅇ, ㄹ and ㅁ. The literature supports weakening, partial deletion and variable voicing, but not a universal deterministic [ɦ] label. Preserve the existing broad primary behavior until matched acoustic evidence and an explicit transcription policy establish when [h] versus [ɦ] should be written.

### Vowel and glide notation: do not optimize to one corpus

UGTPHON's [ɛ̝] disagreements are concentrated on Hangul ㅐ/ㅙ; SIGMORPHON does not show the same edit family. Both datasets show [y]→[i] on ㅟ, with separate [ɥ] insertions in UGTPHON. These patterns may reflect reference conventions and speaker-/style-dependent realization. The 39 SIGMORPHON [ɘː] disagreement types comprise 24 short-to-long edits (ʌ̹ → ɘː) and 15 quality-only edits where length is already marked (ʌ̹ː → ɘː). A direct lexical cross-check found 16 exact-input entries in data/korean/lexical_pronunciations.csv: 14 already have first-syllable length in primary Narrow; the other two (전사, 전철) are short in the NIKL lexical IPA and remain short in primary. The 24 residual short-to-long mismatches therefore comprise 22 without independent lexical adjudication plus those two NIKL short entries; the quality-only family is largely reference-vowel notation. WikiPron optional [ɘ(ː)] serialization does not justify adding length to primary.

### Morphology: insufficient evidence for a runtime rewrite

The schema-v6 benchmark records do not contain morpheme boundaries. A separate prior Kiwi + MeCab formal-boundary diagnostic (run 46723993945) changed only three unique UGTPHON words; on the paired subset it yielded zero Exact gains, zero lower-edit-distance cases, and two higher-edit-distance cases, while 24 forms were withheld for unspaced phrase boundaries. This was a diagnostic native-IPA comparison, not a Narrow v33 score. It does not justify a general morphology rule batch. Future work must first preserve analyzer POS/boundary provenance and adjudicate conflicting parses against independent lexical or normative evidence.

## Executed work and remaining acceptance

- Added a reusable primary-only token audit to the paired benchmark script; it consumes the exact benchmark rows and does not change the report schema, scoring, engine output, or candidate set.
- Added unit tests for occurrence/type counts, separator-only errors, source-versus-surface Hangul, coda nasal context, post-sonorant /h/, coda lateral context, and score/denominator drift.
- Wired the workflow to generate and validate full row-level JSON/Markdown audit artifacts alongside the existing paired report.
- No phonological rule was changed: every high-impact family either conflicts between corpora, is gradient/speaker-conditioned in the literature, or lacks direct matched evidence.
- The independent audio/adjudication gate remains BLOCKED: the corpora are not speaker-, dialect-, task- and style-matched acoustic gold.

## Acceptance criteria for any future rule promotion

1. A directly relevant primary source or independently adjudicated speaker-matched recording tests the exact environment.
2. The analysis records dialect, speaker/cohort, speech style, prosodic boundary, word and morpheme boundaries, neighboring segment features, and acoustic/articulatory measurements where applicable.
3. The result distinguishes categorical distributions from gradient tendencies and reports between-speaker and within-speaker variation.
4. The rule has positive and negative regression controls and is checked on held-out rows without using benchmark gold to choose the output.
5. Python/Browser parity and the strict primary-only Exact/CER workflow pass on the final commit.

**Disposition:** the error audit and context extraction are implemented; phonological rule promotion remains evidence-limited. The Narrow engine remains a research prototype, not release-ready or independently acoustic-validated.


## Exact-head implementation verification (2026-12-01)

The audit implementation and affected-row reporting passed Narrow benchmark workflow [46757449757](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46757449757) at code SHA fe6de07179cae3aa8c7635686ae53ff2cd4b616e. Artifact 15544029489 contains the full schema-v6 report and primary-only token audit JSON/Markdown. The affected-row metric is separately validated by a unit test so edit operations are not mistaken for distinct benchmark rows. System Verify and exhaustive register extraction were still running when this research note was updated; see the master handoff for final status.


## Lexical-length cross-check — exact NIKL entries vs WikiPron optional notation

A second cross-check compared the 39 SIGMORPHON/WikiPron [ɘ(ː)] rows with the repository's exact-headword NIKL pronunciation lexicon (data/korean/lexical_pronunciations.csv):

- 16 of the 39 have an exact-input lexical_pronunciations.csv entry.
- For 14 of those 16, the Narrow primary already contains first-syllable length [ʌ̹ː]; the remaining SIGMORPHON edit is [ʌ̹ː] → [ɘː], i.e. vowel-quality/reference notation, not missing length.
- The two exceptions, 전사 and 전철, have short first-syllable NIKL lexicon IPA and remain short in primary Narrow. The SIGMORPHON [ɘː] alternative remains an unselected reference candidate; do not add length to the primary from WikiPron optional-parenthesis serialization.
- This confirms that the highest-frequency [ɘː] family is not a single length error. It mixes an already-preserved lexical length with a separate quality/serialization convention and two NIKL-short lexical forms.

Expanded tests in tests/test_narrow_lexical_length.py now check all 14 NIKL-long exact forms and explicitly require short primary output for the unselected homonymous long variants (including 전사 and 전철). Python regression/data integrity, Browser regression/build (1,695/1,695), clean wheel, and Narrow paired benchmark all passed on code head e98f99b5b4dd1a26729b4dd13cc21244d945d5f6. No runtime rule was changed.

## 2026-12-02 multi-engine mismatch-ledger follow-up

Run 46889211871 completed the mismatch-fragment export and the comparison against the tracked unmapped review queue. The exporter generated 1,280 annotated mismatch rows. The unmapped Broad review queue contains 25 occurrences across 44 fragments; all 25 have context_lookup_status=FOUND, review_status=UNADJUDICATED_DIAGNOSTIC and production_action=NO_CHANGE_PENDING_SOURCE_AND_IPA_REVIEW. The queue comparison against research/kozak-kim-unmapped-mismatch-review-queue-2026-11-05.csv passed unchanged; context_lookup_missing=0. This means no new context lookup failure was found, not that the 25 cases have been adjudicated.

The full row-level mismatch CSV, review queue and reviewer packets are intentionally retained only in CI temporary storage by the workflow; they are not uploaded as downloadable artifacts. The uploaded aggregate is inspectable, and the workflow logs retain the export summary and worst-mismatch examples, but exhaustive review of all 1,280 rows remains PARTIAL/evidence-limited until the private/temporary row-level ledger is available in an approved review context.

The Broad candidate-sensitivity pass scored 2,328/2,702 Exact (86.1584%) with CER 2.1456%, versus the strict Native Broad result 1,422/2,702 (52.6277%) and CER 9.0217%. This is a deliberately lossy sensitivity profile, not an improved primary engine or an accuracy claim. Its reference-feature-loss events include h_voicing 167, h_place 89, h_place_and_manner 43, h_place_voicing_and_manner 29, h_labialization 9, fricative_aspiration 856, lateral_retroflexion 548 and selected_segmental_quality_diacritics 5,206; the prediction-side fricative_aspiration loss count is 205. These are feature events, not unique-token counts.

The h-related mismatches include [ɦ] vs [h] in 위해/시위하는, [ç] vs [h] in 휴, and post-coda-sonorant [ɦ] vs [h] in 귀농하셧냐; other queue rows include [β] vs [h] in labialized contexts such as 문화체험공간 and 홍콩영화들. These demonstrate Broad-profile feature collapse and source-convention differences, not a reason to promote post-sonorant [ɦ] or [β] to universal Narrow primary outputs. The separate token audit records 96 UGTPHON and 33 SIGMORPHON post-sonorant h→ɦ disagreements (UGTPHON coda ㄴ/ㅇ/ㄹ/ㅁ: 33/30/26/7; SIGMORPHON: 16/9/4/4). The existing evidence review recommends holding deterministic promotion because voicing/deletion is speaker-/dialect-conditioned and the [ɦ] label is partly a transcription choice.

The C04_aspiration_affricate_notation cluster in this ledger concerns affricate/sibilant aspiration and notation; it is not evidence for replacing aspirated velar kʰ with x/ç. Keep kʰ primary and kx/cç/kç as unselected candidate notation only. The Browser regression now asserts this explicitly.

The one unresolved lexical example highlighted by the exporter is 칡칡이, where complex-coda liaison differs across formal/substantive morpheme boundaries. No lexical pronunciation entry is added without a source-backed pronunciation and adjudicated IPA.