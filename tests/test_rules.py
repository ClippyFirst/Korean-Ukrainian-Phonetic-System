from korean_ukrainian import phoneticize_korean
from korean_ukrainian.phonology import parse_syllables
from korean_ukrainian.ipa import realize_syllables
from korean_ukrainian.rules import apply_ordered_rules, apply_rule

def test_final_neutralization():
    items,traces=apply_ordered_rules(parse_syllables("낫"),["R001"]); assert items[0].coda=="ㄷ" and traces[0].changed

def test_nasal_assimilation():
    items,_=apply_ordered_rules(parse_syllables("국민"),["R005"]); assert items[0].coda=="ㅇ"

def test_liquidization():
    items,_=apply_ordered_rules(parse_syllables("신라"),["R006"]); assert items[0].coda=="ㄹ" and items[1].onset=="ㄹ"

def test_palatalization_requires_nikl_formal_morpheme_license_and_ㅣ():
    items,traces=apply_ordered_rules(parse_syllables("굳이"),["R007"])
    assert items[0].coda=="ㄷ" and items[1].onset=="ㅇ"
    assert traces[0].status=="conditional-disabled"

    items,traces=apply_ordered_rules(
        parse_syllables("굳이"),["R007"],
        rule_licenses={"R007:formal_morpheme_i:굳이:굳>이"},
    )
    assert items[0].coda=="" and items[1].onset=="ㅈ"
    assert traces[0].changed

def test_palatalization_does_not_fire_before_vowels_other_than_ㅣ():
    items,traces=apply_ordered_rules(
        parse_syllables("밭에"),["R007"],
        rule_licenses={"R007:formal_morpheme_i:밭에:밭>에"},
    )
    assert items[0].coda=="ㅌ" and items[1].onset=="ㅇ"
    assert not traces[0].changed

def test_dh_suffix_palatalization_is_sequential_r004_then_r007():
    for word, expected_onset in {"굳히다":"ㅊ","닫히다":"ㅊ","묻히다":"ㅊ"}.items():
        items,traces=apply_ordered_rules(
            parse_syllables(word),["R004","R007"],
            rule_licenses={f"R007:dh_suffix_hi:{word}:{word[:1]}>{word[1:2]}"},
        )
        assert items[0].coda==""
        assert items[1].onset==expected_onset
        assert traces[0].changed and traces[1].changed

def test_tensification():
    items,_=apply_ordered_rules(parse_syllables("국밥"),["R008"]); assert items[1].onset=="ㅃ"


def test_nikl_water_fish_compound_fortition_interacts_with_narrow_coda_variant():
    # NIKL Q&A 335858 licenses 물>고 as a §28 compound; the separate [ɭ]
    # coda candidate remains unselected because speaker/dialect evidence is absent.
    items, traces = apply_ordered_rules(parse_syllables("물고기"))
    assert items[0].coda == "ㄹ" and items[1].onset == "ㄲ"
    assert any(trace.rule_id == "R014" and trace.changed for trace in traces)

    narrow = realize_syllables(items, level="narrow")
    assert narrow["ipa"] == "mul.k͈o̞.ɡi"
    retroflex = next(item for item in narrow["variants"] if item["ipa"] == "muɭ.k͈o̞.ɡi")
    assert retroflex["selected"] is False
    assert retroflex["evidence_status"] == "speaker-conditioned-sociophonetic-variant-only"

    # Exact-form licensing must not leak to a verb-form/lookalike sequence.
    control, control_traces = apply_ordered_rules(parse_syllables("물고"))
    assert control[0].coda == "ㄹ" and control[1].onset == "ㄱ"
    assert not any(trace.rule_id == "R014" and trace.changed for trace in control_traces)

def test_nikl_rule26_exact_lexical_fortition_forms_are_not_generalized():
    for word in ("솔직", "일제"):
        items, traces = apply_ordered_rules(parse_syllables(word))
        assert items[1].onset == "ㅉ"
        assert any(trace.rule_id == "R012" and trace.changed for trace in traces)

    control, traces = apply_ordered_rules(parse_syllables("말자"))
    assert control[1].onset == "ㅈ"
    assert not any(trace.rule_id == "R012" and trace.changed for trace in traces)


def test_aspiration():
    items,_=apply_ordered_rules(parse_syllables("각하"),["R004"]); assert items[1].onset=="ㅋ"

def test_n_insertion_requires_exact_word_pair_license_not_a_global_boolean():
    items,traces=apply_ordered_rules(
        parse_syllables("각여름"),["R009"],n_insertion_licensed=True
    )
    assert items[1].onset=="ㅇ"
    assert traces[0].status=="conditional-disabled"

    items,traces=apply_ordered_rules(
        parse_syllables("각여름"),["R009"],
        rule_licenses={"R009:word:각여름:각>여"},
    )
    assert items[1].onset=="ㄴ"
    assert traces[0].changed

def test_n_insertion_license_cannot_be_reused_for_a_different_word():
    items,traces=apply_ordered_rules(
        parse_syllables("먹이"),["R009"],
        n_insertion_licensed=True,
        rule_licenses={"R009:word:한여름:한>여"},
    )
    assert items[1].onset=="ㅇ"
    assert not traces[0].changed

def test_n_insertion_disabled_by_default_for_unlisted_form():
    items,_=apply_ordered_rules(parse_syllables("각여름"),["R009"]); assert items[1].onset=="ㅇ"

def test_complex_coda_liaison_requires_exact_formal_morpheme_license():
    expected={"앉아":(("ㄴ","ㅈ"),"앉>아"),"닭을":(("ㄹ","ㄱ"),"닭>을"),"젊어":(("ㄹ","ㅁ"),"젊>어")}
    for word,((coda,onset),pair) in expected.items():
        items,traces=apply_ordered_rules(parse_syllables(word),["R002"])
        assert traces[0].status=="conditional-disabled"
        assert items[0].coda in {"ㄵ","ㄺ","ㄻ"}
        items,traces=apply_ordered_rules(
            parse_syllables(word),["R002"],
            rule_licenses={f"R002:formal:{word}:{pair}"},
        )
        assert items[0].coda==coda and items[1].onset==onset
        assert traces[0].changed

def test_nikl_official_formal_liaison_examples_are_source_backed_exact_forms():
    cases = {
        "닭이": ("닭>이", "ㄹ", "ㄱ"),
        "넋이": ("넋>이", "ㄱ", "ㅆ"),
        "값이": ("값>이", "ㅂ", "ㅆ"),
        "깎아": ("깎>아", "", "ㄲ"),
        "있어": ("있>어", "", "ㅆ"),
        "쫓아": ("쫓>아", "", "ㅊ"),
        "덮어": ("덮>어", "", "ㅍ"),
        "맞아": ("맞>아", "", "ㅈ"),
        "붙어": ("붙>어", "", "ㅌ"),
        "읽어": ("읽>어", "ㄹ", "ㄱ"),
    }
    for word, (pair, expected_coda, expected_onset) in cases.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R002"])
        assert items[0].coda == expected_coda, word
        assert items[1].onset == expected_onset, word
        assert traces[0].changed, word
        assert traces[0].license_context == f"R002:formal:{word}:{pair}", word

