# g2pK integration boundary (2026-10-16)

## Decision

The public browser service's practical mode uses the vendored browser-only JavaScript port adapted from `ntdgo/korean-pronunciation` 1.0.1, itself a JavaScript port of Kyubyong Park's g2pK. The original Python package `g2pK==0.9.4` remains an optional backend for the Python library, CLI, and FastAPI API.

These are related implementations, not identical runtimes. In particular, the browser port does **not** reproduce the original Python package's MeCab-based morphological analysis. A successful conversion is therefore not proof that every morphology-sensitive homograph or connected-speech case has been resolved normatively.

- Original Python upstream: https://github.com/kyubyong/g2pK
- Browser-port upstream: https://github.com/ntdgo/korean-pronunciation
- Python package: https://pypi.org/project/g2pK/0.9.4/
- Browser source: `src/vendor/g2pk/`
- Browser adapter: `src/app/g2pk_web.js`
- Public app selection: `src/main.js`
- License: Apache-2.0; notices are shipped in `public/THIRD_PARTY_NOTICES.txt` and `public/LICENSES/Apache-2.0.txt`.

## Public browser data flow

    Korean text
      → browser JavaScript g2pK port (prescriptive mode)
      → Korean surface spelling
      → this project's IPA renderer (adapter only; no new phonological rules)
      → this project's IPA-to-Ukrainian target inventory

The browser's practical mode calls `webEngine.convert(text)`; the research mode intentionally calls the project's separate evidence-gated native engine. The Ukrainian target is generated from IPA, never through a parallel Hangul-to-Ukrainian conversion.

The practical adapter preserves the raw surface returned by the pinned port. It does not apply exact-form NIKL surface corrections, lexical IPA overrides, or pronunciation variants. Normative NIKL rule integration is owned by Kozak Kim only; the g2pK adapter remains an independent baseline.

## Python data flow

    Korean text
      → optional Python g2pK 0.9.4 (prescriptive by default)
      → Korean surface spelling
      → project IPA renderer
      → exact source-backed corrections when licensed
      → project Ukrainian target inventory

The production Python target adapter is implemented in this repository at `src/korean_ukrainian/ipa_target_renderer.py` and reads the committed canonical correspondence and profile-overlay CSV registries. The separate `ClippyFirst/Ukrainian-Phonetic-Inventory` package may supply optional Ukrainian phoneme/feature metadata and diagnostic candidates; it is not required to render the project's accepted IPA→Ukrainian correspondences.

If that optional inventory package is unavailable, the local IPA target renderer continues to produce the same project-defined output. A stored `target_syllables` value remains a comparison reference only and never overrides the IPA-derived adapter result.

Install the optional g2pK dependency on a compatible Python environment with:

    python -m pip install -e ".[g2pk]"

The optional MeCab binding is documented as supported on Python 3.11/3.12 in this repository. On Python 3.13/3.14, use a separate 3.11/3.12 environment or the native engine. A missing or uninitializable backend must remain an explicit error; it must never silently fall back to another engine.

## Validation policy

The upstream G2P implementation is a useful, established rule-based foundation, but is not an infallible standard oracle. Validate it against the National Institute of Korean Language (NIKL) Standard Pronunciation Rules and source-backed exact-form fixtures.

- Keep Korean surface realization separate from IPA rendering and Ukrainian target mapping.
- Test exact outputs for difficult codas, liaison, tensification, aspiration, palatalization, nasal/liquid assimilation, ㄴ insertion, and negative controls.
- Keep the user's adversarial long passage as an end-to-end regression fixture; a test that merely checks for non-empty output or absence of placeholders is a smoke test, not a pronunciation-accuracy test.
- In **practical browser mode**, preserve the raw vendored-port surface without NIKL or Kozak Kim overlays. Do not add exact-form corrections, lexical IPA overrides, or pronunciation variants to this adapter.
- Research-only and Python integrations may have their own evidence-backed lexical controls, but these must not leak into the practical browser path.
- Do not invent per-rule NIKL trace entries: the upstream JS port does not expose an auditable NIKL rule-by-rule derivation. Label the G2P surface realization honestly.
- If the port cannot determine morphology, preserve the port's own output; document the limitation rather than silently substituting another pronunciation engine.

## Known boundary

The browser port has heuristic annotation rather than the original Python g2pK's MeCab morphological analysis. Therefore the practical mode prioritizes usable coverage, while the research mode retains the project's stricter evidence gates. The two modes are complementary: practical output should not be presented as proof that every output is normatively verified.

