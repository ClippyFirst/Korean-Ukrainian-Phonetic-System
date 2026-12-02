from korean_ukrainian.pipeline import phonologize_korean,phoneticize_korean

def test_pipeline_layers_are_separate():
    p=phonologize_korean("가"); q=phoneticize_korean("가")
    assert p["syllables"][0]["onset"]=="ㄱ" and q["ipa"]["level"]=="broad" and q["rules"]

def test_rule_trace_is_structured():
    q=phoneticize_korean("국밥")
    assert any(x["rule_id"]=="R008" and x["changed"] for x in q["rules"])
    assert next(x for x in q["rules"] if x["rule_id"]=="R008")["source"]=="NIKL §§23–27"

def test_unknown_boundary_does_not_apply_contextual_rules():
    q=phoneticize_korean("국밥",boundary_mode="unknown")
    assert not any(x["changed"] for x in q["rules"] if x["rule_id"] in {"R002","R003","R004","R005","R006","R007","R008","R009"})

def test_n_insertion_requires_explicit_licensing():
    assert not any(x["changed"] for x in phoneticize_korean("먹이")["rules"] if x["rule_id"]=="R009")
    q=phoneticize_korean("각여름",n_insertion_licensed=True,rule_licenses={"R009:word:각여름:각>여"})
    assert any(x["rule_id"]=="R009" and x["changed"] for x in q["rules"])
    assert q["surface_syllables"][1]["onset"]=="ㄴ"

def test_phrase_n_insertion_requires_phrase_and_license():
    q=phoneticize_korean("무슨 일",boundary_mode="phrase",n_insertion_licensed=True,rule_licenses={"R009:phrase:무슨 일:슨>일"})
    assert q["surface_syllables"][2]["onset"]=="ㄴ"

import pytest
from korean_ukrainian.pipeline import analyze_korean
from korean_ukrainian.correspondence import rank_candidates
from korean_ukrainian.rules import apply_ordered_rules

def test_analyze_korean_rejects_mixed_script_instead_of_filtering():
    with pytest.raises(ValueError, match="unsupported non-Hangul"):
        analyze_korean("가A")

def test_candidate_ranking_exposes_mapping_penalty_components():
    ranked = rank_candidates(
        {"consonantal":"1","sonorant":"0"},
        [
            {"candidate_id":"A","features":{"consonantal":"1","sonorant":"0"},
             "context_penalty":2.0,"phonotactic_penalty":1.0,"orthographic_penalty":0.0},
            {"candidate_id":"B","features":{"consonantal":"1","sonorant":"1"},
             "context_penalty":0.0,"phonotactic_penalty":0.0,"orthographic_penalty":0.0},
        ],
        {"consonantal":1.0,"sonorant":1.0},
    )
    assert ranked[0]["candidate_id"] == "B"
    assert ranked[0]["score_type"] == "heuristic_cost"
    assert "feature_cost" in ranked[0] and "total_cost" in ranked[0]

def test_morphological_fortition_requires_explicit_license():
    from korean_ukrainian.phonology import parse_syllables
    items = parse_syllables("신고")
    apply_ordered_rules(items, rule_ids=["R010"], boundary_mode="same_word")
    assert items[1].onset == "ㄱ"
    items = parse_syllables("신고")
    apply_ordered_rules(items, rule_ids=["R010"], boundary_mode="same_word",
                        rule_licenses={"R010:stem_n_m+suffix:신고:신>고"})
    assert items[1].onset == "ㄲ"



def test_sourced_lexical_pronunciation_overrides_cover_known_exceptions():
    from korean_ukrainian.pipeline import phoneticize_korean
    expected = {
        "값없다": "ka.bʌp̚.t͈a",
        "의견란": "ɰiː.ɡjʌn.nan",
        "읽고": "il.k͈o",
        "읽다": "ik̚.t͈a",
        "읽어": "il.ɡʌ",
        "읽는": "iŋ.nɯn",
        "읽지": "ik̚.tɕ͈i",
        "맑게": "mal.k͈e",
        "맑고": "mal.k͈o",
        "맑다": "mak̚.t͈a",
        "밝기": "pal.k͈i",
        "닭고기": "tak̚.k͈o.ɡi",
        "이중성": "iː.dʑuŋ.s͈ʌŋ",
    }
    for word, ipa in expected.items():
        result = phoneticize_korean(word)
        assert result["ipa"]["ipa"] == ipa, word
        assert any(rule["rule_id"] == "LEXICON" and rule["status"] == "lexical-override"
                   for rule in result["rules"]), word


def test_lexical_ㄺ_rules_do_not_overgeneralize_to_noun_forms():
    from korean_ukrainian.pipeline import phoneticize_korean
    assert phoneticize_korean("닭고기")["ipa"]["ipa"] == "tak̚.k͈o.ɡi"
    assert phoneticize_korean("읽고")["ipa"]["ipa"] == "il.k͈o"
    assert phoneticize_korean("닭이")["ipa"]["ipa"] == "tal.ɡi"


def test_lexical_pronunciation_keeps_phrase_level_n_insertion_working():
    from korean_ukrainian.pipeline import phoneticize_korean
    result = phoneticize_korean("무슨 일", boundary_mode="phrase", n_insertion_licensed=True,
                                 rule_licenses={"R009:phrase:무슨 일:슨>일"})
    assert result["surface_syllables"][2]["onset"] == "ㄴ"



def test_ipa_tokenizer_accepts_length_marks_in_lexical_pronunciations():
    from korean_ukrainian.pipeline import tokenize_ipa
    assert tokenize_ipa("ɰiː.ɡjʌn.nan") == ["ɰ", "i", "ɡ", "j", "ʌ", "n", "n", "a", "n"]




def test_provisional_lexical_target_never_leaks_as_accepted_orthography():
    from korean_ukrainian.pipeline import transliterate_korean

    result = transliterate_korean("못잃어")
    assert result["lexical_target_reference_status"] == "provisional"
    assert result["ukrainian_orthography"] is None
    assert result["target_status"] == "unavailable"
    assert result["target_unavailable_reason"] == "lexical_target_reference_provisional"
    assert result["candidate_orthography"]
    assert result["candidate_status"] == "provisional"


