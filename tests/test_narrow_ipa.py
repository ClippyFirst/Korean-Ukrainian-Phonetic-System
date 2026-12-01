from korean_ukrainian.pipeline import phoneticize_korean, transliterate_korean
from korean_ukrainian.ipa import realize_syllables
from korean_ukrainian.phonology import parse_syllables
from korean_ukrainian.ipa_profiles import PROFILE_REGISTRY


def _ipa(word: str, level: str) -> dict:
    return phoneticize_korean(word, ipa_level=level)["ipa"]


def test_broad_ipa_contract_is_uncha̠nged():
    assert _ipa("사", "broad")["ipa"] == "sa"
    assert _ipa("시", "broad")["ipa"] == "si"


def test_narrow_profile_aspirates_lenis_sibilant_without_cha̠nging_broad():
    narrow = _ipa("사", "narrow")
    assert narrow["ipa"] == "sʰa̠"
    assert narrow["level"] == "narrow"
    assert narrow["transcription_profile"]["name"] == "korean-narrow-contextual-allophones-v32"
    assert narrow["ipa_profile_version"] == 32
    assert narrow["transcription_profile"]["target_compatible"] is False
    assert narrow["transcription_profile"]["limitations"]
    assert any("same-word coda ㄹ + onset ㅎ" in item for item in narrow["transcription_profile"]["scope"])
    assert any("interaction hypotheses" in item for item in narrow["transcription_profile"]["limitations"])


def test_narrow_profile_palatalizes_sibilants_only_in_reviewed_contexts():
    assert _ipa("시", "narrow")["ipa"] == "ɕʰi"
    assert _ipa("샤", "narrow")["ipa"] == "ɕʰja̠"
    assert _ipa("셰", "narrow")["ipa"] == "ɕʰje̞"
    # Kang (2010) reports a distinct spectral pattern for /yu, yo/ and
    # does not license a generalization to other /j/-initial nuclei.
    assert _ipa("쇼", "narrow")["ipa"] == "sʰjo"
    assert _ipa("슈", "narrow")["ipa"] == "sʰju"
    assert _ipa("섀", "narrow")["ipa"] == "sʰjɛ"


def test_narrow_profile_palatalizes_n_before_glide_nuclei_but_not_before_i():
    assert _ipa("녀", "narrow")["ipa"] == "ɲjʌ̹"
    assert _ipa("냐", "narrow")["ipa"] == "ɲja̠"
    assert _ipa("뉴", "narrow")["ipa"] == "ɲju"
    # The rule is scoped to glide-initial nuclei, not generalized to /i/.
    assert _ipa("니", "narrow")["ipa"] == "ni"
    assert _ipa("난", "narrow")["ipa"] == "na̠n"
    # Broad IPA and the production-default profile remain uncha̠nged.
    assert _ipa("녀", "broad")["ipa"] == "njʌ"



def test_rounded_front_vowel_uses_ɥi_primary_and_keeps_initial_wi_variant():
    initial = _ipa("위", "narrow")
    assert initial["ipa"] == "ɥi"
    initial_variant = next(item for item in initial["variants"] if item["ipa"] == "wi")
    assert initial_variant["selected"] is False
    assert initial_variant["evidence_status"] == "source-scoped-position-conditioned-variant-only"

    postconsonantal = _ipa("귀", "narrow")
    assert postconsonantal["ipa"] == "kɥi"
    assert not any(item["ipa"] == "kɥi" for item in postconsonantal["variants"])

    interaction = _ipa("쉽다", "narrow")
    assert interaction["ipa"] == "sʰɥip̚.t͈a̠"
    combined = next(item for item in interaction["variants"] if item["ipa"] == "ɕʰɥip̚.t͈a̠")
    assert combined["selected"] is False
    assert combined["evidence_status"] == "source-scoped-iterative-palatalization-candidate-only"
    assert any("10.1017/9781108292351" in ref for ref in combined["evidence_refs"])


def test_tense_sibilant_is_not_aspirated_and_palatalization_is_not_assumed():
    assert _ipa("싸", "narrow")["ipa"] == "s͈a̠"
    # Evidence for tense /s͈/ palatalization is mixed; do not infer it from
    # the teacher's outputs or generalize the lenis /s/ rule.
    assert _ipa("쌰", "narrow")["ipa"] == "s͈ja̠"


