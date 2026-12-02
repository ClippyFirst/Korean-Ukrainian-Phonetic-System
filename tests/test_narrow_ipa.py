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
    assert narrow["transcription_profile"]["name"] == "korean-narrow-contextual-allophones-v35"
    assert narrow["ipa_profile_version"] == 35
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
    assert _ipa("섀", "narrow")["ipa"] == "sʰjɛ̝"


def test_narrow_profile_palatalizes_n_before_glide_nuclei_but_not_before_i():
    assert _ipa("녀", "narrow")["ipa"] == "ɲjʌ̹"
    assert _ipa("냐", "narrow")["ipa"] == "ɲja̠"
    assert _ipa("뉴", "narrow")["ipa"] == "ɲju"
    # The rule is scoped to glide-initial nuclei, not generalized to /i/.
    assert _ipa("니", "narrow")["ipa"] == "ni"
    assert _ipa("난", "narrow")["ipa"] == "na̠n"
    # Broad IPA and the production-default profile remain uncha̠nged.
    assert _ipa("녀", "broad")["ipa"] == "njʌ"



def test_rounded_front_vowel_exposes_position_conditioned_glides_and_sibilant_interaction():
    initial = _ipa("위", "narrow")
    assert initial["ipa"] == "y"
    initial_variant = next(item for item in initial["variants"] if item["ipa"] == "wi")
    assert initial_variant["selected"] is False
    assert initial_variant["evidence_status"] == "source-scoped-position-conditioned-variant-only"

    postconsonantal = _ipa("귀", "narrow")
    assert postconsonantal["ipa"] == "ky"
    glide_variant = next(item for item in postconsonantal["variants"] if item["ipa"] == "kɥi")
    assert glide_variant["selected"] is False
    assert "postconsonantal" in glide_variant["environment"]

    interaction = _ipa("쉽다", "narrow")
    assert interaction["ipa"] == "sʰyp̚.t͈a̠"
    combined = next(item for item in interaction["variants"] if item["ipa"] == "ɕʰɥip̚.t͈a̠")
    assert combined["selected"] is False
    assert combined["evidence_status"] == "source-scoped-iterative-palatalization-candidate-only"
    assert "before ㅟ /y/" in combined["environment"]
    assert any("10.1017/9781108292351" in ref for ref in combined["evidence_refs"])

def test_tense_sibilant_is_not_aspirated_and_palatalization_is_not_assumed():
    assert _ipa("싸", "narrow")["ipa"] == "s͈a̠"
    # Evidence for tense /s͈/ palatalization is mixed; do not infer it from
    # the teacher's outputs or generalize the lenis /s/ rule.
    assert _ipa("쌰", "narrow")["ipa"] == "s͈ja̠"


def test_fortis_sibilant_ha̠s_only_a_word_initial_i_optional_candidate():
    initial = _ipa("씨", "narrow")
    assert initial["ipa"] == "s͈i"
    candidate = next(item for item in initial["variants"]
                     if item["evidence_status"] == "preliminary-conflicting-fortis-sibilant-palatalization-candidate-only")
    assert candidate["ipa"] == "ɕ͈i"
    assert candidate["selected"] is False
    assert "word-initial" in candidate["environment"]
    medial = _ipa("아씨", "narrow")
    assert medial["ipa"] == "a̠.s͈i"
    assert not any(item.get("evidence_status") == "preliminary-conflicting-fortis-sibilant-palatalization-candidate-only"
                   for item in medial["variants"])
    excluded = _ipa("씌우기", "narrow")
    assert not any(item.get("evidence_status") == "preliminary-conflicting-fortis-sibilant-palatalization-candidate-only"
                   for item in excluded["variants"])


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
    assert _ipa("가을", "narrow")["ipa"] == "ka̠.ɯl"

