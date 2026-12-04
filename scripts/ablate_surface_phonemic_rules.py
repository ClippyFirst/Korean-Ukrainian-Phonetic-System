#!/usr/bin/env python3
"""Run one-rule and predeclared interaction ablations on train/dev only."""
from __future__ import annotations
import argparse
import json
from pathlib import Path
from phonemic_eval_common import run_rule_ablation


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input_json", type=Path, help="Aligned train/dev JSON rows")
    parser.add_argument("--interactions", type=Path, help="JSON array of rule-ID arrays")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    rows = json.loads(args.input_json.read_text(encoding="utf-8"))
    interactions = json.loads(args.interactions.read_text(encoding="utf-8")) if args.interactions else []
    report = run_rule_ablation(rows, interaction_sets=interactions)
    payload = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    if args.output:
        args.output.write_text(payload, encoding="utf-8")
    else:
        print(payload, end="")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
