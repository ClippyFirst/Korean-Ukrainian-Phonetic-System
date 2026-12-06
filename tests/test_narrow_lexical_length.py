from korean_ukrainian.pipeline import phoneticize_korean

def test_dictionary_lexical_length_reaches_python_narrow_layer_and_output_set():
    words=["가능","감칠맛","강사","강수량","개념","개인","건물","게양","계획","고시원","관목","광고","교구","교도소","교회","내지","고약하다","경찰관","까다롭다","맴돌다","다하다","돌다","대형","말씀하다","매번","매달","냉면","맹렬하다","된소리","낭독","돼지고기","강좌","검증","경상북도","들소","모기","모레","미소년","미인","방문하다","배반","사무실","사용","성자","세다","야망","어른","얘기하다","영원","예상","연출","오미자","용하다","요금","유리하다","이유","의욕","의도","응모자","야간","전당포","예전","부귀","비평","하야","한국어","한문","한계","한탄하다","환승하다","화면","해롭다","항목","해전","총칭","취조","취지","포기하다","파괴되다","자외선","회견","훈련","품질","응시","대한민국","항로","벌이다","연예인","정리하다"]
    for word in words:
        result=phoneticize_korean(word)
        narrow=result["extended_ipa"]["layers"]["narrow"]
        assert "ː" in narrow["ipa"], word
        narrow_set = [narrow["ipa"], *[v["ipa"] for v in result["extended_ipa"]["variants"] if v.get("layer") == "narrow"]]
        assert any("ː" in value for value in narrow_set), word
    for word,ipa in {"계획":"kje̞ː.ɦwe̞k̚","교회":"kjoː.ɦwe̞","된소리":"twe̞ːn.sʰo̞.ɾi"}.items():
        result=phoneticize_korean(word)
        narrow = result["extended_ipa"]["layers"]["narrow"]
        narrow_set = [narrow["ipa"], *[v["ipa"] for v in result["extended_ipa"]["variants"] if v.get("layer") == "narrow"]]
        assert ipa in narrow_set, word


def test_shared_vowel_quality_rules_are_primary_and_cross_corpus_marks_remain_candidates():
    for word, mark in [("가능", "a̠"), ("가볍다", "ʌ̹"), ("가오", "o̞"), ("에에", "e̞")]:
        result = phoneticize_korean(word)
        assert mark in result["extended_ipa"]["layers"]["narrow"]["ipa"], word
    for word, primary, alternate in [("대", "tɛ̝", "tɛ"), ("외국", "ø̞.ɡuk̚", "e̞.ɡuk̚")]:
        result = phoneticize_korean(word)
        narrow = result["extended_ipa"]["layers"]["narrow"]
        assert narrow["ipa"] == primary
        variants = [v for v in result["extended_ipa"]["variants"] if v.get("layer") == "narrow"]
        assert any(
            v.get("evidence_status") == "reference-transcription-convention-candidate-only"
            and v["ipa"] == alternate
            and not v.get("selected")
            for v in variants
        ), word


def test_long_uh_reference_notation_is_optional_and_only_follows_lexical_length():
    result = phoneticize_korean("건물")
    variants = [v for v in result["extended_ipa"]["variants"] if v.get("layer") == "narrow"]
    candidate = next((v for v in variants if "ɘː" in v["ipa"]), None)
    assert candidate is not None
    assert candidate.get("evidence_status") == "reference-transcription-convention-candidate-only"
    assert candidate.get("selected") is False


def test_homonymous_long_vowel_readings_remain_unselected_narrow_alternatives():
    for word, long_form in [("깨다", "k͈ɛː.da̠"), ("전철", "t͡ɕʌ̹ːɲ.t͡ɕʰʌ̹l"), ("전사", "t͡ɕʌ̹ːn.sʰa̠")]:
        result = phoneticize_korean(word)
        narrow = result["extended_ipa"]["layers"]["narrow"]
        narrow_set = [narrow["ipa"], *[v["ipa"] for v in result["extended_ipa"]["variants"] if v.get("layer") == "narrow"]]
        assert long_form in narrow_set, word
        assert "ː" not in narrow["ipa"], word
        variant = next(v for v in result["extended_ipa"]["variants"] if v.get("ipa") == long_form)
        assert variant.get("selected") is False
        statuses = [
            variant.get("evidence_status"),
            *(variant.get("component_evidence_statuses") or []),
        ]
        assert "dictionary-attested-lexical-pronunciation-variant-only" in statuses
        assert "reference-transcription-convention-candidate-only" in statuses


