# Current six-corpus source-alternative inventory — 2026-12-07

**Status: DONE_VERIFIED for the 11-engine × 6-track primary Alternative-aware Exact matrix.** This update supersedes the earlier statements below that IPA-Dict was outside the three-track reconciliation or that the six-corpus result was still pending.

| Track | Source-reference inventory in scored cohort | Accepted forms | Multiple-reference occurrences |
|---|---|---:|---:|
| UGTPHON | One canonical IPA per eligible Hangul token; 103 comma-delimited records are multi-orthographic/non-Hangul groups | 2,703 | 0 |
| SIGMORPHON | Pinned source IPA primary plus 52 individually source-audited optional first-syllable-length forms | 1,051 | 52 |
| Seoul SLR113 | Per-occurrence phonemic IPA; no synthetic cross-speaker alternatives | 1,000 | 0 |
| K-SPAN Modern | Source WorldBet field; Key field is integrity cross-check only | 1,000 | 0 |
| K-SPAN Conservative | Source WorldBet field; Key field is integrity cross-check only | 1,000 | 0 |
| IPA-Dict Korean | Every comma-separated source pronunciation retained for all sampled multi-pronunciation tokens | 1,056 | 54 |

SIGMORPHON's 52 forms comprise 39 WikiPron/Wiktionary `ɘ(ː)` serialization-lineage cases and 13 exact Wiktionary optional `[V(ː)]` headwords. The separate Busan `바닥` reading is not admitted to the Standard Seoul track. IPA-Dict's 54 multi-pronunciation tokens retain every source-listed form; none are excluded or collapsed to one selected form.

All 11 engines (Native, nine packaged external engines, Narrow v36) are scored against the same complete accepted-reference/equivalence set within each corpus. Strict primary-reference Exact remains a secondary audit; alternative matches are counted in the primary Alternative-aware Exact. Native/Narrow prediction syllable dots alone are removed; external prediction dots and all gold-side dots/phonetic detail are preserved.

**Verification:** multi-engine workflow [47712942670](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47712942670) SUCCESS; artifact ID `16014754320`, SHA-256 `6752b94ce2c9f54bbb7298a130d3e1eb1e6076784f49370d4b267af290b7bca7`; Verify [47712942673](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47712942673) PASS; Narrow paired Exact/CER [47712942717](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47712942717) PASS. The artifact contains six matrices × eleven engines = 66 cells. Exact scores, CER, strict counts and alternative increments are in [the six-corpus matrix report](SIX-CORPUS-ALTERNATIVE-AWARE-EXACT-MATRIX-2026-12-06.md).


---

# Seoul / K-SPAN reference-alternative reconciliation — 2026-12-04

## Source-field audit

The prepared benchmark inputs do not contain comma-separated alternative golds on the three target tracks:

- **Seoul SLR113:** `scripts/prepare_korean_open_benchmarks.py::_seoul_rows` takes one `gold` value per sampled word from the SLR113 phoneme tier and stores it as `phoneme`. The tier is explicitly phonemic, not narrow acoustic transcription.
- **K-SPAN Modern:** `_load_kspan` converts the source-provided `ModernPhon` WorldBet field to one IPA reference.
- **K-SPAN Conservative:** the same adapter converts `ConservativePhon` to one IPA reference.
- **ModernKey / ConservativeKey:** retained as source integrity cross-checks. They are not alternate gold references; the existing 22,843 Key/WorldBet discrepancies remain unresolved source-semantic warnings.
- Comma-separated variants are parsed in the IPA-Dict adapter, but IPA-Dict is not one of the three tracks covered by this scoring change.

Therefore the three-track scoring must not imply that it is reading hidden multi-reference lists. It uses one source gold per occurrence plus documented profile-scoped phonetic equivalences, symmetrically applied to every engine.

## Scoring separation

1. **Primary 11-engine matrix:** ten baseline engines plus Narrow v36 primary output. This is the comparable, rankable metric.
2. **Narrow set-valued oracle:** best-of-declared `layers.narrow.output_set`, reported separately. The set contains unselected hypotheses, so this is an optimistic diagnostic, not primary accuracy and not a rankable engine score.
3. **Serialization normalization (current dot-only matrix):** apply NFC and remove literal U+002E only from ClippyFirst Native v2 and ClippyFirst Narrow v36 predictions. Preserve exact dot positions in all nine packaged external-engine predictions and every gold alternative. No tie-bar, quality-diacritic, aspiration, length, tone or segment normalization is applied in this dot-only metric. In the separate reference-aware context matcher, dot tokens are excluded only while evaluating phonological context and are restored at their original boundaries for gold/external predictions; owned Native/Narrow prediction dots remain removed.
4. **Track-specific equivalences:** Seoul phonemic lenis voicing and /ɯ/–[ɨ] notation crosswalk remain Seoul-only. K-SPAN retains its phonemic laryngeal contrasts, but footnote 4 explicitly omits predictable lenis-stop voicing between voiced segments; this narrow allophonic correspondence is now accepted for both K-SPAN profiles. Documented vowel mergers remain Modern-only.

## Dependency correction

The first symmetric scorer branch was based on an older Extended IPA adapter that emitted Narrow profile v27, while the scorer incorrectly required v35. This was a branch-base/dependency error, not a benchmark result. PR #536 is now based on PR #531's actual Narrow v35 implementation branch, and validates the v35 profile before producing primary and set-valued metrics.

## Verification state

- Source-field reconciliation: DONE_VERIFIED by inspection of the corpus preparation adapters.
- Scorer integration and synthetic regression: PARTIAL pending exact-head CI.
- Seoul/K-SPAN corpus metrics: TODO until the full three-track benchmark completes and aggregate artifacts are inspected.
- No numerical uplift or new ranking is claimed in this note.


## 2026-12-04 correction — accepted correspondences are primary Exact alternatives

The accepted correspondences in the profile table are **not merely explanatory labels**. For the primary output of every engine, each correspondence defines membership in the accepted reference equivalence class. If the complete normalized prediction matches that class, it is an Exact match and contributes to primary accepted-alternative Exact/CER. This applies symmetrically to baseline engines and Narrow v35. Literal strict Exact is retained only as a secondary audit; it cannot veto an accepted alternative.

Concrete accepted cases include: a selected narrow vowel-quality mark versus its unmarked vowel; [p/t/k] versus the same coda stop with unreleased diacritic; and [ɾ] versus [l] only in an intervocalic vowel-vowel environment. The rule is context-limited and does not turn unrelated segment differences into alternatives. Narrow's unselected output_set remains excluded from the primary score.

The scorer's exact_matches already includes these accepted correspondences. exact_matches_from_accepted_alternatives exposes the strict-to-alternative uplift explicitly. A reporting defect was found: alternative-family attribution previously inspected only the prediction side, so an equivalence expressed on the gold side could raise Exact without appearing under its family. The scorer now attributes families from both the prediction and the selected gold reference. A regression test covers all three families in the gold-marked direction. The updated full corpus workflow is required to refresh family totals; previous family subtotals should not be treated as direction-complete.


## 2026-12-04 extended rule audit — Seoul phonemic reference

The accepted-alternative inventory is no longer limited to the first three synthetic examples. The Seoul phonemic profile now also includes:

- **Coda obstruent neutralization** in non-prevocalic position: labial and velar obstruents map to their unreleased place-matched stops; coronal stops, fricatives, affricates and /h/ map to the coronal unreleased stop. This rule is Seoul-only because the K-SPAN WorldBet track is treated as surface-phonetic. Coda-position laryngeal neutralization is separate from onset fortis contrasts: when the Seoul coda rule applies, fortis/tense marking on the coda obstruent is removed along with aspiration and manner distinctions. This does not license onset fortis collapse.
- **Lax /s/ palatalization** [s]~[ɕ] only for onset ㅅ before Hangul ㅣ or a /j/-glide nucleus ㅑ/ㅕ/ㅛ/ㅠ/ㅒ/ㅖ, following K-SPAN footnote 4's explicit /i,j/ environment. Aspiration is preserved by this place rule. This correspondence is applied symmetrically to Seoul and both K-SPAN tracks as a context-bounded pronunciation alternative; tense /s͈/ is excluded.
- **Lax /s/ aspiration notation** [sʰ]~[s] only for onset ㅅ before the source-described low/mid nuclei ㅏ/ㅐ/ㅓ/ㅗ, not before high ㅣ/ㅡ/ㅜ. The LabPhon poster's own six-speaker experiment sampled /a, i, u/; the broader low/mid-vowel statement summarizes prior work. This is preliminary and does not establish a WorldBet-wide transcription policy.

The tokenizer also now groups IPA modifier letters with their segment (aspiration, labialization, palatalization, length, etc.) without deleting those contrasts. Synthetic tests explicitly check the accepted environments and negative controls (wrong vowel context, tense fricative, onset aspiration, onset fortis, coda neutralization and K-SPAN profiles).

**Previously evidence-limited; now accepted after context and negative-control tests:** R005 coda-obstruent nasalization before same-word ㄴ/ㅁ; R006 ㄴ+ㄹ and ㄹ+ㄴ liquid assimilation, plus the supported noncoronal-coda + ㄹ cases; and the listed Seoul /h/ allophones in their corresponding ㅎ-onset and vowel/coda environments. These are applied symmetrically to every engine primary output, with Hangul word-boundary and IPA-alignment checks.
 
