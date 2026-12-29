from __future__ import annotations

from korean_ukrainian.pipeline import phoneticize_korean, transliterate_korean


def test_native_soft_retains_existing_low_confidence_fallback_contract():
    strict = phoneticize_korean("긁고", morphology_mode="strict")
    soft = phoneticize_korean("긁고", morphology_mode="soft")

    assert strict["pronunciation_status"] == "unresolved"
    assert soft["pronunciation_status"] == "heuristic"
    assert soft["ipa"]["ipa"] == strict["ipa"]["ipa"]
    assert soft["ipa"]["phonetic_result_type"] == "mixed-surface-ipa-and-orthographic-fallback"
    assert soft["ipa"]["fallback_contexts"][0]["fallback_strategy"] == "underlying-grapheme-derived-broad-ipa"
    assert soft["candidate_output"]["candidate_output_availability_rate"] == 1.0
    assert soft["candidate_output"]["accuracy_claim"] is False


def test_narrow_soft_v36_falls_back_only_on_unresolved_syllables():
    strict = phoneticize_korean("긁고", ipa_level="narrow", morphology_mode="strict")
    soft = phoneticize_korean("긁고", ipa_level="narrow", morphology_mode="soft")

    assert strict["ipa"]["ipa_profile"] == "clippyfirst-korean-narrow-contextual-allophones-v36"
    assert strict["ipa"]["ipa_profile_version"] == 36
    assert strict["pronunciation_status"] == "unresolved"
    assert soft["pronunciation_status"] == "heuristic"
    assert soft["ipa"]["ipa_profile"] == strict["ipa"]["ipa_profile"]
    assert soft["ipa"]["ipa_profile_version"] == 36
    # The fallback is a conservative underlying-grapheme rendering, not a
    # newly invented assimilation. For this blocked R008 context it matches
    # the IPA already inspectable in Strict.
    assert soft["ipa"]["ipa"] == strict["ipa"]["ipa"]
    assert soft["ipa"]["phonetic_result_type"] == "mixed-narrow-ipa-and-underlying-grapheme-fallback"
    fallback = soft["fallback_contexts"][0]
    assert fallback["rule_id"] == "R008"
    assert fallback["fallback_strategy"] == "underlying-grapheme-derived-narrow-ipa"
    assert fallback["fallback_profile_version"] == 36
    assert fallback["confidence"] == "low"
    assert fallback["source_resolved"] is False
    assert soft["candidate_output"]["candidate_output_availability_rate"] == 1.0
    assert soft["extended_ipa"]["layers"]["narrow"]["status"] == "provisional-soft-orthographic-fallback"
    assert soft["extended_ipa"]["target_adapter"]["status"] == "not-run-by-phoneticizer"


def test_narrow_soft_marks_post_sonorant_h_variation_as_low_confidence_fallback():
    strict = phoneticize_korean("안하", ipa_level="narrow", morphology_mode="strict")
    soft = phoneticize_korean("안하", ipa_level="narrow", morphology_mode="soft")

    assert strict["ipa"]["ipa"]
    fallback = next(item for item in soft["fallback_contexts"] if item["rule_id"] == "NARROW_H_VARIATION")
    assert fallback["syllable_indices"] == [1]
    assert fallback["fallback_ipa"]
    assert fallback["confidence"] == "low"
    trace = next(
        item for item in soft["extended_ipa"]["trace"]
        if item["layer"] == "narrow" and item["source"] == "하"
    )
    assert trace["status"] == "soft-orthographic-fallback"
    assert trace["evidence_status"] == "heuristic-low-confidence-underlying-grapheme-derived-narrow-ipa"


def test_narrow_soft_never_promotes_research_ipa_to_accepted_ukrainian_output():
    result = transliterate_korean("긁고", ipa_level="narrow", morphology_mode="soft")

    assert result["morphology_mode"] == "soft"
    assert result["ipa_level"] == "narrow"
    assert result["ipa_mode"] == "narrow-soft"
    assert result["candidate_output"]["candidate_output_availability_rate"] == 1.0
    assert result["fallback_contexts"]
    assert result["ipa"]["ipa_profile_version"] == 36
    assert result["ukrainian_orthography"] is None
    assert result["ipa_is_diagnostic_only"] is True
    assert result["target_status"] == "provisional"



def test_narrow_soft_holdout_unresolved_forms_expose_candidates_without_accepting_them():
    forms = ("닭은", "흙은", "여덟은", "긁개", "끓이다")
    for form in forms:
        strict = transliterate_korean(
            form,
            ipa_level="narrow",
            morphology_mode="strict",
            include_research_target_candidate=True,
        )
        soft = transliterate_korean(
            form,
            ipa_level="narrow",
            morphology_mode="soft",
            include_research_target_candidate=True,
        )

        assert strict["target_status"] == "unresolved", form
        assert strict["ukrainian_orthography"] is None, form
        assert soft["candidate_orthography"], form
        assert soft["candidate_status"] in {
            "soft-low-confidence", "research-only", "provisional"
        }, form
        assert soft["ukrainian_orthography"] is None, form
        for fallback in soft["fallback_contexts"]:
            assert fallback["source_resolved"] is False, form


def test_cli_exposes_narrow_soft_without_changing_default_native_mode():
    from korean_ukrainian.cli import _result, build_parser

    default = build_parser().parse_args(["analyze", "긁고"])
    narrow_soft = build_parser().parse_args([
        "analyze", "긁고", "--ipa-level", "narrow", "--morphology-mode", "soft"
    ])
    assert default.ipa_level == "broad"
    assert default.morphology_mode == "strict"
    assert narrow_soft.ipa_level == "narrow"
    assert narrow_soft.morphology_mode == "soft"

    result = _result(
        "긁고", "transliterate", pronunciation_engine="native",
        morphology_mode="soft", ipa_level="narrow"
    )
    assert result["ipa"]["ipa_profile_version"] == 36
    assert result["morphology_mode"] == "soft"


def test_cli_decomposition_is_profile_independent():
    from korean_ukrainian.cli import _result

    result = _result("한글", "decompose", pronunciation_engine="native", ipa_level="narrow")

    assert [item["orthography"] for item in result["analysis"]] == ["한", "글"]
    assert all("decomposition" in item for item in result["analysis"])
