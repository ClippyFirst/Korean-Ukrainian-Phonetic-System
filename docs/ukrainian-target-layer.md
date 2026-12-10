# Ukrainian target layer

## Contract

The intended pipeline is:

`Korean orthography → structural and morphophonological analysis → Korean surface IPA → ClippyFirst IPA correspondence → Ukrainian practical orthography`.

Terminology boundary: this target renderer is not the Korean surface-to-IPA module in src/korean_ukrainian/ipa.py. That upstream module's realize_syllables() function derives broad IPA from an already determined Korean surface Hangul form. The g2pK comparison adapter uses it to convert g2pK's Hangul pronunciation spelling to IPA; the Native path shares the same IPA realization layer. Neither that adapter nor the IPA-to-Ukrainian target renderer should be described as the other.

The production target renderer is `src/korean_ukrainian/ipa_target_renderer.py`. It accepts IPA only; it does not accept Hangul or Jamo as mapping inputs. It reads `data/korean/canonical_correspondence.csv` plus explicit sequence overrides in `data/korean/ipa_target_overrides.csv`, applies longest-match tokenization, and returns a per-segment trace with mapping ID, status, provenance, word/syllable indices and length-marker handling.

**Syllable-dot normalization:** literal IPA syllable separators (`.`) are consumed as alignment metadata and are never emitted in Ukrainian practical orthography. The browser source adapter also omits literal periods copied from the source text while retaining whitespace and other punctuation (for example `!` and `,`). The original IPA string and its syllable boundaries remain intact in the IPA result/trace; this normalization affects only target display text. It does not alter segment mappings, stress, length, tone, aspiration, tie bars or other IPA features.

**Website IPA display:** the public UI applies a separate presentation-only formatter to the primary IPA card, Native phonemic/broad layers, Narrow v36 layer, IPA variants, and per-syllable IPA trace. It removes `.` from displayed/copied IPA strings in both Native and Narrow views. The underlying engine results, extended-IPA object, source IPA, syllable alignment, feature traces and mapping inputs are not mutated. This website formatting rule is not applied to arbitrary prose or to stored/corpus IPA.

## Runtime ownership and optional dependency

The ClippyFirst engine owns the Korean-specific IPA→Ukrainian practical mapping. The separate `ClippyFirst/Ukrainian-Phonetic-Inventory` package (UPI 0.8.0) is optional and is used only for target phoneme/feature metadata and candidate-analysis diagnostics. UPI's feature similarity and heuristic ranking never select the production practical output. Missing UPI therefore makes its diagnostics unavailable, not the IPA-derived target output.

The Python native and G2P adapters share the same target renderer. The unresolved-Korean-phonology gate remains upstream: IPA marked `diagnostic_only_unresolved_pronunciation` is inspectable for research but must not be promoted to accepted Ukrainian orthography. Unknown IPA, conflicting mappings, empty IPA and unmapped sequences fail closed. One explicit exception is the opt-in Browser Super-soft research mode described below: it may construct a typed, low-confidence IPA candidate from the repository's grapheme correspondence table, then pass that IPA through the same IPA→Ukrainian renderer. It is never a silent or accepted pronunciation.

The browser's `src/app/ipa_target_data.js` is a generated projection of these same CSVs, produced by `scripts/generate_ipa_target_data.py`; the Python suite runs the generator with `--check` to detect drift. Browser and Python target traces should agree on target text, mapping IDs and status for the same IPA.

The contract is recorded in `data/correspondence/target_contract.csv`:
- `ukrainian_inventory`: optional external UPI metadata/candidate diagnostics.
- `korean_ipa_to_ukrainian`: local ClippyFirst practical output from canonical correspondences and explicit overrides.

## Mapping status and project decisions

- `model-selected`: the repository contains an explicit mapping decision. It is not a normative Ukrainian standard and is not independently adjudicated gold.
- `provisional`: at least one mapping in the output remains a research hypothesis/review item.
- `unavailable`: input is empty/invalid, an IPA sequence is unmapped, mappings conflict, or the upstream pronunciation is diagnostic-only.

The score type for practical output is `explicit_correspondence_not_probability`. The optional UPI score type is `heuristic_cost`; it is diagnostic and must never be reported as a probability or used as the output authority.

## Verification and scientific limits

The regression suite checks:
- longest-match tokenization and trace/output consistency;
- explicit sequence overrides and mapping provenance;
- retention of source IPA length markers without inventing a Ukrainian length sign;
- fail-closed behavior for unknown or ambiguous IPA;
- reproducibility of the 643 declared lexical rows and 45 declared alternate readings;
- provisional status for `ɰi → ий`, `ø → ве`, `y → ві`, and `kʰjʌ → к'хьо`, including default fail-closed behavior for all four.