def test_source_backed_substantive_morpheme_liaison_resolves_official_value_case():
    # NIKL Q&A 5949 explicitly attests 값어치[가버치] under §15(붙임).
    # This exact substantive license must not generalize to 닭을 or other forms.
    items,traces=apply_ordered_rules(parse_syllables("값어치"),["R002"])
    assert items[0].coda==""
    assert items[1].onset=="ㅂ"
    assert traces[0].changed
    assert traces[0].license_context=="R002:substantive:값어치:값>어"
    assert "§§13–15" in traces[0].source

    items,traces=apply_ordered_rules(parse_syllables("닭을"),["R002"])
    assert items[0].coda=="ㄺ" and items[1].onset=="ㅇ"
    assert traces[0].status=="conditional-disabled"

def test_complex_coda_license_cannot_be_reused_for_another_word():
    items,traces=apply_ordered_rules(
        parse_syllables("닭을"),["R002"],
        rule_licenses={"R002:formal:넋이:넋>이"},
    )
    assert items[0].coda=="ㄺ" and items[1].onset=="ㅇ"
    assert traces[0].status=="conditional-disabled"

def test_h_deletion_before_vowel_requires_exact_ending_or_suffix_evidence():
    cases={"많아":("많>아","ㄴ"),"싫어":("싫>어","ㄹ")}
    for word,(pair,expected) in cases.items():
        items,traces=apply_ordered_rules(parse_syllables(word),["R003","R002"])
        assert items[0].coda in {"ㄶ","ㅀ"}
        assert traces[0].status=="conditional-disabled"

        items,traces=apply_ordered_rules(
            parse_syllables(word),["R003","R002"],
            rule_licenses={f"R003:ending_or_suffix_h_deletion:{word}:{pair}"},
        )
        assert items[0].coda==""
        assert items[1].onset==expected
        assert traces[0].changed

def test_nikl_rule_12_4_exact_examples_have_closed_form_licenses():
    cases = {
        "낳은": ("낳>은", "", "ㅇ"),
        "놓아": ("놓>아", "", "ㅇ"),
        "쌓이다": ("쌓>이", "", "ㅇ"),
        "않은": ("않>은", "", "ㄴ"),
        "닳아": ("닳>아", "", "ㄹ"),
        "싫어도": ("싫>어", "", "ㄹ"),
    }
    for word, (pair, expected_coda, expected_onset) in cases.items():
        items, traces = apply_ordered_rules(
            parse_syllables(word), ["R003", "R002"],
            rule_licenses={f"R003:ending_or_suffix_h_deletion:{word}:{pair}"},
        )
        assert items[0].coda == expected_coda, word
        assert items[1].onset == expected_onset, word
        assert traces[0].changed, word

    # Exact-form licenses must not transfer to an unreviewed lookalike.
    items, traces = apply_ordered_rules(
        parse_syllables("낳아보임"), ["R003", "R002"],
        rule_licenses={"R003:ending_or_suffix_h_deletion:낳은:낳>은"},
    )
    assert items[0].coda == "ㅎ"
    assert traces[0].status == "conditional-disabled"


def test_h_deletion_license_cannot_be_reused_for_another_form():
    items,traces=apply_ordered_rules(
        parse_syllables("싫어"),["R003"],
        rule_licenses={"R003:ending_or_suffix_h_deletion:많아:많>아"},
    )
    assert items[0].coda=="ㅀ"
    assert traces[0].status=="conditional-disabled"


def test_liquid_assimilation_requires_surface_lateral_context():
    items,_=apply_ordered_rules(parse_syllables("신라"),["R006"])
    assert items[0].coda=="ㄹ" and items[1].onset=="ㄹ"

def test_balm_lexical_exception_before_consonant():
    items,_=apply_ordered_rules(parse_syllables("밟는"),["R009","R002","R003","R004","R005","R006","R007","R008","R001"])
    assert items[0].coda=="ㅁ"

def test_neolp_compound_lexical_exception():
    items,_=apply_ordered_rules(parse_syllables("넓죽하다"),["R009","R002","R003","R004","R005","R006","R007","R010","R011","R012","R013","R014","R015","R008","R001"])
    assert items[0].coda=="ㅂ" and items[1].onset=="ㅉ"


def test_complex_h_coda_aspiration_retains_nasal_or_liquid():
    for word, (expected_coda, expected_onset) in {"많다": ("ㄴ", "ㅌ"), "싫다": ("ㄹ", "ㅌ")}.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R004"])
        assert (items[0].coda, items[1].onset) == (expected_coda, expected_onset)
        assert traces[0].changed


def test_neoldunggeul_lexical_exception_matches_stem_prefix():
    items, _ = apply_ordered_rules(parse_syllables("넓둥글다"))
    assert items[0].coda == "ㅂ"
    assert items[1].onset == "ㄸ"


def test_coda_plus_h_uses_final_representative_for_aspiration():
    items, traces = apply_ordered_rules(parse_syllables("옷하고"), ["R004"])
    assert (items[0].coda, items[1].onset) == ("", "ㅌ")
    assert traces[0].changed


def test_complex_coda_plus_h_requires_exact_morphophonemic_license():
    cases = {
        "읽히다": (("ㄹ", "ㅋ"), "읽>히"),
        "앉히다": (("ㄴ", "ㅊ"), "앉>히"),
        "넓히다": (("ㄹ", "ㅍ"), "넓>히"),
    }
    for word, (expected, pair) in cases.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R004"])
        assert (items[0].coda, items[1].onset) == ({"읽히다":"ㄺ","앉히다":"ㄵ","넓히다":"ㄼ"}[word], "ㅎ")
        assert traces[0].status == "conditional-disabled"

        items, traces = apply_ordered_rules(
            parse_syllables(word), ["R004"],
            rule_licenses={f"R004:complex_h_suffix:{word}:{pair}"},
        )
        assert (items[0].coda, items[1].onset) == expected
        assert traces[0].changed


def test_n_insertion_does_not_apply_after_open_syllable_even_when_enabled():
    items, traces = apply_ordered_rules(
        parse_syllables("가여름"), ["R009"], n_insertion_licensed=True,
        rule_licenses={"R009:word:가여름:가>여"}
    )
    assert items[1].onset == "ㅇ"
    assert not traces[0].changed


def test_n_insertion_still_applies_after_coda_when_licensed():
    items, traces = apply_ordered_rules(
        parse_syllables("한여름"), ["R009"], n_insertion_licensed=True,
        rule_licenses={"R009:word:한여름:한>여"}
    )
    assert items[1].onset == "ㄴ"
    assert traces[0].changed



