import json
from pathlib import Path

import pytest

from korean_ukrainian import phonemicize_korean


def test_public_phonemic_api_exposes_distinct_underlying_and_surface_layers():
    result = phonemicize_korean("국민")

    assert result["profile_id"] == "korean-surface-phonemic-ipa-v1"
    assert result["underlying_profile_id"] == "korean-underlying-phonemic-grapheme-v1"
    assert result["status"] == "resolved"
    assert result["underlying_phonemic"] == "kuk.min"
    assert result["surface_phonemic"] == "kuŋ.min"
    assert result["underlying_segments"] != result["surface_segments"]
    assert any(rule["rule_id"] == "R005" and rule["changed"] for rule in result["rules"])


def test_public_phonemic_api_withholds_unresolved_surface_string_but_keeps_underlying():
    result = phonemicize_korean("남고")

    assert result["status"] == "unresolved"
    assert result["underlying_phonemic"] == "nam.ko"
    assert result["surface_phonemic"] is None
    assert result["unresolved_reasons"]


def test_public_phonemic_api_preserves_ambiguous_vowel_hypotheses_without_guessing():
    result = phonemicize_korean("외")

    assert result["status"] == "ambiguous"
    assert result["underlying_phonemic"] is None
    assert result["surface_phonemic"] is None
    assert result["alternatives"][0]["alternatives"] == ["ø", "we"]


def test_public_phonemic_api_rejects_unsupported_morphology_modes():
    with pytest.raises(ValueError, match="strict"):
        phonemicize_korean("국민", morphology_mode="soft")


def test_public_phonemic_api_uses_existing_input_validation():
    with pytest.raises(ValueError, match="unsupported non-Hangul"):
        phonemicize_korean("국민!")


def test_python_public_api_matches_shared_surface_phonemic_fixtures():
    fixture_path = Path(__file__).parent / "fixtures" / "surface-phonemic-parity-v1.json"
    fixture = json.loads(fixture_path.read_text(encoding="utf-8"))
    for case in fixture["cases"]:
        result = phonemicize_korean(case["input"])
        assert result["profile_id"] == fixture["profile_id"], case["id"]
        assert result["underlying_profile_id"] == fixture["underlying_profile_id"], case["id"]
        assert result["status"] == case["status"], case["id"]
        assert result["underlying_phonemic"] == case["underlying_phonemic"], case["id"]
        assert result["surface_phonemic"] == case["surface_phonemic"], case["id"]
        applied = {rule["rule_id"] for rule in result["rules"] if rule.get("changed")}
        unresolved = {reason["rule_id"] for reason in result["unresolved_reasons"]}
        assert sorted(applied | unresolved) == case["expected_rule_ids"], case["id"]


def test_python_typed_segments_match_shared_provenance_fixture():
    fixture_path = Path(__file__).parent / "fixtures" / "surface-phonemic-segment-parity-v1.json"
    fixture = json.loads(fixture_path.read_text(encoding="utf-8"))
    for case in fixture["cases"]:
        result = phonemicize_korean(case["input"])
        assert result["underlying_segments"] == case["underlying_segments"], case["id"]
        assert result["surface_segments"] == case["surface_segments"], case["id"]


def _morphology_parse(analyzer, parts):
    return {
        "text": "남고",
        "analyzer": analyzer,
        "morphemes": [
            {
                "form": form, "tag": tag, "start": start, "end": end,
                "surface": form, "confidence": 0.99,
            }
            for form, tag, start, end in parts
        ],
    }


def test_public_api_preserves_single_analyzer_hypothesis_but_does_not_license_it():
    result = phonemicize_korean(
        "남고",
        analyzer_results=[
            _morphology_parse("kiwi", [("남", "VV", 0, 1), ("고", "EC", 1, 2)])
        ],
    )

    assert result["morphology"]["status"] == "single_analyzer_unconfirmed"
    assert len(result["morphology"]["hypotheses"]) == 1
    assert result["morphology"]["hypotheses"][0]["analyzer"] == "kiwi"
    assert result["morphology"]["approved_licenses"] == []
    assert result["status"] == "unresolved"


def test_public_api_keeps_analyzer_consensus_diagnostic_only():
    parts = [("남", "VV", 0, 1), ("고", "EC", 1, 2)]
    result = phonemicize_korean(
        "남고",
        analyzer_results=[
            _morphology_parse("kiwi", parts),
            _morphology_parse("mecab-ko", parts),
        ],
    )

    assert result["morphology"]["status"] == "consensus_diagnostic_only"
    assert result["morphology"]["candidate_licenses"]
    assert result["morphology"]["approved_licenses"] == []
    assert result["status"] == "unresolved"


def test_public_api_preserves_conflicting_morphology_hypotheses():
    result = phonemicize_korean(
        "남고",
        analyzer_results=[
            _morphology_parse("kiwi", [("남", "VV", 0, 1), ("고", "EC", 1, 2)]),
            _morphology_parse("mecab-ko", [("남고", "NNG", 0, 2)]),
        ],
    )

    assert result["morphology"]["status"] == "conflicting"
    assert [item["analyzer"] for item in result["morphology"]["hypotheses"]] == ["kiwi", "mecab-ko"]
    assert result["morphology"]["approved_licenses"] == []


def test_public_api_exposes_invalid_raw_morphology_without_licensing():
    result = phonemicize_korean(
        "넓어졌다",
        analyzer_results=[{
            "text": "넓어졌다",
            "analyzer": "kiwi",
            "morphemes": [
                {"form": "넓", "tag": "VA", "start": 0, "end": 1, "surface": "넓"},
                {"form": "어", "tag": "EC", "start": 1, "end": 2, "surface": "어"},
                {"form": "지", "tag": "VX", "start": 2, "end": 3, "surface": "졌"},
                {"form": "었", "tag": "EP", "start": 2, "end": 3, "surface": "졌"},
                {"form": "다", "tag": "EF", "start": 3, "end": 4, "surface": "다"},
            ],
        }],
    )

    assert result["morphology"]["status"] == "invalid_analyzer_alignment"
    hypothesis = result["morphology"]["hypotheses"][0]
    assert hypothesis["status"] == "rejected_invalid_alignment"
    assert len(hypothesis["raw_morphemes"]) == 5
    assert hypothesis["errors"]
    assert result["morphology"]["approved_licenses"] == []