The lexical reproduction checks are internal consistency tests: they prove that declared project data reproduces itself, not that the declared Ukrainian forms are independently correct. The current fixture contains 740 canonical lexical rows and 58 alternate readings; these are project-reference reproduction counts, not accuracy scores.

The original frozen 24-form input manifest has now been recovered by its immutable Git blob SHA and its membership/order are checked by `tests/test_target_renderer_holdout_24.py`. This recovery does **not** provide IPA gold or Ukrainian gold: all 24 rows explicitly retain `ipa_gold_status=not_available` and `ukrainian_gold_status=not_available`. NIKL surface-Hangul examples are evidence for Korean readings, not IPA or Ukrainian target labels. The 24 forms can therefore support reproducible candidate-output diagnostics only; they cannot score Ukrainian adaptation accuracy.

## Current evidence classification — 2026-12-08

| Evidence item | Current result | What it establishes | What it does not establish |
|---|---|---|---|
| Canonical lexical reproduction | 740/740 declared rows; 58/58 alternate readings reproduced by the internal test | Deterministic consistency between stored IPA, project mappings and stored target strings | Independent correctness or Ukrainian-reader preference |
| Override registry | 41 unique rows: 37 `model-selected`, 4 `provisional`; local source paths are checked by tests | IDs, statuses and declared provenance paths are structurally traceable | That a model-selected mapping is normatively or phonetically optimal |
| Frozen 24-form input set | Original ordered membership recovered and hash-checked | Reproducible input membership for future diagnostics | IPA gold and Ukrainian gold; both remain absent for all 24 cases |
| Python/Browser parity | Existing shared-fixture parity tests | The two implementations apply the same declared project mapping to the same IPA | Linguistic validity of that mapping |
| External Ukrainian review | Not a project acceptance prerequisite | No dependency on external review is asserted | It is not a software or internal release blocker |

The repository's acceptance path is internal: source provenance, explicit mapping status, reproducible project corpus/tests, fail-closed behavior, Python/Browser parity and exact-head CI. Independent review is not a required gate. A gold-labelled target set is needed only for measured target-accuracy claims, not for continued implementation.

## Remaining gates

1. **DONE_VERIFIED** — recover and verify the original 24-form fixture; preserve exact membership/order and immutable source hash. Gold labels remain absent.
2. **PARTIAL** — reconcile the historical 7 phonology / 17 target blocker report against the recovered exact input list and blocker taxonomy; do not treat a candidate output as gold.
3. **DEFERRED** — independent Korean phonology/IPA adjudication for unresolved cases; NIKL surface Hangul evidence is not automatically IPA gold.
4. **DEFERRED** — independent Ukrainian practical-mapping review on a frozen IPA set. Acceptance criterion: qualified receiving-language reviewers produce documented, independently collected IPA→Ukrainian judgments and disagreements are adjudicated. No such resource/process is currently available.
5. **PARTIAL** — continue rule-exception, morphology, variant and Python/Browser parity audits. Passing CI establishes software consistency, not exhaustive normative coverage.

**Release classification:** internally checked research preview / partial prototype; not independently validated or release-ready.


## Production acceptance gate for provisional target correspondences

The strict Python API `render_ipa_sequence_to_ukrainian(ipa)` and browser source adapter `ipaTargetForSource(source, ipa)` withhold final Ukrainian orthography whenever any matched IPA→Ukrainian correspondence is `provisional`. They return an unavailable result, an explicit `provisional_mapping_requires_review` reason, and a separate `candidate_orthography`/`candidateText` for inspection. Research-only candidate rendering is explicit: Python `allow_provisional=True`; browser `{ allowProvisional: true }`. The interactive research pipeline opts in to display a candidate, but preserves `provisional` status and trace metadata in its result. This is a research-preview usability choice, not a claim of adjudicated correctness.

This gate is deliberately conservative: a candidate such as `ɰi → ий`, `ø → ве`, `y → ві`, or `kʰjʌ → кхьо` is not asserted to be correct merely because a project row exists. Existing model-selected mappings remain explicit project decisions rather than independently adjudicated gold. To promote any provisional row, add independent linguistic/target review evidence and regression cases first.


## Unavailable browser IPA results are not empty-string successes

The public `ipaTargetForSource` adapter returns `text: null` when IPA is empty, contains an unmapped segment, or does not align with the Hangul syllable count. In these cases it also withholds partial syllable output and partial mapping traces from the result. This distinguishes a genuine empty string (not a valid Korean transcription) from a failed target rendering and mirrors the Python renderer's `ukrainian_orthography: null` contract.


