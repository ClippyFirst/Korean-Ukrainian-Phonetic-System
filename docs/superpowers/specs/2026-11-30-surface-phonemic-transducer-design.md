# Surface Phonemic IPA Transducer — design

- Date: 2026-11-30
- Status: **PROPOSED — awaiting owner approval**
- Branch: `feat/surface-phonemic-transducer-design-2026-11-30`
- Base: `main` at `1f5784c5c026df94ebc6e8e116b9aff18b4bf149`
- Related audit: `docs/IPA-PRODUCTION-PATH-AUDIT-2026-10-27.md`
- Related research: `docs/NEURAL-TEACHER-STRICT-DISAGREEMENT-AUDIT-2026-10-27.md`, `docs/KOREAN-IPA-CONVENTION-REVIEW-2026-10-26.md`

## Intent

Raise the correctness of the project's **Phonemic IPA Exact** by adding an inspectable, deterministic Korean phonological analysis path. The target is a normative **surface phonemic** representation: apply obligatory, licensed phonological alternations, but do not model narrow allophonic detail or maximize perceived naturalness.

The engine must explain each transformation, preserve uncertainty, and abstain when lexical or morphological evidence is insufficient. It must not improve Exact by broad over-application or by silently normalizing incompatible gold conventions.

## Owner decisions captured

1. Approach B is approved: structural Hangul parsing → morphology → typed underlying phoneme representation → ordered contextual phonological transducer → surface phonemic IPA → layer-matched benchmark.
2. Surface phonemic IPA is the primary benchmark-facing target; underlying phonemic representation remains available as a separate inspectable layer.
3. Normative phonemic correctness is preferred over maximum naturalness / narrow phonetic realism.
4. High-priority phenomena: coda neutralization, liaison/resyllabification, nasalization, liquidization, fortition, aspiration, palatalization, ㅎ deletion, vowel/glide alternations.
5. Error mining, contrast mining, rule ablation, and frozen holdout are mandatory evaluation mechanisms.
6. Ambiguous analyses must preserve multiple typed hypotheses or abstain; no silent guess.

## Goals

- Produce distinct `underlying_phonemic` and `surface_phonemic` representations with explicit IPA profile IDs.
- Make the ordered rule system auditable: rule ID, source/evidence, environment, morphology requirement, input/output segments, confidence/status, and trace.
- Preserve source grapheme/Jamo provenance, syllable and word boundaries, morpheme boundaries where established, and uncertainty.
- Make Python and browser implementations behaviorally equivalent through shared fixtures and parity tests.
- Define a phonemic-only evaluation track whose reference convention is independently reviewed and layer-matched.
- Quantify Exact, phoneme error rate, CER, unresolved/abstention rate, and regressions; report both all-eligible and resolved-only denominators.
- Prevent development/test leakage through frozen splits and rule freeze records.

## Non-goals

- Narrow IPA, gradient phonetic detail, speaker-specific realization, prosody beyond what the chosen phonemic standard encodes.
- Replacing or silently redefining existing broad/narrow IPA, Ukrainian adaptation, or current `phonemic` API contracts in the first implementation.
- Automatically trusting Charsiu, SIGMORPHON, UGTPHON, Seoul Corpus, or any single dataset as universal phonemic gold.
- Adding unrestricted productive morphology or lexical exceptions without evidence.
- Optimizing only set-valued candidate coverage or candidate availability; the primary metric is the declared one-result surface-phonemic output, with uncertainty separately counted.

## Current-state findings

- `src/korean_ukrainian/phonology.py` decomposes Hangul syllables and maps Jamo to underlying phoneme symbols. It splits complex codas into components but does not itself provide a full ordered surface-phonology transducer.
- `src/korean_ukrainian/pipeline.py` has an ordered-rule surface pipeline, but its current layers and output contracts are tied to existing broad/narrow IPA and Ukrainian-target logic. The new phonemic benchmark must not be conflated with these.
- `tests/test_ipa_profile_contract.py` (and related contracts) preserve the existing graph-derived underlying representation. Keep those guarantees intact.
- Existing research audits explicitly warn that corpus IPA conventions differ (e.g. aspiration, lateral symbols, affricate tie bars, vowel diacritics, /h/ notation, length). No blind global string normalization is acceptable.
- Existing neural-teacher dev results are exploratory and dev-selected; they are not independent gold or holdout evidence.
- The repository default branch is currently `main` at the base SHA above. PRs #518/#520/#521 form an unmerged Narrow-IPA stack and are intentionally not silently absorbed into this work.

## Approaches considered

### A. Reference-only normalization

Normalize benchmark references to match current outputs. Rejected as the main solution: it can conceal missing phonological rules, erase contrasts, and inflate Exact without improving the engine. A narrowly scoped, independently reviewed convention adapter may still be used as a separately reported evaluation transform.

### B. Ordered-rule phonological transducer (selected)

Use a typed segment/morpheme representation and apply explicit ordered rules with contextual predicates and provenance. Advantages: inspectable, testable, source-grounded, deterministic, supports uncertainty and ablation. Cost: morphology and interactions require careful incremental implementation and a larger contrastive test set.

### C. Neural G2P plus filters

Use a model to propose pronunciations, then filter/validate. Deferred: existing teacher work has unresolved convention, licensing, training-overlap, reproducibility, and held-out evaluation issues. It would add opacity before the phonemic target and evaluation contract are stable.

## Proposed architecture

