#!/usr/bin/env python3
"""Audit SIGMORPHON Korean length lineage and exact optional first-syllable notation.

This is a provenance diagnostic, not a scoring normalizer or an engine rule.
It checks all 183 length-marked test rows against pinned WikiPron, the 39-word
optional ɘ(ː) subset, and 11 exact Wiktionary headword revisions whose first-
syllable [V(ː)] notation is optional across several vowel qualities.
"""
from __future__ import annotations

import argparse
import json
import unicodedata
from pathlib import Path
from typing import Iterable

SIGMORPHON_COMMIT = "821bcdece5a47820872215969f275004b0abe80c"
WIKIPRON_COMMIT = "eedd3facdc121110d087e55cda936be16bbd5166"
EXPECTED_WORDS = (
    "건물", "건축학", "검증", "경마", "경상북도", "경찰관", "권총", "널빤지",
    "면역", "명령", "명명", "벌이다", "범어", "변화하다", "별자리", "서사시",
    "서식지", "섣달", "성감", "성자", "성체", "성탄절", "어른", "어학",
    "연골", "연예인", "연출", "염세관", "영원", "영원하다", "전당포", "전략",
    "전사", "전어", "전철", "정리하다", "정석", "처녀성", "천식",
)
OPTIONAL_FIRST_SYLLABLE_LENGTH_WORDS = {
    "반주": {"vowel": "a̠", "wiktionary_revision": "44668468"},
    "사실상": {"vowel": "a̠", "wiktionary_revision": "89967057"},
    "산과": {"vowel": "a̠", "wiktionary_revision": "61308985"},
    "구전": {"vowel": "u", "wiktionary_revision": "61139673"},
    "모국어": {"vowel": "o̞", "wiktionary_revision": "66053723"},
    "비번": {"vowel": "i", "wiktionary_revision": "68847896"},
    "굶다": {"vowel": "u", "wiktionary_revision": "83384181"},
    "보장": {"vowel": "o̞", "wiktionary_revision": "44256751"},
    "미신": {"vowel": "i", "wiktionary_revision": "62195431"},
    "곰쥐": {"vowel": "o̞", "wiktionary_revision": "81884582"},
    "문의": {"vowel": "u", "wiktionary_revision": "66073146"},
    "개장": {"vowel": "ɛ", "narrow_vowel": "ɛ̝", "wiktionary_revision": "61829025"},
    "깨다": {"vowel": "ɛ", "narrow_vowel": "ɛ̝", "wiktionary_revision": "62230018"},
}
PARENTHESIS_POLICY = (
    "WikiPron default scraping removes parentheses but retains their contents; "
    "optional Wiktionary first-syllable [V(ː)] is therefore serialized with the long form. "
    "The separately audited 39-word ɘ(ː) subset remains a distinct quality convention. The two additional 2021 Wiktionary entries 개장 and 깨다 are included; the Busan-specific 바닥 variant is excluded from the Standard Seoul set."
)


def _read_tsv(path: Path, *, reject_duplicate_words: bool) -> dict[str, list[str]]:
    rows: dict[str, list[str]] = {}
    for line_number, raw in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
        if not raw.strip():
            continue
        fields = raw.split("\t")
        if len(fields) != 2:
            raise ValueError(f"{path}:{line_number}: expected exactly two TSV fields")
        word = unicodedata.normalize("NFC", fields[0].strip())
        phones = "".join(fields[1].split())
        if not word or not phones:
            raise ValueError(f"{path}:{line_number}: blank word or phone sequence")
        if reject_duplicate_words and word in rows:
            raise ValueError(f"{path}:{line_number}: duplicate word {word!r}")
        rows.setdefault(word, []).append(phones)
    return rows


def _first_vowel_segment(phones: str) -> tuple[str | None, bool]:
    vowel_bases = frozenset("aeiouʌɘɛøæɯɨɐɑɒɜɤɞɵʉyɪʊɚɝ")
    chars = list(phones)
    for index, char in enumerate(chars):
        if char not in vowel_bases:
            continue
        end = index + 1
        while end < len(chars) and unicodedata.combining(chars[end]):
            end += 1
        return "".join(chars[index:end]), end < len(chars) and chars[end] == "ː"
    return None, False