def test_python_transliteration_uses_ipa_derived_target_and_keeps_lexical_target_as_reference():
    from korean_ukrainian.pipeline import transliterate_korean, render_sequence
    for word, expected_reference, expected_reference_status in (
        ("값없다", "кабоптта", "model-selected"),
        ("의견란", "ийґйоннан", "provisional"),
    ):
        value = transliterate_korean(word)
        assert value["lexical_target_reference"] == expected_reference
        assert value["lexical_target_reference_status"] == expected_reference_status
        if value["ipa_is_diagnostic_only"]:
            # Diagnostic-only IPA is not promoted to an orthographic result.
            assert value["ukrainian_orthography"] is None
            assert value["target_status"] == "unresolved"
            assert value["target_unavailable_reason"] == "unresolved_korean_phonology"
            assert value["lexical_target_comparison"] == "unavailable_without_ipa_target"
        elif expected_reference_status == "provisional":
            # Provisional target mappings are candidate-only, not accepted output.
            assert value["ukrainian_orthography"] is None
            assert value["target_status"] == "unavailable"
            assert value["target_unavailable_reason"] == "lexical_target_reference_provisional"
            assert value["candidate_orthography"] == expected_reference
            assert value["candidate_status"] == "provisional"
            assert value["lexical_target_comparison"] == "unavailable_without_ipa_target"
        else:
            assert value["ukrainian_orthography"] is not None
            assert value["target_status"] == expected_reference_status
            assert value["lexical_target_comparison"] in {"matches_reference", "differs_from_reference"}
            assert "source IPA" in value["selection_status"]
        assert "author-designed" not in value["selection_status"]

def test_target_selection_skips_unmapped_feature_nearest_candidates():
    from korean_ukrainian.pipeline import _select_target
    target = {"segments": [
        {"target": {"candidates": [
            {"candidate_id": "unmapped-nearest", "grapheme": "?", "mapping_id": None, "score": 0.0},
            {"candidate_id": "mapped-next", "grapheme": "а", "mapping_id": "MAP-1", "score": 1.0},
        ]}},
    ]}
    selected = _select_target(target)
    assert selected is not None
    assert selected["segments"][0]["candidate_id"] == "mapped-next"


def test_target_selection_fails_closed_when_no_explicit_ipa_mapping_exists():
    from korean_ukrainian.pipeline import _select_target
    target = {"segments": [
        {"target": {"candidates": [
            {"candidate_id": "feature-nearest-but-unmapped", "grapheme": "а", "mapping_id": None, "score": 0.0},
        ]}},
    ]}
    assert _select_target(target) is None



def test_python_lexical_target_reference_cannot_override_ipa_adapter_output(monkeypatch):
    import korean_ukrainian.pipeline as pipeline
    monkeypatch.setattr(
        pipeline,
        "render_ipa_sequence_to_ukrainian",
        lambda ipa, *, allow_provisional=False: {
            "ipa": ipa,
            "status": "model-selected",
            "reason": None,
            "ukrainian_orthography": "тест",
            "segments": [],
            "ignored_source_markers": [],
            "renderer": "korean_ipa_correspondence",
            "score_type": "explicit_correspondence_not_probability",
        },
    )
    result = pipeline.transliterate_korean("값없다")
    assert result["ukrainian_orthography"] == "тест"
    assert result["lexical_target_reference"] == "кабоптта"
    assert result["lexical_target_comparison"] == "differs_from_reference"
    assert result["target_status"] == "model-selected"

def test_second_pass_sourced_lexical_pronunciations_match_shared_ipa_data():
    from korean_ukrainian.pipeline import phoneticize_korean
    expected = {
        "꽃잎": "k͈on.nip̚",
        "밭이": "pa.tɕʰi",
        "밭을": "pa.tʰɯl",
        "넓네": "nʌl.le",
        "없다": "ʌːp̚.t͈a",
        "없는": "ʌːm.nɯn",
        "국물": "kuŋ.mul",
        "떡볶이": "t͈ʌk̚.p͈o.k͈i",
        "옷이": "o.ɕi",
    }
    for word, ipa in expected.items():
        result = phoneticize_korean(word)
        assert result["ipa"]["ipa"] == ipa, word
        assert any(rule["rule_id"] == "LEXICON" and rule["status"] == "lexical-override"
                   for rule in result["rules"]), word




def test_water_price_compound_fortis_survives_attached_particle_without_generalizing():
    from korean_ukrainian.pipeline import phoneticize_korean

    water_price = phoneticize_korean("물가로")
    assert water_price["surface_hangul"] == "물까로"
    assert water_price["ipa"]["ipa"] == "mul.k͈a.ɾo"
    assert any(
        rule.get("rule_id") == "R014"
        and rule.get("status") == "established"
        and rule.get("license_context") == "R014:compound:물가로:물>가"
        for rule in water_price["rules"]
    )

    negative_control = phoneticize_korean("결과로")
    assert negative_control["surface_hangul"] == "결과로"
    assert not any(
        rule.get("rule_id") == "R014" and rule.get("status") == "established"
        for rule in negative_control["rules"]
    )


def test_source_attested_ipa_discrepancy_forms_use_exact_licensed_nikl_rules():
    from korean_ukrainian.pipeline import phoneticize_korean

    expected = {
        "팔자걸음": ("팔짜거름", "R012", "R012:sino_ryeon:팔자걸음:팔>자"),
        "정신병자네": ("정신뼝자네", "R014", "R014:compound:정신병자네:신>병"),
        "보일거라": ("보일꺼라", "R013", "R013:adnominal_l:보일거라:일>거"),
        "없을듯": ("업쓸뜯", "R013", "R013:adnominal_l:없을듯:을>듯"),
        "안할듯": ("안할뜯", "R013", "R013:adnominal_l:안할듯:할>듯"),
    }
    for word, (surface, rule_id, license_context) in expected.items():
        result = phoneticize_korean(word)
        assert result["surface_hangul"] == surface, word
        assert any(
            rule.get("rule_id") == rule_id
            and rule.get("status") in {"established", "partially-conditional"}
            and rule.get("changed") is True
            and rule.get("license_context") == license_context
            for rule in result["rules"]
        ), word

    none = phoneticize_korean("없을듯")
    assert any(
        rule.get("rule_id") == "R002"
        and rule.get("changed") is True
        and rule.get("license_context") == "R002:formal:없을듯:없>을"
        for rule in none["rules"]
    )

    exact_forms = {
        "많을거같이": "을>거",
        "해줄것": "줄>것",
        "내릴수있는": "릴>수",
        "존중시킬수도있지만": "킬>수",
    }
    for word, pair in exact_forms.items():
        result = phoneticize_korean(word)
        assert any(
            rule.get("rule_id") == "R013"
            and rule.get("status") == "established"
            and rule.get("changed") is True
            and rule.get("license_context") == f"R013:adnominal_l:{word}:{pair}"
            for rule in result["rules"]
        ), word


