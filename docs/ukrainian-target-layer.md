# Ukrainian target layer

## Current contract — 2026-12-21

The target pipeline is:

`Korean orthography → structural and supported morphological analysis → Korean surface IPA → ClippyFirst IPA correspondence → Ukrainian practical orthography`.

**The Ukrainian renderer accepts IPA, not Hangul or Jamo.** It uses longest-match tokenization, canonical correspondences and explicit sequence overrides, and returns a per-segment trace with mapping ID, status, provenance, and word/syllable alignment. A parallel Hangul→Ukrainian shortcut is not permitted.

### Current aspiration and fortition conventions

- Aspiration is marked by the project apostrophe immediately after the Ukrainian consonant. In particular, **[sʰ] → с'** in both the shared/default adapter and Narrow v36; the earlier shared mapping to plain с incorrectly discarded the aspiration cue.
- The fronted aspirated sibilant is profile-specific: **[ɕʰ] → ш** in the shared/default adapter and **[ɕʰ] → с'ь** in Narrow v36. Narrow longest-match sequences retain the same convention in forms such as с'я, с'ьо, с'є, с'і and с'ю.
- Selected fortis phones preserve the project distinction by doubling the Ukrainian base: **[k͈] → кк, [t͈] → тт, [p͈] → пп, [s͈] → сс, [t͡ɕ͈] → чч**. This applies to Native/default and Narrow v36 where those phones are selected.
- Doubling is a project orthographic marker for fortisness, not a claim of phonetic gemination or Ukrainian phonemic length. The original IPA modifier ͈ remains visible in the IPA result and mapping trace.

### Current runtime ownership

- The production Python renderer is `src/korean_ukrainian/ipa_target_renderer.py`.
- Browser data is generated into `src/app/ipa_target_data.js` from the canonical CSV registries by `scripts/generate_ipa_target_data.py`; `npm run check:ipa-target-data` detects drift.
- Native/default output uses the shared correspondence data. The optional Ukrainian Phonetic Inventory package supplies diagnostic metadata/candidates only; it does not select the practical output.
- Narrow v36 uses a separate profile-isolated overlay. It never rewrites Native/default mappings.

### Current mapping inventory

| Registry | Current rows | Status split | Meaning |
|---|---:|---:|---|
| Shared/default IPA overrides | 53 | 47 model-selected, 6 provisional | Used by the Native/default target path alongside the canonical correspondence table. |
| Narrow v36 overlay | 111 | 83 model-selected, 28 provisional | Profile-specific correspondences; the selected inventory covers 57 phones/sequences, including inherited shared mappings. |

The Narrow v36 overlay was expanded on 2026-12-10. These counts supersede older snapshots in this file that report 41 or 104 rows, and older Narrow splits of 77/27. The selected Narrow inventory has 37 consonant units, 9 nuclei and 11 glide–vowel sequences. The 28 Narrow-specific overrides complement 29 inherited shared correspondences.

### Output status and production boundary

- **model-selected:** an explicit project mapping decision exists. This is an explicit project convention, not an official Ukrainian state standard.
- **provisional:** a traceable research candidate exists, but the default renderer withholds it. The interactive research UI may expose it with an explicit provisional status.
- **unavailable:** the upstream pronunciation is unresolved/diagnostic-only, IPA is empty or invalid, or a sequence is unknown, unmapped or conflicting. The renderer fails closed rather than inventing a mapping.

Narrow v36 is enabled in the IPA→Ukrainian adapter for its 57 selected phones/sequences under the project's internal correspondence policy: `target_compatible=true` and the exact profile/version/level is allowlisted. The source-phonology profile remains `partial-research-only`; this status describes its limited rule scope and uncertainty. All 83 model-selected mappings can render through the accepted target path. The 28 provisional mappings remain withheld from accepted output and are shown only with an explicit candidate label. Unknown IPA, diagnostic-only pronunciation and unresolved upstream phonology still fail closed.

A provisional correspondence is never promoted merely because it has a row, a generated Browser projection, or a passing test. A model-selected correspondence is an authored project convention; its notes describe the intended approximation and the phonetic features that remain unrepresented.

### IPA and display handling

