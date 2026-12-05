import pytest
from korean_ukrainian.pipeline import phoneticize_korean, transliterate_korean

def test_basic_broad_ipa(): assert phoneticize_korean("가")["ipa"]["ipa"]=="ka"
def test_intervocalic_lenis_voicing(): assert "ɡ" in phoneticize_korean("아가")["ipa"]["ipa"]
def test_ipa_level_is_explicit(): assert phoneticize_korean("가",ipa_level="phonemic")["ipa"]["level"]=="phonemic"
def test_narrow_ipa_is_explicitly_partial_and_source_scoped():
    narrow = phoneticize_korean("사", ipa_level="narrow")["ipa"]
    assert narrow["ipa"] == "sʰa̠"
    assert narrow["level"] == "narrow"
    assert narrow["realization_status"] == "partial-narrow-research-profile"
    assert narrow["transcription_profile"]["target_compatible"] is False

    # Default broad IPA remains stable; narrow is opt-in only.
    assert phoneticize_korean("사")["ipa"]["ipa"] == "sa"
    assert phoneticize_korean("시", ipa_level="narrow")["ipa"]["ipa"] == "ɕʰi"
    assert phoneticize_korean("쇼", ipa_level="narrow")["ipa"]["ipa"] == "sʰjo"


def test_research_only_broad_variants_cover_236_profile_cases_without_changing_canonical_ipa():
    game = phoneticize_korean("게임")["ipa"]
    assert game["ipa"] == "ke.im"
    assert any(variant["ipa"] == "k͈e.im" and "NIKL" in variant["note"] for variant in game["variants"])

    short_front = phoneticize_korean("주는대로")["ipa"]
    assert any("ㅐ [e]" in variant.get("vowels", []) for variant in short_front["variants"])
    long_front = phoneticize_korean("대한민국")["ipa"]
    assert any("ㅐ [ɛ]" in variant.get("vowels", []) and "ɛ" in variant["ipa"] for variant in long_front["variants"])


def test_research_only_lenis_sibilant_variant_is_limited_to_kang_2010_contexts():
    for word, expected in (("시", "ɕi"), ("샤", "ɕja"), ("셰", "ɕje")):
        variants = phoneticize_korean(word)["ipa"]["variants"]
        assert any(item["ipa"] == expected for item in variants), word

    # The reviewed evidence does not cover /jʌ, jo, ju/ or fortis /s͈/.
    for word in ("쇼", "슈", "셔", "섀", "씨"):
        variants = phoneticize_korean(word)["ipa"]["variants"]
        assert not any("ɕ" in item["ipa"] for item in variants), word


def test_resyllabified_lenis_sibilant_variant_uses_surface_onset():
    for word in ("멋있어", "멋있노", "무슨뜻임", "것이냐", "저딴짓이면서", "법알못이구만"):
        variants = phoneticize_korean(word)["ipa"]["variants"]
        assert any("ɕi" in item["ipa"] for item in variants), word


def test_broad_ipa_voicing_after_sonorant():
    result = phoneticize_korean("현대")["ipa"]["ipa"]
    assert "d" in result

def test_broad_ipa_voicing_of_jieut_after_vowel():
    result = phoneticize_korean("표준")["ipa"]["ipa"]
    assert "dʑ" in result


def test_complex_coda_components_are_explicit_in_phonemic_ipa():
    from korean_ukrainian.phonology import split_coda, parse_syllables
    from korean_ukrainian.ipa import realize_syllables
    assert split_coda("ㄳ") == ("ㄱ", "ㅅ")
    assert split_coda("ㄶ") == ("ㄴ", "ㅎ")
    result = realize_syllables(parse_syllables("넋"), level="phonemic")["ipa"]
    assert "ks" in result



def test_consonant_onset_ui_is_surface_i_but_preserves_phonemic_form():
    from korean_ukrainian.phonology import parse_syllables
    from korean_ukrainian.ipa import realize_syllables
    items = parse_syllables("희망")
    assert realize_syllables(items, level="broad")["ipa"] == "hi.maŋ"
    assert realize_syllables(items, level="phonemic")["ipa"].startswith("hɰi")



def test_broad_ipa_for_complex_coda_aspiration():
    assert phoneticize_korean("읽히다")["ipa"]["ipa"] == "il.kʰi.da"
    assert phoneticize_korean("앉히다")["ipa"]["ipa"] == "an.tɕʰi.da"
    assert phoneticize_korean("넓히다")["ipa"]["ipa"] == "nʌl.pʰi.da"



