import json
from pathlib import Path
from jsonschema import Draft202012Validator
R=Path(__file__).parents[1]
def test_schemas_are_valid():
    for p in (R/"schemas").glob("*.json"): Draft202012Validator.check_schema(json.loads(p.read_text(encoding="utf-8")))

def test_current_browser_benchmark_schema_exposes_only_strict_and_soft_modes():
    schema = json.loads((R / "schemas/korean-benchmark-summary.schema.json").read_text(encoding="utf-8"))
    modes = schema["properties"]["browser_mode_tracks"]["items"]["properties"]["morphology_mode"]["enum"]
    assert modes == ["strict", "soft"]
