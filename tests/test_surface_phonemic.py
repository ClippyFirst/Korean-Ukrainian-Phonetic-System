import pytest

from korean_ukrainian.phonemic_ir import build_underlying_phonemic_analysis
from korean_ukrainian.phonemic_morphology import analyze_phonemic_morphemes
from korean_ukrainian.surface_phonemic import (
    render_surface_phonemic_ipa,
    surface_phonemicize,
)


def test_surface_phonemic_nasalization_is_applied_without_narrow_allophones():
    analysis = surface_phonemicize("국민")

    assert analysis.status == "resolved"
    assert render_surface_phonemic_ipa(analysis) == "kuŋ.min"
    assert any(trace["rule_id"] == "R005" and trace["changed"] for trace in analysis.rule_trace)


def test_surface_phonemic_liquidization_is_applied_in_the_declared_context():
    analysis = surface_phonemicize("신라")

    assert analysis.status == "resolved"
    assert render_surface_phonemic_ipa(analysis) == "siɾ.ɾa"
    assert any(trace["rule_id"] == "R006" and trace["changed"] for trace in analysis.rule_trace)


def test_surface_phonemic_aspiration_is_rendered_as_a_phonemic_contrast():
    analysis = surface_phonemicize("각하")

    assert analysis.status == "resolved"
    assert render_surface_phonemic_ipa(analysis) == "ka.kʰa"
    assert any(trace["rule_id"] == "R004" and trace["changed"] for trace in analysis.rule_trace)


def test_surface_phonemic_exact_form_liaison_preserves_source_coda_provenance():
    analysis = surface_phonemicize("값이")

    assert analysis.status == "resolved"
    assert render_surface_phonemic_ipa(analysis) == "kap.s͈i"
    moved_onset = next(
        segment for segment in analysis.surface_segments
        if segment.syllable_index == 1 and segment.role == "onset"
    )
    assert moved_onset.source_span == (0, 1)
    assert moved_onset.source_jamo == "ㅄ"


def test_underlying_representation_is_preserved_separately_from_surface():
    underlying = build_underlying_phonemic_analysis("국민")
    surface = surface_phonemicize("국민")

    assert surface.underlying_segments == underlying.underlying_segments
    assert [segment.symbol for segment in surface.underlying_segments if segment.role == "coda" and segment.syllable_index == 0] == ["k"]
    assert [segment.symbol for segment in surface.surface_segments if segment.role == "coda" and segment.syllable_index == 0] == ["ŋ"]


def test_palatalization_does_not_cross_an_eojeol_boundary():
    analysis = surface_phonemicize("굳 이")

    assert analysis.status == "resolved"
    assert render_surface_phonemic_ipa(analysis) == "kut i"
    assert not any(
        trace["rule_id"] == "R007" and trace["changed"]
        for trace in analysis.rule_trace
    )


@pytest.mark.parametrize(
    ("word", "expected"),
    [
        ("굳이", "ku.tɕi"),
        ("같이", "ka.tɕʰi"),
        ("밭이", "pa.tɕʰi"),
        ("땀받이", "t͈am.pa.tɕi"),
        ("벼훑이", "pjʌ.huɾ.tɕʰi"),
    ],
)
def test_nikl_rule_17_palatalization_examples_are_resolved(word, expected):
    analysis = surface_phonemicize(word)

    assert analysis.status == "resolved", {"unresolved_reasons": analysis.unresolved_reasons, "rule_trace": analysis.rule_trace}
    assert render_surface_phonemic_ipa(analysis) == expected
    assert any(
        trace["rule_id"] == "R007" and trace["changed"]
        for trace in analysis.rule_trace
    )


def test_analyzer_consensus_candidate_is_not_used_as_an_approved_surface_rule():
    def parse(name):
        return {
            "text": "남고",
            "analyzer": name,
            "morphemes": [
                {"form": "남", "tag": "VV", "start": 0, "end": 1, "surface": "남"},
                {"form": "고", "tag": "EC", "start": 1, "end": 2, "surface": "고"},
            ],
        }

    morphology = analyze_phonemic_morphemes(
        "남고", analyzer_results=[parse("kiwi"), parse("mecab-ko")]
    )
    analysis = surface_phonemicize("남고", morphology=morphology)

    assert morphology.candidate_licenses
    assert morphology.approved_licenses == ()
    assert analysis.status == "unresolved"
    assert not any(trace["rule_id"] == "R010" and trace["changed"] for trace in analysis.rule_trace)


