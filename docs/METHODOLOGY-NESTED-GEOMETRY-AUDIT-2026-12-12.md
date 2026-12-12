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
| Add nested text-bearing sibling overlap detection | PARTIAL | implementation committed on dedicated branch; exact-head CI pending |
| Add nested clipped-text detection | PARTIAL | implementation committed on dedicated branch; exact-head CI pending |
| Verify at all five responsive widths | TODO | CI must execute the rendered Playwright review |
| Visual review of resulting screenshots | TODO | inspect the new exact-head CI artifact after completion |
| Production layout remediation | DEFERRED | make only evidence-backed CSS changes if the new checks or visual review identify a reproducible defect |

## Verification boundary

A passing geometry check is not a substitute for human visual review, keyboard/screen-reader testing, or proof that the content is semantically well designed. The new overlap detector checks text-bearing sibling boxes and may reveal intentional overlays that require explicit review rather than automatic CSS changes. No production layout behavior is claimed to be fixed by this test-only change.

## Provenance

- Starting main commit: `a4c340b6660f629589a92562b47d6da4865b5570`.
- Working branch: `test/methodology-nested-geometry-2026-12-12`.
- Initial implementation commits: `24e99799f4615709fcc01e564e5869a56ddbb230`, `742ec8c72a365d9549d6868c29e170b9d93a2a61`.
- PR and final CI evidence will be added after the workflow result is available.