Literal IPA syllable separators (`.`) are alignment metadata, not sounds and not Ukrainian output. The target renderer consumes them without changing the underlying IPA or its trace. The website may also omit them in displayed/copied IPA strings; that presentation formatter does not mutate engine results, syllable alignment, feature traces, stress, length, tone, aspiration or tie bars.

Length (`ː`), aspiration (`ʰ`), fortisness (`͈`), tone and other IPA features remain in the source IPA/trace. The practical target layer marks aspiration with the project apostrophe and fortisness by doubling the selected Ukrainian consonant (`кк`, `тт`, `пп`, `сс`, and the profile-specific affricate form); this is a notation convention, not a claim of phonetic gemination. Unknown marks or unsupported combinations fail closed.

### Verification and evidence limits

- The 2026-12-10 finite Narrow closure checks all 333 declared C–V pairs and 12,321 C–V–C renderer combinations. This proves trace/rendering closure for the declared inventory, not that every CVC combination is a legal Korean syllable or that every Ukrainian spelling is optimal.
- The diacritic audit covers 1,140 single-mark and 22,800 ordered-pair cases over the selected Narrow units. Unsupported stacks fail closed.
- The 2026-12-10 cross-runtime parity test compares 36,811 IPA inputs across Python and Browser for status, output, failure reason and trace fields. This proves implementation parity on that finite test set, not linguistic validity.
- The recovered 24-form fixture is an input manifest for profile, candidate-availability and fail-closed diagnostics. Its workflow does not produce target-accuracy scores.
- The project accepts its practical correspondence tables against the declared mapping registries, source provenance, explicit statuses, fail-closed behavior, regression coverage, generated-data integrity and Python/Browser parity. These are the project's engineering acceptance criteria for this adapter.

The source-of-truth data are `data/korean/canonical_correspondence.csv`, `data/korean/ipa_target_overrides.csv` and `data/korean/narrow_v36_ipa_target_overrides.csv`. Research rationale and the finite closure evidence are in [the Narrow v36 correspondence report](NARROW-V36-IPA-UKRAINIAN-CORRESPONDENCE-2026-12-09.md) and the [master execution handoff](MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md).

---

## Historical implementation notes

The dated sections below preserve implementation decisions and earlier audit snapshots. Where their counts or readiness statements conflict with the **Current contract — 2026-12-10** above, the current contract takes precedence. Historical sections are retained as evidence, not as a second current specification.

## Unavailable browser IPA results are not empty-string successes

The public `ipaTargetForSource` adapter returns `text: null` when IPA is empty, contains an unmapped segment, or does not align with the Hangul syllable count. In these cases it also withholds partial syllable output and partial mapping traces from the result. This distinguishes a genuine empty string (not a valid Korean transcription) from a failed target rendering and mirrors the Python renderer's `ukrainian_orthography: null` contract.


### Reject IPA with no renderable segments

A sequence made only of syllable delimiters, word-boundary markers, or vowel-length marks (for example `.`, `#`, or `ː`) is not a valid successful target rendering. Both Python and browser adapters now return an unavailable result with `no_renderable_ipa_segments`; they do not return an empty Ukrainian spelling or mark modifier-only IPA as `model-selected`.


The Browser presents `model-selected` output as the project's accepted practical correspondence and retains its mapping ID, source note, scope and feature-loss explanation in the trace. The status identifies the project's decision state; `provisional` remains the candidate state.

## Korean aspiration and fortis output convention (2026-10-29)

- Aspirated onsets use an apostrophe immediately after the Ukrainian consonant: /kʰ/ → к', /tʰ/ → т', /pʰ/ → п', /tɕʰ/ → ч'. Thus /kʰjʌ/ → к'хьо, preserving the existing /jʌ/ target while marking aspiration.
- Fortis onsets preserve doubling: /k͈/ → кк, /t͈/ → тт, /p͈/ → пп, /s͈/ → сс, /tɕ͈/ → чч.
- IPA remains the only input to the target adapter; these are IPA-to-Ukrainian correspondence decisions, not direct Hangul substitutions.
- These are project-specific practical orthography choices, not a claim about a national Ukrainian standard.


## Historical Browser Super-soft fallback — retired 2026-11-29

The following record describes the former Browser Super-soft research mode for interpreting older implementation notes and benchmark artifacts. Super-soft is retired and is not part of the current browser or Python API; the active morphology policies are Strict and Soft only. No current implementation, benchmark or acceptance gate should depend on this legacy mode.

