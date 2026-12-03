> **Superseded for portfolio ranking:** this document is the historical three-engine subset. The complete comparison of all ten baseline engines plus Narrow v35 is now in [ALL-ENGINE-SEOUL-KSPAN-COMPARISON-2026-12-03.md](ALL-ENGINE-SEOUL-KSPAN-COMPARISON-2026-12-03.md). Use the full report for rankings and current conclusions.

# ClippyFirst Native vs Narrow v35 vs KoG2P — Seoul / K-SPAN comparison

**Prepared:** 2026-12-03  
**Purpose:** diagnostic comparison of Korean IPA predictions against three corpus reference tracks. This is not a Ukrainian-target accuracy benchmark and does not establish independently adjudicated phonetic truth.

## Evidence and reproducibility

- Multi-engine aggregate-only artifact: [workflow run 46987726118](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987726118), artifact `15665044955`, generated from PR #531 head `6f718bc4a396d05f6ed214688e5617b7befcd193`.
- Narrow v35 detailed report: [workflow run 46987726176](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46987726176), artifact `15662132275`, same PR head.
- The multi-engine summary is aggregate-only; no occurrence-level source text or IPA labels are reproduced here.
- Seoul sample: 1,000 sampled occurrences from the Seoul SLR113 phonemic word-level pool; 966 scored for Native and Narrow, 1,000 for KoG2P. The source archive inventory separately parsed 240 TextGrid files and found exactly 240 phoneme tiers (one per file).
- K-SPAN Modern and Conservative: 1,000 sampled word types per track. They are separate tracks, not pooled references or two alternatives for each token.
- K-SPAN source: K-SPAN 2.1 WorldBet fields, joined by WordNum to the NIKL MKUFS2 orthographic index. Key/WorldBet mismatches remain WARN (22,843 total: 13,078 Modern; 9,765 Conservative); Key values were not substituted for WorldBet.
- The K-SPAN and Seoul samples exclude overlap with the earlier baseline word types according to the aggregate manifest.

## Headline comparison

The first table uses **coverage-adjusted Exact** (matches divided by the 1,000 eligible sampled occurrences) and **scored-only CER**. For Narrow v35, Exact uses the common multi-engine IPA normalizer; CER is calculated on its 966 / 994 / 993 scored rows. This puts Exact on a common eligible-occurrence denominator while keeping the CER denominator explicit.

| Reference track | Engine | Exact / eligible | CER / scored |
|---|---|---:|---:|
| Seoul phonemic IPA | ClippyFirst Native | 14.30% (143/1,000) | 39.84% |
| Seoul phonemic IPA | ClippyFirst Narrow v35, common normalization | 12.80% (128/1,000) | 43.47% |
| Seoul phonemic IPA | KoG2P 2019 | 21.20% (212/1,000) | 32.02% |
| K-SPAN Modern | ClippyFirst Native | 10.80% (108/1,000) | 27.78% |
| K-SPAN Modern | ClippyFirst Narrow v35, common normalization | 6.00% (60/1,000) | 33.22% |
| K-SPAN Modern | KoG2P 2019 | 25.00% (250/1,000) | 15.65% |
| K-SPAN Conservative | ClippyFirst Native | 7.50% (75/1,000) | 27.45% |
| K-SPAN Conservative | ClippyFirst Narrow v35, common normalization | 3.90% (39/1,000) | 33.58% |
| K-SPAN Conservative | KoG2P 2019 | 18.80% (188/1,000) | 16.15% |

Native coverage was 96.6% on Seoul, 99.4% on Modern and 99.3% on Conservative; KoG2P coverage was 100% on all three. Narrow scored 966, 994 and 993 occurrences respectively. The adjusted Exact values above account for these abstentions.

## Narrow v35 normalization sensitivity

Narrow's strict primary contract intentionally preserves syllable dots and fine IPA distinctions. Its strict metrics and two normalization diagnostics must not be conflated.

| Track | Strict primary Exact | Strict CER | Dot-only Exact / CER | Shared-normalized Exact (scored-only) / CER |
|---|---:|---:|---:|---:|
| Seoul phonemic IPA | 0.62% | 96.17% | 0.62% / 72.96% | 13.25% / 43.47% |
| K-SPAN Modern | 0.00% | 85.44% | 0.60% / 61.44% | 6.04% / 33.22% |
| K-SPAN Conservative | 0.00% | 81.20% | 0.60% / 58.57% | 3.93% / 33.58% |