def test_final_consonant_plus_h_uses_correct_aspiration():
    cases = {
        "옷하고": ("", "ㅌ"),
        "맞히다": ("", "ㅊ"),
    }
    for word, expected in cases.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R004"])
        assert (items[0].coda, items[1].onset) == expected
        assert traces[0].changed



def test_complex_coda_h_license_cannot_be_reused_for_another_form():
    items, traces = apply_ordered_rules(
        parse_syllables("앉히다"), ["R004"],
        rule_licenses={"R004:complex_h_suffix:읽히다:읽>히"},
    )
    assert (items[0].coda, items[1].onset) == ("ㄵ", "ㅎ")
    assert traces[0].status == "conditional-disabled"

def test_unknown_complex_coda_before_h_is_not_guessed_as_a_suffix_pattern():
    items, traces = apply_ordered_rules(parse_syllables("넋하고"), ["R004"])
    assert (items[0].coda, items[1].onset) == ("ㄳ", "ㅎ")
    assert traces[0].status == "conditional-disabled"



def test_verbal_stem_rieul_giyeok_exception_requires_exact_morphological_license():
    generic = {"R016:verb_stem_rieul_giyeok_suffix"}
    items, traces = apply_ordered_rules(
        parse_syllables("긁고"),
        ["R016", "R008", "R001"],
        boundary_mode="morpheme",
        rule_licenses=generic,
    )
    assert (items[0].coda, items[1].onset) == ("ㄱ", "ㄱ")
    assert traces[0].status == "conditional-disabled"
    assert traces[1].status == "conditional-disabled"

    items, traces = apply_ordered_rules(
        parse_syllables("긁고"),
        ["R016", "R008", "R001"],
        boundary_mode="morpheme",
        rule_licenses={"R016:verb_stem_rieul_giyeok_suffix:긁고:긁>고"},
    )
    assert (items[0].coda, items[1].onset) == ("ㄹ", "ㄲ")
    assert traces[0].changed

def test_nikl_r016_official_examples_resolve_with_exact_form_source_licenses():
    cases = {"읽고": "읽>고", "묽고": "묽>고", "얽거나": "얽>거", "맑게": "맑>게", "맑고": "맑>고"}
    for word, pair in cases.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R016", "R008", "R001"])
        assert (items[0].coda, items[1].onset) == ("ㄹ", "ㄲ"), word
        assert traces[0].changed, word
        assert traces[0].license_context == f"R016:verb_stem_rieul_giyeok_suffix:{word}:{pair}", word
        assert "qna_seq=329463" in traces[0].source, word

    items, traces = apply_ordered_rules(parse_syllables("닭고기"), ["R016", "R008", "R001"])
    assert (items[0].coda, items[1].onset) == ("ㄱ", "ㄱ")
    assert traces[0].status == "conditional-disabled"

def test_r016_license_cannot_be_reused_for_noun_dakgogi():
    items, traces = apply_ordered_rules(
        parse_syllables("닭고기"),
        ["R016", "R008", "R001"],
        boundary_mode="morpheme",
        rule_licenses={"R016:verb_stem_rieul_giyeok_suffix:읽고:읽>고"},
    )
    assert (items[0].coda, items[1].onset) == ("ㄱ", "ㄱ")
    assert traces[0].status == "conditional-disabled"
    assert traces[1].status == "conditional-disabled"


def test_nikl_section_19_precedes_section_18_in_python_pipeline():
    for word, expected_coda in {"국립":"ㅇ", "협력":"ㅁ"}.items():
        items,traces=apply_ordered_rules(parse_syllables(word),["R006","R005"])
        assert items[0].coda==expected_coda
        assert items[1].onset=="ㄴ"
        assert traces[0].changed
        assert traces[1].changed

def test_default_rule_order_produces_dongnimmun_surface():
    items,traces=apply_ordered_rules(parse_syllables("독립문"))
    assert [(x.onset,x.coda) for x in items]==[("ㄷ","ㅇ"),("ㄴ","ㅁ"),("ㅁ","ㄴ")]
    assert any(t.rule_id=="R006" and t.changed for t in traces)
    assert any(t.rule_id=="R005" and t.changed for t in traces)

def test_unlisted_simple_coda_liaison_requires_morphology_when_representative_changes():
    items,traces=apply_ordered_rules(parse_syllables("밭어"),["R002"])
    assert items[0].coda=="ㅌ" and items[1].onset=="ㅇ"
    assert traces[0].status=="conditional-disabled"

    items,traces=apply_ordered_rules(
        parse_syllables("밭어"),["R002"],
        rule_licenses={"R002:formal:밭어:밭>어"},
    )
    assert items[0].coda==""
    assert items[1].onset=="ㅌ"
    assert traces[0].changed

def test_official_nikl_substantive_examples_use_coda_representatives():
    cases = {
        "겉옷": ("겉>옷", "ㄷ"),
        "헛웃음": ("헛>웃", "ㄷ"),
        "맛없다": ("맛>없", "ㄷ"),
        "값있는": ("값>있", "ㅂ"),
        "값어치": ("값>어", "ㅂ"),
    }
    for word, (pair, expected_onset) in cases.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R002"])
        assert items[0].coda == "", word
        assert items[1].onset == expected_onset, word
        assert traces[0].changed, word
        if word == "헛웃음":
            assert items[1].coda == "" and items[2].onset == "ㅅ"
            assert traces[0].license_context == "R002:substantive:헛웃음:헛>웃"
        else:
            assert traces[0].license_context == f"R002:substantive:{word}:{pair}", word

def test_simple_coda_license_cannot_be_reused_for_another_full_form():
    items,traces=apply_ordered_rules(
        parse_syllables("밭어"),["R002"],
        rule_licenses={"R002:formal:깎아:깎>아"},
    )
    assert items[0].coda=="ㅌ" and items[1].onset=="ㅇ"
    assert traces[0].status=="conditional-disabled"

def test_section_15_sensitive_guard_does_not_block_unambiguous_vowel_ㅔ():
    items,traces=apply_ordered_rules(parse_syllables("밭에"),["R002"])
    assert items[0].coda==""
    assert items[1].onset=="ㅌ"
    assert traces[0].changed

def test_generic_liaison_does_not_preempt_section_17_palatalization():
    # Default pipeline runs R002 before R007. R002 must preserve the
    # context so a licensed formal-morpheme ㅣ can be palatalized later.
    for word, expected in {"같이": ("", "ㅊ"), "굳이": ("", "ㅈ")}.items():
        items,traces=apply_ordered_rules(
            parse_syllables(word),
            rule_licenses={f"R007:formal_morpheme_i:{word}:{word[:-1]}>{word[-1:]}"},
        )
        assert (items[0].coda,items[1].onset)==expected
        assert any(t.rule_id=="R007" and t.changed for t in traces)

    # Without morphology evidence, neither rule may guess the result.
    items,traces=apply_ordered_rules(parse_syllables("갇이"))
    assert items[0].coda=="ㄷ" and items[1].onset=="ㅇ"
    assert any(t.rule_id=="R002" and t.status=="conditional-disabled" for t in traces)
    assert any(t.rule_id=="R007" and t.status=="conditional-disabled" for t in traces)