def test_post_sonorant_h_is_not_forced_to_voiced_allophone_without_token_evidence():
    result = _ipa("안하", "narrow")
    assert result["ipa"] == "a̠n.ha̠"
    assert "ɦ" not in result["ipa"]
    assert any("unresolved" in item.lower()
               for item in result["transcription_profile"]["limitations"])


def test_coda_retroflexion_is_exposed_only_as_a_speaker_conditioned_variant():
    final = _ipa("팔", "narrow")
    assert final["ipa"] == "pʰa̠l"
    variant = next(item for item in final["variants"] if item["ipa"] == "pʰa̠ɭ")
    assert variant["layer"] == "narrow"
    assert variant["selected"] is False
    assert variant["evidence_status"] == "speaker-conditioned-sociophonetic-variant-only"
    assert "https://doi.org/10.20405/kl.2024.02.102.63" in variant["evidence_refs"]
    assert "word-final" in variant["environment"]

    pre_h = realize_syllables(parse_syllables("말하"), level="narrow")
    assert pre_h["ipa"] == "ma̠l.ha̠"
    pre_h_variant = next((item for item in pre_h["variants"] if item["ipa"] == "ma̠ɭ.ha̠"), None)
    assert pre_h_variant is not None, repr(pre_h["variants"])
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


def test_geminate_lateral_before_high_front_vocoid_exposes_optional_palatalization():
    result = realize_syllables(parse_syllables("빨리"), level="narrow")
    assert result["ipa"] == "p͈a̠l.ʎi"
    variant = next(item for item in result["variants"] if item["ipa"] == "p͈a̠l.lʲi")
    assert variant["selected"] is False
    assert variant["evidence_status"] == "gradient-coarticulation-candidate-variant-only"
    assert any("10.3765/plsa.v6i1.5002" in ref for ref in variant["evidence_refs"])



def test_geminate_lateral_exposes_cited_palatal_and_combined_coda_onset_variants():
    result = _ipa("올린", "narrow")
    assert result["ipa"] == "o̞l.ʎin"
    palatal = next(item for item in result["variants"] if item["ipa"] == "o̞l.lʲin")
    assert palatal["selected"] is False
    assert palatal["evidence_status"] == "gradient-coarticulation-candidate-variant-only"
    combined = [item for item in result["variants"] if item["ipa"] == "o̞ɭ.ʎin"]
    assert any(item["evidence_status"] == "speaker-conditioned-sociophonetic-variant-only" for item in combined)
    interaction = next(item for item in combined if item["evidence_status"] == "source-scoped-interaction-hypothesis-only")
    assert interaction["selected"] is False
    assert interaction["syllable_indices"] == [0, 1]
    assert any("10.3765/plsa.v6i1.5002" in ref for ref in interaction["evidence_refs"])
    assert any("10.20405/kl.2024.02.102.63" in ref for ref in interaction["evidence_refs"])


def test_liquid_assimilation_plus_geminate_palatalization_is_an_unselected_interaction_hypothesis():
    result = _ipa("관리자", "narrow")
    assert result["ipa"] == "kwa̠l.ʎi.d͡ʑa̠"
    candidate = next(item for item in result["variants"] if item["ipa"] == "kwa̠ʎ.ʎi.d͡ʑa̠")
    assert candidate["selected"] is False
    assert candidate["evidence_status"] == "source-scoped-geminate-palatalization-interaction-hypothesis-only"
    assert candidate["syllable_indices"] == [0, 1]
    assert any("regltn_code=0002" in ref for ref in candidate["evidence_refs"])
    assert any("10.3765/plsa.v6i1.5002" in ref for ref in candidate["evidence_refs"])