def test_fortis_sibilant_palatalizes_before_i_in_the_reference_profile_only():
    assert _ipa("씨", "narrow")["ipa"] == "ɕ͈i"
    assert _ipa("아씨", "narrow")["ipa"] == "a̠.ɕ͈i"
    assert _ipa("쌰", "narrow")["ipa"] == "s͈ja̠"
    for word in ("씨", "아씨"):
        result = _ipa(word, "narrow")
        assert not any(item.get("evidence_status") == "preliminary-conflicting-fortis-sibilant-palatalization-candidate-only"
                       for item in result["variants"])


def test_narrow_profile_is_explicitly_partial_and_does_not_cha̠nge_target_default():
    narrow = _ipa("사", "narrow")
    broad = _ipa("사", "broad")
    assert narrow["realization_status"] == "partial-narrow-research-profile"
    assert broad["ipa"] == "sa"
    assert broad.get("transcription_profile") is None



def test_partial_narrow_profile_is_not_accepted_as_ukrainian_target_input():
    result = transliterate_korean("사", ipa_level="narrow")
    assert result["target_status"] == "unavailable"
    assert result["target_unavailable_reason"] == "narrow_ipa_profile_not_target_compatible"
    assert result["ukrainian_orthography"] is None


def test_python_broad_fortis_sibilant_baseline_is_not_browser_profile_gold():
    # Python's broad profile currently emits s͈ before ㅣ; the browser's legacy
    # contextual profile emits ɕ͈. This records the Python side only and does
    # not adjudicate which profile is correct or enable target adaptation.
    assert _ipa("씨", "broad")["ipa"] == "s͈i"
    assert _ipa("싸", "broad")["ipa"] == "s͈a"

def test_narrow_seoul_h_and_intervocalic_liquid_tap_are_contextual():
    assert _ipa("아하", "narrow")["ipa"] == "a̠.ɦa̠"
    assert _ipa("아히", "narrow")["ipa"] == "a̠.ʝi"
    assert _ipa("으흐", "narrow")["ipa"] == "ɯ.ɣɯ"
    assert _ipa("오호", "narrow")["ipa"] == "o̞.βo̞"
    assert _ipa("하", "narrow")["ipa"] == "ha̠"
    assert _ipa("히", "narrow")["ipa"] == "çi"
    assert _ipa("후", "narrow")["ipa"] == "ɸʷu"
    assert _ipa("호", "narrow")["ipa"] == "ɸʷo̞"
    assert _ipa("흐", "narrow")["ipa"] == "xɯ"
    assert _ipa("아후", "narrow")["ipa"] == "a̠.βu"
    assert _ipa("아 후", "narrow")["ipa"] == "a̠ ɸʷu"
    # Crosby & Dalola (2021): 99.3% of intervocalic liquids in their
    # 12-speaker Standard Korean sample were taps; do not emit [ɭ] here.
    assert _ipa("나라", "narrow")["ipa"] == "na̠.ɾa̠"
    assert _ipa("다리", "narrow")["ipa"] == "ta̠.ɾi"
    assert _ipa("물론", "narrow")["ipa"] == "mul.lo̞n"
    variant = next(item for item in _ipa("나라", "narrow")["variants"] if item["ipa"] == "na̠.ɭa̠")
    assert variant["layer"] == "narrow"
    assert variant["selected"] is False
    assert variant["evidence_status"] == "conflicting-source-descriptions-variant-only"
    assert len(variant["evidence_refs"]) == 2
    assert _ipa("하", "narrow")["ipa"] == "ha̠"
    assert _ipa("가을", "narrow")["ipa"] == "ka̠.ɯɭ"

def test_post_sonorant_h_uses_cross_corpus_reference_allophones_in_selected_contexts():
    assert _ipa("안하", "narrow")["ipa"] == "a̠n.ɦa̠"
    assert _ipa("신혼", "narrow")["ipa"] == "ɕʰin.βo̞n"
    assert _ipa("영화", "narrow")["ipa"] == "jʌ̹ŋ.βwa̠"
    assert _ipa("감히", "narrow")["ipa"] == "ka̠m.çi"
    assert _ipa("연휴", "narrow")["ipa"] == "jʌ̹n.çju"
    assert _ipa("안하", "broad")["ipa"] == "an.ha"