At the time of the historical implementation, Super-soft could construct a low-confidence IPA candidate for unresolved spans using per-grapheme entries from `data/korean/canonical_correspondence.csv`. That typed candidate passed through the same IPA target renderer and trace as ordinary IPA. The legacy path did not directly substitute Hangul/Jamo with Ukrainian letters.

The historical fallback contract used:
- `phoneticResultType: orthographic-phonemic-fallback`;
- `status: super-soft-orthographic-fallback`;
- `confidence: low`, with unresolved morphology flags retained;
- candidate-channel output, never the accepted `ukrainian` field;
- separate availability reporting, excluded from source-resolved IPA Exact/CER scoring;
- fail-closed behavior for unknown IPA or missing target correspondences.

The former 11,172-syllable Super-soft test measured structural candidate availability from the project table. It did not measure pronunciation accuracy or Ukrainian target correctness. The table remains a project practical correspondence convention, not an official Ukrainian state standard.

A relevant scholarly background source is O. M. Shchehel, “Практична транскрипція корейських імен українською мовою: порівняння, проблеми і пропозиції”, *Мовознавство* 1 (2009), pp. 76–87: https://movoznavstvo.org.ua/vsi-nomera-zhurnalu/statti/2009-1-sichen-lyutij/shchegel-o-m-praktichna-transkriptsiya-korejskikh-imen-ukrajinskoyu-movoyu-porivnyannya-problemi-i-propozitsiji. The article proposes practical transcription decisions for Korean names; it does not establish a current state-approved Ukrainian standard or supply a complete authoritative IPA-to-Ukrainian grapheme table. The repository therefore labels its table as a project convention.



## Explicit research candidate path for Native and Narrow v36

The adapter has two deliberately separate entry points:

- The accepted-output gate, render_profiled_ipa_to_ukrainian() / ipaTargetForProfile(), allowlists the exact Narrow v36 profile (`clippyfirst-korean-narrow-contextual-allophones-v36@36:narrow`) under the project's internal criteria. The source IPA status remains `partial-research-only`; adapter approval covers only the declared target-mapping inventory.
- The research preview, render_research_profile_candidate() / ipaResearchTargetCandidateForProfile(), remains available for profiles outside the accepted target allowlist. It returns candidate text while the accepted field remains null and fails closed on unknown IPA or diagnostic-only pronunciation.
- The Narrow v36 accepted path enables only `model-selected` target correspondences by default. `provisional` rows remain candidate-only unless a caller explicitly opts in; the normal pipeline does not do so.

Python `transliterate_korean(..., ipa_level="narrow")` and the Browser Narrow selector use the same typed, project-approved target adapter when the source pronunciation is resolved. The Browser also retains `ipaResearchTargetCandidateForProfile()` as a fallback display for provisional mappings and Soft-mode fallback fragments; these are visibly labelled as candidates. The explicit Python `require_adjudicated_ipa_profile=True` option remains stricter and still withholds a partial source profile. `include_research_target_candidate=True` remains available for diagnostics and cannot be combined with that strict option.


### Reproducible input-only candidate diagnostics

The recovered 24-form holdout workflow now runs `scripts/audit_target_renderer_holdout_24.py` for both Native Broad and Narrow v36 with the explicit research-candidate opt-in. Its JSON artifact records the selected IPA, profile identity/status, candidate or fail-closed reason, and mapping trace for each profile. It also retains the optional g2pK diagnostic. The report hard-codes neither target gold nor accuracy claims: it explicitly records zero IPA/Ukrainian gold labels and reports candidate availability only. Unmapped Narrow IPA remains unavailable rather than receiving a guessed Ukrainian string.


## Historical internal implementation status — 2026-12-08 (superseded by the 2026-12-10 registry closure and DEC-2026-014)

The exact-head PR #553 CI now verifies the Python and Browser research-candidate adapters, fail-closed behavior, clean wheel installation, public-page build, source-rights gate, and regression suites. The recovered 24-form diagnostic completed on PR code head `b4903bf930d3575bfcf7ef4a16b938c56511fa84`:

- Native Broad: 19/24 research candidates.
- Narrow v36: 1/24 research candidates.
- Accepted target outputs in this opt-in diagnostic: 0 for both profiles.
- IPA gold labels: 0; Ukrainian gold labels: 0.

