from __future__ import annotations

import pytest

pytest.importorskip("fastapi")

from fastapi import HTTPException

from korean_ukrainian.api import create_app


def _request_type(app, path: str):
    route = next(route for route in app.routes if getattr(route, "path", None) == path)
    return route.dependant.body_params[0].type_


def _call_analyze(**payload):
    app = create_app()
    route = next(route for route in app.routes if getattr(route, "path", None) == "/v1/analyze")
    request_type = _request_type(app, "/v1/analyze")
    return route.endpoint(request_type(**payload))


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


def test_api_decomposition_remains_available_for_both_ipa_profiles():
    result = _call_analyze(text="한글", mode="decompose", ipa_level="narrow")

    assert result["analysis"]["analysis_status"] == "canonical_structural_representation"
    assert len(result["analysis"]["syllables"]) == 2


def test_api_rejects_narrow_profile_for_the_separate_g2pk_engine():
    app = create_app()
    route = next(route for route in app.routes if getattr(route, "path", None) == "/v1/analyze")
    request_type = _request_type(app, "/v1/analyze")

    with pytest.raises(HTTPException) as error:
        route.endpoint(request_type(text="읽고", pronunciation_engine="g2pk", ipa_level="narrow"))

    assert error.value.status_code == 422