def test_word_final_coda_lateral_uses_retroflex_primary_but_pre_h_remains_variant():
    final = _ipa("팔", "narrow")
    assert final["ipa"] == "pʰa̠ɭ"
    assert not any(item["ipa"] == "pʰa̠ɭ" for item in final["variants"])

    pre_h = realize_syllables(parse_syllables("말하"), level="narrow")
    assert pre_h["ipa"] == "ma̠l.ɦa̠"
    pre_h_variant = next(item for item in pre_h["variants"] if item["ipa"] == "ma̠ɭ.ɦa̠")
    assert pre_h_variant["selected"] is False
    assert "before /h/" in pre_h_variant["note"]


def test_coda_retroflex_variant_does_not_leak_into_non_triggering_contexts():
    result = realize_syllables(parse_syllables("팔이"), level="narrow")
    assert result["ipa"] == "pʰa̠l.i"
    assert not any("coda ㄹ" in item.get("vowels", [""])[0] for item in result["variants"])


def test_preconsonantal_coda_lateral_ha̠s_a_separate_unselected_retroflex_candidate():
    result = realize_syllables(parse_syllables("물론"), level="narrow")
    assert result["ipa"] == "mul.lo̞n"
    variant = next(item for item in result["variants"] if item["ipa"] == "muɭ.lo̞n")
    assert variant["selected"] is False
    assert variant["evidence_status"] == "speaker-conditioned-sociophonetic-variant-only"
    assert "preconsonantal" in variant["note"]
    assert any("10.3765/plsa.v6i1.5002" in ref for ref in variant["evidence_refs"])


def test_geminate_lateral_before_i_j_uses_cross_corpus_primary_sequence():
    result = realize_syllables(parse_syllables("빨리"), level="narrow")
    assert result["ipa"] == "p͈a̠ɭ.ʎi"
    assert not any("lʲ" in item["ipa"] for item in result["variants"])


def test_geminate_lateral_olrin_uses_primary_retroflex_palatal_sequence():
    result = _ipa("올린", "narrow")
    assert result["ipa"] == "o̞ɭ.ʎin"
    assert not any(item["ipa"] == "o̞ɭ.ʎin" for item in result["variants"])


def test_liquid_assimilation_plus_geminate_palatalization_uses_primary_lateral_sequence():
    result = _ipa("관리자", "narrow")
    assert result["ipa"] == "kwa̠ɭ.ʎi.d͡ʑa̠"


def test_coda_nasal_palatalization_before_affricates_is_optional_only():
    result = realize_syllables(parse_syllables("군주"), level="narrow")
    assert result["ipa"] == "kun.d͡ʑu"
    by_ipa = {item["ipa"]: item for item in result["variants"]}
    assert "kuɲ.d͡ʑu" in by_ipa
    assert "kunj.d͡ʑu" in by_ipa
    for variant in (by_ipa["kuɲ.d͡ʑu"], by_ipa["kunj.d͡ʑu"]):
        assert variant["selected"] is False
        assert variant["evidence_status"] == "secondary-description-candidate-only"
        assert "same-word coda ㄴ before alveopalatal affricate" in variant["environment"]
        assert any("1324541" in ref for ref in variant["evidence_refs"])