def test_source_backed_rule_license_lookup_splits_exact_eojeols_in_sentences():
    from korean_ukrainian.phonology import parse_syllables
    from korean_ukrainian.rules import _source_backed_rule_licenses

    items = parse_syllables("물가로 계산한다")
    boundaries = [(item.text, item.boundary_after) for item in items]
    licenses = _source_backed_rule_licenses(items, "same_word")
    assert "R014:compound:물가로:물>가" in licenses, {"boundaries": boundaries, "licenses": sorted(licenses)}


def test_source_backed_eojeol_licenses_apply_inside_sentences_without_substring_generalization():
    from korean_ukrainian.pipeline import phoneticize_korean

    cases = [
        ("물가로 계산한다", "물까로", "R014", "R014:compound:물가로:물>가"),
        ("팔자걸음 보인다", "팔짜거름", "R012", "R012:sino_ryeon:팔자걸음:팔>자"),
        ("정신병자네 하고 웃는다", "정신뼝자네", "R014", "R014:compound:정신병자네:신>병"),
        ("보일거라 생각한다", "보일꺼라", "R013", "R013:adnominal_l:보일거라:일>거"),
        ("거의 없을듯", "업쓸뜯", "R013", "R013:adnominal_l:없을듯:을>듯"),
        ("안할듯 보인다", "안할뜯", "R013", "R013:adnominal_l:안할듯:할>듯"),
    ]
    for sentence, surface_fragment, rule_id, license_context in cases:
        result = phoneticize_korean(sentence)
        assert surface_fragment in result["surface_hangul"], sentence
        assert any(
            rule.get("rule_id") == rule_id
            and rule.get("changed") is True
            and rule.get("license_context") == license_context
            for rule in result["rules"]
        ), sentence

    no_space_generalization = [
        ("많을거같은 보인다", "많을거같은"),
        ("내릴수있다", "내릴수있다"),
        ("존중시킬수있다", "존중시킬수있다"),
        ("유사성은 있다", "유사성"),
    ]
    for sentence, token in no_space_generalization:
        result = phoneticize_korean(sentence)
        assert not any(
            rule.get("rule_id") == "R013"
            and rule.get("changed")
            and token in (rule.get("license_context") or "")
            for rule in result["rules"]
        ), sentence

    lexical = phoneticize_korean("혐오증 생겼다")
    assert "혀모쯩" in lexical["surface_hangul"]
    assert any(rule.get("rule_id") == "LEXICON" for rule in lexical["rules"])


def test_nikl_dictionary_hyeomojeung_is_an_exact_provisional_lexical_override():
    from korean_ukrainian.pipeline import phoneticize_korean, transliterate_korean

    pronunciation = phoneticize_korean("혐오증")
    assert pronunciation["surface_hangul"] == "혀모쯩"
    assert pronunciation["ipa"]["ipa"] == "hjʌ.mo.tɕ͈ɯŋ"
    assert any(
        rule.get("rule_id") == "LEXICON" and rule.get("status") == "lexical-override"
        for rule in pronunciation["rules"]
    )

    target = transliterate_korean("혐오증")
    assert target["ukrainian_orthography"] is None
    assert target["target_status"] == "unavailable"
    assert target["candidate_orthography"] == "гьомоччин"
    assert target["candidate_status"] == "provisional"


def test_second_pass_lexical_targets_are_references_not_ukrainian_overrides():
    from korean_ukrainian.pipeline import transliterate_korean, render_sequence
    expected = {
        "꽃잎": "кконніп",
        "밭이": "пач'і",
        "밭을": "пат'ил",
        "넓네": "нолле",
        "없다": "оптта",
        "없는": "омнин",
        "국물": "кунмул",
        "떡볶이": "ттокппоккі",
        "옷이": "оші",
    }
    for word, reference in expected.items():
        result = transliterate_korean(word)
        assert result["lexical_target_reference"] == reference, word
        assert result["ukrainian_orthography"] is not None, word
        assert result["target_status"] in {"model-selected", "provisional"}, word
        assert result["lexical_target_comparison"] in {"matches_reference", "differs_from_reference"}, word


def test_seoul_station_uses_sourced_surface_ipa_without_requiring_upi_selection():
    from korean_ukrainian.pipeline import transliterate_korean
    result = phoneticize_korean("서울역")
    assert result["ipa"]["ipa"] == "sʌ.ul.ljʌk̚"
    target = transliterate_korean("서울역")
    assert target["ukrainian_orthography"] == "соулльок"
    assert target["target_status"] == "model-selected"
    assert target["selected_candidate_is_output_source"] is False

def test_python_surface_ipa_matches_nikl_19_and_18_for_dongnimmun():
    result=phoneticize_korean("독립문")
    assert [x["onset"] for x in result["surface_syllables"]]==["ㄷ","ㄴ","ㅁ"]
    assert [x["coda"] for x in result["surface_syllables"]]==["ㅇ","ㅁ","ㄴ"]
    assert result["ipa"]["ipa"]=="toŋ.nim.mun"


def test_g2pk_differential_script_has_valid_python_syntax():
    import ast
    from pathlib import Path
    script = Path(__file__).resolve().parents[1] / "scripts" / "compare-g2pk-engines.py"
    ast.parse(script.read_text(encoding="utf-8"), filename=str(script))


