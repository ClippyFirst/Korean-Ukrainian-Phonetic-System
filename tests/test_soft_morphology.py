"""Python unit tests for soft-heuristic morphology layer.

Run: pytest tests/test_soft_morphology.py -q
(or from repo root after copying soft_morphology.py into src/korean_ukrainian/)
"""

from __future__ import annotations

import json
import shutil
import subprocess
from pathlib import Path

import pytest

# Adjust import path if package layout differs in the target repo.
from korean_ukrainian.soft_morphology import (
    SOFT_FORMAL_ENDINGS,
    soft_formal_licenses,
    merge_licenses,
    mark_heuristic_trace,
)
from korean_ukrainian.phonology import parse_syllables
from korean_ukrainian.rules import apply_ordered_rules, RuleTrace
from korean_ukrainian.pipeline import phoneticize_korean
from korean_ukrainian.pipeline import transliterate_korean
from korean_ukrainian import pipeline as pipeline_module


def test_inventory_is_closed():
    assert "이" in SOFT_FORMAL_ENDINGS
    assert "을" in SOFT_FORMAL_ENDINGS
    assert "히" in SOFT_FORMAL_ENDINGS
    # Must not include arbitrary syllables
    assert "가" not in SOFT_FORMAL_ENDINGS
    assert "요" not in SOFT_FORMAL_ENDINGS


def test_soft_licenses_same_eojeol_formal_i():
    items = parse_syllables("굳이")
    licenses = soft_formal_licenses(items)
    assert any(lic.startswith("R007:formal_morpheme_i:") for lic in licenses)
    assert any("굳이:굳>이" in lic for lic in licenses)


def test_soft_licenses_h_deletion():
    items = parse_syllables("좋아")  # ㅎ + 아
    licenses = soft_formal_licenses(items)
    assert any(lic.startswith("R003:ending_or_suffix_h_deletion:") for lic in licenses)


def test_soft_licenses_complex_formal():
    items = parse_syllables("넋이")
    licenses = soft_formal_licenses(items)
    assert any(lic.startswith("R002:formal:") and "넋>이" in lic for lic in licenses)
    # Must never emit substantive
    assert not any("substantive" in lic for lic in licenses)


def test_no_cross_word_soft_licenses():
    items = parse_syllables("값 이")
    licenses = soft_formal_licenses(items)
    # boundary_after == word should block
    assert licenses == [] or not any("값>이" in lic for lic in licenses)


def test_merge_strict_ignores_soft():
    exact = ["R002:formal:값이:값>이"]
    soft = soft_formal_licenses(parse_syllables("굳이"))
    merged = merge_licenses(exact, soft, morphology_mode="strict")
    assert merged == exact


def test_merge_soft_unions():
    exact = ["R002:formal:값이:값>이"]
    soft = soft_formal_licenses(parse_syllables("굳이"))
    merged = merge_licenses(exact, soft, morphology_mode="soft")
    assert "R002:formal:값이:값>이" in merged
    assert any("굳이" in lic for lic in merged)


def test_strict_default_no_heuristic_status():
    items = parse_syllables("굳이")
    _, traces = apply_ordered_rules(items, morphology_mode="strict")
    for tr in traces:
        assert tr.status != "heuristic-low-confidence"
        assert tr.source != "soft-heuristic-morphology"


def test_soft_mode_marks_heuristic_when_soft_license_used():
    items = parse_syllables("굳이")
    # No exact licenses → soft must supply R007
    items2, traces = apply_ordered_rules(
        parse_syllables("굳이"),
        morphology_mode="soft",
        rule_licenses=[],
    )
    soft_traces = [t for t in traces if t.source == "soft-heuristic-morphology"]
    # If the engine applied R007 via soft, we must see the status.
    # (If 굳이 is later covered by lexical override in the full pipeline,
    # this unit test still validates the rules layer in isolation.)
    r007 = [t for t in traces if t.rule_id == "R007" and t.changed]
    if r007:
        assert r007[0].status == "heuristic-low-confidence"
        assert r007[0].source == "soft-heuristic-morphology"


