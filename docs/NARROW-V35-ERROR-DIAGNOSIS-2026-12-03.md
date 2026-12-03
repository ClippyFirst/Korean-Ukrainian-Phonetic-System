# Narrow v35 error diagnosis — 2026-12-03

## Status and scope

This is an aggregate-only diagnosis of the existing Narrow v35 benchmark artifacts. It does not change runtime rules or claim that the corpora are speaker-matched acoustic gold. Raw corpus rows, word-level predictions and references remain ephemeral; this report records only aggregate counts and short phonetic edit labels.

Evidence:
- Narrow token audit: [workflow run 46987726176](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987726176), artifact 15662132275; PR #531 head `6f718bc4a396d05f6ed214688e5617b7befcd193`.
- Six-corpus multi-engine/Narrow report: [workflow run 46987726118](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987726118), artifact 15665044955; same PR head.
- The report distinguishes strict primary Exact/CER, dot-only sensitivity, shared multi-engine normalization, and broad-candidate normalization. These are different contracts and must not be conflated.

## 1. Corrected interpretation: Narrow is not uniformly poor

On both paired lexical benchmarks, Narrow v35 exceeds all ten baseline engines included in the multi-engine aggregate under the shared multi-engine normalizer:

| Track | Best baseline Exact | Best baseline CER | Narrow v35 scored Exact / CER |
|---|---|---|---:|
| UGTPHON | G2PK 0.9.4 — 53.09% | ClippyFirst Native — 9.01% | **68.50% / 4.93%** |
| SIGMORPHON | ClippyFirst Native — 35.97% | ClippyFirst Native — 14.53% | **59.22% / 7.90%** |

Narrow resolves 2,702/2,703 UGTPHON occurrences and 998/999 SIGMORPHON occurrences. Its coverage-adjusted Exact is still 68.48% and 59.16%, respectively, above the best baseline Exact on each track. The multi-engine aggregate includes ClippyFirst Native, G2PK 0.9.4, G2P-KO 1.0.0, KoG2P 2019, Hama, KokoroG2P, KoG2P Advanced, Hangul-to-IPA 2026, eSpeak NG and phonemize.

Therefore the earlier conclusion that Narrow is simply the weakest engine is false. It is the leading engine on these two lexical tracks under the shared normalizer, but third on the sampled Seoul and K-SPAN tracks. This is a sample- and reference-dependent result, not a universal ranking.

## 2. Strict Exact is heavily affected by serialization

| Track | Strict Exact | Dot-only Exact | Broad-candidate Exact |
|---|---:|---:|---:|
| UGTPHON | 7.29% | 68.43% | 91.89% |
| SIGMORPHON | 0.00% | 58.12% | 79.46% |

The broad-candidate column is a sensitivity diagnostic, not primary accuracy. It removes syllable separators and selected narrow distinctions; it is not a replacement scoring contract.

The token audit shows:
- UGTPHON: 1,652 of 2,505 strict mismatches differ only by syllable-dot serialization.
- SIGMORPHON: all 998 Narrow outputs contain syllable boundaries while none of the gold strings do; removing literal dots yields 580 exact matches.
- Narrow serializes syllable boundaries in its own output and uses affricate tie bars. The two benchmark references generally do not serialize syllable boundaries. Strict NFC-preserving Exact therefore treats a representation difference as an error.

This explains much of the apparent Strict Exact collapse, especially SIGMORPHON. It does not explain all residual segment differences.

## 3. Residual Narrow-profile differences on UGTPHON and SIGMORPHON

The broad-candidate diagnostics show that 2,483/2,702 UGTPHON rows (91.89%) and 793/998 SIGMORPHON rows (79.46%) match after the selected narrow distinctions and boundaries are neutralized.

The remaining profile differences are concentrated rather than random:

