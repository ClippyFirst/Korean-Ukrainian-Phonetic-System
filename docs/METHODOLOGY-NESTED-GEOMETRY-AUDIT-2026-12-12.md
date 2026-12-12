# Methodology nested-element geometry audit — 2026-12-12

## Scope

This continuation closes a specific verification gap in the methodology-page responsive review. The previous Playwright gate checked page bounds, table scrollers, and collisions between direct children of selected card grids. It did not systematically inspect text-bearing sibling elements nested deeper in the document or text clipped by nested overflow containers.

## Implementation

- Extended `scripts/capture-methodology-sizing-review.mjs` to inspect every visible parent within `.doc-content` and compare the rendered rectangles of its visible, text-bearing direct children.
- Added a text-node Range audit. Each rendered text fragment is checked against ancestor elements that explicitly clip overflow (`hidden` or `clip`).
- The new checks run at the existing five viewport widths: 1440, 1024, 768, 390, and 320 CSS pixels.
- Existing checks remain in place: grid-card overlap, page-level horizontal overflow, responsive table scrollers, TOC columns, and methodology information-card columns.
- No production CSS or pronunciation engine code was changed. This patch strengthens detection before making layout changes, avoiding speculative global CSS overrides.

## Task ledger

| Task | Status | Evidence |
|---|---|---|
| Inspect current default branch and latest methodology layout gate | DONE_VERIFIED | main at `a4c340b6660f629589a92562b47d6da4865b5570`; reviewed current Playwright script and responsive test |
| Add nested text-bearing sibling overlap detection | DONE_VERIFIED | exact-head Editorial visual review run 49018922274 passed at all five viewport widths; zero detected sibling overlaps |
| Add nested clipped-text detection | DONE_VERIFIED | exact-head Editorial visual review run 49018922274 passed at all five viewport widths; zero clipped text fragments |
| Verify at all five responsive widths | DONE_VERIFIED | run 49018922274 — PASS: desktop 1440, laptop 1024, tablet 768, mobile 390, narrow mobile 320 |
| Visual review of resulting screenshots | DONE_VERIFIED | artifact 16635683591 inspected: desktop/mobile page crops show no visible nested collisions; mobile comparison tables remain intentionally horizontally scrollable |
| Production layout remediation | DEFERRED | make only evidence-backed CSS changes if the new checks or visual review identify a reproducible defect |

## Verification boundary

A passing geometry check is not a substitute for human visual review, keyboard/screen-reader testing, or proof that the content is semantically well designed. The new overlap detector checks text-bearing sibling boxes and may reveal intentional overlays that require explicit review rather than automatic CSS changes. No production layout behavior is claimed to be fixed by this test-only change.

## Provenance

- Starting main commit: `a4c340b6660f629589a92562b47d6da4865b5570`.
- Working branch: `test/methodology-nested-geometry-2026-12-12`.
- Initial implementation commits: `24e99799f4615709fcc01e564e5869a56ddbb230`, `742ec8c72a365d9549d6868c29e170b9d93a2a61`.
- PR: [#572](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/572), open for review; not merged.
- Exact-head Editorial visual review: [run 49018922274](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49018922274) — PASS, including the new nested geometry and clipped-text assertions at all five widths; screenshot artifact `16635683591`.
- Exact-head full test suite: [run 49018922279](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49018922279) — PASS (Python 3.11/3.12/3.13, wheel installation, browser tests, teacher corpus audit).
- Exact-head system verification: [run 49018922321](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49018922321) — PASS (clean wheel, Python regression/data integrity, browser regression/build; optional official NIKL metadata inventory skipped by workflow).
- Exact-head research artifact workflow: [run 49018922381](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49018922381) — PASS.
- Exact-head test-case register extraction: [run 49018922266](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49018922266) — PASS.
- Human visual review of artifact 16635683591: desktop and mobile page crops inspected; no visible nested text overlap or clipping found. Wide mobile comparison tables are clipped to their own horizontal scrollers by design.
- No production CSS fix is justified by this evidence: the new assertions found zero overlap/clipping on the tested published page. If a user-visible defect persists, the remaining blocker is a reproducible screenshot/element-specific case not represented in the current fixture set.