**Still not accepted:** postsonorant /h/ deletion and postsonorant [ʝ] compositions; tense /s͈/ palatalization; coda ㄹ [ɭ] before affricates or word-finally without pause evidence; generalized ㅟ/ㅚ forms outside their exact vowel contexts; ㅐ/ㅔ merger ([ɛ]~[e]) without speaker/age/gender metadata; non-initial ㅢ [i]/[e] benchmark-correlated conventions without a speaker/reference-profile contract; and R007/R009/R010–R015 transformations where morphology, lexical identity or phrase boundaries cannot be inferred from the aligned Hangul token. A general phonological rule alone does not prove that a particular dataset's reference encoding licenses a correspondence.

Source evidence added to the scoring specification:
- Kim & Jongman (1996), DOI 10.1006/jpho.1996.0016 — coda manner neutralization.
- *The Cambridge Handbook of Korean Linguistics* (2022), DOI 10.1017/9781108292351.003 — coda unreleasing and neutralization.
- Kang (2010), DOI 10.17959/sppm.2010.16.1.3 — /s/ coarticulation before high-front segments.
- Kong & Kang (2021), DOI 10.13064/KSSS.2021.13.1.037 — Seoul /s/ palatalized allophones before /i/ and speaker/context variation.

No corpus-level uplift is claimed from these new rules until the full benchmark is rerun and its aggregate artifact is inspected.


## Hangul-conditioned scoring expansion — 2026-12-04

The primary accepted-alternative scorer now consumes each occurrence's aligned Hangul token, not just the IPA strings. This prevents context-free substitutions and lets the same equivalence policy be applied to every baseline engine and Narrow v35 primary output.

Accepted, context-bounded classes now include:
- coda ㄴ before ㅈ/ㅉ/ㅊ: [ɲ]/[nj] ↔ [n];
- coda ㄹ retroflexion [ɭ] ↔ [l] only after a back vowel and before a same-word labial, velar, glottal or lateral onset; no word-final or pre-affricate acceptance;
- coda ㄹ + onset ㅎ: [ɾ] ↔ [l];
- coda ㄹ + onset ㄹ before a high-front/glide nucleus: [ʎ] ↔ [l];
- ㅟ: [y] ↔ [wi] ↔ [ɥi] ↔ [ø], only when Hangul ㅟ and IPA pattern counts agree; [ø] is ambiguous if ㅚ also occurs; 
- ㅚ: [ø] ↔ [we], only when Hangul ㅚ and IPA pattern counts agree;
- onset ㅅ before ㅣ/ㅖ/ㅑ: [ɕ] ↔ [s] and [ɕʰ] ↔ [sʰ], with aspiration preserved;
- Seoul /h/ allophones [ç, x, ɸʷ, ʝ, ɣ, β, ɦ] only in the corresponding ㅎ-onset and vowel/coda environment. Postsonorant [ɦ]/[β] are allowed only in source-described contexts; postsonorant [ʝ] and deletion remain excluded.

The Seoul phonemic profile additionally has coda obstruent neutralization in non-prevocalic coda position and R008 post-coda fortition only after same-word codas with representative ㄱ/ㄷ/ㅂ. Fortis marking is neutralized only in licensed coda position; onset fortis remains contrastive. K-SPAN retains phonemic stop voicing, aspiration and fortition outside explicit accepted context classes. Its footnote-4 lenis-stop voicing alternative is limited to a matching Hangul lenis onset in a single word and an IPA stop between two voiced neighbours; it does not merge word-initial or otherwise contrastive stops. The profile-specific rules are not applied globally.

A critical false-positive correction was also made: [ɛ̝] now normalizes to [ɛ], not [e]. The scorer preserves the /ɛ/~/e/ contrast in all profiles.

The Hangul-context rules fail closed when multiple candidate sites make alignment ambiguous. No new benchmark percentages are claimed until the exact current branch head completes the full multi-engine run and its artifact is inspected.


Coda-release guardrail: the unreleased marker is removed without discarding aspiration, length or labialization. K-SPAN accepts [pʰ̚]~[pʰ], not [pʰ̚]~[p]; Seoul coda neutralization is a separate, profile-scoped rule. Synthetic negative tests cover these distinctions.


The Hangul context parser preserves word boundaries. Same-word processes (coda nasal/lateral interactions and /h/ allophones) are disabled when the supplied token contains multiple words; the scorer does not infer cross-word sandhi from an IPA string with stripped separators.


R006 liquid-assimilation correction: uniqueness is evaluated on the actual IPA coda–onset match, not by requiring the entire word to contain exactly one lateral. The prior whole-word lateral-count guard incorrectly rejected `설날` (`sʌlnal`~`sʌllal`) because a separate final /l/ is present. The scorer now permits unrelated laterals elsewhere in the same word while still requiring exactly one matching R006 coda–onset sequence; the existing regression test covers this case. Same-word Hangul boundary checks remain mandatory.


R008 accepted-alternative update: Seoul phonemic scoring now accepts post-coda fortition [k͈/t͈/p͈/s͈/tɕ͈] against the corresponding lenis onset only when the same-word Hangul coda has representative ㄱ/ㄷ/ㅂ. Exact NIKL §23 ㄼ exceptions are respected; ㄺ-before-ㄱ remains blocked by the R016 morphology exception. This is not applied to K-SPAN surface-phonetic references or to onset fortisness without the coda trigger. Regression tests cover 학교, 국밥, 밟고, negative 넓고, word-boundary and K-SPAN controls.


Lax-/s/ aspiration evidence correction: the earlier DOI attribution to Holliday & Reidy was wrong (that DOI belongs to an unrelated speaker-verification paper). The repository already contains the actual 2016 LabPhon 15 workshop poster as source S016; evidence row EV-HOLLIDAY-REIDY-LAX-S-ASPIRATION-2016 now records its preliminary six-speaker result. The scorer ignores [ʰ] only for onset ㅅ before the source-described low/mid ㅏ/ㅐ/ㅓ/ㅗ contexts, not before ㅣ/ㅡ/ㅜ. The poster's own production experiment sampled only /a, i, u/; the broader low/mid statement summarizes prior work. This remains preliminary and does not establish a WorldBet-wide transcription policy.


Rounded-vowel accepted alternatives: the scoring inventory now includes source-attested ㅟ [y]~[wi]~[ɥi]~[ø] (Kim 2011, S020/E083) and ㅚ [ø]~[we] (Oh 2012, S060/E030; Eychenne & Jang 2015, S061/E031). They are Hangul-conditioned and require the number of IPA candidate patterns to match the corresponding Hangul nuclei. Because [ø] is shared by the two vowel classes, a mixed ㅟ+ㅚ word fails closed when [ø] cannot be assigned unambiguously. The primary [y] and [ø] outputs are not replaced globally.

## 2026-12-04 — symmetric reference-aware matrix and summary-context correction

Verified 11-engine accepted-alternative matrix on commit `63a19c2abe09ad9fb6a5a5c6b12a8f6768cc239e`: multi-engine workflow [47339795116](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47339795116), artifact `15849246536` (`multi-engine-korean-ipa-diagnostic`). The aggregate artifact was downloaded and inspected. Each track has 1,000 eligible occurrences; ten baselines and Narrow v35 primary output share the same Hangul-conditioned, profile-scoped accepted-reference scorer.

| Track | Narrow v35 accepted Exact / coverage | Narrow CER | Best baseline | Baseline accepted Exact | Baseline CER |
|---|---:|---:|---|---:|---:|
| Seoul SLR113 phonemic IPA | 337/1,000 (33.7%); 966/1,000 scored | 21.5399% | KoG2Padvanced 2022 | 38.5% | 19.2178% |
| K-SPAN Modern | 141/1,000 (14.1%); 994/1,000 scored | 25.4520% | KoG2P 2019 | 37.1% | 11.3189% |
| K-SPAN Conservative | 118/1,000 (11.8%); 993/1,000 scored | 25.8434% | KoG2P 2019 | 33.8% | 11.7845% |

Coverage-adjusted Exact uses all 1,000 eligible occurrences; CER is computed on source-resolved scored rows. The matrix's Narrow raw scored-only Exact rates are 34.886%, 14.185% and 11.883%, respectively. These results show a substantial reference-compatibility gap versus the strongest baseline on both K-SPAN tracks and a smaller but clear gap on Seoul. They are not independent acoustic accuracy or Ukrainian-target scores: Seoul gold is phonemic, K-SPAN WorldBet has unresolved Key/WorldBet semantic discrepancies, and no independent speaker-matched acoustic adjudication was performed.

**Reporting inconsistency found and fixed:** the older six-corpus Narrow summary reported 309/1,000 Seoul, 111/1,000 Modern and 102/1,000 Conservative accepted Exact, with higher CER. Its `benchmark_extended_ipa_ab.mjs` path omitted the aligned Hangul token when building `referenceAwareRecords`; context-dependent rules therefore did not run there, while the 11-engine matrix correctly passed Hangul context. A new regression test for `군주` failed before the fix (18/19 tests; expected 1, got 0). The summary now passes `token: canonical` to the same scorer. The test passes after the fix.

Exact-head commit: `f3e4d23a8d7ef24966d431fcd16df0bf1b1c4e77`. System Verify [47367718818](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47367718818), Narrow IPA primary Exact/CER [47367718826](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47367718826), exhaustive test-case register extraction [47367732559](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47367732559), external UGTPHON diagnostic [47367732388](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47367732388), and paired Native/g2pk diagnostic [47367732395](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47367732395) passed. The exact-head full multi-engine rerun is still in progress (push run [47367718803](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47367718803); PR run [47367732357](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47367732357)); therefore the refreshed six-corpus summary/artifact is not yet marked DONE_VERIFIED.

The best-of-`output_set` oracle remains a separate optimistic diagnostic and is not used to rank engines. Optional ByT5/Charsiu neural jobs were skipped by workflow policy. PR #536 remains draft and stacked on PR #531's Narrow v35 dependency; neither is merged. PR #535 remains closed as superseded.