def test_ipa_renderer_preserves_word_boundaries():
    assert phoneticize_korean("현대 한국어")["ipa"]["ipa"] == "hjʌn.dɛ haːn.ɡu.ɡʌ"


def test_section4_generic_oe_and_wi_diphthong_variants():
    oe = phoneticize_korean("괴물")["ipa"]
    assert oe["ipa"] == "kø.mul"
    assert [variant["ipa"] for variant in oe["variants"]] == ["kwe.mul"]
    assert oe["variants"][0]["syllable_indices"] == [0]

    wi = phoneticize_korean("귀")["ipa"]
    assert wi["ipa"] == "ky"
    assert [variant["ipa"] for variant in wi["variants"]] == ["kwi", "kɥi"]

def test_section4_combines_up_to_three_optional_vowels():
    result = phoneticize_korean("괴물귀")["ipa"]
    assert result["ipa"] == "kø.mul.ɡy"
    assert [variant["ipa"] for variant in result["variants"]] == [
        "kwe.mul.ɡy",
        "kø.mul.ɡwi",
        "kwe.mul.ɡwi",
        "kø.mul.ɡɥi",
    ]

def test_section4_keeps_sourced_lexical_length_and_spelling_in_variants():
    result = phoneticize_korean("회")["ipa"]
    assert result["ipa"] == "hø"
    assert [variant["ipa"] for variant in result["variants"]] == ["hwe"]
    assert result["variants"][0]["syllable_indices"] == [0]

def test_phonemic_ipa_does_not_add_surface_diphthong_variants():
    result = phoneticize_korean("괴물", ipa_level="phonemic")["ipa"]
    assert result["variants"] == []


def test_section5_non_initial_ui_has_a_generic_i_variant():
    result = phoneticize_korean("민주주의")["ipa"]
    assert result["ipa"] == "miɲ.dʑu.dʑu.ɰi"
    assert [variant["ipa"] for variant in result["variants"]] == ["miɲ.dʑu.dʑu.i"]
    assert result["variants"][0]["syllable_indices"] == [3]

def test_section5_does_not_generalize_non_initial_ui_across_word_boundaries():
    result = phoneticize_korean("민주주의 의의")["ipa"]
    # The final ㅢ in 민주주의 has a §5 alternate, but the next word starts
    # independently. The exact lexical entry for 의의 preserves [ɰi.i];
    # word-internal [i] must not be applied to the initial syllable of 의의.
    assert result["ipa"] == "miɲ.dʑu.dʑu.ɰi ɰi.i"
    assert [variant["ipa"] for variant in result["variants"]] == [
        "miɲ.dʑu.dʑu.i ɰi.i"
    ]


def test_section5_generic_ye_has_optional_e_except_in_ye_and_rye():
    result = phoneticize_korean("폐기")["ipa"]
    assert result["ipa"] == "pʰje.ɡi"
    assert [variant["ipa"] for variant in result["variants"]] == ["pʰe.ɡi"]
    assert result["variants"][0]["syllable_indices"] == [0]

    assert phoneticize_korean("예")["ipa"]["variants"] == []
    assert phoneticize_korean("례")["ipa"]["variants"] == []

def test_section5_combines_generic_ye_variants():
    result = phoneticize_korean("폐기계")["ipa"]
    assert result["ipa"] == "pʰje.ɡi.ɡje"
    assert [variant["ipa"] for variant in result["variants"]] == [
        "pʰe.ɡi.ɡje",
        "pʰje.ɡi.ɡe",
        "pʰe.ɡi.ɡe",
    ]


def test_broad_ipa_preserves_final_ng_before_vowel_initial_syllable():
    expected = {
        "공인": "koŋ.in",
        "양아치": "jaŋ.a.tɕʰi",
        "동요": "toŋ.jo",
        "동이": "toŋ.i",
    }
    for word, ipa in expected.items():
        assert phoneticize_korean(word)["ipa"]["ipa"] == ipa, word


def test_nikl_section_24_source_backed_fortition_examples():
    expected = {"닮다": "tam.t͈a", "넘게": "nʌm.k͈e", "굶다": "kum.t͈a"}
    for word, ipa in expected.items():
        result = phoneticize_korean(word)
        assert result["ipa"]["ipa"] == ipa, word
        assert any(
            trace.get("rule_id") == "R010"
            and trace.get("license_context") == f"R010:stem_n_m+suffix:{word}:{word[0]}>" + word[1]
            for trace in result["rules"]
        ), word

    negative = phoneticize_korean("굶기다")
    assert not any(
        trace.get("rule_id") == "R010"
        and (trace.get("license_context") or "").startswith("R010:stem_n_m+suffix:")
        for trace in negative["rules"]
    ), (
        "causative/passive -기- must remain outside the §24 stem+ending license"
    )