### Reject IPA with no renderable segments

A sequence made only of syllable delimiters, word-boundary markers, or vowel-length marks (for example `.`, `#`, or `ː`) is not a valid successful target rendering. Both Python and browser adapters now return an unavailable result with `no_renderable_ipa_segments`; they do not return an empty Ukrainian spelling or mark modifier-only IPA as `model-selected`.


The browser labels `model-selected` output as a project-defined correspondence that has not been independently validated. This is not a claim that the output is wrong; it accurately distinguishes deterministic application of the author's system from independent target-language adjudication.

## Korean aspiration and fortis output convention (2026-10-29)

- Aspirated onsets use an apostrophe immediately after the Ukrainian consonant: /kʰ/ → к', /tʰ/ → т', /pʰ/ → п', /tɕʰ/ → ч'. Thus /kʰjʌ/ → к'хьо, preserving the existing /jʌ/ target while marking aspiration.
- Fortis onsets preserve doubling: /k͈/ → кк, /t͈/ → тт, /p͈/ → пп, /s͈/ → сс, /tɕ͈/ → чч.
- IPA remains the only input to the target adapter; these are IPA-to-Ukrainian correspondence decisions, not direct Hangul substitutions.
- These are project-specific practical orthography choices, not a claim about a national Ukrainian standard.


## Explicit grapheme-table fallback for unresolved cases

The user-approved fallback policy is implemented in the Browser **Super-soft** research mode. When a morphophonological context cannot be resolved under the strict rules, this mode may use the per-grapheme entries in `data/korean/canonical_correspondence.csv` to construct an approximate, explicitly typed IPA candidate. That candidate is then sent through the same IPA target renderer and correspondence trace as ordinary IPA; the implementation does not directly substitute Hangul/Jamo with Ukrainian letters.

The fallback contract is deliberately narrow:

- `phoneticResultType: orthographic-phonemic-fallback`;
- `status: super-soft-orthographic-fallback`;
- `confidence: low`, with the unresolved morphology flags retained;
- output remains in the candidate channel, never the accepted `ukrainian` field;
- the fallback is excluded from source-resolved IPA Exact/CER scoring and must be counted separately;
- unknown IPA or a missing target correspondence still fails closed rather than inventing a Ukrainian letter;
- Strict and Soft behavior are unchanged.

The table is the repository's **project practical correspondence table**, not a government-issued or independently certified Ukrainian standard. Its current rows are marked `model-selected`; this means the project has made an explicit mapping decision, not that an external authority has approved it. The 11,172-syllable Super-soft test proves structural candidate availability from this table, not pronunciation accuracy or target-language correctness.

A relevant scholarly background source is O. M. Shchehel, “Практична транскрипція корейських імен українською мовою: порівняння, проблеми і пропозиції”, *Мовознавство* 1 (2009), pp. 76–87: https://movoznavstvo.org.ua/vsi-nomera-zhurnalu/statti/2009-1-sichen-lyutij/shchegel-o-m-praktichna-transkriptsiya-korejskikh-imen-ukrajinskoyu-movoyu-porivnyannya-problemi-i-propozitsiji. The article proposes practical transcription decisions for Korean names; it does not establish a current state-approved Ukrainian standard or supply a complete authoritative IPA-to-Ukrainian grapheme table. Accordingly, the repository labels its own table as a project convention rather than misattributing official normativity to that article.

The Python native/G2P API currently keeps its strict/soft unresolved gate and does not yet expose this Browser Super-soft fallback as a cross-runtime mode. This is intentional until a Python implementation can preserve identical provenance, trace statuses and candidate-only semantics with parity tests.


## Explicit research candidate path for Native and Narrow v36

The adapter has two deliberately separate entry points:

- The accepted-output gate, render_profiled_ipa_to_ukrainian() / ipaTargetForProfile(), retains an empty profile allowlist. No IPA profile is newly certified.
- The research preview, render_research_profile_candidate() / ipaResearchTargetCandidateForProfile(), accepts typed, non-diagnostic research IPA and returns candidate_orthography / candidateText while ukrainian_orthography / text remains null. It retains profile identity and mapping trace and fails closed on unknown IPA or diagnostic-only pronunciation.

Python transliterate_korean(..., include_research_target_candidate=True) and Browser createEngine().convert()/convertSurface() with { includeResearchTargetCandidate: true } expose this path as an opt-in for the selected IPA profile, including Narrow v36. It cannot be combined with require_adjudicated_ipa_profile=True. The default remains unchanged. A research candidate is not an accepted Ukrainian transcription, and this change does not close the separate Ukrainian target-review gate.