**Task ledger:** DONE_VERIFIED — 11-engine primary accepted-alternative matrix on commit 63a19c2; scorer synthetic/context regression; exact-head System Verify, Narrow benchmark and register extraction on f3e4d23. PARTIAL — refreshed six-corpus aggregate artifact pending exact-head multi-engine completion and inspection. BLOCKED — independent matched-audio phonetic adjudication and Ukrainian target gold; neural inference/weights licensing remain outside the enabled workflow. Repository remains a partial research prototype, not release-ready.

### Metric-contract reconciliation with PR #532

PR #532's 2026-12-03 all-engine report is a separate shared-normalization result (`multi-engine-legacy-ipa-normalization-v1` for baseline engines plus Narrow's `shared_normalized` diagnostic). Its claim that KoG2P 2019 leads all three tracks is correct only under that earlier contract. The current symmetric accepted-alternative matrix applies Hangul-conditioned equivalence classes to every engine primary output and therefore can change ranks: KoG2Padvanced 2022 leads Seoul under the accepted-alternative contract; KoG2P 2019 leads both K-SPAN tracks. The two sets of scores/rankings must not be combined or compared as if they were the same metric. PR #532 is a separate open draft based on main; it was inspected and left untouched.

The discrepancy on the inspected artifact is exact and material: old six-corpus summary = 309/111/102 accepted Exact (Seoul/Modern/Conservative); symmetric matrix = 337/141/118, i.e. +28/+30/+16 matches after Hangul-conditioned rules. In the matrix, 331 of 337 Seoul Narrow matches, all 141 Modern matches and all 118 Conservative matches are explicitly attributed to accepted alternatives; only 6 Seoul matches are strict literal matches. The summary-path fix is expected to align its primary accepted-alternative totals/CER with the matrix, but the new exact-head aggregate artifact must confirm this before that parity is marked DONE_VERIFIED.



## 2026-12-04 — residual mismatch audit instrumentation

A dedicated analyzer has been added on stacked branch `research/reference-aware-mismatch-audit-2026-12-04`. It reuses `scoreReferenceAwarePair` and the existing profile IDs; no new equivalence is introduced. For each of the ten baseline engines and Narrow v35 primary output, it computes the residual unmatched IPA-segment edit pairs after the current accepted-alternative rules, plus combined error signatures and Hangul-context-presence counts. It checks all row IDs, Hangul tokens and gold strings align across the baseline ledgers and rebuilt Narrow records, and that each denominator matches the declared eligible occurrence count.

The analyzer's CER unit is Unicode code points, matching the current benchmark CER implementation. It does not yet perform phoneme-feature alignment or prove that a Hangul context caused an edit; context counts are a screening aid only. The uploaded artifact remains aggregate-only and excludes all row-level source/prediction material. Exact-head workflow and artifact inspection are pending. Until then, no residual cluster counts, new equivalence rules or revised benchmark scores are asserted. The next decision gate is to inspect the three tracks' residual pair tables, then research each high-frequency pattern against track-specific primary evidence and negative controls before changing the scorer.



Verification update: mismatch-analyzer tests passed within official Verify [47385060713](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47385060713), whose Browser regression total is 1,743/1,743; Python regression/data integrity and clean wheel installation also passed. The exact-code full multi-engine rerun [47385060710](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47385060710) is still queued, so the residual codepoint pair counts remain unreported pending artifact inspection.



## 2026-12-04 — residual mismatch results supersede the pending-count note

The residual analyzer has now been run end-to-end and its aggregate artifact inspected. Dedicated audit [47391827628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47391827628), artifact `15872241987`, and independent full matrix [47392249242](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47392249242), artifact `15876926975`, agree on the Narrow v35 residual profile. Counts, top segment edit pairs and interpretation are recorded in `docs/KOREAN-REFERENCE-AWARE-RESIDUAL-MISMATCH-ANALYSIS-2026-12-04.md`.

The largest remaining K-SPAN differences include `ɐ→ʌ`, `t→d`, `tɕ→dʑ`, `k→ɡ` and `s→sʰ`; Seoul has a different leading profile, notably `ə→ʌ`, `e→ɛ`, `ŋ→n` and `u→o`. These are audit priorities, not accepted alternatives. In particular, do not globally neutralize K-SPAN stop voicing/fortis contrasts: only the footnote-4 intervocalic lenis-stop allophone is accepted. Modern-only /ɛ/~/e/ and length rules are separately Hangul/profile-gated; Conservative retains those contrasts. Do not extend /s/ aspiration beyond the source-supported environment.

PR #537 adds pattern-by-Hangul-context co-occurrence counts to distinguish likely environments. This still does not align each IPA edit to a specific Hangul syllable and cannot establish causation. The enhanced exact-head workflow/artifact is pending. Until that and subsequent source-based adjudication pass, the accepted-alternative inventory and published matrix scores remain unchanged.


## 2026-12-04 — K-SPAN Modern vowel mergers omitted from the first scorer pass

A re-check of source S083 / evidence E084 found that the first reference-aware scorer pass had not implemented all of the explicitly documented K-SPAN Modern conventions. Holliday, Turnbull & Eychenne (2017), Table 1 and the accompanying description (pp. 1943–1944), specify:

- /e/ and /ɛ/ both represented as /ɛ/;
- /je/ and /jɛ/ both represented as /jɛ/;
- /we/ and /wɛ/ both represented as /wɛ/;
- /ø/ neutralized with /wɛ/;
- vowel length neutralized in the Modern representation.

The Conservative representation retains these contrasts. These are reference-profile conventions, not claims that every contemporary speaker has identical phonetic realizations. The initial scorer omitted the Modern-only vowel rules despite the source evidence already being present in E084. This omission is consistent with the residual K-SPAN Modern patterns ɛ→e (109 segment edits) and ɛ→ø (62).

The scorer now implements profile-specific, Hangul-conditioned correspondences for ㅔ/ㅐ, ㅖ/ㅒ, ㅙ/ㅞ and ㅚ, plus Modern-only vowel-length neutralization. The rounded-vowel path fails closed when the ㅚ /ø/ candidate is ambiguous with ㅟ; it does not license /ø/ for ㅞ. Conservative and Seoul profiles do not inherit these mergers. Regression tests cover both directions and negative environments. Exact-head CI and the refreshed three-track artifact are pending; no score uplift is claimed until that artifact is inspected.


## 2026-12-04 — K-SPAN footnote-4 predictable lenis-stop voicing

The same primary source's footnote 4 states that its square-bracket “surface phonetic form” omits predictable allophonic variation, specifically lenis stops voiced between two voiced segments (example [pada]); it separately identifies /s/ palatalization before /i/ or /j/, which the scorer already accepts. This statement applies to the K-SPAN surface-phonetic representations generally, not only Modern. The initial scorer incorrectly treated all K-SPAN voicing differences as contrasts.

Both K-SPAN profiles now accept only the narrow /k~ɡ/, /t~d/, /p~b/ allophone when the IPA stop is between voiced neighbours, the single-word Hangul context contains the matching lenis onset ㄱ/ㄷ/ㅂ, and the profile is Modern or Conservative. Word-initial cases, missing/multiword context, mismatched Hangul onsets and lenis affricates /tɕ~dʑ/ remain unaccepted. This does not collapse the three-way laryngeal contrast globally. Regression tests cover all three stop places and negative controls.

Baseline source-aligned residual counts from artifact `15883444029` include K-SPAN Modern `t→d` 196, `k→ɡ` 86 and `p→b` 47 operations; Conservative includes 205, 108 and 68 respectively. These are mapped edit operations, not unique words or guaranteed accepted counts. The refreshed scoring artifact is required before reporting score changes.


The palatalization context set was expanded to include every Hangul /j/-glide nucleus (ㅑ/ㅕ/ㅛ/ㅠ/ㅒ/ㅖ), not just ㅑ/ㅖ, because footnote 4 explicitly says /i/ or /j/. Regression fixtures cover each glide class in both K-SPAN profiles; non-glide ㅏ and tense ㅆ remain negative controls.


## 2026-12-04 implementation correction — narrow vowel marks precede Modern merger checks

The K-SPAN paper's Modern convention merges ㅔ/ㅐ to [ɛ], ㅖ/ㅒ to [jɛ], and ㅚ/ㅙ to [wɛ], while Conservative preserves those contrasts (Holliday, Turnbull & Eychenne 2017, pp. 1942–1944; source register SRC-KSPAN-2016). Narrow v35 emits marked forms such as [ɛ̝] and [ø̞]. The scorer previously tested the Modern merger patterns before stripping the narrow vowel-quality marks, so those marked forms were absent from its exact-token pattern counts. The implementation now removes only vowel-quality marks first and then applies the profile-scoped merger. The base vowel remains unchanged: [ɛ̝] becomes [ɛ], never [e]. Seoul and Conservative remain negative controls.

The pre-fix full-matrix artifact showed residual K-SPAN Modern [ɛ̝]↔[e] and [ø̞]↔[wɛ] correspondences despite the source-backed Modern rules. Those counts are a scorer-ordering defect baseline, not evidence for new phonetic equivalences. New regression tests cover ㅔ, ㅖ and ㅚ plus Conservative/Seoul negative controls. Official Verify on current code head `6be39f67` passed 1,757/1,757 Browser tests, Python regression/data integrity 8/8 and clean wheel installation 9/9; Verify also passed on docs/workflow head `edeaf334`.

## 2026-12-04 provenance correction — affricate tie-bar serialization

