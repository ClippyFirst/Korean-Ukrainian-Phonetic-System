# Ukrainian target-layer internal consistency review — 2026-10-10

## Scope and decision

This is an internal consistency review of the Ukrainian target layer in `data/korean/lexical_pronunciations.csv`, cross-checked against `data/korean/canonical_correspondence.csv` and the project's declared model decisions. It is not independent: it does not include a qualified external Ukrainian reviewer, blind reader study or independently adjudicated target labels.

It is **not** a native-speaker validation, independent expert review or reader study, and does not claim to prove that a target is wrong merely because it is an approximation. No target strings were silently rewritten in this pass. The existing data correctly distinguish a sourced Korean pronunciation from a provisional Ukrainian rendering; this review preserves that distinction.

## Findings: policy decisions that must be made explicit

### 1. Length is represented in IPA but generally not in Ukrainian output

Examples include `밤윷` (`paːm|ɲut̚` → `пам|ньут`), `툇마루` (`tʰøːn|ma|ɾu` → `твен|ма|ру`), and `대팻밥` (`tɛː|pʰɛ|p͈ap̚` → `те|пе|пап`). The IPA preserves a length mark, while the Ukrainian target does not.

**Review decision needed:** is vowel length intentionally omitted from the practical Ukrainian spelling, or should a separate phonetic/annotated mode expose it? Do not encode length ad hoc in a few words. If it is omitted, state that as a system-wide policy and test it.

### 2. Aspiration and fortisness are often neutralized in Ukrainian spelling

The canonical table explicitly maps aspirated/fortis consonants to ordinary Ukrainian letters in many contexts, so this is a known model trade-off, not automatically a row-level bug. Examples: `콧등` (`kʰo|t͈ɯŋ` → `ко|тин`), `깃발` (`ki|p͈al` → `кі|пал`), and `대팻밥` (`tɛː|pʰɛ|p͈ap̚` → `те|пе|пап`).

**Review decision needed:** keep the compact practical spelling, add an optional phonetic cue, or expose IPA as the only place these contrasts remain explicit. This is a system-level choice and should not be inconsistently “fixed” in isolated lexical entries.

### 3. Korean vowels without direct Ukrainian equivalents need a documented ranking policy

The canonical table selects approximations such as `ㅓ /ʌ/ → о`, `ㅡ /ɯ/ → и`, `ㅚ /ø/ → ве`, `ㅟ /y/ → ві`, and contextual `ㅢ` without one universal Ukrainian output. The lexical records `툇마루` (`tʰøːn` → `твен`) and `뒷윷` (`tyːn` → `твін`) are consistent with those stated correspondences, but the closeness and readability of the choices remain unvalidated.

**Review decision needed:** define an explicit ranking objective (perceptual similarity, Ukrainian readability, reversibility, or a weighted combination) and evaluate competing spellings with Ukrainian readers who can hear Korean contrasts. Do not treat the current canonical choices as empirically optimal.

### 4. Velar nasal /ŋ/ is deliberately written as н in coda position

Examples: `송별연` (`soːŋ|bjʌ|ɾjʌn` → `сон|бйо|рйон`), `국물` (`kuŋ|mul` → `кун|мул`), and `등용문` (`tɯŋ|joŋ|mun` → `тин|йон|мун`). The canonical table says the Korean velar nasal has no direct Ukrainian phoneme and uses н as a graphemic approximation.

**Review decision needed:** keep н in the primary practical target, or compare a marked/alternate convention. Any alternative must be tested for readability and for whether users mistakenly pronounce it as a Ukrainian alveolar [n]. Do not substitute ґ/г: those letters denote stops/fricatives, not a nasal.

### 5. Liquid /ɾ/ and coda /l/ use context-sensitive Ukrainian р/л

Examples: `송별연` uses `рйон` for `ɾjʌn`, while `서울역` uses `со|ул|лйок` for a surface form with a liquid sequence. The target layer must keep onset liquid, coda lateral, and adjacent-liquid contexts distinct enough to remain readable.

**Review decision needed:** document when the model writes р, л, or doubled л, and add minimal pairs/contrastive fixtures for intervocalic onset /ɾ/, coda /l/, and adjacent liquids. A visual double letter should not be interpreted as a claim of gemination unless that is the intended convention.

