# Seoul / K-SPAN reference-alternative reconciliation — 2026-12-04

## Source-field audit

The prepared benchmark inputs do not contain comma-separated alternative golds on the three target tracks:

- **Seoul SLR113:** `scripts/prepare_korean_open_benchmarks.py::_seoul_rows` takes one `gold` value per sampled word from the SLR113 phoneme tier and stores it as `phoneme`. The tier is explicitly phonemic, not narrow acoustic transcription.
- **K-SPAN Modern:** `_load_kspan` converts the source-provided `ModernPhon` WorldBet field to one IPA reference.
- **K-SPAN Conservative:** the same adapter converts `ConservativePhon` to one IPA reference.
- **ModernKey / ConservativeKey:** retained as source integrity cross-checks. They are not alternate gold references; the existing 22,843 Key/WorldBet discrepancies remain unresolved source-semantic warnings.
- Comma-separated variants are parsed in the IPA-Dict adapter, but IPA-Dict is not one of the three tracks covered by this scoring change.

Therefore the three-track scoring must not imply that it is reading hidden multi-reference lists. It uses one source gold per occurrence plus documented profile-scoped phonetic equivalences, symmetrically applied to every engine.

## Scoring separation

1. **Primary 11-engine matrix:** ten baseline engines plus Narrow v35 primary output. This is the comparable, rankable metric.
2. **Narrow set-valued oracle:** best-of-declared `layers.narrow.output_set`, reported separately. The set contains unselected hypotheses, so this is an optimistic diagnostic, not primary accuracy and not a rankable engine score.
3. **Serialization normalization:** dots, whitespace and affricate tie bars are removed consistently.
4. **Track-specific equivalences:** Seoul phonemic lenis voicing and /ɯ/–[ɨ] notation crosswalk remain Seoul-only; K-SPAN retains surface voicing contrasts. Documented vowel-quality marks, coda release detail and context-limited liquid conventions remain explicit diagnostic equivalences.

## Dependency correction

The first symmetric scorer branch was based on an older Extended IPA adapter that emitted Narrow profile v27, while the scorer incorrectly required v35. This was a branch-base/dependency error, not a benchmark result. PR #536 is now based on PR #531's actual Narrow v35 implementation branch, and validates the v35 profile before producing primary and set-valued metrics.

## Verification state

- Source-field reconciliation: DONE_VERIFIED by inspection of the corpus preparation adapters.
- Scorer integration and synthetic regression: PARTIAL pending exact-head CI.
- Seoul/K-SPAN corpus metrics: TODO until the full three-track benchmark completes and aggregate artifacts are inspected.
- No numerical uplift or new ranking is claimed in this note.
