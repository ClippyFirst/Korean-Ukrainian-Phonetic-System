# Narrow coda-lateral evidence-context v20 implementation plan

> Continuation of the existing Narrow research profile. Execute with Superpowers TDD; do not create a parallel engine.

**Goal:** Make optional coda [ɭ] candidates inspectable against the actual contextual variables and limitations in published Korean coda-/l/ studies. No automatic [ɭ] selection or primary IPA change.

**Architecture:** Preserve primary Narrow/Broad/Standard/phonemic and Ukrainian output. Add source-conditioned metadata to the existing unselected coda-[ɭ] candidate in Python and browser implementations. Aggregate candidate coverage and candidate-oracle rescues by that metadata in the paired diagnostic. Keep CoG effects typed as gradient population-level findings, never probabilities or categorical phone rules.

## Evidence reviewed

- Crosby & Dalola (2021), DOI `10.3765/plsa.v6i1.5002`: the sample's auditory place coding gives retroflex proportions of approximately 6.8% preconsonantally (15/222), 11.7% before /h/ (12/103), and 51.7% before a pause (263/508). The fitted odds ratios are 3.204 preconsonantally, 6.972 pre-/h/, and 54.839 pre-pausally. Word-final without pause was not significant (OR 1.570, p=.597). This is a small, task-specific sample and does not license inferring pause from word-final spelling.
- Crosby (2024), DOI `10.20405/kl.2024.02.102.63`: auditory classification of 23 speakers (13 Central, 8 Gyeongsang, 2 Jeolla); retroflexion is socially/dialectally conditioned and is reported more often word-finally, before /h/, and after non-high/back/rounded vowels. Speaker, dialect, and style cannot be inferred from Hangul text.
- Crosby & Seo (2025), DOI `10.13064/ksss.2025.17.3.001`: semi-spontaneous speech from 30 speakers in their 20s; 1,624 coda tokens from 208 word types retained for the final models. CoG is a continuous index of degree of retroflexion, not a categorical [ɭ] label. The final normalized-CoG model reports:
  - preceding back vowel vs front: −243.94 Hz, p<.001;
  - following labial: −228.24 Hz, p<.001;
  - following velar: −150.88 Hz, p<.001;
  - following glottal: −226.09 Hz, p<.001;
  - following post-alveolar: +44.50 Hz, p=.090 (not significant vs alveolar reference);
  - polysyllabic word-final: +109.26 Hz, p=.006;
  - polysyllabic word-medial: +139.15 Hz, p=.004;
  - geminate: −19.87 Hz, p=.719 (not significant vs monosyllabic word-final reference).
  Raw and normalized models agree on the major language-internal effects. The paper codes /ㅏ, ㅓ, ㅗ, ㅜ, ㅡ/ as back and /ㅐ/~/ㅔ/, /ㅣ/ as front; diphthongs were excluded from the final model. A following alveolar consonant is the reference level. These are group-level CoG effects, not token-level IPA decisions.

## Implementation contract

- [x] Profile ID/version advanced consistently to `clippyfirst-korean-narrow-contextual-allophones-v20` / 20.
- [x] Python and browser emit `source_conditioning` only on the existing optional coda-[ɭ] candidate.
- [x] Preceding vowel class matches the study's exact monophthong coding; diphthongs/unknowns are marked unmodeled.
- [x] Following place distinguishes labial, alveolar, post-alveolar, velar, glottal and unknown/word-final contexts; ㅅ/ㅆ use the engine's high-front sibilant context set (ㅣ/ㅖ/ㅑ) rather than being assigned one place unconditionally.
- [x] Word position distinguishes monosyllabic word-final, polysyllabic word-final and polysyllabic word-medial; geminate is separately identified.
- [x] Post-alveolar effect is marked non-significant; geminate evidence is marked mixed across 2021 F3, 2021 auditory place labels, and 2025 normalized CoG.
- [x] Pause is explicitly marked `not_observable_from_orthography`; punctuation/word-final spelling is not treated as proof of an acoustic pause.
- [x] Candidate remains unselected. Primary Narrow, Broad/Standard, phonemic and Ukrainian target outputs are unchanged.
- [x] Paired benchmark script now reports variant coverage and candidate-oracle rescues by `source_conditioning`, in addition to the existing environment/error-signature aggregates.
- [ ] Final-head System Verify, Python/Node suites, source-rights gate, production build, generated-page checks and paired benchmark are pending on the latest branch head.
- [ ] Update this plan, master handoff, coverage matrix and final audit with exact final workflow IDs and artifact results after verification.