Related validation documents:
- `docs/WEB-SERVICE-QA.md`
- `docs/IPA-FIRST-TARGET-CONSISTENCY-AUDIT-2026-10-11.md`
- `tests/g2pk-web-engine.test.mjs`


## Practical-mode contract correction — 2026-10-21

The practical browser mode is intentionally strict about the selected JavaScript port, not about matching normative NIKL output in every word. Its Korean surface form must equal `G2pBrowser.convert` with `descriptive: false`, `verbose: false`, `groupVowels: false`, and `toSyl: true`, after the documented literal-preservation boundary for Latin/digits/jamo. The adapter then derives IPA and Ukrainian target from that surface. It must not patch the surface or IPA using the research lexicon. For example, the port's `값어치` output is kept as a known upstream divergence from NIKL's `가버치`; this is not a claim that the port is normatively correct.


## Source-adjudicated surface regression — 2026-10-21

See [surface regression source adjudication](audits/SURFACE-REGRESSION-SOURCE-ADJUDICATION-2026-10-21.md). The 18-case fixture now keeps the pinned JS-port expected output separate from the NIKL normative comparator. Eleven cases have direct NIKL example/Q&A support; seven are rule-derived candidates and remain explicitly unadjudicated. The 18 IPA labels are outside this surface-comparison fixture; the fixture validates the pinned engine's surface strings only.

The public UI identifies the ordinary g2pK mode as an independent practical path and the detailed Kozak Kim mode as the owner of source-backed NIKL rules. It does not claim that g2pK is NIKL-corrected or normatively certified.


## Shared target-rendering ownership — 2026-10-24

The Python g2pK adapter is a pronunciation provider, not the owner of Ukrainian rendering. `transliterate_with_g2pk()` delegates to `pipeline.render_ipa_analysis_to_ukrainian()`, the shared ClippyFirst core boundary also available to other pronunciation engines. That core performs IPA-to-target mapping, candidate selection, Ukrainian orthographic rendering, punctuation preservation, and fail-closed handling when per-word IPA analyses do not align with the surface text.

Acceptance checks:
- external G2P adapters provide surface pronunciation and IPA analysis only;
- target mapping and Ukrainian orthography remain in the ClippyFirst core;
- punctuation and spacing are preserved;
- missing/misaligned IPA word analyses never produce a partial string presented as a complete result;
- the native pipeline and external G2P paths use the same `render_sequence()` orthographic primitive.

This is an architecture correction: it defines data ownership and runtime behavior, while source-specific uncertainty remains visible in the pronunciation and mapping statuses.


## 2026-11-05 — strict NIKL ownership boundary

The owner-directed scope is now enforced in both adapters. `src/app/g2pk_web.js` passes raw pinned-port Hangul to the shared IPA/target adapter; `src/korean_ukrainian/g2pk_engine.py` derives IPA only from the returned g2pK surface. Neither imports Kozak Kim lexical surface/IPA overlays or NIKL correction maps. The NIKL rule inventory and exact-form licenses remain in the Kozak Kim rule modules. Regression tests verify raw-port parity and the contrast between the two engines. Historical sections above document the superseded correction policy and are retained as dated decision history.


## Cross-runtime surface comparison — clarified 2026-12-13

The fixed 20-word comparison fixture records 18 matching JavaScript/Python g2pK surface strings and two JavaScript-port differences:

| Input | Browser JavaScript port | Python g2pK 0.9.4 | NIKL comparator |
|---|---|---|---|
| `넓죽하다` | `널쭈카다` | `넙쭈카다` | `넙쭈카다` |
| `읽고` | `익꼬` | `일꼬` | `일꼬` |

The third recorded case, `값어치`, has matching JavaScript and Python port output (`갑써치`) while the cited NIKL comparator is `가버치`. These are Hangul surface comparisons only. The fixture explicitly marks all 20 IPA values as not independently adjudicated; it cannot establish which IPA or Ukrainian output is correct.

The practical browser adapter preserves the pinned JavaScript-port output and does not apply NIKL corrections. The Python g2pK adapter likewise derives IPA from the surface returned by Python g2pK; neither adapter applies Kozak Kim's NIKL surface or IPA overlays. The Python engine can therefore return a different Korean surface for `넓죽하다` and `읽고`. The NIKL comparator remains evidence metadata, not an instruction to rewrite either engine's output. Keep these differences visible in regression fixtures; do not silently align one runtime to another or infer a preferred pronunciation without a separately accepted source-backed contract.
