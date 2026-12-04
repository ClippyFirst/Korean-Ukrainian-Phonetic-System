import pytest

from korean_ukrainian.phonemic_morphology import analyze_phonemic_morphemes


def _analysis(name, text, pieces):
    return {
        "text": text,
        "analyzer": name,
        "status": "analyzed_not_adjudicated",
        "morphemes": [
            {
                "form": form,
                "tag": tag,
                "start": start,
                "end": end,
                "lemma": None,
                "analyzer": name,
                "confidence": "unscored",
                "surface": text[start:end],
                "span_status": "surface_aligned",
            }
            for form, tag, start, end in pieces
        ],
    }


def test_single_analyzer_parse_is_preserved_but_never_promoted_to_rule_license():
    result = analyze_phonemic_morphemes(
        "감고",
        analyzer_results=[
            _analysis("kiwi", "감고", [("감", "VV", 0, 1), ("고", "EC", 1, 2)])
        ],
    )

    assert result.status == "single_analyzer_unconfirmed"
    assert len(result.hypotheses) == 1
    assert [span.morpheme_type for span in result.hypotheses[0].morphemes] == ["stem", "ending"]
    assert result.candidate_licenses == ()
    assert result.approved_licenses == ()


def test_two_analyzer_agreement_produces_diagnostic_candidate_not_approved_license():
    analyses = [
        _analysis("kiwi", "감고", [("감", "VV", 0, 1), ("고", "EC", 1, 2)]),
        _analysis("mecab-ko", "감고", [("감", "VV", 0, 1), ("고", "EC", 1, 2)]),
    ]
    result = analyze_phonemic_morphemes("감고", analyzer_results=analyses)

    assert result.status == "consensus_diagnostic_only"
    assert result.candidate_licenses == ("R010:stem_n_m+suffix:감고:감>고",)
    assert result.approved_licenses == ()
    assert len(result.morpheme_spans) == 2


def test_conflicting_analyzer_boundaries_preserve_both_hypotheses_and_abstain():
    analyses = [
        _analysis("kiwi", "감고", [("감", "VV", 0, 1), ("고", "EC", 1, 2)]),
        _analysis("mecab-ko", "감고", [("감고", "NNG", 0, 2)]),
    ]
    result = analyze_phonemic_morphemes("감고", analyzer_results=analyses)

    assert result.status == "conflicting"
    assert len(result.hypotheses) == 2
    assert result.morpheme_spans == ()
    assert result.candidate_licenses == ()


def test_noun_noun_homograph_does_not_create_stem_ending_fortition_license():
    analyses = [
        _analysis("kiwi", "신고", [("신", "NNG", 0, 1), ("고", "NNG", 1, 2)]),
        _analysis("mecab-ko", "신고", [("신", "NNG", 0, 1), ("고", "NNG", 1, 2)]),
    ]
    result = analyze_phonemic_morphemes("신고", analyzer_results=analyses)

    assert result.status == "consensus_diagnostic_only"
    assert result.candidate_licenses == ()
    assert result.approved_licenses == ()


def test_malformed_or_misaligned_analyzer_spans_are_preserved_but_rejected():
    malformed = _analysis("kiwi", "감고", [("감", "VV", 0, 1), ("고", "EC", 1, 2)])
    malformed["morphemes"][0]["surface"] = "고"
    result = analyze_phonemic_morphemes("감고", analyzer_results=[malformed])

    assert result.status == "invalid_analyzer_alignment"
    assert result.hypotheses[0].status == "rejected_invalid_alignment"
    assert result.hypotheses[0].morphemes == ()
    assert result.hypotheses[0].raw_morphemes[0]["surface"] == "고"
    assert result.hypotheses[0].errors
    assert result.candidate_licenses == ()
    assert result.approved_licenses == ()


def test_zero_width_morpheme_is_preserved_but_blocks_boundary_licensing():
    result_data = _analysis("kiwi", "감고", [("감", "VV", 0, 1), ("", "EP", 1, 1), ("고", "EC", 1, 2)])
    result_data["morphemes"][1]["span_status"] = "zero_width_morph"
    result = analyze_phonemic_morphemes("감고", analyzer_results=[result_data])

    assert any(span.status == "zero_width_morph" for span in result.hypotheses[0].morphemes)
    assert result.candidate_licenses == ()


def test_missing_morphology_is_explicit_not_a_guessed_segmentation():
    result = analyze_phonemic_morphemes("감고")

    assert result.status == "not_provided"
    assert result.hypotheses == ()
    assert result.morpheme_spans == ()
    assert result.approved_licenses == ()

def test_duplicate_analyzer_names_are_not_treated_as_independent_consensus():
    one = _analysis("kiwi", "감고", [("감", "VV", 0, 1), ("고", "EC", 1, 2)])
    result = analyze_phonemic_morphemes("감고", analyzer_results=[one, one])

    assert result.status == "non_independent"
    assert result.candidate_licenses == ()
    assert result.approved_licenses == ()


def test_morphology_consensus_does_not_cross_an_orthographic_word_boundary():
    analyses = [
        _analysis("kiwi", "감 고", [("감", "VV", 0, 1), ("고", "EC", 2, 3)]),
        _analysis("mecab-ko", "감 고", [("감", "VV", 0, 1), ("고", "EC", 2, 3)]),
    ]
    result = analyze_phonemic_morphemes("감 고", analyzer_results=analyses)

    assert result.status == "consensus_diagnostic_only"
    assert result.candidate_licenses == ()
    assert result.approved_licenses == ()


def test_overlapping_analyzer_spans_are_retained_as_raw_diagnostic_not_licensed():
    malformed = {
        "text": "넓어졌다",
        "analyzer": "kiwi",
        "morphemes": [
            {"form": "넓", "tag": "VA", "start": 0, "end": 1, "surface": "넓"},
            {"form": "어", "tag": "EC", "start": 1, "end": 2, "surface": "어"},
            {"form": "지", "tag": "VX", "start": 2, "end": 3, "surface": "졌"},
            {"form": "었", "tag": "EP", "start": 2, "end": 3, "surface": "졌"},
            {"form": "다", "tag": "EF", "start": 3, "end": 4, "surface": "다"},
        ],
    }
    result = analyze_phonemic_morphemes("넓어졌다", analyzer_results=[malformed])

    assert result.status == "invalid_analyzer_alignment"
    assert result.hypotheses[0].raw_morphemes
    assert any("overlaps" in error for error in result.hypotheses[0].errors)
    assert result.approved_licenses == ()


def test_analyzer_subtype_suffixes_keep_their_base_morpheme_class():
    result = analyze_phonemic_morphemes(
        "웃었고",
        analyzer_results=[
            _analysis("kiwi", "웃었고", [("웃", "VV-R", 0, 1), ("었", "EP", 1, 2), ("고", "EC", 2, 3)])
        ],
    )

    assert [span.morpheme_type for span in result.hypotheses[0].morphemes] == ["stem", "ending", "ending"]