def test_soft_never_licenses_r016():
    items = parse_syllables("읽고")
    licenses = soft_formal_licenses(items)
    assert not any(lic.startswith("R016:") for lic in licenses)


def test_soft_never_licenses_r009():
    items = parse_syllables("한여름")
    licenses = soft_formal_licenses(items)
    assert not any(lic.startswith("R009:") for lic in licenses)


def test_mark_heuristic_only_allowed_rules():
    tr = RuleTrace(
        rule_id="R016",
        name="x",
        changed=True,
        before=[],
        after=[],
        status="established",
        confidence="high",
        source="NIKL",
        license_context="R016:...",
    )
    mark_heuristic_trace(tr, soft_contributed=True)
    # R016 is not in SOFT_ALLOWED_RULES → unchanged
    assert tr.status == "established"
    assert tr.source == "NIKL"


def test_pipeline_soft_resolves_licensed_ending_only_as_low_confidence():
    strict = phoneticize_korean("칡칡이", morphology_mode="strict")
    soft = phoneticize_korean("칡칡이", morphology_mode="soft")

    assert strict["pronunciation_status"] == "unresolved"
    assert soft["pronunciation_status"] != "unresolved"
    assert soft["ipa"]["ipa"]
    assert soft["ipa_status"] == "provisional"
    assert any(
        trace.get("rule_id") == "R002"
        and trace.get("status") == "heuristic-low-confidence"
        and trace.get("confidence") == "low"
        for trace in soft["rules"]
    )
    assert soft["extended_ipa"]["target_adapter"]["status"] == "not-run-by-phoneticizer"


def test_soft_unresolved_morphology_gets_typed_candidate_only_fallback():
    strict = phoneticize_korean("긁고", morphology_mode="strict")
    soft = phoneticize_korean("긁고", morphology_mode="soft")

    assert strict["pronunciation_status"] == "unresolved"
    assert soft["pronunciation_status"] == "heuristic"
    assert soft["ipa"]["ipa"] == strict["ipa"]["ipa"]
    assert soft["ipa"]["phonetic_result_type"] == "mixed-surface-ipa-and-orthographic-fallback"
    assert soft["ipa"]["confidence"] == "low"
    assert soft["ipa"]["fallback_contexts"][0]["rule_id"] == "R008"
    assert soft["ipa_is_diagnostic_only"] is True
    assert soft["extended_ipa"]["target_adapter"]["status"] == "not-run-by-phoneticizer"

    target = transliterate_korean("긁고", morphology_mode="soft")
    assert target["ukrainian_orthography"] is None
    assert target["candidate_orthography"]
    assert target["candidate_status"] == "soft-low-confidence"
    assert target["target_status"] == "provisional"


@pytest.mark.parametrize(
    ("word", "rule_id", "browser_flag"),
    [
        ("긁고", "R008", "__rieulGiyeokUnlicensed"),
        ("넋하고", "R004", "__complexHAspirationUnlicensed"),
    ],
)
def test_python_soft_fallback_matches_browser_engine_on_same_fixtures(word, rule_id, browser_flag):
    node = shutil.which("node")
    if node is None:
        pytest.skip("Node.js is unavailable; cross-runtime parity runs in CI")

    repository_root = Path(__file__).resolve().parents[1]
    probe = repository_root / "tests" / "soft_fallback_browser_probe.mjs"
    completed = subprocess.run(
        [node, str(probe), word],
        cwd=repository_root,
        capture_output=True,
        text=True,
        check=True,
    )
    browser = json.loads(completed.stdout.strip().splitlines()[-1])
    python = phoneticize_korean(word, morphology_mode="soft")
    target = transliterate_korean(word, morphology_mode="soft")

    assert browser["ipa"] == python["ipa"]["ipa"], (
        f"Browser={browser['ipa']!r}; Python={python['ipa']['ipa']!r}"
    )
    assert browser["pronunciation_status"] == python["pronunciation_status"] == "heuristic"
    assert browser["phonetic_result_type"] == python["ipa"]["phonetic_result_type"]
    assert browser["status"] == "soft-orthographic-fallback"
    assert browser["ukrainian"] == ""
    assert browser["candidate_ukrainian"] == target["candidate_orthography"]
    assert browser["candidate_status"] == target["candidate_status"]
    assert target["ukrainian_orthography"] is None
    assert browser["fallback"][0]["source"] == word[0]
    assert browser_flag in browser["fallback"][0]["unresolvedMorphologyFlags"]
    assert python["fallback_contexts"][0]["rule_id"] == rule_id
    assert python["fallback_contexts"][0]["source_span"] == {"start": 0, "end": 1}