def test_nikl_multiple_pronunciations_are_kept_inside_narrow_output_set():
    expected = {
        "한계": "ɡe",
        "파괴되다": "ɡwe",
        "자외선": "we",
        "회견": "ɸwe",
    }
    for word, marker in expected.items():
        result = phoneticize_korean(word)
        narrow = result["extended_ipa"]["layers"]["narrow"]
        narrow_set = [narrow["ipa"], *[v["ipa"] for v in result["extended_ipa"]["variants"] if v.get("layer") == "narrow"]]
        assert any(marker in ipa and "ː" in ipa for ipa in narrow_set), word


def test_word_initial_h_before_wa_has_optional_phi_candidate():
    for word in ("화면", "환승하다"):
        result = phoneticize_korean(word)
        variants = [v for v in result["extended_ipa"]["variants"] if v.get("layer") == "narrow"]
        candidate = next((v for v in variants if "ɸwa" in v["ipa"]), None)
        assert candidate is not None, word
        assert candidate.get("selected") is False
        assert candidate.get("evidence_status") == "source-scoped-word-initial-rounded-vowel-allophone"

def test_all_39_wikipron_optional_length_words_have_exact_lexeme_candidates():
    words = [
        "건물", "건축학", "검증", "경마", "경상북도", "경찰관", "권총", "널빤지",
        "면역", "명령", "명명", "벌이다", "범어", "변화하다", "별자리", "서사시",
        "서식지", "섣달", "성감", "성자", "성체", "성탄절", "어른", "어학",
        "연골", "연예인", "연출", "염세관", "영원", "영원하다", "전당포", "전략",
        "전사", "전어", "전철", "정리하다", "정석", "처녀성", "천식",
    ]
    assert len(words) == 39
    assert len(set(words)) == 39
    for word in words:
        result = phoneticize_korean(word)
        variants = [
            variant for variant in result["extended_ipa"]["variants"]
            if variant.get("layer") == "narrow"
        ]
        candidate = next((
            variant for variant in variants
            if "ɘː" in variant.get("ipa", "")
            and variant.get("evidence_status") == "reference-transcription-convention-candidate-only"
            and variant.get("source_conditioning", {}).get("exact_lexeme") == word
            and variant.get("source_conditioning", {}).get("first_syllable") is True
        ), None)
        assert candidate is not None, word
        assert candidate.get("selected") is False
        assert "EV-WIKIPRON-OPTIONAL-LENGTH-39" in candidate.get("evidence_refs", [])
        assert any(
            condition.get("exact_lexeme") == word
            and condition.get("first_syllable") is True
            for condition in candidate.get("component_source_conditioning", [])
        )
        assert "reference-transcription-convention-candidate-only" in candidate.get(
            "component_evidence_statuses", []
        )

    # The first-syllable length candidate must compose with an independent
    # final-coda [ɭ] candidate without losing either source's provenance.
    building = phoneticize_korean("건물")
    composed = next(
        variant for variant in building["extended_ipa"]["variants"]
        if variant.get("layer") == "narrow" and variant.get("ipa") == "kɘːn.muɭ"
    )
    assert composed.get("selected") is False
    assert "speaker-conditioned-sociophonetic-variant-only" in composed.get(
        "component_evidence_statuses", []
    )
    assert "reference-transcription-convention-candidate-only" in composed.get(
        "component_evidence_statuses", []
    )
    assert any(
        condition.get("exact_lexeme") == "건물"
        for condition in composed.get("component_source_conditioning", [])
    )
    assert any(
        variant_id.startswith("narrow-variant-")
        for variant_id in composed.get("composed_from_variant_ids", [])
    )