| Feature count from audit | UGTPHON prediction / gold | SIGMORPHON prediction / gold |
|---|---:|---:|
| Lateral retroflexion | 0 / 548 | 0 / 192 |
| Nasal palatalization | 199 / 78 | 78 / 78 |
| /h/ voicing | 83 / 167 | 41 / 65 |
| /h/ place variants | 55 / 89 | not a leading reported feature |
| Lateral palatalization | 33 / 35 | 22 / 61 |
| Tokens with length | 24 / 14 | 97 / 183 |

The largest token-audit edit families include:
- UGTPHON: [l]→[ɭ] 543; [ɲ]→[n] 123; [h]→[ɦ] 96.
- SIGMORPHON: [l]→[ɭ] 192; [l]→[ʎ] 35; [h]→[ɦ] 33.

Interpretation:
- Coda [ɭ] is present in the references but not selected in the primary profile. The implementation deliberately exposes it only as a speaker-conditioned sociophonetic candidate; the cited studies describe gradient/group effects, not a deterministic token rule.
- Coda [ɲ] before alveolopalatal affricates is selected in the primary profile from a secondary descriptive account. UGTPHON frequently writes [n] in that environment, while SIGMORPHON aligns more closely with [ɲ]. The existing [n] candidate is explicitly benchmark-correlated. This is a reference disagreement, not sufficient evidence to flip the primary universally.
- /h/ voicing and place variation are underrepresented relative to these references, but the implementation deliberately leaves post-sonorant weakening/voicing variable and unselected without speaker/audio evidence.
- SIGMORPHON encodes substantially more vowel length than the Narrow profile predicts. This is a lexical/reference convention difference until the target dialect and source reading are adjudicated.

## 3a. Residual segment mismatches after broad-candidate normalization

A second pass aligned the `broad_candidate_predicted` and `broad_candidate_gold` strings with the repository's IPA segment tokenizer (longest-match affricates; combining marks and modifiers attached to segments). These counts apply only to the 219 UGTPHON and 205 SIGMORPHON rows that remain non-exact after broad-candidate normalization. They are edit operations, not adjudicated pronunciation errors.

| Track | Leading residual segment edits | Interpretation to investigate |
|---|---|---|
| UGTPHON | [kʰ]↔[kh] notation 45; [y]→[i] 37 plus [ɥ] insertion 35; [s͈]→[ɕ͈] 34; [s]→[ɕ] 28; [k̚]→[k] 18; [p̚]→[p] 16; [l]→[ɾ] 12 | /kʰ/ frication notation, ㅟ glide realization, sibilant palatalization, coda release and liquid realization |
| SIGMORPHON | Length-related substitutions lead: [ʌ]→[ɘː] 24; [ʌː]→[ɘː] 15; [a]→[aː] 14; [o]→[oː] 13; [u]→[uː] 9; [i]→[iː] 9; [ɛ]→[ɛː] 8. Other leading edits: [y]→[i] 20 plus [ɥ] insertion 22; [ø]→[e] 17; [s]→[s͈] 12; [k̚]→[k] 11; [kʰ]↔[kh] notation 11; [l]→[ɾ] 8. | Lexical vowel length, ㅟ/ㅚ realization, laryngeal contrasts, coda release and liquid realization |

The paired [y]→[i] and [ɥ] insertions are the same broad phenomenon: the primary monophthongal ㅟ output is compared with a diphthongal reference. The official NIKL Standard Pronunciation Rule 4 says ㅟ is pronounced as a monophthong by default but may also be pronounced as [wi]; it likewise allows ㅚ as [we]. The implementation's primary [y] for ㅟ and [ø] for ㅚ are therefore standard-permitted forms, not inherently incorrect. The [ɥi] narrow candidate is a separate source-specific realization, not the NIKL [wi] notation. See the [official NIKL rule and explanation](https://www.korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002), especially Rule 4 and its explanation.

The [kʰ]↔[kh] edit family is also partly a transcription crosswalk: the project already exposes a source-scoped [kx] candidate for ㅋ before ㅡ, but does not select it as primary without speaker-matched evidence. The sibilant and coda-release differences similarly overlap with existing unselected candidates. Do not promote these candidates globally based on this diagnostic alone.