def test_section_17_license_survives_default_rule_order_after_h_sequence():
    for word in ("굳히다","닫히다","묻히다"):
        items,traces=apply_ordered_rules(
            parse_syllables(word),
            rule_licenses={f"R007:dh_suffix_hi:{word}:{word[:1]}>{word[1:2]}"},
        )
        assert items[1].onset=="ㅊ", word
        assert any(t.rule_id=="R004" and t.changed for t in traces)
        assert any(t.rule_id=="R007" and t.changed for t in traces)

def test_section_17_license_is_exact_to_full_form_and_pair():
    # The old category-only token must no longer license an arbitrary form.
    items,traces=apply_ordered_rules(
        parse_syllables("갇이"),["R007"],
        rule_licenses={"R007:formal_morpheme_i"},
    )
    assert items[0].coda=="ㄷ" and items[1].onset=="ㅇ"
    assert traces[0].status=="conditional-disabled"

    # A license for 굳이 cannot be reused for 같이.
    items,traces=apply_ordered_rules(
        parse_syllables("같이"),["R007"],
        rule_licenses={"R007:formal_morpheme_i:굳이:굳>이"},
    )
    assert items[0].coda=="ㅌ" and items[1].onset=="ㅇ"
    assert traces[0].status=="conditional-disabled"

def test_sections_24_to_28_require_exact_full_form_and_pair_licenses():
    cases = [
        ("R010", "잔고", "stem_n_m+suffix", "잔>고", "ㄲ"),
        ("R011", "넓게", "stem_lb_lt+suffix", "넓>게", "ㄲ"),
        ("R012", "갈도", "sino_ryeon", "갈>도", "ㄸ"),
        ("R014", "산고", "compound", "산>고", "ㄲ"),
    ]
    for rule, word, scope, pair, expected_onset in cases:
        items,traces=apply_ordered_rules(
            parse_syllables(word),[rule],
            rule_licenses={f"{rule}:{scope}"},
        )
        assert items[1].onset in {"ㄱ","ㄷ"}
        assert traces[0].status=="conditional-disabled"

        items,traces=apply_ordered_rules(
            parse_syllables(word),[rule],
            rule_licenses={f"{rule}:{scope}:{word}:{pair}"},
        )
        assert items[1].onset==expected_onset
        assert traces[0].changed

def test_nikl_section_24_exact_form_licenses_cover_dalmda_and_neomge_without_generalizing():
    expected = {"닮다": ("닮>다", "ㄸ"), "넘게": ("넘>게", "ㄲ")}
    for word, (pair, onset) in expected.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R010"])
        assert items[1].onset == onset, word
        assert traces[0].changed, word
        assert traces[0].license_context == f"R010:stem_n_m+suffix:{word}:{pair}"

    # 닮고 is an exact source-backed §24 example; do not generalize to 닮기.
    items, traces = apply_ordered_rules(parse_syllables("닮고"), ["R010"])
    assert items[1].onset == "ㄲ"
    assert traces[0].changed
    assert traces[0].license_context == "R010:stem_n_m+suffix:닮고:닮>고"

    items, traces = apply_ordered_rules(parse_syllables("닮기"), ["R010"])
    assert items[1].onset == "ㄱ"
    assert not traces[0].changed
    assert traces[0].status == "conditional-disabled"



def test_nikl_qna_330963_l_ge_license_requires_complete_attached_ending_boundary():
    from korean_ukrainian.pipeline import phoneticize_korean

    # NIKL Q&A 330963 licenses the complete attached ending -ㄹ게, including
    # its particle-요 form; it does not license an internal ㄹ+게 substring.
    for word, expected_surface in [("할게", "할께"), ("올게", "올께"), ("할게요", "할께요"), ("올게요", "올께요")]:
        result = phoneticize_korean(word)
        assert result["surface_hangul"] == expected_surface, word
        assert any(
            trace.get("rule_id") == "R013"
            and trace.get("changed")
            and trace.get("license_context") == f"R013:attested_l_ge_ending:{word}:{word[:1]}>{word[1:2]}"
            for trace in result["rules"]
        ), word

    # The UGTPHON token 올게이 is a boundary negative control, not normative IPA gold.
    for word in ["올게이", "할게이"]:
        result = phoneticize_korean(word)
        assert result["surface_hangul"] == word, word
        # An internal ㄹ+게 sequence is not the attested ending -ㄹ게.
        # It remains a provisional project analysis, but not a diagnostic-only
        # abstention caused by an R013 rule that does not apply.
        assert result["pronunciation_status"] == "provisional", word
        assert result["ipa"]["status"] == "provisional", word
        assert result["ipa"]["is_diagnostic_only"] is False, word
        assert isinstance(result["ipa"].get("ipa"), str) and result["ipa"]["ipa"], word
        assert not any(
            trace.get("rule_id") == "R013"
            and trace.get("changed")
            and trace.get("license_context", "").startswith("R013:attested_l_ge_ending:")
            for trace in result["rules"]
        ), word


def test_section_27_adnominal_l_fortition_can_cross_a_word_boundary_only_with_phrase_evidence():
    items,traces=apply_ordered_rules(
        parse_syllables("할 것"),["R013"],boundary_mode="phrase",
        rule_licenses={"R013:adnominal_l:할 것:할>것"},
    )
    assert items[1].onset=="ㄲ"
    assert traces[0].changed

    items,traces=apply_ordered_rules(
        parse_syllables("할 것"),["R013"],boundary_mode="phrase",
        rule_licenses={"R013:adnominal_l:갈 데:갈>데"},
    )
    assert items[1].onset=="ㄱ"
    assert traces[0].status=="conditional-disabled"

def test_compound_fortition_license_cannot_be_reused_for_another_word():
    items,traces=apply_ordered_rules(
        parse_syllables("산고"),["R014"],
        rule_licenses={"R014:compound:문고리:문>고"},
    )
    assert items[1].onset=="ㄱ"
    assert traces[0].status=="conditional-disabled"

def test_default_pipeline_runs_licensed_h_deletion_before_liaison():
    items,traces=apply_ordered_rules(
        parse_syllables("많아"),
        rule_licenses={"R003:ending_or_suffix_h_deletion:많아:많>아"},
    )
    assert items[0].coda==""
    assert items[1].onset=="ㄴ"
    assert any(t.rule_id=="R003" and t.changed for t in traces)
    assert any(t.rule_id=="R002" and t.changed for t in traces)

def test_section_18_nasal_assimilation_applies_across_words_in_phrase_mode():
    items,traces=apply_ordered_rules(
        parse_syllables("밥 먹는다"),["R005"],boundary_mode="same_word",
    )
    assert items[0].coda=="ㅂ"
    # R005 may still change the coda inside 먹는다; the first word must remain untouched.
    assert items[0].coda=="ㅂ"

    items,traces=apply_ordered_rules(
        parse_syllables("밥 먹는다"),["R005"],boundary_mode="phrase",
    )
    assert items[0].coda=="ㅁ"
    assert traces[0].changed