## TDD / verification ledger

- [x] Initial context-classification tests exposed the old incorrect coding (e.g. /ㅏ/ as low-central and pre-/h/ as a separate word-position class).
- [x] Tests now cover pre-/h/, labial, alveolar, post-alveolar, context-conditioned ㅅ/ㅆ place, polysyllabic word-final, monosyllabic word-final, geminate and pause-unobservable metadata in Python/browser.
- [x] The prior System Verify on the less-complete v20 head passed before the finer CoG recoding; it is not final-head evidence.
- [ ] Latest exact-head CI and paired benchmark: pending.
- [ ] Self-review complete diff and update PR #514 body with final evidence.

## Scope and limits

No probability, speaker/dialect identification, audio model, new pronunciation rule, candidate auto-selection, target-adapter change, or source corpus change. Corpus candidate-oracle agreement is an upper bound against corpus IPA labels, not independently adjudicated Narrow accuracy. The cited studies have limited speaker samples and different tasks/annotation methods; their gradient effects should not be merged into a universal categorical rule.

**PR:** #514 remains draft and unmerged. PR #515 (post-sonorant /h/ candidates) is a separate stacked branch and is intentionally untouched while its base diverges from the current v20 branch.



## Evidence-limited residual [l] → [ʎ] cluster

The prior v20 paired artifact's token records show a corpus-specific split: UGTPHON had 33 [l]→[ʎ] substitutions across 33 token types, with 24 token types containing a ㄹ+ㄹ sequence and 16 of those followed by a high-front nucleus; none of the 33 token types had coda ㄹ immediately before ㅈ/ㅉ/ㅊ. SIGMORPHON had 55 [l]→[ʎ] substitutions across 33 token types; 11 token types had coda ㄹ before ㅈ/ㅉ/ㅊ, while 12 had ㄹ+ㄹ geminates (12 also followed by a high-front nucleus).

Crosby & Dalola (2021) explicitly describe palatal [ʎ] when /l/ precedes high-front /i,j/ (DOI 10.3765/plsa.v6i1.5002); they do not test a categorical [ʎ] rule before palatal affricates. Crosby & Seo (2025) find no significant CoG difference for following post-alveolar place vs alveolar reference (p=.090), and CoG is not a categorical phone label. Therefore the SIGMORPHON-only [l]→[ʎ] cluster before ㅈ/ㅉ/ㅊ is **evidence-limited / BLOCKED**, not a new production rule or candidate. Acceptance criterion for reopening: primary acoustic/articulatory evidence or independently adjudicated audio-backed narrow IPA showing the lateral itself is palatalized in these exact contexts, with the context represented in both corpora or a documented dialect/register scope.



## Complex coda clusters containing ㄹ — research-limited

The prior paired artifact's l→ɭ error records contain a small residual group where the Hangul token has no simple coda ㄹ but does contain a ㄹ-bearing complex coda: 7 unique UGTPHON token types (긁혔다는거지, 꿇고, 삶의, 싫지만, 안늙었는데, 이런삶은, 읽고) and 1 SIGMORPHON type (뚫다). These are not covered by the simple-coda [ɭ] candidate. Crosby & Seo (2025) explicitly excluded ㄹ-bearing complex codas (e.g. 삶, 읽기) from its final models because of insufficient balanced data and identified them as future research. Therefore no rule/candidate is added. Acceptance criterion: a dedicated, balanced, audio-backed corpus and independent narrow IPA analysis of each ㄹ-bearing complex-coda class.