Narrow internal trace uses untied affricate symbols, while the final IPA layer serializes them with tie bars. The former literal source-trace substring matcher therefore lost source spans for rows containing a tied affricate. It now matches with tie bars ignored for alignment only and parses the actual serialized IPA substring to preserve correct output offsets. A regression test checks source spans across the two syllables of `자나`. The dedicated aggregate residual audit `47431270969` is rerunning on the updated path; do not reuse the prior source-span totals for the affricate residual class until its artifact is inspected.


## 2026-12-04 — Seoul SLR113 phonemic-to-phonetic vowel crosswalks

Yun et al. (2015), §2.2 Table 3 (source S085; evidence E086), explicitly describes SLR113 labels as phonemic and maps ㅓ/ㅕ/ㅝ to /ə, jə, wə/, ㅔ/ㅐ to /e/, ㅖ/ㅒ to /je/, and ㅞ/ㅙ/ㅚ to /we/. Narrow v35's Hangul-conditioned phonetic outputs use [ʌ̹, jʌ̹, wʌ̹], [ɛ̝] for ㅐ, [jɛ̝] for ㅒ, and [wɛ̝] for ㅙ. These are documented differences between the corpus's phonemic symbol inventory and the Narrow phonetic layer.

The scorer now adds Seoul-only, Hangul-conditioned crosswalks:
- ㅓ/ㅕ/ㅝ: /ə, jə, wə/ ↔ [ʌ, jʌ, wʌ];
- ㅐ: /e/ ↔ [ɛ];
- ㅒ: /je/ ↔ [jɛ];
- ㅙ: /we/ ↔ [wɛ].

The existing ㅚ [ø]~[we] alternative remains separately constrained. ㅔ, ㅖ and ㅞ already match the source's /e, je, we/ inventory and are not merged with ㅐ, ㅒ or ㅙ. Mixed words containing both members of a source-collapsed pair fail closed unless the current token has an unambiguous single nucleus class; no global IPA symbol collapse is introduced. K-SPAN Modern/Conservative profiles do not inherit these Seoul rules. New regression tests cover all positive mappings and negative/mixed-nucleus controls. The refreshed three-track artifact is required before publishing score uplift.
## K-SPAN source-scope clarification — 2026-12-04

Holliday, Turnbull & Eychenne (2017), §2, pp. 2–4, is explicit about the scope of the two K-SPAN tracks:

- K-SPAN's surface forms intentionally omit fully predictable allophony; footnote 4 names intervocalic lenis-stop voicing and /s/ palatalization before /i,j/. It does **not** name affricate voicing or /s/ aspiration as accepted omissions.
- Conservative retains the relevant contrasts: ㅟ is /y/ and ㅚ is /ø/.
- Modern applies the documented /e~ɛ/, /je~jɛ/ and /ø~we/ neutralizations; its mappings include ㅔ/ㅐ→/e/, ㅖ/ㅒ→/jɛ/, and ㅟ/ㅚ/ㅞ→/we/. Table 5 shows no /e/ or /ø/ tokens in Modern, while both remain in Conservative.

Consequences for the residual audit:

- Do not extend Modern vowel mergers into Conservative.
- Do not accept /tɕ/↔/dʑ/ merely because the source excludes lenis-stop voicing; the paper's example and footnote concern stops, not an affricate-voicing class.
- Keep [sʰ]~[s] restricted to its independently supported non-high-vowel notation context. It is distinct from the K-SPAN paper's /s/ palatalization note.
- The previously reported /ɐ/↔/ʌ/ residual is now identified as a **WorldBet-to-IPA adapter defect**, not a phonetic alternative: K-SPAN cites Hieronymus WorldBet, where `^` is /ʌ/. The converter has been corrected; do not add a scorer equivalence for this pair.
- A residual /ɛ/→/ø/ pattern in Conservative is source-aligned to Hangul ㅚ, while the K-SPAN paper says Conservative ㅚ is /ø/. Treat this as a **candidate source-reference inconsistency** for targeted source-row adjudication, not as a new phonetic equivalence. The aggregate-only artifact does not expose the individual rows needed to establish why those references contain /ɛ/.

These source distinctions are recorded in research/SOURCE-REGISTER.csv. The full-text paper's exact scope is available in Holliday et al. (2017), DOI 10.3758/s13428-016-0836-8, especially §2 and Tables 1 and 5.

## K-SPAN WorldBet /ʌ/ conversion defect — 2026-12-05

The K-SPAN paper explicitly says its Modern and Conservative forms are rendered in WorldBet (Hieronymus 1994), and Table 5 lists /ʌ/ as a vowel in both tracks. Hieronymus's WorldBet vowel table maps IPA /ʌ/ to ASCII `^` (Appendix A, PDF pp. 9 and 25; the PDF's Italian inventory also illustrates /ʌ/ as a base symbol). The adapter had incorrectly mapped `^` to /ɐ/, and `j^`/`w^` to /jɐ/ and /wɐ/. This is a source-serialization conversion error, not evidence for [ɐ]~[ʌ] as a phonetic alternative.

The adapter now maps `^`→/ʌ/, `j^`→/jʌ/, and `w^`→/wʌ/. Regression fixtures cover direct WorldBet strings and K-SPAN key-to-IPA conversion. The pre-correction source-aligned residual artifact contained 462 Modern and 453 Conservative /ɐ/→/ʌ/ segment-edit operations; these are operation counts, not unique words. The corrected exact-head full matrix [47492959554](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47492959554) is still running; do not replace score tables until its aggregate artifact is inspected.

Primary references: K-SPAN, DOI 10.3758/s13428-016-0836-8; Hieronymus, *ASCII Phonetic Symbols for the World's Languages: Worldbet*, https://www.ling.ohio-state.edu/pdlg/WorldBet/worldbet.pdf.


## 2026-12-05 — directional phonetic-enrichment reporting

The reference-aware scorer now separates *acceptance* from *directional detail*. A benchmark reference may be phonemic or broad while an engine emits a context-supported allophone or a narrow phonetic diacritic. Such a prediction is not an error merely because the reference omits that detail.

For each accepted Exact pair, the scorer reports two mutually exclusive base classes plus a directional enrichment overlay:
- strict serialization-normalized Exact;
- accepted phonetic-variant Exact (the prediction and reference differ but are equivalent under the profile/context contract);
- prediction-enrichment Exact (a subset of accepted phonetic-variant Exact, where the prediction required a source-supported detail-removal normalization while the selected reference did not).

Prediction enrichment is a **subset** of accepted Exact, not additional credit. Conversely, when the reference is more detailed than the prediction, this is reported separately as `reference_more_detailed_exact_matches`; it is not described as model enrichment. CER and the primary accepted Exact denominator are unchanged. The aggregate also exposes the family-level enrichment counts so users can see whether the extra detail came from e.g. Seoul /h/ allophony or a narrow vowel-quality mark.

The direction is inferred only when exactly one side required a documented, profile-scoped normalization. If both sides required different normalizations, direction fails closed and the pair remains an accepted variant without an enrichment label. A strict match to any member of a comma-separated gold alternative set always takes precedence and cannot be relabeled as enrichment. This avoids inferring relative detail from family-name differences alone. This is not a blanket rule that every fortis, voiced, palatalized or aspirated segment is more accurate. Context gates and negative controls remain mandatory; unlicensed onset fortis contrasts, K-SPAN affricate voicing outside separately supported conditions, and unsupported /ɛ/~/e/ mergers remain errors.

Synthetic regression coverage includes both directions of the Seoul [ɦ]~[h] correspondence, narrow [ɛ̝]~[ɛ] detail, and aggregate accounting proving enrichment is not double-counted. Exact-head CI and refreshed 11-engine/three-track artifacts are required before publishing new scores. The metric remains reference-compatibility research, not independent acoustic truth.


Additional targeted enrichment regression coverage (2026-12-05): Seoul R008 now asserts that source-licensed post-coda [k͈], [p͈], [s͈] and [tɕ͈] outputs are recognized as prediction enrichment against the broad phonemic onset reference, only in the exact Hangul coda-trigger contexts (학교, 국밥, 국수, 옷장, 밟고). The same fortis contrasts remain rejected without the trigger and under K-SPAN surface-phonetic profiles.


Further directional fixtures (2026-12-05): [ɲ] against broad [n] is reported as prediction enrichment only for coda ㄴ before a same-word affricate; K-SPAN Modern [e] against its merged [ɛ] reference is reported as contrast-preserving enrichment for matching Hangul ㅔ/ㅐ, while Conservative K-SPAN continues to reject that merger. These labels describe relative reference detail, not proof of acoustic superiority or universal speaker realization.

## 2026-12-05 residual-pair disposition — aggregate artifact 47506060431

The exact-head multi-engine artifact 47506060431 completed successfully on scorer head 28014d4. Its aggregate-only residual diagnostic reports edit-operation counts, not unique words. The context maps are token-level co-occurrence summaries; they do not prove that a particular IPA edit belongs to the Hangul syllable shown. Therefore they support triage, not blanket equivalence rules.

### Decisions by residual family