def test_narrow_coda_n_palatalizes_before_alveolopalatal_affricates():
    # Lee (1996), summarized in Kim (2011, §2.3), describes /n/ as [nj]/[ɲ]
    # before /tɕ, tɕ͈, tɕʰ/. Select the compact [ɲ] target in this profile;
    # retain [nj] as the source-described alternative.
    for word, expected, alternate in (
        ("군주", "kuɲ.d͡ʑu", "kunj.d͡ʑu"),
        ("관점", "kwa̠ɲ.d͡ʑʌ̹m", "kwa̠nj.d͡ʑʌ̹m"),
        ("건축학", "kʌ̹ɲ.t͡ɕʰuk̚.ha̠k̚", "kʌ̹nj.t͡ɕʰuk̚.ha̠k̚"),
        ("권총", "kwʌ̹ɲ.t͡ɕʰo̞ŋ", "kwʌ̹nj.t͡ɕʰo̞ŋ"),
        ("한쪽", "ha̠ɲ.t͡ɕ͈o̞k̚", "ha̠nj.t͡ɕ͈o̞k̚"),
    ):
        result = realize_syllables(parse_syllables(word), level="narrow")
        assert result["ipa"] == expected, word
        variant = next(item for item in result["variants"] if item["ipa"] == alternate)
        assert variant["selected"] is False
        assert variant["evidence_status"] == "secondary-description-coda-n-palatalization-variant-only"
        assert "same-word coda ㄴ before alveolopalatal affricate" in variant["environment"]
        assert any("1324541" in ref for ref in variant["evidence_refs"])

    # The rule is strictly same-word and affricate-conditioned.
    assert realize_syllables(parse_syllables("관 다"), level="narrow")["ipa"] == "kwa̠n da̠"
    assert realize_syllables(parse_syllables("관 점"), level="narrow")["ipa"] == "kwa̠n d͡ʑʌ̹m"
    assert realize_syllables(parse_syllables("관사"), level="narrow")["ipa"] == "kwa̠n.sʰa̠"

    extended = phoneticize_korean("군주")["extended_ipa"]
    coda_trace = next(item for item in extended["trace"]
                      if item["layer"] == "narrow" and item["source"] == "군")
    assert coda_trace["ipa"] == "kuɲ"
    assert "narrow-coda-n-palatalization-before-affricate" in coda_trace["rule_ids"]
    assert coda_trace["evidence_status"] == "secondary-description-coda-n-palatalization-profile-choice"
    assert any("1324541" in ref for ref in coda_trace["evidence_refs"])



def test_coda_n_before_affricate_exposes_reference_n_alternative_without_changing_primary():
    result = realize_syllables(parse_syllables("군주"), level="narrow")
    assert result["ipa"] == "kuɲ.d͡ʑu"
    candidate = next(item for item in result["variants"] if item["ipa"] == "kun.d͡ʑu")
    assert candidate["selected"] is False
    assert candidate["evidence_status"] == "benchmark-correlated-coda-n-depalatalization-reference-candidate-only"
    assert candidate["source_conditioning"]["selected_primary"] == "ɲ"
    assert candidate["source_conditioning"]["reference_alternative"] == "n"
    assert candidate["source_conditioning"]["reference_corpora"] == ["UGTPHON", "SIGMORPHON"]

    # The notation alternative is limited to same-word coda ㄴ before an affricate.
    assert not any(
        item.get("evidence_status") == "benchmark-correlated-coda-n-depalatalization-reference-candidate-only"
        for item in realize_syllables(parse_syllables("관사"), level="narrow")["variants"]
    )
    assert not any(
        item.get("evidence_status") == "benchmark-correlated-coda-n-depalatalization-reference-candidate-only"
        for item in realize_syllables(parse_syllables("관 점"), level="narrow")["variants"]
    )


def test_post_sonorant_h_voicing_candidate_includes_coda_lateral_without_selecting_it():
    result = realize_syllables(parse_syllables("말하"), level="narrow")
    assert result["ipa"] == "ma̠l.ha̠"
    candidate = next(item for item in result["variants"] if item["ipa"] == "ma̠l.ɦa̠")
    assert candidate["selected"] is False
    assert candidate["evidence_status"] == "source-supported-postsonorant-h-voicing-candidate-only"
    assert candidate["source_conditioning"]["preceding_sonorant_place"] == "lateral"
    assert "same-word coda ㄹ + onset ㅎ" in candidate["environment"]


