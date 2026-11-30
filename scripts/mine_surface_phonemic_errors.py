#!/usr/bin/env python3
"""Mine train/dev surface-phonemic errors and contrastive controls."""
from __future__ import annotations
import argparse
import json
from pathlib import Path
from phonemic_eval_common import evaluate_surface_phonemic_rows, mine_error_clusters


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input_json", type=Path, help="Aligned train/dev JSON rows")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    rows = json.loads(args.input_json.read_text(encoding="utf-8"))
    report = evaluate_surface_phonemic_rows(rows)
    report["mining"] = mine_error_clusters(report["rows"])
    payload = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    if args.output:
        args.output.write_text(payload, encoding="utf-8")
    else:
        print(payload, end="")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
