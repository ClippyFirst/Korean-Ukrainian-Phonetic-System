#!/usr/bin/env python3
"""Score a frozen test/holdout once; emit aggregate metrics only."""
from __future__ import annotations
import argparse
import hashlib
import json
from pathlib import Path

from phonemic_eval_common import score_frozen_surface_phonemic_holdout


def sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("rows_json", type=Path, help="Frozen test/holdout rows as a JSON array")
    parser.add_argument("--manifest", required=True, type=Path, help="Signed-off freeze manifest JSON")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()

    root = Path(__file__).resolve().parents[1]
    manifest = json.loads(args.manifest.read_text(encoding="utf-8"))
    rows = json.loads(args.rows_json.read_text(encoding="utf-8"))
    paths = {
        "rules": root / "src/korean_ukrainian/rules.py",
        "phonemic_ir": root / "src/korean_ukrainian/phonemic_ir.py",
        "phonemic_morphology": root / "src/korean_ukrainian/phonemic_morphology.py",
        "morphology_rule_licenses": root / "src/korean_ukrainian/morphology_rule_licenses.py",
        "surface_phonemic": root / "src/korean_ukrainian/surface_phonemic.py",
        "pipeline": root / "src/korean_ukrainian/pipeline.py",
        "phonology": root / "src/korean_ukrainian/phonology.py",
        "ipa": root / "src/korean_ukrainian/ipa.py",
        "hangul": root / "src/korean_ukrainian/hangul.py",
        "browser_phonemic": root / "src/app/phonemic_ipa.js",
        "browser_rules": root / "src/app/engine_rules_ctx.js",
        "browser_shared": root / "src/app/engine_shared.js",
        "profile": root / "data/korean/ipa/surface-phonemic-ipa-profile-v1.json",
        "evaluator": root / "scripts/phonemic_eval_common.py",
        "holdout_scorer": root / "scripts/score_frozen_surface_phonemic_holdout.py",
        "dataset_split": args.rows_json,
    }
    actual_hashes = {name: sha256_file(path) for name, path in paths.items()}
    report = score_frozen_surface_phonemic_holdout(
        rows, manifest=manifest, actual_component_hashes=actual_hashes
    )
    payload = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    if args.output:
        args.output.write_text(payload, encoding="utf-8")
    else:
        print(payload, end="")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