def test_coda_n_before_affricate_exposes_reference_n_alternative_without_changing_primary():
    result = realize_syllables(parse_syllables("군주"), level="narrow")
    assert result["ipa"] == "kuɲ.d͡ʑu"
    candidate = next(item for item in result["variants"] if item["ipa"] == "kun.d͡ʑu")
    assert candidate["selected"] is False
    assert candidate["evidence_status"] == "benchmark-correlated-coda-n-depalatalization-reference-candidate-only"
    assert candidate["source_conditioning"]["selected_primary"] == "ɲ"
    assert candidate["source_conditioning"]["reference_alternative"] == "n"
    assert candidate["source_conditioning"]["reference_corpora"] == ["UGTPHON", "SIGMORPHON"]
    assert not any(
        item.get("evidence_status") == "benchmark-correlated-coda-n-depalatalization-reference-candidate-only"
        for item in realize_syllables(parse_syllables("관사"), level="narrow")["variants"]
    )
    assert not any(
        item.get("evidence_status") == "benchmark-correlated-coda-n-depalatalization-reference-candidate-only"
        for item in realize_syllables(parse_syllables("관 점"), level="narrow")["variants"]
    )


def test_post_sonorant_h_voicing_candidate_includes_coda_lateral_without_selecting_it():
    result = realize_syllables(parse_syllables("말하"), level="narrow")
    assert result["ipa"] == "ma̠l.ha̠"
    candidate = next(item for item in result["variants"] if item["ipa"] == "ma̠l.ɦa̠")
    assert candidate["selected"] is False
    assert candidate["evidence_status"] == "source-supported-postsonorant-h-voicing-candidate-only"
    assert candidate["source_conditioning"]["preceding_sonorant_place"] == "lateral"
    assert "same-word coda ㄹ + onset ㅎ" in candidate["environment"]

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
    assert result["ipa"] == "ma̠l.ha̠"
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
    assert any(item["ipa"] == "ma̠ɾ.i" and not item["selected"] for item in palatal_h["variants"])

    # The interaction is same-word and specific to coda ㄹ, not all sonorants.
    separated = realize_syllables(parse_syllables("말 하"), level="narrow")
    assert not any(item["evidence_status"] == "source-scoped-h-lenition-liquid-interaction-candidate-only"
                   for item in separated["variants"])
    nasal = realize_syllables(parse_syllables("만하"), level="narrow")
    assert not any(item["evidence_status"] == "source-scoped-h-lenition-liquid-interaction-candidate-only"
                   for item in nasal["variants"])



