from __future__ import annotations

import pytest

from scripts.benchmark_surface_phonemic_ko import (
    PHONEMIC_PROFILE_ID,
    score_surface_phonemic_rows,
)


def _row(row_id, reference, prediction, *, status="resolved", reference_profile=None):
    return {
        "id": row_id,
        "reference": reference,
        "prediction": prediction,
        "status": status,
        "reference_profile_id": reference_profile or PHONEMIC_PROFILE_ID,
    }


def test_surface_phonemic_exact_is_one_result_score_with_explicit_denominators():
    report = score_surface_phonemic_rows([
        _row("exact", "kʰa", "kʰa"),
        _row("mismatch", "ka", "kʰa"),
        _row("abstained", "ta", None, status="unresolved"),
    ])

    assert report["profile_id"] == PHONEMIC_PROFILE_ID
    assert report["eligible_count"] == 3
    assert report["scored_count"] == 2
    assert report["denominator"] == 2
    assert report["exact_matches"] == 1
    assert report["surface_phonemic_exact"] == 0.5
    assert report["unresolved_count"] == 1
    assert report["unresolved_rate"] == pytest.approx(1 / 3)


def test_surface_phonemic_exact_does_not_accept_candidate_sets_as_predictions():
    with pytest.raises(ValueError, match="single prediction"):
        score_surface_phonemic_rows([
            _row("set-valued", "ka", ["ka", "kʰa"]),
        ])


def test_surface_phonemic_exact_rejects_mismatched_reference_profile():
    with pytest.raises(ValueError, match="reference profile"):
        score_surface_phonemic_rows([
            _row("wrong-profile", "ka", "ka", reference_profile="korean-narrow-ipa-v1"),
        ])


def test_surface_phonemic_exact_rejects_duplicate_ids_and_unknown_status():
    with pytest.raises(ValueError, match="duplicate row id"):
        score_surface_phonemic_rows([
            _row("duplicate", "ka", "ka"),
            _row("duplicate", "ta", "ta"),
        ])
    with pytest.raises(ValueError, match="unsupported row status"):
        score_surface_phonemic_rows([
            _row("unknown-status", "ka", "ka", status="maybe"),
        ])


def test_surface_phonemic_exact_preserves_phonemic_distinctions():
    report = score_surface_phonemic_rows([
        _row("aspiration", "kʰa", "ka"),
        _row("fortis", "k͈a", "ka"),
        _row("affricate-tie", "t͡ɕa", "tɕa"),
    ])

    assert report["exact_matches"] == 0
    assert report["surface_phonemic_exact"] == 0.0


def test_gold_row_schema_requires_source_license_split_and_convention_provenance():
    import json
    from pathlib import Path

    schema_path = (
        Path(__file__).parents[1]
        / "data" / "korean" / "ipa"
        / "surface-phonemic-gold-row-v1.schema.json"
    )
    schema = json.loads(schema_path.read_text(encoding="utf-8"))
    required = set(schema["required"])

    assert {
        "id", "input", "reference", "reference_profile_id",
        "reference_level", "split", "source_id", "source_url",
        "source_license", "reference_convention_id",
        "adjudication_status", "annotator_id",
    }.issubset(required)
    assert schema["properties"]["reference_profile_id"]["const"] == "korean-surface-phonemic-ipa-v1"
    assert schema["properties"]["reference_level"]["const"] == "phonemic"
    assert schema["properties"]["split"]["enum"] == ["train", "dev", "test", "holdout"]


def test_freeze_manifest_schema_requires_hashes_and_review_ids():
    import json
    from pathlib import Path

    path = (
        Path(__file__).parents[1]
        / "data" / "korean" / "ipa"
        / "surface-phonemic-freeze-manifest-v1.schema.json"
    )
    schema = json.loads(path.read_text(encoding="utf-8"))
    required = set(schema["required"])
    assert {
        "frozen", "freeze_record_id", "frozen_at",
        "convention_review_id", "source_licensing_review_id",
        "profile_id", "evaluation_split", "component_sha256",
    }.issubset(required)
    hashes = schema["properties"]["component_sha256"]["required"]
    assert set(hashes) == {
        "rules", "phonemic_ir", "phonemic_morphology", "morphology_rule_licenses", "surface_phonemic", "pipeline", "phonology", "ipa", "hangul", "browser_phonemic", "browser_rules", "browser_shared", "profile", "evaluator", "holdout_scorer", "dataset_split"
    }