def test_python_g2pk_surface_differential_against_pinned_js_port_fixture():
    import json
    import sys
    import warnings
    from pathlib import Path
    import pytest

    if sys.version_info >= (3, 13):
        pytest.skip("the optional g2pK extra is declared only for Python <3.13")
    try:
        from g2pk import G2p
    except ImportError as exc:
        pytest.fail(f"g2pK should be installed by the dev extra on Python {sys.version_info.major}.{sys.version_info.minor}: {exc}")

    root = Path(__file__).resolve().parents[1]
    fixture = json.loads((root / "tests/fixtures/g2pk-surface-regression.json").read_text(encoding="utf-8"))
    g2p = G2p()
    rows = []
    for case in fixture["cases"]:
        python_surface = str(g2p(case["input"]))
        assert python_surface == case["pythonG2pkSurface"], case["input"] + ": recorded Python g2pK result changed"
        rows.append({
            "input": case["input"],
            "phenomenon": case["phenomenon"],
            "pinned_js_port_surface": case["expectedSurface"],
            "recorded_python_surface": case["pythonG2pkSurface"],
            "python_g2pk_surface": python_surface,
            "equal": python_surface == case["expectedSurface"],
            "ipa_gold_status": case["ipaGoldStatus"],
            "differential_status": case["differentialStatus"],
            "practical_adapter_surface": case.get("normativeSurface"),
        })
    mismatches = [row for row in rows if not row["equal"]]
    # These are known, evidence-backed raw JS g2pK-port divergences, not
    # current browser-engine outputs or interchangeable IPA gold. Keep the
    # practical port contract visible while guarding against silent drift.
    expected_mismatches = {
        "넓죽하다": {"js_port": "널쭈카다", "python": "넙쭈카다"},
        "읽고": {"js_port": "익꼬", "python": "일꼬"},
    }
    assert {row["input"] for row in mismatches} == set(expected_mismatches)
    by_input = {case["input"]: case for case in fixture["cases"]}
    for row in mismatches:
        expected = expected_mismatches[row["input"]]
        case = by_input[row["input"]]
        assert row["pinned_js_port_surface"] == expected["js_port"]
        assert row["python_g2pk_surface"] == expected["python"]
        assert case["normativeSurface"] == expected["python"], row["input"]
        assert case["expectedSurface"] != case["normativeSurface"], row["input"]
        assert case["normativeEvidenceStatus"] in {"direct-NIKL-example", "direct-NIKL-QA"}
        assert row["practical_adapter_surface"] == expected["python"]
        assert row["differential_status"] == "raw-js-port-diverges-python-matches-nikl-practical-adapter-corrects"
    report = {
        "kind": "diagnostic-only",
        "rows_compared": len(rows),
        "equal": len(rows) - len(mismatches),
        "different": len(mismatches),
        "ipa_comparison": "not_performed",
        "mismatches": mismatches,
    }
    warnings.warn("PYTHON_G2PK_DIFFERENTIAL_REPORT=" + json.dumps(report, ensure_ascii=False), UserWarning)
    assert len(rows) == len(fixture["cases"]) == 20


def test_python_ipa_inventory_matches_browser_surface_segments():
    from korean_ukrainian.pipeline import tokenize_ipa, source_features_for_ipa
    tokens = ("ɡ", "dʑ", "s͈", "ɕ͈", "tɕ͈", "tɕʰ", "k͈")
    for token in tokens:
        assert tokenize_ipa(token) == [token]
        assert source_features_for_ipa(token), token
    assert "".join(tokenize_ipa("s͈ɕ͈dʑɡ")) == "s͈ɕ͈dʑɡ"
    assert source_features_for_ipa("ɡ")["voice"] == "1"
    assert source_features_for_ipa("dʑ")["voice"] == "1"
    assert source_features_for_ipa("ɕ͈")["palatalized"] == "1"


@pytest.mark.parametrize("ipa", ["", " " + chr(9) + chr(10), "...", " . # "])
def test_ipa_adapter_rejects_empty_or_boundary_only_input(ipa):
    from korean_ukrainian.pipeline import map_ipa_to_ukrainian

    with pytest.raises(ValueError, match="at least one supported segment"):
        map_ipa_to_ukrainian(ipa)


@pytest.mark.parametrize("ipa", [None, 7, [], {}])
def test_ipa_adapter_rejects_non_string_input(ipa):
    from korean_ukrainian.pipeline import map_ipa_to_ukrainian

    with pytest.raises(TypeError, match="IPA input must be a string"):
        map_ipa_to_ukrainian(ipa)


def test_ipa_adapter_still_accepts_a_supported_segment():
    from korean_ukrainian.pipeline import map_ipa_to_ukrainian

    result = map_ipa_to_ukrainian("a")
    assert len(result["segments"]) == 1
    assert result["segments"][0]["source_ipa"] == "a"


def test_unlicensed_complex_coda_lookalike_is_explicitly_unresolved_and_fails_closed():
    from korean_ukrainian.pipeline import phoneticize_korean, transliterate_korean

    word = "앉어라"
    analysis = phoneticize_korean(word)
    assert analysis["pronunciation_status"] == "unresolved"
    assert any(
        item["rule_id"] == "R002"
        and item["input_span"] == word
        and item["status"] == "unresolved-no-exact-license"
        for item in analysis["unresolved_contexts"]
    )
    result = transliterate_korean(word)
    assert result["ukrainian_orthography"] is None
    assert result["target_status"] == "unresolved"
    assert result["selection_status"] == "unresolved_due_to_ambiguous_korean_phonology"
    assert result["target_analysis"]["status"] == "unresolved_due_to_ambiguous_korean_phonology"


def test_source_backed_complex_coda_lexicon_entry_resolves_its_own_pronunciation():
    from korean_ukrainian.pipeline import phoneticize_korean

    analysis = phoneticize_korean("값어치")
    assert analysis["pronunciation_status"] == "provisional"
    assert analysis["unresolved_contexts"] == []


def test_provisional_lexical_target_without_reference_never_becomes_accepted():
    from korean_ukrainian.pipeline import phoneticize_korean, transliterate_korean

    analysis = phoneticize_korean("한자")
    assert analysis["ipa"]["ipa"] == "haːn.tɕ͈a"
    result = transliterate_korean("한자")
    assert result["ukrainian_orthography"] is None
    assert result["target_status"] == "unavailable"
    assert result["target_unavailable_reason"] == "lexical_target_reference_provisional"