def test_coda_retroflex_candidate_exposes_source_conditioned_context_metadata():
    pre_h = realize_syllables(parse_syllables("말하"), level="narrow")
    assert pre_h["ipa"] == "ma̠l.ha̠"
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
    post_alveolar_variant = next(item for item in post_alveolar["variants"] if item["ipa"].startswith("ta̠ɭ."))
    assert post_alveolar_variant["source_conditioning"]["following_consonant_place"] == "post_alveolar"
    assert post_alveolar_variant["source_conditioning"]["study_effects"]["following_place"] == "not_significant_vs_alveolar_reference"

    palatalized_sibilant = realize_syllables(parse_syllables("말시"), level="narrow")
    palatalized_variant = next(item for item in palatalized_sibilant["variants"] if item["ipa"].startswith("ma̠ɭ."))
    assert palatalized_variant["source_conditioning"]["following_consonant_place"] == "post_alveolar"

    plain_sibilant = realize_syllables(parse_syllables("말사"), level="narrow")
    plain_variant = next(item for item in plain_sibilant["variants"] if item["ipa"].startswith("ma̠ɭ."))
    assert plain_variant["source_conditioning"]["following_consonant_place"] == "alveolar"

    polysyllabic_final = realize_syllables(parse_syllables("가을"), level="narrow")
    assert polysyllabic_final["ipa"] == "ka̠.ɯl"
    final_variant = next(item for item in polysyllabic_final["variants"] if item["ipa"] == "ka̠.ɯɭ")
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
    mono_variant = next(item for item in monosyllabic_final["variants"] if item["ipa"] == "ma̠ɭ")
    assert mono_variant["source_conditioning"]["word_position"] == "monosyllabic_word_final"
    assert mono_variant["source_conditioning"]["study_effects"]["prosody"] == "monosyllabic_word_final_reference"
    assert mono_variant["source_conditioning"]["study_effects"]["pause"] == "not_observable_from_orthography"

    geminate = realize_syllables(parse_syllables("올린"), level="narrow")
    geminate_variant = next(item for item in geminate["variants"] if item["ipa"] == "o̞ɭ.ɭin")
    assert geminate_variant["evidence_status"] == "source-scoped-geminate-retroflex-lateral-candidate-only"
    assert "same-word coda ㄹ + onset ㄹ geminate" in geminate_variant["environment"]

    assert PROFILE_REGISTRY["narrow"]["profile_id"] == "clippyfirst-korean-narrow-contextual-allophones-v35"
    assert PROFILE_REGISTRY["narrow"]["profile_version"] == 35


def test_narrow_profile_does_not_invent_english_dark_l_for_korean_lateral():
    # Hwang et al. (2019) did not establish dark [ɫ] as a native Korean coda
    # category; Ahn (2017) instead reports vowel-conditioned formants and a
    # comparatively clear Korean word-final lateral. Keep [ɫ] out until
    # direct native-Korean articulatory/acoustic evidence warrants it.
    for word in ("말", "물", "일본", "올린", "말하", "물론"):
        result = realize_syllables(parse_syllables(word), level="narrow")
        assert "ɫ" not in result["ipa"]
        assert all("ɫ" not in item.get("ipa", "") for item in result["variants"])


def test_word_medial_h_before_rounded_vowel_or_glide_exposes_optional_beta_candidate():
    for word in ("문화", "선호", "계획", "탕후루"):
        result = _ipa(word, "narrow")
        assert result["ipa"]
        candidates = [item for item in result["variants"]
                      if item["evidence_status"] == "source-scoped-rounded-postsonorant-h-voicing-candidate-only"]
        assert candidates, word
        assert any("β" in item["ipa"] for item in candidates), word
        assert all(item["selected"] is False for item in candidates)


def test_coda_l_plus_h_before_rounded_vowel_ha̠s_composed_tap_beta_candidate():
    result = _ipa("결혼", "narrow")
    candidates = [item for item in result["variants"]
                  if item["evidence_status"] == "source-scoped-rounded-h-lateral-interaction-candidate-only"]
    assert candidates
    assert any("ɾ.β" in item["ipa"] for item in candidates)


