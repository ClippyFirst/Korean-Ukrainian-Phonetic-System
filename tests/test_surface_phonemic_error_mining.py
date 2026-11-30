import pytest

from scripts.phonemic_eval_common import (
    evaluate_surface_phonemic_rows,
    mine_error_clusters,
    phoneme_tokens,
    run_rule_ablation,
    score_frozen_surface_phonemic_holdout,
)


def _row(row_id, text, reference, split="dev"):
    return {
        "id": row_id,
        "input": text,
        "reference": reference,
        "reference_profile_id": "korean-surface-phonemic-ipa-v1",
        "split": split,
        "reference_level": "phonemic",
        "source_id": "project-fixture:surface-phonemic-parity-v1",
        "source_url": "https://github.com/ClippyFirst/Korean-Ukrainian-Phonetic-System",
        "source_license": "project-fixture-not-for-redistribution",
        "reference_convention_id": "korean-surface-phonemic-ipa-v1",
        "adjudication_status": "project_fixture",
        "annotator_id": "project-test-fixture",
    }


def test_phoneme_tokenizer_keeps_multigraphs_and_length_as_one_phoneme():
    assert phoneme_tokens("kʰa.tɕ͈i juː") == ["kʰ", "a", "tɕ͈", "i", "juː"]


def test_evaluator_reports_one_result_exact_per_cer_and_unresolved_separately():
    rows = [
        _row("correct", "국민", "kuŋ.min"),
        _row("wrong", "국밥", "kuk.pap"),
        _row("withheld", "굳이", "ku.dʑi"),
        _row("ambiguous", "외", "ø"),
    ]
    report = evaluate_surface_phonemic_rows(rows)

    assert report["metric"] == "surface_phonemic_exact"
    assert report["scored_count"] == 2
    assert report["exact_matches"] == 1
    assert report["unresolved_count"] == 1
    assert report["ambiguous_count"] == 1
    assert report["prediction_cardinality"] == "one"
    assert report["phoneme_error_rate"] is not None
    assert report["character_error_rate"] is not None


def test_evaluator_refuses_holdout_data_for_rule_discovery():
    with pytest.raises(ValueError, match="train/dev only"):
        evaluate_surface_phonemic_rows([_row("holdout", "국민", "kuŋ.min", "holdout")])


def test_evaluator_rejects_reference_profile_mismatch():
    row = _row("mismatch", "국민", "kuŋ.min")
    row["reference_profile_id"] = "narrow-phonetic"
    with pytest.raises(ValueError, match="profile"):
        evaluate_surface_phonemic_rows([row])


def test_error_mining_groups_rule_and_phoneme_disagreements_with_controls():
    rows = [
        _row("a", "국밥", "kuk.pap"),
        _row("b", "국민", "kuŋ.min"),
        _row("c", "신라", "siɾ.ɾa"),
    ]
    evaluated = evaluate_surface_phonemic_rows(rows)
    mining = mine_error_clusters(evaluated["rows"])

    assert mining["error_count"] >= 1
    assert mining["clusters"]
    assert "contrast_pairs" in mining


def test_rule_ablation_reports_nasalization_contribution_and_regression():
    rows = [_row("nasal", "국민", "kuŋ.min")]
    report = run_rule_ablation(rows)

    baseline = report["baseline"]
    nasal = next(item for item in report["single_rule_removals"] if item["label"] == "R005")
    assert baseline["surface_phonemic_exact"] == 1.0
    assert nasal["surface_phonemic_exact"] == 0.0
    assert nasal["exact_delta"] == -1.0
    assert nasal["regressions"] == 1
    assert report["holdout_used"] is False


def test_evaluator_rejects_rows_without_source_and_license_provenance():
    row = _row("unproven", "국민", "kuŋ.min")
    row.pop("source_license")
    with pytest.raises(ValueError, match="source/license provenance"):
        evaluate_surface_phonemic_rows([row])


def _frozen_manifest(split="test"):
    components = {
        "rules", "phonemic_ir", "phonemic_morphology", "morphology_rule_licenses", "surface_phonemic", "pipeline", "phonology", "ipa", "hangul", "browser_phonemic", "browser_rules", "browser_shared", "profile", "evaluator", "holdout_scorer", "dataset_split"
    }
    hashes = {name: f"{index + 1:064x}" for index, name in enumerate(sorted(components))}
    return {
        "frozen": True,
        "freeze_record_id": "test-freeze-001",
        "convention_review_id": "test-convention-review-001",
        "source_licensing_review_id": "test-source-license-review-001",
        "frozen_at": "2026-11-30T00:00:00Z",
        "profile_id": "korean-surface-phonemic-ipa-v1",
        "evaluation_split": split,
        "component_sha256": hashes,
    }, hashes


def test_frozen_holdout_scoring_requires_matching_hashes_and_emits_aggregates_only():
    manifest, hashes = _frozen_manifest()
    row = _row("test-row", "국민", "kuŋ.min", "test")
    row["adjudication_status"] = "independently_adjudicated"
    report = score_frozen_surface_phonemic_holdout(
        [row],
        manifest=manifest,
        actual_component_hashes=hashes,
    )

    assert report["evaluation_mode"] == "frozen_holdout_aggregate_only"
    assert report["holdout_used"] is True
    assert report["surface_phonemic_exact"] == 1.0
    assert "rows" not in report
    assert report["freeze_record_id"] == "test-freeze-001"


