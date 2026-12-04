from dataclasses import FrozenInstanceError

import pytest

from korean_ukrainian.phonemic_ir import (
    MorphemeSpan,
    PhonemeSegment,
    PhonemicAnalysis,
    build_underlying_phonemic_analysis,
)


def test_underlying_ir_preserves_syllable_segments_and_source_spans():
    analysis = build_underlying_phonemic_analysis("가 나")

    assert isinstance(analysis, PhonemicAnalysis)
    assert [segment.symbol for segment in analysis.underlying_segments] == ["k", "a", "n", "a"]
    assert [segment.role for segment in analysis.underlying_segments] == [
        "onset", "nucleus", "onset", "nucleus"
    ]
    assert [segment.source_span for segment in analysis.underlying_segments] == [
        (0, 1), (0, 1), (2, 3), (2, 3)
    ]
    assert analysis.word_boundaries == (1,)
    assert analysis.surface_segments == ()


def test_underlying_ir_omits_silent_ieung_onset_and_splits_complex_coda():
    analysis = build_underlying_phonemic_analysis("값")

    assert [segment.symbol for segment in analysis.underlying_segments] == ["k", "a", "p", "s"]
    assert [segment.role for segment in analysis.underlying_segments] == [
        "onset", "nucleus", "coda", "coda"
    ]
    assert [segment.source_jamo for segment in analysis.underlying_segments[-2:]] == ["ㅂ", "ㅅ"]
    assert all(segment.source_span == (0, 1) for segment in analysis.underlying_segments)


def test_underlying_ir_preserves_ambiguous_vowel_hypotheses_without_choosing_one():
    analysis = build_underlying_phonemic_analysis("외")

    assert analysis.status == "ambiguous"
    vowel = next(segment for segment in analysis.underlying_segments if segment.role == "nucleus")
    assert vowel.symbol is None
    assert vowel.alternatives == ("ø", "we")


def test_typed_ir_records_provenance_and_immutable_segment_values():
    segment = PhonemeSegment(
        segment_id="s0:nucleus",
        symbol="a",
        phoneme_id="ko.vowel.ㅏ",
        features={"kind": "vowel"},
        source_jamo="ㅏ",
        source_span=(0, 1),
        syllable_index=0,
        role="nucleus",
        provenance="hangul-jamo-inventory-v1",
    )
    assert segment.provenance == "hangul-jamo-inventory-v1"
    with pytest.raises((FrozenInstanceError, AttributeError)):
        segment.symbol = "e"


def test_morpheme_span_rejects_invalid_or_empty_source_ranges():
    with pytest.raises(ValueError, match="non-empty source span"):
        MorphemeSpan(
            start=1, end=1, morpheme_type="stem", source="test",
            confidence=None, status="unresolved"
        )


def test_underlying_ir_rejects_unsupported_characters_instead_of_dropping_them():
    with pytest.raises(ValueError, match="unsupported non-Hangul"):
        build_underlying_phonemic_analysis("가A")

def test_full_precomposed_hangul_syllable_space_is_supported():
    syllables = "".join(chr(codepoint) for codepoint in range(0xAC00, 0xD7A4))
    analysis = build_underlying_phonemic_analysis(syllables)

    assert analysis.status in {"resolved", "ambiguous"}
    assert len(analysis.underlying_segments) > 11172
    assert len({segment.syllable_index for segment in analysis.underlying_segments}) == 11172


def test_underlying_ir_rejects_empty_or_whitespace_only_input():
    with pytest.raises(ValueError, match="at least one Hangul syllable"):
        build_underlying_phonemic_analysis("   ")