### Reproducible input-only candidate diagnostics

The recovered 24-form holdout workflow now runs `scripts/audit_target_renderer_holdout_24.py` for both Native Broad and Narrow v36 with the explicit research-candidate opt-in. Its JSON artifact records the selected IPA, profile identity/status, candidate or fail-closed reason, and mapping trace for each profile. It also retains the optional g2pK diagnostic. The report hard-codes neither target gold nor accuracy claims: it explicitly records zero IPA/Ukrainian gold labels and reports candidate availability only. Unmapped Narrow IPA remains unavailable rather than receiving a guessed Ukrainian string.


## Current internal implementation status — 2026-12-08

The exact-head PR #553 CI now verifies the Python and Browser research-candidate adapters, fail-closed behavior, clean wheel installation, public-page build, source-rights gate, and regression suites. The recovered 24-form diagnostic completed on PR code head `b4903bf930d3575bfcf7ef4a16b938c56511fa84`:

- Native Broad: 19/24 research candidates.
- Narrow v36: 1/24 research candidates.
- Accepted target outputs in this opt-in diagnostic: 0 for both profiles.
- IPA gold labels: 0; Ukrainian gold labels: 0.

Artifact: [target-renderer-holdout-24-candidate-diagnostics, ID 16177821715](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081766020/artifacts/16177821715). These counts measure candidate availability only. The Narrow v36 gap is an implementation coverage task: add only correspondences supported by the repository's source registry and add paired Python/Browser fixtures. Unknown IPA must continue to fail closed.

**Project acceptance policy:** independent expert review is not a prerequisite or blocker. Internal acceptance is based on source provenance, reproducible corpus and regression tests, mapping status, fail-closed behavior, cross-runtime parity, repeatable benchmarks and exact-head CI. Gold-labelled target references are needed only when making a target-accuracy claim; their absence does not prevent further internal engineering.


### Narrow v36 holdout gap classification

The uploaded 24-form diagnostic separates the 23 unavailable Narrow cases into two distinct causes:

- **Historical pre-v36-map audit:** the earlier 18/24 unmapped-sequence finding applied before the Narrow-specific registry was introduced. The profile-isolated 104-row Narrow v36 map below now provides explicit selected-phone and candidate correspondences; the earlier list remains as audit history, not current coverage status.
- **5/24 — unresolved Korean phonology:** `닭은`, `흙은`, `여덟은`, `긁개`, `끓이다` remain diagnostic-only because the upstream morphology/phonology stage did not resolve the pronunciation. The target adapter must not turn these into Ukrainian candidates.
- **1/24 — candidate available:** `뚫는` produced the sole Narrow v36 research candidate (`ттуллин`); it remains candidate-only.

This breakdown narrows the next implementation task: extend exact IPA matching only for evidence-supported allophonic forms while preserving the original IPA and trace; upstream unresolved cases remain outside target rendering until their pronunciation stage resolves them.


## Ukrainian phonetic inventory and target distinctions

The target layer uses Ukrainian phoneme values, not merely visually similar Latin transliteration. These distinctions are explicit in the IPA-to-Ukrainian adapter:

| IPA source unit | Ukrainian target | Phonetic interpretation |
|---|---|---|
| /t͡s/ | **ц** | voiceless alveolar affricate |
| /d͡z/ | **дз** | voiced alveolar affricate; **дз** is one affricate when the source IPA has a tie-bar |
| /t͡ʃ/ | **ч** | voiceless postalveolar affricate |
| /ʃ/ | **ш** | voiceless postalveolar fricative |
| /ʒ/ | **ж** | voiced postalveolar fricative; distinct from the affricate /d͡ʒ/ |
| /d͡ʒ/ | **дж** | voiced postalveolar affricate; **дж** is one affricate when the source IPA has a tie-bar |
| /ɦ/ | **г** | voiced glottal fricative, the Ukrainian phoneme represented by г |
| /ɡ/ | **ґ** | voiced velar stop |
| /x/ | **х** | voiceless velar fricative |



The Ukrainian sibilant inventory is also kept explicit: /ʃ/ maps to **ш**, /ʒ/ maps to **ж**, and source /ɕ/ (the Korean narrow alveolo-palatal fricative) remains a distinct IPA token even where the practical Ukrainian approximation is also **ш**. Likewise /ʒ/ **ж** is not conflated with /d͡ʒ/ **дж**. This prevents target spelling convergence from erasing the source-side phonetic distinction in the IPA trace.