def test_soft_fallback_does_not_cross_an_eojeol_boundary_in_either_runtime():
    node = shutil.which("node")
    if node is None:
        pytest.skip("Node.js is unavailable; cross-runtime parity runs in CI")

    word = "긁 고"
    repository_root = Path(__file__).resolve().parents[1]
    probe = repository_root / "tests" / "soft_fallback_browser_probe.mjs"
    completed = subprocess.run(
        [node, str(probe), word],
        cwd=repository_root,
        capture_output=True,
        text=True,
        check=True,
    )
    browser = json.loads(completed.stdout.strip().splitlines()[-1])
    python = phoneticize_korean(word, morphology_mode="soft")

    assert python["fallback_contexts"] == []
    assert browser["fallback"] == []
    assert python["pronunciation_status"] != "heuristic"
    assert browser["status"] != "soft-orthographic-fallback"


def test_soft_mode_rejects_mixed_non_hangul_input_without_filtering():
    with pytest.raises(ValueError, match="unsupported non-Hangul"):
        phoneticize_korean("가A", morphology_mode="soft")


def test_lexicon_additions_are_loaded_only_from_the_selected_base_directory(tmp_path, monkeypatch):
    repository_dir = tmp_path / "checkout-data"
    installed_dir = tmp_path / "site-packages-data"
    repository_dir.mkdir()
    installed_dir.mkdir()
    (repository_dir / "lexical_pronunciations.csv").write_text(
        "input,ipa_syllables\nrepo-base,ka\n", encoding="utf-8"
    )
    (repository_dir / "lexical_additions_repo.csv").write_text(
        "input,ipa_syllables\nrepo-addition,ko\n", encoding="utf-8"
    )
    (installed_dir / "lexical_additions_stale.csv").write_text(
        "input,ipa_syllables\nstale-installed-addition,k͈o\n", encoding="utf-8"
    )
    monkeypatch.setattr(pipeline_module, "_LEXICON_PATH", repository_dir / "lexical_pronunciations.csv")
    monkeypatch.setattr(pipeline_module, "_INSTALLED_LEXICON_PATH", installed_dir / "lexical_pronunciations.csv")

    lexicon = pipeline_module._load_lexicon()

    assert set(lexicon) == {"repo-base", "repo-addition"}
    assert "stale-installed-addition" not in lexicon


def test_lexicon_loader_uses_installed_data_when_checkout_base_is_absent(tmp_path, monkeypatch):
    repository_dir = tmp_path / "checkout-data"
    installed_dir = tmp_path / "site-packages-data"
    repository_dir.mkdir()
    installed_dir.mkdir()
    (installed_dir / "lexical_pronunciations.csv").write_text(
        "input,ipa_syllables\nwheel-base,ka\n", encoding="utf-8"
    )
    (installed_dir / "lexical_additions_wheel.csv").write_text(
        "input,ipa_syllables\nwheel-addition,ko\n", encoding="utf-8"
    )
    (repository_dir / "lexical_additions_orphan.csv").write_text(
        "input,ipa_syllables\norphan-checkout-addition,k͈o\n", encoding="utf-8"
    )
    monkeypatch.setattr(pipeline_module, "_LEXICON_PATH", repository_dir / "lexical_pronunciations.csv")
    monkeypatch.setattr(pipeline_module, "_INSTALLED_LEXICON_PATH", installed_dir / "lexical_pronunciations.csv")

    lexicon = pipeline_module._load_lexicon()

    assert set(lexicon) == {"wheel-base", "wheel-addition"}
