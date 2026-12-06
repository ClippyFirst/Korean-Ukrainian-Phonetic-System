#!/usr/bin/env python3
"""Convert the pinned SIGMORPHON 2021 Korean test TSV to benchmark-driver JSON.

The pinned repository copy of kor_test.tsv contains paired word/IPA rows, even
though the SIGMORPHON README describes the shared-task test input as word-only.
This provenance/schema discrepancy is retained as a benchmark limitation: use
only this exact pinned public file, do not call the score a shared-task leaderboard
reproduction, and do not merge train/dev. The data is CC BY-SA 3.0 (Wiktionary).


The Korean IPA column has a WikiPron/Wiktionary lineage. The pinned WikiPron
snapshot used for the source audit (commit eedd3facdc121110d087e55cda936be16bbd5166)
documents that its default scrape removes parentheses while retaining their
contents. In the 39 SIGMORPHON rows containing ɘː, the corresponding Wiktionary
entries use optional ɘ(ː) notation. The converter preserves the original source string as the primary reference.
For exactly 50 individually audited headwords, it adds a second accepted
reference with the optional first-syllable length mark absent. It does not
generalize length optionality to other words or rewrite the primary gold.
"""

from __future__ import annotations

import argparse
import json
import unicodedata
from pathlib import Path

EXPECTED_ROWS = 1000


def _remove_first_vowel_length(phones: str, expected_vowel: str) -> str | None:
    vowel_bases = frozenset("aeiouʌɘɛøæɯɨɐɑɒɜɤɞɵʉyɪʊ")
    chars = list(phones)
    for index, char in enumerate(chars):
        if char not in vowel_bases:
            continue
        end = index + 1
        while end < len(chars) and unicodedata.combining(chars[end]):
            end += 1
        first_vowel = "".join(chars[index:end])
        if first_vowel != expected_vowel:
            return None
        if end < len(chars) and chars[end] == "ː":
            return "".join(chars[:end] + chars[end + 1:])
        return None
    return None


def _audited_optional_length_words(audit: dict[str, object] | None) -> dict[str, str]:
    if audit is None:
        return {}
    if audit.get("status") != "PASS":
        raise ValueError("SIGMORPHON optional-length audit must have PASS status")
    if audit.get("sigmorphon_commit") != "821bcdece5a47820872215969f275004b0abe80c":
        raise ValueError("SIGMORPHON optional-length audit does not match the pinned test source")
    if audit.get("wikipron_commit") != "eedd3facdc121110d087e55cda936be16bbd5166":
        raise ValueError("SIGMORPHON optional-length audit does not match the pinned WikiPron source")
    base_words = audit.get("words")
    optional = audit.get("optional_first_syllable_length")
    if not isinstance(base_words, list) or not isinstance(optional, dict):
        raise ValueError("SIGMORPHON optional-length audit lacks its verified word inventories")
    optional_words = optional.get("words")
    details = optional.get("details")
    if not isinstance(optional_words, list) or not isinstance(details, dict):
        raise ValueError("SIGMORPHON optional-length audit lacks optional first-syllable details")
    words = {unicodedata.normalize("NFC", str(word)) for word in [*base_words, *optional_words]}
    if len(base_words) != 39 or len(optional_words) != 11 or len(words) != 50 or len(details) != 11:
        raise ValueError("SIGMORPHON optional-length evidence must contain exactly 39 + 11 distinct words and 11 reviewed details")
    expected_vowels = {unicodedata.normalize("NFC", str(word)): "ɘ" for word in base_words}
    for word in optional_words:
        normalized = unicodedata.normalize("NFC", str(word))
        detail = details.get(normalized)
        if not isinstance(detail, dict) or not isinstance(detail.get("vowel"), str):
            raise ValueError(f"{normalized}: optional-length audit is missing its reviewed vowel")
        expected_vowels[normalized] = detail["vowel"]
    return expected_vowels


def convert(
    path: Path,
    expected_rows: int = EXPECTED_ROWS,
    optional_length_audit: dict[str, object] | None = None,
) -> list[dict[str, object]]:
    optional_words = _audited_optional_length_words(optional_length_audit)
    rows: list[dict[str, object]] = []
    seen: set[str] = set()
    for line_no, raw in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if not raw.strip():
            continue
        fields = raw.split("\t")
        if len(fields) != 2:
            raise ValueError(f"line {line_no}: expected exactly 2 TSV fields, got {len(fields)}")
        word = unicodedata.normalize("NFC", fields[0].strip())
        phones = fields[1].split()
        if not word or not phones:
            raise ValueError(f"line {line_no}: empty word or phone sequence")
        if word in seen:
            raise ValueError(f"line {line_no}: duplicate word in official test split: {word!r}")
        seen.add(word)
        # Keep the source's tokenized phone sequence and use a no-space IPA
        # representation only because the shared scorer compares normalized
        # strings and removes whitespace. Never infer IPA from the word.
        gold = "".join(phones)
        accepted_references = [gold]
        source_alternatives: list[dict[str, str]] = []
        if word in optional_words:
            short_variant = _remove_first_vowel_length(gold, optional_words[word])
            if not short_variant or short_variant == gold:
                raise ValueError(f"{word}: audited optional first-syllable length has no removable first-vowel ː")
            accepted_references.append(short_variant)
            source_alternatives.append({
                "ipa": short_variant,
                "kind": "optional_first_syllable_length",
                "evidence": "pinned WikiPron lineage plus exact Wiktionary optional [V(ː)] headword audit",
            })
        rows.append({
            "id": f"sigmorphon-kor-test-{line_no:04d}",
            "lang": "ko",
            "split": "test",
            "text": word,
            "canonical": word,
            "phonemes": gold,
            "tokens": [{
                "canonical": word,
                "phoneme": ", ".join(accepted_references),
                "primary_phoneme": gold,
                "reference_alternatives": source_alternatives,
            }],
        })
    if expected_rows and len(rows) != expected_rows:
        raise ValueError(f"row-count drift: expected {expected_rows}, found {len(rows)}")
    if len({row["id"] for row in rows}) != len(rows):
        raise ValueError("duplicate synthetic row IDs")
    return rows


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, type=Path, help="pinned SIGMORPHON kor_test.tsv")
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--expected-rows", type=int, default=EXPECTED_ROWS)
    parser.add_argument("--optional-length-audit", type=Path,
                        help="PASS JSON from audit_sigmorphon_wikipron_optional_length.py")
    args = parser.parse_args()
    audit = json.loads(args.optional_length_audit.read_text(encoding="utf-8")) if args.optional_length_audit else None
    rows = convert(args.input, args.expected_rows, audit)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    alternatives = sum(bool(row["tokens"][0]["reference_alternatives"]) for row in rows)
    print(f"Converted SIGMORPHON Korean test TSV: {len(rows)} rows; {alternatives} source-audited optional-length reference sets; no training/dev data read")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