The adapter therefore does not collapse **г / ґ / х**: their IPA values are distinct and each has its own target mapping. The Ukrainian digraphs **дз** and **дж** are emitted as single target-adapter tokens for the corresponding tied IPA affricates; each token is spelled with the appropriate two-letter Ukrainian digraph rather than split into separate consonant mappings. An untied sequence such as /d.z/ is not silently promoted to /d͡z/.

Two source-side cases need explicit qualification:

- Korean [h] is currently mapped to Ukrainian **г** by an existing project decision that prioritizes glottal place. This is an approximation, not phonetic identity: Korean [h] is voiceless, while Ukrainian /ɦ/ is voiced. It must not be confused with source [x], which maps to **х**.
- Korean narrow [d͡ʑ] currently maps to **дж** as a practical target approximation. It is alveolo-palatal and is not identical to Ukrainian/postalveolar [d͡ʒ]. Both source IPA forms remain distinct in the trace even where the practical Ukrainian spelling converges.

The explicit IPA registry now contains 53 overrides (47 model-selected, 6 provisional). The nine IPA correspondences in this inventory are target-inventory correspondences; they do not assert that every one occurs in the Korean source corpus. Runtime use still requires the source IPA sequence to be present and recognized. Provisional [ç] and [ɸʷ] remain candidate-only.


## Narrow v36 IPA target coverage expansion — 2026-12-08

### Narrow v36 target adaptation

The 24-form candidate artifact showed 18 IPA-unmapped forms and five upstream unresolved-pronunciation forms. The renderer has now been extended with 13 explicit, traceable Narrow target correspondences:

- Narrow profile-conditioned vowel variants: `a̠ → а`, `ʌ̹ → о`, `ɛ̝ → е`, `e̞ → е`, `o̞ → о`. The source profile's vowel conditioning is documented in `research/NARROW-VOWEL-QUALITY-CONTEXT-ANALYSIS-2026-12-01.md`; these diacritics remain unchanged in the IPA string and per-segment trace.
- Tie-bar serialization variants: `t͡ɕ → ч`, `t͡ɕ͈ → чч`, `t͡ɕʰ → ч'`, `d͡ʑ → дж`. The tie-bar remains in source IPA and trace; fortis and aspiration target distinctions remain explicit where the practical convention supports them.
- Narrow sibilant and lateral targets: `ɕʰ → с'ь` (fine aspiration is marked by the project apostrophe and remains inspectable in IPA/trace) and `ʎ → ль`. The latter is a target approximation only; it does not select [ʎ] as a Korean pronunciation rule.
- Explicit nasal/glide/vowel sequences: `ɲja̠ → ня`, `ɲjʌ̹ → ньо`, aligned with existing project decisions for `ɲa` and `ɲʌ`.
- Narrow velar fricative: `x → х`, a direct IPA [x] to Ukrainian [x] correspondence, distinct from the [h], [ç] and [ɸʷ] allophones.

The registry now contains 46 unique overrides (40 `model-selected`, 6 `provisional`). Each new row has a stable ID, a project-decision source reference, an explanatory note, and Python/Browser parity fixtures. The adapter retains the full original IPA and trace even where Ukrainian practical spelling neutralizes a fine allophonic cue; it does not rewrite the engine's IPA.

`ç → хь` and `ɸʷ → ф` are now explicit **provisional** research correspondences, so they can appear only in the opt-in research-candidate path and remain withheld from default accepted output. These choices are approximations, not phonetic identities. The five diagnostic-only upstream pronunciation cases remain ineligible for target rendering. Any other unknown sequence continues to fail closed.


### Follow-up Narrow v36 candidate coverage — 2026-12-08

After the first 13-map expansion, the recovered 24-form workflow reported **15/24 Narrow v36 research candidates** (run [48140791741](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48140791741), artifact [16204830903](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48140791741/artifacts/16204830903)). The four remaining IPA-unmapped forms at that tested code head were `협력` (`ç`), `석류` (`sʰ`), `훗일` (`ɸʷ`), and `영영` (`jʌ̹`). The five unresolved-phonology forms remained correctly blocked.

The subsequent 4-map batch adds `jʌ̹ → йо` and `sʰ → с` as profile-based correspondences, plus provisional candidate-only approximations `ç → хь` and `ɸʷ → ф`. A fifth direct correspondence `x → х` was added for the Narrow [x] segment, bringing the registry to 46 rows (40 model-selected, 6 provisional). The 46-row Strict diagnostic [48143198040](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48143198040), artifact [16206048292](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48143198040/artifacts/16206048292), also verifies **19/24 Narrow v36 Strict research candidates**. All four previously IPA-unmapped forms now produce candidates; `협력` and `훗일` carry provisional mapping status. The five unresolved-phonology forms remain blocked upstream. This remains candidate availability, not target accuracy.