def test_section_19_then_section_18_can_apply_across_phrase_boundary():
    items,traces=apply_ordered_rules(
        parse_syllables("협 력"),["R006","R005"],boundary_mode="phrase",
    )
    assert items[0].coda=="ㅁ"
    assert items[1].onset=="ㄴ"
    assert traces[0].changed and traces[1].changed

def test_section_10_general_complex_coda_and_balm_exception():
    # General ㄼ behavior retains ㄹ; the listed 밟- exception retains ㅂ.
    items, traces = apply_ordered_rules(parse_syllables("넓다"), ["R001"])
    assert items[0].coda == "ㄹ"
    assert traces[0].changed

    items, traces = apply_ordered_rules(parse_syllables("밟다"), ["R001"])
    assert items[0].coda == "ㅂ"
    assert traces[0].changed

def test_section_10_neolp_exception_is_narrowly_lexical():
    for word in ("넓죽하다", "넓둥글다"):
        items, _ = apply_ordered_rules(parse_syllables(word), ["R001"])
        assert items[0].coda == "ㅂ"
    items, _ = apply_ordered_rules(parse_syllables("넓다"), ["R001"])
    assert items[0].coda == "ㄹ"

def test_section_9_final_neutralization_covers_each_obstruent_class():
    cases = {
        "닦다": ("ㄲ", "ㄱ"),
        "키읔": ("ㅋ", "ㄱ"),
        "옷": ("ㅅ", "ㄷ"),
        "있다": ("ㅆ", "ㄷ"),
        "젖": ("ㅈ", "ㄷ"),
        "꽃": ("ㅊ", "ㄷ"),
        "솥": ("ㅌ", "ㄷ"),
        "앞": ("ㅍ", "ㅂ"),
    }
    for word, (written, expected) in cases.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R001"])
        coda_items = [item for item in items if item.coda]
        assert coda_items[-1].coda == expected, word
        assert any(trace.changed for trace in traces), word

def test_section_18_nasal_assimilation_applies_across_phrase_boundaries():
    for phrase, expected in {
        "밥 먹는다": ("ㅁ", "ㅇ"),
        "값 매기다": ("ㅁ", "ㅁ"),
    }.items():
        items, traces = apply_ordered_rules(
            parse_syllables(phrase), ["R001", "R005"], boundary_mode="phrase"
        )
        assert items[0].coda == expected[0], phrase
        assert any(trace.changed for trace in traces), phrase

def test_section_11_complex_coda_neutralization_and_fortition_examples():
    cases = {
        "닭": ("ㄺ", "ㄱ", None),
        "흙과": ("ㄺ", "ㄱ", "ㄲ"),
        "늙지": ("ㄺ", "ㄱ", "ㅉ"),
        "읊고": ("ㄿ", "ㅂ", "ㄲ"),
        "읊다": ("ㄿ", "ㅂ", "ㄸ"),
    }
    for word, (written_coda, expected_coda, expected_onset) in cases.items():
        items, _ = apply_ordered_rules(parse_syllables(word), ["R001", "R008"])
        coda_items = [item for item in items if item.coda]
        assert coda_items[0].coda == expected_coda, word
        if expected_onset:
            assert items[-1].onset == expected_onset, word

def test_section_19_official_examples_feed_section_18_in_order():
    expected = {
        "막론": ("ㅇ", "ㄴ", True),
        "석류": ("ㅇ", "ㄴ", True),
        "협력": ("ㅁ", "ㄴ", True),
        "법리": ("ㅁ", "ㄴ", True),
        "침략": ("ㅁ", "ㄴ", False),
        "강릉": ("ㅇ", "ㄴ", False),
    }
    for word, (expected_coda, expected_onset, nasalizes_coda) in expected.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R006", "R005"])
        assert items[0].coda == expected_coda, word
        assert items[1].onset == expected_onset, word
        assert traces[0].changed, word
        assert traces[1].changed is nasalizes_coda, word

def test_section_20_general_liquid_assimilation_examples():
    cases = {
        "천리": (("ㄹ", "ㄹ"),),
        "물난리": (("ㄹ", "ㄹ"), ("ㄹ", "ㄹ")),
        "할는지": (("ㄹ", "ㄹ"),),
        "닳는": (("ㄹ", "ㄹ"),),
        "뚫는": (("ㄹ", "ㄹ"),),
        "핥네": (("ㄹ", "ㄹ"),),
    }
    for word, expected_pairs in cases.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R001", "R003", "R006"])
        for i, (expected_coda, expected_onset) in enumerate(expected_pairs):
            assert items[i].coda == expected_coda, word
            assert items[i + 1].onset == expected_onset, word
        assert any(trace.changed for trace in traces), word


def test_nikl_rule_29_listed_word_examples_receive_only_exact_builtin_licenses():
    examples = {
        "솜이불": "솜>이", "홑이불": "홑>이", "막일": "막>일", "삯일": "삯>일",
        "맨입": "맨>입", "꽃잎": "꽃>잎", "내복약": "복>약", "한여름": "한>여",
        "남존여비": "존>여", "신여성": "신>여", "색연필": "색>연",
        "직행열차": "행>열", "늑막염": "막>염", "콩엿": "콩>엿", "담요": "담>요",
        "눈요기": "눈>요", "영업용": "업>용", "식용유": "용>유", "백분율": "분>율",
        "밤윷": "밤>윷", "들일": "들>일", "솔잎": "솔>잎", "설익다": "설>익",
        "물약": "물>약", "불여우": "불>여", "서울역": "울>역", "물엿": "물>엿",
        "서른여섯": "른>여", "스물여섯": "물>여",
    }
    for word, pair in examples.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R009"])
        assert items[next(i for i, item in enumerate(items) if item.text == pair.split(">")[1])].onset in {"ㄴ", "ㄹ"}, word
        trace = traces[0]
        assert trace.changed, word
        assert trace.license_context == f"R009:word:{word}:{pair}", word
        assert trace.source.startswith("NIKL §29"), word


def test_nikl_rule_29_phrase_examples_require_phrase_boundary_mode():
    examples = {
        "한 일": ("한>일", "ㄴ"),
        "옷 입다": ("옷>입", "ㄴ"),
        "먹은 엿": ("은>엿", "ㄴ"),
        "할 일": ("할>일", "ㄹ"),
        "잘 입다": ("잘>입", "ㄹ"),
        "먹을 엿": ("을>엿", "ㄹ"),
    }
    for phrase, (pair, expected_onset) in examples.items():
        same_word_items, same_word_traces = apply_ordered_rules(parse_syllables(phrase), ["R009"])
        assert not same_word_traces[0].changed, phrase
        items, traces = apply_ordered_rules(parse_syllables(phrase), ["R009"], boundary_mode="phrase")
        pair_left, pair_right = pair.split(">")
        right_index = next(i for i, item in enumerate(items) if item.text == pair_right)
        assert items[right_index].onset == expected_onset, phrase
        assert traces[0].changed, phrase
        assert traces[0].license_context == f"R009:phrase:{phrase}:{pair}", phrase