def test_wikipron_optional_length_is_an_unselected_reference_candidate_not_a_lexical_override():
    unadjudicated = [
        "건축학", "경마", "널빤지", "명령", "명명", "범어", "변화하다",
        "별자리", "서사시", "서식지", "섣달", "성감", "성체", "성탄절", "어학",
        "연골", "염세관", "영원하다", "전어", "정석", "처녀성", "천식",
    ]
    for word in unadjudicated:
        result = phoneticize_korean(word)
        narrow = result["extended_ipa"]["layers"]["narrow"]
        assert "ː" not in narrow["ipa"], word
        candidate = next((
            variant for variant in result["extended_ipa"]["variants"]
            if variant.get("layer") == "narrow"
            and "ɘː" in variant.get("ipa", "")
            and variant.get("evidence_status") == "reference-transcription-convention-candidate-only"
            and variant.get("source_conditioning", {}).get("exact_lexeme") == word
        ), None)
        assert candidate is not None, word
        assert candidate.get("selected") is False
        assert "EV-WIKIPRON-OPTIONAL-LENGTH-39" in candidate.get("evidence_refs", [])


def test_new_nikl_long_readings_are_exact_lexical_entries_in_python_narrow():
    expected = {
        "건물": ("건물", "ɘː"),
        "검증": ("검증", "ɘː"),
        "경상북도": ("경상북또", "ɘː"),
        "경찰관": ("경찰관", "ɘː"),
        "벌이다": ("버리다", "ɘː"),
        "성자": ("성자", "ɘː"),
        "어른": ("어른", "ɘː"),
        "연예인": ("여녜인", "ɘː"),
        "연출": ("연출", "ɘː"),
        "영원": ("영원", "ɘː"),
        "전당포": ("전당포", "ɘː"),
        "정리하다": ("정니하다", "ɘː"),
        "전략": ("절략", "ɘː"),
        "권총": ("권총", "ɘː"),
        "대한민국": ("대한민국", None),
        "항로": ("항노", None),
    }
    for word, (surface, reference_mark) in expected.items():
        result = phoneticize_korean(word)
        narrow = result["extended_ipa"]["layers"]["narrow"]
        assert "ː" in narrow["ipa"], word
        narrow_set = [narrow["ipa"], *[
            v["ipa"] for v in result["extended_ipa"]["variants"] if v.get("layer") == "narrow"
        ]]
        assert any("ː" in value for value in narrow_set), word
        if reference_mark:
            candidate = next((v for v in result["extended_ipa"]["variants"]
                              if v.get("layer") == "narrow" and reference_mark in v["ipa"]), None)
            assert candidate is not None, word
            assert candidate.get("evidence_status") == "reference-transcription-convention-candidate-only"
            assert candidate.get("selected") is False


def test_nikl_lexical_length_is_only_applied_to_the_first_syllable_of_the_exact_word():
    for word in ("대한민국", "다하다", "대형", "돌다", "매번", "말씀하다", "항로"):
        result = phoneticize_korean(word)
        syllables = result["extended_ipa"]["layers"]["narrow"]["ipa"].split(".")
        assert "ː" in syllables[0], word
        assert all("ː" not in syllable for syllable in syllables[1:]), word
    negative = phoneticize_korean("개장")
    assert "ː" not in negative["extended_ipa"]["layers"]["narrow"]["ipa"]

def test_rule_4_and_rule_5_broad_ipa_variants_are_inside_python_narrow_exact():
    for word, suffix in [("그놈의", "e"), ("자신의", "e"), ("민주주의", "i")]:
        result = phoneticize_korean(word)
        variants = [v for v in result["extended_ipa"]["variants"] if v.get("layer") == "narrow"]
        candidate = next((
            v for v in variants
            if v.get("ipa", "").endswith(suffix)
            and v.get("evidence_status") == "standard-pronunciation-rule-4/5-variant-only"
        ), None)
        assert candidate is not None, word
        assert candidate.get("selected") is False
        assert any("korean.go.kr" in ref for ref in candidate.get("evidence_refs", []))


def test_post_coda_noninitial_ui_reference_style_is_unselected_narrow_candidate():
    for word in ("대황본의", "염전의", "대한민국의"):
        result = phoneticize_korean(word)
        variants = [v for v in result["extended_ipa"]["variants"] if v.get("layer") == "narrow"]
        candidate = next((
            v for v in variants
            if v.get("ipa", "").endswith("i")
            and v.get("evidence_status") == "benchmark-correlated-IPA-notation-candidate-only"
        ), None)
        assert candidate is not None, f"{word}: base Narrow IPA={result['extended_ipa']['layers']['narrow']['ipa']!r}"
        assert candidate.get("selected") is False
        assert any("UGTPHON" in ref for ref in candidate.get("evidence_refs", []))
        assert candidate.get("source_conditioning", {}).get("preceding_coda") in {"ㄴ", "ㄱ", "ㄻ"}

    # NIKL §5 explicitly excludes the [i] reading when ㅢ follows a
    # resyllabified coda in 협의; do not generalize the UGTPHON cohort.
    control = phoneticize_korean("협의")
    assert not any(
        v.get("evidence_status") == "benchmark-correlated-IPA-notation-candidate-only"
        for v in control["extended_ipa"]["variants"]
    )


