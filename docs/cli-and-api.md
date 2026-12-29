# CLI, batch processing and JSON API

The application layer wraps the shared research pipeline; it does not implement a second phonological engine. Native Broad and Narrow v36 are IPA profiles of the same service. They share Korean input validation, structural analysis, phonological rules, Strict/Soft morphology, trace and diagnostic contracts, and target-adapter workflow. Their IPA inventories and profile-specific Ukrainian correspondence overlays remain distinct.

## Install

Core package:

    pip install -e .

Batch Excel support:

    pip install -e ".[cli]"

JSON API:

    pip install -e ".[api]"

Both:

    pip install -e ".[cli,api]"

## Single input

Native Broad is the default:

    korean-ua analyze "한국어"

Select the Narrow v36 profile explicitly:

    korean-ua analyze "읽고" --ipa-level narrow

Both profiles expose the same Strict/Soft morphology policies:

    korean-ua analyze "긁고" --ipa-level broad --morphology-mode soft
    korean-ua analyze "긁고" --ipa-level narrow --morphology-mode soft

Strict remains the default and fails closed on unresolved source contexts. Soft adds typed, low-confidence fallbacks without promoting them to accepted pronunciation or Ukrainian output. Narrow v36 remains a partial research phonology profile; its selected IPA inventory has a profile-specific Ukrainian adapter, while provisional and unresolved segments remain explicit.

Pretty JSON is printed to stdout. Use --mode decompose to inspect shared Hangul structural decomposition. Decomposition is profile-independent; --ipa-level does not change this orthographic analysis.

## TXT batch

One Korean item per non-empty line:

    korean-ua batch input.txt -o output.jsonl

For a human-readable text-only output:

    korean-ua batch input.txt -o output.txt

Choose Narrow for the entire batch with --ipa-level narrow; --morphology-mode soft is also available for both Native and Narrow.

## CSV batch

Input:

    text
    한국어
    서울

Command:

    korean-ua batch input.csv -o output.csv --column text --ipa-level narrow

The output preserves input columns and appends ukrainian_orthography, ipa, analysis_status, and result_json.

## Excel batch

    korean-ua batch input.xlsx -o output.xlsx --column text --sheet Sheet1 --ipa-level narrow

If --sheet is omitted, the first worksheet is used. Legacy .xls is deliberately rejected; use modern .xlsx.

## JSON API

Run:

    uvicorn korean_ukrainian.api:app --host 127.0.0.1 --port 8000

Health:

    curl http://127.0.0.1:8000/health

Native Broad (the backward-compatible default):

    curl -X POST http://127.0.0.1:8000/v1/analyze -H "Content-Type: application/json" -d "{\"text\":\"한국어\",\"mode\":\"transliterate\",\"ipa_level\":\"broad\"}"

Narrow v36:

    curl -X POST http://127.0.0.1:8000/v1/analyze -H "Content-Type: application/json" -d "{\"text\":\"읽고\",\"mode\":\"transliterate\",\"ipa_level\":\"narrow\"}"

Narrow Soft:

    curl -X POST http://127.0.0.1:8000/v1/analyze -H "Content-Type: application/json" -d "{\"text\":\"긁고\",\"mode\":\"transliterate\",\"ipa_level\":\"narrow\",\"morphology_mode\":\"soft\"}"

The response preserves the research layers: Korean orthography/decomposition, phonology, rule trace, selected IPA profile, Ukrainian candidates, target status and sources.

## API contract

Request fields:

- text: required non-empty Korean input.
- mode: transliterate (default) or decompose.
- pronunciation_engine: native (default) or the separate g2pk provider.
- ipa_level: broad (default) or narrow (Narrow v36); available with pronunciation_engine=native.
- morphology_mode: strict (default) or soft; available with the Native pipeline and shared by both IPA profiles.
- descriptive_pronunciation: g2pK-only option.

The API request model publishes ipa_level in its JSON schema. Existing clients that omit it continue to receive Native Broad. g2pK does not accept Narrow or Soft Native-profile options. decompose uses the same structural Hangul analyzer for both IPA profile selections; no pronunciation profile is applied to decomposition.

Response for transliterate is the same structured object returned by transliterate_korean(); it is not reduced to a single opaque string.

The API intentionally has no authentication, rate limiting, persistence, or public deployment configuration. It is a local reference API. Add those controls before exposing it to the internet.