Artifact: [target-renderer-holdout-24-candidate-diagnostics, ID 16177821715](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48081766020/artifacts/16177821715). These counts measure candidate availability only. At this 2026-12-08 checkpoint, selected-inventory gaps remained an implementation task. The 2026-12-10 111-row registry later closed the selected 57-phone/sequence mapping inventory; DEC-2026-014 accepted that selected target inventory. The five unresolved upstream phonology cases and provisional mappings remain fail-closed.

**Project acceptance policy:** internal acceptance is based on source provenance, reproducible corpus and regression tests, mapping status, fail-closed behavior, cross-runtime parity, repeatable benchmarks and exact-head CI. A versioned target-reference set is needed for quantitative target-accuracy claims; its absence does not prevent further implementation or software acceptance.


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

The subsequent 4-map batch adds `jʌ̹ → йо` and `sʰ → с'` as profile-based correspondences; the shared target now preserves aspiration consistently with Narrow v36. It also records provisional candidate-only approximations `ç → хь` and `ɸʷ → ф` in that historical snapshot; the current Narrow v36 selected map uses `ç → х`. A fifth direct correspondence `x → х` was added for the Narrow [x] segment, bringing the registry to 46 rows (40 model-selected, 6 provisional). The 46-row Strict diagnostic [48143198040](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48143198040), artifact [16206048292](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48143198040/artifacts/16206048292), also verifies **19/24 Narrow v36 Strict research candidates**. All four previously IPA-unmapped forms now produce candidates; `협력` and `훗일` carry provisional mapping status. The five unresolved-phonology forms remain blocked upstream. This remains candidate availability, not target accuracy.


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

The authored convention can be published as a clearly labelled project mapping with explicit scope and status. Quantitative accuracy claims require a versioned IPA and Ukrainian target-reference set with a defined scoring protocol.


## Historical runtime implementation decisions — 2026-12-09 (current target-adapter status superseded by DEC-2026-014)

The research comparison has now been implemented as a **profile-isolated Narrow v36 target map**. It is not a global rewrite of the shared Native/default correspondences. The runtime profile key is `clippyfirst-korean-narrow-contextual-allophones-v36`; only a typed result carrying that exact profile selects `data/korean/narrow_v36_ipa_target_overrides.csv`. Typed candidate adaptation additionally requires profile version `36` and level `narrow`; mismatched metadata or a missing Narrow registry fails closed. At the time of this 2026-12-09 implementation snapshot, the profile allowlist was empty. DEC-2026-014 later superseded that state by allowlisting the exact typed profile for its 57 selected phones/sequences. The source-phonology profile remains partial-research-only; provisional rows remain candidate-only. Native and unprofiled callers used `canonical_correspondence.csv` and `ipa_target_overrides.csv` in this 2026-12-09 snapshot. On 2026-12-21 the shared/default [sʰ] target was aligned to `с'` without changing the profile-isolated Narrow overlay.

The Narrow v36 registry contains 111 unique IPA keys: 83 model-selected practical correspondences and 28 provisional optional/candidate-only correspondences. The selected profile inventory has 57 items: 28 use profile-specific overrides and 29 inherit shared/default mappings (12 direct/near-exact and 17 nearest/compositional). “Model-selected” means an explicit authored nearest-target decision, not a measured Ukrainian reference label. Notes distinguish exact matches from approximations and state which source feature is lost. Candidate-only rows remain provisional and require the existing research-candidate opt-in.

| Narrow v36 IPA | Ukrainian output | Decision | Rationale / loss |
|---|---|---|---|
| `[k͈ t͈ p͈ s͈]` | `кк тт пп сс` | project fortition convention | Doubling is the project marker for fortisness, not a claim of Ukrainian gemination; ͈ remains in IPA/trace. |
| `[kʰ tʰ pʰ]` | `к' т' п'` | nearest base + project aspiration marker | The apostrophe is a project-specific aspiration marker, not standard Ukrainian orthography; original ʰ remains inspectable in IPA/trace. |
| `[t͡ɕ]` / `[t͡ɕ͈]` | `ч` / `чч` | project-wide practical convention | Both Native and Narrow v36 use the same Ukrainian base target `ч`; fortisness is preserved by doubling it as `чч`. The source IPA continues to distinguish the alveolo-palatal affricate and its fortis counterpart. |
| `[t͡ɕʰ]` | `ч'` | nearest | Direct Korean–Ukrainian category comparison (Shim 2021) maps aspirated ㅊ to ч; the apostrophe marks aspiration; source IPA remains in the trace. |
| `[d͡ʑ]` | `дж` | project practical target | Retains voicing and affrication with the shared project target; it is an approximation, not identity with alveolo-palatal [d͡ʑ]. |
| `[sʰ]` | `с'` | project aspiration convention | The apostrophe immediately after с marks aspiration; this is now shared/default and Narrow v36 behavior. |
| `[ɕʰ]` | `ш` (shared/default); `с'ь` (Narrow v36) | profile-specific | Shared/default and Narrow use different practical approximations; both preserve the exact source IPA and trace. |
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