def test_postsonorant_nasal_h_exposes_voicing_and_segmental_deletion_candidates():
    cases = (
        ("신혼", "ɕʰin.ho̞n", "ɕʰin.ɦo̞n", "ɕʰin.o̞n", "alveolar_nasal", "vowel"),
        ("감히", "ka̠m.çi", "ka̠m.ʝi", "ka̠m.i", "bilabial_nasal", "vowel"),
        ("연휴", "jʌ̹n.çju", "jʌ̹n.ʝju", "jʌ̹n.ju", "alveolar_nasal", "glide"),
        ("영화", "jʌ̹ŋ.hwa̠", "jʌ̹ŋ.ɦwa̠", "jʌ̹ŋ.wa̠", "velar_nasal", "glide"),
    )
    for word, primary, voiced_ipa, deleted_ipa, nasal_place, following in cases:
        result = realize_syllables(parse_syllables(word), level="narrow")
        assert result["ipa"] == primary
        by_ipa = {item["ipa"]: item for item in result["variants"]}
        voiced = by_ipa[voiced_ipa]
        deleted = by_ipa[deleted_ipa]
        voiced_status = (
            "source-supported-postsonorant-h-voicing-candidate-only"
            if "ɦ" in voiced_ipa
            else "source-scoped-palatalized-postsonorant-h-voicing-hypothesis-only"
        )
        for candidate, status in (
            (voiced, voiced_status),
            (deleted, "source-supported-postsonorant-h-deletion-candidate-only"),
        ):
            assert candidate["selected"] is False
            assert candidate["evidence_status"] == status
            assert candidate["syllable_indices"] == [0, 1]
            assert candidate["source_conditioning"] == {
                "preceding_sonorant_place": nasal_place,
                "following_segment_class": following,
                "word_position": "same_word_medial",
                "dialect": "unknown",
                "morphological_status": "not_inferred",
                "accentual_phrase_position": "unknown",
                "speech_rate": "unknown",
            }
            assert any("10.17290/jlsk.2019..84.175" in ref for ref in candidate["evidence_refs"])
        if "ɦ" in voiced_ipa:
            assert any("2008/KoreaUniv/pdf2/20081110155125841236.pdf" in ref for ref in voiced["evidence_refs"])
        else:
            assert any("10.1017/S0025100300004758" in ref for ref in voiced["evidence_refs"])
            assert "no cited study directly adjudicates [ʝ]" in voiced["note"]
        assert any("ART001189495" in ref for ref in deleted["evidence_refs"])
        assert any("10.17959/sppm.2014.20.3.357" in ref for ref in deleted["evidence_refs"])
        assert "preceding sonorant may remain shortened" in deleted["uncertainty"].lower()

    # Specialized coda ㄹ + ㅎ candidates remain separate and are not duplicated.
    liquid = realize_syllables(parse_syllables("말하"), level="narrow")
    assert liquid["ipa"] == "ma̠l.ha̠"
    assert not any(item["evidence_status"].startswith("source-supported-postsonorant-h-")
                   for item in liquid["variants"])
    assert PROFILE_REGISTRY["narrow"]["profile_id"] == "clippyfirst-korean-narrow-contextual-allophones-v35"
    assert PROFILE_REGISTRY["narrow"]["profile_version"] == 35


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
    assert result["ipa"] == "kjo.ɦø̞"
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
    assert PROFILE_REGISTRY["narrow"]["profile_id"] == "clippyfirst-korean-narrow-contextual-allophones-v35"
    assert PROFILE_REGISTRY["narrow"]["profile_version"] == 35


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
    assert result["ipa"] == "hø̞.ɡjʌ̹n"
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

def test_geminate_lateral_palatalization_is_limited_to_i_and_j_nuclei():
    for word in ("갈릉", "갈뤼"):
        result = _ipa(word, "narrow")
        assert not any("ʎ" in item["ipa"] or "lʲ" in item["ipa"] for item in result["variants"]), word
    central = _ipa("갈릉", "narrow")
    assert central["ipa"] == "ka̠l.lɯŋ"
    assert any(item["ipa"] == "ka̠ɭ.ɭɯŋ" and item["evidence_status"] == "source-scoped-geminate-retroflex-lateral-candidate-only" for item in central["variants"])

def test_medial_fortis_sibilant_palatalization_before_i_is_a_chung_candidate():
    result = _ipa("아씨", "narrow")
    assert result["ipa"] == "a̠.s͈i"
    candidate = next(item for item in result["variants"] if item["ipa"] == "a̠.ɕ͈i")
    assert candidate["selected"] is False
    assert candidate["evidence_status"] == "source-supported-coronal-palatalization-candidate-only"
    assert any("ChungI-2007-Ecology-of-PF" in ref for ref in candidate["evidence_refs"])


