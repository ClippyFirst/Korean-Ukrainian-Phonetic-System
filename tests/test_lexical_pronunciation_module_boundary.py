from korean_ukrainian import lexical_pronunciations, pipeline


def test_pipeline_keeps_backward_compatible_lexicon_loader_exports():
    for name in (
        "LEXICAL_PRONUNCIATIONS",
        "RESEARCH_LEXICAL_INPUT_KINDS",
        "_INSTALLED_LEXICON_PATH",
        "_LEXICON_PATH",
        "_apply_lexical_pronunciations",
    ):
        assert getattr(pipeline, name) is getattr(lexical_pronunciations, name)


def test_pipeline_keeps_backward_compatible_lexical_ipa_helper_exports():
    for name in (
        "_apply_lexical_ipa",
        "_apply_lexical_length_to_narrow",
        "_apply_lexical_alternatives_to_narrow",
    ):
        assert getattr(pipeline, name) is getattr(lexical_pronunciations, name)