def test_nikl_sino_korean_rieul_fortition_has_direct_qna_attestation():
    from korean_ukrainian.pipeline import phoneticize_korean

    analysis = phoneticize_korean("실수")
    # Broad IPA intentionally keeps the sibilant allophone at [s]; the NIKL Q&A attests the Hangul surface and fortition, not a narrow [ɕ] transcription.
    assert analysis["ipa"]["ipa"] == "sil.s͈u"
    trace = next(item for item in analysis["rules"] if item["rule_id"] == "R012" and item["changed"])
    assert "실수" in trace["license_context"]
    assert "qna_seq=330843" in trace["source"]


def test_nikl_attested_l_ge_ending_has_sourced_fortition():
    from korean_ukrainian.pipeline import phoneticize_korean, transliterate_korean

    analysis = phoneticize_korean("할게")
    assert analysis["pronunciation_status"] == "provisional"
    assert analysis["ipa"]["ipa"] == "hal.k͈e"
    trace = next(item for item in analysis["rules"] if item["rule_id"] == "R013" and item["changed"])
    assert "attested_l_ge_ending" in trace["license_context"]
    assert "qna_seq=330963" in trace["source"]
    result = transliterate_korean("할게")
    assert result["phonetics"]["ipa"]["ipa"] == "hal.k͈e"


def test_unambiguous_productive_tensification_remains_available():
    from korean_ukrainian.pipeline import phoneticize_korean

    analysis = phoneticize_korean("국밥")
    assert analysis["pronunciation_status"] == "provisional"
    assert analysis["ipa"]["ipa"] == "kuk̚.p͈ap̚"


@pytest.mark.parametrize(
    ("word", "rule_id"),
    [
        ("쌓아", "R003"),
        ("넋하고", "R004"),
        ("갇이", "R007"),
        ("긁고", "R008"),
    ],
)
def test_native_engine_marks_unlicensed_ambiguous_ipa_as_diagnostic_only(word, rule_id):
    from korean_ukrainian.pipeline import phoneticize_korean, transliterate_korean

    analysis = phoneticize_korean(word)
    assert analysis["pronunciation_status"] == "unresolved", word
    assert analysis["ipa_status"] == "diagnostic_only_unresolved_pronunciation", word
    assert analysis["ipa_is_diagnostic_only"] is True, word
    assert analysis["ipa_status_reason"] == "unresolved_morphophonological_context", word
    assert analysis["ipa"]["status"] == "diagnostic_only_unresolved_pronunciation", word
    assert analysis["ipa"]["is_diagnostic_only"] is True, word
    assert analysis["ipa"]["status_reason"] == "unresolved_morphophonological_context", word
    assert any(item["rule_id"] == rule_id for item in analysis["unresolved_contexts"]), word

    result = transliterate_korean(word)
    assert result["ipa_status"] == "diagnostic_only_unresolved_pronunciation", word
    assert result["ipa_is_diagnostic_only"] is True, word
    assert result["ukrainian_orthography"] is None, word
    assert result["target_status"] == "unresolved", word
    assert result["selected_candidate"] is None, word


@pytest.mark.parametrize("word", ["먹이", "일본", "실수", "밭에", "국밥"])
def test_native_engine_does_not_mark_unrelated_or_resolved_contexts_unresolved(word):
    from korean_ukrainian.pipeline import phoneticize_korean, transliterate_korean

    analysis = phoneticize_korean(word)
    assert analysis["pronunciation_status"] == "provisional", word
    assert analysis["ipa_status"] == "provisional", word
    assert analysis["ipa_is_diagnostic_only"] is False, word
    assert analysis["unresolved_contexts"] == [], word

    result = transliterate_korean(word)
    assert result["ipa_status"] == "provisional", word
    assert result["ipa_is_diagnostic_only"] is False, word


def test_sourced_lexical_override_marks_ipa_provisional_not_diagnostic_only():
    from korean_ukrainian.pipeline import phoneticize_korean

    analysis = phoneticize_korean("값어치")
    assert analysis["pronunciation_status"] == "provisional"
    assert analysis["ipa_status"] == "provisional"
    assert analysis["ipa_is_diagnostic_only"] is False
    assert analysis["ipa_status_reason"] is None
    assert analysis["ipa"]["status"] == "provisional"
    assert analysis["ipa"]["is_diagnostic_only"] is False
    assert analysis["ipa"]["status_reason"] is None


def test_native_engine_applies_direct_nikl_n_insertion_example_without_caller_license():
    from korean_ukrainian.pipeline import phoneticize_korean

    result = phoneticize_korean("한여름")
    assert result["surface_hangul"] == "한녀름"
    assert result["surface_syllables"][1]["onset"] == "ㄴ"
    trace = next(item for item in result["rules"] if item["rule_id"] == "R009")
    assert trace["changed"] is True
    assert trace["license_context"] == "R009:word:한여름:한>여"
    assert trace["source"].startswith("NIKL §29")
    assert result["pronunciation_status"] == "provisional"
    assert result["ipa_is_diagnostic_only"] is False


def test_native_engine_keeps_unlisted_n_insertion_candidate_conservative():
    from korean_ukrainian.pipeline import phoneticize_korean

    result = phoneticize_korean("각여름")
    assert not any(item["rule_id"] == "R009" and item["changed"] for item in result["rules"])
    assert not any(item.get("license_context") == "R009:word:각여름:각>여" for item in result["rules"])



