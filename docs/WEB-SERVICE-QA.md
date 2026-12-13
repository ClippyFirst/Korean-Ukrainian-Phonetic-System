# Web service QA

## Automated tests

npm test covers modern Hangul decomposition, CV/CVC mapping, ㅅ before ㅣ, ㄹ onset/coda, ㅇ onset/coda, simple and complex-coda liaison (including ㄶ/ㅀ and ㅆ liaison), ㅎ deletion/aspiration including complex-coda retention, nasal and liquid assimilation, palatalization, practical tensification, contextual voicing, context-sensitive ㅢ, non-Korean preservation, CSV quoting, deterministic conversion, preservation of original Hangul decomposition, IPA/analysis whitespace, and the public two-page/UI/CSP contract.

## Build

npm run build is the release build gate.

## Browser acceptance

Check desktop and narrow mobile widths: empty state; example flow; conversion; analytical panels; trace; copy; two-way navigation; visible keyboard focus; and reduced-motion behaviour.

## Research correctness

### Adversarial pronunciation cases

The regression suite now deliberately probes cases where a naive grapheme-to-grapheme converter is likely to fail:

- **신라 → [실라]**: ㄴ+ㄹ liquid assimilation, with the second ㄹ realized as surface [l], not onset [ɾ].
- **칼날 → [칼랄]**: ㄹ+ㄴ liquid assimilation.
- **밟는 → [밤는]**: lexical ㄼ exception in 밟- ([ㅂ] before consonants), followed by nasal assimilation.
- **넓죽하다 → [넙쭈카다]**: lexical ㄼ exception + tensification + ㅎ aspiration.
- **많아 / 싫어**: ㄶ/ㅀ must not invent an [h] onset during liaison.
- **넋이 / 곬이 / 값이**: the ㅅ component of ㄳ/ㄽ/ㅄ is carried as fortis ㅆ in the liaison environment.

- **앞문 → [암문]**: aspirated ㅍ is neutralized to the ㅂ representative before nasal assimilation, then surfaces as ㅁ.
- **많다 → [만타], 싫다 → [실타]**: aspiration from the ㅎ component of ㄶ/ㅀ retains the nasal/liquid component.
- **표준**: broad surface IPA records intervocalic ㅈ as [dʑ], not [tɕ].
- **읽히다 / 앉히다 / 넓히다**: aspiration from ㅎ combines with the second member of a complex coda while retaining its first member: [일키다], [안치다], [널피다].
- **옷하고**: aspiration after a coda must consult final neutralization; the rule cannot be triggered only by an exact written-coda lookup.
- **희망**: ㅢ in a syllable with a consonant onset is realized as [i]. By contrast, ㅇ+ㅢ uses normative [ɰi] as the primary output; optional [i]/[e] readings are documented but not guessed without lexical/morphological context.
- **§17 palatalization**: sourced entries cover 같이, 굳이, 곧이듣다, 미닫이, 땀받이, 벼훑이, 굳히다, 닫히다, 묻히다, and 밭이. The Python research rule requires an explicit formal-morpheme/suffix license; an unknown browser candidate is withheld with a warning rather than automatically palatalized.
- **Negative control 밭에 → [바테]**: the following vowel is ㅔ, not the licensed ㅣ environment; do not apply §17.
- **서울역 → [서울력]**: §29's ㄹ + inserted ㄴ → ㄹ rule is handled with a sourced exact-form entry rather than generic liaison.
- **국립 / 협력 / 독립문**: §19 changes ㄹ → ㄴ before §18 nasalizes the preceding ㄱ/ㅂ coda; the Python research rule order matches the browser result.
- **한여름 / 가여름**: licensed n-insertion is permitted after a coda in the configured environment, but is not blindly inserted after an open syllable.
- **발음**: the structural panel must retain the written decomposition of 음 as ㅇ+ㅡ+ㅁ even though liaison changes its surface onset.
- **가 나 / 가, 나**: IPA and structural output preserve literal whitespace and punctuation without injecting extra separators.
- Complex codas are decomposed into component jamo for underlying/phonemic analysis; surface neutralization remains a separate step.

These are standard-pronunciation edge cases, not merely arbitrary test strings. NIKL's Standard Pronunciation Rules and Online Q&A explicitly document the relevant exceptions and assimilation patterns.