def test_frozen_holdout_scoring_rejects_component_hash_drift():
    manifest, hashes = _frozen_manifest()
    actual_hashes = dict(hashes)
    actual_hashes["surface_phonemic"] = "f" * 64
    with pytest.raises(ValueError, match="hash mismatch"):
        row = _row("test-row", "국민", "kuŋ.min", "test")
        row["adjudication_status"] = "independently_adjudicated"
        score_frozen_surface_phonemic_holdout(
            [row],
            manifest=manifest,
            actual_component_hashes=actual_hashes,
        )


def test_frozen_holdout_scoring_requires_the_manifest_split_exactly():
    manifest, hashes = _frozen_manifest("test")
    with pytest.raises(ValueError, match="does not match"):
        row = _row("holdout-row", "국민", "kuŋ.min", "holdout")
        row["adjudication_status"] = "independently_adjudicated"
        score_frozen_surface_phonemic_holdout(
            [row],
            manifest=manifest,
            actual_component_hashes=hashes,
        )


def test_frozen_holdout_scoring_rejects_unfrozen_manifest():
    manifest, hashes = _frozen_manifest()
    manifest["frozen"] = False
    with pytest.raises(ValueError, match="explicitly frozen"):
        score_frozen_surface_phonemic_holdout(
            [_row("test-row", "국민", "kuŋ.min", "test")],
            manifest=manifest,
            actual_component_hashes=hashes,
        )


def test_frozen_holdout_scoring_rejects_empty_split():
    manifest, hashes = _frozen_manifest()
    with pytest.raises(ValueError, match="cannot be empty"):
        score_frozen_surface_phonemic_holdout(
            [], manifest=manifest, actual_component_hashes=hashes
        )


def test_frozen_holdout_scoring_requires_timezone_aware_freeze_timestamp():
    manifest, hashes = _frozen_manifest()
    manifest["frozen_at"] = "2026-11-30T00:00:00"
    with pytest.raises(ValueError, match="timezone-aware"):
        score_frozen_surface_phonemic_holdout(
            [_row("test-row", "국민", "kuŋ.min", "test")],
            manifest=manifest,
            actual_component_hashes=hashes,
        )


def test_error_mining_attaches_source_position_grapheme_and_word_length_context():
    rows = [
        _row("fortition-error", "국밥", "kuk.pap"),
        _row("nasal-control", "국민", "kuŋ.min"),
    ]
    evaluated = evaluate_surface_phonemic_rows(rows)
    error = next(row for row in evaluated["rows"] if row["id"] == "fortition-error")

    assert error["phoneme_edits"][0]["prediction_position"] == 3
    context = error["phoneme_error_contexts"][0]
    assert context["phoneme_position"] == 3
    assert context["source_grapheme"] == "밥"
    assert context["source_span"] == [1, 2]
    assert context["segment_role"] == "onset"
    assert context["source_jamo"] == "ㅂ"
    assert context["word_length_syllables"] == 2
    assert context["morphology_status"] == "not_provided"
    assert context["phoneme_before"] == "k"
    assert context["phoneme_after"] == "a"


def test_error_mining_groups_errors_by_phoneme_position_source_and_morphology_context():
    rows = [
        _row("fortition-error", "국밥", "kuk.pap"),
        _row("nasal-control", "국민", "kuŋ.min"),
    ]
    evaluated = evaluate_surface_phonemic_rows(rows)
    mining = mine_error_clusters(evaluated["rows"])

    assert mining["context_clusters"]
    cluster = next(
        item for item in mining["context_clusters"]
        if item["segment_role"] == "onset" and item["source_grapheme"] == "밥"
    )
    assert cluster["word_length_syllables"] == 2
    assert cluster["morphology_status"] == "not_provided"
    assert cluster["count"] == 1
    assert mining["contrast_pairs"][0]["feature_dimensions"]


def test_error_mining_accepts_external_morphology_hypotheses_as_context_only():
    rows = [_row("fortition-error", "국밥", "kuk.pap")]
    parse = lambda analyzer: {
        "text": "국밥",
        "analyzer": analyzer,
        "morphemes": [
            {"form": "국", "tag": "NNG", "start": 0, "end": 1, "surface": "국"},
            {"form": "밥", "tag": "NNG", "start": 1, "end": 2, "surface": "밥"},
        ],
    }
    evaluated = evaluate_surface_phonemic_rows(
        rows,
        analyzer_results_by_row_id={
            "fortition-error": [parse("kiwi"), parse("mecab-ko")]
        },
    )
    context = evaluated["rows"][0]["phoneme_error_contexts"][0]

    assert context["morphology_status"] == "consensus_diagnostic_only"
    assert context["morpheme_type"] == "root"
    assert context["morpheme_tag"] == "NNG"
    assert evaluated["rows"][0]["morphology_approved_licenses"] == []