def test_shared_ipa_target_renderer_is_owned_by_clippyfirst_core(monkeypatch):
    from korean_ukrainian import pipeline

    def fake_renderer(ipa, *, allow_provisional=False):
        target = {"a": "а", "b": "б"}[ipa]
        return {
            "ipa": ipa,
            "status": "model-selected",
            "reason": None,
            "ukrainian_orthography": target,
            "segments": [{
                "source_ipa": ipa,
                "target_grapheme": target,
                "mapping_id": "TEST-MAP",
                "mapping_status": "model-selected",
                "source_syllable_index": 0,
                "source_word_index": 0,
            }],
            "ignored_source_markers": [],
            "renderer": "korean_ipa_correspondence",
            "score_type": "explicit_correspondence_not_probability",
        }

    monkeypatch.setattr(pipeline, "render_ipa_sequence_to_ukrainian", fake_renderer)

    result = pipeline.render_ipa_analysis_to_ukrainian(
        "안녕, 세계!",
        [{"ipa": "a"}, {"ipa": "b"}],
        pronunciation_surface="안녕, 세계!",
        phonetics={"status": "test"},
        ipa={"ipa": "a b"},
        pronunciation_engine="test-engine",
    )

    assert result["ukrainian_orthography"] == "а, б!"
    assert result["target_status"] == "model-selected"
    assert result["selection_status"].startswith(
        "source IPA → Korean-specific licensed correspondence"
    )
    assert [item["ipa"] for item in result["target_analysis"]] == ["a", "b"]

def test_shared_ipa_target_renderer_fails_closed_on_word_analysis_misalignment(monkeypatch):
    from korean_ukrainian import pipeline

    monkeypatch.setattr(
        pipeline, "map_ipa_to_ukrainian",
        lambda ipa, adapter=None: {"ipa": ipa},
    )
    monkeypatch.setattr(
        pipeline, "_select_target",
        lambda target: {"segments": [{
            "grapheme": "а",
            "source_boundary_before": None,
            "candidate_id": "test",
        }]},
    )

    result = pipeline.render_ipa_analysis_to_ukrainian(
        "안녕 세계",
        [{"ipa": "a"}],
        pronunciation_surface="안녕 세계",
        phonetics={},
        ipa={"ipa": "a"},
        pronunciation_engine="test-engine",
    )

    assert result["ukrainian_orthography"] is None
    assert result["target_status"] == "unavailable"
    assert any(
        item.get("reason") == "missing_word_ipa_analysis"
        for item in result["target_analysis"]
    )



def test_nikl_section_24_exact_form_licenses_render_correct_surface_ipa():
    expected = {
        "닮다": ("tam.t͈a", "닮>다"),
        "넘게": ("nʌm.k͈e", "넘>게"),
    }
    for word, (ipa, pair) in expected.items():
        result = phoneticize_korean(word)
        assert result["ipa"]["ipa"] == ipa, word
        trace = next(item for item in result["rules"] if item["rule_id"] == "R010")
        assert trace["changed"], word
        assert trace["license_context"] == f"R010:stem_n_m+suffix:{word}:{pair}", word
        assert not any(item["rule_id"] == "R010" for item in result["unresolved_contexts"]), word
def test_soft_morphology_is_explicit_and_keeps_heuristic_provenance():
    from korean_ukrainian.pipeline import phoneticize_korean, transliterate_korean

    strict = phoneticize_korean("많아보임")
    soft = phoneticize_korean("많아보임", morphology_mode="soft")
    assert strict["pronunciation_status"] == "unresolved"
    assert soft["pronunciation_status"] == "provisional"
    trace = next(rule for rule in soft["rules"] if rule["rule_id"] == "R003")
    assert trace["status"] == "heuristic-low-confidence"
    assert trace["source"] == "soft-heuristic-morphology"
    assert soft["ipa_is_diagnostic_only"] is False

    target = transliterate_korean("많아보임", morphology_mode="soft")
    assert target["morphology_mode"] == "soft"
    assert target["ipa_status"] == "provisional"


def test_cli_exposes_soft_morphology_without_changing_default():
    from korean_ukrainian.cli import build_parser

    strict = build_parser().parse_args(["analyze", "좋아"])
    soft = build_parser().parse_args(["analyze", "좋아", "--morphology-mode", "soft"])
    assert strict.morphology_mode == "strict"
    assert soft.morphology_mode == "soft"


def test_cli_does_not_silently_ignore_soft_mode_for_decomposition():
    import pytest
    from korean_ukrainian.cli import _result

    with pytest.raises(ValueError, match="only with mode='transliterate'"):
        _result("좋아", "decompose", morphology_mode="soft")


def test_nikl_exact_r003_forms_resolve_h_deletion_without_opening_a_productive_heuristic():
    from korean_ukrainian.pipeline import phoneticize_korean

    # NIKL official exact-form evidence: 싫어서 [시러서] and 수많은 [수ː마는].
    # The source validates Korean surface behavior only; it is not IPA or
    # Ukrainian-output gold, and unrelated forms must remain fail-closed.
    expected_surfaces = {"싫어서": (1, "ㄹ"), "수많은": (2, "ㄴ"), "많아서": (1, "ㄴ")}
    for form, (syllable_index, expected_onset) in expected_surfaces.items():
        result = phoneticize_korean(form)
        r003 = [rule for rule in result["rules"] if rule["rule_id"] == "R003"]
        assert any(rule["changed"] for rule in r003), form
        # After ㅎ deletion, the retained ㄹ/ㄴ resyllabifies onto the next
        # vowel-initial syllable in the surface representation.
        assert result["surface_syllables"][syllable_index]["onset"] == expected_onset, form

    unlicensed = phoneticize_korean("많아보임")
    assert not any(rule["rule_id"] == "R003" and rule["changed"] for rule in unlicensed["rules"])


def test_new_exact_form_abstention_recovery_batch_resolves_only_named_pairs():
    from korean_ukrainian.pipeline import phoneticize_korean

    cases = {
        "좃같아서": ("R002", "같>아"),
        "없을듯": ("R002", "없>을"),
        "괜찮아보이는디": ("R003", "찮>아"),
        "많을거같이": ("R003", "많>을"),
        "많이본": ("R003", "많>이"),
        "알잖아아침에": ("R003", "잖>아"),
        "좋아보인다고": ("R003", "좋>아"),
        "좋아해주는": ("R003", "좋>아"),
        "개같이못하고": ("R007", "같>이"),
    }
    for form, (rule_id, pair) in cases.items():
        result = phoneticize_korean(form)
        assert not any(context.get("rule_id") == rule_id and context.get("pair") == pair for context in result.get("unresolved_contexts", [])), (form, result.get("unresolved_contexts"))
        assert result.get("pronunciation_status") != "unresolved", (form, result.get("unresolved_contexts"))
    for form, rule_id in (("많이봄", "R003"), ("좋을거같이", "R007")):
        result = phoneticize_korean(form)
        assert any(context.get("rule_id") == rule_id for context in result.get("unresolved_contexts", [])), form

