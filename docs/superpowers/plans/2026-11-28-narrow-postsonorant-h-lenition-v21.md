# Narrow post-sonorant /h/ variation candidates v21

> Continuation of v20. Execute with TDD; preserve the primary IPA and do not promote variable candidates.

**Goal:** Expose research-grounded optional realizations of same-word nasal-coda + onset ㅎ sequences, which currently remain [h]/[ç] in the primary Narrow path despite corpus mismatches and published post-sonorant variation.

**Evidence basis**
- Cha, Jung & Shin (2003), 10 Standard Korean speakers: /h/-deletion varies with speech rate, AP syllable count and distance from AP-initial position; deletion increases after lateral > nasal > vowel, among nasals m > n > ŋ, and before vowel > glide.
- Oh (2008), Seoul/Jeolla comparison: non-stem-final /h/ adjacent to sonorants may become more vowel-like or fully lenite; examples include [sinHon]~[sinon]. Morphological affiliation and dialect matter.
- Kang & Lee (2019), 3 Seoul + 3 Gwangju speakers in a small reading corpus: post-sonorant /h/ may be voiced or deleted in Seoul; weakening/deletion occurred more often in Gwangju.
- Um (2014): even when /h/ is not acoustically manifested, the preceding sonorant is shorter; a segmental deletion transcription must not be mistaken for complete acoustic absence.

**Architecture:** Add unselected candidate variants for nasal codas ㄴ/ㅁ/ㅇ before same-word ㅎ: voiced [ɦ] (or [ʝ] when the existing place-conditioned onset is [ç]) and segmental /h/-deletion. Preserve the existing specialized coda ㄹ + ㅎ interactions. Add source-conditioning metadata for nasal place and following vowel/glide. Do not infer dialect, speech rate, accentual phrase position or morphology.

**Global constraints**
- Primary Narrow, Broad/Standard, phonemic output, and Ukrainian target adaptation remain unchanged.
- Candidates are optional, unselected, and source-spanned across the nasal coda + ㅎ onset.
- A deletion candidate represents segmental /h/ non-realization only; it does not assert acoustic silence or omit possible breathiness/shortening on the preceding sonorant.
- Do not use the 2003 deletion-frequency hierarchy as a probability of [ɦ] voicing.
- Keep Python/browser candidate sets and provenance in parity.

## Tasks

### 1. TDD
- [ ] Python tests for 신혼 (ㄴㅎ), 감히 (ㅁㅎ before /i/), 영화 (ㅇㅎ before glide), primary invariance, and no duplicate generic path for ㄹㅎ.
- [ ] Browser tests for the same contexts, source spans, evidence refs, and unselected status.
- [ ] Profile registry contract v21.

### 2. Implementation
- [ ] Add Python candidate generation for coda ㄴ/ㅁ/ㅇ + same-word onset ㅎ.
- [ ] Add browser-parity candidate sites and combined source spans.
- [ ] Add evidence registry entries for Cha et al. 2003, Oh 2008, Kang & Lee 2019, and Um 2014.
- [ ] Add source-conditioning metadata: preceding nasal place, following vowel/glide, same-word position, dialect unknown, morphology not inferred.
- [ ] Increment profile metadata to v21 and document residual acoustic uncertainty.

### 3. Verification and evidence
- [ ] Confirm RED before implementation and GREEN after.
- [ ] Run Python, Node, clean wheel, source-rights, build, generated-page and teacher-corpus checks.
- [ ] Run paired Narrow benchmark on exact head. Compare primary exact/CER (must not regress) and candidate-oracle rescues by environment (expected to rise only if new variants match reference labels).
- [ ] Update master execution plan, coverage matrix, final audit, and PR body with exact evidence.
- [ ] Keep PR draft/unmerged.

**Acceptance:** New candidates are present and provenance-complete in both runtimes, no primary output changes, full relevant CI passes, and benchmark artifacts report exact candidate-oracle changes. If evidence cannot justify a candidate in a specific context, keep it unimplemented and record the blocker.
