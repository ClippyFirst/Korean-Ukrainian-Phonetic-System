# IPA-first Ukrainian target consistency audit — 2026-10-11

## Question and scope

Does every Ukrainian syllable stored in the curated Korean lexical layer reproduce exactly from its aligned IPA syllable under the project's declared IPA → Ukrainian mapping?

This audit checks **pipeline consistency**, not whether the source IPA or Ukrainian approximation is linguistically ideal. The official Korean standard governs Korean pronunciation, not Ukrainian transcription. Target choices therefore remain project-level mappings and retain their existing confidence/status labels.

## Method

- Read the complete `data/korean/lexical_pronunciations.csv` corpus at the branch head.
- Independently apply the declared longest-match IPA → Ukrainian token table to each `ipa_syllables` segment, stripping vowel-length marks in the same way as the runtime mapper.
- Compare each computed segment to the corresponding `target_syllables` segment.
- Repeat the comparison for every stored alternate reading using `alternate_ipa_syllables` and `alternate_target_syllables`.
- Add a regression test with an independent test-side mapping oracle so future lexical edits cannot silently make the target disagree with the IPA layer.

## Results

| Measure | Result |
|---|---:|
| Primary lexical rows checked | 637 |
| Alternate readings checked | 44 |
| Primary IPA/target segment mismatches | 0 |
| Alternate IPA/target segment mismatches | 0 |
| Unmapped IPA segments | 0 |

The test is recorded in `tests/model-wide-target-consistency.test.mjs` as **“all lexical Ukrainian targets are mechanically reproducible from their IPA, including variants”**.

## Interpretation and limitations

- The zero-mismatch result supports the architectural invariant that stored Ukrainian targets are reproducible from the IPA layer; it does not independently validate each Korean surface pronunciation against NIKL.
- It does not prove that the project's Ukrainian approximation is the only valid or best Ukrainian rendering. These mappings are not prescribed by the Korean standard and must remain labelled according to the row's existing target status.
- The test oracle intentionally duplicates the declared mapping table. If the production IPA mapper changes, the oracle should be reviewed and updated explicitly rather than automatically importing implementation details that could make the test tautological.
- The 637-row count is a snapshot. When rows are intentionally added or removed, update the snapshot assertion after reviewing the corpus delta.


## Normative coverage follow-up

A comparison against the official examples quoted in NIKL's §12 guidance found that the coda-plus-ㅎ aspiration example **각하[가카]** was missing from the curated lexical corpus, although the related examples were already present. Added it as a source-backed row with IPA `ka|kʰa`, a provisional Ukrainian target, and a regression assertion. This closes the inventory gap for that enumerated example; it does not imply complete coverage of every productive coda–ㅎ combination.