def test_narrow_research_ipa_never_leaks_into_accepted_ukrainian_output():
    from korean_ukrainian.pipeline import transliterate_korean

    result = transliterate_korean("녀", ipa_level="narrow")
    assert result["ipa"]["ipa"] == "ɲjʌ̹"
    assert result["ipa"]["transcription_profile"]["target_compatible"] is False
    assert result["ukrainian_orthography"] is None
    assert result["target_status"] == "unavailable"
    assert result["target_unavailable_reason"] == "narrow_ipa_profile_not_target_compatible"



def test_research_lexical_overrides_can_be_disabled_for_ablation():
    full = phoneticize_korean("사람")
    ablated = phoneticize_korean("사람", include_research_lexical=False)

    assert full["ipa"]["ipa"] != ablated["ipa"]["ipa"]
    assert full["lexical_policy"] == "research-overlays-included"
    assert ablated["lexical_policy"] == "research-overlays-excluded"

    full_entries = [
        trace for trace in full["rules"]
        if trace.get("input_kind") == "variant-aware-research"
    ]
    ablated_entries = [
        trace for trace in ablated["rules"]
        if trace.get("input_kind") == "variant-aware-research"
    ]
    assert full_entries
    assert any(trace.get("status") == "research-lexical-excluded" for trace in ablated_entries)


def test_research_lexical_ablation_excludes_both_research_input_kinds():
    for word, input_kind in [("끌다", "kozak-research-only"), ("사람", "variant-aware-research")]:
        full = phoneticize_korean(word)
        ablated = phoneticize_korean(word, include_research_lexical=False)

        assert any(trace.get("input_kind") == input_kind for trace in full["rules"])
        assert any(
            trace.get("input_kind") == input_kind
            and trace.get("status") == "research-lexical-excluded"
            for trace in ablated["rules"]
        )

def test_r013_same_eojeol_license_is_retained_when_phrase_mode_is_enabled():
    from korean_ukrainian.pipeline import phoneticize_korean

    result = phoneticize_korean("보일거라 생각한다", boundary_mode="phrase")
    assert "보일꺼라" in result["surface_hangul"]
    assert any(
        rule.get("rule_id") == "R013"
        and rule.get("changed") is True
        and rule.get("license_context") == "R013:adnominal_l:보일거라:일>거"
        for rule in result["rules"]
    )


def test_r013_phrase_licenses_match_exact_adjacent_eojeol_pairs_inside_sentences():
    from korean_ukrainian.pipeline import phoneticize_korean

    cases = [
        ("해 줄 것 같다", "껃", "줄 것", "줄>것"),
        ("많을 거 같이", "꺼", "많을 거", "을>거"),
    ]
    for sentence, surface_fragment, phrase_form, pair in cases:
        result = phoneticize_korean(sentence, boundary_mode="phrase")
        assert surface_fragment in result["surface_hangul"], sentence
        expected_context = f"R013:phrase:{phrase_form}:{pair}"
        assert any(
            rule.get("rule_id") == "R013"
            and rule.get("changed") is True
            and rule.get("license_context") == expected_context
            for rule in result["rules"]
        ), sentence

    # The source-context-backed same-eojeol licenses remain exact-form gated
    # even when the surrounding sentence is processed in phrase mode.
    for sentence, token, pair in (
        ("해줄것 같다", "해줄것", "줄>것"),
        ("많을거같이 보인다", "많을거같이", "을>거"),
    ):
        result = phoneticize_korean(sentence, boundary_mode="phrase")
        assert any(
            rule.get("rule_id") == "R013"
            and rule.get("changed") is True
            and rule.get("license_context") == f"R013:adnominal_l:{token}:{pair}"
            for rule in result["rules"]
        ), sentence


def test_r013_attested_l_ge_license_does_not_leak_to_another_same_pair_in_sentence():
    from korean_ukrainian.pipeline import phoneticize_korean

    # The first eojeol is a complete attested -ㄹ게 ending. The second contains
    # the same adjacent syllables inside a longer eojeol and is not that ending.
    result = phoneticize_korean("할게 할게다")
    assert result["surface_hangul"] == "할께 할게다"


def test_context_adjudication_ledger_forms_apply_in_full_ugtphon_sentences():
    import csv
    from pathlib import Path
    from korean_ukrainian.pipeline import phoneticize_korean

    ledger_path = (
        Path(__file__).resolve().parents[1]
        / "research"
        / "kozak-kim-context-adjudication-2026-11-05.csv"
    )
    with ledger_path.open(encoding="utf-8", newline="") as handle:
        rows = list(csv.DictReader(handle))

    for row in rows:
        if row["decision"] != "FIX_EXACT_FORM_LICENSE":
            continue
        source_sentence = row["full_context"]
        safe_sentence = "".join(
            char for char in source_sentence
            if char.isspace() or "가" <= char <= "힣"
        )
        assert row["token"] in safe_sentence
        result = phoneticize_korean(safe_sentence)
        expected_fragment = "k͈ʌ" if "k͈ʌ" in row["reference_ipa"] else "s͈u"
        assert expected_fragment in result["ipa"]["ipa"], (
            row["source_row_id"] + ":" + row["token"]
        )
        trace = next(
            trace for trace in result["rules"] if trace.get("rule_id") == "R013"
        )
        assert trace["changed"], row["source_row_id"] + ":" + row["token"]
        expected_context = f"R013:adnominal_l:{row['token']}:{row['licensed_pair']}"
        assert expected_context in trace["license_contexts"], (
            row["source_row_id"] + ":" + row["token"],
            trace["license_contexts"],
        )
        assert any(
            item["word_form"] == row["token"]
            and item["pair"] == row["licensed_pair"]
            and expected_context in item["license_contexts"]
            for item in trace["applied_occurrences"]
        ), row["source_row_id"] + ":" + row["token"]


