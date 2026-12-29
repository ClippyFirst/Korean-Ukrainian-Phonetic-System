from __future__ import annotations

from types import SimpleNamespace

import pytest

pytest.importorskip("fastapi")

from fastapi import HTTPException

from korean_ukrainian.api import create_app


def _route(path: str):
    app = create_app()
    route = next(route for route in app.routes if getattr(route, "path", None) == path)
    return app, route


def _call_analyze(**payload):
    _, route = _route("/v1/analyze")
    request = SimpleNamespace(
        text=payload.get("text", "읽고"),
        mode=payload.get("mode", "transliterate"),
        pronunciation_engine=payload.get("pronunciation_engine", "native"),
        descriptive_pronunciation=payload.get("descriptive_pronunciation", False),
        morphology_mode=payload.get("morphology_mode", "strict"),
        ipa_level=payload.get("ipa_level", "broad"),
    )
    return route.endpoint(request)


def test_api_defaults_to_native_broad_profile():
    result = _call_analyze(text="읽고")

    assert result["ipa_level"] == "broad"
    assert result["ipa"]["ipa_profile"] == "clippyfirst-korean-broad-v2"


def test_api_exposes_narrow_v36_through_the_same_transliteration_endpoint():
    result = _call_analyze(text="읽고", ipa_level="narrow")

    assert result["ipa_level"] == "narrow"
    assert result["ipa"]["ipa_profile"] == "clippyfirst-korean-narrow-contextual-allophones-v36"
    assert result["ipa"]["ipa_profile_version"] == 36
    assert "target_analysis" in result
    assert "orthography" in result
    assert "phonology" in result


def test_api_decomposition_is_identical_for_both_ipa_profiles():
    broad = _call_analyze(text="한글", mode="decompose", ipa_level="broad")
    narrow = _call_analyze(text="한글", mode="decompose", ipa_level="narrow")

    assert narrow == broad
    assert [item["orthography"] for item in narrow["analysis"]] == ["한", "글"]
    assert all("decomposition" in item for item in narrow["analysis"])


def test_api_transliterate_route_exposes_the_same_narrow_profile():
    _, route = _route("/v1/transliterate")
    request = SimpleNamespace(
        text="읽고", mode="transliterate", pronunciation_engine="native",
        descriptive_pronunciation=False, morphology_mode="strict", ipa_level="narrow",
    )

    result = route.endpoint(request)

    assert result["ipa_level"] == "narrow"
    assert result["ipa"]["ipa_profile"] == "clippyfirst-korean-narrow-contextual-allophones-v36"
    assert result["ipa"]["ipa_profile_version"] == 36
    assert "target_analysis" in result


def test_api_transliterate_route_rejects_decomposition_mode():
    _, route = _route("/v1/transliterate")
    request = SimpleNamespace(
        text="한글", mode="decompose", pronunciation_engine="native",
        descriptive_pronunciation=False, morphology_mode="strict", ipa_level="narrow",
    )

    with pytest.raises(HTTPException) as error:
        route.endpoint(request)

    assert error.value.status_code == 422


def test_api_rejects_narrow_profile_for_the_separate_g2pk_engine():
    _, route = _route("/v1/analyze")
    request = SimpleNamespace(
        text="읽고", mode="transliterate", pronunciation_engine="g2pk",
        descriptive_pronunciation=False, morphology_mode="strict", ipa_level="narrow",
    )

    with pytest.raises(HTTPException) as error:
        route.endpoint(request)

    assert error.value.status_code == 422


def test_api_narrow_soft_uses_the_same_low_confidence_fallback_contract():
    result = _call_analyze(text="긁고", ipa_level="narrow", morphology_mode="soft")

    assert result["ipa_level"] == "narrow"
    assert result["ipa_mode"] == "narrow-soft"
    assert result["morphology_mode"] == "soft"
    assert result["ipa"]["ipa_profile_version"] == 36
    assert result["fallback_contexts"]
    assert result["ukrainian_orthography"] is None
    assert result["target_status"] == "provisional"


def test_api_rejects_unknown_ipa_profiles():
    _, route = _route("/v1/analyze")
    request = SimpleNamespace(
        text="읽고", mode="transliterate", pronunciation_engine="native",
        descriptive_pronunciation=False, morphology_mode="strict", ipa_level="phonetic",
    )

    with pytest.raises(HTTPException) as error:
        route.endpoint(request)

    assert error.value.status_code == 422


def test_api_publishes_a_json_request_body_for_profile_selection():
    app, _ = _route("/v1/analyze")
    schema = app.openapi()
    operation = schema["paths"]["/v1/analyze"]["post"]

    assert "requestBody" in operation
    body_schema = operation["requestBody"]["content"]["application/json"]["schema"]
    schema_name = body_schema["$ref"].rsplit("/", 1)[-1]
    assert "ipa_level" in schema["components"]["schemas"][schema_name]["properties"]
