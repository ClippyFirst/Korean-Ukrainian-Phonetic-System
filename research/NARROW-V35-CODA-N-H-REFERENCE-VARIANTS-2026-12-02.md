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


## Final v35 verification — 2026-12-02

**Implementation head:** `50970a88e31bf366902e1b98249f123a78077778`  
**Core CI:** DONE_VERIFIED on the exact implementation head.

- System Verify PR run `46959447761`: PASS — Python regression/data integrity, Browser regression tests/build, source redistribution rights gate, generated public pages, and clean-wheel v35 profile check.
- Paired Narrow PR run `46959447672`: PASS — pinned UGTPHON and SIGMORPHON splits, optional-length audit, scoring contract tests, primary Exact/CER, full token-error audit, and artifact upload.
- Paired native-vs-g2pk diagnostic run `46959447664`: PASS.
- Master table/research corpus artifact run `46959431066`: PASS.
- Exact-head Narrow artifact: `narrow-exact-report.json`; profile version 35; zero engine errors.

### Dot-normalized primary results

| Corpus | Scored | Dot-normalized Exact | Dot-normalized CER |
|---|---:|---:|---:|
| UGTPHON | 2,702 | 1,849 / 2,702 (**68.43%**) | **3.90%** |
| SIGMORPHON | 998 | 580 / 998 (**58.12%**) | **6.61%** |

These are strict single-primary-output scores after NFC and removal of syllable dots. They do not count unselected variants.

### Remaining primary-output segment substitutions

| Pattern | UGTPHON | SIGMORPHON |
|---|---:|---:|
| `ɲ → n` | 123 | 0 |
| `h → ɦ` | 96 | 33 |
| `ø̞ → e̞` | 0 | 17 |
| `ʌ̹ → ɘː` | 0 | 24 |
| `ʌ̹ː → ɘː` | 0 | 15 |
| `ɛ̝ː → ɛː` | 0 | 14 |
| `ɛ̝ → ɛː` | 0 | 8 |

Counts are segment-level edit occurrences, not unique words. They remain in strict primary metrics by design because the new [n] and [ɦ]/[ʝ] paths are unselected candidates. The vowel-reference alternatives are also separate from primary scoring.

### Remaining workflow gate

The six-corpus multi-engine workflow was advanced to v35 in the workflow file. The previous long-running run `46957136060` was still executing its multi-engine comparison from an earlier v34 checkout; the v35 run `46959447690` is queued behind it under the workflow's non-cancelling concurrency policy. Therefore the six-corpus summary is **BLOCKED/PENDING**, not failed and not passed. Do not claim Seoul, K-SPAN Modern, K-SPAN Conservative, or IPA-Dict v35 scores until that queued v35 run produces its artifact.

### Alternative-aware benchmark guidance

Do not use the entire candidate output set as an unrestricted oracle: the current candidate set contains 12,677 forms for UGTPHON with 239 exact-form hits (1.89% precision) and 3,566 forms for SIGMORPHON with no whole-form exact hits. The next benchmark should accept only explicitly tagged, context-matching alternatives for the relevant rule family, while keeping strict primary Exact/CER as a separate metric. This is precisely where the new coda-`ㄴ` `[n]`, post-sonorant `[ɦ]/[ʝ]`, vowel convention and lexical-length variants can be credited without rewarding unrelated candidates.

**Final task statuses:** DONE_VERIFIED — v35 engine integration, Python/Browser parity tests, clean wheel, paired Narrow benchmark and dot-normalized report. BLOCKED — six-corpus multi-engine v35 artifact (queued behind prior long run) and independent speaker-matched acoustic adjudication. DEFERRED — alternative-aware scoring contract for the next benchmark; the engine candidates are now ready for that separate scorer.