def test_r013_rule_trace_preserves_multiple_exact_licenses_per_sentence():
    from korean_ukrainian.pipeline import phoneticize_korean

    sentence = (
        "상대를 존중하는 것은 합리적이고 타당한 논리로 "
        "존중시킬수도있지만 저런 물리적 힘이 있음에도 "
        "자기를 공격하지않는 그런곳에서도 나오는 존중이 엄청나게 크다고함 "
        "힘에 의해 내릴수있는 어떤 갑질 논리가 아닌곳에서 처음 신뢰가 시작된다고함"
    )
    result = phoneticize_korean(sentence)
    trace = next(item for item in result["rules"] if item["rule_id"] == "R013")
    expected = {
        "R013:adnominal_l:존중시킬수도있지만:킬>수",
        "R013:adnominal_l:내릴수있는:릴>수",
    }
    assert expected.issubset(set(trace["license_contexts"]))
    by_word = {
        item["word_form"]: item
        for item in trace["applied_occurrences"]
        if item["word_form"] in {"존중시킬수도있지만", "내릴수있는"}
    }
    assert set(by_word) == {"존중시킬수도있지만", "내릴수있는"}
    assert by_word["존중시킬수도있지만"]["pair"] == "킬>수"
    assert by_word["내릴수있는"]["pair"] == "릴>수"


def test_resyllabified_ui_preserves_nikl_ㅢ_variants_in_ipa():
    from korean_ukrainian.pipeline import phoneticize_korean, transliterate_korean

    for word, primary, alternate in (
        ("삶의", "sal.mɰi", "sal.me"),
        ("협의", "hjʌ.bɰi", "hjʌ.bi"),
    ):
        result = phoneticize_korean(word)
        assert result["ipa"]["ipa"] == primary
        assert any(
            item["ipa"] == alternate
            for item in result["ipa"]["lexical_alternatives"]
        ), word
        assert result["pronunciation_status"] == "provisional"

    # The IPA variant set is source-backed, but the /ɰi/ → Ukrainian target
    # correspondence remains provisional and must not become accepted output.
    target = transliterate_korean("삶의")
    assert target["ipa"]["ipa"] == "sal.mɰi"
    assert target["ukrainian_orthography"] is None
    assert target["target_status"] == "unavailable"
    assert target["target_unavailable_reason"] == "lexical_target_reference_provisional"
    assert target["candidate_status"] == "provisional"
    assert target["lexical_target_reference"] == "салмий"


def test_resyllabified_coda_exception_for_ui_is_general_not_lexicon_only():
    from korean_ukrainian.pipeline import phoneticize_korean

    # NIKL Rule 5 commentary names 협의[혀븨] as the exception: a preceding
    # coda that becomes the next onset does not trigger ㅢ → [i].
    result = phoneticize_korean("협의", include_research_lexical=False)
    assert result["ipa"]["ipa"] == "hjʌ.bɰi"
    assert result["pronunciation_status"] == "provisional"


def test_lexical_consonant_onset_still_uses_postconsonantal_ui_to_i():
    from korean_ukrainian.pipeline import phoneticize_korean

    result = phoneticize_korean("희망", include_research_lexical=False)
    assert result["ipa"]["ipa"] == "hi.maŋ"

def test_all_40_source_adjudications_are_exposed_by_python_runtime_without_rewriting_ipa():
    from korean_ukrainian.pipeline import phoneticize_korean, transliterate_korean
    from korean_ukrainian.source_adjudications import registry_metadata, source_adjudications_for_input

    metadata = registry_metadata()
    assert metadata == {"version": 1, "accepted_occurrence_count": 40, "adjudication_count": 17}

    expected = {
        "오조오억배": "NUMERAL_VOWEL_TRANSITION",
        "문화체험공간": "CHE험_NO_GLIDE",
        "쇼": "SHOW_ROUNDED_SIBILANT",
        "홍콩영화들": "HONGKONG_MOVIE_N_INSERTION",
        "사전체험": "CHE험_NO_GLIDE",
        "모션어디서": "JEO_LOANWORD_SIBILANT",
        "만듬사전체험때": "CHE험_NO_GLIDE",
        "자기이입하네": "SELF_INSERTION_VOWEL_HIATUS",
        "뿌셔우우": "STYLIZED_UGC_SIBILANT",
        "뿌셔우우우": "STYLIZED_UGC_SIBILANT",
        "아끼셔": "HONORIFIC_SI_EO_CONTRACTION",
        "한국여자로": "KOREAN_WOMAN_N_INSERTION",
        "대한민국": "DAEHANMINGUK_MID_FRONT_VOWEL",
        "첫연애실패후": "FIRST_LOVE_PROSODIC_N_INSERTION",
        "포지션을": "JEO_LOANWORD_SIBILANT",
    }
    for token, family in expected.items():
        matches = source_adjudications_for_input(token)
        assert any(item["case_family"] == family for item in matches), token

    repeated = source_adjudications_for_input("아끼셔")
    assert next(item for item in repeated if item["case_family"] == "HONORIFIC_SI_EO_CONTRACTION")["occurrence_ids"] == [
        "1414", "1417", "1420", "1423", "1426", "1429", "1432", "1435", "1438", "1441", "1444",
        "1447", "1450", "1453", "1456", "1459", "1462", "1465", "1468", "1471", "1474", "1477"
    ]

    compact = phoneticize_korean("홍콩영화들")
    phrase = phoneticize_korean("홍콩 영화들", boundary_mode="phrase", n_insertion_licensed=True)
    assert compact["source_adjudications"][0]["runtime_action"] == "conditional-rule29-explicit-connected-phrase-only"
    assert phrase["source_adjudications"][0]["matched_form"] == "홍콩 영화들"
    assert compact["ipa"]["ipa"] != "" and phrase["ipa"]["ipa"] != ""

    normalized_emoticon_lookalike = "유유유유유유유유유유유유유유유유유유유유"
    assert not source_adjudications_for_input(normalized_emoticon_lookalike)
    assert transliterate_korean("쇼")["source_adjudications"][0]["case_family"] == "SHOW_ROUNDED_SIBILANT"
