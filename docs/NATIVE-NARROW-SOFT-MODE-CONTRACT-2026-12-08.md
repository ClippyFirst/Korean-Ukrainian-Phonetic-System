> **Superseding update — 2026-12-10:** the Browser Narrow v36 path now has a profile-isolated IPA→Ukrainian target adapter. The UI can display its IPA-derived Ukrainian research candidate with explicit status; it does not display the Native result as if it came from Narrow. This candidate is not accepted production orthography: Narrow remains `target_compatible=false`, the production-profile allowlist is empty, and Python's accepted `ukrainian_orthography` remains withheld for Narrow. The earlier “IPA-only / target adapter not yet validated” statements below describe the 2026-12-08 pre-adapter snapshot and are historical.

# Native and Narrow v36 Soft modes — 2026-12-08

## Purpose

Expose a paired Strict/Soft policy for both Python Native broad IPA and the research-only Narrow v36 IPA profile. Soft is a maximum-candidate-availability mode; it is not a pronunciation-accuracy guarantee and it does not turn unsupported hypotheses into established phonological rules.

## Mode selection

| Engine/profile | Strict | Soft |
|---|---|---|
| Native broad v2 | `ipa_level="broad", morphology_mode="strict"` | `ipa_level="broad", morphology_mode="soft"` |
| Narrow v36 | `ipa_level="narrow", morphology_mode="strict"` | `ipa_level="narrow", morphology_mode="soft"` |

The default remains Native broad Strict. Existing exact licenses and Strict rules run first. Soft morphology may add only the pre-existing closed-set licenses (R002, R003 and R007); it does not open R009, R016, unlicensed substantive liaison, or cross-whitespace transformations.

## Fallback policy

When Strict cannot resolve a source span and Soft cannot license a contextual rule, Soft emits a typed, low-confidence candidate by rendering the untouched Hangul syllables through the requested IPA profile:

- Native Soft uses the Native broad profile.
- Narrow Soft uses the profile ID `clippyfirst-korean-narrow-contextual-allophones-v36` (version 36).
- The fallback is limited to the unresolved syllable span; resolved neighbours retain their existing output.
- Each fallback records its source span, syllable indices, reason, IPA candidate, profile ID/version, strategy, and `source_resolved=false`.
- Narrow post-sonorant /h/ variation is retained as the profile's conservative grapheme-derived candidate and explicitly labelled low confidence; the system does not guess a speaker-specific deletion or lenition outcome.

This fallback is a deterministic orthography-derived IPA candidate. It is not evidence that the underlying form is the actual surface pronunciation. It must never be counted as source-resolved IPA accuracy.

## Coverage contract

The Soft acceptance target is **100% candidate-output availability** for the parsed modern Hangul syllable positions. Report separately:

1. candidate-output availability;
2. number/share of low-confidence fallback syllables;
3. source-resolved coverage;
4. Exact/CER on source-compatible, source-resolved strata only.

A 100% candidate-output availability rate is not 100% rule coverage, not 100% source-resolved coverage, and not 100% accuracy. Missing or unresolved source evidence remains visible in the fallback metadata.

## Ukrainian target boundary

Narrow v36 remains `partial-research-only` and `target_compatible=false`. Narrow Soft may expose a provisional Ukrainian candidate through the existing IPA adapter, but it must not produce an accepted `ukrainian_orthography` result. The IPA → Ukrainian boundary and existing profile gate remain unchanged.

## CLI

- Native Soft: `korean-ua analyze "긁고" --morphology-mode soft`
- Narrow Strict: `korean-ua analyze "긁고" --ipa-level narrow`
- Narrow Soft: `korean-ua analyze "긁고" --ipa-level narrow --morphology-mode soft`

The API equivalent is `phoneticize_korean(text, ipa_level="narrow", morphology_mode="soft")`, or `transliterate_korean(...)` for a provisional downstream target candidate.

## Verification record — 2026-12-08

The required paired benchmark and exact-head software checks have completed:

- **PASS — paired Native/Narrow Strict/Soft and six-corpus availability benchmark:** [workflow run 48043782304](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48043782304), code head `12b95be9b7a260876872cd2483a1dd65e2916e03`. Its aggregate artifact is `16161869921` (SHA-256 `779f583e096fb10311bea5abf242a283f11e173812f8790a171504ace435629d`). The six-corpus result reports 100% candidate-output availability for both Soft profiles over 23,608 syllables, with 111 low-confidence fallback syllables (71 Seoul).
- **PASS — Narrow primary Exact/CER benchmark:** [workflow run 48043782198](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48043782198).
- **PASS — Python/system verification on the paired-engine head:** [workflow run 48043782216](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48043782216).
- **PASS — browser research selector exact-head verification:** [workflow run 48050568994](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48050568994), UI branch head `ad6fab2aa440af6e69bed1ee0da30d6268f35692`. Browser regression tests passed 1,801/1,801, together with build, generated-page verification, source-rights gate, Python regression/data-integrity tests and clean wheel installation.
- **PASS — Browser G2P integration:** [workflow run 48050577940](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48050577940).
- **PASS — master/research artifacts:** [workflow run 48050569005](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48050569005).
- **PASS — exhaustive test-case register extraction:** [workflow run 48050577942](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48050577942).

The benchmark establishes candidate availability and reproducible comparison mechanics, not 100% source-resolved coverage or pronunciation accuracy. The browser feature remains in stacked Draft PRs #544–#546 and is not deployed to the live site until that dependency chain is reviewed and merged. Local tests were not run in the implementation session because no local checkout/network was available; the repository's exact-head GitHub Actions performed the checks listed above.
## Browser research selector

The web UI exposes both profiles under **Режим докладного аналізу**:

- **ClippyFirst Native** selects the existing browser Native broad-IPA engine and retains its Ukrainian research-output path.
- **ClippyFirst Narrow v36** selects the Narrow v36 layer, automatically opens Extended IPA, and displays Narrow IPA, alternatives and provenance. It deliberately does not display the Native Ukrainian result as though it came from Narrow.
- Both profiles share the Strict/Soft selector. Strict remains the evidence-gated baseline; Soft adds typed low-confidence fallback only where Strict is unresolved.
- The standard g2pK path remains the default practical mode and is not silently replaced.

The browser summary may report the verified six-corpus Soft candidate availability (100% for both profiles across 23,608 syllables; 111 low-confidence fallback syllables, including 71 from Seoul). This is an availability result, not accuracy or source-resolved coverage. Do not describe either profile as universally more accurate than g2pK.

Narrow v36 is IPA-only in the UI while target_compatible=false. Its Ukrainian output is intentionally withheld until the IPA → Ukrainian target adapter is validated. The selector is an experiment interface, not a promotion of research candidates to accepted orthography.