## 4. Structural changes are not the dominant explanation, but deserve targeted review

The source Hangul differs from the engine's derived surface Hangul in 881/2,702 UGTPHON rows and 210/998 SIGMORPHON rows.

Broad-candidate exact by group:
- UGTPHON: unchanged 1,711/1,821 (93.96%); changed 772/881 (87.63%).
- SIGMORPHON: unchanged 632/788 (80.20%); changed 161/210 (76.67%).

This is a measurable drop after structural/phonological transformations, especially in UGTPHON, but most changed rows still match at the broad-candidate layer. It does not justify rewriting the structural pipeline wholesale. The 109 UGTPHON and 49 SIGMORPHON changed-and-broad-mismatching rows are the appropriate focused review set.

## 5. Why Seoul and K-SPAN score so poorly

### Seoul SLR113

The repository's Seoul adapter explicitly declares its reference level as **broad phonemic IPA**. Its source inventory does not encode context-conditioned voicing, place variation, release detail or speaker-specific allophony. It is therefore not a narrow acoustic gold set for Narrow v35.

Top segment substitutions in the Seoul diagnostic are dominated by systematic transcription-level differences: [a̠]→[a] (411), [ɯ]→[ɨ] (320), [ʌ̹]→[ə] (287), [ɡ]→[k] (187), [e̞]→[e] (166), [o̞]→[o] (150), [ɾ]→[l] (139), [ɛ̝]→[e] (106), [sʰ]→[s] (95), and [d]→[t] (81). These top ten account for about 73.6% of segment substitutions.

### K-SPAN Modern and Conservative

K-SPAN's source-provided WorldBet fields are converted directly to IPA using the repository's documented K-SPAN mapping. That notation does not encode the same narrow detail as the ClippyFirst v35 output.

For Conservative, the leading segment substitutions are [a̠]→[a] (926), [ʌ̹]→[ɐ] (453), [o̞]→[o] (295), [d]→[t] (273), [sʰ]→[s] (240), [k̚]→[k] (234), [dʑ]→[tɕ] (179), [ɡ]→[k] (167), [ɾ]→[l] (143), and [ɛ̝]→[ɛ] (135). These top ten account for about 75.0% of segment substitutions.

Serialization audit:
- Seoul: gold has no syllable boundaries or affricate tie bars; primary Narrow has boundaries in 704/966 rows and tie bars in 206/966.
- K-SPAN Modern: gold has no boundaries or tie bars; primary Narrow has boundaries in 992/994 rows and tie bars in 432/994.
- K-SPAN Conservative: gold has no boundaries or tie bars; primary Narrow has boundaries in 984/993 rows and tie bars in 393/993. The reference has length in 218 rows while primary Narrow has length in only one.

The common normalizer removes some formatting and narrow diacritics, but it intentionally retains distinctions such as vowel quality, voicing, aspiration, length and unreleased stops. The remaining CER is therefore still high. Removing more distinctions could improve scores while also hiding real phonetic differences; it must not be done without an adjudicated scoring profile.

K-SPAN's separate Key/WorldBet integrity audit still reports 22,843 mismatches (Modern 13,078; Conservative 9,765). Keep this as WARN. Do not substitute Key-derived strings for the source WorldBet references or treat them as extra gold variants without resolving the source semantics.

## 6. Candidate-set oracle is not a solution

The prediction-side candidate sets are large and have low exact-form precision:
- UGTPHON: 239 exact forms / 12,677 candidate forms = 1.89%.
- SIGMORPHON: 0 exact forms in 3,566 candidate forms.
- Seoul: candidate precision 0.65%.
- K-SPAN Modern: 0 exact oracle matches.
- K-SPAN Conservative: 4 exact oracle matches; precision 0.069%.

This is not gold-side multi-reference scoring. Expanding or selecting variants to maximize these oracle values would overfit the current references and create a misleading accuracy claim.

## 7. Decision and next acceptance criteria