def test_word_final_coda_stops_expose_unreleased_candidates_without_selecting_them():
    for word, primary, broad_primary, candidate in (
        ("낫", "na̠t̚", "nat̚", "na̠t"),
        ("밖", "pa̠k̚", "pak̚", "pa̠k"),
        ("밥", "pa̠p̚", "pap̚", "pa̠p"),
        ("닭", "ta̠k̚", "tak̚", "ta̠k"),
        ("값", "ka̠p̚", "kap̚", "ka̠p"),
    ):
        parsed = parse_syllables(word)
        result = realize_syllables(parsed, level="narrow")
        broad = realize_syllables(parsed, level="broad")
        assert result["ipa"] == primary
        assert broad["ipa"] == broad_primary
        variant = next(item for item in result["variants"] if item["ipa"] == candidate)
        assert variant["selected"] is False
        assert variant["evidence_status"] == "source-scoped-release-variation-candidate-only"
        assert "optional released" in variant["environment"]
        assert any("10.1006/JPHO.1996.0016" in ref for ref in variant["evidence_refs"])
        assert any("10.13064/ksss.2026.18.1.021" in ref for ref in variant["evidence_refs"])

    nonfinal = realize_syllables(parse_syllables("낫다"), level="narrow")
    assert not any(item["evidence_status"] == "source-scoped-release-variation-candidate-only"
                   for item in nonfinal["variants"])


def test_coda_l_tap_candidate_is_jointly_conditioned_on_h_elision():
    result = realize_syllables(parse_syllables("말하"), level="narrow")
    assert result["ipa"] == "ma̠l.ɦa̠"
    candidate = next(item for item in result["variants"] if item["ipa"] == "ma̠ɾ.a̠")
    assert candidate["selected"] is False
    assert candidate["evidence_status"] == "source-scoped-h-lenition-liquid-interaction-candidate-only"
    assert candidate["syllable_indices"] == [0, 1]
    assert any("10.3765/plsa.v6i1.5002" in ref for ref in candidate["evidence_refs"])
    assert "h" in candidate["uncertainty"].lower()

    palatal_h = realize_syllables(parse_syllables("말히"), level="narrow")
    assert palatal_h["ipa"] == "ma̠l.çi"
    # The cited pre-/h/ tap study does not adjudicate the palatal [ç] allophone
    # before /i/; do not compose a tap+deletion candidate in this narrower context.
    assert not any(item["ipa"] == "ma̠ɾ.i" for item in palatal_h["variants"])

    # The interaction is same-word and specific to coda ㄹ, not all sonorants.
    separated = realize_syllables(parse_syllables("말 하"), level="narrow")
    assert not any(item["evidence_status"] == "source-scoped-h-lenition-liquid-interaction-candidate-only"
                   for item in separated["variants"])
    nasal = realize_syllables(parse_syllables("만하"), level="narrow")
    assert not any(item["evidence_status"] == "source-scoped-h-lenition-liquid-interaction-candidate-only"
                   for item in nasal["variants"])