def test_reference_convention_alternatives_compose_across_repeated_nuclei():
    result = phoneticize_korean("대애", ipa_level="narrow")
    narrow = result["extended_ipa"]["layers"]["narrow"]
    assert narrow["ipa"] == "tɛ̝.ɛ̝"
    candidate = next(
        item for item in result["extended_ipa"]["variants"]
        if item.get("layer") == "narrow" and item.get("ipa") == "tɛ.ɛ"
    )
    statuses = [candidate.get("evidence_status"), *(candidate.get("component_evidence_statuses") or [])]
    assert "reference-transcription-convention-candidate-only" in statuses
    assert candidate["selected"] is False
    assert candidate["syllable_indices"] == [0, 1]


def test_reference_vowel_quality_rules_are_primary_and_cross_corpus_marks_remain_candidates():
    primary_cases = {
        "범": "pʌ̹m",
        "근데": "kɯn.de̞",
        "아니라": "a̠.ni.ɾa̠",
        "보안관": "po̞.a̠n.ɡwa̠n",
    }
    for word, expected in primary_cases.items():
        assert _ipa(word, "narrow")["ipa"] == expected, word
    primary_cases = {"대":"tɛ̝", "얘":"jɛ̝", "왜":"wɛ̝", "외국":"ø̞.ɡuk̚"}
    for word, expected in primary_cases.items():
        assert _ipa(word, "narrow")["ipa"] == expected, word
    for word, primary, alternate in (
        ("대","tɛ̝","tɛ"), ("얘","jɛ̝","jɛ"), ("왜","wɛ̝","wɛ"),
        ("외국","ø̞.ɡuk̚","e̞.ɡuk̚"),
    ):
        result = _ipa(word, "narrow")
        assert result["ipa"] == primary, word
        candidate = next(item for item in result["variants"] if item["ipa"] == alternate)
        assert candidate["selected"] is False
        statuses = [candidate.get("evidence_status"), *(candidate.get("component_evidence_statuses") or [])]
        assert "reference-transcription-convention-candidate-only" in statuses
        assert "SRC-SIGMORPHON-2021-KO" in candidate["evidence_refs"]
        assert "SRC-UGTPHON-EMNLP-2026" in candidate["evidence_refs"]




def test_v35_nucleus_quality_targets_do_not_change_broad_output():
    assert _ipa("대", "broad")["ipa"] == "tɛ"
    assert _ipa("외", "broad")["ipa"] == "ø"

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



def test_narrow_geminate_lateral_before_high_front_vocoids_selects_palatal_lateral():
    for word, expected in (
        ("올린", "o̞l.ʎin"),
        ("달린", "ta̠l.ʎin"),
        ("꼴리다", "k͈o̞l.ʎi.da̠"),
        ("달려", "ta̠l.ʎjʌ̹"),
    ):
        result = realize_syllables(parse_syllables(word), level="narrow")
        assert result["ipa"] == expected, word
        conservative = expected.replace("ʎ", "lʲ", 1)
        assert any(item["ipa"] == conservative and not item["selected"]
                   and item["evidence_status"] == "gradient-coarticulation-candidate-variant-only"
                   for item in result["variants"]), word

    # Do not palatalize a geminate before a non-high-front vowel, or a singleton onset.
    assert realize_syllables(parse_syllables("몰라"), level="narrow")["ipa"] == "mo̞l.la̠"
    assert realize_syllables(parse_syllables("라면"), level="narrow")["ipa"].startswith("ɾa̠")

    extended = phoneticize_korean("올린")["extended_ipa"]
    trace = next(item for item in extended["trace"]
                 if item["layer"] == "narrow" and item["source"] == "린")
    assert trace["ipa"] == "ʎin"
    assert "narrow-geminate-lateral-palatalization-before-high-front-vocoid" in trace["rule_ids"]
    assert trace["evidence_status"] == "source-supported-geminate-lateral-palatalization-profile"