### Strict/Soft holdout coverage extension

The recovered holdout diagnostic now runs both Strict and Soft policies for Native Broad and Narrow v36. The latest exact-code-head 46-row artifact [16208925538](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48146350635/artifacts/16208925538) verifies Native Soft **24/24** candidates and Narrow v36 Soft **24/24** candidates, with one fallback form in each profile. Of the five Strict-unresolved cases, four receive Soft candidates through the existing closed-set R002/R003 formal-ending licenses; `긁개` uses the R008 low-confidence orthographic fallback. Strict remains at 19/24 and keeps all five unresolved. Soft candidates never become accepted Ukrainian output: accepted count remains zero, and the fallback records `source_resolved=false`, preserves spans/reasons, and uses typed low-confidence IPA. Soft availability is not Strict coverage or accuracy.


### Ukrainian phonetic inventory — 2026-12-09

The IPA-first target adapter now has explicit coverage for the core Ukrainian consonant contrasts most likely to be confused by a generic Cyrillic approximation. These are target-side correspondences; their presence in this inventory does not assert that every segment occurs in a given Korean input or engine profile.

| IPA unit | Ukrainian practical spelling | Target interpretation |
|---|---|---|
| /t͡s/ | ц | voiceless alveolar affricate |
| /d͡z/ | дз | voiced alveolar affricate; one target unit |
| /t͡ʃ/ | ч | voiceless postalveolar affricate |
| /d͡ʒ/ | дж | voiced postalveolar affricate; one target unit |
| /ʃ/ | ш | voiceless postalveolar fricative |
| /ʒ/ | ж | voiced postalveolar fricative |
| /ɦ/ | г | voiced glottal fricative; Ukrainian phoneme identity |
| /ɡ/ | ґ | voiced velar stop |
| /x/ | х | voiceless velar fricative |

The renderer preserves the exact source IPA and mapping trace. Tie-bar affricates are consumed as single IPA units; target digraphs `дз` and `дж` are emitted as single correspondence outputs. The negative regression for untied `d.z` ensures that an arbitrary stop-plus-fricative sequence is not silently reinterpreted as /d͡z/. Fricative /ʒ/ is kept distinct from affricate /d͡ʒ/; /ʃ/ is kept distinct from Korean narrow /ɕ/, even where practical spellings coincide.

Two source-profile approximations are intentionally not described as phonetic identities: Korean [h] → г is a project choice that preserves glottal place but differs in voicing from Ukrainian [ɦ], and Narrow [d͡ʑ] → дж is distinct in IPA from Ukrainian /d͡ʒ/. Their source IPA and provenance remain visible. The six provisional registry entries, including [ç] → хь and [ɸʷ] → ф, remain candidate-only and fail closed in the default renderer.

**Shared/default override registry:** 53 unique rows (47 model-selected, 6 provisional); generated Browser projection: 93 mappings. The separate Narrow v36 overlay has 111 unique IPA keys (83 model-selected, 28 provisional). Exact-head Python and Browser regressions, generator consistency, clean wheel installation and source-rights gate passed on implementation head `33ed9ca77c3534c79c95a9c300583ffdf695ecaa` (System Verify [48171047376](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48171047376); Python/browser matrix [48171047104](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48171047104); Browser G2P [48171047214](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48171047214)). A versioned Ukrainian target gold set does not yet exist, so these checks establish implementation coverage and deterministic behavior, not measured adaptation accuracy.


## 2026-12-09 — pre-implementation Narrow v36 correspondence evidence (historical snapshot)

The repository-derived selected-phone inventory, optional candidates, literature review, and IPA → Ukrainian correspondence table are documented in [Narrow v36 IPA → Ukrainian practical correspondence table](NARROW-V36-IPA-UKRAINIAN-CORRESPONDENCE-2026-12-09.md).

Important distinction: the generic browser IPA segment parser accepts 61 base symbols and 20 modifiers; that is not the same as the Narrow v36 output inventory. The Narrow profile is explicitly partial and includes context-conditioned selected phones plus separately unselected candidates.

The pre-implementation research pass found selected-phone gaps in the target map ([ʝ], [ɣ], [β], [ø̞], and several modified glide-vowel sequences), provisional default-blocked correspondences ([ç], [ɸʷ], [ɰi]), and parser omissions for selected [ʎ] and [ɰi]. The profile-isolated runtime overlay below closes the selected-inventory mapping gaps; this earlier gap list is retained as a historical snapshot. Unknown/unmapped IPA must continue to fail closed.