### 6. The syllable separator is an analysis aid, not Ukrainian orthography

Fields such as `ко|ґе|чіт` for `고갯짓` and `са|міл|чол` for `3·1절` use vertical bars to align target units with IPA/surface units. The joined output removes these bars. This is useful for auditability but means the segmented CSV target is not itself the final user-facing spelling.

**Review decision needed:** keep alignment bars in source data, but test both segmented and joined forms. Document whether joined output may create misleading Ukrainian letter sequences across unit boundaries.

## Row-level review queue (not confirmed errors)

| Entry | Current target | Question for review |
|---|---|---|
| `의견란` | `ий|ґйон|нан` | Is `ий` the most readable Ukrainian approximation of the sourced `ɰiː`, and how should length be handled? |
| `툇마루` | `твен|ма|ру` | Does `ве` provide the preferred practical approximation of `ø` for Ukrainian readers? |
| `뒷윷` | `твін|ньут` | Is the chosen `y → ві` approximation readable when followed by another syllable beginning with н? |
| `밤윷` | `пам|ньут` | Should the IPA length mark remain absent from the practical spelling by policy? |
| `송별연` | `сон|бйо|рйон` | Is the treatment of /ŋ/ and /ɾj/ transparent to a Ukrainian reader without misleading word-like segmentation? |
| `3·1절` | `са|міл|чол` | Validate joined form `самілчол` against the spoken Korean surface, especially the fortis affricate approximation. |
| `콧등` | `ко|тин` | The target intentionally neutralizes aspiration/fortisness; test whether this is acceptable for the intended practical use. |
| `깃발` | `кі|пал` | Same contrast-loss question for fortis /p͈/; not a proven row-specific error. |
| `서울역` | `со|ул|лйок` | Check the adjacent liquid rendering and joined-form readability. |
| `의` / `ㅢ` contexts | varies | Do not assign one fixed Ukrainian output; retain context-sensitive handling and add more contrastive examples. |

## Optional product-research protocol (not an acceptance gate)

1. **Freeze the current outputs as a baseline.** Keep the source-backed Korean surface form and IPA separate from the Ukrainian candidate.
2. **Build contrast sets, not isolated words.** Include plain/aspirated/fortis onsets; /ʌ/ vs /o/; /ɯ/ vs /u/; /ø/ and /y/; /ŋ/ vs /n/; onset /ɾ/ vs coda /l/; and short/long vowels where the normative source marks length.
3. **Optional Ukrainian-reader usability study.** If the project later wants reader-comprehension evidence, compare candidate renderings and audio without showing IPA first. This is optional product research, not a prerequisite for implementation or internal acceptance.
4. **Optional source-audio study controls.** If an audio-based usability study is conducted, confirm recordings match the intended source form and control dialect and speech rate.
5. **Record decisions with evidence.** Every changed mapping should cite the tested contrast, not just intuition. Store alternatives and a rationale; keep a versioned record of rejected candidates.
6. **Separate metrics.** Track source reliability, Korean surface-form confidence, IPA-analysis confidence, and Ukrainian-target confidence separately. A high-confidence Korean source must not imply a high-confidence Ukrainian target.
7. **Do not optimize only for reversibility.** This is practical phonetic transcription, not transliteration. Evaluate perceptual fidelity and Ukrainian readability explicitly; report trade-offs.

## Current conclusion

The review has found **system-level design choices** that may benefit from optional product research; they are not software acceptance blockers. Continue internal engineering using explicit mapping policy, source provenance, regression fixtures, Python/Browser parity and fail-closed behavior. Do not bulk-edit mappings without evidence; a reader study is optional and not a condition for project progress.

## Sources and project artifacts