def test_coda_retroflex_candidate_exposes_source_conditioned_context_metadata():
    pre_h = realize_syllables(parse_syllables("말하"), level="narrow")
    assert pre_h["ipa"] == "ma̠l.ɦa̠"
    pre_h_variant = next(item for item in pre_h["variants"] if item["ipa"] == "ma̠ɭ.ha̠")
    assert pre_h_variant["selected"] is False
    assert any("10.21437/issp.2024-5" in ref for ref in pre_h_variant["evidence_refs"])
    assert pre_h_variant["source_conditioning"] == {
        "preceding_vowel_class": "back",
        "following_consonant_place": "glottal",
        "word_position": "polysyllabic_word_medial",
        "prosodic_environment": "polysyllabic_word_medial",
        "segmental_context": "pre_h",
        "study_effects": {
            "preceding_vowel": "lower_cog_back_vs_front",
            "following_place": "lower_cog_than_alveolar_reference",
            "prosody": "higher_cog_than_monosyllabic_word_final",
            "pause": "not_observable_from_orthography",
        },
        "interpretation": "gradient_group_effects_not_token_prediction",
    }

    back_labial = realize_syllables(parse_syllables("굴비"), level="narrow")
    assert back_labial["ipa"] == "kul.bi"
    labial_variant = next(item for item in back_labial["variants"] if item["ipa"] == "kuɭ.bi")
    assert labial_variant["source_conditioning"] == {
        "preceding_vowel_class": "back",
        "following_consonant_place": "labial",
        "word_position": "polysyllabic_word_medial",
        "prosodic_environment": "polysyllabic_word_medial",
        "segmental_context": "preconsonantal",
        "study_effects": {
            "preceding_vowel": "lower_cog_back_vs_front",
            "following_place": "lower_cog_than_alveolar_reference",
            "prosody": "higher_cog_than_monosyllabic_word_final",
            "pause": "not_observable_from_orthography",
        },
        "interpretation": "gradient_group_effects_not_token_prediction",
    }

    coronal = realize_syllables(parse_syllables("물론"), level="narrow")
    coronal_variant = next(item for item in coronal["variants"] if item["ipa"] == "muɭ.lo̞n")
    assert coronal_variant["source_conditioning"] == {
        "preceding_vowel_class": "back",
        "following_consonant_place": "alveolar",
        "word_position": "polysyllabic_word_medial",
        "prosodic_environment": "geminate",
        "segmental_context": "preconsonantal",
        "study_effects": {
            "preceding_vowel": "lower_cog_back_vs_front",
            "following_place": "alveolar_reference",
            "prosody": "mixed_measure_specific_evidence",
            "pause": "not_observable_from_orthography",
        },
        "interpretation": "gradient_group_effects_not_token_prediction",
        "geminate_evidence": {
            "crosby_2021_f3_vs_word_initial": "lower_f3_129_86_hz_p_0_0174",
            "crosby_2021_auditory_place": "6_of_275_retroflex",
            "crosby_seo_2025_normalized_cog_vs_monosyllabic_word_final": "not_significant_minus_19_87_hz_p_0_719",
            "interpretation": "measure_dependent_not_categorical",
        },
    }

    post_alveolar = realize_syllables(parse_syllables("달자"), level="narrow")
    post_alveolar_variant = next(item for item in post_alveolar["variants"] if item["ipa"].startswith("taɭ."))
    assert post_alveolar_variant["source_conditioning"]["following_consonant_place"] == "post_alveolar"
    assert post_alveolar_variant["source_conditioning"]["study_effects"]["following_place"] == "not_significant_vs_alveolar_reference"

    palatalized_sibilant = realize_syllables(parse_syllables("말시"), level="narrow")
    palatalized_variant = next(item for item in palatalized_sibilant["variants"] if item["ipa"].startswith("maɭ."))
    assert palatalized_variant["source_conditioning"]["following_consonant_place"] == "post_alveolar"

    plain_sibilant = realize_syllables(parse_syllables("말사"), level="narrow")
    plain_variant = next(item for item in plain_sibilant["variants"] if item["ipa"].startswith("maɭ."))
    assert plain_variant["source_conditioning"]["following_consonant_place"] == "alveolar"

    polysyllabic_final = realize_syllables(parse_syllables("가을"), level="narrow")
    assert polysyllabic_final["ipa"] == "ka̠.ɯɭ"
    assert not any(item["ipa"] == "ka̠.ɯɭ" for item in polysyllabic_final["variants"])
    assert final_variant["source_conditioning"] == {
        "preceding_vowel_class": "back",
        "following_consonant_place": "none",
        "word_position": "polysyllabic_word_final",
        "prosodic_environment": "polysyllabic_word_final",
        "segmental_context": "word_final",
        "study_effects": {
            "preceding_vowel": "lower_cog_back_vs_front",
            "following_place": "not_modeled_word_final",
            "prosody": "higher_cog_than_monosyllabic_word_final",
            "pause": "not_observable_from_orthography",
        },
        "interpretation": "gradient_group_effects_not_token_prediction",
    }

    monosyllabic_final = realize_syllables(parse_syllables("말"), level="narrow")
    assert monosyllabic_final["ipa"] == "maɭ"
    

    geminate = realize_syllables(parse_syllables("올린"), level="narrow")
    assert geminate["ipa"] == "o̞ɭ.ʎin"

    assert PROFILE_REGISTRY["narrow"]["profile_id"] == "clippyfirst-korean-narrow-contextual-allophones-v31"
    assert PROFILE_REGISTRY["narrow"]["profile_version"] == 31


def test_narrow_profile_does_not_invent_english_dark_l_for_korean_lateral():
    # Hwang et al. (2019) did not establish dark [ɫ] as a native Korean coda
    # category; Ahn (2017) instead reports vowel-conditioned formants and a
    # comparatively clear Korean word-final lateral. Keep [ɫ] out until
    # direct native-Korean articulatory/acoustic evidence warrants it.
    for word in ("말", "물", "일본", "올린", "말하", "물론"):
        result = realize_syllables(parse_syllables(word), level="narrow")
        assert "ɫ" not in result["ipa"]
        assert all("ɫ" not in item.get("ipa", "") for item in result["variants"])