An independent Ukrainian gold set is not required to publish the authored convention as a clearly labelled research candidate. It is required for quantitative accuracy claims, independent comparative validation, or production certification.


## Runtime implementation decisions — 2026-12-09

The research comparison has now been implemented as a **profile-isolated Narrow v36 target map**. It is not a global rewrite of the shared Native/default correspondences. The runtime profile key is `clippyfirst-korean-narrow-contextual-allophones-v36`; only a typed result carrying that exact profile selects `data/korean/narrow_v36_ipa_target_overrides.csv`. Typed candidate adaptation additionally requires profile version `36` and level `narrow`; mismatched metadata or a missing Narrow registry fails closed. The approved production-profile allowlist remains empty, so Narrow output is still a research candidate, never accepted production orthography. Native and unprofiled callers continue to use `canonical_correspondence.csv` and `ipa_target_overrides.csv` unchanged.

The Narrow v36 registry contains 111 unique IPA keys: 83 model-selected practical correspondences and 28 provisional optional/candidate-only correspondences. The selected profile inventory has 57 items: 28 use profile-specific overrides and 29 inherit shared/default mappings (12 direct/near-exact and 17 nearest/compositional). “Model-selected” means an explicit authored nearest-target decision, not an independently established Ukrainian gold label. Notes distinguish exact matches from approximations and state which source feature is lost. Candidate-only rows remain provisional and require the existing research-candidate opt-in.

| Narrow v36 IPA | Ukrainian output | Decision | Rationale / loss |
|---|---|---|---|
| `[k͈ t͈ p͈ s͈]` | `к т п с` | nearest base | Place and manner are preserved; fortisness stays in IPA, not misleading doubled Ukrainian letters. |
| `[kʰ tʰ pʰ]` | `к' т' п'` | nearest base + project aspiration marker | The apostrophe is a project-specific aspiration marker, not standard Ukrainian orthography; original ʰ remains inspectable in IPA/trace. |
| `[t͡ɕ t͡ɕ͈]` | `ць` | nearest | Voiceless fronted affrication is approximated by soft ц; fortisness stays in IPA. |
| `[t͡ɕʰ]` | `ч'` | nearest | Direct Korean–Ukrainian category comparison (Shim 2021) maps aspirated ㅊ to ч; the apostrophe marks aspiration; source IPA remains in the trace. |
| `[d͡ʑ]` | `дзь` | nearest | Retains voicing and affrication with a softened front target; it is not identical to alveolo-palatal [d͡ʑ]. |
| `[ɕʰ]` | `с'ь` | nearest | Ukrainian soft с is a closer fronted sibilant than hard ш; the apostrophe marks aspiration; source IPA remains in the trace. |
| `[ç]` | `х` | nearest | Use Ukrainian х and let the following softening vowel/context supply palatalization; do not insert fixed хь. |
| `[ɸʷ]` | `ф` | nearest | Preserves voiceless labial frication; exact bilabial place/labialization are lost. |
| `[β]` | `в` | nearest | Ukrainian в has context-conditioned labial approximant realizations; fully fricative [β] is not identical. |
| `[ɣ]` | `г` | nearest | Keeps voiced frication and Ukrainian г convention; standard /г/ is typically glottal [ɦ], so place differs. Never use ґ, which is a stop. |
| `[ʝ]` | `й` | nearest | Preserves voiced palatal place and approximant resonance; loses source frication. |
| `[ø̞]` | `е` | nearest | Frontness and approximate height take priority; rounding is lost. о preserves rounding but is substantially backer/lower. |
| `[y]` | `і` | nearest | Height and frontness take priority; rounding is lost. у preserves rounding but is back. |
| `[ɰi]` | `йі` | nearest | Keeps glide-before-vowel order; й is only an approximation to the velar glide [ɰ]. The old ий reversed order. |
| `[ja̠ jɛ̝ jʌ̹ je̞ wa̠ wɛ̝ wʌ̹ we̞]` | `я є йо є ва ве во ве` | profile sequences | Reuses the existing practical sequences while preserving source vowel-quality marks in IPA/trace. |

