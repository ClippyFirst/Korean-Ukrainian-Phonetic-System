#!/usr/bin/env python3
"""Audit SIGMORPHON Korean length-mark lineage and the 39 optional ɘ(ː) rows.

This is a provenance diagnostic, not a scoring normalizer or an engine rule.
It checks all 183 length-marked test rows against pinned WikiPron, then checks
optional Wiktionary ɘ(ː) notation for the independently reviewed 39-word subset.
The source-derived word list is attributed under CC BY-SA 3.0.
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
PARENTHESIS_POLICY = (
    "WikiPron default scraping removes parentheses but retains their contents; "
    "optional Wiktionary ɘ(ː) is therefore serialized as ɘː."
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


def audit(
    sigmorphon_path: Path,
    wikipron_path: Path,
    *,
    expected_words: Iterable[str] = EXPECTED_WORDS,
    expected_sig_rows: int | None = 1000,
    expected_length_rows: int | None = 183,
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
        "parenthesis_policy": PARENTHESIS_POLICY,
        "interpretation": (
            "Source extraction artifact; do not infer obligatory lexical length from these 39 rows. "
            "No benchmark gold normalization or generic engine rule is applied. "
            "The ɘ versus ʌ quality difference is separate."
        ),
        "attribution": "WikiPron / Wiktionary-derived word list; CC BY-SA 3.0.",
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
    print(
        "Verified "
        f"{report['wikipron_length_lineage']['exact_wikipron_matches']}/"
        f"{report['wikipron_length_lineage']['sigmorphon_length_marked_rows']} "
        "length-marked SIGMORPHON rows against pinned WikiPron."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