def test_nikl_rule_29_explicit_no_insertion_exceptions_remain_unlicensed():
    # NIKL §29 names these as exceptions to obligatory n-insertion.
    for word in ("육이오", "삼일절", "송별연", "등용문"):
        items, traces = apply_ordered_rules(parse_syllables(word), ["R009"])
        assert not traces[0].changed, word
        assert traces[0].status == "conditional-disabled", word
        assert all(item.onset != "ㄴ" for item in items), word


def test_nikl_rule_28_listed_compound_fortition_examples_have_exact_licenses():
    examples = {
        "문고리": ("문>고", "ㄲ"),
        "눈동자": ("눈>동", "ㄸ"),
        "신바람": ("신>바", "ㅃ"),
        "산새": ("산>새", "ㅆ"),
        "손재주": ("손>재", "ㅉ"),
        "길가": ("길>가", "ㄲ"),
        "물동이": ("물>동", "ㄸ"),
        "발바닥": ("발>바", "ㅃ"),
        "바람결": ("람>결", "ㄲ"),
        "그믐달": ("믐>달", "ㄸ"),
        "강가": ("강>가", "ㄲ"),
        "초승달": ("승>달", "ㄸ"),
        "등불": ("등>불", "ㅃ"),
        "창살": ("창>살", "ㅆ"),
        "강줄기": ("강>줄", "ㅉ"),
        "아침밥": ("침>밥", "ㅃ"),
        "굴속": ("굴>속", "ㅆ"),
        "술잔": ("술>잔", "ㅉ"),
        "물가": ("물>가", "ㄲ"),
        "봄비": ("봄>비", "ㅃ"),
        "닭갈비": ("닭>갈", "ㄲ"),
    }
    for word, (pair, expected_onset) in examples.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R014"])
        left, right = pair.split(">")
        right_index = next(i for i, item in enumerate(items) if item.text == right)
        assert items[right_index].onset == expected_onset, word
        assert traces[0].changed, word
        assert traces[0].license_context == f"R014:compound:{word}:{pair}", word
        assert traces[0].source.startswith("NIKL §28"), word


def test_nikl_rule_30_saisiot_examples_have_exact_pair_licenses():
    fortition = {
        "냇가": ("냇>가", "ㄲ"),
        "샛길": ("샛>길", "ㄲ"),
        "빨랫돌": ("랫>돌", "ㄸ"),
        "콧등": ("콧>등", "ㄸ"),
        "깃발": ("깃>발", "ㅃ"),
        "대폿밥": ("폿>밥", "ㅃ"),
        "햇살": ("햇>살", "ㅆ"),
        "뱃속": ("뱃>속", "ㅆ"),
        "뱃전": ("뱃>전", "ㅉ"),
        "고갯짓": ("갯>짓", "ㅉ"),
    }
    for word, (pair, expected_onset) in fortition.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R015"])
        _, right = pair.split(">")
        right_index = next(i for i, item in enumerate(items) if item.text == right)
        assert items[right_index].onset == expected_onset, word
        assert items[next(i for i, item in enumerate(items) if item.text == pair.split(">")[0])].coda == "", word
        assert traces[0].changed, word
        assert traces[0].license_context == f"R015:saisiot:{word}:{pair}", word
        assert traces[0].source.startswith("NIKL §30"), word

    nasalization = {
        "아랫니": ("랫>니", "랫"),
        "뒷마루": ("뒷>마", "뒷"),
        "뱃머리": ("뱃>머", "뱃"),
    }
    for word, (pair, left) in nasalization.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R015"])
        left_index = next(i for i, item in enumerate(items) if item.text == left)
        assert items[left_index].coda == "ㄴ", word
        assert traces[0].changed, word
        assert traces[0].license_context == f"R015:saisiot:{word}:{pair}", word

    for word, pair in {"깻잎": "깻>잎", "나뭇잎": "뭇>잎"}.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R015"])
        left, right = pair.split(">")
        left_index = next(i for i, item in enumerate(items) if item.text == left)
        right_index = next(i for i, item in enumerate(items) if item.text == right)
        assert items[left_index].coda == "ㄴ", word
        assert items[right_index].onset == "ㄴ", word
        assert traces[0].changed, word
        assert traces[0].license_context == f"R015:saisiot:{word}:{pair}", word


def test_rule_28_and_30_exact_licenses_do_not_generalize_to_unlisted_homographs():
    items, traces = apply_ordered_rules(parse_syllables("잠자리"), ["R014"])
    assert items[1].onset == "ㅈ"
    assert not traces[0].changed

    items, traces = apply_ordered_rules(parse_syllables("옷가게"), ["R015"])
    assert items[0].coda == "ㅅ"
    assert items[1].onset == "ㄱ"
    assert not traces[0].changed


def test_velar_nasal_coda_is_not_resyllabified_to_silent_onset():
    # Coda ㅇ is /ŋ/; onset ㅇ is silent. R002 must preserve the former.
    for word in ("공인", "동요", "동이", "양아치"):
        items, traces = apply_ordered_rules(parse_syllables(word), ["R002"])
        assert items[0].coda == "ㅇ", word
        assert items[1].onset == "ㅇ", word
        assert not traces[0].changed, word


def test_nikl_stem_fortition_rules_do_not_include_ㅂ():
    # Exercise a licensed branch directly: NIKL §§24–25 do not tense ㅂ.
    for word, rule_id, scope, pair in (
        ("남봐", "R010", "stem_n_m+suffix", "남>봐"),
        ("넓봐", "R011", "stem_lb_lt+suffix", "넓>봐"),
    ):
        items = parse_syllables(word)
        trace = apply_rule(
            items, rule_id,
            rule_licenses={f"{rule_id}:{scope}:{word}:{pair}"},
        )
        assert items[1].onset == "ㅂ", word
        assert not trace.changed, word



def test_nikl_qna_316282_compound_fortition_examples_do_not_generalize_from_coda_alone():
    from korean_ukrainian.pipeline import phoneticize_korean

    assert phoneticize_korean("물가")["surface_hangul"] == "물까"
    assert phoneticize_korean("봄비")["surface_hangul"] == "봄삐"
    assert phoneticize_korean("닭갈비")["surface_hangul"] == "닥깔비"

    # The exact lexical/compound license is not a generic ㄹ+ㄱ or ㅁ+ㅂ rule.
    items, traces = apply_ordered_rules(parse_syllables("물고"), ["R014"])
    assert items[1].onset == "ㄱ"
    assert traces[0].status == "conditional-disabled"