| Track | Residual pattern (Narrow → reference) | Count | Disposition |
|---|---:|---:|---|
| Seoul | ŋ→n, ŋ→m, m→n | 61, 3, 18 | Keep place contrasts distinct. Only source-licensed nasal assimilation in an exact same-word coda environment is accepted by the existing R005/R006 rules; aggregate co-occurrence does not license a general nasal merger. |
| Seoul | k͈→k, t͈→t, s͈→s, tɕ͈→tɕ, p͈→p | 32, 24, 17, 15, 3 | Candidate R008/related post-coda fortition only. Existing Seoul acceptance requires the exact same-word coda trigger and unique IPA candidate. Do not collapse onset fortis contrasts; remaining aggregate counts need segment-to-syllable adjudication. |
| Seoul | l→ɾ | 8 | Intervocalic liquid variation is already accepted when the IPA neighbours establish the intervocalic environment; do not extend to word-initial or coda positions. Residuals are not evidence that those conditions hold. |
| Seoul | e→ɛ, e→ø | 16, 16 | Existing Hangul-specific ㅐ and ㅚ/ㅟ crosswalks remain authoritative. Mixed nuclei and ambiguous glide/monophthong assignments fail closed; no general e~ɛ or e~ø merger. |
| Seoul | u→o, ə→o, ɯ→ʌ, o→ʌ, a→aː | 57, 16, 16, 15, 13 | Do not accept as generic variants. These can change vowel identity or quantity. Only the already documented Hangul-conditioned Seoul schwa/front-mid/rounded-vowel crosswalks apply. |
| K-SPAN Modern | tɕ→dʑ | 161 | New context-conditioned lenis-affricate voicing alternative added: accept only one Hangul ㅈ candidate in an intervocalic/voiced-neighbour environment. Evidence: Park & de Jong (2017), Table 1 and note, lists lenis Korean affricate [tɕ] in onset, [dʑ] intervocalically and [tɕ̚] in coda. This is not a global voiced/voiceless merger and does not establish token-specific acoustics. |
| K-SPAN Conservative | tɕ→dʑ | 158 | Same narrowly scoped rule as Modern; Conservative and Modern both preserve the three-way laryngeal contrasts. This rule concerns only predictable lenis ㅈ voicing, not fortis or aspirated affricates. |
| K-SPAN Modern/Conservative | k→ɡ, p→b | 17/17, 5/5 | Existing predictable lenis-stop voicing rule remains limited to source-conditioned voiced-neighbour contexts. Residuals are not blanket evidence for voicing equivalence. |
| K-SPAN Modern/Conservative | k͈→k, p͈→p, t͈→t, s͈→s, tɕ͈→dʑ | varies | Keep fortis/lenis/aspirated contrasts. No fortis collapse in either surface-phonetic K-SPAN track. |
| K-SPAN Modern | l→ɾ, ɯ→ɰ | 21, 6 | Candidate positional liquid and ㅢ glide variation, respectively. Existing liquid rules require a matching segmental environment; ɯ~ɰ needs exact alignment to the ㅢ nucleus before any rule is added. |
| K-SPAN Conservative | ɛ→e, ɛ→ø, aː→a, ʌː→ʌ, oː→o, iː→i, uː→u | 75, 56, 49, 36, 33, 29, 23 | Preserve Conservative vowel-quality and quantity contrasts. The ɛ→ø/ㅚ co-occurrence remains a candidate source/reference inconsistency, not an equivalence; the source paper describes Conservative ㅚ as /ø/. |
| K-SPAN Conservative | l→ɾ, ɯ→ɰ, iː→y | 20, 10, 4 | Candidate only. Liquid and ㅢ/ㅟ variants require exact segment-to-nucleus alignment; do not infer from whole-word context. |

The K-SPAN affricate rule is an evidence-based extension beyond the K-SPAN paper's own brief note about predictable lenis-stop voicing: the separate Park & de Jong (2017) phonetics source explicitly sketches the lenis affricate allophone. The implementation is deliberately narrower than a general voicing normalization. It requires one Hangul ㅈ in the token, one [dʑ] candidate and voiced IPA neighbours; word-initial [dʑ], fortis [tɕ͈], aspirated [tɕʰ], and tokens without Hangul context remain unaccepted. Source-register entry: SRC-PARK-DEJONG-2017-KOREAN-OBSTRUENT-ALLOPHONES.

### Verification boundary

- The residual counts above are the pre-extension baseline from run 47506060431 on head 28014d4; they must not be presented as post-change counts.
- The new K-SPAN affricate rule and positive/negative fixtures are committed on the PR #538 branch; exact-head CI and a regenerated three-track matrix are still required.
- No row-level corpus strings or IPA pairs were exported. Source-aligned operation diagnostics identify source syllables only when the trace alignment is unambiguous; the current aggregate report does not expose that alignment for each residual pair.
- Do not change primary denominators, CER, or score the same pair twice. Enrichment remains a subset/classification of accepted Exact.

### Additional residual candidates not yet accepted

The same pre-extension artifact also contains these pairs; they remain candidate-only because the aggregate source-alignment fields do not expose a segment-to-Hangul-syllable mapping for the individual edit:

- K-SPAN Modern/Conservative `tɕ→t` (38/23 operations): possible coda affricate neutralization only if the edited affricate is the corresponding Hangul coda and the IPA target is an unreleased coronal stop. Elsewhere this is a manner contrast. No scorer rule added.
- K-SPAN Modern/Conservative `n→l` (2/2): possible R006 liquid assimilation only for same-word coda ㄴ + onset ㄹ; existing rule already handles that exact context. No general nasal/liquid equivalence.
- K-SPAN Modern/Conservative `tɕ͈→dʑ` (17/26): reject as an equivalence. This changes the fortis affricate to a lenis voiced affricate; the new rule applies only to lenis ㅈ and does not erase fortisness.
- K-SPAN Modern/Conservative `k→ɡ` (17/17) and `p→b` (5/5): retain only the already implemented predictable lenis-stop voicing when source Hangul and voiced neighbours match. Residual operation counts do not license a broader rule.
- K-SPAN Modern/Conservative `l→ɾ` (21/20) and `ɯ→ɰ` (6/10): retain as candidates for exact intervocalic liquid and ㅢ glide contexts, respectively; no new rule without exact segment alignment.

These are pre-extension operation counts from run 47506060431, not unique lexical items and not post-change totals.

### Complete residual-pattern inventory from run 47506060431

For completeness, the following is the full set of residual substitution patterns reported for Narrow v35 in that artifact. Counts are edit operations, not distinct words. These are the **pre-affricate-rule** baseline and must not be reported as the new residual totals.

**Seoul SLR113 (55 patterns):**

ŋ→n 61; u→o 57; k͈→k 32; t͈→t 24; m→n 18; s͈→s 17; e→ɛ 16; e→ø 16; ə→o 16; ɯ→ʌ 16; o→ʌ 15; tɕ͈→tɕ 15; a→aː 13; ə→ʌ 13; ʌ→o 9; l→ɾ 8; ə→a 3; ŋ→m 3; p͈→p 3; ɯ→i 3; e→ɛː 2; ɛ→ɛː 2; k→k͈ 2; kʰ→k 2; o→w 2; u→i 2; u→ʌ 2; a→n 1; a→ʌ 1; e→i 1; e→l 1; e→n 1; e→ɰ 1; ə→e 1; ə→h 1; ə→t 1; h→l 1; i→u 1; i→y 1; k→p 1; kʰ→h 1; l→h 1; l→j 1; l→k 1; m→p 1; n→k 1; n→w 1; p→k 1; s͈→ɕ͈ 1; t͈→tʰ 1; t→ʌ 1; tɕ→s 1; ɯ→t 1; ɯ→u 1; ʌ→ʌː 1.

**K-SPAN Modern (23 patterns):**

tɕ→dʑ 161; tɕ→t 38; s͈→s 28; k͈→k 22; l→ɾ 21; k→ɡ 17; tɕ͈→dʑ 17; p͈→p 11; ɯ→ɰ 6; p→b 5; t͈→t 5; n→l 2; tɕ͈→t 2; ɛ→a 1; ɛ→i 1; j→ɲ 1; n→kʰ 1; n→s 1; o→u 1; p→ɰ 1; s→s͈ 1; w→h 1; x→ɯ 1.

**K-SPAN Conservative (28 patterns):**

tɕ→dʑ 158; ɛ→e 75; ɛ→ø 56; aː→a 49; ʌː→ʌ 36; oː→o 33; iː→i 29; tɕ͈→dʑ 26; tɕ→t 23; uː→u 23; l→ɾ 20; ɛː→ɛ 17; k→ɡ 17; s͈→s 14; k͈→k 13; ɛː→e 11; p͈→p 10; ɯ→ɰ 10; ɛː→ø 8; p→b 5; ɯː→ɯ 5; iː→y 4; t͈→t 4; tɕ͈→t 3; n→l 2; n→e 1; n→s 1; s͈→ɕ͈ 1; w→o 1.

### Consolidated classification rules

1. **Accepted only in a known environment:** K-SPAN lenis ㅈ [tɕ]~[dʑ] (new rule); K-SPAN lenis stops [p~b, t~d, k~ɡ] (existing voiced-neighbour rule); Korean [l~ɾ] (existing intervocalic rule); [n~l] (existing same-word R006); Seoul fortis-to-plain post-coda realization (existing R008). These are not global symbol mergers.
2. **Existing Seoul vowel crosswalks only:** /ə/↔[ʌ] and /e/↔[ɛ] remain limited to the exact documented Hangul nuclei. The residual token-level contexts include both licensed and unlicensed nuclei, so the residual counts do not justify broadening the rule. [e]↔[ø] is not accepted: it is not the documented [we]~[ø] ㅚ correspondence and may omit a glide.
3. **Candidate, not yet accepted:** K-SPAN [tɕ]~[t] could reflect coda affricate neutralization, but only if the edited segment itself is a Hangul coda affricate; aggregate context co-occurrence cannot establish that. [ɯ]~[ɰ] is strongly correlated with ㅢ contexts (6/6 Modern and 10/10 Conservative operations also occur in tokens containing ㅢ), but the artifact does not align each edited segment to that nucleus. [iː]~[y] may involve ㅟ, and [o]~[w]/[ɯ]~[i] may involve glide formation; exact segment alignment and source-specific phonetic evidence are still required. Tense [s͈]~[ɕ͈] is speaker/context-variable before high-front vocoids; the aggregate contexts do not show that the edited segment is Hangul ㅆ in the required position.
4. **Preserve contrasts:** nasal place /m n ŋ/; Seoul vowel identities and lexical quantity; K-SPAN Conservative /e ɛ/ and vowel length; K-SPAN fortis/lenis/aspirated distinctions; and manner contrasts outside documented coda neutralization. In particular, [tɕ͈]~[dʑ] is not the new lenis-affricate rule: it changes fortis to lenis.
5. **Do not normalize unrelated segment changes:** low-frequency patterns such as vowel-to-consonant, nasal-to-stop, glide-to-fricative, aspiration loss, and other non-contextual substitutions remain residual errors/unsupported cases, not phonetic alternatives.

