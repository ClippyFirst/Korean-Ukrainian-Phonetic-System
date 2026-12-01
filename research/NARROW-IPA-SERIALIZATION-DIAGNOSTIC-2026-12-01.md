# Narrow IPA serialization diagnostic — 2026-12-01

**Purpose:** distinguish formatting-convention mismatches from phonetic/segmental mismatches in the schema-v5 primary-only benchmark. This is a diagnostic of the already-produced artifact, not a new scoring contract and not a replacement for literal primary Exact/CER.

## Evidence inspected

- Benchmark run: [46603399715](https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System/actions/runs/46603399715)
- Artifact: 15465440360, narrow-exact-report.json, schema 5
- Tested branch docs head: 0fb6c50d7a93f0f2ce02056f00e882c4f19a193c
- Runtime code head recorded by the benchmark handoff: 430614ffd2c0f943f25192673a903696b1583352
- The artifact was downloaded and its per-row primary outputs and serialization/error diagnostics were inspected. The calculations below use scored rows only and NFC before comparison.

## Formatting-only sensitivity check (diagnostic, never headline scoring)

The following counterfactuals were calculated on the exact same scored rows. Each row still compares exactly one deterministic primary output with exactly one reference. The only changes are the explicitly named string transforms:

| Dataset | Literal NFC | Remove syllable dots only | Remove tie bar only | Remove dots + tie bar |
|---|---:|---:|---:|---:|
| UGTPHON (2,702) | 53 (1.9615%) | 124 (4.5892%) | 58 (2.1466%) | 165 (6.1066%) |
| SIGMORPHON (998) | 0 (0%) | 39 (3.9078%) | 0 (0%) | 54 (5.4108%) |

**Interpretation:** even the deliberately permissive combined diagnostic leaves 2,537/2,702 UGTPHON and 944/998 SIGMORPHON rows non-identical. It must not be called Exact and must not replace the NFC-only headline. Removing a syllable dot is not necessarily harmless: it discards an explicitly serialized syllable boundary. Removing a tie bar is only potentially a representational equivalence when a profile's segment inventory explicitly identifies the untied sequence as the same affricate; global character deletion is not a safe canonicalizer.

The artifact's independent audit confirms:
- UGTPHON: gold dots 0/2,702; primary dots 2,460/2,702; gold affricate tie bars 870/2,702; primary tie bars 0; gold/primary length 14/24.
- SIGMORPHON: gold dots 0/998; primary dots 998/998; gold tie bars 325/998; primary tie bars 0; gold/primary length 183/97.
- Tone marks are absent in both; IPA script g is used in both gold and primary output.

## Dominant residual differences are not serialization

The report's segment-token diagnostic (NFD tokenization, longest-match affricates, modifiers retained) shows high-frequency symbol/feature differences, not merely Unicode spelling:

| Edit | UGTPHON occurrences / token types | SIGMORPHON occurrences / token types |
|---|---:|---:|
| a → a̠ | 2,058 / 1,059 | 768 / 554 |
| ʌ → ʌ̹ | 1,266 / 743 | 363 / 310 |
| o → o̞ | 897 / 581 | 291 / 260 |
| l → ɭ | 543 / 372 | 192 / 158 |
| ɛ → ɛ̝ | 463 / 328 | — |
| e → e̞ | 436 / 324 | 92 / 89 |
| l → ʎ | — | 57 / 35 |
| n → ɲ | — | 43 / 42 |
| h → ɦ | 95 / 85 | 33 / 33 |
| ʌ → ɘː | — | 24 / 24 |

These counts are edit occurrences and unique token types in the artifact's segment-level alignment; they are not independent observations or rule-accuracy estimates. In particular, a/a̠, ʌ/ʌ̹, o/o̞, ɛ/ɛ̝, and e/e̞ encode phonetic quality detail; l/ɭ, l/ʎ, n/ɲ, and h/ɦ are phone differences. They must not be erased by a serialization normalizer.

## Canonicalization decision

**No new permissive normalizer is justified by this artifact.** Keep narrow-strict-nfc-preserving-v1 as the benchmark's literal primary Exact/CER contract.

For any future profile-aware analysis, keep three independent dimensions:
1. **Segment identity:** tokenize using an explicit, versioned Korean IPA inventory. Treat a tied and untied affricate as equivalent only where the profile declares both spellings to encode the same single affricate segment; never globally delete the tie bar.
2. **Syllable-boundary annotation:** preserve dots and compare boundary agreement only where the reference actually annotates boundaries. An absent dot is unannotated evidence, not proof that the boundary does not exist. Do not award full serialized Exact by silently deleting engine boundaries.
3. **Phonetic features:** retain vowel quality, place/manner distinctions, palatalization, velarization, voicing, aspiration, fortis, length and tone. These are not formatting differences.

A profile-aware segment/boundary diagnostic may be reported separately from literal Exact, with separate denominators and explicit unknown-boundary handling. It must not influence the primary Exact/CER, select among engine candidates, or certify acoustic accuracy.

## Task ledger and next acceptance

| Work item | Status | Acceptance criterion |
|---|---|---|
| Inspect schema-v5 row-level artifact and reproduce formatting-only sensitivity counts | **DONE_VERIFIED** | Artifact 15465440360; counts above recomputed from its scored rows |
| Retain literal primary-only NFC Exact/CER | **DONE_VERIFIED** | Run 46603399715 and schema-v5 validator |
| Define a source/profile-specific IPA segment inventory for gold and engine serialization | **TODO** | Primary-source-backed inventory; explicit affricate tokenization; tests for tied/untied affricates and true stop+fricative sequences |
| Represent unannotated syllable boundaries as unknown rather than absent | **TODO** | Typed boundary status and tests; no implicit dot deletion |
| Add a separate segment/boundary diagnostic, if it materially helps interpretation | **DEFERRED** | Must have independent denominator, no effect on headline metrics, and tests proving phonetic features remain distinct |
| Obtain independent speaker-/dialect-/style-matched Narrow gold | **BLOCKED / evidence-limited** | Rights-cleared matched audio or independent expert IPA adjudication |

**Disposition:** the low literal scores are not explained away by serialization. Most remaining disagreement is phonetic/segmental and cannot be fixed by a canonical string serializer. This audit changes no engine behavior, scoring, source data, candidate selection, Ukrainian target output, or release status.