def test_surface_phonemic_does_not_cross_word_boundaries_by_default():
    analysis = surface_phonemicize("국 밥")

    assert analysis.status == "resolved"
    assert render_surface_phonemic_ipa(analysis) == "kuk pap"
    assert not any(
        trace["rule_id"] in {"R005", "R008"} and trace["changed"]
        for trace in analysis.rule_trace
    )


def test_surface_phonemic_rule_ablation_measures_nasalization_contribution():
    full = surface_phonemicize("국민")
    without_nasalization = surface_phonemicize("국민", rule_ids=["R001"])

    assert render_surface_phonemic_ipa(full) == "kuŋ.min"
    assert render_surface_phonemic_ipa(without_nasalization) == "kuk.min"


def test_surface_phonemic_keeps_ambiguous_vowels_unresolved():
    analysis = surface_phonemicize("외")

    assert analysis.status == "ambiguous"
    with pytest.raises(ValueError, match="ambiguous"):
        render_surface_phonemic_ipa(analysis)

def test_surface_phonemic_coda_neutralization_uses_the_final_representative():
    analysis = surface_phonemicize("낫")

    assert analysis.status == "resolved"
    assert render_surface_phonemic_ipa(analysis) == "nat"
    assert any(trace["rule_id"] == "R001" and trace["changed"] for trace in analysis.rule_trace)


def test_surface_phonemic_fortition_uses_the_existing_ordered_rule_engine():
    analysis = surface_phonemicize("국밥")

    assert analysis.status == "resolved"
    assert render_surface_phonemic_ipa(analysis) == "kuk.p͈ap"
    assert any(trace["rule_id"] == "R008" and trace["changed"] for trace in analysis.rule_trace)


def test_surface_phonemic_h_deletion_requires_the_existing_exact_form_license():
    analysis = surface_phonemicize("놓아")

    assert analysis.status == "resolved"
    assert render_surface_phonemic_ipa(analysis) == "no.a"
    assert any(trace["rule_id"] == "R003" and trace["changed"] for trace in analysis.rule_trace)

def test_nikl_rule_17_godieuddeuda_composes_with_exact_tensification():
    analysis = surface_phonemicize("곧이듣다")

    assert analysis.status == "resolved"
    assert render_surface_phonemic_ipa(analysis) == "ko.tɕi.tɯt.t͈a"
    applied = {
        trace["rule_id"]
        for trace in analysis.rule_trace
        if trace["changed"]
    }
    assert {"R007", "R008"} <= applied


def test_surface_phonemic_preserves_nikl_midadi_length_and_palatalization():
    analysis = surface_phonemicize("미닫이")

    assert analysis.status == "resolved"
    assert render_surface_phonemic_ipa(analysis) == "miː.ta.tɕi"
    long_vowel = next(
        segment for segment in analysis.surface_segments
        if segment.role == "nucleus" and segment.syllable_index == 0
    )
    assert long_vowel.features["length"] == "long"
    assert long_vowel.features["length_source"] == "NIKL-ONLINE-QNA-313717"
    assert long_vowel.provenance == "nikl-normative-phonemic-length-v1"


def test_surface_phonemic_preserves_exact_dictionary_attested_vowel_length():
    analysis = surface_phonemicize("유사성")

    assert analysis.status == "resolved"
    assert render_surface_phonemic_ipa(analysis) == "juː.sa.s͈ʌŋ"
    long_vowel = next(
        segment for segment in analysis.surface_segments
        if segment.role == "nucleus" and segment.syllable_index == 0
    )
    assert long_vowel.symbol == "ju"
    assert long_vowel.features["length"] == "long"
    assert long_vowel.features["length_source"] == "NIKL-BASIC-DICTIONARY-70710"
    assert long_vowel.provenance == "nikl-normative-phonemic-length-v1"


@pytest.mark.parametrize(
    ("word", "expected_residual", "expected_moved"),
    [
        ("값이", "ㅂ", "ㅅ"),
        ("닭이", "ㄹ", "ㄱ"),
        ("넋이", "ㄱ", "ㅅ"),
    ],
)
def test_complex_coda_resyllabification_tracks_each_source_component(
    word, expected_residual, expected_moved
):
    analysis = surface_phonemicize(word)

    # Provenance remains inspectable even when another rule context keeps
    # the complete word-level result unresolved.
    residual = next(
        segment for segment in analysis.surface_segments
        if segment.syllable_index == 0 and segment.role == "coda"
    )
    moved = next(
        segment for segment in analysis.surface_segments
        if segment.syllable_index == 1 and segment.role == "onset"
    )
    assert residual.source_jamo == moved.source_jamo
    assert residual.source_span == moved.source_span == (0, 1)
    assert residual.features["source_component_jamo"] == expected_residual
    assert moved.features["source_component_jamo"] == expected_moved
