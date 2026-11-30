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
    result = phonemicize_korean("굳이")

    assert result["status"] == "unresolved"
    assert result["underlying_phonemic"] == "kut.i"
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
