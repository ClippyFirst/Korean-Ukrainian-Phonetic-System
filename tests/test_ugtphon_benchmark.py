from scripts.benchmark_ugtphon_ko import edit_distance, load_corpus, normalize_ipa
import json


def test_ipa_normalization_preserves_gold_dots_by_default_and_can_remove_prediction_dots():
    assert normalize_ipa("t͡ɕʰɛ̝.k̚") != normalize_ipa("tɕʰɛk̚")
    assert normalize_ipa("t͡ɕʰɛ̝.k̚", remove_dots=True) == normalize_ipa("t͡ɕʰɛ̝k̚", remove_dots=True)
    assert normalize_ipa("a̠") != normalize_ipa("a")
    assert normalize_ipa("t͡ɕ") != normalize_ipa("tɕ")


def test_ipa_quality_mark_removal_is_explicitly_prediction_side_only():
    assert normalize_ipa("a̠", remove_ignorable_diacritics=True) == normalize_ipa("a")
    assert normalize_ipa("t͡ɕ", remove_tie_bar=True) == normalize_ipa("tɕ")
    assert normalize_ipa("t͡ɕʰɛ̝.k̚", remove_dots=True, remove_tie_bar=True, remove_ignorable_diacritics=True) == normalize_ipa("tɕʰɛk̚", remove_dots=True)


def test_ipa_normalization_preserves_gold_syllable_dot_positions():
    assert normalize_ipa("a.ka") == "a.ka"
    assert normalize_ipa("a.ka", remove_dots=True) == "aka"


def test_ipa_normalization_preserves_phonologically_relevant_markers():
    assert normalize_ipa("k͈a") != normalize_ipa("ka")
    assert normalize_ipa("kʰa") != normalize_ipa("ka")
    assert normalize_ipa("aː") != normalize_ipa("a")


def test_edit_distance_known_values():
    assert edit_distance("", "ipa") == 3
    assert edit_distance("kɯn", "kɯn") == 0
    assert edit_distance("kɯn", "kɯm") == 1


def test_corpus_loader_validates_korean_test_split_and_unique_ids(tmp_path):
    row = {
        "id": "sample_1", "lang": "ko", "split": "test", "text": "가",
        "canonical": "가", "phonemes": "ka",
        "tokens": [{"text": "가", "canonical": "가", "phoneme": "ka"}],
    }
    path = tmp_path / "corpus.json"
    path.write_text(json.dumps([row]), encoding="utf-8")
    assert load_corpus(path) == [row]
    path.write_text(json.dumps([row, row]), encoding="utf-8")
    try:
        load_corpus(path)
    except ValueError as exc:
        assert "duplicate id" in str(exc)
    else:
        raise AssertionError("duplicate IDs must be rejected")


def test_corpus_loader_rejects_wrong_language(tmp_path):
    row = {
        "id": "sample_1", "lang": "en", "split": "test", "text": "ga",
        "canonical": "ga", "phonemes": "gɑ",
        "tokens": [{"text": "ga", "canonical": "ga", "phoneme": "gɑ"}],
    }
    path = tmp_path / "corpus.json"
    path.write_text(json.dumps([row]), encoding="utf-8")
    try:
        load_corpus(path)
    except ValueError as exc:
        assert "Korean test split" in str(exc)
    else:
        raise AssertionError("wrong-language corpus must be rejected")
