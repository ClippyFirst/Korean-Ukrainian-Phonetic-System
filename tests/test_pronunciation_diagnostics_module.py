from korean_ukrainian import pipeline, pronunciation_diagnostics


def test_pipeline_preserves_pronunciation_diagnostic_compatibility_export():
    assert pipeline._unlicensed_ambiguous_pronunciation_contexts is pronunciation_diagnostics._unlicensed_ambiguous_pronunciation_contexts


def test_unlicensed_context_diagnostic_reports_exact_withheld_pair():
    from korean_ukrainian.phonology import parse_syllables

    before = [item.to_dict() for item in parse_syllables("쌓아")]
    final_items = parse_syllables("쌓아")
    findings = pronunciation_diagnostics._unlicensed_ambiguous_pronunciation_contexts(
        [{
            "rule_id": "R003",
            "status": "conditional-disabled",
            "before": before,
            "source": "test-fixture",
        }],
        final_items,
        lexicon={},
    )

    assert len(findings) == 1
    assert findings[0]["rule_id"] == "R003"
    assert findings[0]["input_span"] == "쌓아"
    assert findings[0]["pair"] == "쌓>아"
    assert findings[0]["status"] == "unresolved-no-exact-license"


def test_exact_lexical_ipa_suppresses_the_same_unresolved_context():
    from korean_ukrainian.phonology import parse_syllables

    before = [item.to_dict() for item in parse_syllables("쌓아")]
    final_items = parse_syllables("쌓아")
    findings = pronunciation_diagnostics._unlicensed_ambiguous_pronunciation_contexts(
        [{
            "rule_id": "R003",
            "status": "conditional-disabled",
            "before": before,
            "source": "test-fixture",
        }],
        final_items,
        lexicon={"쌓아": {"ipa_syllables": "s͈a|a"}},
    )

    assert findings == []
