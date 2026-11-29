from korean_ukrainian.pipeline import phoneticize_korean

def test_dictionary_lexical_length_reaches_python_narrow_layer_and_output_set():
    words=["가능","감칠맛","강사","강수량","개념","개인","건물","게양","계획","고시원","관목","광고","교구","교도소","교회","내지","고약하다","경찰관","까다롭다","맴돌다","다하다","돌다","대형","말씀하다","매번","매달","냉면","맹렬하다","된소리","낭독","돼지고기"]
    for word in words:
        result=phoneticize_korean(word)
        narrow=result["extended_ipa"]["layers"]["narrow"]
        assert "ː" in narrow["ipa"], word
        narrow_set = [narrow["ipa"], *[v["ipa"] for v in result["extended_ipa"]["variants"] if v.get("layer") == "narrow"]]
        assert any("ː" in value for value in narrow_set), word
    for word,ipa in {"계획":"keː.ɦwek̚","교회":"kjoː.ɦwe","된소리":"tweːn.sʰo.ɾi"}.items():
        result=phoneticize_korean(word)
        narrow = result["extended_ipa"]["layers"]["narrow"]
        narrow_set = [narrow["ipa"], *[v["ipa"] for v in result["extended_ipa"]["variants"] if v.get("layer") == "narrow"]]
        assert ipa in narrow_set, word


def test_reference_vowel_quality_candidates_are_inside_python_narrow_variant_set():
    for word, mark in [("가능", "a̠"), ("가볍다", "ʌ̹"), ("가오", "o̞"), ("에에", "e̞")]:
        result = phoneticize_korean(word)
        variants = [v for v in result["extended_ipa"]["variants"] if v.get("layer") == "narrow"]
        assert any(mark in v["ipa"] for v in variants), word
        assert any(
            v.get("evidence_status") == "reference-transcription-convention-candidate-only"
            and mark in v["ipa"]
            and not v.get("selected")
            for v in variants
        ), word
