from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "benchmark_native_vs_g2pk_ko.py"
sys.path.insert(0, str(SCRIPT.parent))
SPEC = importlib.util.spec_from_file_location("benchmark_native_vs_g2pk_ko", SCRIPT)
assert SPEC is not None and SPEC.loader is not None
MODULE = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MODULE)


def test_paired_native_vs_g2pk_scoring_removes_dots_only_from_native():
    native = MODULE._score_prediction("k.a", "ka", "clippyfirst_native")
    g2pk = MODULE._score_prediction("k.a", "ka", "g2pk_0_9_4")

    assert native["normalized_predicted"] == "ka"
    assert native["exact"] is True
    assert g2pk["normalized_predicted"] == "k.a"
    assert g2pk["exact"] is False


def test_paired_external_default_preserves_prediction_and_gold_dot_positions():
    external = MODULE._score_prediction("ka", "k.a")
    assert external["normalized_predicted"] == "ka"
    assert external["exact"] is False

    aligned = MODULE._score_prediction("k.a", "k.a")
    assert aligned["normalized_predicted"] == "k.a"
    assert aligned["exact"] is True

    native_against_dotted_gold = MODULE._score_prediction("ka", "k.a", "clippyfirst_native")
    assert native_against_dotted_gold["exact"] is False


def test_paired_scoring_removes_selected_diacritics_from_predictions_not_gold():
    prediction_mark = MODULE._score_prediction("a̠", "a", "clippyfirst_native")
    assert prediction_mark["normalized_predicted"] == "a"
    assert prediction_mark["exact"] is True

    tie_prediction = MODULE._score_prediction("t͡ɕ", "tɕ", "clippyfirst_native")
    assert tie_prediction["exact"] is True

    gold_tie = MODULE._score_prediction("tɕ", "t͡ɕ", "clippyfirst_native")
    assert gold_tie["exact"] is False
    assert gold_tie["closest_normalized_gold"] == "t͡ɕ"

    gold_mark = MODULE._score_prediction("a", "a̠", "clippyfirst_native")
    assert gold_mark["normalized_predicted"] == "a"
    assert gold_mark["exact"] is False
    assert gold_mark["closest_normalized_gold"] == "a̠"
