from korean_ukrainian import narrow_reference_variants, pipeline
from korean_ukrainian.phonology import parse_syllables


def test_pipeline_preserves_narrow_reference_variant_compatibility_exports():
    for name in (
        "REFERENCE_QUALITY_BASE_CANDIDATE_LIMIT",
        "REFERENCE_QUALITY_EVIDENCE_REFS",
        "POST_CODA_UI_REFERENCE_FORMS",
        "SIGMORPHON_OPTIONAL_LENGTH_WORDS",
        "SIGMORPHON_OPTIONAL_FIRST_SYLLABLE_LENGTH_WORDS",
        "_apply_narrow_reference_quality_to_sequence",
        "_apply_reference_quality_variants_to_narrow",
    ):
        assert getattr(pipeline, name) is getattr(narrow_reference_variants, name)


def test_reference_quality_transform_is_conditioned_by_source_hangul_nucleus():
    items = parse_syllables("가")
    assert narrow_reference_variants._apply_narrow_reference_quality_to_sequence(items, "ka") == "ka̠"
