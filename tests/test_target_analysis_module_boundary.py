from korean_ukrainian import pipeline, target_analysis


def test_pipeline_keeps_backward_compatible_target_analysis_exports():
    names = (
        "DEFAULT_WEIGHTS",
        "_feature_vector_for_ipa",
        "_select_target",
        "_target_inventory_diagnostic",
        "_target_unavailable_reason",
        "map_ipa_to_ukrainian",
        "rank_ukrainian_candidates",
        "render_ipa_analysis_to_ukrainian",
        "source_features_for_ipa",
        "tokenize_ipa",
        "tokenize_ipa_with_modifiers",
    )
    for name in names:
        assert getattr(pipeline, name) is getattr(target_analysis, name)