def test_word_medial_h_before_rounded_vowel_or_glide_uses_beta_primary():
    for word in ("문화", "선호", "계획", "탕후루"):
        result = _ipa(word, "narrow")
        assert "β" in result["ipa"], word
        assert not any(item.get("evidence_status") == "source-scoped-rounded-postsonorant-h-voicing-candidate-only"
                       for item in result["variants"]), word


def test_coda_l_plus_h_before_rounded_vowel_keeps_tap_beta_interaction_candidate():
    result = _ipa("결혼", "narrow")
    assert result["ipa"] == "kʌ̹l.βo̞n"
    candidates = [item for item in result["variants"]
                  if item["evidence_status"] == "source-scoped-rounded-h-lateral-interaction-candidate-only"]
    assert any("ɾ.β" in item["ipa"] for item in candidates)


def test_postsonorant_h_uses_primary_ɦ_beta_and_place_conditioned_ç_rules():
    assert _ipa("안하", "narrow")["ipa"] == "a̠n.ɦa̠"
    assert _ipa("신혼", "narrow")["ipa"] == "ɕʰin.βo̞n"
    assert _ipa("영화", "narrow")["ipa"] == "jʌ̹ŋ.βwa̠"
    assert _ipa("감히", "narrow")["ipa"] == "ka̠m.çi"
    assert _ipa("연휴", "narrow")["ipa"] == "jʌ̹n.çju"
    # Other weakening/deletion contexts remain unresolved and profile-scoped.
    assert any("other weakening" in item for item in _ipa("감히", "narrow")["transcription_profile"]["limitations"])


def test_noninitial_nui_ha̠s_a_source_supported_palatalized_candidate_only():
    result = _ipa("무늬", "narrow")
    assert result["ipa"] == "mu.ni"
    candidate = next(item for item in result["variants"] if item["ipa"] == "mu.ɲi")
    assert candidate["selected"] is False
    assert candidate["evidence_status"] == "source-supported-nui-palatalization-candidate-only"
    assert "non-word-initial" in candidate["environment"]
    assert any("10.17959/sppm.2014.20.2.229" in ref for ref in candidate["evidence_refs"])
    assert candidate["source_conditioning"]["word_position"] == "non_word_initial"
    assert not any(item["ipa"] == "ɲi" for item in _ipa("늬", "narrow")["variants"])
    assert not any(item["ipa"] == "ɲi" for item in _ipa("니", "narrow")["variants"])


def test_narrow_oe_ha̠s_diphthong_and_medial_h_interaction_candidates():
    result = realize_syllables(parse_syllables("교회"), level="narrow")
    assert result["ipa"] == "kjo.ɦø"
    by_ipa = {item["ipa"]: item for item in result["variants"]}
    oe = by_ipa["kjo.ɦwe"]
    assert oe["selected"] is False
    assert oe["evidence_status"] == "source-scoped-oe-diphthong-variant-only"
    assert "ART001635566" in " ".join(oe["evidence_refs"])
    combined = by_ipa["kjo.βwe"]
    assert combined["selected"] is False
    assert combined["evidence_status"] == "source-scoped-h-oe-interaction-hypothesis-only"
    assert "CBO9781139342858.006" in " ".join(combined["evidence_refs"])
    assert combined["syllable_indices"] == [1]
    assert PROFILE_REGISTRY["narrow"]["profile_id"] == "clippyfirst-korean-narrow-contextual-allophones-v31"
    assert PROFILE_REGISTRY["narrow"]["profile_version"] == 31


def test_lexical_vowel_length_errors_do_not_create_a_grapheme_wide_automatic_rule():
    result = realize_syllables(parse_syllables("건물"), level="narrow")
    assert "ː" not in result["ipa"]
    assert all("ɘː" not in item["ipa"] for item in result["variants"])