**Cross-profile invariant:** every engine and target profile must render the same alveolo-palatal affricate series: `t͡ɕ→ч`, `t͡ɕ͈→чч`, and `t͡ɕʰ→ч'`; the shared voiced counterpart remains `d͡ʑ→дж`. Narrow v36 may retain profile-specific vowel-quality sequence keys, but those sequences must preserve the same consonant base (`ч`, `чч`, `ч'`). Python and Browser tests assert parity; the original IPA and mapping provenance remain intact.


### Ukrainian soft-consonant spelling sequences

A segment-by-segment concatenation can produce profile-inconsistent spellings unless affricate-plus-vowel sequences are explicit. Narrow-only longest-match entries therefore cover `[t͡ɕ, t͡ɕ͈, t͡ɕʰ, d͡ʑ]`, soft sibilant `[ɕʰ]`, and palatal lateral `[ʎ]` before selected vowel qualities. The alveolo-palatal series now keeps its shared consonant base in every profile: `[t͡ɕa̠]→ча`, `[t͡ɕ͈a̠]→чча`, `[t͡ɕʰa̠]→ч'а`; other selected vowel sequences follow the same pattern (`чо/че/чі/чу` and `ччо/чче/ччі/ччу`). Each full IPA sequence remains one inspectable mapping-trace token. The `[ɯ]` candidates `чи` and `ччи` remain provisional because the source vowel correspondence is not accepted.


### Exact inherited correspondences versus nearest Narrow overrides

The 111-row Narrow registry intentionally contains **nearest practical spellings** (83 selected decisions) and **provisional candidate spellings** (28). It does not label an approximation as exact. Twelve direct/near-exact correspondences are inherited from the shared canonical/override tables and are not duplicated in the Narrow-only file:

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

The 111-row target overlay now includes explicit [ɲ] + selected-vowel sequences. Browser and Python tests cover all 12,321 C–V–C combinations (37 selected consonant units × 9 nuclei × 37 codas), with 296 candidate-only outputs and no unmapped combinations. All 20 non-tie modifier marks are tested singly and in ordered pairs; unsupported combinations fail closed. The vowel-length marker is accepted only after a vowel. This establishes finite renderer closure, not Korean phonotactic legality or measured Ukrainian target accuracy.


## Narrow v36 target-policy amendment — 2026-12-20

The profile-isolated Narrow v36 target registry now uses the same selected voiced-ㅈ practical output as the shared IPA target map: alveolo-palatal [d͡ʑ] → `дж`, not `дзь`. The source IPA and mapping trace retain the alveolo-palatal place distinction; `дж` is a practical approximation, not a claim that Ukrainian [d͡ʒ] and Korean [d͡ʑ] are identical.

Fortition is explicitly represented in Narrow practical output:
- [k͈] → `кк`
- [t͈] → `тт`
- [p͈] → `пп`
- [s͈] → `сс`
- [t͡ɕ] → `ч`; [t͡ɕ͈] → `чч`, with profile-specific longest-match vowel sequences preserving the shared consonant base.

The source modifier `͈` remains preserved in IPA and trace. Doubling is the project's practical visual cue for fortisness and must not be described as a measured equivalence to Ukrainian gemination. Optional palatalized/postalveolar fortis-sibilant candidates use `ссь` and `шш` respectively but remain provisional and candidate-only. Native/default tables and runtime mappings are unchanged. The CSV registry is the source of truth; the generated Browser projection must be refreshed by `scripts/generate_ipa_target_data.py` and verified by `npm run check:ipa-target-data`.
