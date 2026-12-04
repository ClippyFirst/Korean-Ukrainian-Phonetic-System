#!/usr/bin/env python3
"""Layer-matched, one-result Korean surface-phonemic IPA scoring."""
from __future__ import annotations
import json
import unicodedata
from pathlib import Path
from typing import Any, Iterable

PHONEMIC_PROFILE_ID = "korean-surface-phonemic-ipa-v1"
PHONEMIC_PROFILE_VERSION = 1
_PROFILE_PATH = Path(__file__).resolve().parents[1] / "data" / "korean" / "ipa" / "surface-phonemic-ipa-profile-v1.json"


def load_phonemic_profile(path: Path = _PROFILE_PATH) -> dict[str, Any]:
    profile = json.loads(path.read_text(encoding="utf-8"))
    validate_phonemic_profile(profile)
    return profile


def validate_phonemic_profile(profile: dict[str, Any]) -> None:
    if not isinstance(profile, dict):
        raise ValueError("phonemic profile must be an object")
    if profile.get("schema_version") != 1:
        raise ValueError("unsupported phonemic profile schema")
    if profile.get("profile_id") != PHONEMIC_PROFILE_ID:
        raise ValueError("unexpected phonemic profile ID")
    if profile.get("version") != PHONEMIC_PROFILE_VERSION:
        raise ValueError("unsupported phonemic profile version")
    if profile.get("reference_level") != "phonemic":
        raise ValueError("reference profile level must be phonemic")
    normalization = profile.get("normalization")
    if not isinstance(normalization, dict) or normalization.get("id") != "unicode-nfc-exact-v1":
        raise ValueError("unsupported phonemic normalization contract")
    if normalization.get("lossy_operations") != []:
        raise ValueError("phonemic normalization must not contain lossy operations")


def _normalize_exact(value: str) -> str:
    """NFC only; preserve all internal separators and phonemic distinctions."""
    return unicodedata.normalize("NFC", value.strip())


def score_surface_phonemic_rows(rows: Iterable[dict[str, Any]], *, profile: dict[str, Any] | None = None) -> dict[str, Any]:
    selected_profile = profile if profile is not None else load_phonemic_profile()
    validate_phonemic_profile(selected_profile)
    seen: set[str] = set()
    eligible = scored = unresolved = excluded = exact = 0
    for index, row in enumerate(rows):
        if not isinstance(row, dict):
            raise ValueError(f"row {index} must be an object")
        row_id = row.get("id")
        if not isinstance(row_id, str) or not row_id.strip():
            raise ValueError(f"row {index} has no non-empty id")
        if row_id in seen:
            raise ValueError(f"duplicate row id: {row_id}")
        seen.add(row_id)
        status = row.get("status")
        if status not in {"resolved", "unresolved", "excluded"}:
            raise ValueError(f"unsupported row status: {status!r}")
        if status == "excluded":
            excluded += 1
            continue
        reference = row.get("reference")
        if not isinstance(reference, str) or not reference.strip():
            raise ValueError(f"row {row_id} has no reference")
        if row.get("reference_profile_id") != selected_profile["profile_id"]:
            raise ValueError(f"row {row_id} reference profile does not match phonemic profile")
        eligible += 1
        if status == "unresolved":
            if row.get("prediction") not in (None, ""):
                raise ValueError(f"row {row_id} unresolved row must not carry a prediction")
            unresolved += 1
            continue
        prediction = row.get("prediction")
        if not isinstance(prediction, str) or not prediction.strip():
            raise ValueError(f"row {row_id} requires a single prediction")
        prediction_profile_id = row.get("prediction_profile_id", selected_profile["profile_id"])
        if prediction_profile_id != selected_profile["profile_id"]:
            raise ValueError(f"row {row_id} prediction profile does not match phonemic profile")
        scored += 1
        if _normalize_exact(prediction) == _normalize_exact(reference):
            exact += 1
    return {
        "metric": "surface_phonemic_exact",
        "profile_id": selected_profile["profile_id"],
        "profile_version": selected_profile["version"],
        "normalization_profile_id": selected_profile["normalization"]["id"],
        "eligible_count": eligible,
        "scored_count": scored,
        "denominator": scored,
        "exact_matches": exact,
        "surface_phonemic_exact": exact / scored if scored else None,
        "unresolved_count": unresolved,
        "unresolved_rate": unresolved / eligible if eligible else None,
        "excluded_count": excluded,
        "prediction_cardinality": "one",
    }


def main() -> int:
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input_json", type=Path, help="JSON array of aligned phonemic rows")
    parser.add_argument("--output", type=Path, help="Optional report JSON path")
    args = parser.parse_args()
    rows = json.loads(args.input_json.read_text(encoding="utf-8"))
    report = score_surface_phonemic_rows(rows)
    serialized = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    if args.output:
        args.output.write_text(serialized, encoding="utf-8")
    else:
        print(serialized, end="")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
