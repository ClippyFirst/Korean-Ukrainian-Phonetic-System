# Korean nasal palatalization: Native/Narrow decision — 2026-12-05

## Decision

The user's transcription contract separates four classes of IPA differences:

| Class | Meaning | Runtime/scoring disposition |
|---|---|---|
| 1. Narrow phonetic detail | Diacritics and release/aspiration detail such as `ɛ̝`, `k̚`, `sʰ` | Narrow only; do not add to Native broad |
| 2. Reference notation crosswalk | Different symbols for the same project-level transcription convention, e.g. `ɨ ↔ ɯ` or a corpus-specific `ʌ ↔ ə` | Accept as reference alternatives; do not force the engine to copy the corpus symbol |
| 3. Contextual sound realization | Real phonetic changes such as `k → ɡ`, `l → ɾ`, `n → ɲ` | Further research, except the explicitly commissioned `n/ɲ` distinction below |
| 4. Merger/neutralization | Different underlying categories or contrasts represented alike, e.g. `e ↔ ɛ`, `ø ↔ we` | Further research; do not treat as automatically equivalent |

The reference-aware scorer now applies Type 1 phonetic-detail normalization only to clippyfirst_narrow_v36; Native and external engines do not receive Narrow-only vowel marks, unreleased-stop normalization or Narrow aspiration-notation tolerance. Type 2 notation crosswalks remain accepted only in their declared Hangul/profile environments. All Type 3 contextual sound changes and Type 4 mergers/neutralizations are excluded from default accepted Exact/CER; the normalization, pair-scoring and aggregate-scoring APIs expose an explicit opt-in research diagnostic flag (`includeResearchOnly`), which must not be used for ranking. In particular, coda [ɲ] is never collapsed to [n]. No revised six-track benchmark score is claimed.

## Implemented exception: source-conditioned `n` / `ɲ`

The distinction must exist in the engine's IPA output, not merely as a scoring alternative, because a later Ukrainian adapter will need to preserve the difference relevant to Ukrainian `н` versus `нь`.

### Selected environments

1. **Onset `ㄴ` before a selected /j/-initial nucleus:** nuclei `ㅑ, ㅒ, ㅕ, ㅖ, ㅛ, ㅠ` (e.g. `냐, 녀, 녜, 뇨, 뉴`) render onset `ㄴ` as `[ɲ]`.
2. **Coda `ㄴ` before same-word onset `ㅈ/ㅉ/ㅊ`:** render the coda nasal as `[ɲ]` before the following alveolopalatal affricate.

Both rules apply to **ClippyFirst Native broad IPA and ClippyFirst Narrow IPA**. Narrow continues to add its own phonetic detail and retains `[nj]` as an unselected alternative in the coda-before-affricate environment.

### Explicit negative controls

- `ㄴ` before `ㅣ` remains `[n]` in the deterministic rule. Evidence is not strong enough to generalize the rule to every /i/ context.
- Coda `ㄴ` before other consonants remains `[n]`.
- A word boundary blocks coda-to-onset palatalization.
- The phonemic layer preserves underlying `/n/`; it is not rewritten to `/ɲ/`.
- No `n → m` or `n → ŋ` place-assimilation rule is introduced here.
- External g2pK remains isolated from this ClippyFirst Native/Narrow overlay.

## Evidence and limits

The UCL doctoral thesis *An acoustic, aerodynamic and perceptual investigation of word-initial denasalization in Korean* (Kim, 2011), Chapter 2, pp. 22–24, summarizes Lee (1996) as describing Korean /n/ as palatalized `[nj]/[ɲ]` before /i, j, tɕ, tɕ͈, tɕʰ/, with `[n]` elsewhere. This is a secondary description of Lee (1996), not a new matched acoustic experiment on our benchmark tokens. Choi & Oh (2014) provide direct production-experiment evidence for `[ɲi]` specifically in non-word-initial `늬` after /ɨy/ monophthongization, not a general rule for `니` or all front-vowel contexts. Ahn (2009) independently discusses the /j/-related nasal process, but that paper's principal subject is initial /n/-deletion and it is not treated as sole evidence for the selected allophone.

Three newer studies further constrain the rule. Ha & Hwang (2025), using 3D/4D ultrasound, report that Korean /n/ remains alveolar and does not retract before /i/; this is why the implementation explicitly leaves `니` as `[n]`. Their abstract does not separately adjudicate every /j/-initial context or the exact same-word coda-`ㄴ` + affricate sequence. Kim Han-joong (2026) provides direct ultrasound work on the palatal allophone `[ɲ]` of /n/ before /i,j/ and shows that its articulatory place is context-sensitive: after a velar predecessor it is realized farther back, near the velar region. This supports a real [ɲ] allophone but cautions that the compact IPA symbol hides place variation. Ahn (2025) distinguishes canonical, inserted and nasalized postconsonantal /n/ and reports duration/spectral differences; it demonstrates that postconsonantal /n/ is not a uniform category, but it does not itself establish `[ɲ]`. Lee & Lee (2006) challenge the analysis of heteromorphemic C.y sequences as /n/-insertion plus coalescence to `[ɲ]`, proposing /y/ devocalization instead; therefore the current onset rule is not generalized to every morphologically complex glide sequence.

The implementation therefore uses narrow source/Hangul context and deliberately excludes generalized `ㄴ + ㅣ`. The onset /j/ rule has both a secondary descriptive basis and newer direct evidence for a context-sensitive [ɲ] allophone; the coda-`ㄴ`-before-affricate rule still rests on the UCL thesis's secondary summary of Lee (1996), without a matched direct acoustic study found in this pass. The selected Native/Narrow output is a source-scoped profile decision, not a claim that every speaker produces `[ɲ]` categorically. Independent primary-phonetic review and token-level audio are still required before broadening the coda rule or using it as a final Ukrainian mapping authority.

## Profile and adapter boundaries

- Phonemic: `clippyfirst-korean-phonemic-v1` (unchanged).
- Native broad: `clippyfirst-korean-broad-v2`.
- Python Narrow and Browser Extended Narrow: `clippyfirst-korean-narrow-contextual-allophones-v36`; the matrix's Narrow row is built from the Browser Extended Narrow layer and its source-trace alignment.
- Browser broad-v1 remains a separate comparison baseline and is not relabelled as Native broad v2.
- Ukrainian target mappings are unchanged. The future Ukrainian adapter work must decide how to render `ɲ`; this change does not invent a target spelling.
- External g2pK explicitly disables the new ClippyFirst nasal-palatalization overlay, preserving its independent output contract.

## Verification and follow-up

- Regression tests cover onset `ㄴ` before /j/-initial nuclei, coda `ㄴ` before each of `ㅈ/ㅉ/ㅊ`, word-boundary negatives, phonemic preservation, and g2pK isolation.
- Exact-head CI previously failed on stale v35 IDs, stale behavior assertions, and Python expectations for the new Native nasal output. A repair batch now updates the scorer engine ID, gates Type 3/4 equivalences, and reconciles the affected tests; verification for the repair commit is pending.
- The six-track, eleven-engine benchmark must be regenerated after the IPA-profile change. Keep Native and Narrow as separate engines. Do not reuse the previous v35 matrix as if it measured v36.
- The reference-aware scorer now gates Type 3 contextual changes and Type 4 mergers/neutralizations out of default accepted Exact/CER; Type 1 remains Narrow-only and Type 2 notation crosswalks remain accepted. Exact-head tests and benchmark reruns are still required.
- No Ukrainian target-side benchmark is claimed.