The following remain explicit: the optional [i]/[e] readings of ㅇ+ㅢ are context-dependent while the primary output defaults to [ɰi]; n-insertion and compound tensification are variable rather than universally categorical; 11,172 Hangul blocks are not a lexical corpus; contextual examples are not automatically universal rules; Russian and other Slavic systems are comparative evidence; the service is not translation.

## Release rule

A UI build is not by itself scientific validation. The web layer is complete only when its implementation boundary is documented and output remains traceable to the research repository.


## Lexical edge-case layer (2026-10-09 follow-up)

- Shared browser/Python lexical data: `data/korean/lexical_pronunciations.csv`.
- Exact entries: 값없다 [가법따], 의견란 [의ː견난], 읽고/읽다/읽어/읽는/읽지, 맑게/맑고/맑다, 밝기, 닭고기, and sourced §17 palatalization examples.
- Confirm each entry has an official source URL, surface Hangul form, IPA sequence, Ukrainian target syllables, and a confidence distinction.
- `의견란` has a normative pronunciation entry, but its Ukrainian `ийґйоннан` rendering is explicitly provisional and must not be treated as a normative Ukrainian transcription.
- Negative controls: `닭이` remains `달기` and `값이` remains `갑씨`; the lexical ㄺ exceptions must not spread to noun `닭-` or all words with coda `ㅄ`.
- Run `npm test`, `pytest`, `npm run build`, and inspect the latest GitHub Pages deployment before claiming the public service reflects the latest data.


## Practical-mode strict-port contract — 2026-10-21

The public practical mode is wired to the pinned browser-only JavaScript g2pK port. It does not apply the research lexicon's surface/IPA corrections after G2P. The public UI states that the result may differ from NIKL. The 18-case gate verifies direct JS-port parity; the source-adjudication report keeps normative comparators separate.

Known divergences that must remain visible rather than silently corrected in practical mode:
- `값어치`: JS port `갑써치`; NIKL §15 gives `가버치`.
- `넓죽하다`: JS port `널쭈카다`; NIKL §10 gives `넙쭈카다`.
- `읽고`: JS port `익꼬`; NIKL Q&A gives `일꼬`.

CI passing establishes the selected port's reproducibility and build/test integrity. It does not guarantee every Korean surface pronunciation across dialects, speakers and lexical contexts or the naturalness of every practical Ukrainian approximation. The deployment workflow now performs both live HTTP smoke and headless Chromium interaction with the repository's 1,443-character adversarial Korean fixture. The live browser run produced substantial Ukrainian and IPA output without page errors. This does not verify the exact earlier user-pasted passage if different, nor does it validate normative pronunciation accuracy.


## UX refresh — 2026-10-28

The editorial hero is intentionally unchanged. Below it, the service uses a single-column workbench-to-results flow, so the input and output remain readable on desktop and mobile rather than competing in a narrow side-by-side layout.

Acceptance checks:
- input is labelled and has a visible explanation linked by `aria-describedby`;
- example chips, clear action, practical/research mode choices and live conversion remain functional;
- the Ukrainian result is visually primary; IPA, Revised Romanization and analysis are supporting outputs;
- the syllable trace is collapsed by default and available through a keyboard-operable native `details/summary` disclosure;
- the result hierarchy collapses to one column on narrow screens;
- visible keyboard focus and reduced-motion handling remain in force.

The automated UI contract checks source structure and CSS intent. A green build is not a substitute for visual inspection at real viewport sizes or assistive-technology testing.


## Provisional Ukrainian candidate UX — 2026-10-28

When the engine cannot confirm the Ukrainian target, the accepted-result slot must not visually or behaviorally impersonate a final result.

Acceptance checks:
- the main UA result card displays a neutral status ("Немає підтвердженого запису") rather than an empty output or a candidate;
- the main UA copy action is hidden while the target is provisional/unavailable;
- a single separate research panel labels the candidate as unconfirmed, briefly explains its limited purpose, and offers a specifically named "Копіювати кандидата" action;
- the candidate is not repeated as both the primary output and a warning block;
- copying the candidate announces that it is an unconfirmed research candidate;
- the IPA, RR, analysis, trace, and actual engine status remain visible and unchanged;
- when a confirmed target is available, the normal Ukrainian output and copy action return.

This is a presentation/interaction correction only; it does not promote candidates to accepted orthography or change linguistic mapping.