def test_nikl_끌다_lexical_surface_and_ipa_do_not_invent_fortition():
    result = phoneticize_korean("끌다")
    assert result["surface_hangul"] == "끌다"
    assert result["ipa"]["ipa"] == "k͈ɯːl.da"
    target = transliterate_korean("끌다")
    assert target["target_status"] == "unavailable"
    assert target["candidate_orthography"] == "ккилда"

    # Preserve the separate §7 length-retention exception in 끌어.
    inflected = phoneticize_korean("끌어")
    assert inflected["surface_hangul"] == "끄러"
    assert inflected["ipa"]["ipa"] == "k͈ɯː.ɾʌ"


def test_broad_ipa_absorbs_yod_after_palatal_affricates():
    from korean_ukrainian.ipa import realize_syllables
    from korean_ukrainian.phonology import parse_syllables

    expected = {"져": "tɕʌ", "쪄": "tɕ͈ʌ", "쳐": "tɕʰʌ"}
    phonemic_expected = {"져": "tɕjʌ", "쪄": "tɕ͈jʌ", "쳐": "tɕʰjʌ"}
    for word, ipa in expected.items():
        assert realize_syllables(parse_syllables(word), level="broad")["ipa"] == ipa
        # The phonemic layer preserves the underlying glide; only broad
        # surface IPA applies NIKL Standard Pronunciation Rule 5's exception.
        assert realize_syllables(parse_syllables(word), level="phonemic")["ipa"] == phonemic_expected[word]


def test_yod_absorption_fixes_benchmark_mismatches():
    expected = {
        "던져주다": "tʌɲ.dʑʌ.dʑu.da",
        "쳐먹고": "tɕʰʌ.mʌk̚.k͈o",
        "빠져": "p͈a.dʑʌ",
    }
    for word, ipa in expected.items():
        assert phoneticize_korean(word)["ipa"]["ipa"] == ipa, word


def test_python_ipa_results_expose_a_versioned_profile_contract():
    expected = {
        "phonemic": ("clippyfirst-korean-phonemic-v1", "phonemic"),
        "broad": ("clippyfirst-korean-broad-v2", "broad"),
        "narrow": ("clippyfirst-korean-narrow-contextual-allophones-v36", "narrow"),
    }
    for level, (profile_id, profile_level) in expected.items():
        result = phoneticize_korean("씨", ipa_level=level)["ipa"]
        assert result["ipa_profile"] == profile_id
        assert result["ipa_profile_version"] == (36 if level == "narrow" else (2 if level == "broad" else 1))
        assert result["ipa_profile_level"] == profile_level
        assert result["ipa_profile_status"] == (
            "partial-research-only" if level == "narrow"
            else "unadjudicated-cross-runtime"
        )


def test_python_broad_profile_uses_the_shared_unadjudicated_fixture():
    import json
    from pathlib import Path

    fixture = json.loads(
        (Path(__file__).parent / "fixtures" / "korean-ipa-profile-pairs-2026-10-27.json")
        .read_text(encoding="utf-8")
    )
    assert fixture["adjudication_status"] == "UNADJUDICATED"
    assert fixture["target_adapter_eligibility"] == "UNVERIFIED"
    for item in fixture["cases"]:
        result = phoneticize_korean(item["source"], ipa_level="broad")["ipa"]
        assert result["ipa"] == item["python_broad_ipa"], item["source"]

def test_nasal_glide_rule_is_shared_by_native_and_narrow_but_not_phonemic():
    # Source-scoped [ɲ] before selected /j/-initial nuclei is shared by
    # Native and Narrow; it is not a general replacement for Korean /n/.
    narrow_expected = {
        "냐": "ɲja̠",
        "얘": "jɛ̝",  # no onset ㄴ: must not synthesize a nasal
        "녀": "ɲjʌ̹",
        "녜": "ɲje̞",
        "뇨": "ɲjo",
        "뉴": "ɲju",
    }
    for word, expected in narrow_expected.items():
        assert phoneticize_korean(word, ipa_level="narrow")["ipa"]["ipa"] == expected

    # Negative controls: /n/ before ㅣ and a non-glide context stays [n].
    assert phoneticize_korean("니", ipa_level="narrow")["ipa"]["ipa"] == "ni"
    assert phoneticize_korean("난", ipa_level="narrow")["ipa"]["ipa"] == "na̠n"

    # Native and Narrow retain the segmental distinction; phonemic IPA
    # preserves underlying /n/. /i/ is intentionally excluded.
    assert phoneticize_korean("냐", ipa_level="broad")["ipa"]["ipa"] == "ɲja"
    assert phoneticize_korean("냐", ipa_level="phonemic")["ipa"]["ipa"] == "nja"