## Latest code verification update

System Verify workflow 46165298122 passed on code head 47b7dcb640c5fea0250880b3d163dce59a671d20. Python regression/data integrity passed; browser regression suite passed 1,515/1,515; source redistribution rights gate passed; production build passed; generated-page checks passed. The metadata-only NIKL inventory was skipped by policy. The only commits after that tested code head are documentation-only; current branch head is f8a117681c911beeeb451bf5b3a28611637c7c39.

The exact-head paired multi-engine benchmark 46165298093 remains queued. The previous-head benchmark 46164631699 is still running at the multi-engine comparison step. Context-stratified artifact results are therefore still BLOCKED by benchmark completion; no v20 context-rescue counts are claimed yet.



**Benchmark aggregation correction:** The paired report now counts every distinct source-conditioning group with at least one candidate matching any accepted gold IPA variant, while counting each token once per group. A token may contribute to multiple groups, so the output explicitly marks these context groups as overlapping; total group counts must not be summed as if mutually exclusive.


## Additional coda-lateral source review — 2026-11-28

Three further 2024–2025 studies were reconciled against the existing optional coda-[ɭ] candidate. This adds evidence provenance only; no primary IPA, candidate-selection, or Ukrainian-target behavior changes.

- **Shibata, Hsieh & Chang (2024), DOI 10.21437/issp.2024-5.** The full ISCA proceedings paper reports EMA data from four Standard Korean speakers in their 20s, comparing /l/ and /n/ in /a,i,u/ contexts. Coda /l/ was generally lateralized; tongue-tip raising/retroflexion was observed in /al/ for some speakers, was little or absent in /il/, and was variable in /ul/. The paper explicitly emphasizes substantial inter-speaker variation and the small sample. This supports /a/ as a plausible optional context, not a universal [ɭ] rule.
- **Crosby & Seo (2025), DOI 10.13064/KSSS.2025.17.3.001.** Full text was inspected. The study analyzed 30 speakers in their 20s; 1,624 normalized-CoG coda tokens from 208 word types entered the final model. CoG was lower after back vowels (−243.94 Hz), before labials (−228.24), velars (−150.88), and glottals (−226.09), all p<.001; post-alveolar place was not significant versus alveolar (+44.50, p=.090). Polysyllabic word-final (+109.26, p=.006) and word-medial (+139.15, p=.004) contexts had higher CoG than monosyllabic word-final; geminate was not significant (−19.87, p=.719). Raw CoG showed a male effect (−139.36, p=.003); region and foreign-language proficiency were not retained in the final model. CoG is a continuous acoustic index, not a categorical IPA phone label. Diphthongs were excluded from the final model.
- **Lee & Sohn (2025), DOI 10.15738/kjell.25..202509.1281.** KCI metadata/abstract only was inspected: 40 native speakers in two age groups, F2/F3 trajectories, and reported age/gender-conditioned patterns across following manner/place. Full text, detailed coefficients and license were not available; the entry is marked evidence-limited and licenses no new engine rule.

**Implementation decision:** retain source_conditioning as a research interpretation layer, not a token probability or pronunciation classifier. Text cannot reveal speaker age, gender, dialect, or acoustic pause; it cannot select [ɭ]. No following-manner rule is added from an abstract-only source. Source/evidence registries and integrity tests now include these three studies. Acceptance criterion for any future selection rule remains independent audio-backed, layer-matched narrow IPA adjudication with speaker/context metadata.


## Preliminary geminate-associated [l] → [ɭ] mismatch cluster — prior paired head

