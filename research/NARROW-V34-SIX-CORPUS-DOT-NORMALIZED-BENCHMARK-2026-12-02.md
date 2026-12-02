# Narrow v34 six-corpus dot-normalized benchmark — 2026-12-02

## Purpose

Extend the Narrow v34 primary-output benchmark from its existing UGTPHON and SIGMORPHON coverage to the complete six-track matrix already used by the repository's pinned multi-engine preparation workflow.

## Tracks

1. UGTPHON Korean test split
2. SIGMORPHON 2021 Korean test split
3. Seoul Corpus SLR113 word-level phonemic IPA
4. K-SPAN 2.1 Modern surface-phonetic IPA
5. K-SPAN 2.1 Conservative surface-phonetic IPA
6. IPA-Dict Korean residual lexical IPA

## Scoring contract

For each track, compute:
- strict NFC primary-only Exact and CER, preserving syllable dots and all other IPA symbols;
- a separate primary-only diagnostic after NFC that removes literal syllable dots only;
- token-level mismatch/error diagnostics in CI temporary storage.

The dot-normalized diagnostic must not replace strict scoring. It does not normalize tie bars, aspiration, tone, length, quality diacritics, or other symbols.

IPA-Dict can contain multiple pronunciations for one Hangul entry. Such rows are excluded from primary-only scoring instead of selecting an arbitrary first pronunciation. The report records input occurrence count, ambiguous-reference exclusions, and retained occurrences. The other tracks must supply one canonical reference per scored token; ambiguous comma-separated references fail closed.

Seoul SLR113 is phonemic word-level gold, not Narrow phonetic gold. K-SPAN Modern and Conservative remain separate tracks. All six scores are reference-agreement diagnostics and do not establish independent acoustic accuracy or Ukrainian target accuracy.

## Implementation checkpoint

- Branch: `feat/narrow-primary-epsilon-oe-reference-rules-v34-2026-12-02`
- PR: #527 (Draft/Open)
- Scorer/test/workflow implementation checkpoint: `0e8fe9bf4c9bbb973f321a7a1293917cc1977633`
- Workflow: `.github/workflows/multi-engine-ipa-benchmark.yml`
- Scorer: `scripts/benchmark_extended_ipa_ab.mjs`
- Regression: `tests/benchmark-extended-ipa-ab.test.mjs`

## Acceptance status

**PARTIAL — CI evidence pending.** The CLI accepts all six tracks; a regression test verifies ambiguous IPA-Dict entries are excluded without arbitrary variant selection; the workflow runs the scorer after the existing pinned corpus-preparation step and uploads aggregate-only six-track metrics. If preparation reports an external blocker, the workflow writes a machine-readable BLOCKED status and must not claim scores.

No six-corpus results are recorded in this document until an exact-head CI artifact has been inspected. Acceptance requires all six dataset keys, Narrow v34 profile metadata, primary-only scoring, strict and dot-only metrics with identical denominators, zero engine errors, explicit ambiguous IPA-Dict counts, and no loss of the separate K-SPAN tracks.


## CI feedback and correction — 2026-12-02

The first CI attempt on `7bc9ad843b957b32caf44a01ac1b59c18bbeb344` exposed a false-positive ambiguity check: UGTPHON serializes aligned multi-orthographic entries such as `크크,키키,킥킥` with comma-separated canonical/phoneme fields. The scorer checked commas before checking that the canonical form was a single Hangul token. Both benchmark workflows therefore stopped before scoring. Their benchmark contract/adapter tests passed (24/24 and 14/14), but no scores were generated.

The scorer now checks single-Hangul-token eligibility before treating comma-separated IPA as a pronunciation ambiguity. Multi-orthographic rows remain for the existing eligibility filter; genuinely ambiguous eligible Hangul tokens remain fail-closed unless the dataset explicitly opts into counted exclusion. A regression fixture covers the exact UGTPHON shape.

- Scorer correction: `292907fab358698e1e2c978c2a4232070f0904af`
- Regression test: `22dcd978eca7c97346ac8f91e1218fc5590b9de6`
- Corrected-head CI: not yet available at the time of this update; no six-corpus scores are claimed.

**Acceptance remains PARTIAL.** Require paired Narrow and multi-engine workflows on the corrected head, then inspect all six datasets, v34 metadata, primary-only strict metrics, dot-only diagnostics, exclusions, denominators, and engine-error counts.


## Profile continuation — v35 supersedes v34 metadata

The six-corpus workflow and scorer remain primary-only. The runtime profile has since advanced to v35 to expose two additional provenance-tagged candidate families: coda `ㄴ` before alveolopalatal affricates has a corpus-correlated `[n]` notation alternative to primary `[ɲ]`; post-sonorant `ㅎ` after coda `ㄹ` has an unselected `[ɦ]/[ʝ]` candidate. Existing `[ɛ̝]`/`[ø̞]` primaries and exact-lexeme `[ɘː]` candidates are preserved.

No v35 six-corpus scores are claimed. The acceptance gate must now check profile v35 metadata and verify that strict primary-only scores are unchanged in definition; the candidate-oracle view may include the newly emitted alternatives but must remain a separate diagnostic. See [Narrow v35 evidence note](NARROW-V35-CODA-N-H-REFERENCE-VARIANTS-2026-12-02.md).


## v35 follow-up status

The paired Narrow v35 run on final implementation head `50970a88e31bf366902e1b98249f123a78077778` passed. Dot-normalized primary results are UGTPHON 68.43% Exact / 3.90% CER and SIGMORPHON 58.12% Exact / 6.61% CER, with zero engine errors. The six-corpus workflow has been updated to require v35, but its run remains queued behind a previous long-running v34-checkout comparison; no supplemental v35 scores are claimed yet.