def test_narrow_h_after_sonorant_retains_uncertainty_instead_of_forcing_voiced_allophone():
    # Seoul/Gwangju evidence reports optional voicing, weakening and deletion.
    # The partial profile therefore keeps [h] in its default string and does
    # not invent [ɦ] without token-specific speaker/acoustic evidence.
    expected = {
        "감히": "ka̠m.çi",
        "간호원": "ka̠n.ho̞.wʌ̹n",
        "영화": "jʌ̹ŋ.hwa̠",
    }
    for word, ipa in expected.items():
        result = phoneticize_korean(word, ipa_level="narrow")["ipa"]
        assert result["ipa"] == ipa, word
        assert result["transcription_profile"]["target_compatible"] is False
        assert "ɦ" not in result["ipa"]

    # Negative controls: no preceding sonorant coda, or a word boundary.
    assert phoneticize_korean("하", ipa_level="narrow")["ipa"]["ipa"] == "ha̠"
    assert phoneticize_korean("감 하", ipa_level="narrow")["ipa"]["ipa"] == "ka̠m ha̠"

    # The default broad and underlying phonemic representations remain stable.
    assert phoneticize_korean("감히", ipa_level="broad")["ipa"]["ipa"] == "kam.hi"
    assert phoneticize_korean("감히", ipa_level="phonemic")["ipa"]["ipa"] == "kam.hi"



def test_broad_sibilant_palatalization_is_available_as_an_optional_ipa_variant():
    from korean_ukrainian.pipeline import phoneticize_korean

    result = phoneticize_korean("시")["ipa"]
    assert result["ipa"] == "si"
    assert any(variant["ipa"] == "ɕi" for variant in result["variants"])

    # The optional lenis candidate is supported only in /i, ye, ya/ contexts.
    assert any(variant["ipa"] == "ɕja" for variant in phoneticize_korean("샤")["ipa"]["variants"])
    assert any(variant["ipa"] == "ɕje" for variant in phoneticize_korean("셰")["ipa"]["variants"])
    for word in ("섀", "셔", "쇼", "슈"):
        assert not any("ɕ" in variant["ipa"] for variant in phoneticize_korean(word)["ipa"]["variants"]), word

    fortis = phoneticize_korean("씨")["ipa"]
    assert fortis["ipa"] == "s͈i"
    assert not any("ɕ͈" in variant["ipa"] for variant in fortis["variants"])


def test_narrow_h_has_context_conditioned_palatal_and_velar_allophones():
    from korean_ukrainian.pipeline import phoneticize_korean

    assert phoneticize_korean("히", ipa_level="narrow")["ipa"]["ipa"] == "çi"
    assert phoneticize_korean("후", ipa_level="narrow")["ipa"]["ipa"] == "ɸʷu"
    assert phoneticize_korean("호", ipa_level="narrow")["ipa"]["ipa"] == "ɸʷo̞"
    assert phoneticize_korean("흐", ipa_level="narrow")["ipa"]["ipa"] == "xɯ"
    assert phoneticize_korean("하", ipa_level="narrow")["ipa"]["ipa"] == "ha̠"



def test_yae_and_unreviewed_glide_contexts_do_not_receive_sibilant_candidate():
    from korean_ukrainian.pipeline import phoneticize_korean

    assert phoneticize_korean("섀", ipa_level="narrow")["ipa"]["ipa"] == "sʰjɛ̝"
    broad = phoneticize_korean("섀")["ipa"]
    assert broad["ipa"] == "sjɛ"
    assert not any(variant["ipa"] == "ɕjɛ" for variant in broad["variants"])

def test_broad_h_allophones_are_optional_and_profile_scoped():
    from korean_ukrainian.pipeline import phoneticize_korean

    hi = phoneticize_korean("히")["ipa"]
    hu = phoneticize_korean("후")["ipa"]
    assert hi["ipa"] == "hi"
    assert any(item["ipa"] == "çi" for item in hi["variants"])
    assert hu["ipa"] == "hu"
    assert any(item["ipa"] == "xu" for item in hu["variants"])
    assert phoneticize_korean("하")["ipa"]["variants"] == []


