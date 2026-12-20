# Narrow v36 IPA → Ukrainian practical correspondence table

**Original research date:** 2026-12-09  
**Current status update:** 2026-12-21 — the selected target inventory remains accepted under **DEC-2026-014**. The practical target policy is amended: selected fortis phones use doubled Ukrainian consonants, [d͡ʑ] uses `дж`, and shared/default [sʰ] now maps to `с'` just like Narrow v36 so aspiration is not discarded. [ɕʰ] remains profile-specific (`ш` shared/default; `с'ь` Narrow). The exact typed Narrow v36 profile is allowlisted for the 57 selected phones/sequences (`target_compatible=true`). The source-phonology profile remains `partial-research-only`; 28 provisional rows remain candidate-only.  
**Scope:** ClippyFirst Korean Narrow v36 surface IPA and its explicitly exposed optional variants. This is an authored practical Ukrainian adaptation, not a claim that every source phone has an identical Ukrainian phoneme.

## Current practical conclusion

The adapter covers all 57 selected Narrow v36 phones/sequences: 28 use an explicit Narrow override and 29 inherit shared/default mappings (12 direct/near-exact and 17 nearest/compositional). The 111-row Narrow overlay additionally records 28 optional variants as provisional candidate-only mappings. This is coverage of the declared v36 selected inventory, not every mathematically possible IPA string; unknown sequences still fail closed. DEC-2026-014 accepts the selected target mapping inventory under the project's internal criteria. It does not certify the source profile as complete narrow phonetics and does not establish measured Ukrainian target accuracy.

The report's dated pre-implementation gaps, 104-row counts and empty-allowlist statements below are historical snapshots. They remain useful for provenance but are superseded by the current status above and the final 111-row registry.


## 1. Repository-derived Narrow v36 inventory

Source of truth: [`src/korean_ukrainian/ipa.py`](../src/korean_ukrainian/ipa.py), especially `onset_ipa`, `nucleus_ipa`, `coda_ipa`, the narrow quality profile, and the `transcription_profile` declaration near the end of the file.

### 1.1 Selected consonant phones

| Group | Selected Narrow v36 IPA phones | Conditioning / interpretation |
|---|---|---|
| Stops, voiceless | `[k t p]` | Korean lenis stops when not surface-voiced in the modeled context. |
| Stops, surface voiced | `[ɡ d b]` | Context-conditioned surface voicing of ㄱ/ㄷ/ㅂ after a vowel or sonorant. These are actual phones, not a claim that Korean lenis stops are always voiced. |
| Fortis stops | `[k͈ t͈ p͈]` | Tense/fortis series. |
| Aspirated stops | `[kʰ tʰ pʰ]` | Aspirated series. |
| Affricates | `[t͡ɕ t͡ɕ͈ t͡ɕʰ d͡ʑ]` | ㅈ can surface as [dʑ] in the specified voiced context; otherwise [tɕ]. |
| Sibilants | `[sʰ ɕʰ s͈]` | Narrow lenis ㅅ is [sʰ], with [ɕʰ] in selected high-front contexts; tense ㅆ remains [s͈]. |
| Nasals | `[m n ŋ ɲ]` | [ɲ] is selected before the profile's restricted /j/-initial nuclei and in same-word coda ㄴ before ㅈ/ㅉ/ㅊ. |
| Liquids | `[ɾ l ʎ]` | [ɾ] is the default liquid onset; [l] follows a realized liquid coda; [ʎ] is selected for the second member of a same-word ㄹㄹ geminate before /i,j/. |
| Coda stops | `[k̚ t̚ p̚]` | Conventional unreleased coda phones. Released [k t p] exist only as unselected alternatives. |
| ㅎ allophones | `[h ç x ɸʷ ʝ ɣ β ɦ]` | [ç]/[x]/[ɸʷ] in word-initial vowel-conditioned contexts; [ʝ]/[ɣ]/[β]/[ɦ] in modeled word-medial contexts. These are distinct source phones and must not be collapsed into a generic “h”. |

### 1.2 Selected vowel phones and sequences

The source-nucleus-conditioned Narrow quality profile selects the following phones:

| Hangul nucleus class | Selected Narrow IPA | Notes |
|---|---|---|
| ㅏ/ㅑ/ㅘ | `[a̠]` | Retracted [a]. |
| ㅓ/ㅕ/ㅝ | `[ʌ̹]` | Rounded [ʌ]. |
| ㅗ | `[o̞]` | Lowered [o]. ㅛ remains [jo]. |
| ㅔ/ㅖ/ㅞ | `[e̞]` | Lowered [e]. |
| ㅐ/ㅒ/ㅙ | `[ɛ̝]` | Raised [ɛ]. |
| ㅚ | `[ø̞]` | Lowered front rounded vowel. |
| Other retained nuclei | `[i u ɯ]` and glide-bearing sequences | Includes [i] for some ㅢ contexts and [ɰi] for the exact genitive-particle exception. |

The profile therefore emits whole sequences such as `ja̠`, `jɛ̝`, `jʌ̹`, `je̞`, `jo`, `ju`, `wa̠`, `wɛ̝`, `wʌ̹`, `we̞`, and `ɰi` in the relevant environments. A mapping for the unmodified base (for example `ja`) does **not** automatically cover the modified sequence `ja̠`.

### 1.3 Optional, unselected variants

The profile explicitly exposes, but does not select without additional evidence, variants including:

- Liquids: `[ɭ]`, `[lʲ]`, `[ɭɭ]`, `[ɭʎ]`, `[ʎʎ]`.
- ㅎ interactions: `[ɾɦ]`, `[ɾʝ]`, `[ɭɦ]`, `[ɭʝ]`, and an /h/-deletion path.
- Sibilants: `[ɕ͈]`, `[ʃʰ]`, `[ʃ͈]`.
- Labialization/glides: `[ɸ]`, `[wi]`, `[ɥi]`, `[ɕʰɥi]`.
- Nasalization/monophthongization interaction: `[ɲi]` in the restricted non-word-initial 늬 context.
- Vowel reference alternatives: `[ɘː]` for lexically licensed long /ʌː/, and cross-corpus alternatives such as [ɛ] or [e̞].
- Velar/palatal release candidates: `[kx]`, `[cç]`, and `[kç]`.

These are not all equivalent in evidential strength. The profile itself labels some as source-scoped candidates and others as compositional hypotheses. They must remain unselected unless their own conditioning and evidence gates are met.

### 1.4 Generic parser inventory is not the Narrow inventory

`src/app/ipa_segments.js` currently accepts 59 base symbols:

`tɕ dʑ ts dz p b t d k ɡ m n ɲ ŋ l ɾ ɭ s z ɕ ʑ ʃ ʒ h ɦ ç x ɸ β ɣ ʝ j w ɥ i y ɨ ɯ u e ɛ ø ɤ o ʌ ə ɐ a ɑ ɔ æ ɪ ʊ ʏ œ`

and 21 modifiers:

`ʰ ʱ ʲ ʷ ː ˑ ͈ ͉ ̚ ̃ ̥ ̬ ̩ ̯ ̝ ̞ ̹ ̜ ̟ ̠ ͡`

This is a generic segment parser, not proof that every listed base or modifier is emitted by Narrow v36. Conversely, some profile variants are absent from this parser: `ɰ`, `ɘ`, `ʎ`, and `c`. That means selected [ʎ] and [ɰi], and optional [ɘː]/[cç], need explicit parser-contract review even if another adapter path handles some of them.

## 2. Ukrainian target reference inventory

The principal reference is Pompino-Marschall, Steriopolo & Żygis (2017), *Ukrainian*, Journal of the International Phonetic Association 47(3), 349–357, DOI: [10.1017/S0025100316000372](https://doi.org/10.1017/S0025100316000372).

For this practical table, the key distinctions are:

- `г` corresponds to the voiced glottal fricative `[ɦ]`.
- `х` corresponds to the voiceless velar fricative `[x]`.
- `ґ` corresponds to the voiced velar plosive `[ɡ]`.
- Ukrainian has affricates `[t͡s d͡z t͡ʃ d͡ʒ]`, plus palatalized `[t͡sʲ d͡zʲ]`.
- Ukrainian has plain and palatalized anterior coronals, plus context-dependent “half-palatalized” variants of other consonants. The ordinary orthography encodes softness contextually; it does not append a universal IPA-style [ʲ] marker.
- The standard six-vowel reference inventory is `/i ɪ ɛ a ɔ u/`. Ukrainian vowel length is not contrastive.
- Ukrainian /и/ has a disputed/variable phonetic description: [ɪ], a retracted/centralized high vowel, or nearby notations occur in the literature. Do not equate it mechanically with Korean [ɯ] or [ɨ].

The JIPA description is based on one speaker and explicitly notes that Ukrainian experimental phonetics is sparse and some analyses are contested. Use it as a reference description, not a complete population model.

## 3. Evidence-based IPA → Ukrainian correspondence table

**Reading the status column**

- **Close:** the Ukrainian target shares the salient place/manner/voicing properties, or is an established Ukrainian counterpart.
- **Approximation:** a useful practical target, but one or more salient phonetic features differ.
- **No equivalent:** the source feature or contrast has no ordinary Ukrainian graphemic equivalent. A project convention may still choose a readable approximation.
- Confidence concerns the evidence for the correspondence, not confidence that a token is emitted by the profile.

### 3.1 Stops, affricates, fricatives, nasals and liquids

| Narrow IPA phone | Prior comparison | Current selected Ukrainian practical target | Status / evidence / caveat |
|---|---|---|---|
| `[p t k]` | `п т к` | `п т к` | **Close for the actual voiceless unaspirated phones.** Do not relabel them as voiced merely because the underlying Korean category is “lenis”. Korean stop contrasts use VOT, F0, voice quality and position, not a simple voiced/voiceless ladder [Cho02]. |
| `[b d ɡ]` | `б д ґ` | `б д ґ` | **Close.** Use `ґ` for [ɡ], not `г`. This is also broadly consistent with Shim’s direct Korean–Ukrainian consonant comparison [Shi21]. |
| `[p͈ t͈ k͈]` | `пп тт кк` | `пп тт кк` as project fortition notation | **Project decision.** Doubling marks fortisness in practical output; it is not asserted to be phonetic gemination. Preserve ͈ in IPA/metadata. |
| `[pʰ tʰ kʰ]` | `п' т' к'` | `п' т' к'` | **Project convention:** the apostrophe marks aspiration in practical output; it is not a standard Ukrainian aspiration diacritic. Original ʰ remains in IPA/trace. |
| `[t͡ɕ]` | `ч` | `ць` was an earlier Narrow-only candidate; superseded by the project-wide `ч` convention | **Practical approximation, not phonetic identity.** The source remains alveolo-palatal in IPA. The selected target is now uniform across Native, Browser and Narrow v36 rather than varying by profile; the earlier `ць` recommendation is retained as research history, not runtime behavior. |
| `[d͡ʑ]` | `дж` | `дж` as the selected practical target | **Project decision / approximation.** The IPA and trace preserve alveolo-palatal place; the Ukrainian digraph is a readable practical target and is not claimed to be phonetically identical. |
| `[t͡ɕ͈]` | `чч` | `чч` across all profiles | **Project fortition notation.** The fortis modifier ͈ remains explicit in IPA and trace; doubling `ч` preserves the target distinction. This is a project orthographic convention, not a claim of literal Ukrainian gemination. |
| `[t͡ɕʰ]` | `ч'` in shared/default map | `ч'` in Narrow v36 | Direct Korean–Ukrainian category comparison (Shim 2021) maps aspirated ㅊ to ч. The Narrow phone is still not identical to Ukrainian ч; the apostrophe marks aspiration; exact fronting remains in IPA/trace [Shi21]. |
| `[m n]` | `м н` | `м н` | **Close.** Shim reports acoustic similarity between Korean and Ukrainian nasals [Shi21]. |
| `[ɲ]` | `нь` | `нь` before consonants/end; contextually `ні/ня/ню/нє` before vowels | **Approximation, relatively close.** Ukrainian has palatalized [nʲ], not necessarily a phonemic palatal nasal [ɲ]. Use Ukrainian spelling context, not a literal `ньі` sequence. |
| `[ŋ]` | `н` | `н` as a readable fallback; preserve [ŋ] in IPA metadata | **Approximation.** Standard Ukrainian has no separate velar nasal phoneme/grapheme. `нг` would add a stop and should not be inserted automatically. |
| `[ɾ]` | `р` | `р` | **Close in intervocalic contexts, approximate elsewhere.** Ukrainian /r/ is generally described as a trill but often has tap realizations; Shim’s broader ㄹ→Р/Л reflects context sensitivity [Shi21]. |
| `[l]` | `л` | `л` | **Close with a quality mismatch.** Ukrainian /l/ is often velarized [ɫ], whereas the Korean token may be a clearer lateral [l]. |
| `[ʎ]` | `ль` | `ль` or contextually softened `л` | **Approximation, relatively close.** Ukrainian [lʲ] is a useful target, though not identical to a palatal lateral. Note: [ʎ] is missing from the generic parser’s BASES list and needs parser coverage. |
| `[ɭ]` (optional) | unmapped | `л` only as a lossy fallback | **No adequate equivalent.** Retroflex lateral is not a standard Ukrainian segment. It is a speaker-/position-conditioned Korean variant and should remain candidate-only. |
| `[sʰ]` | `с` | `с'` | **Project convention:** apostrophe marks aspiration; the source ʰ remains visible in IPA/trace. |
| `[ɕʰ]` | `ш` | `с'ь` (contextual Ukrainian [sʲ] approximation plus aspiration marker) | **Approximation; review current mapping.** Ukrainian [sʲ] is closer in fronting/palatalization than postalveolar [ʃ]. A Japanese–Ukrainian feature-distance study also favours Ukrainian soft [sʲ] for [ɕ], but that is an analogy, not Korean-specific proof [Vak25]. Aspiration is marked by the project apostrophe and retained in IPA/trace. |
| `[s͈]` | `сс` | `сс` in shared/default and Narrow v36 | **Project fortition notation.** Doubling is an explicit practical cue for fortisness, not a claim of phonetic gemination; preserve `͈` in IPA/metadata. |
| `[ɕ͈]` (optional) | `шш` | `ссь` as a provisional Narrow candidate | **No exact equivalent.** The candidate preserves both fronting/softness and fortisness with project notation; it remains provisional and is not accepted output. |
| `[ʃ ʒ]` | `ш ж` | `ш ж` | **Close** when these are truly postalveolar fricatives. Ukrainian has the corresponding fricatives. |
| `[h]` | `г` | `г` as the project default; `х` is the voiceless/perceptual alternative | **Contested approximation.** Ukrainian [ɦ] matches glottal place/manner but differs in voicing; [x] matches voiceless frication but differs in place. Ishchenko’s English-[h] study found [ɦ] closer in spectral correlation but [x] closer to 23 listeners; its acoustic sample used one speaker and one stimulus per phone. Vakulenko’s earlier work favours [x]. Neither study is specifically about Korean [h] [On19, Vak11]. |
| `[ɦ]` | `г` | `г` | **Close.** This is the standard Ukrainian voiced glottal fricative reference. |
| `[x]` | `х` | `х` | **Close.** Ukrainian has the voiceless velar fricative [x]. |
| `[ç]` | provisional `хь` | `х` with Ukrainian contextual softening (`хі`, `хьо` etc.); do not emit standalone `хь` when the following vowel already encodes softness | **Approximation.** Ukrainian descriptions include half-palatalized [xʲ], but no independent ordinary grapheme for a standalone palatal fricative. Keep provisional until the project's spelling convention is explicit. |
| `[ɸʷ]` | provisional `ф` | `ф` | **Approximation.** [ɸʷ] is bilabial and labialized; Ukrainian [f] is labiodental. The closest practical fricative is `ф`, but the place/labialization mismatch remains. |
| `[ɸ]` (optional) | unmapped | `ф` as a lossy fallback | **Approximation.** Same bilabial-vs-labiodental caveat; candidate-only. |
| `[β]` | unmapped | `в` | **Approximation, plausible.** Ukrainian /в/ has context-dependent approximant realizations including bilabial [β̞], which is close in place and voicing but less constricted than a true [β] fricative [Pho19]. |
| `[ɣ]` | unmapped | `г` as a project fallback, with a dialect/analysis caveat | **Approximation; contested.** Some Ukrainian descriptions treat [ɣ] as a realization associated with `г`; the JIPA reference uses [ɦ] as the standard target and notes variability. Do not map [ɣ] to `ґ`, which is a plosive. |
| `[ʝ]` | unmapped | `й` as the default practical approximation; `гь` only if preserving frication is explicitly prioritized | **No exact equivalent.** Ukrainian [j] preserves palatal place and voicing but changes fricative manner to approximant; `гь` preserves frication but shifts place and is less natural as ordinary spelling. |

### 3.2 Vowels, glides and modifiers

| Narrow IPA phone / sequence | Current ClippyFirst mapping | Recommended Ukrainian practical target | Status / caveat |
|---|---|---|---|
| `[a̠]` | `а` | `а` | **Close/approximation.** Retraction is not encoded in Ukrainian spelling. |
| `[ɛ̝]` | `е` | `е` | **Close/approximation.** Raising is not encoded. Ukrainian /ɛ/ is the nearest ordinary vowel. |
| `[e̞]` | `е` | `е` | **Approximation.** Lowered [e] approaches Ukrainian /ɛ/; exact formant match is not established for this Korean profile. |
| `[ʌ̹]` | `о` | `о` | **Approximation.** Rounding/backness are useful matches, but height and tongue configuration differ from Ukrainian /ɔ/. |
| `[o̞]` | `о` | `о` | **Close/approximation.** Ukrainian /ɔ/ is the nearest target; lowering remains unencoded. |
| `[ø̞]` | unmapped | `о` as the project default (preserves rounding and is supported by the cited feature-distance analysis); `е` is a documented alternative if frontness is prioritized | **No Ukrainian equivalent.** There is no standard front rounded vowel. Vakulenko’s feature-distance model ranks Ukrainian /o/ among the nearest options for [ø], but this is a model-based distance, not a Korean–Ukrainian acoustic experiment [Vak22b]. The current adapter has `ø→ве`, not an exact `ø̞` mapping; `ве` adds a consonant and is not a monophthong match. |
| `[ɯ]` | `и` | `и` | **Approximation, moderate confidence.** This preserves unroundedness better than `у`; Ukrainian /и/ is itself centrally/retracted and variable. Do not confuse this token with [ɨ], which is parser-supported but not the selected Narrow v36 phone [Vak18, Cav25]. |
| `[y]` | provisional `ві` | `у` as the project default; `і` is the frontness-preserving alternative | **No Ukrainian equivalent.** [y] is a front rounded high vowel. The current `ві` introduces a consonant and should not be described as a direct vowel match. Feature-distance work favours /u/ as a practical nearest candidate, but this is model-derived [Vak22b]. |
| `[ɘː]` (optional) | unmapped | No default Ukrainian spelling; keep as IPA/metadata | **No secure equivalent.** Neither central vowel quality nor contrastive vowel length has a direct standard-Ukrainian graphemic counterpart. Do not silently map it to `е` or `и`. |
| `[i u]` | `і у` | `і у` | **Close.** |
| `[ja̠]` | base `ja→я`; no exact modified-sequence row | `я` | **Close as a practical sequence.** Add an exact alias if the runtime is intended to accept [ja̠]; do not strip the diacritic before provenance capture. |
| `[jɛ̝]` | base `jɛ→є`; no exact modified-sequence row | `є` | **Close as a practical sequence.** Exact narrow sequence is currently not covered by the target table. |
| `[jʌ̹]` | `йо` | `йо` | **Approximation.** The source is an approximant + rounded vowel; target sequence is readable but not a segment identity. |
| `[je̞]` | base `je→є`; no exact modified-sequence row | `є` | **Close as a practical sequence.** Exact narrow sequence is currently not covered by the target table. |
| `[jo ju]` | `йо ю` | `йо ю` | **Close as practical sequences.** |
| `[wa̠]` | base `wa→ва`; no exact modified-sequence row | `ва` | **Approximation.** Ukrainian `в` can have approximant [w]-like realizations in particular contexts, but is not universally [w]. |
| `[wɛ̝]` | base `wɛ→ве`; no exact modified-sequence row | `ве` | **Approximation.** |
| `[wʌ̹]` | base `wʌ→во`; no exact modified-sequence row | `во` | **Approximation.** |
| `[we̞]` | base `we→ве`; no exact modified-sequence row | `ве` | **Approximation.** |
| `[ɰi]` | provisional `ий` | `йі` as the order-preserving sequence; use orthographic `ї` at word start where Ukrainian spelling permits it | **Low-confidence approximation.** [ɰ] is a velar approximant; Ukrainian [j] is palatal. Current `ий` reverses the source sequence order (vowel + glide), so it should not be treated as a close phonetic rendering. Generic parser currently lacks base [ɰ]. |
| `[wi]` (optional) | `ві` | `ві` | **Approximation.** Preserve as an optional source-context candidate only. |
| `[ɥi]` (optional) | unmapped | no default; `ві` only as a broad fallback | **No close equivalent.** Ukrainian has no labio-palatal approximant phoneme. |
| `[ɲi]` (optional) | no exact mapping | `ні` | **Approximation.** Ukrainian `н` before `і` already gives a softened consonant; avoid `ньі`. |
| `[ɲja̠]` | `ня` | `ня` | **Approximation, readable.** |
| `[ɲjʌ̹]` | `ньо` | `ньо` | **Approximation, readable.** |
| `[ɲju]` | `нью` | `нью` | **Approximation, readable.** |
| `[ː]` | removed from Ukrainian output; retained in IPA feature trace | no extra letter | **No ordinary Ukrainian vowel-length mark.** The profile's [ɘː] alternative must remain explicit rather than silently losing its entire vowel token. |
| `[ʰ]` | selected mappings use project apostrophe or base target | no standard Ukrainian mark; retain aspiration in metadata | **No equivalent.** Apostrophe in Ukrainian orthography does not mean aspiration. |
| `[͈]` | project doubling for selected fortis phones | doubled target base, with exact phone-specific mapping | **No direct diacritic equivalent.** Doubling is a project spelling cue, not a claim of gemination; preserve ͈ in IPA/trace. |
| `[̚]` | stripped to base `к/т/п` | base target; preserve release status in metadata | **No ordinary spelling equivalent.** |
| `[ʲ]` | context-specific sequences / candidate variants | use Ukrainian soft-consonant spelling contextually (`нь`, `ль`, `сь`, `ці`, etc.) | **Approximation.** Ukrainian softness is not encoded by a universal post-segment mark. |
| `[ʷ]` | current [ɸʷ]→`ф` provisional | `ф` with labialization feature retained in metadata | **No orthographic labialization marker.** |
| Tie bar `͡` | removed from target spelling; affricates have explicit tie-bar rows | no target character; map as one affricate | **Structural.** Do not split a tied affricate into unrelated segments. |
| Syllable dot `.` | removed from visible/copyable IPA and target spelling | preserve boundaries internally | **Structural.** Keep alignment data; omit only in presentation. |


## 3.3 Initial evidence-based recommendations (historical; current Narrow v36 choices are in the runtime table below)

This subsection resolves the alternatives above into one default practical target per selected Narrow v36 phone. “Default” means the closest usable Ukrainian spelling under the project's IPA-first policy; it does not claim identity. The original IPA, modifiers, and mapping trace remain available so that contrasts lost in Ukrainian spelling are not erased from the record.

| Source IPA | Default Ukrainian target | Why this target wins | What is lost / alternative |
|---|---|---|---|
| `[t͡ɕ]` | `ч` | Uniform project target for Native and Narrow v36; the previous `ць` choice is superseded. | The source remains an alveolo-palatal affricate in IPA. `ч` is a practical Ukrainian target, not a claim that the source and target phones are identical. The target policy prioritizes consistent rendering across all engines and profiles. |
| `[d͡ʑ]` | `дж` | The practical target follows the project's selected voiced-ㅈ convention. | This is an approximation: Ukrainian `дж` is not an exact alveolo-palatal [d͡ʑ]. The IPA and trace retain the source place distinction. |
| `[t͡ɕ͈]` | `чч` | Project-selected fortis-affricate spelling, shared across profiles. | Fortisness is shown by doubling the shared base target `ч`; this is not a claim that Korean fortisness equals Ukrainian gemination. Preserve `͈` in IPA/metadata. |
| `[t͡ɕʰ]` | `ч'` | Follow the direct Korean–Ukrainian ㅊ→ч practical precedent. | The exact alveolo-palatal place is not represented by Ukrainian ч; the project apostrophe marks aspiration, and the source phone remains explicit in IPA/metadata. |
| `[ɕʰ]` | `с'ь` | Ukrainian [sʲ] is a fronted/palatalized voiceless sibilant; `сіль` and `сьогодні` illustrate ordinary Ukrainian soft-`с` spelling. This is closer in fronting than `ш` [ʃ]. | [ɕ] is alveolo-palatal and has a different frication spectrum; aspiration is marked by the project apostrophe and retained in IPA/trace. Japanese–Ukrainian [ɕ] evidence is analogy only, not direct Korean validation. |
| `[h]` | `г` | Keeps the glottal place and fricative manner by using Ukrainian /г/ [ɦ]. | Voicing differs: Korean [h] is voiceless. `х` preserves voiceless frication but shifts to velar place. Ishchenko (2019) found listener preference for [x] with English [h], but its acoustic and perceptual results conflict and are not Korean-specific. The existing `г` choice remains a project convention, not an exact match. |
| `[ç]` | `х` with contextual softness | Ukrainian has a softened [xʲ] realization; use the spelling context to encode it (e.g. `хі`, or `хьо` before a non-front vowel) rather than inserting a free-standing `ь` mechanically. | [ç] is palatal, while Ukrainian [xʲ] is a softened velar. Keep the exact [ç] in IPA. This replaces the provisional blanket `хь` recommendation with a context-sensitive target rule. |
| `[ɸʷ]` | `ф` | It is the closest Ukrainian voiceless fricative at the labial edge; compare [f] in `факт`. | Korean [ɸʷ] is bilabial and rounded; Ukrainian [f] is labiodental. Retain labialization in IPA/metadata. |
| `[β]` | `в` | Strong target-side evidence: Vakulenko (2019) documents Ukrainian /в/ realizations [β̞] and even constrictional [β] in specific environments; examples include `Рівне` and `мавпи`. This is a much stronger match than a generic `б` or `у`. | Korean [β] may be more constricted than Ukrainian approximant [β̞]; use `в`, not a claim of exact identity. |
| `[ɣ]` | `г` | A Ukrainian voiced velar/related fricative realization is documented in the competing Vakulenko (2019) analysis; it is closer than `ґ`, which is a stop. | The mainstream JIPA description centers Ukrainian /г/ on [ɦ] and does not make [ɣ] its unqualified default. Therefore mark the correspondence approximate/analysis-dependent, not exact. |
| `[ʝ]` | `й` | Keeps palatal place and voicing; it is preferable as the practical default to a glottal `г` plus a nonstandard `ь`. | It changes fricative manner to approximant. `гь` preserves frication more strongly but shifts place and is less natural as ordinary Ukrainian spelling. |
| `[ø̞]` | `о` | No Ukrainian front-rounded vowel exists. The project prioritizes rounding and a mid/open-mid target; Vakulenko's feature-distance work ranks Ukrainian /o/ among the nearest candidates. | Frontness is lost. `е` preserves frontness and height more closely but loses rounding; retain this as a documented alternative, not a second default. |
| `[y]` (optional) | `у` | Preserves high vowel height and rounding; the cited feature-distance analysis favours /u/ as a practical candidate. | Frontness is lost. `і` preserves frontness but loses rounding. Do not use `ві`: it adds a consonant to a monophthong. |
| `[ɰi]` | `йі` | Preserves the source order glide → vowel, unlike the existing `ий` which reverses it. At word start, Ukrainian `ї` can encode [ji] if the orthographic context allows it. | Ukrainian [j] is palatal, not velar [ɰ]. This is a sequence-level readability compromise; retain [ɰi] in IPA. |
| `[k͈ t͈ p͈]` | `кк тт пп` | Project fortition notation, consistent with the existing canonical correspondence table. | Doubling is the project's practical notation for fortisness, not a claim of phonetic gemination; source `͈` remains inspectable in IPA/metadata. |
| `[kʰ tʰ pʰ]` | `к т п` | Shim (2021) reports no Ukrainian consonant counterpart for the aspirated Korean series; plain base letters are the least misleading practical spelling. | Aspiration is lost in Ukrainian orthography; retain `ʰ` in IPA/metadata. Do not use apostrophe, which in Ukrainian orthography signals a different boundary/softness condition, not aspiration. |
| `[s͈]` | `сс` | Project fortition notation, consistent with the canonical correspondence table. | Doubling is an explicit practical cue for fortisness, not a claim of phonetic gemination; preserve `͈` in IPA/metadata. |

### Worked comparison examples

- **Affricate place:** Ukrainian `ці` contains [t͡sʲ], and `дзьоб` contains [d͡zʲ]; `час` and `джміль` illustrate the more postalveolar [t͡ʃ]/[d͡ʒ] targets. For Korean [t͡ɕ d͡ʑ], all target profiles use `ч/дж` as the selected practical pair; the source IPA retains the precise alveolo-palatal place. This is a feature-based choice; Shim (2021)'s Hangul-level `дж / ц(дз) / ч` proposal is retained as a competing practical convention, not misrepresented as token-level IPA evidence.
- **Soft sibilant:** Ukrainian `сіль` / `сьогодні` show that `сь` is an ordinary orthographic way to produce [sʲ]. It is a closer fronted target for [ɕ] than `ш` [ʃ], though it does not reproduce the full alveolo-palatal spectrum or aspiration.
- **Bilabial approximant/fricative:** Vakulenko (2019) reports Ukrainian [β̞] in `мавпи` and [β] in `Рівне` in specific positions. That gives [β]→`в` a concrete Ukrainian phonetic basis, with a constriction-strength caveat.
- **[h] is not settled by a single paper:** Ishchenko (2019) found acoustic [ɦ] similarity but listener preference for [x] for English [h]. Because Korean [h] is not the same experimental stimulus, the project keeps `г` as a place-preserving default and documents `х` as the voiceless/perceptual alternative.
- **[ø̞] and [y]:** the Ukrainian vowel inventory has no front-rounded counterparts. `о` and `у` are the chosen rounding-preserving practical targets; `е` and `і` are the frontness-preserving alternatives. These are project choices informed by feature comparison, not experimentally measured Korean→Ukrainian confusion scores.

### Decision rule applied

When no exact Ukrainian counterpart exists, rank candidates in this order: (1) preserve manner and voicing where doing so does not cause a major place mismatch; (2) preserve place/fronting and secondary articulation; (3) preserve vowel height/backness/rounding according to the most salient contrast in the source; (4) prefer an ordinary Ukrainian spelling over an invented grapheme sequence. Any feature that cannot be represented is retained in the IPA/metadata trace. Direct Korean–Ukrainian studies are treated as strong evidence for broad category correspondences, but a selected surface IPA phone takes precedence over an underlying Hangul category when the two conflict.

## 4. Evidence summary and conflicts

### Direct Korean–Ukrainian evidence

1. **Hyunju Shim (2021), “A Study on the Correspondence between Korean and Ukrainian consonants through Comparison of Acoustic Features”, Journal of the International Network for Korean Language and Culture 18(2), 147–174.** DOI: [10.15652/ink.2021.18.2.147](https://doi.org/10.15652/ink.2021.18.2.147). The abstract reports acoustic comparison of Ukrainian utterance data and practical correspondences: Korean ㄴ/ㅁ/ㄹ with Ukrainian н/м/р or л; ㄱ/ㄷ/ㅂ with ґ/д/б; ㄲ/ㄸ/ㅃ with к/т/п; no Ukrainian match for aspirated ㅋ/ㅌ/ㅍ or tense ㅆ; and ㅈ/ㅉ/ㅊ with дж/ц-or-дз/ч. This is the strongest direct cross-language starting point, but it is a Hangul-category/learner-oriented proposal, not a token-by-token IPA crosswalk for this Narrow profile.
2. **Hyunju Shim (2022), “An Analysis of Perceptual Correspondence between Korean Obstruents and that of Ukrainian”, Humanities Studies East and West.** DOI: [10.37498/hsew.2022.02.62.67](https://doi.org/10.37498/hsew.2022.02.62.67). The perceptual experiment reports that Ukrainian learners often collapse Korean three-way obstruent contrasts, especially lenis vs fortis, and do not reliably use VOT/F0 cues. This supports explicitly documenting contrast loss in Ukrainian spelling; it does not show that the source phones themselves are indistinguishable.
3. **Cho, Jun & Ladefoged (2002), “Acoustic and aerodynamic correlates of Korean stops and fricatives”, Journal of Phonetics 30, 193–228.** DOI: [10.1006/jpho.2001.0153](https://doi.org/10.1006/jpho.2001.0153). Korean stop categories use multiple acoustic/aerodynamic cues; mapping must use the actual surface IPA phone and not infer voicing from the phonological label “lenis”.

### Ukrainian target-side evidence

4. **Pompino-Marschall, Steriopolo & Żygis (2017), “Ukrainian”, Journal of the International Phonetic Association 47(3), 349–357.** DOI: [10.1017/S0025100316000372](https://doi.org/10.1017/S0025100316000372). Provides the reference consonant/vowel inventories, affricates, palatalized and half-palatalized allophones, /ɦ/ vs [x] contextual behavior, and the six-vowel system. The authors note limited and sometimes conflicting instrumental phonetics and that the illustration is based on one speaker.
5. **Vakulenko (2018), “Ukrainian vowel phones in the IPA context”, Govor 35(2), 189–214.** DOI: [10.22210/govor.2018.35.11](https://doi.org/10.22210/govor.2018.35.11). Provides acoustic/articulatory analysis and a more detailed Ukrainian vowel phone inventory; useful for vowel quality but does not directly compare Korean Narrow tokens.
6. **Ćavar, Rudman, Nagaraj & Peters (2025), “High Central Vowels in Polish, Ukrainian and Russian”, Journal of the International Phonetic Association.** DOI: [10.1017/S0025100325000040](https://doi.org/10.1017/S0025100325000040). Ultrasound results show substantial variation in Ukrainian high central(ized) vowel articulation; do not assume Ukrainian /и/ is a fixed [ɨ] or a direct equivalent of Korean [ɯ].
7. **Vakulenko (2019), “Ukrainian Consonant Phones in the IPA Context with Special Reference to /v/ and /gh/”, Linguistica Online 22.** Stable locator: [PDF](https://www.phil.muni.cz/linguistica/art/vakulenko/vak-001.pdf). Useful for the context-dependent approximant-like realizations of Ukrainian /в/ and competing descriptions of /г/. Some claims differ from the JIPA reference, so use it as a competing analysis rather than the sole standard.

### Contested [h] correspondence

8. **Ishchenko (2019), “On transliteration of words contained ‘h’ from English to Ukrainian (experimental phonetic study)”, Writings in Romance-Germanic Philology 1(42), 31–41.** DOI: [10.18524/2307-4604.2019.1(42).155165](https://doi.org/10.18524/2307-4604.2019.1(42).155165). The acoustic comparison used one IPA-database speaker and one sample per phone; it found higher spectral correlation for [h]–[ɦ]. The listening experiment used 23 listeners and favoured [h]–[x]. This is a genuine conflict between acoustic and perceptual criteria, not a basis for calling either mapping exact.
9. **Vakulenko (2011), “Акустичні параметри українських звуків [х], [г] і англійського [h]”.** Stable locator: [Semantic Scholar record](https://www.semanticscholar.org/paper/630f956d33d61db11c1fa6d3c3429891ed0d6495). The study argues for [x] as the English [h] counterpart. This conflicts with the spectral result in Ishchenko (2019); neither is a direct Korean [h] experiment.

### Feature-distance analogy (not direct Korean evidence)

10. **Vakulenko (2022), “Unified Parametrization of Phonetic Features and Numerical Calculation of Phonetic Distances between Speech Sounds”, Journal of Quantitative Linguistics.** DOI: [10.1080/09296174.2022.2095751](https://doi.org/10.1080/09296174.2022.2095751). Provides a feature-distance model that can rank candidate targets, but the distances are model-derived rather than measured Korean–Ukrainian perceptual confusions.
11. **Vakulenko (2025), “A quantitative approach to practical transcription of Japanese names into Ukrainian”, Russian Linguistics.** DOI: [10.1007/s11185-025-09321-x](https://doi.org/10.1007/s11185-025-09321-x). Its analysis favours Ukrainian soft alveolars for Japanese [ɕ, ʑ, t͡ɕ, d͡ʑ]. This is a useful articulatory analogy for Korean alveolo-palatal phones, but Japanese-specific findings must not be presented as Korean experimental validation.

## 5. Historical pre-overlay adapter gaps (superseded by the runtime implementation below)

This section records the state before the 104-row Narrow overlay was implemented. It is retained for audit history and is not a current gap list: selected coverage is now 57/57 (28 profile-specific and 29 inherited), while 27 optional rows remain provisional and candidate-only.

The current generated browser target map has 93 rows. Comparing it with the repository-derived Narrow v36 outputs shows:

- **Selected Narrow consonants with no current direct target row:** [ʝ], [ɣ], [β]. The choices are now adjudicated in §3.3 (`й`, `г`, `в` respectively); runtime rows and parser parity are still missing.
- **Selected Narrow vowel phone with no direct target row:** [ø̞]. The project default is `о` (rounding priority); `е` remains the frontness-priority alternative, not a claimed equivalent.
- **Selected narrow modified sequences not explicitly covered:** [ja̠], [jɛ̝], [je̞], [wa̠], [wɛ̝], [wʌ̹], [we̞]. Existing mappings for unmodified bases do not cover these because the IPA adapter is exact-token/sequence based.
- **Provisional mappings that default rendering blocks:** [ç]→хь, [ɸʷ]→ф, [y]→ві, [ø]→ве, [ɰi]→ий, and one composed [kʰjʌ] sequence. Provisional means candidate-only, not a confirmed default output.
- **Selected IPA forms the generic parser cannot tokenize:** [ʎ] and [ɰi] (because base [ʎ] and [ɰ] are absent from its BASES). Optional [ɘː] and [cç] also need parser support if they are ever promoted.
- **Optional candidates without complete target coverage:** [ɭ], [ɸ], [ʃʰ], [ʃ͈], [ɥi], [ɲi], [ɘː], [cç], and several composed liquid-/h/ sequences.

This means “the adapter has a table” is not the same as “every Narrow v36 output has a usable Ukrainian result”. The correct current behavior for unresolved phones is fail-closed.

## 6. Historical implementation queue (closed by the runtime implementation below)

The implementation items below were completed by the profile-isolated overlay, generated Browser projection, parser update, and Python/Browser regression expansion. Remaining work is evidence/acceptance work, not a missing selected-v36 mapping row.

1. Add an explicit profile manifest test that enumerates selected Narrow v36 outputs separately from optional candidates.
2. Add exact target rows for selected modified vowel sequences [ja̠], [jɛ̝], [je̞], [wa̠], [wɛ̝], [wʌ̹], [we̞] after choosing the project’s spelling policy; never strip quality diacritics silently.
3. Apply the current project-wide target policy: [t͡ɕ]→ч, [t͡ɕ͈]→чч, [t͡ɕʰ]→ч', [d͡ʑ]→дж, [sʰ]→с', [ɕʰ]→с'ь in Narrow, [β]→в, [ɣ]→г (profile/context-dependent), [ʝ]→й, [ø̞]→е, [y]→і, and [ɰi]→йі only in the licensed Narrow genitive exception.
4. Preserve the selected project conventions: double Ukrainian consonants for fortisness and retain aspiration apostrophes, while preserving the original IPA modifiers in the trace. Regression tests must assert both layers.
5. Implement context-sensitive [ç]→х softening and add exact selected quality-marked glide-vowel sequence rows. Keep [h]→г as the project default, with [х] documented as the perceptual/voiceless alternative.
6. Bring the parser's accepted IPA inventory into parity with the profile only for phones the runtime actually needs (at minimum [ʎ] and [ɰ]); keep optional candidate-only symbols separate.
7. Add regression tests for NFC/NFD, tie-bar forms, combining diacritics, and the distinction between selected outputs and candidate-only variants.

An independent Ukrainian gold set is not required to publish the authored convention as a clearly labelled research candidate. It is required for quantitative target-accuracy claims, independent comparative validation, or production certification.


## Runtime implementation decisions — 2026-12-09

The research comparison has now been implemented as a **profile-isolated Narrow v36 target map**. Earlier gap tables and candidate recommendations in this report record the pre-implementation state; the runtime decision table in this section supersedes their target choices for Narrow v36. It is not a global rewrite of the shared Native/default correspondences. The runtime profile key is `clippyfirst-korean-narrow-contextual-allophones-v36`; only a typed result carrying that exact profile selects `data/korean/narrow_v36_ipa_target_overrides.csv`. At this 2026-12-09 implementation snapshot, Native and unprofiled callers used the shared registries; on 2026-12-21 the shared [sʰ] row was corrected to `с'` without changing the profile-isolated Narrow overlay.

The Narrow v36 registry contains 111 unique IPA keys: 83 model-selected practical correspondences and 28 provisional optional/candidate-only correspondences. The selected profile inventory has 57 items: 28 are profile-specific overrides and 29 inherit shared/default correspondences. “Model-selected” means an explicit authored nearest-target decision, not an independently established Ukrainian gold label. Notes distinguish exact matches from approximations and state which source feature is lost. Candidate-only rows remain provisional and require the existing research-candidate opt-in.

| Narrow v36 IPA | Ukrainian output | Decision | Rationale / loss |
|---|---|---|---|
| `[k͈ t͈ p͈ s͈]` | `кк тт пп сс` | project fortition notation | The project explicitly preserves fortisness by doubling the selected Ukrainian consonant; ͈ remains visible in IPA/trace. This is a practical notation choice, not a claim of phonetic gemination. |
| `[kʰ tʰ pʰ]` | `к' т' п'` | nearest base + project aspiration marker | The apostrophe is a project-specific aspiration marker, not standard Ukrainian orthography; original ʰ remains inspectable in IPA/trace. |
| `[t͡ɕ]` / `[t͡ɕ͈]` | `ч` / `чч` | shared base + project fortition notation | The alveolo-palatal affricate uses the same `ч` base across Native and Narrow; fortisness is represented by doubling it as `чч`. |
| `[t͡ɕʰ]` | `ч'` | nearest | Direct Korean–Ukrainian category comparison (Shim 2021) maps aspirated ㅊ to ч; the apostrophe marks aspiration; source IPA remains in the trace. |
| `[d͡ʑ]` | `дж` | project practical target | Aligned with the shared IPA target map and the project's selected voiced-ㅈ convention. It is an approximation of alveolo-palatal [d͡ʑ], not an assertion of identity with postalveolar [d͡ʒ]. |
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

The optional variants `[ɭ lʲ ɭɭ ɭʎ ʎʎ ɲi ɥi ɸ ɕ͈ ʃʰ ʃ͈ kx cç kç ɘ ø ɛ ɕ wi kʰjʌ ɕʰɥi]` receive provisional, traceable candidates only. The optional fortis-sibilant candidates preserve the same doubling convention: `[ɕ͈]→ссь` and `[ʃ͈]→шш`; both remain provisional and cannot enter accepted output by default. They do not become selected Korean phones, and the upstream profile still controls whether a variant is emitted. The existing `[ʎ]→ль`, `[ɲ]→нь`, `[ɡ]→ґ`, `[ɦ]→г`, `[x]→х`, `[ŋ]→н`, `[ɾ]→р`, and `[l]→л` mappings remain available as shared/default correspondences; they are not rewritten by this Narrow-only change.

**Evidence boundary:** Shim (2021) directly compares Korean and Ukrainian consonant categories, but its Hangul-category correspondences do not by themselves determine every Narrow surface phone. The JIPA Ukrainian description grounds the receiving-language consonant/vowel inventory; Vakulenko (2022) provides a feature-distance framework, not a token-specific measured distance for every pair. The vowel choices above are therefore transparent project decisions from articulatory/acoustic feature priorities, not claimed pairwise experimental results. The conflicting [h] literature remains unchanged: [h]→г is the existing documented project decision, with the [ɦ]/[x] disagreement disclosed in the research report. Sources S087–S094 record the principal references.

**Cross-profile invariant:** both the default and Narrow v36 target maps produce `t͡ɕ→ч`, `t͡ɕ͈→чч`, `t͡ɕʰ→ч'`, `d͡ʑ→дж`, and `k͈→кк`; the Narrow v36 profile must produce the same affricate outputs as the shared adapter: `t͡ɕ→ч`, `t͡ɕ͈→чч`, `t͡ɕʰ→ч'`, `d͡ʑ→дж`, while preserving the established stop/sibilant fortition mappings `k͈→кк`, `t͈→тт`, `p͈→пп`, and `s͈→сс`. Python and Browser tests assert both sides of this boundary. No Native IPA generator or Native target rule is changed.


### Ukrainian soft-consonant spelling sequences

Narrow-only longest-match sequence entries cover the selected affricates `[t͡ɕ, t͡ɕ͈, t͡ɕʰ, d͡ʑ]`, soft sibilant `[ɕʰ]`, and palatal lateral `[ʎ]` before the selected vowel qualities. The alveolo-palatal series preserves its common target base: `[t͡ɕa̠]→ча`, `[t͡ɕ͈a̠]→чча`, `[t͡ɕʰa̠]→ч'а`, `[d͡ʑu]→джу`, `[ɕʰi]→с'і`, and `[ʎi]→лі`. The explicit sequences preserve traceability and prevent accidental profile-dependent substitutions; each full IPA sequence remains one inspectable mapping-trace token. Before [ɯ], the candidate forms `чи/ччи/джи/сьи/льи` remain provisional because the source-vowel correspondence is not accepted.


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


## Narrow v36 aspiration marker — 2026-12-09

The Narrow v36 target adapter marks aspirated consonants with an apostrophe immediately after the Ukrainian target consonant: [kʰ] → к', [tʰ] → т', [pʰ] → п', [t͡ɕʰ] → ч', and [sʰ] → с'. The palatalized sibilant [ɕʰ] is rendered с'ь; optional [ʃʰ] remains provisional as ш'. Sequence mappings preserve the marker before the following vowel (for example [t͡ɕʰa̠] → ч'а and [ɕʰi] → с'і). This apostrophe is a project-specific aspiration marker, not a claim about standard Ukrainian orthographic apostrophe usage. Original IPA, including ʰ and palatalization, remains in the trace. The Narrow-only registry contains 111 unique rows (83 model-selected, 28 provisional). On 2026-12-21 the shared/default [sʰ] mapping was aligned to `с'`; other Narrow-specific mappings remain profile-isolated.


## 2026-12-10 — Exhaustive finite Narrow v36 combination audit

The previous 57-item inventory check established individual phone/sequence coverage but did not establish closure under consonant–vowel composition. A finite combinatorial pass found missing palatal-nasal sequences that were not exposed by the single-item tests:

- [ɲa̠] had been decomposed through the unmarked [ɲa] prefix and left the combining retraction mark unmapped.
- [ɲʌ̹] and [ɲo̞] likewise lacked complete longest-match entries.
- The front-vowel combinations [ɲe̞], [ɲɛ̝], [ɲø̞] could fall through to malformed "нье" concatenations.
- [ɲɯ] could fall through to "ньи" as if it were selected, although this nonstandard Ukrainian spelling must remain a research candidate.

### Palatal nasal vowel sequences

Seven explicit rows were added: six model-selected project spelling decisions (ɲa̠→ня, ɲʌ̹→ньо, ɲo̞→ньо, ɲe̞→нє, ɲɛ̝→нє, ɲø̞→нє) and one provisional candidate (ɲɯ→ньи). The source IPA and vowel diacritics remain intact in the trace. The front-vowel "нє" spellings encode the soft nasal without the invalid "нье" sequence; the ɲɯ candidate stays withheld by default.

**Updated registry:** 111 unique Narrow keys: 83 model-selected and 28 provisional. The original selected profile inventory remains 57/57 covered (28 profile-specific mappings plus 29 inherited mappings); the seven added rows expand compositional closure rather than changing the selected-phone manifest.

**Finite exhaustive test domain:**
- 37 selected consonant phone units × 9 selected vowel nuclei = 333 onset–nucleus pairs. Browser and Python suites now enumerate all 333 CV pairs directly, in addition to the longer CVC cases.
- 37 × 9 × 37 = **12,321 C–V–C render sequences**. Browser and Python suites enumerate all of them, assert complete IPA trace consumption and identical default/candidate gating, and check that every provisional combination remains candidate-only. The expected provisional CVC count is 296; no CVC combination is left unmapped.
- All 20 non-tie IPA modifier symbols are tested singly and in every ordered pair on all 57 selected v36 units (37 consonants, 9 vowel nuclei, 11 glide–vowel sequences): 1,140 single-mark cases and 22,800 ordered two-mark cases (23,940 total). Browser and Python assert explicit mapping or fail-closed behavior.
- The six common tied affricates (t͡s, d͡z, t͡ɕ, d͡ʑ, t͡ʃ, d͡ʒ) are parsed as atomic units. An unsupported tie-bar sequence is not treated as an ordinary modifier.
- ː is now accepted only after a vowel base (including a vowel with quality diacritics or a glide–vowel sequence). Misplaced/duplicate length markers and consonant length are rejected rather than silently stripped. ˑ remains unsupported and fail-closed.

**Evidence boundary:** these tests prove finite renderer closure and deterministic gating, not that all 12,321 CVC sequences are phonotactically legal Korean syllables, nor that the Ukrainian target choices are independently optimal. Phonotactic legality and Ukrainian target accuracy remain separate linguistic-review gates.


### Follow-up runtime and lexical-length corrections — 2026-12-10

The expanded CI pass caught and repaired three implementation/test issues:

- A browser registry test still expected the earlier 104-row / 77-selected / 27-provisional registry after seven [ɲ]+vowel rows had been added. It now asserts 111 unique mapping IDs, 83 model-selected rows and 28 provisional rows.
- A length-only IPA input (ː, or separators plus ː) is now reported as having no renderable IPA segments, not as a successful empty target. Misplaced length markers such as [a.ː] are validated against the complete IPA string before syllable splitting, so Browser and Python reject them consistently.
- The NIKL-derived Hangul alternative [한ː게] had been serialized incorrectly as [hanː|ɡe], placing the length mark after the coda. The project-derived IPA is corrected to [haːn|ɡe]. Tests accept [haːn] and reject [hanː]; the dictionary still attests Hangul pronunciation, not IPA or Ukrainian spelling.

**Verification on implementation head** [ef832bbc097929dffd330e882de6dc82198e4b26](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/commit/ef832bbc097929dffd330e882de6dc82198e4b26):
- Browser tests: **1,843 passed, 0 failed**.
- Python regression suites: PASS on Python 3.11, 3.12 and 3.13.
- System Verify, clean wheel installation, generated IPA target-data check, source-rights gate, Narrow Exact/CER, master/research artifacts, editorial review and Pages deployment: PASS.
- Official NIKL metadata-only inventory: SKIPPED by policy, not passed.
- Multi-engine diagnostic run [48512537934](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/48512537934) was still pending with no jobs assigned at the time of this note.

The combinatorial tests establish deterministic rendering and fail-closed behavior within the stated finite domain. They do not establish that every enumerated CVC is a legal Korean syllable or that Ukrainian approximations are independently optimal.