The complete inventory is intentionally preserved rather than pruning low-count patterns. The next valid expansion gate is exact source-syllable alignment plus a primary phonetic source for each candidate; whole-token context counts alone are insufficient.



### Post-change exact-head results — 2026-12-05 (audit 47532413354)

The corrected three-track audit completed successfully. Its aggregate-only artifact includes 11 engines. Reference-aware accepted Exact / scored rows (rate) and residual CER:

| Engine | Seoul SLR113 | K-SPAN Modern | K-SPAN Conservative |
|---|---:|---:|---:|
| ClippyFirst Native | 538/966 (55.7%); 25.14% | 714/994 (71.8%); 14.79% | 558/993 (56.2%); 15.86% |
| g2pk 0.9.4 | 561/1000 (56.1%); 25.31% | 721/1000 (72.1%); 14.78% | 563/1000 (56.3%); 15.81% |
| g2p_ko 1.0.0 | 562/1000 (56.2%); 25.32% | 717/1000 (71.7%); 14.76% | 564/1000 (56.4%); 15.84% |
| KoG2P 2019 | 550/1000 (55.0%); 25.56% | 724/1000 (72.4%); 11.57% | 567/1000 (56.7%); 14.41% |
| Hama 1.7.0 | 351/1000 (35.1%); 29.41% | 442/1000 (44.2%); 14.49% | 275/1000 (27.5%); 18.49% |
| KokoroG2P 0.9.15 | 444/1000 (44.4%); 31.41% | 441/1000 (44.1%); 22.59% | 378/1000 (37.8%); 24.26% |
| KoG2Padvanced 2022 | 594/1000 (59.4%); 24.60% | 582/1000 (58.2%); 14.13% | 421/1000 (42.1%); 16.93% |
| hangul_to_ipa 2026 | 226/1000 (22.6%); 40.92% | 207/1000 (20.7%); 29.22% | 170/1000 (17.0%); 28.71% |
| eSpeak NG Korean | 133/1000 (13.3%); 43.49% | 44/1000 (4.4%); 35.23% | 33/1000 (3.3%); 37.02% |
| phonemize 2.0.1 | 513/1000 (51.3%); 27.63% | 558/1000 (55.8%); 18.69% | 417/1000 (41.7%); 19.65% |
| Narrow v35 | 519/966 (53.7%); 25.87% | 536/994 (53.9%); 16.01% | 417/993 (42.0%); 18.61% |

Rates are reference-aware accepted Exact, not strict raw serialization Exact. Native and Narrow scored fewer than 1,000 eligible occurrences (Seoul 966, Modern 994, Conservative 993); external engines scored 1,000. Keep denominators explicit.

Narrow source-syllable alignment coverage: Seoul 447/447 mismatch rows aligned and 747/754 edit operations mapped; Modern 431/458 rows aligned and 568/621 operations mapped (27 normalized-sequence-unmapped rows); Conservative 576/576 rows aligned and 943/949 operations mapped. The corrected validator accepts both direct `aligned` and `aligned_after_normalization` statuses; all other aggregate-only checks remain active.

Narrow v35 rescued-row alternative-family counts show the new contextual lenis-ㅈ rule in both K-SPAN profiles (Modern 82, Conservative 57). Seoul includes 453 narrow-vowel-quality-diacritic, 157 phonemic-vowel-crosswalk, 119 lenis-stop-voicing, 63 liquid-allophony, 43 lax-sibilant-aspiration-notation, 34 lenis-affricate-voicing and 39 unreleased-coda-stop matches. Modern includes 516 vowel-quality-diacritic, 266 lenis-stop-voicing, 82 lenis-affricate-voicing, 79 liquid-allophony and 148 unreleased-coda-stop matches. Conservative includes 394 vowel-quality-diacritic, 188 lenis-stop-voicing, 57 lenis-affricate-voicing, 73 liquid-allophony and 164 unreleased-coda-stop matches. Profile-specific Modern vowel mergers/neutralizations remain Modern-only.

Conclusion: Narrow is near Native on Seoul accepted Exact (53.7% vs 55.7%) but behind the best external engine on all three tracks: KoG2Padvanced on Seoul (59.4%), KoG2P on Modern (72.4%) and KoG2P on Conservative (56.7%). It remains substantially behind on both K-SPAN tracks. These outcomes do not justify expanding candidate-only equivalences without segment-to-Hangul-syllable alignment and source evidence.

The full six-corpus workflow [47532480822](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47532480822) was still in progress at its multi-engine comparison step when recorded; its subsequent Browser parity, SIGMORPHON, Seoul/K-SPAN/IPA-Dict and six-corpus aggregate steps are not yet verified. CharsiuG2P and ByT5 neural jobs were skipped by workflow policy.


## 2026-12-05 — completed six-track / ten-engine matrix (run 47532480822)

The exact-head workflow completed successfully and its aggregate artifact was downloaded and inspected: `multi-engine-korean-ipa-diagnostic.zip`. The artifact contains the six-track multi-engine summary, six-corpus Narrow v35 summary, aggregate-only reference-aware residual diagnostic, source checksums, and Browser-mode parity tracks. The matrix run is [47532480822](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47532480822); exact-head Verify [47532484742](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47532484742) also passed.

### Strict raw-reference exact match (10 engines × 6 benchmark tracks)

Values are exact matches / scored occurrences (rate). This is the strict serialization-normalized engine matrix, not the reference-aware accepted-alternative result.

| Engine | UGTPHON | SIGMORPHON | Seoul SLR113 | K-SPAN Modern | K-SPAN Conservative | IPA-Dict Korean |
|---|---:|---:|---:|---:|---:|---:|
| ClippyFirst Native | 1422/2702 (52.6%) | 397/998 (39.8%) | 143/966 (14.8%) | 144/994 (14.5%) | 124/993 (12.5%) | 411/996 (41.3%) |
| g2pk 0.9.4 | 1435/2703 (53.1%) | 353/999 (35.3%) | 157/1000 (15.7%) | 147/1000 (14.7%) | 125/1000 (12.5%) | 411/1000 (41.1%) |
| g2p_ko 1.0.0 | 1418/2703 (52.5%) | 356/999 (35.6%) | 158/1000 (15.8%) | 146/1000 (14.6%) | 125/1000 (12.5%) | 409/999 (40.9%) |
| KoG2P 2019 | 738/2703 (27.3%) | 187/999 (18.7%) | 212/1000 (21.2%) | 371/1000 (37.1%) | 307/1000 (30.7%) | 144/1000 (14.4%) |
| Hama 1.7.0 | 457/2703 (16.9%) | 127/999 (12.7%) | 179/1000 (17.9%) | 144/1000 (14.4%) | 139/1000 (13.9%) | 88/1000 (8.8%) |
| KokoroG2P 0.9.15 | 495/2703 (18.3%) | 96/999 (9.6%) | 167/1000 (16.7%) | 290/1000 (29.0%) | 249/1000 (24.9%) | 66/1000 (6.6%) |
| KoG2Padvanced 2022 | 1279/2703 (47.3%) | 326/999 (32.6%) | 163/1000 (16.3%) | 127/1000 (12.7%) | 96/1000 (9.6%) | 358/1000 (35.8%) |
| hangul_to_ipa 2026 | 439/2703 (16.2%) | 89/999 (8.9%) | 18/1000 (1.8%) | 98/1000 (9.8%) | 92/1000 (9.2%) | 79/1000 (7.9%) |
| eSpeak NG Korean | 220/2703 (8.1%) | 43/999 (4.3%) | 55/1000 (5.5%) | 18/1000 (1.8%) | 20/1000 (2.0%) | 40/1000 (4.0%) |
| phonemize 2.0.1 | 1150/2703 (42.5%) | 289/999 (28.9%) | 140/1000 (14.0%) | 127/1000 (12.7%) | 103/1000 (10.3%) | 282/1000 (28.2%) |

### Character error rate (CER)

| Engine | UGTPHON | SIGMORPHON | Seoul SLR113 | K-SPAN Modern | K-SPAN Conservative | IPA-Dict Korean |
|---|---:|---:|---:|---:|---:|---:|
| ClippyFirst Native | 9.0% | 13.2% | 39.8% | 22.4% | 22.3% | 9.9% |
| g2pk 0.9.4 | 9.2% | 14.8% | 39.6% | 22.3% | 22.3% | 10.0% |
| g2p_ko 1.0.0 | 9.4% | 14.7% | 39.6% | 22.4% | 22.3% | 10.0% |
| KoG2P 2019 | 19.5% | 21.8% | 32.0% | 10.2% | 10.9% | 22.1% |
| Hama 1.7.0 | 25.1% | 27.6% | 38.2% | 18.3% | 18.8% | 27.4% |
| KokoroG2P 0.9.15 | 26.5% | 30.7% | 36.6% | 19.5% | 19.6% | 28.8% |
| KoG2Padvanced 2022 | 10.7% | 15.8% | 38.7% | 24.3% | 25.2% | 11.2% |
| hangul_to_ipa 2026 | 24.8% | 29.8% | 51.6% | 30.6% | 30.6% | 29.0% |
| eSpeak NG Korean | 33.6% | 40.7% | 60.7% | 45.0% | 44.0% | 40.5% |
| phonemize 2.0.1 | 14.4% | 17.4% | 42.4% | 24.6% | 24.9% | 15.0% |