1. **Hangul structural parser**
   - Parse onset/medial/coda, complex Jamo, syllable indices, word boundaries, punctuation policy, and original orthographic spans.
   - Preserve the current parser/API where possible; introduce typed immutable structures only at a new boundary.
2. **Morphological analyzer**
   - Consume an analyzer result only when it is available, aligned, and versioned.
   - Represent morpheme boundaries and classes (stem, ending, particle, suffix, compound/root boundary), with source and confidence.
   - Exact lexical licenses remain a distinct evidence type; analyzer guesses never become normative fact.
   - On analyzer disagreement or unavailable analysis, preserve alternative parses or mark the relevant rule unresolved.
3. **Underlying phoneme representation**
   - Typed segments with phoneme identity, source Jamo/span, syllable association, onset/nucleus/coda role, feature bundle, and length/tone fields only if supported by the chosen Korean standard.
   - Keep phonemic contrasts separate from narrow allophones.
4. **Ordered phonological transducer**
   - Rules are declarative records with stable IDs, ordering/phase, structural predicates, morpheme conditions, exception/lexical licensing, provenance, confidence, and output.
   - Rule application emits a trace and never destroys the pre-rule representation.
   - Candidate analyses are bounded and deduplicated by typed representation; no combinatorial expansion without an explicit cap and reason.
5. **Surface phonemic IPA**
   - Render from typed segments only, with stable profile ID and explicit unresolved/ambiguous status.
   - The existing underlying layer remains separately exposed.
6. **Layer-matched benchmark**
   - Separate phonemic gold from broad/narrow phonetic tracks.
   - Version and review the reference convention adapter; never normalize away meaningful phonemic contrasts.
   - Use train/dev for discovery and tuning; freeze rules and adapter before a genuinely untouched holdout evaluation.

## Rule priority and evidence requirements

Implement and evaluate rules in this order, but do not infer a rule from the label alone:

1. Coda neutralization — syllable-final position, following segment, morpheme/word boundary, complex-coda class.
2. Liaison/resyllabification — coda plus vowel-initial next morpheme; distinguish within-morpheme, stem+ending, particle, and word boundary.
3. Nasalization — coda class × following consonant × boundary/morphological class.
4. Liquidization — adjacency and direction of ㄴ/ㄹ, including rule ordering interactions.
5. Fortition — preceding coda class and licensed morphological construction; retain lexical and grammatical exceptions.
6. Aspiration — ㅎ and exact neighboring consonant class/direction, with deletion/merger ordering explicit.
7. Palatalization — ㄷ/ㅌ before eligible vowel-initial morphemes; morphology is a licensing condition, not a convenience.
8. ㅎ deletion — exact stem/ending/suffix class and interaction with aspiration/liaison.
9. Vowel/glide alternations — lexical vowel origin, position, morphology, and standard-specific status; ambiguous variants remain alternatives.

Every promoted rule requires: normative or otherwise appropriate primary source; exact environment; positive examples; minimal/near-minimal negative controls; exception coverage; rule-order interaction tests; Python/browser parity; and a frozen evaluation delta.

## Evaluation protocol

- First locate the exact origin of the existing `Phonemic IPA Exact` metric and its artifact/schema. Do not reuse an unverified headline number.
- Define the scored unit (token vs word), Unicode/IPA tokenization, tie-bar handling, syllable boundary handling, length policy, and convention adapter before measuring.
- Report:
  - one-result surface Phonemic Exact (primary),
  - phoneme error rate,
  - CER (secondary),
  - unresolved/abstention rate,
  - exact regressions and improvements,
  - per-rule and rule-interaction ablations,
  - results by dataset/source and morphology class.
- Keep set-valued candidate recall separate from one-result Exact; never substitute candidate coverage for accuracy.
- Discovery and rule selection use train/dev only. Record the frozen rule/adapter commit and hashes before evaluating holdout. No holdout-driven rule edits; any change invalidates that holdout as untouched.
- Contrast mining must search for near-identical forms where the same apparent trigger should not fire.

## Rollout and compatibility

- Add a new versioned layer/API first; do not repurpose existing `phonemic`, broad/narrow IPA, or Ukrainian output fields.
- Preserve the existing Ukrainian adapter boundary. It consumes only a profile it explicitly supports; the new phonemic output is not automatically authorized as Ukrainian target input.
- Expose provenance and uncertainty in both runtimes.
- Promote the new layer only after exact-head CI, parity, benchmark integrity, and frozen-holdout gates pass.

## Acceptance criteria

- Existing underlying phonemic tests pass unchanged.
- New structural parser and typed representation tests cover all modern Hangul onset/medial/coda classes, complex codas, whitespace, and boundaries.
- Every implemented rule has positive, negative, exception, order-interaction, provenance, and uncertainty tests.
- Morphology is evidence-gated and fail-closed on ambiguity; no default-to-guessed parse.
- Python/browser parity passes on the shared golden and adversarial fixtures.
- Benchmark protocol is layer-matched, reproducible, and reports all required metrics and denominators.
- Rule ablations show per-rule and interaction impact; no hidden test/holdout tuning.
- Frozen holdout is evaluated only after the rule set and convention adapter are frozen.
- No unacceptable regressions on existing broad/narrow IPA or Ukrainian output contracts.

## Implementation ownership left to the builder

The builder may choose concrete internal dataclass names, rule DSL shape, analyzer integration adapter, and test module layout, provided the above contracts are met. Prefer reuse of existing ordered rules and evidence registries over a parallel engine. The builder must record any deviations in the execution log and obtain source evidence before promoting rules.
