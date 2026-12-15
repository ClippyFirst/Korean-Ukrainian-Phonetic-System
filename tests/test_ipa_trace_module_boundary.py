from korean_ukrainian import ipa_trace, pipeline
from korean_ukrainian.phonology import parse_syllables


def test_pipeline_reexports_the_ipa_trace_builder():
    assert pipeline.build_ipa_trace is ipa_trace.build_ipa_trace


def test_ipa_trace_builder_preserves_source_spans_and_word_boundaries():
    text = "안 녕"
    items = parse_syllables(text)
    result = ipa_trace.build_ipa_trace(
        text=text,
        underlying_items=parse_syllables(text),
        items=items,
        phonemic_layer={"syllables": ["an", "njʌ"]},
        broad_layer={"syllables": ["an", "njʌ"], "variants": []},
        narrow_layer={"syllables": ["an", "njʌ"], "variants": []},
        ipa_level="broad",
        soft_fallback_contexts=[],
        all_traces=[],
        narrow_reference_vowel_quality_by_hangul={},
    )

    assert result["source_spans"] == [
        {"start": 0, "end": 1},
        {"start": 2, "end": 3},
    ]
    assert result["boundaries"] == [{"offset": 1, "kind": "word"}]
    assert [row["layer"] for row in result["extended_trace"]] == [
        "phonemic", "phonemic", "broad", "broad", "narrow", "narrow",
    ]


def test_ipa_trace_builder_keeps_variant_evidence_and_source_alignment():
    text = "가"
    items = parse_syllables(text)
    result = ipa_trace.build_ipa_trace(
        text=text,
        underlying_items=parse_syllables(text),
        items=items,
        phonemic_layer={"syllables": ["ka"]},
        broad_layer={
            "syllables": ["ka"],
            "variants": [{
                "ipa": "kʰa",
                "layer": "broad",
                "syllable_indices": [0],
                "evidence_refs": ["SRC-TEST"],
                "selected": False,
            }],
        },
        narrow_layer={"syllables": ["ka"], "variants": []},
        ipa_level="broad",
        soft_fallback_contexts=[],
        all_traces=[],
        narrow_reference_vowel_quality_by_hangul={},
    )

    assert result["extended_variants"] == [{
        "id": "broad-variant-1",
        "layer": "broad",
        "ipa": "kʰa",
        "evidence_status": "source-or-rule-derived-variant",
        "evidence_refs": ["SRC-TEST"],
        "environment": None,
        "uncertainty": "Speaker-specific realization is not identified by this result.",
        "source_span": {"start": 0, "end": 1},
        "selected": False,
        "syllable_indices": [0],
    }]