def test_nikl_section_25_source_examples_have_exact_stem_fortition_licenses():
    expected = {
        "넓다": ("넓>다", "ㄸ"),
        "넓고": ("넓>고", "ㄲ"),
        "넓지": ("넓>지", "ㅉ"),
        "훑다": ("훑>다", "ㄸ"),
        "훑고": ("훑>고", "ㄲ"),
        "훑지": ("훑>지", "ㅉ"),
    }
    for word, (pair, onset) in expected.items():
        items, traces = apply_ordered_rules(parse_syllables(word))
        assert items[1].onset == onset, word
        assert traces[8].changed, word
        assert traces[8].license_context == f"R011:stem_lb_lt+suffix:{word}:{pair}", word
        if word.startswith("훑"):
            assert items[0].coda == "ㄹ", word
    assert phoneticize_korean("훑다")["surface_hangul"] == "훌따"

    items, traces = apply_ordered_rules(parse_syllables("넓게"))
    assert items[1].onset == "ㄱ"
    assert traces[8].status == "conditional-disabled"


def test_nikl_section_26_source_examples_have_exact_sino_korean_fortition_licenses():
    expected = {
        "갈등": ("갈>등", "ㄸ"),
        "발동": ("발>동", "ㄸ"),
        "절도": ("절>도", "ㄸ"),
        "말살": ("말>살", "ㅆ"),
        "일시": ("일>시", "ㅆ"),
        "갈증": ("갈>증", "ㅉ"),
        "물질": ("물>질", "ㅉ"),
        "발전": ("발>전", "ㅉ"),
        "몰상식": ("몰>상", "ㅆ"),
        "불세출": ("불>세", "ㅆ"),
        "출산": ("출>산", "ㅆ"),
        "출산율": ("출>산", "ㅆ"),
        "출산하다": ("출>산", "ㅆ"),
        "비출산": ("출>산", "ㅆ"),
        "저출산": ("출>산", "ㅆ"),
    }
    for word, (pair, onset) in expected.items():
        items, traces = apply_ordered_rules(parse_syllables(word))
        right = pair.split(">")[1]
        right_index = next(i for i, item in enumerate(items) if item.text == right)
        assert items[right_index].onset == onset, word
        assert traces[9].changed, word
        assert traces[9].license_context == f"R012:sino_ryeon:{word}:{pair}", word

    # A coda/onset sequence alone is not evidence that the word is Sino-Korean.
    items, traces = apply_ordered_rules(parse_syllables("갈구"))
    assert items[1].onset == "ㄱ"
    assert traces[9].status == "conditional-disabled"



def test_nikl_qna_330963_attested_attached_l_ge_fortition_is_productive_but_not_phrase_level():
    items, traces = apply_ordered_rules(parse_syllables("할게"), ["R013"])
    assert items[1].onset == "ㄲ"
    assert traces[0].changed
    assert traces[0].license_context == "R013:attested_l_ge_ending:할게:할>게"
    assert "qna_seq=330963" in traces[0].source

    items, traces = apply_ordered_rules(parse_syllables("할 게"), ["R013"], boundary_mode="same_word")
    assert items[1].onset == "ㄱ"
    assert not traces[0].changed



def test_nikl_section_27_adnominal_phrase_licenses_match_browser_inventory():
    expected = {
        "할 것을": ("할>것", "ㄲ"),
        "갈 데가": ("갈>데", "ㄸ"),
        "할 바를": ("할>바", "ㅃ"),
        "할 수는": ("할>수", "ㅆ"),
        "읽을 수": ("을>수", "ㅆ"),
        "할 적에": ("할>적", "ㅉ"),
        "갈 곳": ("갈>곳", "ㄲ"),
        "할 도리": ("할>도", "ㄸ"),
        "만날 사람": ("날>사", "ㅆ"),
    }
    for phrase, (pair, onset) in expected.items():
        items, traces = apply_ordered_rules(
            parse_syllables(phrase), ["R013"], boundary_mode="phrase"
        )
        right = pair.split(">")[1]
        right_item = next(item for item in items if item.text == right)
        assert right_item.onset == onset, phrase
        assert traces[0].changed, phrase
        assert traces[0].license_context == f"R013:phrase:{phrase}:{pair}", phrase

    items, traces = apply_ordered_rules(
        parse_syllables("할 것을"), ["R013"], boundary_mode="same_word"
    )
    assert next(item for item in items if item.text == "것").onset == "ㄱ"
    assert traces[0].status == "conditional-disabled"


def test_nikl_section_24_official_examples_have_exact_stem_ending_licenses():
    from korean_ukrainian.pipeline import phoneticize_korean

    expected = {
        "안다": ("안>다", "ㄸ"),
        "안고": ("안>고", "ㄲ"),
        "안지": ("안>지", "ㅉ"),
        "신다": ("신>다", "ㄸ"),
        "감다": ("감>다", "ㄸ"),
        "감고": ("감>고", "ㄲ"),
        "껴안다": ("안>다", "ㄸ"),
        "앉고": ("앉>고", "ㄲ"),
        "얹다": ("얹>다", "ㄸ"),
        "삼고": ("삼>고", "ㄲ"),
        "더듬지": ("듬>지", "ㅉ"),
        "닮고": ("닮>고", "ㄲ"),
        "젊지": ("젊>지", "ㅉ"),
    }
    for word, (pair, onset) in expected.items():
        result = phoneticize_korean(word)
        assert result["surface_hangul"] == {
            "안다": "안따",
            "안고": "안꼬",
            "안지": "안찌",
            "신다": "신따",
            "감다": "감따",
            "감고": "감꼬",
            "껴안다": "껴안따",
            "앉고": "안꼬",
            "얹다": "언따",
            "삼고": "삼꼬",
            "더듬지": "더듬찌",
            "닮고": "담꼬",
            "젊지": "점찌",
        }[word]
        assert any(
            trace.get("rule_id") == "R010"
            and trace.get("changed")
            and trace.get("license_context") == f"R010:stem_n_m+suffix:{word}:{pair}"
            for trace in result["rules"]
        ), word

    # Rule 24 explicitly excludes passive/causative -기-; noun homographs
    # must not be promoted merely because the adjacent consonants look right.
    assert phoneticize_korean("안기다")["surface_hangul"] == "안기다"
    assert phoneticize_korean("감도")["surface_hangul"] == "감도"
    assert phoneticize_korean("신고")["surface_hangul"] != "신꼬"


def test_nikl_section_11_official_readgeodeun_example_is_licensed_in_production():
    from korean_ukrainian.pipeline import phoneticize_korean

    result = phoneticize_korean("읽거든")
    assert result["surface_hangul"] == "일꺼든"
    assert any(
        trace.get("rule_id") == "R016"
        and trace.get("changed")
        and trace.get("license_context") == "R016:verb_stem_rieul_giyeok_suffix:읽거든:읽>거"
        for trace in result["rules"]
    )
    # The same ㄺ+ㄱ shape in a noun remains unlicensed by R016.
    noun = phoneticize_korean("닭고기")
    r016 = next(trace for trace in noun["rules"] if trace.get("rule_id") == "R016")
    assert not r016["changed"]
    assert not (r016.get("license_context") or "").startswith("R016:")


