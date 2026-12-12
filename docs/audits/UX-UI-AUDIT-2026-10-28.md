# UX/UI audit — 2026-10-28

## 2026-11-12 — result/mode metadata visual cleanup

**Status: DONE_VERIFIED on PR head; public deployment smoke pending merge.**

- **Finding:** the IPA provenance and Ukrainian target-status messages were attached to the correct result cards, but their visual treatment was inconsistent: the IPA note retained a top divider while the target note inherited right alignment. The IPA line also concatenated mode, engine, status and coverage into one dense string, and did not explicitly name the active practical mode.
- **Change:** present provenance as aligned, borderless metadata rows: active mode + engine + pronunciation state, followed by a separate coverage row only when research-mode coverage exists. Label the Ukrainian target note as its own status row. Both remain attached to their corresponding result cards; no floating notice or new result card is introduced.
- **Mode clarity:** practical mode is named explicitly as “Звичайний режим”; research mode includes the selected “Строгий / М’який / Суперм’який” level. Engine identity and pronunciation state remain visible.
- **Responsive treatment:** metadata labels and values use a compact two-column layout with wrapping, no border, background, pill shape or right alignment; at widths up to 480 px the label and value stack to keep the value readable.
- **Result-state accuracy:** when Super-soft has low-confidence fallback metadata but no Ukrainian candidate text, the target note now says the Ukrainian record is unavailable and fallback readings are low-confidence. It only calls the output a candidate when candidate text actually exists.

- **Scope:** HTML structure, status rendering text, CSS and contract tests only. No engine, phonology, IPA, Ukrainian mapping, candidate selection or linguistic data changed.
- **Verification:** 1,465 Node tests passed; System Verify, browser G2P, master/research artifacts, exhaustive register, Python 3.11/3.12/3.13, wheel installation, teacher-corpus audit and rendered editorial review all passed on PR head `2d07161d7b2fa29012a75d8b46aa408d8f1e48b2`. Rendered screenshots at desktop/mobile/narrow mobile were inspected. NIKL metadata-only inventory was skipped by policy. Exact run IDs are recorded in the master handoff above. Live Pages smoke is pending merge/deployment.
- **Rendered-review enhancement:** the Playwright editorial capture now checks the visible practical-mode label and the three research-level labels against the selected slider state, confirms the Kozak Kim engine identity, and verifies the metadata row is grid-aligned, left-aligned, borderless and background-free at all five widths.



## Status and scope

**Status: PARTIAL — source/contract audit completed; visual and assistive-technology verification blocked.**

Target: public service at https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/ and its methodology page. Audited the current `main` source at commit `7f727a9330ba584bd06f423bacd42013ea8cdda5`: `index.html`, `system.html`, `src/main.js`, `src/styles/main.css`, `src/styles/spelling-suggestions.css`, `tests/web-ui-contract.test.mjs`, `tests/deploy-pages-smoke-contract.test.mjs`, and `docs/WEB-SERVICE-QA.md`.

The Product Design audit workflow calls for current desktop/mobile screenshots and visual inspection. Attempted to capture the public page through the connected Firecrawl service, but it returned an explicit insufficient-credits error. Direct page retrieval through the web viewer returned cache-miss errors. No screenshot was obtained, so this report does **not** claim visual, browser-based, WCAG conformance, or assistive-technology testing. Findings below are source-grounded hypotheses or verified structural observations and should be confirmed in a live browser.

## Overall assessment

The service has a coherent editorial identity and a clear functional hierarchy: input → Ukrainian output → supporting IPA/RR/analysis → optional syllable trace. The prior provisional-candidate fix is sound in intent and represented by a source-level contract. The strongest remaining UX risks are that the interface exposes too much implementation terminology to first-time users, dynamic result updates are not announced meaningfully to screen readers, and the methodology page is a very long document without an evident in-page contents navigation.

## Findings

### UX-01 — Dynamic output has weak screen-reader feedback

- **Priority:** P1 for accessibility; verify before release.
- **Evidence:** `index.html` gives the empty state `aria-live="polite"`, but the actual results container and result cards are not live regions. `src/main.js` rewrites result text on each input event and the separate `#live-region` only announces generic messages such as “Обробку завершено.” / “Обробку завершено з попередженнями.”
- **User impact:** A screen-reader user may hear that processing finished without being told the new Ukrainian output or whether the target is unconfirmed. A live announcement of the entire result grid would also be too verbose, so simply adding `aria-live` to the whole results section is not a safe fix.
- **Recommendation:** Design a concise status announcement that communicates the output state (confirmed / candidate / unavailable) and, when appropriate, the short Ukrainian output. Avoid announcing on every keystroke: debounce announcements or announce after a deliberate pause, while keeping visible results responsive. Preserve the distinct candidate warning.
- **Acceptance:** Test keyboard-only and at least one screen reader on empty → short input → candidate/unavailable output → copy success/failure. Verify announcements are useful and not repetitive.

### UX-02 — Mode choices foreground implementation detail over user intent

- **Priority:** P2.
- **Evidence:** `index.html` explains the default mode using “JavaScript-порт g2pK”, “точкові виправлення за NIKL”, “поверхнева форма” and a long caveat; research mode refers to “нативний дослідницький рушій”, “словникові ліцензії”, “heuristic-low-confidence” and exact NIKL/lexical licenses.
- **User impact:** A new user must understand internal implementation names before choosing a mode. The practical mode's caveat is valuable for trust, but its current location and density compete with the primary task.
- **Recommendation:** Keep a short, user-oriented explanation next to each choice (e.g. “Для швидкого читання” vs “Для дослідження правил і невизначеностей”). Put engine names, source limitations and confidence semantics in a clearly labelled “Як це працює / Обмеження” disclosure or link to methodology. Do not hide the fact that the output is not guaranteed normative.
- **Acceptance:** A first-time user can choose a mode and explain the difference without knowing g2pK, NIKL or lexical licensing; researchers can still find full technical provenance.

### UX-03 — Methodology page has high navigation cost

- **Priority:** P2.
- **Evidence:** `system.html` is a long single document (about 54 KB in source) with many numbered sections and research appendices. The page has top-level navigation between “Сервіс” and “Методологія”, but no in-page table of contents was found in the inspected markup.
- **User impact:** Readers arriving for a specific topic (IPA pipeline, limitations, source evidence, benchmarks) must scroll/search through a dense technical document. This is especially costly on mobile.
- **Recommendation:** Add a compact, accessible contents list with links to the major sections and an obvious return-to-service action. Keep the existing hero design unchanged. Consider grouping deep research appendices under native `details/summary` only if doing so does not hide essential limitations or evidence.
- **Acceptance:** Users can reach the major methodology topics in one interaction; fragment links work, heading hierarchy is valid, and the contents list wraps cleanly on mobile.

### UX-04 — Live conversion may do too much synchronous work on every keystroke

- **Priority:** P2 — performance hypothesis, not yet measured.
- **Evidence:** `src/main.js` calls the full `render()` function on every `input` event. Each render converts the complete input, rebuilds the alternatives and syllable trace, and calculates IPA-to-Ukrainian trace mappings. The UI also exposes a 5,198-character stress-test example.
- **User impact:** On slower devices or long pasted text, synchronous work could delay typing and make the interface feel frozen. The warning that the stress test can take longer is useful but does not quantify normal long-text behavior.
- **Recommendation:** Measure before changing architecture. Add browser performance checks at representative lengths (short phrase, ~1,000 chars, 5,198 chars). If latency is material, separate immediate character-count updates from conversion, debounce conversion modestly, or provide an explicit “Обробити” action for long inputs. Do not weaken determinism or change phonological rules.
- **Acceptance:** Record conversion duration and main-thread responsiveness at agreed input sizes on desktop and mobile; no arbitrary threshold should be claimed before measurements.

### UX-05 — Clipboard failure has no direct recovery action

- **Priority:** P3.
- **Evidence:** The copy handler catches Clipboard API errors and announces “Автоматичне копіювання недоступне; виділіть результат вручну.” It does not select the output, move focus, or provide a dedicated fallback control.
- **User impact:** The user is told to manually select text but must figure out how, especially for long analysis or candidate output.
- **Recommendation:** On failure, expose a visible inline message and a simple recovery affordance (select/focus the relevant output or offer a selectable text field). Do not silently report success. Keep the candidate-specific copy wording.
- **Acceptance:** Simulate clipboard permission denial and verify a keyboard user can select and copy the intended field with clear feedback.

### UX-06 — Deep trace is intentionally detailed but mobile density needs visual validation

- **Priority:** P3 — visual verification required.
- **Evidence:** Trace rows expose seven information groups (source, surface form, IPA, IPA-token mapping, Ukrainian output, rules, status). At widths ≤720px, CSS changes the row to two columns and hides the column headings.
- **User impact:** Without column headings, users may have to infer which of many values each cell represents. This may be acceptable for a specialist trace but needs a real narrow-screen check.
- **Recommendation:** Inspect at 320, 375/390 and 720 CSS pixels. If labels are not unmistakable, render each trace field with its own compact label on mobile rather than relying on positional inference. Keep the trace collapsed by default.
- **Acceptance:** A user can identify every trace value without referring to desktop column headers; no horizontal overflow at tested widths.

## Positive evidence to preserve

- The Korean/Ukrainian editorial hero is distinctive and should remain unchanged absent evidence of a real problem.
- The input has an explicit label and linked guidance.
- Practical/research choices use native radio inputs inside a fieldset.
- Navigation marks the current page and provides a skip link.
- Focus-visible styling and reduced-motion rules exist.
- Result hierarchy prioritizes Ukrainian output, with IPA, Revised Romanization and analysis as supporting cards.
- Syllable trace uses native keyboard-operable `details/summary` and is collapsed by default.
- Unconfirmed candidates are separated from the accepted-result slot; the primary copy action is hidden when the target is unconfirmed.
- Sampled text/background palette pairs pass WCAG AA contrast for normal text by calculated contrast ratio: muted #5e6872 on #f2efe8 = 4.94:1; blue #0047a0 on #f2efe8 = 7.59:1; warning #8a4b13 on #fffaf0 = 6.52:1; red #cd2e3a on #fffdf8 = 5.10:1. This is only a palette sample, not a full contrast audit of all states and elements.

## Priority order

1. UX-01 screen-reader result feedback.
2. UX-02 mode-choice comprehension.
3. UX-03 methodology navigation.
4. UX-04 measure performance before deciding on implementation.
5. UX-05 clipboard recovery.
6. UX-06 verify trace labels on narrow screens.

## Required next verification

- Capture current public screenshots at desktop 1440×1000 and mobile 390×844, plus a narrow 320 CSS-pixel check.
- Run the live service with empty input, a short canonical example, a known candidate/unavailable example, the research mode, copy success/failure, and the 5,198-character stress case.
- Inspect keyboard order, focus visibility, browser zoom/reflow, reduced-motion, and screen-reader announcements.
- Update this report with screenshot-linked evidence and mark each finding confirmed, rejected, or revised. Until this is done, overall UX/UI audit status remains **PARTIAL**, not DONE_VERIFIED.


## Implementation follow-up — branch `fix/ux-ui-accessibility-rebased-2026-10-28`

The source-backed remediation is implemented in PR #362. This does not close the visual audit; runtime and deployed-site verification remain required.

- **UX-01 — implemented, browser verification pending:** the polite live region now announces completion plus a concise Ukrainian-output state/value, debounced by 300 ms to avoid announcements on every keystroke. Candidate/unavailable states are described separately.
- **UX-02 — implemented, comprehension check pending:** mode descriptions now lead with user goals; engine/provenance caveats remain accessible in a native disclosure and are not removed.
- **UX-03 — implemented, visual verification pending:** methodology page has a responsive in-page contents list, stable fragment targets for all 21 topics, and a return-to-service link. A source check found no missing fragment targets or duplicate IDs.
- **UX-04 — deliberately not changed pending measurement:** full conversion remains synchronous on input. No debounce/explicit-submit change is justified without measured responsiveness, because it could change the existing immediate-conversion interaction. Measure short, 1,000-character, and 5,198-character inputs before deciding.
- **UX-05 — implemented, browser verification pending:** copy feedback is visible; if Clipboard API access fails, the intended output is selected and focused with a direct Ctrl+C recovery instruction.
- **UX-06 — implemented in source, visual verification pending:** every trace field, including alternative-reading rows, now has a semantic `data-label`; narrow layouts display those labels with each value.

### Code-level checks

