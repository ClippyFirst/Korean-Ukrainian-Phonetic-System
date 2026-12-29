from pathlib import Path
import json

from korean_ukrainian.cli import _result, build_parser, run_batch


def test_txt_batch_to_jsonl(tmp_path: Path):
    src = tmp_path / "input.txt"
    out = tmp_path / "output.jsonl"
    src.write_text("한국어\n서울\n", encoding="utf-8")
    assert run_batch(src, out, "txt", "jsonl", "text", None, "transliterate") == 2
    rows = [json.loads(x) for x in out.read_text(encoding="utf-8").splitlines()]
    assert len(rows) == 2
    assert rows[0]["input"] == "한국어"


def test_csv_batch_to_csv(tmp_path: Path):
    src = tmp_path / "input.csv"
    out = tmp_path / "output.csv"
    src.write_text("id,text\n1,한국어\n2,서울\n", encoding="utf-8")
    assert run_batch(src, out, "csv", "csv", "text", None, "transliterate") == 2
    content = out.read_text(encoding="utf-8-sig")
    assert "ukrainian_orthography" in content
    assert "result_json" in content


def test_xlsx_batch_to_xlsx(tmp_path: Path):
    import openpyxl
    src = tmp_path / "input.xlsx"
    out = tmp_path / "output.xlsx"
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.append(["id", "text"])
    ws.append([1, "한국어"])
    wb.save(src)
    assert run_batch(src, out, "xlsx", "xlsx", "text", None, "transliterate") == 1
    result = openpyxl.load_workbook(out, data_only=True)
    assert result.active["B1"].value == "text"
    assert "ukrainian_orthography" in [c.value for c in result.active[1]]


def test_txt_batch_propagates_the_selected_narrow_profile(tmp_path: Path):
    src = tmp_path / "input.txt"
    out = tmp_path / "narrow.jsonl"
    src.write_text("읽고" + chr(10), encoding="utf-8")

    assert run_batch(
        src, out, "txt", "jsonl", "text", None, "transliterate", ipa_level="narrow"
    ) == 1

    row = json.loads(out.read_text(encoding="utf-8").splitlines()[0])
    result = json.loads(row["result_json"])
    assert result["ipa_level"] == "narrow"
    assert result["ipa"]["ipa_profile_version"] == 36


def test_single_input_cli_result_selects_narrow_v36():
    result = _result("읽고", "transliterate", ipa_level="narrow")

    assert result["ipa_level"] == "narrow"
    assert result["ipa"]["ipa_profile"] == "clippyfirst-korean-narrow-contextual-allophones-v36"
    assert result["ipa"]["ipa_profile_version"] == 36


def test_cli_parser_exposes_narrow_profile_for_single_and_batch_commands():
    parser = build_parser()

    single = parser.parse_args(["analyze", "읽고", "--ipa-level", "narrow"])
    batch = parser.parse_args(["batch", "input.txt", "-o", "output.jsonl", "--ipa-level", "narrow"])

    assert single.ipa_level == "narrow"
    assert batch.ipa_level == "narrow"


def test_csv_batch_propagates_narrow_profile(tmp_path: Path):
    src = tmp_path / "input.csv"
    out = tmp_path / "narrow.jsonl"
    src.write_text("id,text\\n1,읽고\\n", encoding="utf-8")

    assert run_batch(
        src, out, "csv", "jsonl", "text", None, "transliterate", ipa_level="narrow"
    ) == 1

    row = json.loads(out.read_text(encoding="utf-8").splitlines()[0])
    result = json.loads(row["result_json"])
    assert result["ipa_level"] == "narrow"
    assert result["ipa"]["ipa_profile_version"] == 36


def test_cli_rejects_narrow_profile_for_g2pk():
    import pytest

    with pytest.raises(ValueError, match="available only with pronunciation_engine='native'"):
        _result("읽고", "transliterate", pronunciation_engine="g2pk", ipa_level="narrow")