def test_word_initial_ㅟ_exposes_both_wi_and_ɥi_without_selecting_either():
    result = _ipa("위", "narrow")
    assert result["ipa"] == "y"
    variants = {item["ipa"]: item for item in result["variants"]}
    assert variants["wi"]["selected"] is False
    assert variants["ɥi"]["selected"] is False
    assert any("1324541" in ref for ref in variants["ɥi"]["evidence_refs"])


def test_word_initial_ㅎ_plus_ㅚ_exposes_composed_ɸwe_candidate_only():
    result = _ipa("회견", "narrow")
    assert result["ipa"] == "hø.ɡjʌ̹n"
    candidate = next(item for item in result["variants"] if item["ipa"] == "ɸwe.ɡjʌ̹n")
    assert candidate["selected"] is False
    assert candidate["evidence_status"] == "source-scoped-word-initial-h-oe-interaction-hypothesis-only"
    assert any("ChungI-2007-Ecology-of-PF" in ref for ref in candidate["evidence_refs"])

def test_chung_coronal_palatalization_candidates_are_contextual_and_unselected():
    cases = {
        "느": ("nɯ", "ɲɯ"),
        "뉘": ("ny", "ɲy"),
        "리": ("ɾi", "ɾʲi"),
        "르": ("ɾɯ", "ɾʲɯ"),
        "쉬": ("sʰy", "ɕʰy"),
        "스": ("sʰɯ", "ɕʰɯ"),
        "쒸": ("s͈y", "ɕ͈y"),
    }
    for word, (primary, alternate) in cases.items():
        result = _ipa(word, "narrow")
        assert result["ipa"] == primary
        candidate = next(item for item in result["variants"] if item["ipa"] == alternate)
        assert candidate["selected"] is False
        assert candidate["evidence_status"] == "source-supported-coronal-palatalization-candidate-only"
        assert "ChungI-2007-Ecology-of-PF" in " ".join(candidate["evidence_refs"])

def test_geminate_lateral_palatal_candidates_cover_high_front_rounded_and_high_central_nuclei():
    result = _ipa("갈릉", "narrow")
    assert result["ipa"] == "ka̠l.lɯŋ"
    candidates = {item["ipa"] for item in result["variants"]}
    assert "ka̠l.ʎɯŋ" in candidates
    assert "ka̠l.lʲɯŋ" in candidates
    assert "ka̠ɭ.ʎɯŋ" in candidates

def test_medial_fortis_sibilant_palatalization_before_i_is_a_chung_candidate():
    result = _ipa("아씨", "narrow")
    assert result["ipa"] == "a̠.s͈i"
    candidate = next(item for item in result["variants"] if item["ipa"] == "a̠.ɕ͈i")
    assert candidate["selected"] is False
    assert candidate["evidence_status"] == "source-supported-coronal-palatalization-candidate-only"
    assert any("ChungI-2007-Ecology-of-PF" in ref for ref in candidate["evidence_refs"])


def test_reference_vowel_quality_rules_are_primary_and_cross_corpus_marks_remain_candidates():
    primary_cases = {
        "범": "pʌ̹m",
        "근데": "kɯn.de̞",
        "아니라": "a̠.ni.ɾa̠",
        "보안관": "po̞.a̠n.ɡwa̠n",
    }
    for word, expected in primary_cases.items():
        assert _ipa(word, "narrow")["ipa"] == expected, word
    for word, primary, expected in (("대", "tɛ", "tɛ̝"), ("외국", "ø.ɡuk̚", "ø̞.ɡuk̚")):
        result = _ipa(word, "narrow")
        assert result["ipa"] == primary, word
        candidate = next(item for item in result["variants"] if item["ipa"] == expected)
        assert candidate["selected"] is False
        assert candidate["evidence_status"] == "reference-transcription-convention-candidate-only"
        assert "SRC-SIGMORPHON-2021-KO" in candidate["evidence_refs"]
        assert "SRC-UGTPHON-EMNLP-2026" in candidate["evidence_refs"]


def test_reference_quality_primary_is_stable_for_long_vowel_sequences():
    result = _ipa("아아아아아아아아아아", "narrow")
    assert result["ipa"] == "a̠.a̠.a̠.a̠.a̠.a̠.a̠.a̠.a̠.a̠"
    assert not any(
        item.get("evidence_status") == "reference-transcription-convention-candidate-only"
        for item in result["variants"]
    )


