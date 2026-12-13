# Korean → Ukrainian Web Service — Requirements

## Product

A static browser service for practical Korean → Ukrainian phonetic transcription, built on the repository's research model. It has exactly two public pages:

1. **Service** — conversion tool.
2. **System** — explanation of the transcription method.

The service is a practical phonetic-transcription instrument. It does not translate meaning and is not an official Ukrainian national standard.

## Scientific and processing contract

The research pipeline is:

`source orthography → structural analysis → Korean surface phonology → IPA or explicitly typed phonetic candidate → Ukrainian target adaptation → Ukrainian practical orthography`

IPA is the inspectable interface between Korean pronunciation analysis and Ukrainian rendering. Every accepted Ukrainian result must be traceable to its IPA input, selected profile, target mapping and uncertainty status. Provisional or unsupported mappings must remain marked and fail closed by default.

The practical browser engine is a separate g2pK-derived path:

`Korean text → pinned JavaScript g2pK surface spelling → project IPA renderer → IPA-to-Ukrainian adapter`

It preserves the port's selected surface output and does not apply the Kozak Kim research lexicon. Its browser port does not reproduce the original Python g2pK package's MeCab-based morphological analysis.

The Kozak Kim research engine has exactly two active morphology policies: **Strict** and **Soft**. IPA profile selection (including Native broad and Narrow v36) is independent of that policy. Historical Super-soft reports may remain available as provenance, but Super-soft is not a current public morphology mode.

## Browser service page

- Multiline Korean Unicode input.
- Preserve spaces, punctuation, Latin text, numbers and emoji.
- Character counter, Example and Clear actions.
- Local-processing indicator.
- Primary **Український запис** result.
- Analytical **IPA / Korean structure** information where defensible.
- Copy buttons for results.
- Trace/status indicating canonical, contextual, heuristic, fallback or unresolved handling.
- Representative examples: `현대`, `국밥`, `넋이`, `닭을`, `한여름`, `시`.
- Conditional and hypothesis examples must not be presented as universal rules.

## Python package and API input contract

The Python native pipeline, CLI and API currently accept text consisting of precomposed modern Hangul syllables plus whitespace, with at least one Hangul syllable. Other characters (including punctuation, Latin letters, digits, emoji, compatibility Jamo and decomposed Jamo) are rejected explicitly. This is narrower than the browser contract. Do not imply that Python currently preserves mixed-script input. Expanding that contract requires dedicated preservation semantics and tests for offsets, token boundaries and IPA alignment.

## System page

Explain:

1. what the system does and its intended use;
2. transcription and transliteration terminology;
3. the processing stages and IPA adapter boundary;
4. Korean segment categories and syllable structure;
5. contextual phonological processes and their environments;
6. Ukrainian target decisions and feature losses;
7. profile and Strict/Soft policy distinctions;
8. worked examples with IPA and uncertainty;
9. evidence, provenance and source licensing;
10. limitations, reproducibility and references.

Source facts, project decisions, hypotheses and unresolved questions must remain distinguishable.

## Visual and accessibility requirements

- Functional reference-tool aesthetic.
- White/black base with South Korean national colours: Taegeuk red `#CD2E3A` and blue `#0047A0`.
- Red = primary action/practical target; blue = analytical/navigation state.
- Small Taegeuk-inspired red/blue mark.
- Strong Korean/Cyrillic typography fallbacks.
- Desktop, tablet and mobile layouts.
- Visible keyboard focus, semantic landmarks, reduced motion and sufficient contrast.
- Tables must wrap or scroll within their own containers without overlapping adjacent content.

## Architecture

Static Vite + plain HTML/CSS/JavaScript. No server, account, database, analytics or runtime network request.

The browser practical and research engines remain separate. Both must produce Ukrainian output through the IPA target adapter; no parallel Hangul/Jamo-to-Ukrainian shortcut is permitted. Canonical correspondence and versioned target registries remain explicit sources of truth. Generated runtime data must be reproducible from those registries.

## QA and release gate

Tests cover Hangul decomposition, CV/CVC mapping, codas, contextual rules, IPA serialization, IPA-to-target mapping, preservation, uncertainty, determinism and engine separation. Browser QA covers empty state, examples, conversion, copy, responsive overflow, keyboard use and navigation.

A Pages deployment must run the complete release gate, including browser tests, a high-severity npm dependency audit, source-rights audit, generated IPA target-data consistency and production build. Release readiness also requires successful Python regression/data checks, clean wheel installation and deployed-page smoke tests. These software gates verify implementation, dependency integrity, source rights, generated data and deployment behavior. They do not guarantee identical pronunciation across every speaker, dialect or speaking style.