**No Narrow runtime rule was changed in this diagnostic pass.** The current evidence does not justify globally selecting [ɭ], [ɦ], [ɥi], or a different coda-n realization. These choices are speaker-, dialect-, lexical- or transcription-convention-sensitive in the available sources.

Task ledger:
- DONE_VERIFIED — reproduce and inspect the UGTPHON/SIGMORPHON token audit and six-corpus aggregate error patterns.
- DONE_VERIFIED — quantify serialization-only sensitivity and broad-candidate sensitivity separately from primary Exact/CER.
- DONE_VERIFIED — identify the dominant feature mismatches and the structural-change subset.
- PARTIAL — establish corpus-specific reference-layer compatibility; Seoul is explicitly phonemic, while K-SPAN's WorldBet convention remains distinct from Narrow IPA.
- BLOCKED — select universal primary values for [ɭ], coda [ɲ]/[n], post-sonorant /h/ and lexical length; acceptance requires speaker-/dialect-matched recordings or independent expert adjudication for the same occurrence. The current [y] for ㅟ and [ø] for ㅚ are standard-permitted primary forms under NIKL Rule 4; any narrower [ɥi]/[we] selection still requires speaker/profile adjudication.
- BLOCKED — certify Ukrainian target Exact/CER; no independently adjudicated Ukrainian gold set exists.

Next work should focus on (1) a reference-profile-aware evaluation layer that keeps the primary IPA output intact, and (2) independent adjudication of the 109 UGTPHON and 49 SIGMORPHON structurally changed rows that remain broad-candidate mismatches. Do not tune the runtime to the Seoul phonemic or K-SPAN WorldBet conventions merely to improve their Exact scores.

## Final assessment

Narrow v35 is not a universally failed engine: it outperforms ClippyFirst Native on UGTPHON and SIGMORPHON under the shared normalizer. Its very low Strict Exact is substantially inflated by serialization mismatch. Its poor Seoul/K-SPAN scores additionally reflect a mismatch between the Narrow output layer and those reference conventions. Genuine unresolved profile differences remain, especially lateral retroflexion, coda nasal palatalization, /h/ voicing/place, /ㅟ/ glide variation and lexical length.

The repository remains a research prototype. These diagnostics do not establish Ukrainian target accuracy or independent research certification.


## 8. Reference-aware alternative scoring implementation — 2026-12-03

Following the evaluation decision, the repository now has a second scoring layer for Seoul and K-SPAN. It preserves strict Exact/CER and adds a profile-aware metric that accepts only documented narrow-vs-broad correspondences, including selected vowel-quality diacritics, coda unreleased-stop detail, intervocalic liquid realization, and (for Seoul's phonemic reference only) context-conditioned lenis voicing and the [ɨ]/[ɯ] notation crosswalk. Aspiration, sibilant place, vowel length, unconditioned voicing, and [ʌ̹] vs [ə]/[ɐ] remain distinct.

The scorer runs on in-memory benchmark rows and writes aggregate counts only. Focused synthetic regression tests pass 7/7. **No corpus-level alternative-aware percentages are claimed yet**: the old artifacts discarded row-level predictions, and the new aggregate must come from the updated pinned CI run. Full rule definitions and limits: [Reference-aware IPA scoring](REFERENCE-AWARE-IPA-SCORING-2026-12-03.md).

Task ledger update:
- DONE_VERIFIED — implement the reference-profile-aware scoring function and synthetic regression tests.
- DONE_VERIFIED — integrate the secondary metric into Seoul and K-SPAN benchmark report generation and aggregate-only summary selection.
- PARTIAL — corpus-level alternative-aware Exact/CER; acceptance requires completed updated CI runs and inspection of their aggregate artifacts.
- BLOCKED — independent acoustic confirmation that a transformed Narrow realization is closer to the speaker; requires rights-cleared, speaker-/dialect-matched audio and expert adjudication.

This changes evaluation only. No Narrow runtime pronunciation rules or strict benchmark scores were modified.
