# Narrow v35 — contextual coda-n and post-sonorant h reference variants

**Date:** 2026-12-02  
**Branch:** `feat/narrow-sonorant-nasal-reference-variants-v35-2026-12-02`  
**Stacked on:** PR #527 / v34 profile  
**Status:** PARTIAL — implementation and regression tests committed; exact-head CI verification pending.

## Scope and interpretation

This note follows the mismatch-led v34 review of the six transformations:

- `ɛ → ɛ̝`
- `ɲ → n`
- `h → ɦ`
- `ø → ø̞`
- `ʌ̹ → ɘː`
- `ʌ̹ː → ɘː`

They are not six unconditional substitutions. The repository distinguishes selected profile output, source-supported phonetic candidates, and benchmark-reference notation alternatives. A corpus edit operation is not itself proof of an acoustic error.

## Rule-by-rule disposition

| Pattern | Context / evidence interpretation | v35 engine treatment |
|---|---|---|
| `ɛ → ɛ̝` | Hangul nuclei `ㅐ/ㅒ/ㅙ`; UGTPHON's annotation strongly favors `[ɛ̝]`, while SIGMORPHON records `[ɛ]`. This is a corpus-level notation split, not matched-speaker acoustic adjudication. | Preserve v34 selected primary `[ɛ̝]`; preserve source-nucleus-conditioned unselected `[ɛ]` alternative. |
| `ø → ø̞` | Hangul nucleus `ㅚ`; UGTPHON uses `[ø̞]`, while SIGMORPHON uses `[e̞]`. | Preserve selected primary `[ø̞]`; preserve unselected `[e̞]` reference alternative. |
| `ɲ → n` | Same-word coda `ㄴ` immediately before onset `ㅈ/ㅉ/ㅊ`. The existing profile selects compact `[ɲ]` from the secondary Lee (1996) description summarized by Kim (2011); `[nj]` is already an unselected source-described variant. UGTPHON references in this environment also use `[n]`, while SIGMORPHON aligns with `[ɲ]`. | Add `[n]` as an explicitly benchmark-correlated, unselected reference-notation alternative. Do not change selected `[ɲ]`; do not generalize `[n]` to other codas or following consonants. |
| `h → ɦ` | Same-word sonorant coda `ㄴ/ㄹ/ㅁ/ㅇ` + onset `ㅎ`. Kang & Lee (2019) report variable post-sonorant voicing/weakening in a small Seoul/Gwangju reading sample; Oh (2008) describes lenition near sonorants. The palatalized `[ç]` context composes only as a provisional `[ʝ]` hypothesis. | Keep `[h]` (or the independently conditioned `[ç]`) primary. Expose `[ɦ]` / `[ʝ]` as unselected candidates after coda liquids as well as nasals, with coda-place metadata. Existing deletion candidates remain separate; no universal voicing or deletion is selected. |
| `ʌ̹ → ɘː` | The short-to-long-looking correspondence is licensed only in the exact 39-word SIGMORPHON/WikiPron optional-length subset; it is not evidence that an arbitrary short `[ʌ̹]` should gain length. | Preserve exact-lexeme, first-syllable optional `[ɘː]` candidates for the documented 39-word subset. No global length insertion. |
| `ʌ̹ː → ɘː` | Quality/notation change on a candidate that already has dictionary-attested lexical length. IPA-Dict and SIGMORPHON share Wiktionary lineage. | Preserve the optional `[ɘː]` notation only when a licensed lexical candidate already carries `ː`. No length is created by this quality conversion. |

## Implementation

- Narrow profile metadata is bumped to **v35** because the emitted candidate set and post-sonorant conditioning changed.
- Python and Browser both expose the new coda-`ㄴ` `[n]` reference candidate and the direct post-sonorant `[ɦ]/[ʝ]` candidate after coda `ㄹ`.
- Primary `[ɲ]`, `[h]/[ç]`, v34 `[ɛ̝]` and `[ø̞]`, and existing lexical length decisions are preserved.
- New regression cases cover `군주 → kuɲ.d͡ʑu` primary plus `kun.d͡ʑu` candidate, and `말하 → ma̠l.ha̠` primary plus `ma̠l.ɦa̠` candidate.
- Strict primary Exact/CER semantics are unchanged. Candidate variants do not rescue strict primary mismatches. A later benchmark may use the provenance-tagged candidate set as a separately labelled alternative-aware diagnostic.

## Verification and blockers

The changes and regression tests are committed on the v35 branch. No exact-head CI result is currently available from the GitHub connector; local checkout/test execution is unavailable in this session because outbound GitHub DNS is unavailable. Therefore the new v35 behavior is **PARTIAL**, not DONE_VERIFIED. Do not claim new benchmark scores until System Verify, Browser tests, Python tests, and the paired Narrow workflow pass on the final head.

**Research limitation:** these corpora are not speaker-matched, independently adjudicated Narrow acoustic gold. The [n] candidate is specifically a corpus notation alternative; post-sonorant [ɦ]/[ʝ] remains variable and unselected; lexical [ɘː] remains dictionary/reference-scoped.

## Acceptance ledger

| Task | Status | Acceptance criterion |
|---|---|---|
| Preserve v34 vowel primaries and alternatives | DONE_VERIFIED (v34 evidence) | Existing v34 exact-head tests and benchmark artifacts; no v35 change to selected vowels. |
| Add coda-`ㄴ` `[n]` reference alternative | PARTIAL | Python + Browser candidate provenance, strict-primary preservation, and exact-head CI tests pass. |
| Extend post-sonorant `[ɦ]/[ʝ]` candidate to coda `ㄹ` | PARTIAL | Python + Browser candidate provenance, no primary selection, and exact-head CI tests pass. |
| Preserve lexical `[ɘː]` constraints | DONE_VERIFIED (existing implementation) | Exact 39-word subset and dictionary-length tests remain green; no unlicensed short-vowel length insertion. |
| v35 benchmark verification | BLOCKED | Run exact-head paired Narrow workflow; inspect strict primary, dot-only, candidate-oracle metrics and all six corpus tracks if the six-track workflow is available. |
| Independent acoustic adjudication | BLOCKED | Obtain speaker-matched audio and qualified independent Narrow IPA review for each environment. |

