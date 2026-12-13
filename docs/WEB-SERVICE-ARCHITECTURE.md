# Web service architecture

## Browser practical path

```
Korean text
  → Unicode-safe scan and preservation of non-Korean spans
  → pinned browser JavaScript g2pK port
  → Korean surface spelling
  → project IPA renderer
  → IPA → Ukrainian target adapter
  → Ukrainian output and analytical trace
```

The practical browser path preserves the raw surface produced by the pinned JavaScript port. It does not apply the Kozak Kim research lexicon or NIKL rule licenses. The port does not reproduce the original Python g2pK package's MeCab-based morphological analysis; morphology-sensitive differences remain possible.

## Browser research path

```
Korean text
  → structural Hangul analysis
  → evidence-gated Korean phonology and lexical/morphological analysis
  → selected IPA realization profile
  → IPA → Ukrainian target adapter
  → Ukrainian output, segment trace, provenance and uncertainty
```

The research engine has two active morphology policies: **Strict** and **Soft**. IPA profile selection is a separate dimension. Native broad and Narrow v36 are pronunciation profiles; they are not additional morphology modes. Narrow v36's source-phonology profile retains `partial-research-only` status; its selected IPA inventory is enabled in the typed Ukrainian target adapter. The adapter renders model-selected mappings and keeps provisional rows candidate-only. Soft may emit explicitly marked heuristic or fallback candidates; output availability does not measure pronunciation accuracy.

The IPA adapter is the boundary between Korean pronunciation analysis and Ukrainian rendering. Ukrainian output must retain the IPA source, profile metadata, mapping provenance, uncertainty and fail-closed status. Unknown or provisional segments must not be silently promoted to accepted output.

## Python library, CLI and API

The Python native path follows the research pipeline above. The optional Python g2pK 0.9.4 path obtains a Korean surface spelling from the upstream engine, then derives project IPA and passes it to the shared Ukrainian target renderer. It remains a separate engine choice; it does not import Kozak Kim's lexical overlays.

The Python core currently accepts strings containing at least one precomposed modern Hangul syllable and whitespace only. It rejects punctuation, Latin text, digits, emoji, compatibility/decomposed Jamo and other non-Hangul characters with a validation error. This input contract is narrower than the browser service, which preserves non-Korean spans. Callers that need mixed-script preservation should use the browser path until a separately specified Python contract is implemented.

## Source of truth

- `data/korean/canonical_correspondence.csv` is the canonical editable correspondence source for the browser adapter.
- Versioned IPA target overlays are generated from their source registries; generated runtime files must pass `npm run check:ipa-target-data`.
- Python and browser implementations have separate entry points and parity tests. A cross-runtime mismatch is recorded with both runtime outputs, the affected fixture and the resolution decision in the project decision log.

## Security and runtime

User-controlled strings are rendered with `textContent`. The static browser runtime does not evaluate input as HTML or JavaScript and does not perform runtime network requests. The service requires no account or backend for ordinary browser conversion.

## Verification boundary

Automated tests establish implementation behavior against project fixtures and declared correspondence registries. They do not guarantee universal pronunciation across every speaker, dialect or lexical context. Narrow v36 retains partial source-phonology status; its selected IPA→Ukrainian target inventory is accepted under the project's documented mapping, parity and fail-closed gates.
