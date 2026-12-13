from korean_ukrainian import pipeline, structural_analysis


def test_pipeline_preserves_structural_analysis_compatibility_exports():
    for name in (
        "_validate_korean_input",
        "analyze_korean",
        "phonologize_korean",
        "_render_surface_hangul",
    ):
        assert getattr(pipeline, name) is getattr(structural_analysis, name)


def test_structural_analysis_keeps_input_validation_and_hangul_decomposition():
    structural_analysis._validate_korean_input("한글")
    analysis = structural_analysis.analyze_korean("한글")
    phonology = structural_analysis.phonologize_korean("한글")

    assert [item["orthography"] for item in analysis] == ["한", "글"]
    assert [item["text"] for item in phonology["syllables"]] == ["한", "글"]


def test_structural_analysis_rejects_mixed_script_without_filtering():
    import pytest

    with pytest.raises(ValueError, match="unsupported non-Hangul"):
        structural_analysis.analyze_korean("한A")


def test_surface_hangul_renderer_uses_mutated_phonological_fields():
    from korean_ukrainian.phonology import parse_syllables

    items = parse_syllables("국밥")
    items[1].onset = "ㄲ"
    assert structural_analysis._render_surface_hangul(items) == "국빱"