def test_exact_form_r002_cases_from_teacher_triage():
    cases = {
        "가없이": ("없>이", 1, "ㅂ", "ㅆ"),
        "말없이": ("없>이", 1, "ㅂ", "ㅆ"),
        "수없이": ("없>이", 1, "ㅂ", "ㅆ"),
        "늙은이": ("늙>은", 0, "ㄹ", "ㄱ"),
    }
    for word, (pair, index, coda, onset) in cases.items():
        items, traces = apply_ordered_rules(parse_syllables(word), ["R002"])
        assert items[index].coda == coda, word
        assert items[index + 1].onset == onset, word
        assert traces[0].changed, word
        assert traces[0].license_context == f"R002:formal:{word}:{pair}", word
    items, traces = apply_ordered_rules(parse_syllables("붉은기"), ["R002"])
    assert items[0].coda == "ㄺ" and items[1].onset == "ㅇ"
    assert traces[0].status == "conditional-disabled"


def test_exact_form_r003_manyeojida_case():
    # R003 deletes the ㅎ component in the licensed 많>아 environment;
    # the following R002 pass must then resyllabify the retained ㄴ before 아.
    items, traces = apply_ordered_rules(parse_syllables("많아지다"), ["R003", "R002"])
    assert items[0].coda == ""
    assert items[1].onset == "ㄴ"
    assert traces[0].changed
    assert traces[0].license_context == "R003:ending_or_suffix_h_deletion:많아지다:많>아"
    assert traces[1].changed
    assert phoneticize_korean("많아지다")["surface_hangul"] == "마나지다"

    # Similar-looking 많아보이다 has no exact ending/suffix license and must abstain.
    items, traces = apply_ordered_rules(parse_syllables("많아보이다"), ["R003", "R002"])
    assert items[0].coda == "ㄶ"
    assert traces[0].status == "conditional-disabled"
    assert phoneticize_korean("많아보이다")["surface_hangul"] != "마나보이다"


def test_nikl_section_26_source_derived_silsigan_exact_license():
    items, traces = apply_ordered_rules(parse_syllables("실시간"))
    assert items[0].coda == "ㄹ"
    assert items[1].onset == "ㅆ"
    assert traces[9].changed
    assert traces[9].license_context == "R012:sino_ryeon:실시간:실>시"

    # The same local coda/onset shape without the attested Sino-Korean
    # lexical/morpheme boundary must remain unlicensed.
    items, traces = apply_ordered_rules(parse_syllables("실구간"))
    assert items[1].onset == "ㄱ"
    assert traces[9].status == "conditional-disabled"


def test_nikl_basic_dictionary_70041_preserves_initial_length_in_dae_han_min_guk():
    result = phoneticize_korean("대한민국")
    assert result["surface_hangul"] == "대한민국"
    assert result["ipa"]["ipa"] == "teː.han.min.ɡuk̚"
    assert result["ipa"]["status"] == "provisional"
    assert result["ipa"]["is_diagnostic_only"] is False


def test_section_27_ugtphon_same_eojeol_contexts_use_exact_form_licenses():
    from korean_ukrainian.pipeline import phoneticize_korean

    expected = {
        "해줄것": "줄>것",
        "많을거같이": "을>거",
        "내릴수있는": "릴>수",
        "존중시킬수도있지만": "킬>수",
    }
    for word, pair in expected.items():
        result = phoneticize_korean(word)
        trace = next(
            item for item in result["rules"]
            if item.get("rule_id") == "R013"
        )
        assert trace["changed"], word
        assert trace["license_context"] == f"R013:adnominal_l:{word}:{pair}", word

    # The map is exact-form gated; do not infer productive morphology for
    # unreviewed neighboring strings merely because they contain ㄹ+plain onset.
    unlicensed = phoneticize_korean("많을거같은")
    assert not any(
        item.get("rule_id") == "R013" and item.get("changed")
        for item in unlicensed["rules"]
    )

 
def test_236_candidate_exact_lexical_fortition_and_nikl_29_26_licenses():
    expected = {
        "정권": "정꿘",
        "유사성": "유사썽",
        "혐오증": "혀모쯩",
        "머리속에": "머리쏘게",
        "연전연패": "연전년패",
        "출시미정에": "출씨미정에",
    }
    for word, surface in expected.items():
        result = phoneticize_korean(word)
        assert result["surface_hangul"] == surface, word
        assert result["ipa"]["ipa"], word
    유사성 = phoneticize_korean("유사성")
    assert 유사성["ipa"]["ipa"] == "ju.sa.s͈ʌŋ"
    assert any("juː.sa.s͈ʌŋ" in variant.get("ipa", "") for variant in 유사성["ipa"]["lexical_alternatives"])

    for word in ("정관", "유사증", "머리속으로", "연전연합", "고시미정에"):
        result = phoneticize_korean(word)
        expected_surface = {"연전연합": "연저년합", "머리속으로": "머리소그로"}.get(word, word)
        assert result["surface_hangul"] in ("", expected_surface), word
    assert not any(trace["rule_id"] == "R009" and trace["changed"] for trace in phoneticize_korean("연전연합")["rules"])
    # 혐오성 undergoes ordinary 혐>혀 liaison, but the unlisted -성 form
    # must not receive the dictionary-backed fortis onset.
    assert "s͈" not in phoneticize_korean("혐오성")["ipa"]["ipa"]

    for word, pair in (("정권", "정>권"), ("유사성", "사>성"), ("혐오증", "오>증"), ("머리속에", "리>속")):
        items, traces = apply_ordered_rules(parse_syllables(word), ["R008"])
        assert traces[0].changed, word
        assert traces[0].license_context == f"R008:lexical:{word}:{pair}", word


def test_nikl_rule_29_connected_phrase_licenses_cover_the_three_residual_phrase_patterns():
    cases = {
        "홍콩 영화들": "홍콩 녕화들",
        "한국 여자로": "한궁 녀자로",
        "첫 연애": "천 녀내",
    }
    for phrase, expected_surface in cases.items():
        items, traces = apply_ordered_rules(
            parse_syllables(phrase),
            ["R009", "R001", "R005", "R002"],
            boundary_mode="phrase",
        )
        from korean_ukrainian.pipeline import _render_surface_hangul
        assert _render_surface_hangul(items) == expected_surface
        assert traces[0].changed, phrase
        assert traces[0].license_context.startswith("R009:phrase:"), phrase

def test_nikl_rule_29_residual_phrase_licenses_do_not_infer_hidden_spaces():
    for compact in ("홍콩영화들", "한국여자로", "첫연애"):
        items, traces = apply_ordered_rules(
            parse_syllables(compact),
            ["R009", "R001", "R005", "R002"],
            boundary_mode="phrase",
        )
        assert not traces[0].changed, compact
