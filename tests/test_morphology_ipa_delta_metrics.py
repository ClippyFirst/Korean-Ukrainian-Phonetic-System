"""Metric contract tests for Soft output availability versus source-resolved IPA accuracy."""

from __future__ import annotations

import sys
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[1] / "scripts"
if str(SCRIPTS) not in sys.path:
    sys.path.insert(0, str(SCRIPTS))

from benchmark_morphology_ipa_delta import (  # noqa: E402
    _availability_metrics,
    _is_source_resolved_prediction,
)


def test_heuristic_soft_output_counts_for_availability_not_accuracy():
    predictions = [
        {"ipa": "a", "unresolved": False, "heuristic_rules": []},
        {"ipa": "b", "unresolved": False, "heuristic_rules": [{"rule_id": "R002"}]},
        {"ipa": "c", "unresolved": True, "heuristic_rules": []},
        None,
    ]

    metrics = _availability_metrics(predictions, attempted=4)

    assert metrics == {
        "attempted_occurrences": 4,
        "output_available_occurrences": 2,
        "output_availability_rate": 0.5,
        "source_resolved_scored_occurrences": 1,
        "heuristic_output_occurrences": 1,
        "unresolved_occurrences": 1,
        "output_unavailable_occurrences": 2,
    }
    assert _is_source_resolved_prediction(predictions[0])
    assert not _is_source_resolved_prediction(predictions[1])
    assert not _is_source_resolved_prediction(predictions[2])
    assert not _is_source_resolved_prediction(predictions[3])
