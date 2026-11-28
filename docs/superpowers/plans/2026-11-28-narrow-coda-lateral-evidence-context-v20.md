# Narrow coda-lateral evidence-context v20 Implementation Plan

> **For agentic workers:** Execute inline with Superpowers TDD and verify every step. This is a continuation of the existing Narrow research profile, not a new engine.

**Goal:** Make optional coda [ɭ] candidates carry explicit, source-grounded contextual evidence metadata so the engine distinguishes stronger published tendencies from weaker or unstratified contexts without selecting [ɭ] from text.

**Architecture:** Preserve the primary Narrow IPA and candidate set. Add a compact `source_conditioning` object to the coda-retroflex candidate in Python and browser outputs, derived from the local vowel, following onset, and word position. Update all Narrow profile registries to v20 and cite the 2025 coda-lateral study. No probability, automatic selection, or Ukrainian target behavior is introduced.

**Tech Stack:** Python standard library, browser JavaScript ES modules, Node test runner, existing GitHub Actions and benchmark workflows.

**Spec:** Existing Narrow profile contract and evidence-gated pipeline in `docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md`, `docs/coverage-matrix.md`, and `docs/final-audit.md`.

## Global Constraints

- Keep primary Narrow, Broad/Standard, and Ukrainian target output unchanged.
- Keep all coda [ɭ] candidates unselected.
- Keep the runtime deterministic and model-free.
- Never interpret the contextual evidence band as a probability or token-level phonetic judgment.
- Preserve Python/browser parity and existing source-span behavior.
- Do not treat corpus IPA agreement as independently adjudicated narrow-phonetic accuracy.

## Review Focus

- Coda ㄹ before ㅎ: classify as `pre_h`, not generic preconsonantal.
- Back-vowel coda ㄹ before labial/velar/glottal onset: stronger published contextual tendency.
- Coda ㄹ before coronal onset or after front vowel: retain optional candidate but label as less-supported in the 2025 sample.
- Monosyllabic vs polysyllabic word-final coda ㄹ: distinguish word length; punctuation/space must reset word counting.
- Unknown or diphthongal vowel/onset contexts: return an explicit unknown/other class, never guess.

---

### Task 1: Add failing tests for contextual metadata

**Files:** `tests/test_narrow_ipa.py`, `tests/extended-ipa-profile.test.mjs`, and profile-registry tests if present.

- [ ] Assert `말하` coda [ɭ] candidate has `pre_h`, low-central /ㅏ/, glottal following place, and stronger-contextual-tendency label.
- [ ] Assert `굴비` coda [ɭ] candidate has back vowel + labial onset and stronger-contextual-tendency label.
- [ ] Assert `물론` candidate is preconsonantal with coronal following place and less-supported label.
- [ ] Assert `가을` candidate is polysyllabic word-final and less-supported label.
- [ ] Assert primary IPA and `selected: false` remain unchanged in Python and browser.
- [ ] Assert profile ID/version is v20 in Python, browser and registry.

### Task 2: Implement the shared context classification

**Files:** `src/korean_ukrainian/ipa.py`, `src/app/extended_ipa.js`, `src/korean_ukrainian/ipa_profiles.py`.

- [ ] Derive preceding-vowel class, following-consonant place, word-position class, and a non-probabilistic contextual-support label.
- [ ] Add Crosby & Seo (2025), DOI `10.13064/ksss.2025.17.3.001`, to coda-retroflex evidence.
- [ ] Explain that the 2025 study analyzed 1,624 coda tokens from 30 speakers; CoG was lower after back vowels and before labial/velar/glottal consonants than before coronal consonants, and lower in monosyllabic word-final than polysyllabic contexts. These are gradient group effects, not categorical [ɭ] rules.
- [ ] Retain Crosby & Dalola (2021) and Crosby (2024), but contextualize their odds ratios alongside the observed 2021 descriptive rates (6.8% preconsonantal, 11.7% pre-/h/, 51.7% pre-pausal among place-classified laterals).
- [ ] Increment Narrow profile metadata to v20 consistently; do not alter candidate selection or primary output.

### Task 3: Verify, benchmark and update records

- [ ] Run the new tests RED before implementation and GREEN after implementation.
- [ ] Run full Python and Node suites, System Verify, source-rights gate, production build and generated-page checks.
- [ ] Run exact-head paired Narrow benchmark; require unchanged primary exact/CER and candidate-oracle scores because this change is metadata-only.
- [ ] Update master handoff, coverage matrix, final audit and this plan with exact evidence and remaining linguistic blockers.
- [ ] Self-review the complete diff; keep the new PR draft and unmerged.

## Evidence basis and limits

- Crosby & Dalola (2021), DOI `10.3765/plsa.v6i1.5002`: pre-pausal retroflexion is the strongest descriptive pattern; preconsonantal and pre-/h/ effects are present but their sample rates are modest.
- Crosby (2024), DOI `10.20405/kl.2024.02.102.63`: word-final and pre-/h/ contexts are reported as more favorable, with dialect/gender/style conditioning.
- Crosby & Seo (2025), DOI `10.13064/ksss.2025.17.3.001`: context-sensitive CoG effects across back/front vowels, following consonant place, and word length; no categorical phone threshold is supplied.
- Therefore v20 improves inspectability and candidate interpretation; it is not expected to raise primary Narrow exact match.