- [NIKL Standard Pronunciation Rules](https://www.korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002) — authoritative Korean standard pronunciation baseline; it does not validate Ukrainian renderings.
- `data/korean/canonical_correspondence.csv` — current project-selected correspondence decisions and documented trade-offs.
- `data/korean/lexical_pronunciations.csv` — source-backed lexical readings and provisional Ukrainian targets.
- [Project README and limitations](../README.md) — describes the pipeline and explicitly states that Ukrainian correspondences are model decisions, not an official national standard.


## Status correction — 2026-12-08 (supersedes the earlier acceptance framing)

This document records the project's internal target-layer analysis and design decisions. It is not presented as an independent review. **Independent expert review and a blind reader study are not project acceptance prerequisites or blockers.** The project proceeds using its own source-provenance registry, explicit mapping statuses, internally reproducible corpus and regression tests, fail-closed behavior, Python/Browser parity, repeatable benchmarks and CI evidence.

The recovered 24-form input manifest is hash-verified, but all 24 cases have no IPA gold labels and no Ukrainian gold labels. The historical baseline diagnostic produced 1/24 Narrow v36 research candidates. After the first 13 target correspondences, the exact PR diagnostic produced 15/24 (run [48140791741](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48140791741), artifact [16204830903](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48140791741/artifacts/16204830903)). A further four IPA correspondences and the direct `x → х` mapping were added; the 46-row registry's Strict holdout diagnostic completed: Narrow v36 Strict produces 19/24 candidates (run [48143198040](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48143198040), artifact [16206048292](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48143198040/artifacts/16206048292)). The paired Strict/Soft holdout then completed on the same 46-row registry: Native Soft 24/24 and Narrow v36 Soft 24/24 candidates, with one low-confidence fallback form each (run [48146350635](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48146350635), artifact [16208925538](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48146350635/artifacts/16208925538)). Strict still leaves five forms unresolved; Soft candidates are not accepted output. These are candidate-availability figures, not accuracy scores.

Internal reproduction covers 740 canonical lexical rows and 58 alternate readings; override provenance checks cover 53 paths (47 model-selected, 6 provisional). Provisional mappings remain fail-closed by default. Remaining work is exact-head System Verify, Python/Browser test-matrix completion for the latest mapping/test commit, and generated-artifact checks. The paired Soft diagnostic is verified: it exposes candidates for all five Strict-unresolved forms without changing their Strict status or promoting them to accepted output. A versioned IPA/Ukrainian gold set is required only to claim measured target accuracy; it is not a condition for continuing implementation.


### Ukrainian phonetic inventory coverage — 2026-12-08

The target registry and Python/Browser regression suites now explicitly cover Ukrainian affricates and consonant contrasts: `t͡s → ц`, `d͡z → дз`, `t͡ʃ → ч`, `d͡ʒ → дж`, and `ɦ → г`. Existing exact distinctions are also asserted: `ɡ → ґ` and `x → х`. Tied affricates are consumed as one IPA token and emit one Ukrainian target grapheme unit (including digraphs `дз` and `дж`); untied stop-plus-fricative sequences are not inferred to be affricates. The source-side Korean `h → г` remains a documented approximation because [h] is voiceless while Ukrainian [ɦ] is voiced; Narrow `d͡ʑ → дж` is likewise an explicit practical approximation, not a phonetic identity. The five new target-inventory overrides bring the registry to 51 rows (45 model-selected, 6 provisional). Their exact-head tests and generated-data check are queued in CI runs [48168833109](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168833109) and [48168832820](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48168832820); no pass is claimed until completion.


### Postalveolar sibilant completion — 2026-12-08

Added explicit `/ʃ/ → ш` and `/ʒ/ → ж` target-inventory mappings and paired Python/Browser tests. These remain distinct IPA units from Korean narrow `/ɕ/ → ш` and affricate `/d͡ʒ/ → дж`, even when a practical target may share or resemble an output grapheme. The override registry now contains 53 unique rows (47 model-selected, 6 provisional), with 93 generated Browser mappings; all 53 overrides structurally match the generated projection and there are no duplicate IPA keys or mapping IDs. Exact-head CI on the new code/test head `ecf63847b38a9aaf56758c089c50a58afcc4a9b8` / PR descendant `860fb34b042b091b6479dcb9940b35e2a390a098` is queued: System Verify [48169743757](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48169743757), tests [48169744007](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48169744007), Browser G2P [48169744231](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48169744231), and holdout manifest integrity [48169743985](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48169743985). No new-head pass is claimed yet.


### Exact-head completion check — 2026-12-09

- **Current implementation head checked:** `33ed9ca77c3534c79c95a9c300583ffdf695ecaa` on `feat/ipa-research-target-adapter-2026-12-08`, PR [#553](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/553), based on `main` `3d13c49467bfee7d351e53bdddb73757fd24d5e4`. The branch is 123 commits ahead and 0 behind its base. PR remains Draft/Open; no merge or release was performed.
- **Target registry:** 53 unique overrides (47 model-selected, 6 provisional); generated Browser projection contains 93 mappings. The 53 override rows structurally match the generated projection; the generator's `--check` is exercised by Python regression. Provisional `ç → хь` and `ɸʷ → ф` remain candidate-only.
- **Ukrainian phonetic contrasts covered in Python and Browser:** `t͡s → ц`, `d͡z → дз`, `t͡ʃ → ч`, `d͡ʒ → дж`, `ʃ → ш`, `ʒ → ж`, `ɦ → г`, `ɡ → ґ`, `x → х`. Tied affricates are single IPA tokens and `дз/дж` are emitted as single target grapheme units; untied `d.z` is not inferred to be `d͡z`. Korean `h → г` remains a separately documented practical approximation, not an assertion that [h] and [ɦ] are identical. Narrow `d͡ʑ → дж` is likewise kept distinct from /d͡ʒ/ in IPA provenance.
- **Exact-head verification on the 53-row implementation head:** [System Verify 48171047376](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48171047376) SUCCESS — full `python -m pytest -q` on Python 3.12, browser regression and build, clean wheel installation; official NIKL metadata-only inventory was skipped by its path condition. [Test matrix 48171047104](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48171047104) SUCCESS — Python 3.11/3.12/3.13, Browser tests/build, clean wheel install and teacher-corpus audit. [Browser G2P 48171047214](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48171047214), [holdout integrity and candidate diagnostic 48171047360](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48171047360), and [master/research artifacts 48171047388](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48171047388) SUCCESS. System Verify's Browser job includes `npm run audit:source-rights` and `npm run build`; both passed.
- **Still running at this audit snapshot:** multi-engine IPA diagnostic [48171047124](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48171047124), in its open Korean benchmark matrix step. This is a supplementary IPA-engine benchmark, not a blocker for the target renderer regression; do not report it as passed until it completes.
- **Evidence boundary:** the recovered 24-form target holdout has no IPA gold and no Ukrainian target gold. Candidate availability and passing mapping tests establish deterministic software behavior and coverage, not target accuracy. No independent expert review is required by the current project acceptance contract. A versioned gold-labelled Ukrainian target set remains required before any measured target-accuracy claim.
- **Local execution:** no local checkout/test run is claimed in this connector-only environment; previous clone attempt was blocked by GitHub DNS resolution. CI is the verification source for this commit.
- **Task ledger:** `DONE_VERIFIED` — 53-row registry, generated projection parity, Python/Browser regressions, punctuation/display formatting, candidate-only fail-closed behavior, Python version matrix, clean wheel, source-rights gate and holdout integrity. `PARTIAL` — research candidate availability is implemented, but accepted Narrow v36 Ukrainian output remains intentionally unavailable. `BLOCKED` — measured target accuracy, pending versioned IPA/Ukrainian gold labels; supplementary multi-engine workflow was still running at the time of this snapshot. `DEFERRED` — merge and release; PR remains draft/open.


### Final benchmark reconciliation — 2026-12-09

- The supplementary multi-engine workflow previously listed as pending has now completed successfully on implementation commit `33ed9ca77c3534c79c95a9c300583ffdf695ecaa`: [run 48171047124](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48171047124). Its sole required job passed all 27 steps, including pinned external-engine installation and license checks, UGTPHON (275 rows) and SIGMORPHON (1,000 rows) validation, benchmark adapter tests, holdout-overlap audit, paired standard/Extended IPA benchmark, multi-engine comparison, per-fragment mismatch ledger, Browser Kozak Kim and Native/Browser parity checks, open Korean benchmark matrix, six-corpus Narrow v36 scoring, five symmetric normalization matrices (11 engines × 6 tracks), aggregate summary, and artifact upload.
- The implementation-bearing tree is unchanged between `33ed9ca...` and final PR head `5342e90bbae95ed25147ab6078e8d63187b21b73`; the two later commits modify documentation only. Thus the full benchmark success applies to the same implementation code.
- A redundant PR-triggered rerun on the documentation-only final head, [run 48173751248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48173751248), is still in progress at this snapshot, currently installing dependencies. It is not a code-failure signal; report it as an in-progress duplicate until GitHub reports a terminal result. Do not block acceptance of the unchanged implementation on that redundant run.
- Final-head core verification remains green: [System Verify 48173734023](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48173734023) and [Master table/research corpus artifacts 48173734046](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48173734046) both SUCCESS.
- Updated ledger: `DONE_VERIFIED` — target inventory and generated projection, Ukrainian consonant/affricate distinctions, Python/Browser parity, presentation formatting, fail-closed provisional candidates, core CI, multi-engine benchmark and benchmark artifacts. `PARTIAL` — Narrow v36 Ukrainian output remains a research candidate, not an accepted production result. `BLOCKED` — measured Ukrainian target accuracy remains unsupported until versioned IPA and Ukrainian gold labels exist; this is an evidence limitation, not an implementation or CI failure. `DEFERRED` — PR merge and release were not performed.
- Final PR head at this record: `9eaa5c79fd9fbd9458ffe1b6d7bf1247a54dc011` on `feat/ipa-research-target-adapter-2026-12-08`; PR #553 remains Draft/Open.


### Final documentation-head reconciliation — 2026-12-09

The final audit update is commit `9eaa5c79fd9fbd9458ffe1b6d7bf1247a54dc011`. GitHub compare confirms the three commits after the benchmarked implementation head `33ed9ca77c3534c79c95a9c300583ffdf695ecaa` change only `docs/ukrainian-target-layer.md` and `docs/ukrainian-target-review-2026-10-10.md`; no runtime, data, test, or workflow implementation files changed. The final audit commit itself has no new PR workflow run because it is documentation-only. The exact implementation tree is therefore covered by successful core verification [48173734023](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48173734023) and successful complete multi-engine benchmark [48171047124](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48171047124). The duplicate benchmark [48173751248](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48173751248) was still in progress at the last poll (dependency/license checkout step); it is not needed to establish implementation verification because the implementation tree is identical to the successful benchmarked head.


### Public website integration — 2026-12-09

- The public research selector now sends the **Narrow v36 typed IPA layer itself** (profile ID, version, level and status) to `ipaResearchTargetCandidateForProfile()`. It never substitutes Native IPA or Native Ukrainian output for Narrow.
- Narrow Strict and Soft now display the resulting ClippyFirst Ukrainian transcription in the primary Ukrainian result card. The separate candidate/unconfirmed switch is hidden for this profile; the result can be copied through the ordinary Ukrainian copy action.
- Soft fallback fragments remain visible as a low-confidence status note beside the Ukrainian result. Unknown IPA, diagnostic-only IPA, and source-unresolved Strict output continue to fail closed. Provisional Ukrainian mappings remain explicitly disclosed.
- The browser adapter now accepts the two actual Narrow Soft layer statuses, `soft-maximum-coverage` and `provisional-soft-orthographic-fallback`, while keeping the output research-profile typed and candidate-only at the internal adapter boundary.
- Updated `index.html`, `system.html`, `README.md`, the selector UI contract tests, adapter tests, and `scripts/smoke-live-pages-browser.mjs`. The live smoke covers Narrow Strict with `가` and Narrow Soft fallback with `긁고`.
- The existing `.github/workflows/deploy-pages.yml` deploys automatically on push to `main`; it runs the Python suite, browser tests/build, uploads the Pages artifact, deploys both public pages, and executes live HTTP plus Chromium smoke tests.
- Local execution was attempted via a shallow Git clone but GitHub DNS resolution failed (`Could not resolve host: github.com`). No local test result is claimed; exact-head GitHub Actions are the verification gate before merge.
- Acceptance boundary: this is the project's own Ukrainian transcription system. Independent Ukrainian review is not a prerequisite for publishing it. Missing Ukrainian gold labels limit numeric accuracy claims only; they do not block showing the project's rule-based output.