def test_seoul_broad_profile_offers_source_scoped_h_and_conservative_liquid_output():
    from korean_ukrainian.pipeline import phoneticize_korean

    h = phoneticize_korean("아하")["ipa"]
    assert h["ipa"] == "a.ha"
    assert any(item["ipa"] == "a.ɸa" for item in h["variants"])

    liquid = phoneticize_korean("나라")["ipa"]
    assert liquid["ipa"] == "na.ɾa"
    assert liquid["ipa"] == "na.ɾa"
    assert not any("ɭ" in item["ipa"] for item in liquid["variants"])

    # Lee (1993, p.31) classifies /s/ as fortis; it cannot license a
    # lenis /s/ variant. Kang (2010) supports only /i, ye, ya/ acoustic
    # coarticulation; do not generalize to all /j/-initial diphthongs.
    for word in ("셔", "쇼", "슈"):
        sibilant = phoneticize_korean(word)["ipa"]
        assert sibilant["ipa"].startswith("s")
        assert not any("ɕ" in item["ipa"] for item in sibilant["variants"]), word
    fortis = phoneticize_korean("쑈")["ipa"]
    assert not any("ɕ͈" in item["ipa"] for item in fortis["variants"])
 
def test_genitive_particle_ui_uses_rule5_e_variant_not_lexical_i_variant():
    for word in ("그놈의", "자신의"):
        result = phoneticize_korean(word)["ipa"]
        assert result["ipa"].endswith("ɰi"), word
        assert any(variant["ipa"].endswith("e") for variant in result["variants"]), word
        assert not any(variant["ipa"].endswith("mi") or variant["ipa"].endswith("ni") for variant in result["variants"]), word

    lexical = phoneticize_korean("민주주의")["ipa"]
    assert any(variant["ipa"].endswith("i") for variant in lexical["variants"])


def test_same_word_coda_liquid_plus_h_exposes_retained_lenition_candidate():
    from korean_ukrainian.pipeline import phoneticize_korean

    for word, primary, expected in (
        ("말하", "ma̠l.ha̠", "ma̠ɾ.ɦa̠"),
        ("말히", "ma̠l.çi", "ma̠ɾ.ʝi"),
    ):
        result = phoneticize_korean(word, ipa_level="narrow")["ipa"]
        assert result["ipa"] == primary
        candidate = next(item for item in result["variants"] if item["ipa"] == expected)
        assert candidate["selected"] is False
        assert candidate["evidence_status"] == "source-scoped-h-lenition-liquid-retained-candidate-only"


def test_same_word_coda_liquid_plus_h_exposes_retroflex_retained_lenition_hypothesis():
    from korean_ukrainian.pipeline import phoneticize_korean

    for word, expected in (("말하", "ma̠ɭ.ɦa̠"), ("말히", "ma̠ɭ.ʝi")):
        result = phoneticize_korean(word, ipa_level="narrow")["ipa"]
        candidate = next(item for item in result["variants"] if item["ipa"] == expected)
        assert candidate["selected"] is False
        assert candidate["evidence_status"] == "source-scoped-h-lenition-retroflex-liquid-interaction-candidate-only"
        assert candidate["syllable_indices"] == [0, 1]


def test_narrow_ipa_serializes_korean_affricates_with_explicit_tie_bars():
    from korean_ukrainian.pipeline import phoneticize_korean

    expected = {
        "자": "t͡ɕa̠",
        "짜": "t͡ɕ͈a̠",
        "차": "t͡ɕʰa̠",
        "아자": "a̠.d͡ʑa̠",
    }
    for word, ipa in expected.items():
        assert phoneticize_korean(word, ipa_level="narrow")["ipa"]["ipa"] == ipa, word

    # The serialization change is narrow-profile-only; broad and phonemic
    # representations keep their existing contracts.
    assert phoneticize_korean("차")["ipa"]["ipa"] == "tɕʰa"
    assert phoneticize_korean("차", ipa_level="phonemic")["ipa"]["ipa"] == "tɕʰa"

 
def test_coda_n_palatalization_before_same_word_affricates_is_shared_by_native_and_narrow():
    broad_expected = {
        "안자": "aɲ.dʑa",
        "안짜": "aɲ.tɕ͈a",
        "안차": "aɲ.tɕʰa",
    }
    for word, expected in broad_expected.items():
        assert phoneticize_korean(word, ipa_level="broad")["ipa"]["ipa"] == expected, word
        narrow = phoneticize_korean(word, ipa_level="narrow")["ipa"]["ipa"]
        assert "ɲ" in narrow, (word, narrow)

    # A word boundary blocks coda-to-onset palatalization.
    assert phoneticize_korean("안 차", ipa_level="broad")["ipa"]["ipa"] == "an tɕʰa"
    # The underlying phonemic layer remains /n/, not [ɲ].
    assert phoneticize_korean("안자", ipa_level="phonemic")["ipa"]["ipa"] == "an.tɕa"