The optional variants `[ɭ lʲ ɭɭ ɭʎ ʎʎ ɲi ɥi ɸ ɕ͈ ʃʰ ʃ͈ kx cç kç ɘ ø ɛ ɕ wi kʰjʌ ɕʰɥi]` receive provisional, traceable candidates only. They do not become selected Korean phones, and the upstream profile still controls whether a variant is emitted. The existing `[ʎ]→ль`, `[ɲ]→нь`, `[ɡ]→ґ`, `[ɦ]→г`, `[x]→х`, `[ŋ]→н`, `[ɾ]→р`, and `[l]→л` mappings remain available as shared/default correspondences; they are not rewritten by this Narrow-only change.

**Evidence boundary:** Shim (2021) directly compares Korean and Ukrainian consonant categories, but its Hangul-category correspondences do not by themselves determine every Narrow surface phone. The JIPA Ukrainian description grounds the receiving-language consonant/vowel inventory; Vakulenko (2022) provides a feature-distance framework, not a token-specific measured distance for every pair. The vowel choices above are therefore transparent project decisions from articulatory/acoustic feature priorities, not claimed pairwise experimental results. The conflicting [h] literature remains unchanged: [h]→г is the existing documented project decision, with the [ɦ]/[x] disagreement disclosed in the research report. Sources S087–S094 record the principal references.

**Isolation invariant:** the default target map must continue to produce `t͡ɕ→ч`, `d͡ʑ→дж`, and `k͈→кк`; the Narrow v36 profile must produce `t͡ɕ→ць`, `d͡ʑ→дзь`, and `k͈→к`. Python and Browser tests assert both sides of this boundary. No Native IPA generator or Native target rule is changed.


### Ukrainian soft-consonant spelling sequences

A segment-by-segment concatenation can produce malformed spellings such as `цьа`, `цьі`, `сьі` or `льі`. Narrow-only longest-match sequence entries therefore cover the selected affricates `[t͡ɕ, t͡ɕ͈, t͡ɕʰ, d͡ʑ]`, soft sibilant `[ɕʰ]`, and palatal lateral `[ʎ]` before the selected vowel qualities. Examples include `[t͡ɕʰa̠]→ч'а`, `[d͡ʑu]→дзю`, `[ɕʰi]→с'і`, and `[ʎi]→лі`. These sequences use Ukrainian softening spellings and prevent a redundant ь before і/я/є/ю; each full IPA sequence remains one inspectable mapping-trace token. Before [ɯ], the candidate forms `цьи/дзьи/сьи/льи` remain provisional because Ukrainian orthography has no equally clean way to encode both the soft consonant and this source vowel quality.


### Exact inherited correspondences versus nearest Narrow overrides

The 104-row Narrow registry intentionally contains **nearest practical spellings** (77 selected decisions) and **provisional candidate spellings** (27). It does not label an approximation as exact. Twelve direct/near-exact correspondences are inherited from the shared canonical/override tables and are not duplicated in the Narrow-only file:

| IPA | Ukrainian | Basis |
|---|---|---|
| `[k t p]` | `к т п` | Same voiceless plosive place/manner categories. |
| `[b d ɡ]` | `б д ґ` | Same voiced plosive place/manner categories. |
| `[m n]` | `м н` | Same bilabial/alveolar nasal categories. |
| `[x ɦ]` | `х г` | Same voiceless velar and voiced glottal fricative categories in the receiving-language inventory. |
| `[i u]` | `і у` | Same close front unrounded and close back rounded vowel categories. |

Other shared rows such as `[ŋ]→н`, `[ɲ]→нь`, `[ɾ]→р`, `[l]→л`, `[ʎ]→ль`, and unreleased stops `[k̚ t̚ p̚]→к т п` are nearest practical spellings, not exact matches. This distinction is documented in the mapping notes and the report; the Native/default table remains untouched.


## Narrow v36 aspiration notation

For the Narrow v36 profile only, the target adapter writes an apostrophe immediately after an aspirated target consonant: к', т', п', ч', с'; the palatalized sibilant is represented as с'ь. The marker is a project-specific practical transcription convention, not normative Ukrainian spelling. Explicit sequence rows retain it before the following vowel (for example ч'а and с'і). The profile-scoped overlay leaves Native/default correspondences untouched. Source IPA and its aspiration modifier remain available in the trace.


## 2026-12-10 — Finite Narrow v36 combinatorial closure

The 111-row target overlay now includes explicit [ɲ] + selected-vowel sequences. Browser and Python tests cover all 12,321 C–V–C combinations (37 selected consonant units × 9 nuclei × 37 codas), with 296 candidate-only outputs and no unmapped combinations. All 20 non-tie modifier marks are tested singly and in ordered pairs; unsupported combinations fail closed. The vowel-length marker is accepted only after a vowel. This establishes finite renderer closure, not Korean phonotactic legality or independent Ukrainian target accuracy.