def test_wiktionary_korean_narrow_allophones_are_contextual_and_unselected():
    cases = {
        "크다": ("kʰɯ.da̠", {"kxɯ.da̠"}),
        "키": ("kʰi", {"cçi", "kçi"}),
        "큐": ("kʰju", {"cçju", "kçju"}),
        "쉬": ("sʰy", {"ɕʰy", "ʃʰy", "ɕʰɥi", "ʃʰɥi"}),
        "쒸": ("s͈y", {"ɕ͈y", "ʃ͈y", "ɕ͈ɥi", "ʃ͈ɥi"}),
    }
    for word, (primary, expected) in cases.items():
        result = _ipa(word, "narrow")
        assert result["ipa"] == primary, word
        candidates = {item["ipa"]: item for item in result["variants"]}
        for ipa in expected:
            assert ipa in candidates, (word, ipa)
            assert candidates[ipa]["selected"] is False
            assert candidates[ipa]["evidence_refs"], (word, ipa, candidates[ipa])
            assert all(
                isinstance(ref, str) and (ref.startswith(("http://", "https://")) or ref.startswith("SRC-"))
                for ref in candidates[ipa]["evidence_refs"]
            ), (word, ipa, candidates[ipa]["evidence_refs"])

    geminate = _ipa("달러", "narrow")
    assert geminate["ipa"] == "ta̠l.lʌ̹"
    pair = next(item for item in geminate["variants"] if item["ipa"] == "ta̠ɭ.ɭʌ̹")
    assert pair["selected"] is False
    assert pair["evidence_status"] == "source-scoped-geminate-retroflex-lateral-candidate-only"


def test_benchmark_correlated_coda_lateral_palatalization_is_hypothesis_only():
    result = _ipa("길잡이", "narrow")
    candidate = next(item for item in result["variants"]
                     if item["evidence_status"] == "benchmark-correlated-coda-lateral-palatalization-hypothesis-only")
    assert "ʎ" in candidate["ipa"]
    assert candidate["selected"] is False
    assert "sigmorphon" in " ".join(candidate["evidence_refs"]).lower()


def test_benchmark_coda_stop_unreleased_mark_omission_is_notation_only():
    for word in ("목숨", "국수", "없음", "없어도"):
        result = _ipa(word, "narrow")
        candidate = next(item for item in result["variants"]
                         if item["evidence_status"] == "benchmark-correlated-coda-stop-release-notation-candidate-only")
        assert "̚" not in candidate["ipa"]
        assert "s͈" in candidate["ipa"]
        assert candidate["selected"] is False


def test_post_sonorant_compound_tensing_candidates_are_unselected():
    for word, status in (
        ("걸작", "source-scoped-compound-tensification-candidate-only"),
        ("산과", "source-scoped-compound-tensification-candidate-only"),
        ("맞춤법", "source-scoped-compound-tensification-candidate-only"),
        ("결석", "benchmark-correlated-post-sonorant-sibilant-tensing-hypothesis-only"),
    ):
        result = _ipa(word, "narrow")
        candidate = next(item for item in result["variants"] if item["evidence_status"] == status)
        assert candidate["selected"] is False


def test_word_initial_h_before_w_initial_rounded_vowel_exposes_labial_candidate():
    result = phoneticize_korean("훨씬")["extended_ipa"]
    candidate = next(item for item in result["variants"]
                     if item.get("layer") == "narrow"
                     and item["evidence_status"] == "source-scoped-word-initial-rounded-vowel-allophone")
    assert candidate["ipa"].startswith("ɸw")
    assert candidate["selected"] is False


def test_same_word_nasal_geminate_before_j_exposes_depalatalization_hypothesis():
    result = _ipa("한녀", "narrow")
    candidate = next(item for item in result["variants"]
                     if item["evidence_status"] == "benchmark-correlated-nasal-depalatalization-hypothesis-only")
    assert "nnj" in candidate["ipa"].replace(".", "")
    assert candidate["selected"] is False