Official NIKL references:
- [Standard Pronunciation Rule §12, official examples](https://www.korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002)
- [NIKL explanation of §12 and coda + ㅎ aspiration](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&qna_seq=303702)


## Normative coverage follow-up — §23 fortition examples

The §23 list in the official *표준 발음법* was checked against the lexical inventory. Five of its twenty enumerated examples were already represented; the other fifteen were missing as exact lexical rows. Added source-backed rows for:

- 국밥 [국빱]
- 깎다 [깍따]
- 삯돈 [삭똔]
- 닭장 [닥짱]
- 칡범 [칙뻠]
- 뻗대다 [뻗때다]
- 옷고름 [옫꼬름]
- 꽂고 [꼳꼬]
- 꽃다발 [꼳따발]
- 솥전 [솓쩐]
- 곱돌 [곱똘]
- 덮개 [덥깨]
- 옆집 [엽찝]
- 넓죽하다 [넙쭈카다]
- 읊조리다 [읍쪼리다]

The new regression pins all twenty enumerated §23 examples, checks the source-backed Korean surface form and stored IPA, and asserts that the Ukrainian result is generated from IPA. The Korean surface readings are sourced to the official NIKL standard; IPA is the project's broad phonetic rendering, and every Ukrainian target remains marked **provisional**.

This closes the inventory gap for the standard's enumerated §23 examples only. It does not establish exhaustive coverage of every productive fortition environment or every lexical exception.

Official source: [NIKL *표준 발음법*](https://www.korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002).


## Surface-only lexical path coverage — 2026-10-21

The lexical inventory contains seven rows marked `surface-only`: `신라`, `밟는`, `읊다`, `읊고`, `앞문`, `희망`, and `독립문`. These rows intentionally preserve a source-backed Korean surface form and broad IPA while the Ukrainian target is still produced by the IPA mapping layer.

Added a model-wide regression that enumerates every current `surface-only` row and checks source/surface/IPA/target syllable alignment, the exact runtime surface and IPA, target equality with the IPA-derived stored mapping, and absence of unresolved issues. This closes a test-coverage gap in the previous model-wide consistency suite, which explicitly excluded `surface-only` rows. Exact-head CI passed **1,073/1,073 Node tests**, Vite build and Python regression/data-integrity tests: [CI run](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/39672160451).

This verifies the implementation boundary and internal data consistency only. It does **not** independently validate the IPA forms or establish the optimality of Ukrainian target choices. The seven rows and their evidence statuses remain subject to the existing source audit.


## IPA feature trace: vowel-length handling — 2026-10-22

- The IPA-to-Ukrainian adapter intentionally does not add a length mark to Ukrainian practical spelling, but the previous trace implementation removed `ː` before tokenization and did not expose that target-layer decision in the token trace.
- Updated `src/app/engine_ipa.js` so `traceIpaMapping` retains a structured feature record for every `ː` marker (`handling=omitted-from-ukrainian-target`, source offset, and an explicit Ukrainian explanation). The original IPA string remains unchanged and visible; Ukrainian output remains unchanged. The browser trace now renders the explanation alongside token mappings.
- Added regression tests proving the length marker is accounted for, target output is unchanged, and the UI displays the feature handling. The test uses a clearly labelled generic IPA sentinel; it does not add or claim any Korean IPA gold.
- Acceptance: verify the PR-head Node suite/build and Python regression suite. This is a transparency/traceability improvement, not a linguistic validation of Korean vowel length or of the target mapping. The independent 0/20 IPA-gold and Ukrainian-target review blockers remain unchanged.


## Python runtime IPA-boundary correction — 2026-10-22

The earlier 637-row model-wide consistency check compared stored IPA and Ukrainian target fields against the browser's declared IPA mapping; it did not prove that the native Python API actually consumed the adapter output at runtime. A subsequent call-graph review found that `transliterate_korean()` ran `map_ipa_to_ukrainian()` but then overwrote the resulting orthography with `target_syllables` from the lexical CSV. This was a real Python-only bypass of the IPA boundary.

The bypass is removed in PR #224. Stored lexical Ukrainian forms are now exposed as `lexical_target_reference` with their original status and a comparison state; they do not change `ukrainian_orthography`. When the separate `ClippyFirst/Ukrainian-Phonetic-Inventory` package (expected version 0.8.0) is unavailable, the native Python engine returns unresolved target output instead of silently using the lexical reference. No second copy of the Ukrainian inventory was added.

Verification at final tested PR head `e5cc237075ce82b3d7e473a2de3dc352a186caef`: **1,136/1,136 Node tests passed**, Vite build passed, Python 3.11/3.12/3.13 passed, optional g2pK integration passed on Python 3.11/3.12, and master-table/corpus artifact checks passed. The change was merged as `aa2e9d17efc4c45686166d2a6950d2d8f309f457`. The post-merge Pages workflow has passed browser tests/build and Python validation; its final deploy job was queued when this checkpoint was written. This correction enforces the architecture boundary; it does not establish independent IPA gold or validate the Ukrainian target model.

### Follow-up: do not select an unmapped feature-nearest target — 2026-10-22

A further review of the Python target adapter found a second, adjacent risk: its candidate list includes target inventory phonemes with mapping_status=unmapped. Feature distance alone is not evidence for an IPA-to-Ukrainian correspondence, and an unmapped row could otherwise win the heuristic ranking.

- _select_target() now selects only candidates with an explicit mapping_id and a renderable target grapheme. It preserves ranking among licensed candidates; if a segment has no licensed candidate, the whole target remains unresolved.
- Added regressions for skipping an unmapped feature-nearest candidate in favor of the next mapped candidate, and returning unresolved when all candidates lack an explicit mapping.
- Lexical-target tests now treat stored Ukrainian strings as audit references only. Minimal CI intentionally does not install the external UPI package; there, expected behavior is ukrainian_orthography=null, target_status=unresolved, and lexical_target_comparison=unavailable_without_ipa_target, not a lexical fallback.
- This is a stricter evidence gate, not a claim that heuristic ranking is linguistically validated. Mapping rows with explicit IDs still need target-language review; independent broad-IPA gold and Ukrainian-target adjudication remain open.


### Exact-head correctness hardening — 2026-10-25

**Code under verification:** `b55df50cbc806497055c81cd29d309dc849ff9b2` on `fix/clippyfirst-core-ipa-target-2026-10-24`.

This pass closes a user-facing correctness gap: a `provisional` IPA→Ukrainian correspondence is no longer exposed as accepted `ukrainian` output. The Python renderer returns `ukrainian_orthography: null` plus a separate `candidate_orthography`; the browser native engine and practical g2pK adapter now withhold the complete accepted result if a provisional target occurs, retain a full `candidate_ukrainian`, label the candidate in the UI, and copy the candidate rather than an empty result. This applies to multiword input as well as single tokens. Korean phonology status remains separate from target-layer status; a target-layer uncertainty does not falsely relabel resolved IPA as unresolved Korean phonology.

Regression updates explicitly distinguish accepted orthography from candidate text and verify the IPA adapter reproduces candidate mappings in research opt-in mode. Verification on code head `b55df50cbc806497055c81cd29d309dc849ff9b2`:
- System verification: pass — [40183597497](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183597497); Python regression/data integrity and browser regression/build passed.
- Browser G2P: pass — [40183601946](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601946).
- Dedicated tests: pass — [40183601969](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601969): 1,220/1,220 web tests; Python 3.11, 3.12, 3.13 and wheel installation passed.
- Master table/research artifacts [40183601984](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601984), optional g2pK [40183601959](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601959), paired native/g2pK diagnostic [40183601967](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601967), UGTPHON diagnostic [40183601986](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601986), multi-engine diagnostic benchmark [40183601966](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601966), and morphology adapters [40183601968](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183601968): all passed.
- Official live NIKL inventory remains **skipped**, not passed. This is an external-access/source-verification blocker.
- No independent Korean IPA gold or independent Ukrainian target gold was used. These software tests establish deterministic implementation behavior and parity, not linguistic accuracy.
- The original ordered source manifest for the 24-form holdout is still unverified; the reconstructed fixture remains quarantined and must not be described as restored from the original source.

Readiness: **software-verified research prototype; not release-ready** until source provenance and independent linguistic/target adjudication gates are closed.


### Final source-head acceptance update — 2026-10-25

The phrase-level fail-closed regression was added and verified on source/test commit `4686fd7119fe85043c4e6b32199188bd23487a1c`. The dedicated suite passed **1,221/1,221 browser tests**, Python 3.11/3.12/3.13, and clean wheel installation ([tests 40183919607](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919607)). System verification passed ([40183915965](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183915965)); browser G2P ([40183919654](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919654)), optional g2pK ([40183919624](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919624)), generated master table/research artifacts ([40183919655](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919655)), paired native/g2pK ([40183919614](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919614)), external UGTPHON ([40183919696](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919696)), multi-engine IPA diagnostic benchmark ([40183919643](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919643)), and morphology adapter smoke ([40183919637](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/40183919637)) also passed. Official live NIKL inventory was skipped, so source-level acceptance remains open.

A subsequent documentation-only commit records this status; it does not change the implementation tested above. The repository remains a software-verified **partial research prototype**, not release-ready. Original 24-form manifest provenance, independent Korean IPA adjudication, independent Ukrainian target gold, and authorized live NIKL access remain acceptance blockers.


## Runtime hardening follow-up — 2026-10-25

The browser's public `ipaTargetForSource` adapter now uses `text: null` for unavailable output and withholds all partial syllable strings and partial mapping traces when any IPA segment is unknown or the source/IPA alignment fails. Empty IPA is reported as `empty_ipa`. Regression coverage includes unknown IPA, empty IPA, alignment mismatch, and provisional candidate-only mappings. This is a software-contract improvement, not new evidence for linguistic accuracy; exact-head CI status is tracked in the master handoff.


## Follow-up audit entry — 2026-10-29: Korean aspiration and fortis target rendering

The IPA-first target layer now renders aspirated onsets with an apostrophe and preserves fortis doubling in Ukrainian practical orthography. The explicit palatalized fortis-sibilant override `ɕ͈ → шш` follows the same no-collapse project convention. The `kʰjʌ → к'хьо` mapping remains **provisional**; strict mode must not promote it to accepted orthography.

Verification on code head `08dd78de7efee0988b6fa1195b871425f988634f`: browser suite **1,305/1,305 passed**, Python 3.11–3.13 passed, wheel installation passed, and generated master-table/research artifacts plus system verification passed. The live Pages deployment was not yet verified at this head. These are implementation and regression results, not independent phonetic or Ukrainian-target adjudication. Source/rights review and independent target gold remain separate acceptance gates; repository-wide readiness remains a research-ready partial prototype, not release-ready.


## Follow-up audit entry — 2026-12-09: Narrow v36 profile inventory vs target-map coverage

The 2026-10-11 audit above verifies deterministic reproduction for the then-curated lexical pronunciation rows. It does **not** prove that every selected phone and quality-marked sequence in the later partial Narrow v36 profile has a Ukrainian target mapping.

A repository-derived review is recorded in [Narrow v36 IPA → Ukrainian practical correspondence table](NARROW-V36-IPA-UKRAINIAN-CORRESPONDENCE-2026-12-09.md). It separates selected profile output from optional candidates and from the generic parser inventory. Selected gaps include [ʝ], [ɣ], [β], [ø̞], and several quality-marked glide-vowel sequences; provisional [ç], [ɸʷ], and [ɰi] remain default-blocked. Selected [ʎ] and [ɰi] also expose parser-inventory parity gaps.

**Status: PARTIAL.** Existing lexical consistency results remain valid for their tested corpus snapshot. They must not be generalized to complete Narrow v36 target coverage. The correct runtime behavior for unresolved phones remains fail-closed. This is an authored Ukrainian adaptation; independent target gold labels are not required for publication, but quantitative accuracy claims would require an appropriate evaluation dataset.


**2026-12-09 adjudication follow-up:** the previously open target-choice questions have now been resolved as authored defaults in §3.3 of [the Narrow v36 correspondence report](NARROW-V36-IPA-UKRAINIAN-CORRESPONDENCE-2026-12-09.md), with worked Ukrainian examples and explicit feature-loss notes. This closes the research-decision TODO, not the runtime coverage gap. **Status remains PARTIAL** until those decisions are implemented in the Python/Browser adapters with preserved IPA metadata and parity tests. No runtime output is changed by the research PR.


## 2026-12-09 Narrow v36 profile-isolated adapter follow-up

**Implementation:** PR [#556](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/pull/556), branch `feat/narrow-v36-ukrainian-target-adapter-2026-12-09`. This supersedes the preceding Narrow v36 coverage note: the previous audit correctly identified missing rows before runtime integration; the profile-specific registry now supplies explicit target rows for selected phones and optional candidates.

- **DONE_VERIFIED — selected Narrow v36 phone coverage authored:** all selected inventory items have either an existing shared/default mapping or an explicit Narrow-only override. The Narrow-specific registry has 104 keys: 77 model-selected rows (including 48 soft-consonant + vowel sequence spellings) and 27 provisional candidate rows.
- **DONE_VERIFIED — profile boundary:** only profile id `clippyfirst-korean-narrow-contextual-allophones-v36` activates the Narrow override registry. Native and unprofiled mapping results remain on the existing tables; tests assert representative unchanged outputs.
- **DONE_VERIFIED — feature provenance:** IPA source sequence, diacritics, tie bars, aspiration, fortisness, and source sequence trace are retained. Ukrainian spelling neutralizes distinctions only as described in each mapping note.
- **TODO — exact-head verification:** CI on the final PR head must pass Python, Browser, generated projection, source registry/rights, clean wheel and build checks. Earlier run failures were stale assertions for old Narrow spellings and are updated; no subsequent result is assumed until the exact-head workflow completes.

This is an authored practical Ukrainian adaptation, not a claim that every target is an exact Ukrainian phoneme. The status “model-selected” means the project has selected a documented nearest spelling; it is not an independent gold label. Optional IPA alternatives remain provisional and are not promoted to selected source phones.


### Static source/projection reconciliation (2026-12-09)

- Narrow registry: 104 unique IPA keys; 76 `model-selected`, 27 `provisional`; no duplicate source keys.
- Generated Browser projection: 103 rows and field-by-field match to the CSV for mapping id, source IPA, target, status, source reference and notes.
- Shared/default target data: 93 `IPA_TARGET_MAPPINGS` and the conflict table are identical to the default-branch generated data; the Native/default mapping set was not rewritten.
- Selected Narrow inventory: 57 selected IPA phones/sequences checked against the Narrow override plus shared/default map; no selected item was missing.
- Source registry: S087–S094 are present and source IDs remain unique.
- Runtime test workflows are still queued; these static reconciliations do not substitute for Python/Browser CI.


### Exact code-head CI outcomes — code/test head a04347387d6e0fcca789b847938c104ab454ccce

- **PASS — clean wheel installation** (Verify run 48261164468): wheel built and the clean installation verified IPA target data plus the Narrow v36 profile.
- **PASS — editorial browser visual review** (run 48261164227): production preview built, desktop/tablet/mobile capture and responsive review completed successfully.
- **PASS — master table and research corpus artifacts** (run 48261164696): corpus generation completed successfully.
- **PASS — paired UGTPHON/SIGMORPHON Narrow Exact/CER diagnostic** (run 48261164311). This is an upstream IPA-engine diagnostic, not a Ukrainian target-accuracy claim.
- **QUEUED — Python regression and data integrity** (Verify run 48261164468), **Browser regression tests and build** (same run), and the multi-version **tests** workflow (run 48261164779). They have not yet reported a result.
- **SKIPPED — official NIKL inventory** in Verify, due to the workflow path filter; no metadata-only inventory task was required by this change.

Do not mark the implementation fully verified or merge while Python and Browser regression jobs remain queued. No local test pass is claimed.


### CI retry after regression-test corrections — code/test head 9a80603e325152ee93869363476ddc1320d1337c

- The prior Verify run 48261164468 **failed** Python regression on three test assertions: the expected Narrow candidate still said `к'хьо` instead of the new provisional `кйо`, and two assertions read `status` instead of the trace contract field `mapping_status`. Those assertions were corrected.
- The prior Browser regression in the same run **failed** on stale contract assertions: the old “Достовірний варіант недоступний” and `target_compatible=false` expectations, plus the old `к'хьо` candidate. The smoke and design contract tests now assert the current Ukrainian target label, inline candidate state, and `кйо` result.
- **QUEUED retry:** Verify 48262137206, multi-version tests 48262137207, Editorial visual review 48262137191. These have not reported outcomes yet.
- Previous PASS results remain: clean wheel, editorial visual review on the prior test contract, master table generation, and paired upstream IPA diagnostic. They do not substitute for the pending retry.


### Final required Verify and editorial checks — code/test head f67cbbcf4bb3ec63d0ad5e0f13c1f44385ade5d7

- **PASS — clean wheel installation** (Verify run 48262867727): package built and installed; Narrow v36 IPA target data/profile available.
- **PASS — Python regression and data integrity** (Verify run 48262867727): full Python regression and data integrity step succeeded, including all Narrow mapping rows, selected inventory coverage, provisional candidate statuses, exact inherited mappings, and default-profile isolation.
- **PASS — Browser regression tests and build** (Verify run 48262867727): browser tests, source redistribution rights gate, public-page build and generated-page verification all succeeded.
- **PASS — editorial visual review** (run 48262867722): desktop/tablet/mobile preview and review succeeded.
- **PASS — master table and research corpus artifacts** (run 48262867670): corpus generation succeeded.
- **SKIPPED — official NIKL metadata-only inventory** in Verify, by path filter; not required by this change.
- **PASS — multi-version Python matrix** (run 48262627067, earlier test commit): wheel-install, Python 3.11, Python 3.12, Python 3.13, and teacher-corpus audit passed. Its **web** job failed only on the stale assertion `/Нarrow target output is the primary result/` in deploy-pages-smoke-contract; this assertion was corrected to the actual `низьковпевнені fallback` contract. The final Verify Browser regression/build on code/test head f67 passed, covering the corrected suite.
- **NOT REQUIRED — source IPA benchmark reruns**: this change does not modify Korean IPA generation; prior paired diagnostic passed, and target mapping accuracy is not inferred from source-engine CER.

The required implementation gates are green. Keep the multi-version matrix result visible as pending rather than claiming it passed.


### Narrow v36 aspiration notation follow-up — 2026-12-09

- **Implementation:** Narrow-only IPA target overrides mark aspirated selected phones with a post-consonant apostrophe: kʰ→к', tʰ→т', pʰ→п', t͡ɕʰ→ч', sʰ→с'; ɕʰ→с'ь preserves the palatalized target approximation. Optional ʃʰ remains provisional as ш'. Aspirated sequence outputs include ч'а and с'і. Registry: 104 rows (77 model-selected, 27 provisional).
- **Scope:** Native/default mappings are unchanged; shared canonical aspiration conventions remain intact. IPA/trace retains source modifiers.
- **Acceptance:** generated projection must match the CSV; Python and Browser tests must verify selected and provisional aspirated forms, and exact-head Verify must pass. No target accuracy claim is added.

- **Code/test head:** `dcf7d8fdbb400a92ee1313b143ba8864c09d509d` on `feat/narrow-v36-ukrainian-target-adapter-2026-12-09` (PR #556).
- **Exact-head CI:** Verify run [48294242665](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48294242665) and multi-version tests run [48294242801](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48294242801) were queued at the latest poll; do not mark the change DONE_VERIFIED until Python, Browser and clean-wheel jobs finish. Master/research corpus artifact run [48294242522](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48294242522) passed. Editorial visual review [48294242664](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48294242664) was in progress.
- **Local execution:** not run; the prior container could not resolve `github.com`. Static CSV/generated-projection reconciliation was performed through repository contents: 104/104 rows, 77 selected, 27 provisional, zero field mismatches.


### Superseding exact-head verification — Narrow aspiration marker

- **Verified code/test head:** `c8e9d18afa1ab696df59b52d6481b91fbf545322` (PR #556; branch `feat/narrow-v36-ukrainian-target-adapter-2026-12-09`).
- **PASS — Verify:** [run 48304905343](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48304905343): clean wheel installation, Python regression/data integrity, Browser regression/build. Official NIKL metadata-only inventory was skipped by path filter.
- **PASS — multi-version tests:** [run 48304905184](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48304905184): Python 3.11, 3.12, 3.13, wheel installation, teacher-corpus audit, and web tests.
- **PASS — editorial visual review:** [run 48304905191](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48304905191), desktop/tablet/mobile.
- **PASS — master table/research corpus generation:** [run 48304905215](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48304905215).
- **PASS — paired Narrow IPA Exact/CER diagnostic:** [run 48304905153](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48304905153). This evaluates source IPA, not Ukrainian target accuracy.
- **Resolved failures from prior head:** the earlier Verify and multi-version runs failed on a stale test that treated Narrow-only provisional [ʃʰ] as a shared/default mapping; Browser also expected the old candidate `кйо` instead of the now-required `к'йо`. Tests were corrected to scope [ʃʰ] to Narrow and to assert the apostrophe. All corresponding exact-head checks above pass.
- **Static reconciliation:** 104 unique Narrow rows (77 model-selected, 27 provisional); generated Browser projection matches all CSV fields. Native/default correspondence tables remain unchanged.
- **Local execution:** not run; GitHub-hosted CI is the execution evidence for this connector-only session. No Ukrainian target accuracy claim is made.