### Six-corpus Narrow v35 and reference-aware comparison

The same artifact's `narrow-v35-six-corpus-summary.json` contains strict, dot-normalized, shared-normalized, reference-aware and set-valued-oracle results for all six tracks. Reference-aware three-track engine totals are recorded above in the preceding audit section; those are accepted Exact under context-limited phonetic alternatives and must not be conflated with the strict matrix above. In particular, the reference-aware accepted Exact leaders are KoG2Padvanced on Seoul (594/1000, 59.4%) and KoG2P on K-SPAN Modern (724/1000, 72.4%) and Conservative (567/1000, 56.7%); Narrow v35 is 519/966 (53.7%), 536/994 (53.9%) and 417/993 (42.0%) respectively.

The broad-candidate sensitivity profile is research-only, unadjudicated, and not a replacement headline score. On UGTPHON it raises Native to 2328/2702 (86.2%), g2pk to 2317/2703 (85.7%), and g2p_ko to 2293/2703 (84.8%); on SIGMORPHON Native is 768/998 (77.0%). The candidate profile does not alter Seoul or either K-SPAN strict scores in this run. It relaxes selected phonetic detail and therefore measures sensitivity to reference granularity, not independent evidence of correctness.

### Browser runtime Strict/Soft parity

Browser-mode artifact rows are available for UGTPHON, SIGMORPHON, K-SPAN Modern, K-SPAN Conservative and IPA-Dict Korean. Strict and Soft have identical source-resolved Exact and CER on each track:
- UGTPHON: 1422/2702 (52.63%), CER 9.02%; Soft adds 2 fallback-covered Hangul units and 1 heuristic token.
- SIGMORPHON: 396/998 (39.68%), CER 13.22%; Soft adds 2 fallback-covered units and 1 heuristic token.
- K-SPAN Modern: 144/994 (14.49%), CER 22.43%; Soft adds 12 fallback-covered units and 6 heuristic tokens.
- K-SPAN Conservative: 124/993 (12.49%), CER 22.28%; Soft adds 14 fallback-covered units and 7 heuristic tokens.
- IPA-Dict Korean: 411/996 (41.27%), CER 9.93%; Soft adds 10 fallback-covered units, 4 heuristic tokens and 1 typed-fallback token.

Soft fallback/heuristic output is coverage only, not source-resolved IPA accuracy. Seoul is not part of this Browser parity artifact. The selected broad IPA profile remains `unadjudicated-cross-runtime`; a high score is not proof of normative IPA correctness.

### Interpretation and scope limits

- Strict winners by track: g2pk (UGTPHON, 53.1%); ClippyFirst Native (SIGMORPHON, 39.8%); KoG2P (Seoul, 21.2%; K-SPAN Modern, 37.1%; K-SPAN Conservative, 30.7%); Native (IPA-Dict, 41.3%, narrowly ahead of g2pk at 41.1%).
- The three-track reference-aware view changes the ranking substantially: KoG2Padvanced leads Seoul; KoG2P leads both K-SPAN profiles. This is expected because the reference-aware metric admits documented, source-conditioned phonetic variants.
- Six tracks are not six independent corpora: K-SPAN Modern and Conservative are two profiles of one dataset. IPA-Dict Korean is Wiktionary-derived and not independent of SIGMORPHON; orthographic overlap was excluded. Seoul SLR113 is phonemic word-level IPA, not narrow phonetic gold.
- Denominators differ: Native scored 2702/2703 UGTPHON, 998/999 SIGMORPHON, 966/1000 Seoul, 994/1000 Modern, 993/1000 Conservative and 996/1000 IPA-Dict. External engine counts also vary slightly where adapter output was unavailable; always display numerator/denominator.
- Rule accuracy was not measured: there are no independently adjudicated per-token rule-application labels. Ukrainian target exact/CER was not measured: no independently adjudicated Korean→Ukrainian target gold exists. This workflow measures source-side IPA only.
- CharsiuG2P and ByT5 were skipped by workflow policy; they were not run and are neither passes nor failures.
- Runtime numbers are diagnostic and not directly comparable across per-word, batched, subprocess and model-initializing adapters.

Task ledger update:
- Six-track, ten-engine strict matrix: DONE_VERIFIED (run 47532480822; aggregate artifact inspected).
- Six-track Narrow v35 multi-metric comparison: DONE_VERIFIED (same artifact; all six summary tracks inspected).
- Browser Strict/Soft parity on five available tracks: DONE_VERIFIED (same artifact; no accuracy delta; fallback remains coverage-only).
- Three-track 11-engine reference-aware residual comparison: DONE_VERIFIED (run 47532413354 and artifact inspected).
- Independent acoustic/normative IPA adjudication: BLOCKED by absence of matched audio and speaker metadata.
- Korean→Ukrainian target-gold benchmark and target CER/exact: BLOCKED by absence of independently adjudicated target references.
- Rule-level accuracy: BLOCKED by absence of independent per-token rule labels.
- CharsiuG2P / ByT5 comparison: DEFERRED by workflow policy.
- Release readiness: PARTIAL RESEARCH PROTOTYPE, not release-ready. The benchmark execution layer is complete for the configured tracks; linguistic validation and target-side validation remain open.


### Narrow v35 — exact six-track metric ledger

The six-corpus summary is not just one score. The following are Narrow v35 exact-match counts/rates under three distinct contracts; reference-aware Exact is available only where a source-conditioned alternative map was configured. The CER column is deliberately omitted here because the three normalization contracts transform the sequence differently and their CERs must be read from the same artifact fields, not mixed across contracts.

| Track | Strict Exact | Dot-normalized Exact | Shared-normalized Exact | Reference-aware Exact |
|---|---:|---:|---:|---:|
| UGTPHON | 197/2702 (7.29%) | 1849/2702 (68.43%) | 1851/2702 (68.50%) | n/a |
| SIGMORPHON | 0/998 (0.00%) | 580/998 (58.12%) | 591/998 (59.22%) | n/a |
| Seoul SLR113 | 6/966 (0.62%) | 6/966 (0.62%) | 128/966 (13.25%) | 519/966 (53.73%) |
| K-SPAN Modern | 0/994 (0.00%) | 6/994 (0.60%) | 75/994 (7.55%) | 536/994 (53.92%) |
| K-SPAN Conservative | 0/993 (0.00%) | 6/993 (0.60%) | 65/993 (6.55%) | 417/993 (41.99%) |
| IPA-Dict Korean | 14/943 (1.48%) | 552/943 (58.54%) | 552/943 (58.54%) | n/a |

For auditability, the artifact also records CER for every one of the strict, dot-normalized and shared-normalized contracts. In track order UGTPHON / SIGMORPHON / Seoul / Modern / Conservative / IPA-Dict, those CERs are:
- Strict: 23.65% / 22.88% / 96.17% / 80.08% / 76.02% / 23.45%.
- Dot-normalized: 3.90% / 6.61% / 72.96% / 56.19% / 53.46% / 4.64%.
- Shared-normalized: 4.93% / 7.90% / 43.47% / 27.85% / 28.46% / 5.88%.

The reference-aware CERs in the Narrow six-track summary are 13.86% Seoul, 7.65% Modern and 11.21% Conservative. These are distinct from the residual CERs in the 11-engine residual-audit artifact (25.87%, 16.01%, 18.61%), because that audit uses its own residual-mismatch evaluation contract. Do not merge those CER series or describe them as the same denominator/metric.


## 2026-12-05 interim correction — engine-owned syllable-dot normalization (superseded)

The first implementation attempt correctly rejected all-engine dot erasure but incorrectly normalized dots away on the gold-reference side. That gold-side rule was an interim mistake and is superseded by the 2026-12-06 correction below. Do not use the interim gold-side behavior or its unverified totals.

- Remove U+002E only from ClippyFirst Native and ClippyFirst Narrow predictions.
- Preserve the nine packaged external-engine predictions and every gold-reference U+002E position exactly.
- In reference-aware context matching, exclude dot tokens only during phonological rule matching; restore gold/external dot positions at their original boundaries for serialized scoring. This keeps dots significant for Exact/CER without allowing a syllable boundary to block a cross-syllable contextual rule.
- The dot-only Exact/CER contract is NFC plus prediction-side U+002E removal for the two mutable ClippyFirst engines only; all other IPA features remain intact.

The final implementation is on **feat/native-nasal-palatalization-ipa-v36-2026-12-05**, stacked through PR #539. Synthetic gold-dot, external-dot-position and tie-bar boundary regressions pass. The corrected 11-engine × six-track matrix is now **DONE_VERIFIED** on workflow run [47666547070](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47666547070), artifact 15995975196; see the final matrix section in the benchmark suite register.


## 2026-12-06 correction — Type 1 detail is prediction-side only

The Type 1 Narrow allowances must not be applied symmetrically. The scorer may simplify approved detail in the captured Narrow prediction/sample only; it must never remove that detail from the benchmark gold. Gold-side vowel-quality marks, unreleased coda marking and aspiration notation remain significant. Thus `[a̠]` prediction against `[a]` gold may be accepted under the Narrow Type 1 policy, while `[a]` prediction against `[a̠]` gold remains a mismatch. The same directionality applies to `[k̚]` and the documented Seoul lax-/s/ notation convention. Native and packaged external engine outputs do not receive Narrow Type 1 tolerance.

