# Narrow post-sonorant /h/ variation candidates v21

> Continuation of v20. Execute with TDD; preserve the primary IPA and do not promote variable candidates.

**Goal:** Expose research-grounded optional realizations of same-word nasal-coda + onset ㅎ sequences, which currently remain [h]/[ç] in the primary Narrow path despite corpus mismatches and published post-sonorant variation.

**Evidence basis**
- Cha, Jung & Shin (2003), 10 Standard Korean speakers: /h/-deletion varies with speech rate, AP syllable count and distance from AP-initial position; deletion increases after lateral > nasal > vowel, among nasals m > n > ŋ, and before vowel > glide.
- Oh (2008), Seoul/Jeolla comparison: non-stem-final /h/ adjacent to sonorants may become more vowel-like or fully lenite; examples include [sinHon]~[sinon]. Morphological affiliation and dialect matter.
- Kang & Lee (2019), 3 Seoul + 3 Gwangju speakers in a small reading corpus: post-sonorant /h/ may be voiced or deleted in Seoul; weakening/deletion occurred more often in Gwangju.
- Um (2014): even when /h/ is not acoustically manifested, the preceding sonorant is shorter; a segmental deletion transcription must not be mistaken for complete acoustic absence.
- NIKL (2024), 2023 pronunciation survey (3,000 respondents aged 15–69): respondent choices with /h/ elision declined for 방해 (36.2%→9.1%) and 결혼 (90.6%→72.0%) versus 2016. These are survey responses for two lexical items, not acoustic production rates.

**Architecture:** Add unselected candidate variants for nasal codas ㄴ/ㅁ/ㅇ before same-word ㅎ: voiced [ɦ] after [h] (or [ʝ] only as a separately labelled composition of [ç] palatalization + post-sonorant voicing) and segmental /h/-deletion. Preserve the existing specialized coda ㄹ + ㅎ interactions. Add source-conditioning metadata for nasal place and following vowel/glide. Do not infer dialect, speech rate, accentual phrase position or morphology.

**Global constraints**
- Primary Narrow, Broad/Standard, phonemic output, and Ukrainian target adaptation remain unchanged.
- Candidates are optional, unselected, and source-spanned across the nasal coda + ㅎ onset.
- A deletion candidate represents segmental /h/ non-realization only; it does not assert acoustic silence or omit possible breathiness/shortening on the preceding sonorant.
- Do not use the 2003 deletion-frequency hierarchy as a probability of [ɦ] voicing.
- [ʝ] is not directly adjudicated by the post-sonorant sources; keep it as a compositional hypothesis with separate evidence status.
- NIKL survey response percentages are not acoustic frequencies and must not be generalized to all nasal codas.
- Keep Python/browser candidate sets and provenance in parity.

## Tasks

### 1. TDD
- [ ] Python tests for 신혼 (ㄴㅎ), 감히 (ㅁㅎ before /i/), 영화 (ㅇㅎ before glide), primary invariance, and no duplicate generic path for ㄹㅎ.
- [ ] Browser tests for the same contexts, source spans, evidence refs, and unselected status.
- [ ] Profile registry contract v21.

### 2. Implementation
- [ ] Add Python candidate generation for coda ㄴ/ㅁ/ㅇ + same-word onset ㅎ.
- [ ] Add browser-parity candidate sites and combined source spans.
- [ ] Add evidence registry entries for Cha et al. 2003, Oh 2008, Kang & Lee 2019, Um 2014, and the NIKL 2023 pronunciation survey.
- [ ] Add source-conditioning metadata: preceding nasal place, following vowel/glide, same-word position, dialect unknown, morphology not inferred.
- [ ] Increment profile metadata to v21 and document residual acoustic uncertainty.
- [ ] Separate directly source-supported [ɦ] from the composed [ʝ] hypothesis.

### 3. Verification and evidence
- [ ] Confirm RED before implementation and GREEN after.
- [ ] Run Python, Node, clean wheel, source-rights, build, generated-page and teacher-corpus checks.
- [ ] Run paired Narrow benchmark on exact head. Compare primary exact/CER (must not regress) and candidate-oracle rescues by environment (expected to rise only if new variants match reference labels).
- [ ] Update master execution plan, coverage matrix, final audit, and PR body with exact evidence.
- [ ] Keep PR draft/unmerged.

**Acceptance:** New candidates are present and provenance-complete in both runtimes, no primary output changes, full relevant CI passes, and benchmark artifacts report exact candidate-oracle changes. If evidence cannot justify a candidate in a specific context, keep it unimplemented and record the blocker.


## Current-base reconciliation

This implementation is ported onto the exact v20 branch head `fa6e3a3a38ba0e8b7dc39c4ade82883ca0c49ec9`, rather than merging the older stacked PR #515 branch blindly. PR #515 is left untouched because its branch is based on an older v20 commit and GitHub reports it non-mergeable.

The port adds the NIKL 2023 survey as contextual evidence for contemporary variation, registers all five sources and three evidence claims in the canonical CSV registries, and separates [ɦ] (source-supported voiced/lenited candidate) from [ʝ] (a composition hypothesis combining [ç] palatalization and post-sonorant voicing). The deletion candidate remains separate and explicitly does not encode residual sonorant shortening or breathiness.


## Evidence and verification refinements

- The current-base port now registers S051–S057 and E018–E024 in `data/korean/sources.csv`, `data/korean/evidence.csv`, and `research/SOURCE-REGISTER.csv`. All full-text/abstract sources are citation-only; no audio, article text, or licensed corpus data are redistributed.
- [ɦ] is a source-supported optional representation of variable post-sonorant voicing/lenition. [ʝ] is separately marked as a compositional hypothesis: source-described [ç] palatalization plus post-sonorant voicing; the cited post-sonorant studies do not directly adjudicate [ʝ] in this exact environment.
- The NIKL 2023 pronunciation survey is used only as contemporary response context: 3,000 respondents; 2023 deletion responses were 9.1% for 방해 and 72.0% for 결혼, versus 36.2% and 90.6% in 2016. These are responses for two lexical items, not acoustic production rates or general nasal-coda probabilities.
- The deletion candidate remains available but unselected. In the prior v21 benchmark, none of the deletion candidates rescued a corpus token; all +61 UGTPHON / +19 SIGMORPHON rescues came from voiced/lenited candidates (h→ɦ and ç→ʝ).
- The first exact-base System Verify on the initial port found stale v20 test expectations, two source-register count assertions (262 vs 267), and a browser candidate-reference assertion. These are being corrected; the failed run is not counted as passing.
- Final acceptance requires a new exact-head System Verify and paired benchmark after these fixes. No code-output regression is acceptable; the primary IPA must remain unchanged.