The paired A/B artifact from workflow 46164631699 (artifact 15271298566; prior code head, not the current exact-head run) was inspected at token level. A Levenshtein alignment of normalized prediction vs closest normalized gold, mapped back to Hangul syllable positions, found:
- UGTPHON: 95 [l]→[ɭ] edit operations associated with coda ㄹ + following onset ㄹ, across 62 token types.
- SIGMORPHON: 47 such edit operations at the exact v20 head (25 coda + 22 following-onset edits). The earlier pre-v20 artifact reported 49; do not carry that stale count forward.

These operations include both the coda and the following onset positions in the geminate sequence; they are not token-level exact-match counts and must not be summed with candidate-oracle rescues. The existing high-front composed candidates separately rescued 27 UGTPHON and 20 SIGMORPHON occurrences in their respective environments in that prior artifact. These groups overlap and are not directly subtractable from the edit counts.

**Decision:** no generic [ɭ.ɭ] candidate is added. Crosby & Seo (2025) found the normalized-CoG geminate effect non-significant versus monosyllabic word-final (−19.87 Hz, p=.719); Crosby & Dalola (2021) auditory-classified only 6/275 geminate laterals as retroflex. The remaining non-high-front geminate pattern is therefore EVIDENCE_LIMITED/BLOCKED pending independent audio-backed Narrow IPA labels for these exact tokens and speaker/context metadata. Exact-head re-alignment confirms 95 UGTPHON and 47 SIGMORPHON geminate-associated edit operations; these remain edit operations, not token-level rescues.

## Latest exact-head verification

Code/test head 606a645ab9a751d789e69d5d55af3a7a2589f7b5 passed System Verify workflow 46167371711:
- Python regression and data integrity: PASS
- Browser regression tests: PASS
- source redistribution rights gate: PASS
- public-page build: PASS
- generated-page verification: PASS
- NIKL metadata-only inventory: SKIPPED by policy

The exact-head paired multi-engine/context-stratified benchmark 46167371680 is still running. No exact-head benchmark scores are claimed until its artifact is available. Optional CharsiuG2P and ByT5 comparative jobs were skipped, not passed.

## Execution closeout — exact-head v20

- [x] Source review completed: Crosby & Dalola (2021), Crosby (2024), Shibata et al. (2024), Crosby & Seo (2025) full text; Lee & Sohn (2025) abstract-only, explicitly evidence-limited.
- [x] Python/browser context metadata and profile registry v20 implemented; primary IPA, candidate selection and Ukrainian target output unchanged.
- [x] Source/evidence registries and integrity tests updated for S048–S050 / E015–E017.
- [x] Python regression/data integrity and browser/system verification PASS at code head `606a645ab9a751d789e69d5d55af3a7a2589f7b5`, workflow `46167371711`; browser suite 1,515/1,515; source-rights and build checks PASS; NIKL metadata-only inventory SKIPPED by policy.
- [x] Exact-head paired/context-stratified benchmark PASS, workflow `46167371680`; artifacts `15273690322` and `15273110176`. Primary scores remain UGTPHON 72.2058% exact / 4.5519% CER and SIGMORPHON 51.3026% exact / 9.8821% CER. Candidate-oracle: 415 / 153 rescues.
- [x] Context-stratified candidate rescue counts inspected; groups overlap and are not summed as exclusive. No new production rule is justified.
- [x] Residual SIGMORPHON lexical vowel-length mismatch researched. Available evidence shows speech-style and frequency effects and a near-merger; orthography alone does not license length inference. No automatic `ː` rule.
- [ ] Independent audio-backed, layer-matched Narrow IPA adjudication remains BLOCKED. Acceptance: blind speaker/task/context-tagged IPA annotations from qualified reviewers or licensed audio plus adjudicated labels.
- [ ] Lexical length candidate remains BLOCKED until an authoritative, scope-defined lexical length source or speaker/task-matched audio evidence is available.
- [ ] Geminate [ɭ.ɭ] and complex ㄹ-bearing coda rules remain BLOCKED pending exact-context audio-backed narrow IPA evidence.