The shared normalizer is the multi-engine comparison contract: NFD canonicalization, `g → ɡ`, removal of tie bars and selected narrow diacritics (including retraction), spaces and periods; it retains stress, length, aspiration, fortisness and unreleased-coda marking. The strict Narrow headline remains unchanged; shared normalization is a cross-engine sensitivity view, not a replacement production score.

## Prediction-side candidate-set diagnostic (Narrow only)

| Track | Primary strict Exact | Best-of-declared-output-set Exact | Candidate-form precision | Oracle CER |
|---|---:|---:|---:|---:|
| Seoul phonemic IPA | 0.62% | 1.86% (18/966) | 0.65% | 85.55% |
| K-SPAN Modern | 0.00% | 0.00% (0/994) | 0.00% | 73.88% |
| K-SPAN Conservative | 0.00% | 0.40% (4/993) | 0.07% | 70.64% |

These are **prediction-side** alternatives: the scorer asks whether any Narrow-emitted candidate matches one canonical reference. They are not gold-side multi-reference scores and must not be reported as primary accuracy. On Seoul, the 18 oracle matches comprise 6 primary, 2 source-backed phonetic-variant and 10 research-hypothesis-only matches. On K-SPAN Conservative, the four comprise 3 source-backed variant matches and 1 reference-convention-only match. K-SPAN Modern has no candidate exact matches.

## Interpretation

1. On these sampled reference tracks and under the shared normalizer, KoG2P 2019 has the highest Exact and lowest CER among the three compared systems on all three tracks.
2. ClippyFirst Native is ahead of Narrow v35 on all three tracks under the same shared-normalization diagnostic. Narrow's strict scores are substantially lower still because the strict contract preserves distinctions that the common cross-engine normalizer removes.
3. Seoul is a phonemic reference, not narrow phonetic gold. K-SPAN is lexical surface-phonetic data. These are not interchangeable targets, and Modern/Conservative must remain separate.
4. The results do not prove KoG2P is universally better, nor that ClippyFirst is a worse Ukrainian transcriber. They measure Korean IPA agreement on these specific reference annotations. Adapter choices, reference conventions and layer mismatch materially affect the numbers.
5. No Ukrainian-target Exact/CER is computed here. That requires a separately adjudicated Ukrainian target gold set and a verified IPA → Ukrainian evaluation path.
6. The Seoul archive audit found no second phoneme tier per file; current Seoul rows therefore provide no evidence-gated same-occurrence gold alternatives. K-SPAN's Key/WorldBet discrepancies also do not create accepted alternatives. Gold-side multi-reference metrics remain blocked.

## Acceptance status

- Canonical one-reference IPA diagnostics: **calculated** for the sampled Seoul, K-SPAN Modern and K-SPAN Conservative tracks.
- Common-normalization cross-engine comparison: **calculated**, with coverage and scored denominators retained.
- Narrow prediction-side candidate oracle: **calculated**, diagnostic-only.
- Gold-side multi-reference Exact/CER: **BLOCKED** — no same-occurrence, layer-matched, source-backed additional gold labels.
- Ukrainian target accuracy: **BLOCKED** — no independently adjudicated Ukrainian target reference set in this benchmark.
- Independent research certification: **not achieved** — IPA profiles and source annotations remain unadjudicated for this purpose.



## Cross-benchmark scope clarification — 2026-12-03

This report ranks engines only on the three sampled Seoul/K-SPAN tracks. It must not be generalized to every repository benchmark. Under the shared multi-engine normalizer, Narrow v35 leads all ten baseline engines on UGTPHON (68.50% Exact / 4.93% CER; best baseline Exact 53.09%, best baseline CER 9.01%) and SIGMORPHON (59.22% / 7.90%; best baseline 35.97% / 14.53%). Coverage-adjusted Exact remains 68.48% and 59.16%. See [Narrow v35 error diagnosis](NARROW-V35-ERROR-DIAGNOSIS-2026-12-03.md) for the full error analysis and the distinction between strict, dot-only, shared and broad-candidate diagnostics.