def test_sibilant_palatalization_candidates_cover_ㅢ_and_resyllabified_ㅄ_plus_ㅣ():
    for word in ("씌우기", "씌우더만", "뒤집어씌운", "없이"):
        result = phoneticize_korean(word)
        narrow = result["extended_ipa"]["layers"]["narrow"]
        narrow_set = [narrow["ipa"], *[v["ipa"] for v in result["extended_ipa"]["variants"] if v.get("layer") == "narrow"]]
        assert any("ɕ͈i" in ipa for ipa in narrow_set), word
        candidate = next((
            variant for variant in result["extended_ipa"]["variants"]
            if variant.get("layer") == "narrow"
            and "ɕ͈i" in variant.get("ipa", "")
            and variant.get("evidence_status") == "source-supported-coronal-palatalization-candidate-only"
        ), None)
        assert candidate is not None, word
        assert candidate.get("selected") is False
        if word != "없이":
            assert "SRC-NIKL-PRON" in candidate.get("evidence_refs", [])


def test_wiktionary_optional_first_syllable_length_entries_enter_python_narrow_exact():
    inventory = {
        "반주": ("a̠", "44668468"),
        "사실상": ("a̠", "89967057"),
        "산과": ("a̠", "61308985"),
        "구전": ("u", "61139673"),
        "모국어": ("o̞", "66053723"),
        "비번": ("i", "68847896"),
        "굶다": ("u", "83384181"),
        "보장": ("o̞", "44256751"),
        "미신": ("i", "62195431"),
        "곰쥐": ("o̞", "81884582"),
        "문의": ("u", "66073146"),
        "개장": ("ɛ", "61829025"),
        "깨다": ("ɛ", "63191168"),
    }
    for word, (vowel, revision) in inventory.items():
        result = phoneticize_korean(word)
        narrow = result["extended_ipa"]["layers"]["narrow"]
        narrow_set = [narrow["ipa"], *[
            variant["ipa"] for variant in result["extended_ipa"]["variants"]
            if variant.get("layer") == "narrow"
        ]]
        candidate = next((
            variant for variant in result["extended_ipa"]["variants"]
            if variant.get("layer") == "narrow"
            and "EV-WIKTIONARY-OPTIONAL-FIRST-SYLLABLE-LENGTH-13" in variant.get("evidence_refs", [])
            and "SRC-WIKTIONARY-OPTIONAL-LENGTH-HEADWORDS-13" in variant.get("evidence_refs", [])
            and variant.get("source_conditioning", {}).get("exact_lexeme") == word
            and variant.get("source_conditioning", {}).get("wiktionary_revision") == revision
            and variant.get("source_conditioning", {}).get("first_syllable") is True
            and "ː" in variant.get("ipa", "").split(".")[0]
        ), None)
        assert candidate is not None, word
        assert candidate.get("selected") is False
        if word in {"개장", "깨다"}:
            assert candidate.get("source_conditioning", {}).get("source_reference_vowel") == "ɛ"
            assert candidate.get("source_conditioning", {}).get("vowel") == "ɛ̝"
        expected_status = (
            "dictionary-attested-lexical-pronunciation-variant-only"
            if word in {"개장", "깨다"}
            else "reference-transcription-convention-candidate-only"
        )
        assert candidate.get("evidence_status") == expected_status
        assert vowel in candidate["ipa"].split(".")[0], word
        assert candidate["ipa"] in narrow_set, word


def test_python_reference_vowel_quality_is_nucleus_conditioned_primary_not_global_candidate():
    result = phoneticize_korean("가나다")
    narrow = result["extended_ipa"]["layers"]["narrow"]
    assert narrow["ipa"] == "ka̠.na̠.da̠"
    assert narrow["profile_version"] == 36
    assert result["extended_ipa"]["layers"]["broad"]["ipa"] == result["ipa"]["ipa"]