The implementation is confined to `scripts/reference_aware_ipa_scoring.mjs`; no runtime engine source or gold corpus file is modified. Directional scoring tests and matrix identity controls were added. Final tested code head `2446a777a10b2e9b4ef3fd00727a700457e46cbb` passes Verify [47628238453](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628238453): Browser 1,773/1,773, Python regression/data integrity, clean wheel/v36 installation, source-rights gate and public-page build/verification all PASS. Master corpus generation [47628238459](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628238459) passes. The exact-head 11-engine × six-track matrix [47628238628](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47628238628) is still in progress; no revised matrix/ranking is certified until its aggregate artifact is inspected. The old symmetric Type 1 results are superseded. The project remains a research prototype pending independent acoustic/normative and Ukrainian target-side gold.


## 2026-12-06 extension — shared normalizer and all-engine output samples

The gold-preserving rule also applies to the legacy `normalize_ipa` path used by the multi-engine shared-normalized diagnostic. `normalize_ipa` now preserves selected quality diacritics by default; prediction call sites explicitly opt into removing the approved marks, while `_gold_variants` keeps gold marks. The broad-candidate diagnostic similarly removes its selected quality marks only from predictions. This is evaluator-side handling of captured outputs across the engine portfolio, not a change to any runtime engine. The separate reference-aware Type 1 acceptance remains Narrow-only. Strict Narrow Exact/CER and dot-only metrics remain separate.

The expanded correction is committed in `scripts/benchmark_ugtphon_ko.py`, `scripts/benchmark_multi_engine_ko.py`, and `scripts/benchmark_native_vs_g2pk_ko.py`, with directional regression tests. New exact-head Verify and 11×6 aggregate matrix are pending. Earlier matrix artifacts produced before this change are superseded.


## 2026-12-06 broad-candidate policy correction — prediction only

The broad-candidate research profile is now applied only to captured predictions; benchmark gold variants are preserved after NFC and never passed through the profile. This prevents gold-side collapse of `ɲ`, lateral distinctions, aspiration, quality diacritics or separators. The broad-candidate benchmark is version 3; the multi-engine diagnostic report is version 7. Directional tests guard against gold-side palatal-nasal collapse. This remains a research-only diagnostic and cannot replace strict Exact/CER.

Latest scoring code head `b3ba6a58667db99e6ee4fa87b0655067e7938e98`; exact-head CI and the corrected 11×6 matrix are pending. Earlier matrix artifacts are superseded.


## 2026-12-06 browser-evaluator extension

The browser benchmark's `normalizeIpa` now preserves quality marks by default and removes them only when normalizing a captured prediction. Gold alternatives remain untouched. `normalizeIpaNarrow` remains strict NFC-only. Browser broad-candidate gold is NFC-only; the broad profile is prediction-side only. The Narrow shared-normalized diagnostic is also one-sided. Python/JavaScript parity tests cover both modes. No runtime engine code is modified.

Exact-head Verify and corrected matrix are queued on `469bfb8c2422c5b0b80bdb0a47674a26aa62a602`; K-SPAN source retrieval remains blocked in CI.


## 2026-12-06 affricate tie-bar gold preservation

The legacy Python/browser/reference-aware normalizers now preserve affricate tie bars in gold references; prediction call sites opt into tie-bar removal. Strict Narrow Exact/CER preserves tie bars. Reference-aware strict_exact preserves tie bars on both sides while its separate diagnostic candidate may remove them from prediction only. Directional regression tests cover both directions.

Unified scoring contract v3, broad-candidate benchmark v3, multi-engine diagnostic v7. Exact-head CI and corrected matrix are queued on `2b0d9fbf4a4386e65ed6df4fc000b8610b287ea8`.


## 2026-12-06 — post-CI test repair and exact-head queue

The browser regression on the intermediate evaluator head exposed one stale assertion that still expected the old symmetric quality-mark removal. The assertion was corrected: prediction `a` against gold `a̠` is now a mismatch, and the selected mark remains visible in the gold-side normalized reference. This is a test expectation correction, not a change to scoring or engine behavior. The unified normalization contract is v3 and covers prediction-only removal of the selected quality marks and affricate tie bars; gold preserves all present marks/tie bars. Strict Narrow Exact/CER remains NFC-only.

Code/test head: `f92978f5549869557be29da8997da1bcfc66b900`. The earlier failing Narrow test was run `47630183703` (19/20 browser tests; only the stale symmetric-expectation assertion failed). The fix is in `b2d8352828acfb4da07a70d3b0f98e3c6d55b12e`; the Narrow shared diagnostic metadata was aligned to v3 in `f92978f5549869557be29da8997da1bcfc66b900`.

Exact-head CI for the latest code is not yet complete: Verify push `47630718185` is queued; Verify PR `47630722051` is queued; multi-engine matrix push `47630718202` is pending; Narrow primary Exact/CER push `47630718194` is pending. Duplicate PR-triggered matrix/Narrow runs `47630722042` and `47630722063` were cancelled while the push-triggered counterparts remain pending. No current 11×6 scores or ranking are certified. The previously observed K-SPAN v2.1 retrieval failure remains: pinned Dataverse API HTTP 403 and institutional mirror DNS failure; no substitute data is permitted.


## 2026-12-06 — full Browser regression audit after gold-side protection

An intermediate Browser Verify (`47630440993`, code head before the final test-only corrections) completed Python regression/data integrity and clean wheel installation successfully, but Browser regression exposed seven stale expectations in legacy tests. These were not reasons to relax the scoring contract. The tests were corrected to match the implementation:

- U+031D is represented by `a̝` in the gold-preservation assertion (not `a̠`).
- `normalizeIpa` defaults to preserving affricate tie bars; tests now opt into tie-bar removal only for prediction-side diagnostics.
- Broad-candidate helper tests explicitly request selected-diacritic removal when modelling predictions; default helper calls preserve those marks.
- Broad-candidate gold feature-loss totals are expected to be empty; prediction feature loss remains separately exposed.
- The expected broad-candidate exact uplift is now 1 rather than 2 because gold no longer receives the broad profile.
- The browser report's numeric broad-candidate version expectation is v3.

Test corrections are in `0a98f85c8ba77de188a3c6845649e5778a0b5de7`, `76130828b4d3712cca0aa2db8ec9752d10813bf9`, and `ec18765beeab04e3ec02900b75eac54677375c0c`. Latest code/test head is `ec18765beeab04e3ec02900b75eac54677375c0c`; the unified prediction-only mark contract is v3. Exact-head Verify push `47631241170` and PR `47631246694` are queued; Narrow primary Exact/CER `47631246757` and multi-engine matrix `47631246806` are pending. No current 11×6 result is certified until those runs complete and the aggregate artifact is inspected. Python regression and clean-wheel success on the intermediate head are not represented as final-head verification.


## 2026-12-06 — historical pre-matrix regression checkpoint (superseded below)

One additional directional assertion now verifies the exact broad-candidate record: prediction is `saːk͈ʌn`, gold remains `ˈsʰa̠ːk͈ʌn`, and the aggregate gold feature-loss map is empty. This guards against a future implementation silently normalizing the reference while still producing a plausible aggregate. Latest scoring implementation head remains `f92978f5549869557be29da8997da1bcfc66b900`; latest test head is `8e9459402412848c97aa1964259ff30b297c3c71`.

Exact-head runs for the latest test head are still waiting for GitHub Actions: Verify push `47631355059` and PR `47631358604` are queued; Narrow primary Exact/CER `47631358623` is queued; multi-engine matrix `47631358615` is pending. The run on the immediately preceding test head (`ec18765beeab04e3ec02900b75eac54677375c0c`) also remains queued. Do not infer success from the older intermediate Verify that passed Python and wheel checks but failed seven stale Browser expectations; those tests have been updated but the latest run has not yet executed. At this historical checkpoint no final 11×6 matrix was yet available; the subsequent verified matrix section below supersedes this pending status.


## 2026-12-06 — gold-dot immutability and corrected 11 × 6 matrix verified

The gold-side syllable-dot policy is now explicit and tested across Python and JavaScript/reference-aware scoring: benchmark gold strings are immutable with respect to U+002E, phonetic diacritics and affricate tie bars. Only predictions produced by the two mutable ClippyFirst engines have their syllable dots removed for the dot-only matrix; the nine packaged engines retain their dots. Contextual scoring may ignore dot tokens while applying phonological rules, but it restores gold/external boundaries in the serialized result rather than moving or deleting them.

The aggregate artifact from [workflow 47666547070](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47666547070) validates all 66 cells across UGTPHON, SIGMORPHON, Seoul SLR113, K-SPAN Modern, K-SPAN Conservative and IPA-Dict Korean. Contract: `engine-owned-prediction-only-syllable-dot-v2`; artifact 15995975196. All ten baseline engine reports have zero engine errors; Narrow v36 has the same six occurrence cohorts as the multi-engine baseline. Latest-head Verify [47667230966](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/47667230966) passes. The full table and exact/scored counts are maintained in `docs/KOREAN-BENCHMARK-SUITE-REGISTER-2026-10-24.md`.

K-SPAN v2.1 source files were successfully retrieved and checksum-verified in the matrix run. The 22,843 key/WorldBet discrepancy remains a source warning (Modern 13,078; Conservative 9,765), not a normalization allowance. No new equivalence family is inferred from this matrix. Source-IPA compatibility does not establish acoustic truth or Ukrainian target accuracy.

Task status: gold-dot immutability **DONE_VERIFIED**; dot-only normalization and regression coverage **DONE_VERIFIED**; corrected 11 × 6 matrix **DONE_VERIFIED**; independent matched-audio adjudication and Korean→Ukrainian target gold **BLOCKED by missing evidence**.