The v20 implementation/benchmark work is DONE_VERIFIED; the profile remains a partial research prototype, not a release-grade narrow-phonetic transcriber.


## Additional lateral-category boundary: dark [ɫ] is not a supported Korean rule

The engine currently distinguishes the attested/argued Korean liquid realizations it can represent: primary onset [ɾ], primary coda/geminate [l], optional coda [ɭ], and context-limited palatal [ʎ] candidates, with separately composed /h/-interaction alternatives. It does not generate English-style dark/velarized [ɫ].

This exclusion is evidence-based, not an oversight:
- Hwang, Charles & Lulich (2019), DOI 10.13064/KSSS.2019.11.1.019, studied five female Seoul Korean speakers' word-final laterals using ultrasound. They found four speaker-specific articulatory strategies; only one speaker showed retroflexion after /u, ʌ, o, ɑ/ but not /i/. The paper did not test or establish a native Korean dark-[ɫ] category.
- Ahn (2017), DOI 10.30961/LR.2017.53.2.231, studied six Seoul speakers' word-final /l/ and found strong preceding-vowel effects on F1/F2/F3 trajectories. The discussion characterizes Korean /l/ as relatively clear compared with English dark /l/; it does not provide articulatory proof of [ɫ].
- Hwang, Lulich & de Jong (2019), DOI 10.1121/1.5026545, concern Korean learners' production of English [ɫ] as an L2 target, not a native Korean allophone; this cannot justify adding [ɫ] to the Korean inventory.

A regression guard now asserts that representative Korean Narrow outputs and optional candidates do not invent [ɫ]. Reopen only if a native-Korean study directly measures tongue-dorsum retraction/velarization in the relevant coda contexts and establishes a reproducible speaker/context scope. The engine must not confuse English L2 dark-[ɫ] acquisition findings with Korean L1 phonetics.

## Exact-head lateral mismatch alignment (v20)

Re-alignment of the extended_narrow predictions against closest normalized corpus IPA on exact-head artifact 15273110176 maps the l→ɭ codepoint edits to source syllables as follows:

| Context of source ㄹ | UGTPHON edits | SIGMORPHON edits |
|---|---:|---:|
| Simple coda ㄹ, word-final | 240 | 67 |
| Simple coda ㄹ before another same-word consonant | 208 | 76 |
| Coda ㄹ before onset ㄹ (geminate sequence) | 64 | 25 |
| Following onset ㄹ after a coda (second half of geminate sequence) | 31 | 22 |
| **Total l→ɭ edits** | **543** | **190** |

These are character-edit operations, not independent tokens or categorical phonetic errors. The geminate-associated totals are 95 operations in UGTPHON and 47 in SIGMORPHON. The exact-head v20 benchmark therefore updates the prior-head SIGMORPHON geminate count from 49 to 47. High-front composed candidates rescued 27 UGTPHON and 20 SIGMORPHON occurrences in their respective liquid-assimilation contexts, but do not license a generic [ɭ.ɭ] rule. Crosby & Seo (2025) normalized-CoG geminate effect was not significant (−19.87 Hz, p=.719), while Crosby & Dalola (2021) auditory-classified only 6/275 geminate laterals as retroflex. Keep non-high-front geminate cases evidence-limited pending audio-backed, independently adjudicated Narrow IPA.

The source-conditioned coda-[ɭ] candidate diagnostics show many different vowel/place/word-position groups; the largest rescued groups are back-vowel polysyllabic word-final (UGTPHON 146; SIGMORPHON 32), back-vowel before velar (UGTPHON 34; SIGMORPHON 12), and back-vowel before labial (UGTPHON 26; SIGMORPHON 10). These groups are overlapping candidate-context aggregates, not mutually exclusive partitions and not pronunciation probabilities.