## UX/UI audit — 2026-10-28

The source/contract audit is recorded in [`docs/audits/UX-UI-AUDIT-2026-10-28.md`](./audits/UX-UI-AUDIT-2026-10-28.md). It identifies screen-reader feedback, mode-choice comprehension, methodology navigation, long-input performance, clipboard recovery, and mobile trace labelling for follow-up. **Status remains PARTIAL:** the screenshot service was unavailable due to exhausted credits and the web viewer could not retrieve the live page; no current screenshot or assistive-technology run is claimed. Complete the screenshot-first browser acceptance before closing the audit.

## UX/UI remediation follow-up — 2026-10-28

PR #362 implements concise debounced result announcements, goal-oriented mode labels with progressive technical disclosure, a responsive in-page methodology contents list, visible clipboard recovery, and field labels for narrow-screen trace rows. Added source-contract tests and synchronized the Pages smoke assertion. The visual/browser audit remains `PARTIAL`: do not infer screen-reader success, clipboard-denial behavior, mobile reflow, or performance from static tests alone. See [`docs/audits/UX-UI-AUDIT-2026-10-28.md`](./audits/UX-UI-AUDIT-2026-10-28.md).

## Live UX smoke evidence — 2026-10-28

Post-deployment Playwright run [#40703251527](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40703251527) passed against published Pages commit `49160487f25e6c9569cecf24bbb234155932ba2c`: 1,443-character adversarial input; meaningful live-region announcement; technical mode disclosure; simulated clipboard-denial recovery with exact IPA selection; mobile trace labels and no horizontal overflow at 390×844; methodology TOC fragment navigation; no browser runtime errors. This does not verify actual screen-reader speech, manual keyboard-only use, visual screenshot review, 320 px layout, mode comprehension, or performance at the 5,198-character stress case. Overall audit remains `PARTIAL`; see the UX/UI audit report.


## Three-tier research-mode refactor — 2026-11-10 (PR #466)

The browser research engine now distinguishes three levels by confidence/coverage:

- **Strict:** unchanged evidence-gated path; unresolved morphology still fails closed.
- **Soft:** inherits the former Super-soft maximum-coverage heuristic path (formal morphology, broader practical heuristics and typed IPA fallback). Candidate spans remain explicitly low-confidence.
- **Super-soft:** new grapheme-only IPA fallback. It decomposes modern Hangul syllable blocks into onset/vowel/coda Jamo, constructs an underlying IPA candidate without inferring contextual assimilation, liaison, fortition, palatalization or morphology, then uses the existing IPA → Ukrainian adapter. Exact source-backed lexical readings remain available.

**Exact-head verification:** PR #466 head 7ee23c8ab1984e7ae156c4a25360a0d167ea6ef7; Verify workflow [42843823095](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/42843823095) **PASS** — Python regression/data integrity, full browser regression suite, source redistribution rights gate, Vite build and generated-page checks. The new Super-soft regression exercises all 11,172 modern Hangul syllable blocks through IPA → Ukrainian mapping; existing Soft coverage/adversarial tests preserve the former broad heuristic behavior. NIKL metadata-only inventory remains **SKIPPED**.

**Evidence boundary:** 100% Super-soft coverage is availability of a typed grapheme-derived candidate, not 100% correct Korean pronunciation. Earlier benchmark reports predate this mode reassignment and must not be relabelled as measurements of the new Soft/Super-soft definitions. Rerun the full benchmark matrix against the merged exact main commit before publishing updated comparative scores. GitHub Pages deployment is also pending until the PR is merged and the main-branch Pages workflow completes.


## 2026-12-13 — exact-head release and rendered QA

PR head `c3b91fb6e53d24508e4b3b39d8b94bc661ba7ee0` passed:

- Browser tests and production build, Python 3.11/3.12/3.13, all three lock freshness checks, clean wheel installation and teacher-corpus audit in [Tests 49164625828](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164625828).
- The canonical release gate, Python regression/data integrity and clean wheel installation in [Verify 49164625885](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164625885).
- Rendered desktop/tablet/mobile review in [49164129475](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/49164625966).

The visual review checks the service and methodology across desktop, laptop, tablet, mobile and narrow-mobile widths, including the methodology's nested text and wide-table scrolling behavior. The manually inspected screenshots at 1440, 390 and 320 px are recorded in the master handoff.