def audit(
    sigmorphon_path: Path,
    wikipron_path: Path,
    *,
    expected_words: Iterable[str] = EXPECTED_WORDS,
    expected_sig_rows: int | None = 1000,
    expected_length_rows: int | None = 183,
    expected_optional_first_syllable_length_words: dict[str, dict[str, str]] | None = None,
) -> dict:
    sig = _read_tsv(sigmorphon_path, reject_duplicate_words=True)
    wiki = _read_tsv(wikipron_path, reject_duplicate_words=False)
    expected = {unicodedata.normalize("NFC", word) for word in expected_words}
    if not expected:
        raise ValueError("expected word set must not be empty")
    if expected_sig_rows is not None and len(sig) != expected_sig_rows:
        raise ValueError(f"SIGMORPHON row-count drift: expected {expected_sig_rows}, found {len(sig)}")

    length_rows = {
        word: phones[0]
        for word, phones in sig.items()
        if any("ː" in value for value in phones)
    }
    if expected_length_rows is not None and len(length_rows) != expected_length_rows:
        raise ValueError(
            f"SIGMORPHON length-row count drift: expected {expected_length_rows}, "
            f"found {len(length_rows)}"
        )
    unmatched_length_words = []
    if expected_length_rows is not None:
        unmatched_length_words = sorted(
            word for word, phones in length_rows.items()
            if phones not in wiki.get(word, [])
        )
        if unmatched_length_words:
            raise ValueError(
                "SIGMORPHON length-marked rows missing exact pinned WikiPron matches: "
                + ", ".join(unmatched_length_words)
            )

    observed = {word for word, phones in sig.items() if any("ɘː" in value for value in phones)}
    if observed != expected:
        missing = sorted(expected - observed)
        unexpected = sorted(observed - expected)
        raise ValueError(f"ɘː word-set drift; missing={missing}; unexpected={unexpected}")

    for word in sorted(expected):
        sig_phones = sig[word]
        wiki_phones = wiki.get(word, [])
        if len(sig_phones) != 1:
            raise ValueError(f"{word}: expected one SIGMORPHON phone sequence, found {len(sig_phones)}")
        if not wiki_phones:
            raise ValueError(f"{word}: missing from pinned WikiPron Korean narrow TSV")
        if len(set(wiki_phones)) != 1:
            raise ValueError(f"{word}: expected one unique WikiPron pronunciation, found {len(set(wiki_phones))}")
        if sig_phones[0] != wiki_phones[0]:
            raise ValueError(
                f"{word}: SIGMORPHON/WikiPron phone mismatch: "
                f"{sig_phones[0]!r} != {wiki_phones[0]!r}"
            )

    if expected_optional_first_syllable_length_words is None:
        optional_expected = OPTIONAL_FIRST_SYLLABLE_LENGTH_WORDS if expected_sig_rows is not None else {}
    else:
        optional_expected = expected_optional_first_syllable_length_words
    optional_details = {}
    for word, spec in optional_expected.items():
        if word not in sig:
            raise ValueError(f"{word}: missing from pinned SIGMORPHON Korean test TSV")
        wiki_phones = wiki.get(word, [])
        matched_ipa = None
        for phones in sig[word]:
            first_vowel, has_length = _first_vowel_segment(phones)
            if first_vowel == spec["vowel"] and has_length and phones in wiki_phones:
                matched_ipa = phones
                break
        if matched_ipa is None:
            raise ValueError(
                f"{word}: no exact SIGMORPHON/WikiPron match with optional first-syllable "
                f"[{spec['vowel']}(ː)] evidence"
            )
        optional_details[word] = {
            "vowel": spec["vowel"],
            "wiktionary_revision": spec["wiktionary_revision"],
            "sigmorphon_wikipron_ipa": matched_ipa,
        }

    return {
        "status": "PASS",
        "diagnostic": "wikipron_optional_first_syllable_length_provenance",
        "sigmorphon_commit": SIGMORPHON_COMMIT,
        "sigmorphon_rows": len(sig),
        "wikipron_commit": WIKIPRON_COMMIT,
        "wikipron_rows": sum(len(values) for values in wiki.values()),
        "expected_optional_length_rows": len(expected),
        "matched_wikipron_rows": len(expected),
        "wikipron_length_lineage": {
            "sigmorphon_length_marked_rows": len(length_rows),
            "exact_wikipron_matches": len(length_rows) - len(unmatched_length_words),
            "unmatched_words": unmatched_length_words,
            "interpretation": (
                "All length-bearing SIGMORPHON IPA strings are reproduced in the pinned WikiPron TSV. "
                "This establishes source lineage only; it does not prove that every length mark is "
                "obligatory or that every corresponding Wiktionary entry used optional parentheses."
            ),
        },
        "words": sorted(expected),
        "optional_first_syllable_length": {
            "count": len(optional_expected),
            "words": sorted(optional_expected),
            "details": optional_details,
            "interpretation": (
                "Exact headword-level Wiktionary optional [V(ː)] notation is verified for these 13 "
                "SIGMORPHON tokens; the corresponding long IPA is present verbatim in pinned WikiPron. "
                "This is a reference-serialization candidate, not evidence of obligatory contemporary "
                "Seoul vowel length."
            ),
        },
        "parenthesis_policy": PARENTHESIS_POLICY,
        "interpretation": (
            "Source extraction artifact; do not infer obligatory lexical length from these 39 rows or "
            "the additional 11 optional first-syllable entries. No benchmark gold normalization or "
            "generic engine rule is applied. The ɘ versus ʌ quality difference is separate."
        ),
        "attribution": "WikiPron-derived data: CC BY-SA 3.0; Wiktionary headword revisions: CC BY-SA 4.0.",
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sigmorphon", required=True, type=Path)
    parser.add_argument("--wikipron", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    args = parser.parse_args()
    report = audit(args.sigmorphon, args.wikipron)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Verified {report['matched_wikipron_rows']}/{report['expected_optional_length_rows']} SIGMORPHON ɘː rows against pinned WikiPron.")
    print(f"Verified {report['optional_first_syllable_length']['count']} exact optional first-syllable length headwords against pinned SIGMORPHON/WikiPron.")
    print(
        "Verified "
        f"{report['wikipron_length_lineage']['exact_wikipron_matches']}/"
        f"{report['wikipron_length_lineage']['sigmorphon_length_marked_rows']} "
        "length-marked SIGMORPHON rows against pinned WikiPron."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