- Added three UI contract tests for result announcements/copy recovery, mode disclosure, and mobile trace labels/methodology navigation.
- Updated the Pages smoke assertion to check that technical engine details remain available in the progressive disclosure rather than requiring them in the primary mode description.
- Source integrity check: 22 methodology anchor IDs; 22 local fragment links; zero missing local targets; zero duplicate IDs (computed from the current branch source).
- No changes to phonological rules, IPA, target mapping, or the hero block.

### Remaining acceptance gates

The audit remains **PARTIAL** until a real browser verifies: desktop/mobile visual rendering; 320 px trace reflow; keyboard/focus behavior; screen-reader output announcements; clipboard denial fallback; comprehension of the mode labels; and conversion latency for the three representative input lengths. CI test success alone does not establish those outcomes.


## Live browser verification — 2026-10-28

**Evidence source:** post-deployment Playwright run [#40703251527](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40703251527), deployed commit `49160487f25e6c9569cecf24bbb234155932ba2c`. The script ran against the published GitHub Pages URL, not a local mock.

**Passed in the live browser:**
- A 1,443-character adversarial Korean passage produced a 2,774-character provisional candidate and 3,725 IPA characters; the UI retained the separate candidate panel and explicit unconfirmed status.
- The live region announced a meaningful result state/value.
- The practical-mode technical disclosure opened and retained the g2pK provenance.
- Simulated Clipboard API permission denial displayed recovery guidance and selected the exact IPA field.
- At a 390×844 viewport, trace fields exposed visible labels and the document had no horizontal overflow.
- The methodology contents were visible on mobile and the `#methodology-00a` link navigated to a real target.
- No browser runtime errors were reported by the smoke.

**Not established by this smoke:** actual screen-reader speech/verbosity, manual keyboard-only evaluation, visual screenshots and design review, 320 px reflow, human comprehension testing of mode labels, and measured conversion latency for short / ~1,000 / 5,198-character input. The audit therefore remains **PARTIAL**, despite the live smoke passing.

The updated smoke is in [PR #363](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/363); the application remediation is in [PR #362](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/362).


## 2026-11-11 — visual correction: single-column flow and no object chrome

**Scoped outcome: DONE_VERIFIED for the approved layout correction.** The prior editorial redesign still placed the hero specimen and workbench beside their text/input at desktop widths. PR #470 was merged as `5cf22096dee9caae74cb9be7643184ec8c8b32d8` and published those changes to GitHub Pages.

- The service now reads input → mode → «Перетворити» → Ukrainian result → IPA → romanization → Hanja → analysis → alternatives → syllable trace. Example chips and their explanatory hint sit before the mode control; the primary action follows the mode and its optional advanced settings directly, and the result follows the action.
- The methodology page is one column from its introductory specimen through the contents and every section. Section numbers remain plain text in the actual headings, not a separate number rail.
- Removed object-level specimen top/bottom strips, result metadata bars, trace-column header band, dark table header bands, section-label rail, status badges and disclosure number/plus badges. Table/evidence rows and diagnostic fields are individually labelled in ordinary vertical flow; the trace list keeps an accessible label without a visible header band.
- The primary action calls the existing renderer; automatic conversion remains enabled. No phonological, IPA or Ukrainian adaptation behavior changed.
- Browser visual review [42985071214](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42985071214) passed on the exact implementation head across both pages at 1440, 1024, 768, 390 and 320 px. Post-merge System Verify [42985384183](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42985384183) passed with 1,442/1,442 tests, Python regression/data integrity, source-rights audit, production build and generated-page checks. Full Python-version/wheel/teacher-corpus matrix [42985384248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42985384248) and Browser G2P [42985384335](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42985384335) passed. GitHub Pages deployment and public HTTP/live-browser smoke [42985384175](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42985384175) passed.
- The earlier test run with six stale UI assertions was not accepted as evidence; the assertions were reconciled to the new accessible labels and IPA-first output order. The corrected complete suite passed 1,442/1,442. An intermediate test-only syntax error in the contract update was corrected before the exact-main runs; no production/runtime defect remained.

**Remaining scope:** this closes the layout and rendered-responsive findings addressed here, not the entire historical UX audit. Real screen-reader speech/verbosity, participant comprehension of mode labels and measured conversion latency remain unverified. Overall historical UX/UI audit therefore remains PARTIAL.


## 2026-11-11 — visual hierarchy restored without undoing the vertical-flow requirement

The previous vertical-flow patch removed too much of the design language. Although it correctly removed object-level title/footer strips and split layouts, it flattened the service and methodology into an undifferentiated monochrome document. This was a design regression, not a reason to restore the old side-by-side composition.

PR [#473](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/473) restores the visual identity through Hangul typography, cobalt and restrained pink accents, hanji-like surfaces, stronger type hierarchy, clear mode grouping and high-contrast controls. The specimen keeps no visible object-level label strips. Both pages remain strictly vertical at all breakpoints.

**Verification:** rendered review [42988127319](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42988127319) passed desktop, tablet, mobile and narrow-mobile viewports, including overflow, focus, reduced-motion and touch-target checks. Test matrix [42988127248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42988127248) passed 1,443/1,443 web tests and Python 3.11/3.12/3.13, wheel-install and teacher-corpus checks. System Verify [42988127245](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42988127245) passed browser build/regression and Python/data-integrity checks.

**Outcome:** the visual regression is corrected and merged. The broader historical UX/UI audit remains PARTIAL because real screen-reader speech/verbosity, mode comprehension and measured conversion latency still need human evaluation.


## 2026-11-11 — corrected scope of vertical layout

The previous remediation over-applied the vertical-flow request to the entire site. The user's intended scope is only the two service workbench windows: Korean text entry first, answer window second. The hero, specimen, methodology contents, rule/evidence grids and tables must retain their editorial compositions.

PR #475 restores those compositions and stacks only `.workspace-layout`. The hero and three-stage specimen return to a side-by-side desktop arrangement; result details retain their two-column grid; methodology contents and evidence layouts retain grouped grids. Object-level decorative label/header/footer strips remain absent. PR #477 restores the documented semantic accent mapping (IPA yellow, Ukrainian pink).

**Verification:** rendered review [42990218241](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42990218241) passed all 10 page/viewport combinations. Exact-head tests [42991034581](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42991034581), System Verify [42990597830](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42990597830), and post-colour rendered review [42991034345](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42991034345) passed.

**Outcome:** the layout-scope regression is corrected and merged. Human screen-reader, mode-comprehension and conversion-latency studies remain separate uncompleted UX evidence tasks.


## 2026-11-11 — attach provenance to the primary Ukrainian result

A rendered desktop capture from the existing visual-review artifact [13841806466](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42991034345) showed the dynamic engine/mode status as a separate child of `.result-grid`. Because that grid is two columns, the status occupied a result cell and displaced the IPA card into the opposite column. The provenance was visually detached from the Ukrainian output it qualifies.

**Correction:** move the existing `#status-note` element inside `#panel-ukrainian`, preserving its ID and all runtime updates. Style it as quiet, left-aligned provenance text without a badge background, border or padded object strip. The remaining five result cards retain their two-column desktop grid and responsive collapse. No conversion or phonology code changes.

**Task ledger**
- Provenance belongs to the Ukrainian output: **DONE_VERIFIED** — source-contract regression added; the test-only Verify run [42995360086](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42995360086) failed at the intended assertion before the markup/CSS correction.
- Markup and visual treatment: **DONE_VERIFIED** — implementation commit `ba2ef860c515851f22618e8f33e1e1fa51aba71c`; Verify [42995616576](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42995616576) passed 1,444/1,444 Node tests, source-rights audit, build/generated-page checks and Python regression/data integrity.
- Rendered five-viewport review after the correction: **DONE_VERIFIED** — [42996069104](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42996069104) passed all 10 page/viewport combinations at 1440, 1024, 768, 390 and 320 px; artifact [13843693958](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42996069104) was inspected at desktop and mobile widths. The Playwright run also asserts that provenance is inside the Ukrainian panel and the supporting grid contains exactly five result cards.
- Human screen-reader speech, mode-comprehension and conversion-latency studies: **PARTIAL** — remain separate human-evaluation tasks; screenshots and automated tests do not establish them.

**Exact PR-head verification:** [42996069023](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42996069023) passed Node tests, source-rights gate, production build/generated-page checks and Python regression/data integrity; [42996069075](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42996069075) passed 1,444/1,444 web tests, Python 3.11/3.12/3.13, wheel installation and teacher-corpus audit; Browser G2P [42996069046](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42996069046), test-register extraction [42996069171](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42996069171) and master/research artifacts [42996069076](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42996069076) passed. PR [#479](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/479) merged as `da33e2279bfe7218c1ad4c4632dfb44d18f3f3bf`. Pages deployment [42997176343](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42997176343) passed; public HTTP smoke confirmed `index.html`, `system.html` and the first JavaScript asset. Live browser smoke passed mode disclosure, clipboard-denial recovery, mobile trace labels and methodology navigation; adversarial smoke processed 1,443 Korean input characters and explicitly labelled the Ukrainian output as a preliminary candidate.

**Post-merge main verification:** Tests [42997176514](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42997176514) and Verify [42997176635](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42997176635) passed; master/research artifacts [42997176540](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42997176540) passed. The visual fix is now deployed on the public Pages site.

**Evidence limit:** the earlier malformed test-regex attempt [42995077792](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42995077792) failed at test-module parsing and is not counted as a RED test. The corrected test-only run above is the valid RED evidence.


## 2026-11-11 — replacement visual system: Seoul Type

**Scope:** complete visual redesign of the two-page public site. Product behavior, conversion logic, linguistic data, IPA adapter and browser-only security boundary remain unchanged.

**Research basis:** contemporary Hangul type design and Korean editorial practice, not national-symbol decoration. References reviewed include Letterform Archive's overview of contemporary South Korean typography; the LetterSeed exhibition; Korea.net's *art+language* exhibition; MMCA Korea's *Ways of Reading* on the shift from Hangul print to mobile reading; Seoul Museum of Art's Ahn Sang-soo typography exhibition; and the Seoul studio Ore-Oh profile. These references support typographic structure, reading rhythm, print/screen continuity and flexible identity systems; they do not imply a single canonical Korean aesthetic.

**Design decisions:** replace the previous jogakbo/cool-paper identity with warm neutral paper, deep ink, signal orange, acid yellow and cobalt focus. Hangul is used as real type, not pseudo-ornament. The service becomes a dark input workbench followed by a light answer surface; the Ukrainian output is the dominant result, with supporting cards grouped below. The methodology is a long-form reading surface with a strong contents panel, readable measure and grouped evidence layouts. No gradients, faux paper texture, glass effects, stock imagery, random Jamo, decorative badges or object-level title/footer strips.

**Task ledger**
- Research and design brief: **DONE_VERIFIED** — `DESIGN.md` and `docs/superpowers/specs/2026-11-11-seoul-type-system-redesign.md`.
- Service and methodology CSS: **DONE_VERIFIED** — replacement tokens and layouts in `src/styles/editorial.css`; semantic content and behavior preserved.
- Input/result order: **DONE_VERIFIED** — `.workspace-layout` is a single-column grid; DOM order remains input then output.
- Accessibility and responsive behavior: **PARTIAL** until rendered review and exact-head browser checks complete.
- Conversion/IPA/data behavior: **DONE_VERIFIED unchanged by scope** — no runtime or linguistic files changed.
- Superdesign canvas output: **BLOCKED** — CLI preflight timed out in the connector-only runtime; no mockup is claimed.

**Required exact-head evidence:** Node web tests, production build, Verify, Tests, rendered visual review at 1440/1024/768/390/320 px, public Pages deployment and live browser smoke. No local test run is claimed in this connector-only session.


**Contrast and focus contract follow-up — 2026-11-11:** darkened the small signal-red index colour to `#AD3426` (5.44:1 against `#EFEDE6`); updated the rendered-review focus assertion to match the new cobalt token `#254BD8`. Exact-head visual review must pass before this redesign is marked DONE_VERIFIED.


**Exact-head correction note — 2026-11-11:** the initial visual review exposed a stale global focus-colour expectation; the dark workbench correctly uses high-contrast acid-yellow focus while light reading surfaces use cobalt. The review now checks the active element's context. The initial Verify run exposed six stale assertions for the retired jogakbo design; `tests/korean-editorial-design-contract.test.mjs` now tests the replacement identity and contrast ratios. Rerun both gates before acceptance.


**Rendered focus assertion implementation:** the first edit did not replace the old check in `capture-editorial-review.mjs`; this was identified by reading the committed file and the second failed run log. The script is now rewritten by exact source-block boundaries, and a test asserts both context detection and expected token selection. Do not mark this gate complete until a fresh rendered review passes.


## Final verification — 2026-11-11

**Implementation SHA:** `0cb829d2d44077eba9296a1c8759cc8216a3859d` on `main`.

The Seoul Type redesign is **DONE_VERIFIED**:
- Research direction, seven visual anchors and cited primary sources are recorded in `DESIGN.md` and the dated spec.
- Both public pages use the replacement visual system; no linguistic or runtime code changed.
- The input and answer windows alone are stacked vertically; other editorial compositions remain grouped.
- Rendered review passed 10 page/viewport combinations (1440, 1024, 768, 390, 320 px), with no overflow and zero object-level chrome.
- Node web tests: 1,445 passed, 0 failed; Python 3.11/3.12/3.13, wheel install and teacher corpus audit passed.
- Verify passed browser regression/build and Python regression/data integrity.
- GitHub Pages deployment and live practical-mode adversarial Korean smoke passed; both public pages returned HTTP 200.

Evidence:
- [Tests 43000524061](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43000524061)
- [Verify 43000523976](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43000523976)
- [Rendered visual review 43000524213](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43000524213)
- [Pages deployment and live smoke 43000523955](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43000523955)

The first design attempt revealed stale legacy test expectations and a global focus-colour assumption; both were corrected and all final exact-head gates passed. Superdesign CLI preflight timed out, so no canvas artifact is claimed. Local shell tests were not run because this session used the GitHub connector and CI runners rather than a verified local checkout.


## 2026-11-11 follow-up — Jogakbo header and vertical editorial modules

**Status: DONE_VERIFIED — merged and deployed.** PR #480 merged on 2026-11-11; merge commit 505bc4ffa448a66f6bf5a9c1c4f812ad8754edec. GitHub Pages deployment and live browser smoke both passed (run 43020048051).

### Design outcome

- The jogakbo-inspired composition is limited to the shared header: eight unequal rectangular fields, visible page-ground seams, no fabric texture or decorative text.
- The service is a vertical task path: Korean input window first, Ukrainian result below it. Each module has plain-language usage or interpretation guidance; the textarea remains empty and placeholder-free.
- The methodology page uses one top-to-bottom reading flow. Its introductory module contains the reading guide; all 25 doc-section modules have at least one real content object (table, list, callout, diagram, example or evidence object). The six-level pipeline is vertical.
- Supporting result objects remain subordinate to the Ukrainian result. Existing DOM IDs, JS hooks, accessibility names, result/provenance states and copy behavior are preserved.
- Replaced the stale Seoul-specific visual explanation with user-facing methodology copy; the earlier Seoul Type brief is marked historical and superseded.

### Review findings and repairs

1. The first screenshot review exposed low-contrast mode descriptions on pale cards inside the dark workbench. The labels now inherit the dark surface, selected state is dark slate with acid accent, and the rendered-review script calculates contrast from computed foreground/background colours and enforces WCAG AA (4.5:1).
2. Removed the inherited red side border from the methodology introduction; the reading guide is now part of that vertical module rather than a detached text-only section.
3. Removed repeated input instructions and corrected the action copy to say that the user must press «Перетворити».
4. Added a vertical research-reference list so the sources section also has a visible content object.

### Verification evidence

- Node suite: 1,446 passed, 0 failed (PR Tests run 43019293505).
- Python regression/data-integrity suite: Python 3.11, 3.12 and 3.13 passed (run 43019293505).
- Browser G2P integration: passed (run 43019293495).
- Verify: Node tests, source-rights audit and production Vite build passed; Python regression/data integrity passed (push run 43019283132; PR run 43019293643).
- Exhaustive test-case register extraction: passed (run 43019293652).
- Master table and research corpus artifacts: passed (run 43019293509).
- Editorial visual review: passed at 1440, 1024, 768, 390 and 320 CSS px on both pages (run 43019293592; artifact 13853728176). The desktop and narrow-mobile renders were inspected manually; the dark mode labels are readable, input precedes output, and no horizontal overflow is reported.
- No linguistic/runtime/corpus/benchmark files were changed.

### Deployment and live verification

- Public URL: https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/
- GitHub Pages deployment: passed (run 43020048051).
- Public HTTP smoke: passed for index.html, system.html and the first built JavaScript asset.
- Live Playwright smoke: passed. It verified the deterministic Hanja dictionary chunk/output, result announcement, mode disclosure, clipboard-denial fallback, mobile trace labels at 390px and methodology navigation.
- Adversarial live input: 1,443 Korean characters; candidate output 2,982 characters; IPA 3,731 characters. The expected status remained a contextual/provisional candidate, not a confirmed linguistic result.
- Main-branch Verify, Tests, Editorial visual review and master/research artifact workflows passed (runs 43020048190, 43020048030, 43020048115 and 43020048102).

The visual redesign is now publicly deployed. The broader repository remains a research prototype; visual and browser verification do not close independent linguistic evidence, IPA review, target-form validation, corpus provenance/licensing or other research gates.


## 2026-11-11 — final acceptance: palette, specimen, research slider and syllable trace

**Status: DONE_VERIFIED — merged and deployed.** PR [#481](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/481) merged as `88a53d23e0a350abd22b7e663ca1679266902130`; follow-up smoke-test correction PR [#482](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/482) merged as final main commit `446d07405358f2b706e0bc0249ffa802f1516ce1`.

### UX acceptance ledger

- **DONE_VERIFIED — prose emphasis:** isolated inline bold single-letter emphasis removed/normalized.
- **DONE_VERIFIED — header specimen:** Hangul, IPA and Ukrainian triad integrated into the stitched jogakbo treatment.
- **DONE_VERIFIED — colour system:** shared palette tokens applied consistently across the public pages and specimen.
- **DONE_VERIFIED — research control:** accessible three-position slider (Строгий / М’який / Суперм’який), synchronized legacy compatibility state, live explanation and accessible value text.
- **DONE_VERIFIED — syllable trace:** compact responsive information grid replaces the previous space-inefficient left column.
- **DONE_VERIFIED — responsive/rendered review:** mainline rendered desktop/tablet/mobile workflow passed [43080701777](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080701777).
- **DONE_VERIFIED — regression/build:** main Tests [43080701766](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080701766) and Verify [43080701846](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080701846) passed.
- **DONE_VERIFIED — publication/live browser:** Pages [43080701733](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080701733) passed deployment, public HTTP smoke and live Playwright smoke. The live test selected Super-soft through the visible slider, verified the 100% grapheme fallback/candidate disclosure, checked Hanja conversion, result announcement, clipboard recovery, mobile trace labels and methodology navigation. Long adversarial passage: 1,443 Korean input characters, 2,982-character provisional inline candidate, 3,731-character IPA output.

### Failed smoke attempt and verified repair

The first post-#481 deployment passed HTTP checks but the live Playwright script timed out trying to click hidden compatibility checkbox `#super-soft-morphology`. The control had correctly been replaced by `#morphology-level`; only the smoke script was stale. The script was updated to set the visible range to level 2 and assert the accessible mode label. PR #482 checks passed (Tests [43080376963](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080376963), Verify [43080376742](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080376742), rendered review [43080376861](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080376861), master artifacts [43080377048](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43080377048)); the subsequent mainline live smoke passed as recorded above.

### Scope boundary

No linguistic engine, phonology, IPA adapter, Ukrainian mapping, research corpus, benchmark, licensing data or runtime dependency was changed. The interface is publicly deployed and visually/browser verified. The overall repository remains a research prototype; this UX acceptance does not close independent linguistic or research acceptance criteria.


## 2026-11-11 — follow-up acceptance: normal reading weight and editorial hero rebuild (PR #483)

**Status: DONE_VERIFIED — merged and deployed.** PR [#483](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/483) merged as `970fc828be500c2811108bde478241de0e791c16`.

### Findings closed

- **DONE_VERIFIED — Ukrainian output weight:** removed the explicit heavy font weight from the primary result field. Practical and research output now render at regular weight, including unconfirmed output.
- **DONE_VERIFIED — specimen glyph weight:** Hangul, IPA and Ukrainian header samples all render at regular weight; no semantic `strong` wrapper remains around the sample values.
- **DONE_VERIFIED — hero hierarchy:** both pages use full-width headline/copy above one continuous, visibly labelled specimen sequence; the desktop/tablet sequence is horizontal and the mobile sequence is vertical.
- **DONE_VERIFIED — textile restraint:** the oversized dark patchwork block is replaced by a compact, balanced shared-palette strip.
- **DONE_VERIFIED — copy:** service and methodology headings/intros now state the task and the transcription-not-translation distinction more directly.
- **DONE_VERIFIED — responsive review:** rendered review [43086326494](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086326494) passed.
- **DONE_VERIFIED — regression/build:** Tests [43086326226](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086326226), Verify [43086326448](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086326448), and Browser G2P [43086326247](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086326247) passed.
- **DONE_VERIFIED — publication/live smoke:** mainline deployment [43086918490](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43086918490) passed both public-page HTTP smoke and the live browser passage exercise.

### Regression note

An initial test run exposed one stale copy assertion that expected the old methodology introduction. The test was updated alongside the new copy. The final exact-head PR and mainline workflows passed. An intermediate failed run is not represented as a passing result.

No linguistic behavior changed. This closes the reported typography and header defects, not the repository's separate linguistic research acceptance gates.


## 2026-11-11 — restore the hero as an asymmetrical jogakbo textile collage

**Outcome: DONE_VERIFIED for the requested visual direction.** The previous specimen had regressed into three equal, contiguous columns. That read as one table with coloured cells, not Korean patchwork.

The correction replaces that layout with three overlapping, differently sized pieces. Each has its own polygon-cut silhouette, slight rotation, layered textile colour fields and inset dashed seam. The narrow decorative selvage is now staggered across two rows with unequal patch widths. On narrow screens, the pieces rearrange into an offset vertical sequence rather than becoming uniform cards. Existing semantic labels and the Hangul → IPA → Ukrainian example values remain intact.

**Evidence:** implementation snapshot `ffc77abe33ab65eebbf1c08b7fb20147225381a0`; test contract covers asymmetric spans, overlap, rotation, polygon cuts, stitches, and mobile reflow. Editorial visual review [43090011855](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43090011855) passed desktop, laptop, tablet, mobile and narrow-mobile on both pages. Rendered artifacts were manually inspected at desktop and mobile. Tests [43090011990](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43090011990) and Verify [43090011905](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43090011905) passed. The NIKL metadata-only inventory was skipped and is not counted as a pass.

**Scope:** CSS, stylesheet cache versions and the visual contract test only. No linguistic runtime, phonology, IPA or target mapping changed. Pages deployment [43090011820](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43090011820) was still running when this note was authored; publication must not be claimed until it completes.


## 2026-11-11 follow-up — palette unification and Ukrainian glyph rendering

- **PARTIAL → implementation prepared:** the original palette tokens were shared, but many interface surfaces still used unrelated hard-coded navy, electric indigo, acid yellow, pure white, and independent status fills. This made cards, controls, tables, callouts and trace objects feel like separate systems.
- The follow-up maps workbench, input, controls, results, empty states, trace rows, methodology callouts, tables and footer to shared surface, panel, jade, blue, ochre and clay roles. Semantic success/warning/error states remain distinct only where their meaning requires it.
- The signal, indigo and acid accents are muted to fit the jogakbo palette; the header collage remains the distinctive cultural signature rather than spreading patchwork across content.
- **Ukrainian glyph weight:** the output now explicitly uses a Cyrillic-capable text font stack, regular weight and disabled synthetic font styling. This avoids relying on Korean display-font fallback for Ukrainian-specific І/Ї.
- No engine, IPA, mapping, corpus or linguistic result logic changed.
- Acceptance: design-contract tests assert palette roles across all object families and explicit regular Cyrillic output styling. Exact-head CI and rendered visual review remain required before merge.


### Final verification — 2026-11-11

- **DONE_VERIFIED:** PR #484 merged by squash as `8d4a1d84888811e27bf0f0ac547173ca59588d9f`.
- Exact final PR-head `5b12bce2f4dbe18fef9b02fbb938ab3c9412d924`: browser regression tests, source redistribution rights gate, public-page build and generated-page verification all passed; Python regression/data-integrity job passed.
- Rendered desktop, laptop, tablet, mobile and narrow-mobile review passed at UI-code revision `701b5891feebfcbcf77e75f4d962ee5edb29b15f`. The only later change before merge was a test assertion update; no UI/CSS/HTML changed after the visual pass.
- **BLOCKED / skipped:** official NIKL metadata-only source inventory was skipped because credentials were not configured; unrelated to the visual change.
- No phonology, IPA, target mapping, corpus or engine behavior changed.


## 2026-11-11 corrective follow-up — unified paper surfaces and Ukrainian glyph rendering

**Status: DONE_VERIFIED on PR #485 implementation head `e5633cb04bc7e3d757527806acc0721a8a4a0fd9`; merge and live deployment follow separately.**

A fresh review of the actual main-branch CSS and browser output showed that the previous PR #484 completion statement was too broad: dark panel roles still governed major workbench/control/answer surfaces, and Ukrainian glyphs still depended on platform font fallback because no font asset was bundled. The earlier statement is superseded by the evidence below.

- Unified the workbench, input, controls, primary Ukrainian answer and methodology index on the existing warm paper palette; primary text uses ink/muted roles and semantic accent colours remain restrained.
- Bundled same-origin Noto Sans Regular WOFF2 with SIL OFL 1.1 and third-party notice.
- Added a fontTools cmap audit. All eight Ukrainian uppercase/lowercase letters І/Ї/Є/Ґ passed.
- Browser-computed Ukrainian font family is `Noto Sans Ukrainian`, weight `400`, `font-synthesis:none`; font face reports loaded.
- Playwright reviewed service and methodology pages at 1440/1024/768/390/320px. Surface colors, AA mode contrast, focus visibility, reduced motion, touch targets, and absence of page-level horizontal overflow passed; screenshots were manually inspected.
- Exact-head CI: Tests [43105710769](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710769), Verify [43105710859](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710859), visual review [43105710901](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710901), Browser G2P [43105710936](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710936), master artifacts [43105710890](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710890), exhaustive register [43105710680](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43105710680) — all PASS. The official NIKL metadata-only inventory was skipped by its credential gate and is not counted as a pass.
- No phonology, IPA, Ukrainian mapping, data or engine behavior changed.

**Next:** merge PR #485, then verify the public GitHub Pages deployment and live browser smoke.


### Post-merge publication verification

PR #485 was squash-merged to `main` as `e3fd592f373597dfbbabee7bddf12c11e88458da`. GitHub Pages deployment [43106616657](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43106616657) passed Python 3.11/3.12/3.13 tests, browser tests, static build, public HTTP smoke for both pages and JS asset, and live Playwright UX smoke. The published site is https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/. Live smoke included a 1,443-character Korean passage; the app correctly labelled the generated candidate as provisional/unconfirmed. The UI correction is published; overall linguistic release readiness remains outside this visual audit.


## Follow-up verification — 2026-11-12 — Ukrainian glyph weight

**Status: DONE_VERIFIED, merged and published in PR #486.**

A follow-up investigation addressed the user's report that individual Ukrainian vowels (especially І/Ї) still looked heavier than neighboring letters.

### Confirmed cause

The earlier typography correction bundled a Noto Sans Regular WOFF2 and applied it to the Ukrainian result and hero specimen only. The body stack still prioritized Noto Sans KR, and a later duplicate textarea rule restored the Korean-first stack after an earlier override. This left other Ukrainian interface text dependent on browser/platform fallback even though the result selector itself declared weight 400.

### Corrective implementation

- Prioritize the bundled `Noto Sans Ukrainian` face for body and input text; retain `Noto Sans KR` as the next fallback for Hangul.
- Correct the later textarea rule so it cannot undo the font-stack change.
- Preserve explicit regular weight 400 and `font-synthesis:none` for the Ukrainian result/specimen.
- Bump the editorial stylesheet query version on both public pages.
- Expand the font cmap audit from eight special letters to the complete uppercase/lowercase Ukrainian alphabet and assert OS/2 weight class 400.
- Extend the browser review to inspect computed body/input font stacks and capture a dedicated specimen containing all Ukrainian vowels.

### Verification evidence

- Exact-head CI at `422806d0ef4801ef22237f6227f1c3361d747b25`: tests [43181728153](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43181728153), Browser G2P [43181728264](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43181728264), editorial visual review [43181728148](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43181728148), Verify [43181728180](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43181728180), master artifacts [43181728386](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43181728386), exhaustive register [43181728399](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43181728399), and push Verify [43181718918](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43181718918) all passed.
- `npm test`: 1,461 passed, 0 failed. `npm run build`: passed.
- Python 3.11/3.12/3.13, wheel-install, teacher-corpus audit, font cmap audit and Playwright desktop/laptop/tablet/mobile/narrow-mobile review all passed.
- The visual artifact includes a rendered all-vowel specimen; the browser's computed body and input font stacks both begin with the bundled Ukrainian face.

No phonology, IPA, Ukrainian mapping, data or engine behavior changed.

### Post-merge publication verification

- **PR:** [#486](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/486), squash-merged.
- **Main commit:** `f9c862319765d0c0265f2c31a9d3e12312397d57`.
- **GitHub Pages deployment:** [43182394417](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43182394417) — SUCCESS.
- **Deployment checks:** Python 3.11/3.12/3.13, browser tests, static build, both public pages and JS asset HTTP smoke, and live Playwright smoke all passed.
- **Published URL:** https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/.

The typography correction is published; no outstanding action remains for this issue.


## Visual mode review continuation — 2026-11-12

**Status: PARTIAL — existing research-mode screenshots visually inspected; complete mode-state matrix added and awaiting exact-head CI evidence.**

### Evidence inspected

- Downloaded the latest main Editorial visual review artifact from run [43182787204](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43182787204), generated from commit c9d10b8e9c6d4d5d22d00ee2036709002bd13ac1.
- Opened and visually inspected the service screenshots at 1440 px, 390 px and 320 px. They showed the research mode selected at the Soft level.
- The input and result workspaces remain vertically ordered; the Jogakbo header remains a collage rather than a three-cell table; the result hierarchy is preserved; the visible slider and selected research option remain within the page at narrow widths.
- No obvious clipping or horizontal layout break was visible in those three screenshots. This is a visual inspection of the captured Soft research state, not proof that all mode states or all accessibility criteria pass.
- **Confirmed design issue:** the research-mode option repeated implementation detail already available in its disclosure, while the static paragraph beneath the slider repeated information that the live level-specific guidance already communicates. This made the mode panel unnecessarily dense, particularly at 320–390 px.

### Implemented on branch fix/visual-mode-review-matrix-2026-11-12

- Shortened the research-mode choice to its user goal: checking rules, uncertainty and alternative readings.
- Kept the detailed engine distinction and provenance in the existing disclosure.
- Replaced the redundant static slider paragraph with one short methodology link. The dynamic Strict / Soft / Super-soft guidance remains the single level-specific explanation.
- Expanded scripts/capture-editorial-review.mjs to capture the practical mode and all three research slider levels at each of the five existing viewports (1440, 1024, 768, 390 and 320 px).
- Added runtime assertions that practical mode is selected by default with research controls hidden, and that selecting research reveals the slider.
- Added design-contract tests for the new visual coverage and concise research-mode copy.

### Task ledger

| Work item | Status | Acceptance |
|---|---|---|
| Inspect existing 1440 / 390 / 320 px research Soft screenshots | DONE_VERIFIED | Artifact from run 43182787204 opened and visually reviewed |
| Simplify duplicated research-mode copy | DONE_VERIFIED (source change) | Concise mode choice; engine detail remains in disclosure; live slider guidance retained |
| Capture practical mode at five widths | PARTIAL | New Playwright screenshot capture awaits exact-head CI |
| Capture Strict / Soft / Super-soft at five widths | PARTIAL | New Playwright screenshot capture awaits exact-head CI |
| Verify mode switching and hidden/visible controls | PARTIAL | Runtime assertions added; awaiting CI |
| Screen-reader speech, manual keyboard-only review and human comprehension | BLOCKED | Requires assistive-technology/manual evaluation; source tests cannot establish this |
| Measure conversion latency at short / 1,000 / 5,198 characters | TODO | Requires measured browser timing on representative desktop and mobile devices |

No phonological rules, IPA behavior, target mapping, corpus, or engine code changed. The overall audit remains PARTIAL until exact-head visual CI and the independent accessibility/performance checks are addressed.


## Final verification — 2026-11-12 — PR #487

**Visual mode matrix: DONE_VERIFIED on exact PR head af3559ea5004818440a8db4d08ef104ff075cd85. Overall UX/UI audit remains PARTIAL for the separate manual accessibility and performance gates below.**

- Exact-head Editorial visual review [43185725842](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43185725842): **SUCCESS**. Artifact [13928367250](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43185725842) contains 31 images: 5 practical-mode screenshots, 15 research-level screenshots (Strict / Soft / Super-soft × five widths), 5 methodology screenshots and the Ukrainian vowel specimen.
- The final artifact was downloaded and checked. The narrow-mobile Super-soft screenshot was opened; desktop practical, Strict and Soft, mobile Super-soft, and narrow-mobile practical/Soft states were also visually inspected in the preceding identical-code artifact. The selected state is visually distinguishable; the slider and dynamic explanation remain legible within the stacked mobile layout; no horizontal overflow/clipping was observed in the inspected screenshots.
- Browser runtime assertions passed: practical mode is the default and hides research controls; selecting research reveals the slider; all three level labels, aria-valuetext values and dynamic guidance remain synchronized.
- Tests [43185725590](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43185725590): **SUCCESS — 1,463 passed, 0 failed**; npm production build passed.
- System Verify [43185725646](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43185725646): **SUCCESS** — Python regression/data-integrity and browser regression/build passed. Python 3.11 / 3.12 / 3.13, clean wheel-install and teacher-corpus audit passed. NIKL metadata-only inventory was **SKIPPED** by configured policy, not counted as a pass.
- Browser G2P integration [43185725859](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43185725859): **SUCCESS**.
- Master/research artifacts [43185725742](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43185725742): **SUCCESS**. Exhaustive test-case register [43185725675](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43185725675): **SUCCESS**.
- Two intermediate exact-head test runs exposed stale copy assertions in tests/kozak-kim-methodology-contract.test.mjs and tests/web-ui-contract.test.mjs. Those assertions were updated to match the retained engine disclosure and its grammatical wording; the final exact-head test run above is fully green.

### Final task ledger

| Work item | Status | Evidence / remaining acceptance |
|---|---|---|
| Inspect practical mode at five responsive widths | DONE_VERIFIED | 5 screenshots; runtime default/hidden-control assertion |
| Inspect Strict / Soft / Super-soft at five widths | DONE_VERIFIED | 15 screenshots; synchronized visible and accessible slider labels |
| Responsive layout, selected states, no clipping in inspected states | DONE_VERIFIED | Editorial Playwright checks + manual screenshot inspection |
| Simplify duplicate research-mode explanation | DONE_VERIFIED | Short user-goal description; provenance retained in disclosure; one methodology link replaces repeated paragraph |
| Screen-reader speech / verbosity | BLOCKED | Requires manual evaluation with an actual screen reader |
| Manual keyboard-only and browser-zoom evaluation | TODO | Requires a human/manual browser pass |
| First-time user comprehension of mode labels | TODO | Requires short usability check with representative users |
| Conversion latency at short / 1,000 / 5,198 characters on desktop/mobile | TODO | Requires measured browser timing; no performance threshold inferred |

No phonology, IPA, Ukrainian mapping, engine behavior or linguistic data changed. This verifies the visual mode workstream, not the system's independent linguistic research gates.


## Publication record — PR #487 — 2026-11-12

- **Merged:** PR [#487](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/487), squash merge.
- **Merge commit:** 6a301a54b3d8cf7a32f2b79397a1ed28cecfe0ae.
- **GitHub Pages deployment:** [43186479309](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43186479309) — SUCCESS.
- **Public URL:** https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/
- **HTTP smoke:** PASS for index.html, system.html and the first JavaScript asset.
- **Live Playwright smoke:** PASS — deterministic Hanja dictionary chunk/output, live result announcement, mode disclosure, clipboard-denial fallback, mobile trace labels at 390 px and methodology navigation. The adversarial passage exercised 1,443 Korean input characters, a 2,982-character inline candidate and 3,731-character IPA result; the service correctly labeled it as a preliminary candidate, not an independently validated result.
- **Scope:** this publication contains the mode-copy simplification and visual QA coverage only; no phonology, IPA or Ukrainian mapping behavior changed.

The visual mode matrix remains DONE_VERIFIED. The broader UX/UI audit remains PARTIAL for manual assistive-technology/keyboard evaluation, user comprehension testing and measured conversion latency.


## 2026-11-12 — hero specimen accessibility semantics and contrast review

**Scoped outcome: DONE_VERIFIED for the specimen's named-group semantics; PARTIAL for the wider accessibility audit.**

The live automated audit had reported an incomplete aria-prohibited-attr result for .specimen-flow, which carried aria-label on a plain div. The element represents one coherent three-stage example (Hangul → IPA → Ukrainian adaptation), so the repair is a named group, not removal of the useful label.

- PR [#488](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/488) merged as cde68ce0a0184e81683cb93257816b0b2c8baf84.
- .specimen-flow now has role=group alongside its existing Ukrainian aria-label; visible layout and content are unchanged.
- A UI contract test requires the named group so the semantic repair cannot silently regress.
- Exact-head tests [43217403313](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43217403313), System Verify [43217404060](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43217404060), Browser G2P [43217404155](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43217404155), and rendered desktop/tablet/mobile review [43217403277](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43217403277) all passed on implementation head bb124fa0720e50c526850d7e886d7c9cc8288c28. Python 3.11/3.12/3.13, wheel-install and teacher-corpus jobs passed. Metadata-only NIKL inventory was skipped by workflow policy, not counted as passed.
- The three decorative card gradients were checked from actual CSS token colours against foreground #17202c: jade #9db7a7 7.63:1; paper #efede6 14.01:1; blue #a9bac6 8.23:1; ochre #c9a66b 7.15:1; clay #b9857a 5.24:1. All sampled stops exceed WCAG AA's 4.5:1 normal-text threshold. No palette change was warranted by the earlier incomplete automated result.
- A fresh live axe rerun was not completed because the connected browser-audit service exhausted its available credits. This static contrast calculation is not represented as a replacement axe run, and the prior incomplete axe result is not retroactively called passed.

**Remaining gates:** actual NVDA/VoiceOver speech and verbosity; manual keyboard-only and browser-zoom/reflow review; mode-label comprehension with representative users; and measured conversion latency. Overall UX/UI audit remains **PARTIAL**.


## 2026-11-12 — hero specimen layout and shared typography/focus repair — PR #489

**Scoped implementation: DONE_VERIFIED. Wider UX/UI audit remains PARTIAL.**

The user-provided screenshots showed the three Hangul / IPA / Ukrainian specimen patches physically colliding and hiding the third label and parts of the content. The cause was an absolutely/overlapping collage composition with content laid over the same visual area. Rebuilt only the specimen composition as three asymmetrical, separately tracked jogakbo patches with responsive desktop/tablet/mobile layouts; retained the existing palette and textile character.

- PR [#489](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/489) merged by squash as `a76ad09b29f5607e6ee6a504bacc9aabb98c7d57`.
- The three patches now occupy independent grid tracks at desktop/tablet and a vertical three-patch sequence on narrow mobile. Text wraps inside each patch instead of being positioned across overlapping areas.
- Updated the shared base stylesheet to prefer the bundled Noto Sans Ukrainian font on all page surfaces and align the base keyboard-focus token with the editorial indigo token. Refreshed both pages' stylesheet cache keys.
- Added a rendered geometry regression assertion: exactly three specimen patches, no pairwise patch overlap, and every specimen label/value remains inside its own patch.
- Exact-head CI on implementation head `e52f50747c28a3cab9f7c094104e47d1215828af`: Editorial visual review [43223002702](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223002702) **SUCCESS**; tests [43223002480](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223002480) **SUCCESS**; System Verify [43223002239](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223002239) **SUCCESS**; Browser G2P [43223002388](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223002388) **SUCCESS**; master/research artifacts [43223002455](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223002455) **SUCCESS**; exhaustive test register [43223002368](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43223002368) **SUCCESS**. Python 3.11/3.12/3.13, wheel installation, teacher-corpus audit, browser regression/build all passed. Metadata-only NIKL inventory was skipped by policy, not counted as a pass.
- The additional geometry assertion passed in the rendered review across the existing desktop, laptop, tablet, mobile and narrow-mobile viewports. No horizontal overflow or text escaping the patch rectangles was reported by the final run.
- No pronunciation, phonology, IPA, Ukrainian mapping, engine or linguistic dataset was changed.

**Remaining independent UX gates:** actual NVDA/VoiceOver speech and verbosity; manual keyboard-only and browser-zoom/reflow review; user comprehension testing; and measured conversion latency. The broad UX/UI audit therefore remains **PARTIAL**. Main-branch deployment and public live smoke are tracked separately in the handoff.


## 2026-11-12 — radio-control inset spacing — PR #490

**Scoped visual defect: DONE_VERIFIED.**

The user's follow-up screenshot review identified that circular processing-mode radio controls visually touched the selected row's left inset accent stripe. The previous horizontal padding was only 2px, placing the radio almost on top of the stripe.

- Changed `.editorial-site .mode-option` horizontal padding from `2px` to `18px` on the left and `14px` on the right (vertical padding remains 14px). Radio controls now sit clearly inside the row rather than on its boundary.
- Added a web UI contract regression assertion for the exact inset.
- [PR #490](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/490) merged; merge commit `f710557a1b4465cc29dc9f5bb5eb5ec9b36f7e05`.
- Implementation head `d8461f9a16448759576b4a00a73ab940a79ec76f`: [tests](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43226503874) SUCCESS; [exhaustive test register](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43226503778) SUCCESS; [system verification](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43226503757) SUCCESS; [editorial visual review](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43226503704) SUCCESS; [master/research artifacts](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/43226504092) SUCCESS. Python 3.11/3.12/3.13, wheel install, browser tests, build and rendered responsive review passed. NIKL metadata inventory was skipped per policy.
- No mode logic, semantics, palette, typography, or linguistic pipeline was changed.
- Main-branch deployment after merge is tracked separately; do not claim publication until the main Pages workflow and public smoke finish.

The wider UX/UI audit remains PARTIAL for the unrelated manual screen-reader, keyboard/zoom, user-comprehension and performance gates.


## 2026-11-12 — follow-up: mode radio controls redesigned as inset cards (PR pending)

- **Finding:** PR #490 increased label padding, but the mode choices still used a shared fieldset surface, top-only row separators, and a selected-state inset left stripe. The native circular radio remained visually crowded against those row boundaries; padding alone did not remove the visual collision.
- **Change in progress:** each mode choice is now a distinct rounded card with a complete outline and a dedicated 32px control gutter. The radio is centered in that gutter and uses a clearly bounded circular control with a separate selected dot. The selected card uses a full ochre outline and warm tint; the old left-edge stripe and shared top-border treatment are removed. Native radio semantics, labels, keyboard selection, and mode logic are retained.
- **Regression guard:** web UI contract now asserts the card boundary, dedicated radio gutter, custom checked state, and absence of the previous stripe treatment.
- **Status:** implementation branch `fix/mode-radio-card-layout-2026-11-12`; pending exact-head CI, rendered screenshots and deployed Pages verification. Do not claim publication until those gates pass.
- No linguistic, engine, IPA, Ukrainian mapping, or mode-selection behavior changed.


## 2026-11-12 — provenance/status placement — PR pending

- **Finding:** the single long status line combined two different stages: source-language pronunciation provenance (engine + contextual/lexical status) and the confidence status of the Ukrainian target candidate. It was rendered under the Ukrainian result, visually reading as an unrelated extra panel and assigning source-pronunciation metadata to the wrong result.
- **Change:** moved the compact engine/pronunciation provenance line into the IPA card, directly below the IPA value. The Ukrainian target-status note remains attached immediately below the Ukrainian result. It distinguishes an available provisional candidate from a selected one, and separately identifies model-selected/unavailable target states. The IPA provenance line retains low-confidence fallback coverage detail. Coverage detail remains with the engine provenance. The status is a restrained inline note, not a new card or floating notice.
- **Regression guard:** added a web UI contract test asserting that pronunciation provenance is inside the IPA panel, absent from the Ukrainian panel, and that the provisional-candidate warning remains attached to candidate output.
- **Status:** implementation branch `fix/provenance-status-placement-2026-11-12`; pending exact-head CI, responsive rendered review, merge and Pages publication.
- No engine, phonological rule, IPA, Ukrainian mapping, candidate selection or linguistic data changed.


### Verification update — PR #492 head 4e85bf434cf06dfb19f92ce0be218f354edf9dce

- Exact-head CI passed: 1,465 Node tests (0 failures); Python regression/data integrity and wheel-install jobs passed on Python 3.11, 3.12 and 3.13; browser regression/build passed; browser G2P integration passed; corpus artifact generation and exhaustive register extraction passed.
- Editorial visual review passed 10 page/viewport combinations, including service and methodology pages at desktop, laptop, tablet, mobile (390 px), and narrow mobile (320 px). The main service checks confirm the target-status note is inside the Ukrainian result card and pronunciation provenance is inside the IPA card; result grid remains five result cards.
- NIKL metadata-only inventory was skipped by repository policy; no claim is made that it ran.
- **Current disposition:** implementation is verified and PR #492 is ready for review; not merged. Public Pages deployment has not been triggered by this PR.


## 2026-12-09 — progressive disclosure for the expanded engine UI

**Implementation checkpoint: PARTIAL — source, contract tests and visual-review assertions updated on `main`; exact-head CI and rendered browser review are pending.**

Starting commit: `abe21a1dc8728e813b9eeb3adf10798be86bccbf`. Current implementation commit: `043be8a03d8e5715154523c092d4e23314679316`.

- **DONE_VERIFIED — primary result hierarchy in source:** the primary result grid now contains only Ukrainian output and broad IPA. RR, Hanja and analysis remain available under a collapsed native disclosure labelled “Додаткові відомості”. Original element IDs and JS hooks were retained.
- **DONE_VERIFIED — stress fixture hierarchy in source:** the 5,198-character fixture is no longer presented as a peer of ordinary phrase examples. It is available under “Перевірити великий текст”.
- **DONE_VERIFIED — responsive styling authored:** supporting cards use the existing result-card visual language; a specific override prevents the first card inside the nested grid from inheriting the large primary-answer styling. On narrow screens the supporting cards stack.
- **PARTIAL — regression coverage authored:** `tests/korean-editorial-design-contract.test.mjs` checks the two primary cards, three supporting cards, and the long-text disclosure. `scripts/capture-editorial-review.mjs` now checks the split and collapsed default state.
- **BLOCKED — runtime evidence not yet available:** this connector-only session cannot run the repository's local Node/Playwright commands or inspect rendered screenshots. GitHub Actions on the exact head must provide the build, tests and screenshots before the visual change is considered verified.
- **DEFERRED — remaining information architecture:** the expanded research panel still exposes Native/Narrow selection, Strict/Soft control, coverage context and Extended IPA together. Next pass should group explanatory/coverage text and optional diagnostic tools more clearly without removing capability or hiding essential state.

### Commits

- `e8a4444f70d06589f73bf4fcc332316a91e8c61a` — move supporting result cards and long test sample into disclosures.
- `a1edd84794b3e1ce3365f2ac7f4013d78910fa8f` — style the disclosures.
- `b938341f6214f315b5dcc7a1bda09e651534c963` — add source-contract regression.
- `bffba7e67cbcd2ad03641b2f877dea701c52ad77` — extend rendered-review assertions.
- `043be8a03d8e5715154523c092d4e23314679316` — preserve secondary-card hierarchy inside nested grid.

### Acceptance gates

1. Run exact-head `npm test` and `npm run build`.
2. Run Editorial visual review at 1440, 1024, 768, 390 and 320 CSS px. Inspect both the collapsed and expanded supporting details; ensure the first secondary card does not resemble the primary answer.
3. Run public Pages smoke for practical mode and both Native/Narrow research profiles; open the supporting disclosure and verify RR/Hanja/analysis remain present and copyable.
4. Check keyboard focus and disclosure operation. Screen-reader announcement and manual keyboard/zoom evaluation remain separate human checks.

No engine, phonology, IPA, Ukrainian adaptation, data, corpus, benchmark or source-rights behavior changed.


## 2026-12-09 — post-engine-expansion UX refinement (final checkpoint)

**Status: DONE_VERIFIED for implementation, automated regression and rendered responsive review. PARTIAL for live long-passage browser smoke and manual assistive-technology review.**

Starting main commit: `abe21a1dc8728e813b9eeb3adf10798be86bccbf`. UI implementation and regression-test checkpoint: `da9c89c4e5f27ce1e0736767b400ceb1cb8b7a4a`.

### Accepted changes

- **DONE_VERIFIED — primary result hierarchy:** Ukrainian output and the active IPA layer remain the two primary result cards. RR, Hanja and analysis are retained inside a collapsed “Додаткові відомості” disclosure. The first secondary card has an explicit style override so it cannot inherit the primary-answer typography.
- **DONE_VERIFIED — long-text fixture:** the 5,198-character stress fixture is no longer visually presented as a peer of ordinary examples; it is available on demand in its own disclosure.
- **DONE_VERIFIED — research controls:** coverage metrics and Extended IPA moved into a secondary disclosure. A note explains that Narrow v36 shows its narrow IPA automatically and that the toggle controls additional layers in Native.
- **DONE_VERIFIED — methodology navigation:** all 24 section links remain, grouped into four topic areas. Source validation found no missing anchors.
- **DONE_VERIFIED — candidate switch:** the Ukrainian result-state switch is hidden when there is no alternate candidate, instead of displaying a disabled option that looks like a broken feature.
- **DONE_VERIFIED — accurate IPA label:** the visible result heading changes between “Широкий IPA” and “Вузький IPA” with the selected profile.
- **DONE_VERIFIED — touch target:** the long-text disclosure summary has a 44px minimum height after the first visual review caught a 42px target.
- **DONE_VERIFIED — no visual identity redesign:** Jogakbo motif, palette, typography direction, hero artwork and overall brand composition were retained. No engine, phonological, IPA mapping, Ukrainian adaptation, corpus or benchmark behavior was changed.

### Verification evidence

- `tests` run **48359189411**: 1,821 tests passed, 0 failed; Python 3.11, 3.12 and 3.13, web tests, wheel install and teacher-corpus audit all passed.
- `Verify Korean–Ukrainian system` run **48359189578**: browser regression tests and build, Python regression/data integrity and clean wheel installation passed; official NIKL inventory was skipped by its metadata-only path filter.
- `Editorial visual review` run **48359189625**: passed. Captured desktop, laptop, tablet, mobile and 320px narrow-mobile states, including expanded supporting results and advanced research details, both engine profiles and Strict/Soft states.
- `Master table and research corpus artifacts` run **48359189340**: passed.
- `Deploy Korean–Ukrainian service to GitHub Pages` run **48359189608**: Pages deployment and public-page smoke passed. At this checkpoint the final live long-passage browser smoke was still running through Playwright/Chromium setup; it is not marked as passed here.

### Audit limitations and remaining work

- **PARTIAL:** live browser smoke for the long adversarial passage must complete after Chromium installation. The first attempt exposed a stale smoke-script click on the now-correctly-hidden result switch; the script was updated to click only when the switch is visible. Final long-passage smoke was pending at this checkpoint.
- **TODO — manual accessibility review:** screen-reader announcement quality, keyboard-only traversal and browser zoom need a human assistive-technology pass. Automated focus, reduced-motion, contrast and responsive checks are not a substitute.
- **DEFERRED:** no changes to page identity, artwork, palette or core engine controls. Further content-level redesign should be based on the owner's specific remaining pain points after using this updated hierarchy.

### Skills and design references applied

Applied the audit, information-hierarchy and responsive/accessibility guidance from UI/UX Pro Max, Impeccable, Vercel Web Design Guidelines, Addy Osmani's frontend UI engineering guidance and Emil Kowalski's interaction-design guidance. No third-party skill package, runtime dependency or visual asset was installed into the repository.

Open PR **#556** (Narrow v36 Ukrainian target adapter) was left untouched; this UX pass does not alter or supersede its phonetic changes.


## 2026-12-09 — scope correction: full-service functional and state audit

The earlier December checkpoint is **not a complete service UX audit**. It primarily verified the landing/workbench hierarchy, responsive presentation, selected engine combinations and a subset of live interactions. It must not be read as approval of every feature or every reachable state. This section supersedes any implication that the home-page visual review alone closes the UX audit.

### Service surface inventory

The public service consists of two routes: the conversion workbench (`index.html`) and the methodology/documentation page (`system.html`). The workbench inventory below is derived from the shipped markup, event wiring and existing test contracts. Inventory is not equivalent to live acceptance.

| Surface / feature | Required states and transitions | Existing evidence at audit start | Full audit status |
|---|---|---|---|
| Input editor | empty, typing, paste, Hangul/Jamo/mixed-script, whitespace/punctuation, long text, clear, repeated edits | DOM contract; engine tests; live smoke for long adversarial input | PARTIAL |
| Quick examples | each chip loads the intended text; conversion; replace existing text | markup and public UI tests; live coverage is not exhaustive per chip | PARTIAL |
| Long-text fixture | disclosure closed/open, load fixture, convert, wait/progress, result, recover/clear | markup; live long-passage path currently fails in deployment run 48359893863 | PARTIAL |
| Processing mode | Practical ↔ Research; controls shown/hidden; values retained/reset consistently | source contracts and live smoke for selected transitions | PARTIAL |
| Practical g2pK | ordinary output, candidate/unconfirmed output, unavailable output, IPA, status, warnings | engine tests and live smoke | PARTIAL |
| Research engine | Native ↔ Narrow v36, selected profile label/status, profile-specific IPA and Ukrainian path | selector tests; live smoke exercises both profiles | PARTIAL |
| Research level | Strict ↔ Soft for each profile; unresolved, fallback, confidence/status changes | source tests; live smoke exercises selected Strict/Soft cases | PARTIAL |
| Ukrainian result state | accepted/primary, candidate selected, no candidate, provisional/unavailable; copy visibility and pressed state | result-tabs and live smoke contracts | PARTIAL |
| IPA result | broad vs narrow label, empty/unresolved, normal, long, no Hangul leakage, copy | IPA/profile tests and live smoke | PARTIAL |
| Extended IPA | toggle off/on, Native layer visibility, Narrow automatic layer, unavailable layer, explanatory content | extended-IPA UI/profile tests; selected live checks | PARTIAL |
| Supporting results | secondary disclosure closed/open; RR, Hanja, analysis present; each copy action; missing/empty sub-result | markup and component tests; live checks are incomplete | PARTIAL |
| Hanja conversion | lazy chunk loading, known terms, mixed Hangul/Hanja, unknown terms, punctuation, failure/loading state, copy | dictionary/UI tests; live known-term case | PARTIAL |
| Syllable trace | disclosure closed/open, populated/empty trace, long trace, mobile labels, overflow, keyboard operation | trace and live mobile check at 390px | PARTIAL |
| Alternative readings | panel hidden/visible, zero/one/many alternatives, selection and relation to main result | result-tabs source contract; no complete live state sweep | PARTIAL |
| Spelling suggestions | hidden/visible, one/many suggestions, apply suggestion, preserve original input unless chosen, dismissal/update | dedicated spelling tests; live interaction sweep not established | PARTIAL |
| Clipboard actions | each output type, candidate/clean candidate, success, denied permission, empty/disabled action, keyboard recovery | clipboard source contract; live denial tested for IPA only | PARTIAL |
| Clear/reset | clear populated input, clear after candidate/fallback, reset result panels, status, suggestions and counters | source contract; complete live transition coverage not established | PARTIAL |
| Feedback/status regions | processing, completion, warning, candidate/unavailable, copy success/failure; announcement frequency | source contract and selected live announcement | PARTIAL |
| Navigation | service ↔ methodology, skip links, every TOC fragment, external references, back navigation | 24 methodology anchors validated; live representative fragment only | PARTIAL |
| Methodology page | all sections, long tables/code/examples, anchor offset, mobile reading, external links and return path | source anchor check and representative live mobile check | PARTIAL |
| Responsive/accessibility | 1440, 1024/768, 390, 320; zoom/reflow; keyboard order; focus; reduced motion; screen-reader names/statuses | editorial screenshots and selected 390px live check; no full manual AT pass | PARTIAL |
| Runtime/network resilience | JS/chunk failure, slow processing, clipboard denial, offline/local-only boundary, browser errors | CSP and selected failure simulation; not a complete fault-injection suite | TODO |

### Required cross-product state coverage

The audit must exercise meaningful combinations, not every mathematically possible combination. At minimum:

1. Practical mode × empty / ordinary / mixed-script / unresolved-or-provisional / long input.
2. Research mode × Native and Narrow v36 × Strict and Soft, including a case with a normal result and a case with a fallback or unavailable target.
3. Result state × primary/candidate selection × copy enabled/disabled × status/announcement.
4. Extended IPA × off/on × Native/Narrow, confirming the documented profile-specific behavior.
5. Supporting disclosures × collapsed/expanded × populated/empty, including RR, Hanja, analysis, alternatives and syllable trace.
6. Clipboard × each exposed copy action × permission success/failure, including clean candidate copy and exact selected fallback text.
7. Spelling suggestions × no suggestion / suggestions available / apply / subsequent edit.
8. Layout × desktop, tablet, mobile and 320px × long content and expanded panels.
9. Navigation × both routes × all in-page anchors, with keyboard and browser back/forward.
10. Fault states × delayed/lazy Hanja chunk, clipboard denial, unresolved pronunciation and browser runtime errors.

For each case record: precondition, action, visible result, accessible name/status, focus behavior, copy payload if applicable, viewport, browser errors, screenshot/evidence, and disposition (PASS / FAIL / BLOCKED / NOT RUN).

### Current evidence and blockers

- Existing test files cover many contracts (including public UI wiring, research selector, result tabs, Extended IPA, Hanja, spelling suggestions and deploy smoke), but source assertions do not prove that every interactive state works in a real browser.
- The latest test run on `67c3b06` passed 1,822 tests; the Verify workflow and editorial visual-review workflow passed. These results are supporting evidence, not full feature-state acceptance.
- Deployment run **48359893863** deployed the Pages artifact and passed HTTP smoke, but its final live Playwright step **failed** during the long adversarial passage scenario. Therefore the live end-to-end gate is not DONE_VERIFIED.
- Manual keyboard-only, browser zoom/reflow and screen-reader review have not been completed and must remain explicit human checks.
- No feature is marked DONE_VERIFIED in this full-service matrix solely because a unit test, source contract or screenshot exists. Existing implementation is preserved; the audit status is deliberately conservative.

### Closure criteria

Close this audit only after (a) every row above has a documented state sweep and evidence, (b) meaningful profile/mode/state combinations have passed in a real browser, (c) all detected defects are fixed and retested, (d) desktop/tablet/mobile/320px layouts are inspected with disclosures both closed and open, (e) keyboard and screen-reader/zoom checks are recorded, and (f) the final live deployment smoke passes against the exact audited commit. A successful build or a first-page screenshot alone cannot satisfy these criteria.


## 2026-12-09 — review against the five requested design/engineering skill sets

This pass used the requested repositories as review frameworks, not as packages to install. Their instructions were read from the upstream repositories; no external skill code, dependency, token set or design system was copied into the product.

### Frameworks consulted and how they were applied

| Reference | Review lens applied to this service |
|---|---|
| [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Product-specific visual language, hierarchy, token consistency, component states/variants, responsive composition. Preserve the existing Jogakbo/Korean–Ukrainian identity instead of replacing it with a generic SaaS template. |
| [Impeccable](https://github.com/pbakaus/impeccable) | Separate deterministic implementation checks from design judgment; inspect accessibility, performance, responsive behavior, theme/token integrity and product-specific implementation integrity. Findings must be reproducible and severity-ranked. |
| [Emil Kowalski skills](https://github.com/emilkowalski/skills) | Motion must justify itself, respect interaction frequency, remain interruptible, use explicit properties and short durations, and preserve reduced-motion behavior. |
| [Vercel Agent Skills — Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | Semantic controls, keyboard/focus states, labels, dynamic announcements, long-content handling, responsive reflow, explicit transitions and empty-state handling. |
| [Addy Osmani Agent Skills](https://github.com/addyosmani/agent-skills) | WCAG 2.2 AA audit discipline, browser-based verification, keyboard and assistive-technology checks, performance and error recovery. |

### Current source-level observations

These are verified source observations, not claims of full browser or WCAG conformance.

- **Product identity — preserved.** Both public pages declare the same Jogakbo editorial visual system. The current interface remains specific to Korean pronunciation and Ukrainian transcription; no generic dashboard redesign is recommended.
- **Primary task entry — positive.** The workbench has a labelled Korean textarea, concise task guidance, a skip link, four short examples, a separately disclosed long stress fixture, and native radio controls for practical/research mode.
- **Progressive disclosure — positive.** Engine/profile/level controls are conditional on research mode; long text and technical details are disclosed separately. Supporting results and trace have their own disclosure surfaces.
- **Result trust — positive.** The markup and rendering code distinguish primary, candidate, provisional and unavailable Ukrainian output; IPA has a profile-dependent label; provenance/status metadata is kept with the relevant result rather than being presented as an unrelated global notice.
- **Keyboard/focus — positive, source-level.** The styles include a global `:focus-visible` treatment and compound-control `:focus-within` treatments. The textarea suppresses its own outline only inside a parent shell that exposes a visible focus-within border/outline. This still requires keyboard verification in a browser.
- **Reduced motion — positive, source-level.** Both base and editorial styles include `prefers-reduced-motion: reduce` handling. The reviewed editorial interactions use explicit transition properties rather than `transition: all`; hover lift is gated to fine pointers.
- **Touch targets — mixed by design, verify rendered dimensions.** Base mini-buttons are smaller than 44 px, while coarse-pointer rules raise key controls (navigation, examples, actions, copy, output options and disclosure summaries) to at least 44 px. The 44 px treatment is an enhanced target, not a substitute for checking the WCAG 2.2 AA 24×24 px size-or-spacing requirement on every interactive element.
- **Methodology navigation — prior finding superseded.** The earlier UX-03 finding claimed that no contents navigation existed. Current `system.html` has a four-group methodology TOC with 24 fragment links and a return-to-service link. The old finding is stale and should be treated as resolved at source level; all fragments still require live navigation checks at desktop and mobile widths.
- **Performance — not yet measured.** `src/main.js` calls `render()` on every input event. That is a measurable performance question, especially for the 5,198-character fixture, but source inspection alone does not establish a user-visible regression. Keep the existing performance hypothesis open until browser timings are collected.
- **Dynamic accessibility — partial.** Result announcements and clipboard recovery exist in the current code/tests, but a real screen-reader/browser pairing has not been exercised in this pass. Do not infer announcement quality from the presence of `aria-live` or `role=status` alone.

### Fresh public-page capture

The current public Pages routes were fetched with fresh cache bypass and full-page desktop/mobile capture requests:

- Workbench: [public service](https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/)
- Methodology: [methodology page](https://clippyfirst.github.io/Korean-Ukrainian-Phonetic-System/system.html)
- Capture targets: workbench at 1440 px and 390 px; methodology at 1440 px and 390 px.

The capture service returned screenshot assets and live HTML/links for all four requests. However, this session could not complete the browser-interaction handoff needed to inspect the screenshot assets and exercise dynamic states: the isolated browser interaction path required user authorization and was refused. Therefore these are **capture attempts, not accepted visual evidence** under the Product Design audit standard. No visual pass, keyboard pass, screen-reader pass, contrast pass or live interaction pass is claimed from these captures.

### Motion and component-state checklist to retain in the full audit

- Buttons: rest / hover (fine pointer only) / focus-visible / active / disabled / copy-success.
- Native controls: unchecked / checked / keyboard focus / pointer focus / disabled / selected value announced.
- Disclosures: collapsed / expanded / keyboard toggle / long-content scroll / focus remains visible.
- Result cards: empty / populated / candidate / provisional / unavailable / warning / copy success / copy failure.
- Layout: desktop / tablet / 390 px / 320 px / 200% zoom, with both collapsed and expanded panels.
- Motion: normal preference / reduced-motion preference / repeated rapid state changes; confirm no animation blocks reading, focus or repeated actions.

### Revised disposition

The requested five frameworks improve the audit criteria and sharpen the existing checklist; they do not justify a broad visual rebrand. The existing identity and many sound accessibility patterns should be retained. The most important unfinished evidence remains real-browser feature-state coverage, long-text performance measurement, complete methodology fragment navigation, and manual keyboard/screen-reader/200%-zoom checks. The full-service audit remains **PARTIAL**.
## 2026-12-09 — live conversion guidance correction

**Status: PARTIAL — source and contract test updated; exact-head CI and live interactive acceptance are pending.**

- **Finding:** the visible input guidance instructed users to type/pick an example and then press “Перетворити”, but src/main.js also invokes the complete render() path on every textarea input event. The button therefore repeats the conversion rather than initiating it. This mismatch could make users wait for a button that is not required and obscures the actual live-update behavior.
- **Change:** corrected the guidance to say that the result updates while typing and that “Перетворити” reruns processing. The button and existing event behavior were preserved; no conversion timing, engine, phonological, IPA or Ukrainian-adaptation logic changed.
- **Regression guard:** extended tests/web-ui-contract.test.mjs to assert both the user-facing explanation and the input/button event wiring.
- **Fresh public inspection:** the current Pages workbench and methodology routes returned fresh HTML and link inventories. The live workbench markup confirms the primary task, native practical/research choices, profile/level controls, result/copy controls, supporting disclosures and trace. This validates the shipped page structure only; it is not a dynamic interaction or visual acceptance pass.
- **Automated verification:** PR-head workflows 48365342176 (tests), 48365342031 (Verify), 48365342123 (Editorial visual review) and 48365341868 (master table/research artifacts) passed before this small copy/test correction. The correction itself is on the PR branch and requires a fresh exact-head CI run.
- **Disposition:** the copy mismatch is corrected. The full feature/state matrix remains PARTIAL. The live long-passage deployment smoke previously failed on main commit 67c3b06ee6642cf9371654386f991c55d90c57bf; the current documentation PR does not deploy the site. Manual keyboard, zoom and screen-reader checks remain outstanding.
### CI regression found and corrected — 2026-12-09

- Exact-head CI for commit ad2eb042c5828b9d70c68b329f588595fdf4f2d5 exposed a stale assertion in tests/korean-editorial-design-contract.test.mjs: it still required the old instruction to press “Перетворити”. This was a real test failure, not an application runtime failure; the new UI guidance correctly describes live conversion.
- Updated that editorial contract to assert both the live-update explanation and the button's repeat-processing role. The focused web contract already checks the same user-facing copy and input/button event wiring.
- At the time of this update, Python 3.11/3.12/3.13, wheel install, teacher corpus audit, editorial visual review and research artifact workflows passed; the web test, browser regression and browser G2P jobs failed solely because of the stale assertion. A new exact-head CI run is required before classifying the correction as verified.
### Live deployment smoke assertion correction — 2026-12-09

- Retrieved the complete failed deploy job log for run 48359893863. The failure occurred before the long-passage scenario: the smoke expected the obsolete label “Достовірний варіант недоступний”, while the current UI correctly renders “Українська транскрипція недоступна” for that unavailable state.
- Updated scripts/smoke-live-pages-browser.mjs to assert the current explicit Ukrainian-transcription label. This changes only the test expectation; it does not weaken the state check or alter runtime behavior.
- The long-passage section later in the same smoke script has therefore not yet been exercised by that failing run. Its result remains unknown, not failed or passed. A new deployed run against an audited commit is still required.
### Second stale live-smoke contract found and corrected — 2026-12-09

- The exact-head CI run for ba10a14e45f9d11ce81f1a7a705c5f79c82a9a6a showed 1,821/1,822 web tests passing. The remaining failure was tests/deploy-pages-smoke-contract.test.mjs, which still asserted the retired “Достовірний варіант недоступний” string against scripts/smoke-live-pages-browser.mjs. The Browser G2P integration workflow failed for the same contract assertion before its browser scenario could execute.
- Updated the contract assertion to the current UI string “Українська транскрипція недоступна”. The live smoke's state assertion remains present and was not removed or weakened.
- At this checkpoint, Python 3.11 and 3.13, clean wheel installation, teacher corpus audit, master table/research artifacts and editorial visual review passed on the previous head; Python 3.12 and exhaustive test-case extraction were still running. Exact-head CI for the correction commit is required.
- This sequence demonstrates that the long adversarial browser scenario still has not run to completion: the failures were source-contract assertions executed before launch, not a failing conversion result. Keep live passage acceptance PARTIAL until a deployed smoke run reaches and completes its final assertions.
### Exact-head CI verified — 2026-12-09

**Status: DONE_VERIFIED for the committed source/test corrections; full-service UX audit remains PARTIAL.**

- Verified exact head: `89dbde1faceb18e664137a168d30e1d392795f51` on `audit/full-service-ui-states-2026-12-09`.
- Workflow `48372660024` (`tests`) passed all six jobs: web, wheel-install, Python 3.11, Python 3.12, Python 3.13 and teacher-corpus-audit.
- Workflow `48372660138` (`Browser G2P integration`) passed `browser-g2p`.
- Workflow `48372660172` (`Verify Korean–Ukrainian system`) passed Python regression/data integrity, browser regression/build and clean wheel installation. Official NIKL metadata-only inventory was skipped by workflow policy; it is not counted as passed.
- Workflow `48372660216` (`Editorial visual review`) passed rendered desktop, tablet and mobile review and uploaded artifact `16316298550`.
- Workflow `48372660042` (exhaustive test-case register extraction) and `48372660067` (master table/research corpus artifacts) passed.
- The build still emits an existing Vite warning that several generated chunks exceed 500 kB (including Hanja dictionary chunks and the main bundle). Builds succeed; this remains a performance/bundle-size follow-up, not a release-blocking failure established by this audit.
- These CI results verify the branch code, source contracts, browser G2P integration, builds, corpus artifacts and editorial render review. They do **not** run the separate deployed Pages live Playwright smoke against this unmerged branch, and they do not replace manual keyboard, screen-reader or 200% zoom testing.
- The previous note that exact-head CI was pending is superseded by this verified result. The full feature/state matrix and live deployed acceptance remain PARTIAL until the closure criteria above are met.
### Exact-head CI and fresh production inspection — 2026-12-09

**Status: source/test branch DONE_VERIFIED; production deployment and full manual UX acceptance PARTIAL.**

- Re-polled every workflow for exact branch head `2aa6e6f464275ba7a2ef12b536cc45b242ff546b`: `48373355542` tests, `48373355734` Browser G2P integration, `48373355957` Verify Korean–Ukrainian system, `48373356240` Editorial visual review, `48373356197` exhaustive test-case register extraction, and `48373355885` master table/research corpus artifacts all completed with conclusion `success`. Duplicate Verify run `48373342361` also succeeded. This supersedes the previous in-progress note.
- Fetched the current public Pages workbench and methodology pages with a fresh request. The workbench still serves the old instruction to type/select an example and then press “Перетворити”; the branch source correctly says that output updates while typing and the button reruns processing. The live site is still based on `main` at `67c3b06ee6642cf9371654386f991c55d90c57bf`, while PR #557 remains open/Draft at `2aa6e6f...`. Thus the correction is verified in source but **not yet deployed**. This is a confirmed production copy mismatch, not merely a hypothetical issue.
- Reviewed the 340-line live browser smoke. It exercises practical-mode Ukrainian aspiration/fortis target conventions, candidate/unconfirmed result states, Native and Narrow v36 × Strict/Soft, confidence disclosure, IPA output, Hanja lazy dictionary conversion, the long adversarial passage, clipboard-denial recovery, live-region content, 390px trace labels/no horizontal overflow, and methodology fragment navigation. Its long-passage scenario has not yet completed against a deployed build.
- Tightened the deployment gate so the post-deploy HTTP smoke also asserts the corrected live-input guidance. Added a contract test tying that assertion to `index.html`. This prevents the old copy from silently reappearing after deployment.
- The Pages workflow deploys only on pushes to `main` or manual dispatch; it is not run for this PR. No merge or production deployment was performed. After PR #557 is merged by the repository owner, the workflow should build, deploy and execute the full Playwright smoke including the long passage.
- The earlier isolated live-browser interaction request was refused pending separate authorization. Fresh page scraping confirms served markup and navigation targets, but it is not equivalent to dynamic keyboard/screen-reader interaction. Do not claim manual keyboard, screen-reader, or 200% zoom acceptance.
- **Current disposition:** full-service UX audit remains `PARTIAL`. Code contracts and CI are `DONE_VERIFIED`; live production correction and deployed Playwright acceptance are `BLOCKED` on the unmerged PR/deploy trigger; manual assistive-technology and 200%-zoom checks remain `BLOCKED` on an authorized interactive/manual session. The 5,198-character render-performance concern remains a measurement task, not a confirmed defect.

### Additional narrow-mobile live smoke coverage — 2026-12-09

- Extended `scripts/smoke-live-pages-browser.mjs` so the expanded syllable trace is checked at both 390px and 320px, including horizontal overflow, trace availability and visible field labels. The deploy smoke contract now guards the 320px assertions.
- This is an automated browser check queued for the next exact-head CI run; it is not yet a passed deployed-browser result. It does not substitute for actual browser zoom at 200% or assistive-technology testing.

- Extended the deployed long-passage browser smoke to record wall-clock time from filling the 5,198-character fixture until the expected rendered result state is ready. The smoke reports a measurement without imposing an unvalidated performance threshold; this will turn the render-performance concern into observable evidence when the branch is deployed.
- Added a source-contract test for the timing report. The exact-head workflow run for the resulting commit is pending; no performance number is claimed before the live run executes.

### Final exact-head verification — 2026-12-09

**Verified source/test head:** `b8385b4691ebaf5aeb71452ddc74d022dbf17ecd`.

- All six PR workflows completed successfully on this exact head: `48385536429` tests (web, wheel install, Python 3.11/3.12/3.13, teacher corpus audit); `48385536526` Browser G2P integration; `48385536528` Verify Korean–Ukrainian system (Python regression/data integrity, browser regression/build, clean wheel install; optional official NIKL metadata-only inventory skipped by policy); `48385536574` Editorial visual review (desktop/tablet/mobile); `48385536613` exhaustive test-case register extraction; `48385536500` master table/research corpus artifacts. Duplicate push Verify `48385522186` also succeeded.
- The updated source contract now checks the corrected live-input guidance against `index.html`; deployed smoke checks both 390px and 320px expanded trace layouts and reports measured long-passage render time when run.
- **Production remains on main `67c3b06ee6642cf9371654386f991c55d90c57bf`; PR #557 is still open and Draft.** A fresh public fetch confirmed the deployed workbench still shows the old misleading input instruction. The PR branch contains the correction and stricter deploy/browser checks, but they are not in production until merged and deployed.
- Dynamic live browser interaction was attempted only through the previously authorized route; that route again explicitly refused execution because user authorization was declined. No further attempt will be made. Consequently live deployed Playwright, keyboard-only, screen-reader, 200% zoom/reflow, and the 5,198-character render timing remain **BLOCKED** on merge/deploy and an authorized/manual browser session. Do not infer these results from source contracts or screenshots.
- **Final disposition:** code/test corrections and CI = `DONE_VERIFIED`; production guidance correction and deployed browser smoke = `BLOCKED` on merge/deploy; manual keyboard/screen-reader/200%-zoom acceptance = `BLOCKED` on interactive/manual access; performance measurement = `TODO` until the deployed smoke can execute. Full-service UX audit = `PARTIAL`, not release-approved.

---

## 2026-12-12 — full-site rendered screenshot review

**Status: `DONE_VERIFIED` for the three navigable product pages and production deployment. Implementation head `b9e7366372d23f58535aab50c9c7d849bce7c470` was merged as `5d938e0860cde8c338bd841124a8979ebcc54fee`.**

### Scope and method
- Audited the actual rendered `index.html`, `system.html` and `playground.html` pages using browser screenshots, not CSS-only inference.
- Captured desktop (1440), laptop (1024), tablet (768), mobile (390) and narrow-mobile (320) layouts.
- Reviewed the full methodology page in sections, including wide comparison tables, structural grids, cards and the opening hero. Reviewed the homepage's practical/research states and Playground's controls and embedded preview.
- The root `한국어 어문 규범.htm` file is a local source capture documented in the README, not a linked product page; it was preserved and excluded from the product UI redesign.

### Findings fixed
- Methodology hero and specimen were too tall, delaying the reading content. Reduced desktop and mobile spacing/type scale, compacted the three-stage specimen, and shortened the introductory scope paragraph while preserving its existing terminology contract.
- Methodology `rule-grid` and `limits` lists were incorrectly constrained to the prose width (74ch). They now span the reading surface, align flush with the content column, omit inherited bullets/indentation, and use responsive grids without an empty shaded cell.
- Playground defaulted to a 1440 px preview on small devices. It now selects the closest device viewport automatically and offers explicit 1440/1024/768/390/320 px presets. On constrained devices, the preview stage is full-width.

### Evidence
- Final screenshot artifact: [51 rendered screenshots — workflow 48981498922](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48981498922/artifacts/16620155368).
- Exact-head browser/layout review: **PASS** at all five widths, including methodology sizing, Playground rendering and interaction checks.
- Exact-head Node tests: **PASS**, 1,867/1,867; Python 3.11/3.12/3.13, teacher corpus and clean wheel install passed.
- Browser G2P integration, System Verify, exhaustive test-case register and master table/research corpus workflows all passed on the implementation head.
- PR #569 was merged by squash; [post-merge Pages deployment and live smoke tests](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48982032471) passed. The updated public pages are live.

**Acceptance boundary:** visual layout review and production deployment are `DONE_VERIFIED`. Keyboard-only navigation, assistive-technology review and 200% zoom/reflow were not part of this screenshot pass and are not claimed as complete.

---

## 2026-12-12 — additional live structural and keyboard-focus inspection

**Status: `PARTIAL`.** This follow-up supplements the screenshot/layout review; it does not close WCAG or full-service acceptance.

### Live checks completed
- Inspected the deployed homepage (`/`), methodology (`/system.html`) and Playground (`/playground.html`) in a live browser at CSS viewport widths 1440, 1024, 768, 390 and 320 px.
- At all 15 route/viewport combinations, `document.documentElement.scrollWidth` equalled `clientWidth`; no document-level horizontal overflow was detected at those widths.
- Each route exposed one `main`, one `header` and at least one `nav` landmark (methodology exposes two navigation landmarks).
- No unlabeled `button`, `input`, `select` or `textarea` was found by the basic accessible-name heuristic; no image without an `alt` attribute was found.
- First Tab focus on each route landed on a skip/navigation link with a visible focus outline (homepage and methodology: 3px solid; Playground: browser `auto` outline). This verifies only the first focus stop, not complete keyboard traversal or operation of every state.

### Checks not accepted as complete
- Automated axe/WCAG scanning could not be completed: the isolated browser execution route required user approval and returned an explicit refusal. No retry was made.
- The prior CSS `zoom: 200%` probe produced some scroll-width differences, but CSS zoom is not equivalent evidence to actual browser zoom. It is not recorded as a 200%-zoom failure or pass.
- Full keyboard traversal and interaction, screen-reader/assistive-technology behavior, contrast measurement, reduced-motion behavior, and true browser 200% zoom/reflow remain `BLOCKED` on an authorized/manual test session.
- The long-passage render-time metric remains `TODO`; the post-deploy smoke confirms the scenario completed successfully but no numeric duration was captured in this follow-up.

### Disposition
- Responsive document overflow at 1440/1024/768/390/320: `DONE_VERIFIED` for the three deployed routes under the tested viewport conditions.
- Basic landmark, control-name heuristic, image-alt-attribute and first-focus visibility checks: `DONE_VERIFIED` as limited structural checks only; they are not WCAG conformance.
- Complete accessibility acceptance and full-service UX closure: `PARTIAL`.
- No engine, IPA, Ukrainian target, corpus, phonological rule or runtime behavior changed in this follow-up.


## 2026-12-12 — methodology collision hardening and Playground retirement

**Status: PARTIAL pending exact-head browser checks.**

- User reported that methodology content still visually intruded into neighboring lines/rows after the prior responsive sizing change. The earlier review checked page width and table overflow but did not assert actual grid-cell collision geometry; that acceptance gap is corrected in this follow-up.
- Added explicit border-box/min-width constraints to methodology descendants, robust wrapping for text-bearing cells and labels, content-sized grid rows, auto-height grid children, and fixed table layout with wrapping table cells.
- Extended the Playwright methodology review to compare sibling grid-item rectangles and fail on any geometric overlap at all five configured widths. This is a new acceptance check, not yet passed until CI completes.
- The experimental design Playground is removed from the public navigation and build. Its HTML, JS, styles, screenshot/smoke scripts and dedicated tests are deleted. The production service and methodology remain.
- The screenshot-based visual review continues to cover the two remaining public pages.
- Full screenshot inspection from this chat was blocked by an explicit browser-tool permission refusal; that path was not retried. The exact-head GitHub Actions Playwright capture remains the verification path.
- This change does not alter the transcription engine, IPA, Ukrainian target mapping, phonetic data or runtime behavior.


### Exact-head verification — 2026-12-12

**Status: DONE_VERIFIED for the responsive collision-hardening implementation and Playground removal. Documentation-inclusive PR head `ad9179b644fd667083170153b7260371d3ff974c` is undergoing its final exact-head CI rerun.**

- Implementation head `a2c58e1092376125dee9b8eeaf047fd94d9b0096` passed Editorial visual review [49014250167](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49014250167): rendered desktop/tablet/mobile review and the methodology sizing/collision review both passed at 1440, 1024, 768, 390 and 320 px; screenshots uploaded as artifact [16633420117](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49014250167/artifacts/16633420117) ([artifact 16634135530](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49014250167/artifacts/16634135530)).
- Repository tests [49014250247](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49014250247) passed: 1,863/1,863 Node tests, Python 3.11/3.12/3.13, wheel install and teacher-corpus audit.
- System Verify [49014250115](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49014250115) and Browser G2P [49014250161](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49014250161) passed. Master/research artifacts [49014250120](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49014250120) and exhaustive test-case register [49014250606](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49014250606) passed. NIKL metadata-only inventory was skipped by workflow policy.
- The collision gate compares rendered sibling cards in each methodology grid; it is an explicit geometry regression check. The existing table gate confirms horizontal overflow stays inside the independent scroll container.
- Playground no longer exists in the production tree or Vite inputs; no public navigation/footer or deployment smoke references remain.
- Scope remains layout and removal of the experimental configurator only. No linguistic or transcription code/data changed.


---

## 2026-12-12 — nested methodology typography defect and correction

**Status: DONE_VERIFIED for the targeted Strict/Soft card-label defect and responsive regression gate.** The previous review reported no sibling overlap or clipped text, but a second visual inspection of the actual rendered desktop screenshot found a different class of failure: the Strict/Soft labels were broken into narrow vertical fragments.

- Starting default branch: `main` at `a4c340b6660f629589a92562b47d6da4865b5570`.
- Dedicated branch / PR: `test/methodology-nested-geometry-2026-12-12` / [PR #572](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/572), still open and not merged.
- Root cause: legacy `src/styles/main.css` declares `.layers article { display:grid; grid-template-columns:35px minmax(0,1fr) }`. The editorial card override changed label typography but did not reset this inner grid, leaving each `article > b` in the 35px first column.
- Correction: `src/styles/editorial.css` now gives methodology layer articles a single internal content column and resets the label grid placement, width and word-breaking rules.
- Regression gate: `scripts/capture-methodology-sizing-review.mjs` measures actual text Range fragments and requires each Strict/Soft label to occupy one readable line at 1440, 1024, 768, 390 and 320 CSS px. It also retains nested sibling-overlap and clipped-text checks.
- Human screenshot review: post-fix artifact [16637632992](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49023090206/artifacts/16637632992) inspected at desktop and mobile. Labels now render normally on both; the mobile comparison table remains inside its own horizontal scroller.
- Exact-head CI for `85116b0f00d9d24d44dc70aa5181e469a674a808`: Editorial visual review [49023090206](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49023090206) PASS; tests [49023090209](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49023090209) PASS (Node, Python 3.11/3.12/3.13, wheel install, teacher corpus audit); System Verify [49023090223](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49023090223) PASS; master/research artifact generation [49023090356](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49023090356) PASS; exhaustive test-case register [49023090215](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49023090215) PASS. Official NIKL metadata-only inventory was skipped by workflow policy.
- No phonetic engine, IPA mapping, target data, or transcription output changed. This correction fixes the reproduced nested card-label defect; it does not certify every possible accessibility or content-quality criterion.


## 2026-12-12 — methodology table-column remediation

**Status: PARTIAL pending exact-head CI; visual result manually reviewed.**

- A second mobile screenshot review found that first-column labels in wide methodology tables could be squeezed into narrow widths; the “Позначення” header in section 09 visibly wrapped despite the table's horizontal scroller.
- Added explicit first-column minimum widths: 12rem for two-/three-column tables, 11rem for four-or-more-column tables. Table headers now keep words intact; body cells retain wrapping for long explanatory text.
- The table itself remains wider than the mobile viewport where required and scrolls inside its own .decision-table wrapper; the page itself does not gain horizontal overflow.
- The rendered Playwright review now records each table's column count, first-column width, and first-header line count. It requires first columns to be at least 160 CSS px and headers to occupy no more than two rendered lines at 1440, 1024, 768, 390, and 320 CSS px.
- Screenshot evidence: artifact [16638625369](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49024666844/artifacts/16638625369) manually inspected. Section 09 “Позначення” stays on one line at 390px and 320px; section 10's IPA table has readable IPA and Ukrainian-form columns. Section 07/08 long tables retain independent horizontal scrolling.
- Implementation commits: 7a77d34354ece9b4679729f13848217e190904dd (CSS), 2e97a47a7082c4ae0a5aabfb6bc67dbb3363fdeb (rendered measurement), 5f679989550b57ffe2d02188286b1cb8319dff7a and 0fb8edd04f499ef70b0e5e9b8e9ac7e807dfd63b (test assertion corrections), c88d32f6e6182c2eb552be92add77c8814ad4a23 and 1a2d98139acec91ab2ae95a916e1f269d4f3a5c5 (final test assertion simplification).
- Exact-head CI for 1a2d98139acec91ab2ae95a916e1f269d4f3a5c5: Editorial visual review, test suite, system verification, research artifacts, and exhaustive test-case register are running; final statuses to be appended after completion.
- No table content, linguistic claims, IPA data, or conversion behavior changed.
