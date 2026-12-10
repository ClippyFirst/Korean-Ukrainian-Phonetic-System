import csv
import json
from pathlib import Path

from korean_ukrainian.ipa_target_renderer import (
    render_ipa_sequence_to_ukrainian,
    render_profiled_ipa_to_ukrainian,
)


def test_ipa_renderer_uses_longest_match_and_keeps_trace():
    result = render_ipa_sequence_to_ukrainian("k.a")
    assert result["ukrainian_orthography"] == "ка"
    assert result["status"] == "model-selected"
    assert [item["source_ipa"] for item in result["segments"]] == ["k", "a"]
    assert [item["target_grapheme"] for item in result["segments"]] == ["к", "а"]
    assert all(item["mapping_id"] for item in result["segments"])
    assert result["renderer"] == "korean_ipa_correspondence"
    assert result["score_type"] == "explicit_correspondence_not_probability"


def test_ipa_syllable_dots_are_removed_from_target_but_retained_in_source_ipa():
    dotted = render_ipa_sequence_to_ukrainian("k.a")
    plain = render_ipa_sequence_to_ukrainian("ka")
    assert dotted["ipa"] == "k.a"
    assert dotted["ukrainian_orthography"] == plain["ukrainian_orthography"] == "ка"
    assert [item["source_ipa"] for item in dotted["segments"]] == ["k", "a"]


def test_ipa_renderer_applies_specific_surface_and_sequence_correspondences():
    cases = {
        "ka": ("ка", "model-selected"),
        "ɡa": ("ґа", "model-selected"),
        "dʑi": ("джі", "model-selected"),
        "ɕ͈i": ("шші", "model-selected"),
        "tɕʰi": ("ч\'і", "model-selected"),
        "a̠": ("а", "model-selected"),
        "ʌ̹": ("о", "model-selected"),
        "ɛ̝": ("е", "model-selected"),
        "e̞": ("е", "model-selected"),
        "o̞": ("о", "model-selected"),
        "t͡ɕ": ("ч", "model-selected"),
        "t͡ɕ͈": ("чч", "model-selected"),
        "t͡ɕʰ": ("ч\'", "model-selected"),
        "d͡ʑ": ("дж", "model-selected"),
        "ɕʰ": ("ш", "model-selected"),
        "ʎ": ("ль", "model-selected"),
        "ɲja̠": ("ня", "model-selected"),
        "ɲjʌ̹": ("ньо", "model-selected"),
        "jʌ̹": ("йо", "model-selected"),
        "sʰ": ("с", "model-selected"),
        "ç": ("хь", "provisional"),
        "ɸʷ": ("ф", "provisional"),
        "x": ("х", "model-selected"),
        "ɦ": ("г", "model-selected"),
        "t͡s": ("ц", "model-selected"),
        "d͡z": ("дз", "model-selected"),
        "d͡ʒ": ("дж", "model-selected"),
        "t͡ʃ": ("ч", "model-selected"),
        "ʃ": ("ш", "model-selected"),
        "ʒ": ("ж", "model-selected"),
        "ɲju": ("нью", "model-selected"),
        "njʌ": ("ньо", "model-selected"),
        "ljʌ": ("льо", "model-selected"),
        "hjʌ": ("гьо", "model-selected"),
        "hje": ("гє", "model-selected"),
        "wi": ("ві", "model-selected"),
        "ɰi": ("ий", "provisional"),
        "kʰjʌ": ("к\'хьо", "provisional"),
    }
    for ipa, (expected, status) in cases.items():
        result = render_ipa_sequence_to_ukrainian(ipa, allow_provisional=(status == "provisional"))
        assert result["ukrainian_orthography"] == expected, ipa
        assert result["status"] == status, ipa


def test_ukrainian_affricates_are_atomic_ipa_units_with_native_grapheme_targets():
    cases = {
        "t͡s": "ц",
        "d͡z": "дз",
        "t͡ʃ": "ч",
        "d͡ʒ": "дж",
    }
    for ipa, target in cases.items():
        result = render_ipa_sequence_to_ukrainian(ipa)
        assert result["status"] == "model-selected", ipa
        assert result["ukrainian_orthography"] == target, ipa
        assert len(result["segments"]) == 1, ipa
        assert result["segments"][0]["source_ipa"] == ipa
        assert result["segments"][0]["target_grapheme"] == target


def test_untied_stop_fricative_sequence_is_not_inferred_as_an_affricate():
    result = render_ipa_sequence_to_ukrainian("d.z")
    assert result["status"] == "unavailable"
    assert result["ukrainian_orthography"] is None
    assert result["reason"] == "unmapped_ipa_sequence"


def test_ukrainian_h_hard_g_and_x_are_not_collapsed():
    cases = {
        "ɦ": "г",  # Ukrainian voiced glottal fricative
        "h": "г",  # separate Korean [h] approximation, not phonetic identity
        "ɡ": "ґ",  # voiced velar stop
        "x": "х",  # voiceless velar fricative
    }
    for ipa, target in cases.items():
        result = render_ipa_sequence_to_ukrainian(ipa)
        assert result["ukrainian_orthography"] == target, ipa
        assert len(result["segments"]) == 1, ipa


def test_length_is_retained_in_ipa_trace_but_not_written_as_a_target_character():
    result = render_ipa_sequence_to_ukrainian("kaː")
    assert result["ipa"] == "kaː"
    assert result["ukrainian_orthography"] == "ка"
    assert result["ignored_source_markers"] == ["ː"]
    assert result["length_adaptation_status"] == "preserved-in-IPA-not-rendered-in-practical-orthography"


def test_unknown_or_ambiguous_ipa_fails_closed_without_partial_orthography():
    for ipa in ("ɰi~i~e", "💥", "k.a!"):
        result = render_ipa_sequence_to_ukrainian(ipa)
        assert result["status"] == "unavailable", ipa
        assert result["ukrainian_orthography"] is None, ipa
        assert result["reason"] == "unmapped_ipa_sequence", ipa
        assert result["unmapped_fragment"], ipa


def test_all_canonical_lexical_pronunciations_are_reproducible_from_ipa():
    root = Path(__file__).resolve().parents[1]
    path = root / "data" / "korean" / "lexical_pronunciations.csv"
    with path.open(encoding="utf-8-sig", newline="") as handle:
        rows = list(csv.DictReader(handle))

    checked = 0
    alternate_checked = 0
    for row in rows:
        if not row.get("ipa_syllables") or not row.get("target_syllables"):
            continue
        ipa_syllables = row["ipa_syllables"].split("|")
        target_syllables = row["target_syllables"].split("|")
        assert len(ipa_syllables) == len(target_syllables), row["input"]
        rendered = []
        for ipa_syllable in ipa_syllables:
            result = render_ipa_sequence_to_ukrainian(ipa_syllable, allow_provisional=True)
            assert result["ukrainian_orthography"] is not None, (
                row["input"], ipa_syllable, result.get("unmapped_fragment")
            )
            rendered.append(result["ukrainian_orthography"])
        assert rendered == target_syllables, (
            row["input"], row["ipa_syllables"], target_syllables, rendered
        )
        checked += 1

        if row.get("alternate_ipa_syllables") and row.get("alternate_target_syllables"):
            alternate_ipa = row["alternate_ipa_syllables"].split("|")
            alternate_target = row["alternate_target_syllables"].split("|")
            assert len(alternate_ipa) == len(alternate_target), row["input"]
            alternate_rendered = []
            for ipa_syllable in alternate_ipa:
                result = render_ipa_sequence_to_ukrainian(ipa_syllable, allow_provisional=True)
                assert result["ukrainian_orthography"] is not None, (
                    row["input"], ipa_syllable, result.get("unmapped_fragment")
                )
                alternate_rendered.append(result["ukrainian_orthography"])
            assert alternate_rendered == alternate_target, (
                row["input"], row["alternate_ipa_syllables"],
                alternate_target, alternate_rendered
            )
            alternate_checked += 1

    assert checked == len(rows) == 740
    assert alternate_checked == 58


def test_ipa_target_override_registry_is_traceable_and_unambiguous():
    root = Path(__file__).resolve().parents[1]
    path = root / "data" / "korean" / "ipa_target_overrides.csv"
    with path.open(encoding="utf-8-sig", newline="") as handle:
        rows = list(csv.DictReader(handle))

    assert len(rows) == 53
    assert len({row["mapping_id"] for row in rows}) == len(rows)
    assert len({row["source_ipa"] for row in rows}) == len(rows)
    for row in rows:
        assert row["mapping_id"].startswith("KUA-IPA-")
        assert row["source_ipa"]
        assert row["target_grapheme"]
        assert row["status"] in {"model-selected", "provisional"}
        assert row["scope"]
        assert row["source_ref"]
        assert row["notes"]
        source_ref = row["source_ref"]
        local_ref = source_ref.split(":", 1)[1] if source_ref.startswith("project-decision:") else source_ref
        local_path = local_ref.split("#", 1)[0]
        assert (root / local_path).is_file(), (row["mapping_id"], source_ref)

    statuses = {status: sum(row["status"] == status for row in rows) for status in ("model-selected", "provisional")}
    assert statuses == {"model-selected": 47, "provisional": 6}


def test_rounded_vowel_target_mappings_are_explicitly_provisional():
    from korean_ukrainian.ipa_target_renderer import render_ipa_sequence_to_ukrainian

    for source_ipa, expected_target in [("y", "ві"), ("ø", "ве")]:
        result = render_ipa_sequence_to_ukrainian(source_ipa, allow_provisional=True)
        assert result["ukrainian_orthography"] == expected_target
        assert result["status"] == "provisional"
        assert result["segments"][0]["mapping_source"] == "ipa_target_overrides"

    for source_ipa, expected_target in [("wi", "ві"), ("we", "ве")]:
        result = render_ipa_sequence_to_ukrainian(source_ipa)
        assert result["ukrainian_orthography"] == expected_target


def test_browser_and_python_renderers_match_on_shared_ipa_sequences():
    import json
    import subprocess

    from korean_ukrainian.ipa_target_renderer import render_ipa_sequence_to_ukrainian

    root = Path(__file__).resolve().parents[1]
    samples = [
        ("kʰjʌ", "가"),
        ("ɰi", "가"),
        ("ø", "가"),
        ("y", "가"),
        ("hje", "가"),
        ("nja", "가"),
        ("nje", "가"),
        ("lja", "가"),
        ("ɲju", "가"),
        ("sʌ.ul.ljʌk̚", "가가가"),
        ("tɕʰi", "가"),
        ("k͈a", "가"),
        ("p̚", "가"),
        ("a̠.ʌ̹.ɛ̝.e̞.o̞", "가가가가가"),
        ("t͡ɕ.t͡ɕ͈.t͡ɕʰ.d͡ʑ", "가가가가"),
        ("ɕʰ.ʎ.ɲja̠.ɲjʌ̹", "가가가가"),
        ("jʌ̹.sʰ.ç.ɸʷ.x", "가가가가가"),
        ("t͡s.d͡z.t͡ʃ.d͡ʒ.ʃ.ʒ.ɦ.ɡ.x", "가가가가가가가가가"),
    ]
    script = (
        "import { ipaTargetForSource } from './src/app/engine_ipa.js';\n"
        f"const samples = {json.dumps(samples, ensure_ascii=False)};\n"
        "console.log(JSON.stringify(samples.map(([ipa, source]) => "
        "({ipa, ...ipaTargetForSource(source, ipa)}))));"
    )
    completed = subprocess.run(
        ["node", "--input-type=module", "-e", script],
        cwd=root,
        check=False,
        capture_output=True,
        text=True,
    )
    assert completed.returncode == 0, completed.stdout + completed.stderr
    browser_rows = json.loads(completed.stdout)

    for (ipa, _source), browser in zip(samples, browser_rows, strict=True):
        python = render_ipa_sequence_to_ukrainian(ipa)
        assert browser["text"] == python["ukrainian_orthography"], ipa
        assert browser["status"] == python["status"], ipa
        browser_trace = [
            (item["ipa"], item["ukrainian"], item["status"], item["mapping_id"])
            for item in browser["mappingTrace"]
        ]
        python_trace = [
            (
                item["source_ipa"],
                item["target_grapheme"],
                item["mapping_status"],
                item["mapping_id"],
            )
            for item in python["segments"]
        ]
        assert browser_trace == python_trace, ipa


def test_provisional_mapping_fails_closed_by_default_but_is_available_as_a_candidate():
    result = render_ipa_sequence_to_ukrainian("ɰi")
    assert result["ukrainian_orthography"] is None
    assert result["status"] == "unavailable"
    assert result["reason"] == "provisional_mapping_requires_review"
    assert result["candidate_orthography"] == "ий"
    assert result["candidate_status"] == "provisional"
    assert result["segments"][0]["mapping_id"] == "KUA-IPA-025"

    research = render_ipa_sequence_to_ukrainian("ɰi", allow_provisional=True)
    assert research["ukrainian_orthography"] == "ий"
    assert research["status"] == "provisional"


def test_allow_provisional_must_be_explicit_boolean():
    import pytest
    with pytest.raises(TypeError, match="allow_provisional"):
        render_ipa_sequence_to_ukrainian("ka", allow_provisional="yes")


def test_separator_or_length_marker_only_input_cannot_render_as_empty_success():
    for ipa in (".", "...", "ː", ".ː.", "#"):
        result = render_ipa_sequence_to_ukrainian(ipa)
        assert result["ukrainian_orthography"] is None, ipa
        assert result["status"] == "unavailable", ipa
        assert result["reason"] == "no_renderable_ipa_segments", ipa


def test_profile_aware_adapter_rejects_unadjudicated_partial_and_unregistered_profiles():
    from korean_ukrainian.ipa_target_renderer import render_profiled_ipa_to_ukrainian

    broad = {
        "ipa": "s͈i",
        "ipa_profile": "clippyfirst-korean-broad-v1",
        "ipa_profile_version": 1,
        "ipa_profile_level": "broad",
        "ipa_profile_status": "unadjudicated-cross-runtime",
    }
    unadjudicated = render_profiled_ipa_to_ukrainian("씨", broad)
    assert unadjudicated["status"] == "unavailable"
    assert unadjudicated["ukrainian_orthography"] is None
    assert unadjudicated["reason"] == "ipa_profile_not_adjudicated_compatible"

    partial = render_profiled_ipa_to_ukrainian("씨", {
        **broad,
        "ipa_profile": "clippyfirst-korean-narrow-partial-sibilant-nasal-v2",
        "ipa_profile_version": 2,
        "ipa_profile_level": "narrow",
        "ipa_profile_status": "partial-research-only",
    })
    assert partial["status"] == "unavailable"
    assert partial["reason"] == "ipa_profile_partial_research_only"

    incomplete = render_profiled_ipa_to_ukrainian("씨", {"ipa": "s͈i"})
    assert incomplete["status"] == "unavailable"
    assert incomplete["reason"] == "ipa_profile_metadata_incomplete"

    not_allowlisted = render_profiled_ipa_to_ukrainian("씨", {
        **broad, "ipa_profile_status": "adjudicated-compatible"
    })
    assert not_allowlisted["status"] == "unavailable"
    assert not_allowlisted["reason"] == "ipa_profile_not_allowlisted_for_target_adapter"


def test_profiled_adapter_validates_research_opt_in_even_when_profile_is_blocked():
    import pytest
    from korean_ukrainian.ipa_target_renderer import render_profiled_ipa_to_ukrainian

    with pytest.raises(TypeError, match="allow_provisional"):
        render_profiled_ipa_to_ukrainian("씨", {"ipa": "s͈i"}, allow_provisional="yes")
    assert render_profiled_ipa_to_ukrainian("씨", {"ipa": "s͈i"}, allow_provisional=False)["reason"] == "ipa_profile_metadata_incomplete"


def test_shared_typed_ipa_gate_fixtures_preserve_fail_closed_outcomes():
    fixture_path = Path(__file__).parent / "fixtures" / "ipa-profile-gate-cases.json"
    fixture = json.loads(fixture_path.read_text(encoding="utf-8"))
    assert fixture["schema_version"] == 1
    for case in fixture["cases"]:
        result = render_profiled_ipa_to_ukrainian("씨", case["ipa_result"])
        assert result["reason"] == case["expected_reason"], case["id"]
        assert result["status"] == "unavailable", case["id"]
        assert result["ukrainian_orthography"] is None, case["id"]


def test_pipeline_opt_in_profile_gate_withholds_unadjudicated_and_partial_profiles():
    import pytest
    from korean_ukrainian.pipeline import transliterate_korean

    broad = transliterate_korean("가", require_adjudicated_ipa_profile=True)
    assert broad["ukrainian_orthography"] is None
    assert broad["target_status"] == "unavailable"
    assert broad["target_unavailable_reason"] == "ipa_profile_not_adjudicated_compatible"

    narrow = transliterate_korean("씨", ipa_level="narrow", require_adjudicated_ipa_profile=True)
    assert narrow["ukrainian_orthography"] is None
    assert narrow["target_unavailable_reason"] == "ipa_profile_partial_research_only"

    # Profile approval must never override unresolved Korean phonology.
    unresolved = transliterate_korean("앉어라", require_adjudicated_ipa_profile=True)
    assert unresolved["ukrainian_orthography"] is None
    assert unresolved["target_status"] == "unresolved"
    assert unresolved["target_unavailable_reason"] == "unresolved_korean_phonology"
    assert unresolved["ipa_is_diagnostic_only"] is True

    with pytest.raises(TypeError, match="require_adjudicated_ipa_profile"):
        transliterate_korean("가", require_adjudicated_ipa_profile="yes")

def test_korean_aspiration_is_marked_with_apostrophe():
    for ipa, expected in [("kʰ", "к'"), ("tʰ", "т'"), ("pʰ", "п'"), ("tɕʰ", "ч'")]:
        result = render_ipa_sequence_to_ukrainian(ipa)
        assert result["ukrainian_orthography"] == expected, ipa
    sequence = render_ipa_sequence_to_ukrainian("kʰjʌ", allow_provisional=True)
    assert sequence["ukrainian_orthography"] == "к'хьо"
    assert sequence["status"] == "provisional"


def test_korean_fortis_consonants_are_not_collapsed_in_ukrainian_output():
    for ipa, expected in [("k͈", "кк"), ("t͈", "тт"), ("p͈", "пп"), ("s͈", "сс"), ("tɕ͈", "чч")]:
        result = render_ipa_sequence_to_ukrainian(ipa)
        assert result["ukrainian_orthography"] == expected, ipa


def test_research_profile_candidate_is_visible_but_never_accepted():
    from korean_ukrainian.ipa_target_renderer import render_research_profile_candidate

    narrow = {
        "ipa": "kʰjʌ",
        "ipa_profile": "clippyfirst-korean-narrow-contextual-allophones-v36",
        "ipa_profile_version": 36,
        "ipa_profile_level": "narrow",
        "ipa_profile_status": "partial-research-only",
    }
    result = render_research_profile_candidate("켜", narrow)
    assert result["status"] == "research-candidate"
    assert result["candidate_orthography"] == "к'йо"
    assert result["candidate_status"] == "provisional"
    assert result["ukrainian_orthography"] is None
    assert result["reason"] == "research_profile_not_approved_for_target"
    assert result["ipa_profile_version"] == 36


def test_research_profile_candidate_fails_closed_on_unknown_or_diagnostic_ipa():
    from korean_ukrainian.ipa_target_renderer import render_research_profile_candidate

    base = {
        "ipa_profile": "clippyfirst-korean-narrow-contextual-allophones-v36",
        "ipa_profile_version": 36,
        "ipa_profile_level": "narrow",
        "ipa_profile_status": "partial-research-only",
    }
    unknown = render_research_profile_candidate("가", {**base, "ipa": "💥"})
    assert unknown["status"] == "unavailable"
    assert unknown["candidate_orthography"] is None
    assert unknown["reason"] == "unmapped_ipa_sequence"

    diagnostic = render_research_profile_candidate("가", {
        **base, "ipa": "ka", "ipa_is_diagnostic_only": True
    })
    assert diagnostic["status"] == "unavailable"
    assert diagnostic["reason"] == "diagnostic_ipa_not_accepted"


def test_pipeline_research_target_candidate_is_opt_in_and_never_accepted():
    import pytest
    from korean_ukrainian.pipeline import transliterate_korean

    result = transliterate_korean("가", ipa_level="broad", include_research_target_candidate=True)
    assert result["ukrainian_orthography"] is None
    assert result["candidate_orthography"] is not None
    assert result["target_status"] == "research-candidate"
    assert result["candidate_status"] == "research-only"

    with pytest.raises(ValueError, match="choose either"):
        transliterate_korean("가", require_adjudicated_ipa_profile=True, include_research_target_candidate=True)



def test_narrow_allophone_candidate_preserves_original_ipa_and_mapping_trace():
    from korean_ukrainian.ipa_target_renderer import render_research_profile_candidate

    ipa = "t͡ɕʰa̠.ɕʰi.ʎ"
    result = render_research_profile_candidate("테스트", {
        "ipa": ipa,
        "ipa_profile": "clippyfirst-korean-narrow-contextual-allophones-v36",
        "ipa_profile_version": 36,
        "ipa_profile_level": "narrow",
        "ipa_profile_status": "partial-research-only",
    })
    assert result["status"] == "research-candidate"
    assert result["candidate_orthography"] == "ч'ас'іль"
    assert result["ukrainian_orthography"] is None
    assert result["ipa"] == ipa
    assert [item["source_ipa"] for item in result["segments"]] == [
        "t͡ɕʰa̠", "ɕʰi", "ʎ"
    ]
    assert [item["target_grapheme"] for item in result["segments"]] == [
        "ч'а", "с'і", "ль"
    ]
    assert all(item["source_ref"].endswith("NARROW-V36-IPA-UKRAINIAN-CORRESPONDENCE-2026-12-09.md")
               for item in result["segments"][:2])
    assert all(item["mapping_source"] == "narrow_v36_ipa_target_overrides"
               for item in result["segments"][:2])
    assert result["segments"][2]["target_grapheme"] == "ль"
    assert result["segments"][2]["mapping_source"] != "narrow_v36_ipa_target_overrides"


def test_every_provisional_override_is_candidate_only_by_default():
    for ipa in ("kʰjʌ", "ɰi", "ø", "y", "ç", "ɸʷ"):
        result = render_ipa_sequence_to_ukrainian(ipa)
        assert result["status"] == "unavailable", ipa
        assert result["ukrainian_orthography"] is None, ipa
        assert result["reason"] == "provisional_mapping_requires_review", ipa
        assert result["candidate_status"] == "provisional", ipa
        assert result["candidate_orthography"], ipa

    narrow = render_ipa_sequence_to_ukrainian(
        "ʃʰ", ipa_profile="clippyfirst-korean-narrow-contextual-allophones-v36"
    )
    assert narrow["status"] == "unavailable"
    assert narrow["reason"] == "provisional_mapping_requires_review"
    assert narrow["candidate_orthography"] == "ш'"

def test_narrow_v36_target_overrides_are_profile_scoped_and_keep_native_defaults():
    from korean_ukrainian.ipa_target_renderer import render_ipa_sequence_to_ukrainian

    narrow_profile = "clippyfirst-korean-narrow-contextual-allophones-v36"
    cases = {
        "t͡ɕ": ("ць", "model-selected"),
        "t͡ɕ͈": ("ць", "model-selected"),
        "t͡ɕʰ": ("ч'", "model-selected"),
        "d͡ʑ": ("дзь", "model-selected"),
        "ɕʰ": ("с'ь", "model-selected"),
        "ɸʷ": ("ф", "model-selected"),
        "t͡ɕʰa̠": ("ч'а", "model-selected"),
        "t͡ɕʰi": ("ч'і", "model-selected"),
        "ø": ("е", "provisional"),
        "ɛ": ("е", "provisional"),
        "ɕ": ("сь", "provisional"),
        "wi": ("ві", "provisional"),
        "kʰjʌ": ("к'йо", "provisional"),
        "ɕʰɥi": ("с'ьюі", "provisional"),
        "ʃʰ": ("ш'", "provisional"),
        "ɕʰi": ("с'і", "model-selected"),
        "d͡ʑu": ("дзю", "model-selected"),
        "ʎi": ("лі", "model-selected"),
        "β": ("в", "model-selected"),
        "ɣ": ("г", "model-selected"),
        "ʝ": ("й", "model-selected"),
        "ø̞": ("е", "model-selected"),
        "y": ("і", "model-selected"),
        "ɰi": ("йі", "model-selected"),
        "k͈": ("к", "model-selected"),
        "sʰ": ("с'", "model-selected"),
        "kʰ": ("к'", "model-selected"),
    }
    for ipa, (expected, status) in cases.items():
        result = render_ipa_sequence_to_ukrainian(ipa, allow_provisional=True, ipa_profile=narrow_profile)
        assert result["ukrainian_orthography"] == expected, ipa
        assert result["status"] == status, ipa
        assert result["segments"][0]["mapping_source"] == "narrow_v36_ipa_target_overrides"
        assert result["segments"][0]["mapping_status"] == status

    # The same IPA still follows the shared/default mapping for Native and
    # unprofiled callers; Narrow-specific choices cannot leak into Native.
    assert render_ipa_sequence_to_ukrainian("t͡ɕ")["ukrainian_orthography"] == "ч"
    assert render_ipa_sequence_to_ukrainian("t͡ɕʰ")["ukrainian_orthography"] == "ч'"
    assert render_ipa_sequence_to_ukrainian("sʰ")["ukrainian_orthography"] == "с"
    assert render_ipa_sequence_to_ukrainian("d͡ʑ")["ukrainian_orthography"] == "дж"
    assert render_ipa_sequence_to_ukrainian("k͈")["ukrainian_orthography"] == "кк"


def test_every_narrow_v36_override_has_a_reproducible_trace():
    import csv

    root = Path(__file__).resolve().parents[1]
    path = root / "data" / "korean" / "narrow_v36_ipa_target_overrides.csv"
    with path.open(encoding="utf-8-sig", newline="") as handle:
        rows = list(csv.DictReader(handle))

    profile = "clippyfirst-korean-narrow-contextual-allophones-v36"
    assert len(rows) == 111
    assert len({row["source_ipa"] for row in rows}) == len(rows)
    for row in rows:
        result = render_ipa_sequence_to_ukrainian(
            row["source_ipa"], allow_provisional=True, ipa_profile=profile
        )
        assert result["ukrainian_orthography"] == row["target_grapheme"], row["source_ipa"]
        assert result["segments"][0]["mapping_id"] == row["mapping_id"], row["source_ipa"]
        assert result["segments"][0]["mapping_source"] == "narrow_v36_ipa_target_overrides"
        assert result["segments"][0]["mapping_status"] == row["status"]

def test_every_selected_narrow_v36_phone_and_sequence_has_a_model_selected_target():
    from korean_ukrainian.ipa_target_renderer import render_ipa_sequence_to_ukrainian

    profile = "clippyfirst-korean-narrow-contextual-allophones-v36"
    selected = [
        "k", "t", "p", "ɡ", "d", "b", "k͈", "t͈", "p͈", "kʰ", "tʰ", "pʰ",
        "t͡ɕ", "t͡ɕ͈", "t͡ɕʰ", "d͡ʑ", "sʰ", "ɕʰ", "s͈",
        "m", "n", "ŋ", "ɲ", "ɾ", "l", "ʎ", "k̚", "t̚", "p̚",
        "h", "ç", "x", "ɸʷ", "ʝ", "ɣ", "β", "ɦ",
        "a̠", "ʌ̹", "o̞", "e̞", "ɛ̝", "ø̞", "i", "u", "ɯ",
        "ja̠", "jɛ̝", "jʌ̹", "je̞", "jo", "ju",
        "wa̠", "wɛ̝", "wʌ̹", "we̞", "ɰi",
    ]
    for ipa in selected:
        result = render_ipa_sequence_to_ukrainian(ipa, ipa_profile=profile)
        assert result["status"] == "model-selected", ipa
        assert result["ukrainian_orthography"], ipa
        assert all(item["mapping_status"] == "model-selected" for item in result["segments"]), ipa

def test_exact_inherited_narrow_correspondences_remain_shared_and_unchanged():
    from korean_ukrainian.ipa_target_renderer import render_ipa_sequence_to_ukrainian

    profile = "clippyfirst-korean-narrow-contextual-allophones-v36"
    exact = {
        "k": "к", "t": "т", "p": "п", "b": "б", "d": "д", "ɡ": "ґ",
        "m": "м", "n": "н", "x": "х", "ɦ": "г", "i": "і", "u": "у",
    }
    for ipa, expected in exact.items():
        default = render_ipa_sequence_to_ukrainian(ipa)
        narrow = render_ipa_sequence_to_ukrainian(ipa, ipa_profile=profile)
        assert default["ukrainian_orthography"] == expected, ipa
        assert narrow["ukrainian_orthography"] == expected, ipa
        assert narrow["segments"][0]["mapping_source"] != "narrow_v36_ipa_target_overrides"


def test_narrow_v36_all_rows_obey_default_and_provisional_statuses():
    import csv
    from pathlib import Path
    from korean_ukrainian.ipa_target_renderer import render_ipa_sequence_to_ukrainian

    root = Path(__file__).resolve().parents[1]
    path = root / "data" / "korean" / "narrow_v36_ipa_target_overrides.csv"
    with path.open(encoding="utf-8-sig", newline="") as handle:
        rows = list(csv.DictReader(handle))
    profile = "clippyfirst-korean-narrow-contextual-allophones-v36"
    assert len(rows) == 111
    assert sum(row["status"] == "model-selected" for row in rows) == 83
    assert sum(row["status"] == "provisional" for row in rows) == 28
    assert len({row["mapping_id"] for row in rows}) == 111
    for row in rows:
        result = render_ipa_sequence_to_ukrainian(row["source_ipa"], ipa_profile=profile)
        if row["status"] == "model-selected":
            assert result["status"] == "model-selected", row["source_ipa"]
            assert result["ukrainian_orthography"] == row["target_grapheme"], row["source_ipa"]
        else:
            assert result["status"] == "unavailable", row["source_ipa"]
            assert result["reason"] == "provisional_mapping_requires_review", row["source_ipa"]
            assert result["ukrainian_orthography"] is None, row["source_ipa"]
            assert result["candidate_orthography"] == row["target_grapheme"], row["source_ipa"]


def test_narrow_v36_selected_override_and_inherited_keys_are_separately_auditable():
    from korean_ukrainian.ipa_target_renderer import render_ipa_sequence_to_ukrainian

    profile = "clippyfirst-korean-narrow-contextual-allophones-v36"
    narrow_keys = {
        "k͈","t͈","p͈","kʰ","tʰ","pʰ","t͡ɕ","t͡ɕ͈","t͡ɕʰ","d͡ʑ",
        "sʰ","ɕʰ","s͈","ç","ɸʷ","ʝ","ɣ","β","ø̞",
        "ja̠","jɛ̝","jʌ̹","je̞","wa̠","wɛ̝","wʌ̹","we̞","ɰi"
    }
    inherited = {
        "k","t","p","ɡ","d","b","m","n","ŋ","ɲ","ɾ","l","ʎ",
        "k̚","t̚","p̚","h","x","ɦ","a̠","ʌ̹","o̞","e̞","ɛ̝",
        "i","u","ɯ","jo","ju"
    }
    assert len(narrow_keys) == 28
    assert len(inherited) == 29
    for ipa in narrow_keys:
        result = render_ipa_sequence_to_ukrainian(ipa, ipa_profile=profile)
        assert result["status"] == "model-selected", ipa
        assert result["segments"][0]["mapping_source"] == "narrow_v36_ipa_target_overrides", ipa
    for ipa in inherited:
        result = render_ipa_sequence_to_ukrainian(ipa, ipa_profile=profile)
        assert result["status"] == "model-selected", ipa
        assert result["segments"], ipa
        assert all(item["mapping_source"] != "narrow_v36_ipa_target_overrides" for item in result["segments"]), ipa


def test_narrow_v36_typed_candidate_rejects_wrong_version_or_level():
    from korean_ukrainian.ipa_target_renderer import render_research_profile_candidate

    base = {
        "ipa": "t͡ɕ",
        "ipa_profile": "clippyfirst-korean-narrow-contextual-allophones-v36",
        "ipa_profile_version": 36,
        "ipa_profile_level": "narrow",
        "ipa_profile_status": "partial-research-only",
    }
    wrong_version = render_research_profile_candidate("값", {**base, "ipa_profile_version": 35})
    assert wrong_version["status"] == "unavailable"
    assert wrong_version["reason"] == "ipa_profile_version_mismatch"
    wrong_level = render_research_profile_candidate("값", {**base, "ipa_profile_level": "broad"})
    assert wrong_level["status"] == "unavailable"
    assert wrong_level["reason"] == "ipa_profile_level_mismatch"


def test_narrow_v36_missing_registry_fails_closed(monkeypatch):
    import korean_ukrainian.ipa_target_renderer as renderer

    monkeypatch.setattr(renderer, "_NARROW_V36_IPA_MAPPINGS", {})
    result = renderer.render_research_profile_candidate("값", {
        "ipa": "t͡ɕ",
        "ipa_profile": "clippyfirst-korean-narrow-contextual-allophones-v36",
        "ipa_profile_version": 36,
        "ipa_profile_level": "narrow",
        "ipa_profile_status": "partial-research-only",
    })
    assert result["status"] == "unavailable"
    assert result["reason"] == "narrow_profile_target_registry_unavailable"


def test_narrow_v36_post_sonorant_h_interaction_variants_are_compositional():
    from korean_ukrainian.ipa_target_renderer import render_ipa_sequence_to_ukrainian

    profile = "clippyfirst-korean-narrow-contextual-allophones-v36"
    cases = [
        ("ɾɦ", "рг", "model-selected"),
        ("ɾʝ", "рй", "model-selected"),
        ("ɭɦ", "лг", "provisional"),
        ("ɭʝ", "лй", "provisional"),
    ]
    for ipa, expected, status in cases:
        result = render_ipa_sequence_to_ukrainian(
            ipa, ipa_profile=profile, allow_provisional=True
        )
        assert result["ukrainian_orthography"] == expected, ipa
        assert result["status"] == status, ipa


def test_narrow_v36_exhaustively_renders_every_consonant_vowel_consonant_combination():
    profile = "clippyfirst-korean-narrow-contextual-allophones-v36"
    consonants = [
        "k", "t", "p", "ɡ", "d", "b", "k͈", "t͈", "p͈", "kʰ", "tʰ", "pʰ",
        "t͡ɕ", "t͡ɕ͈", "t͡ɕʰ", "d͡ʑ", "sʰ", "ɕʰ", "s͈",
        "m", "n", "ŋ", "ɲ", "ɾ", "l", "ʎ", "k̚", "t̚", "p̚",
        "h", "ç", "x", "ɸʷ", "ʝ", "ɣ", "β", "ɦ",
    ]
    vowels = ["a̠", "ʌ̹", "o̞", "e̞", "ɛ̝", "ø̞", "i", "u", "ɯ"]
    cv_checked = 0
    checked = 0
    provisional = 0
    for onset in consonants:
        for nucleus in vowels:
            cv = onset + nucleus
            cv_candidate = render_ipa_sequence_to_ukrainian(
                cv, allow_provisional=True, ipa_profile=profile
            )
            assert cv_candidate["status"] in {"model-selected", "provisional"}, cv
            assert cv_candidate["ukrainian_orthography"], cv
            assert "".join(item["source_ipa"] for item in cv_candidate["segments"]) == cv, cv
            cv_normal = render_ipa_sequence_to_ukrainian(cv, ipa_profile=profile)
            if cv_candidate["status"] == "provisional":
                assert cv_normal["status"] == "unavailable", cv
                assert cv_normal["reason"] == "provisional_mapping_requires_review", cv
                assert cv_normal["ukrainian_orthography"] is None, cv
                assert cv_normal["candidate_orthography"] == cv_candidate["ukrainian_orthography"], cv
            else:
                assert cv_normal["status"] == "model-selected", cv
                assert cv_normal["ukrainian_orthography"] == cv_candidate["ukrainian_orthography"], cv
            cv_checked += 1
            for coda in consonants:
                ipa = onset + nucleus + coda
                candidate = render_ipa_sequence_to_ukrainian(
                    ipa, allow_provisional=True, ipa_profile=profile
                )
                assert candidate["status"] in {"model-selected", "provisional"}, ipa
                assert candidate["ukrainian_orthography"], ipa
                assert "".join(item["source_ipa"] for item in candidate["segments"]) == ipa, ipa
                normal = render_ipa_sequence_to_ukrainian(ipa, ipa_profile=profile)
                if candidate["status"] == "provisional":
                    provisional += 1
                    assert normal["status"] == "unavailable", ipa
                    assert normal["reason"] == "provisional_mapping_requires_review", ipa
                    assert normal["ukrainian_orthography"] is None, ipa
                    assert normal["candidate_orthography"] == candidate["ukrainian_orthography"], ipa
                else:
                    assert normal["status"] == "model-selected", ipa
                    assert normal["ukrainian_orthography"] == candidate["ukrainian_orthography"], ipa
                checked += 1
    assert cv_checked == 37 * 9 == 333
    assert checked == 37 * 9 * 37 == 12321
    assert provisional == 296


def test_narrow_v36_single_and_pair_diacritic_inventory_is_explicit_or_fails_closed():
    import unicodedata
    from korean_ukrainian.ipa_target_renderer import (
        _IPA_MAPPINGS,
        _IPA_MAPPING_CONFLICTS,
        _NARROW_V36_IPA_MAPPINGS,
    )

    profile = "clippyfirst-korean-narrow-contextual-allophones-v36"
    consonants = [
        "k", "t", "p", "ɡ", "d", "b", "k͈", "t͈", "p͈", "kʰ", "tʰ", "pʰ",
        "t͡ɕ", "t͡ɕ͈", "t͡ɕʰ", "d͡ʑ", "sʰ", "ɕʰ", "s͈",
        "m", "n", "ŋ", "ɲ", "ɾ", "l", "ʎ", "k̚", "t̚", "p̚",
        "h", "ç", "x", "ɸʷ", "ʝ", "ɣ", "β", "ɦ",
    ]
    vowels = ["a̠", "ʌ̹", "o̞", "e̞", "ɛ̝", "ø̞", "i", "u", "ɯ"]
    glide_sequences = [
        "ja̠", "jɛ̝", "jʌ̹", "je̞", "jo", "ju",
        "wa̠", "wɛ̝", "wʌ̹", "we̞", "ɰi",
    ]
    modifiers = [
        "ʰ", "ʱ", "ʲ", "ʷ", "ː", "ˑ", "͈", "͉", "̚", "̃",
        "̥", "̬", "̩", "̯", "̝", "̞", "̹", "̜", "̟", "̠",
    ]
    vowel_bases = set("iyɨɯueɛøɤoʌəɐɘaɑɔæɪʊʏœ")
    mappings = {**_IPA_MAPPINGS, **_NARROW_V36_IPA_MAPPINGS}
    active_conflicts = set(_IPA_MAPPING_CONFLICTS) - set(_NARROW_V36_IPA_MAPPINGS)

    def is_explicitly_mapped(value):
        key = unicodedata.normalize("NFC", value)
        return key in mappings and key not in active_conflicts

    def ends_in_vowel(value):
        base = next(
            (char for char in reversed(unicodedata.normalize("NFC", value))
             if not unicodedata.category(char).startswith("M")),
            None,
        )
        return base in vowel_bases

    single_checks = pair_checks = 0
    for segment in [*consonants, *vowels, *glide_sequences]:
        for mark in modifiers:
            ipa = segment + mark
            result = render_ipa_sequence_to_ukrainian(
                ipa, allow_provisional=True, ipa_profile=profile
            )
            length_allowed = mark == "ː" and ends_in_vowel(segment)
            if is_explicitly_mapped(ipa) or length_allowed:
                assert result["status"] in {"model-selected", "provisional"}, ipa
                if length_allowed:
                    assert result["ignored_source_markers"] == ["ː"], ipa
            else:
                assert result["status"] == "unavailable", ipa
                assert result["ukrainian_orthography"] is None, ipa
            single_checks += 1

        for first in modifiers:
            for second in modifiers:
                ipa = segment + first + second
                preceding = segment + first
                length_allowed = (
                    second == "ː"
                    and is_explicitly_mapped(preceding)
                    and ends_in_vowel(preceding)
                )
                result = render_ipa_sequence_to_ukrainian(
                    ipa, allow_provisional=True, ipa_profile=profile
                )
                if is_explicitly_mapped(ipa) or length_allowed:
                    assert result["status"] in {"model-selected", "provisional"}, ipa
                    if length_allowed:
                        assert result["ignored_source_markers"] == ["ː"], ipa
                else:
                    assert result["status"] == "unavailable", ipa
                    assert result["ukrainian_orthography"] is None, ipa
                pair_checks += 1

    assert single_checks == 57 * 20
    assert pair_checks == 57 * 20 * 20


def test_narrow_v36_palatal_nasal_has_explicit_targets_for_all_nine_selected_vowels():
    profile = "clippyfirst-korean-narrow-contextual-allophones-v36"
    cases = [
        ("ɲa̠", "ня", "model-selected"),
        ("ɲʌ̹", "ньо", "model-selected"),
        ("ɲo̞", "ньо", "model-selected"),
        ("ɲe̞", "нє", "model-selected"),
        ("ɲɛ̝", "нє", "model-selected"),
        ("ɲø̞", "нє", "model-selected"),
        ("ɲi", "ні", "provisional"),
        ("ɲu", "ню", "model-selected"),
        ("ɲɯ", "ньи", "provisional"),
    ]
    for ipa, target, status in cases:
        candidate = render_ipa_sequence_to_ukrainian(
            ipa, allow_provisional=True, ipa_profile=profile
        )
        assert candidate["ukrainian_orthography"] == target, ipa
        assert candidate["status"] == status, ipa
        normal = render_ipa_sequence_to_ukrainian(ipa, ipa_profile=profile)
        if status == "provisional":
            assert normal["status"] == "unavailable", ipa
            assert normal["candidate_orthography"] == target, ipa
        else:
            assert normal["ukrainian_orthography"] == target, ipa


def test_vowel_length_marker_is_only_ignored_after_a_vowel():
    profile = "clippyfirst-korean-narrow-contextual-allophones-v36"
    for ipa in ("aː", "a̠ː", "ʌ̹ː", "ø̞ː", "ɰiː", "kʰjʌː", "haːn"):
        result = render_ipa_sequence_to_ukrainian(
            ipa, allow_provisional=True, ipa_profile=profile
        )
        assert result["status"] in {"model-selected", "provisional"}, ipa
        assert result["ignored_source_markers"] == ["ː"], ipa
        assert result["length_adaptation_status"] == "preserved-in-IPA-not-rendered-in-practical-orthography", ipa

    for ipa in ("kː", "t͡ɕː", "kʰː", "aːː", "ːa", "a.ː", "hanː"):
        result = render_ipa_sequence_to_ukrainian(
            ipa, allow_provisional=True, ipa_profile=profile
        )
        assert result["status"] == "unavailable", ipa
        assert result["reason"] == "invalid_vowel_length_marker_position", ipa
        assert result["ukrainian_orthography"] is None, ipa


def test_browser_and_python_narrow_v36_combinatorial_samples_match():
    import json
    import subprocess

    profile = "clippyfirst-korean-narrow-contextual-allophones-v36"
    samples = [
        ("ɲa̠", "가"), ("ɲʌ̹", "가"), ("ɲo̞", "가"),
        ("ɲe̞", "가"), ("ɲɛ̝", "가"), ("ɲø̞", "가"),
        ("ɲi", "가"), ("ɲu", "가"), ("ɲɯ", "가"),
        ("a̠ː", "가"), ("ɰiː", "가"), ("kː", "가"),
    ]
    script = (
        "import { ipaTargetForSource } from './src/app/engine_ipa.js';\n"
        f"const samples = {json.dumps(samples, ensure_ascii=False)};\n"
        f"const profile = {json.dumps(profile)};\n"
        "console.log(JSON.stringify(samples.map(([ipa, source]) => "
        "({ipa, ...ipaTargetForSource(source, ipa, {ipaProfile:profile,allowProvisional:true})}))));"
    )
    completed = subprocess.run(
        ["node", "--input-type=module", "-e", script],
        cwd=Path(__file__).resolve().parents[1],
        check=False,
        capture_output=True,
        text=True,
    )
    assert completed.returncode == 0, completed.stdout + completed.stderr
    browser_rows = json.loads(completed.stdout)
    for (ipa, _source), browser in zip(samples, browser_rows, strict=True):
        python = render_ipa_sequence_to_ukrainian(
            ipa, allow_provisional=True, ipa_profile=profile
        )
        assert browser["text"] == python["ukrainian_orthography"], ipa
        assert browser["status"] == python["status"], ipa
        if browser["status"] == "unavailable":
            assert browser["reason"] == python["reason"], ipa




def test_exhaustive_python_browser_ipa_target_parity_for_native_and_narrow_v36():
    """Compare both runtimes across the complete finite adapter test inventory.

    This covers every registered onset × selected vowel × coda combination,
    all onset-vowel combinations, and every single/pair modifier combination
    already declared by the Narrow v36 inventory. Candidate rendering is
    compared token-for-token, including mapping identity and provenance.
    """
    import json
    import subprocess
    import tempfile

    root = Path(__file__).resolve().parents[1]
    profile = "clippyfirst-korean-narrow-contextual-allophones-v36"
    consonants = [
        "k", "t", "p", "ɡ", "d", "b", "k͈", "t͈", "p͈", "kʰ", "tʰ", "pʰ",
        "t͡ɕ", "t͡ɕ͈", "t͡ɕʰ", "d͡ʑ", "sʰ", "ɕʰ", "s͈",
        "m", "n", "ŋ", "ɲ", "ɾ", "l", "ʎ", "k̚", "t̚", "p̚",
        "h", "ç", "x", "ɸʷ", "ʝ", "ɣ", "β", "ɦ",
    ]
    vowels = ["a̠", "ʌ̹", "o̞", "e̞", "ɛ̝", "ø̞", "i", "u", "ɯ"]
    modifiers = [
        "ʰ", "ʱ", "ʲ", "ʷ", "ː", "ˑ", "͈", "͉", "̚", "̃",
        "̥", "̬", "̩", "̯", "̝", "̞", "̹", "̜", "̟", "̠",
    ]
    segments = [*consonants, *vowels, "ja̠", "jɛ̝", "jʌ̹", "je̞",
                "jo", "ju", "wa̠", "wɛ̝", "wʌ̹", "we̞", "ɰi"]

    # Stable deduplication preserves deterministic browser/Python row order.
    cases = list(dict.fromkeys(
        [onset + vowel for onset in consonants for vowel in vowels]
        + [onset + vowel + coda
           for onset in consonants for vowel in vowels for coda in consonants]
        + [segment + mark for segment in segments for mark in modifiers]
        + [segment + first + second
           for segment in segments for first in modifiers for second in modifiers]
    ))
    assert len(cases) == 36374  # unique inputs after overlap removal

    script = """
import { readFileSync } from 'node:fs';
import { ipaTargetForSource } from './src/app/engine_ipa.js';
const cases = JSON.parse(readFileSync(process.argv[1], 'utf8'));
const profiles = [null, 'clippyfirst-korean-narrow-contextual-allophones-v36'];
const compactTrace = rows => (rows || []).map(row => [
  row.ipa, row.ukrainian, row.mapping_id, row.status, row.mapping_source
]);
const output = profiles.map(profile => cases.map(ipa => {
  const options = { allowProvisional: true, ...(profile ? { ipaProfile: profile } : {}) };
  const candidate = ipaTargetForSource('가', ipa, options);
  let strict = null;
  if (candidate.status === 'provisional') {
    strict = ipaTargetForSource('가', ipa, { ...options, allowProvisional: false });
  }
  return [
    candidate.text, candidate.status, candidate.reason,
    compactTrace(candidate.mappingTrace),
    strict && [strict.text, strict.candidateText, strict.status, strict.reason]
  ];
}));
process.stdout.write(JSON.stringify(output));
"""
    with tempfile.TemporaryDirectory() as temp_dir:
        cases_path = Path(temp_dir) / "ipa-cases.json"
        cases_path.write_text(json.dumps(cases, ensure_ascii=False), encoding="utf-8")
        completed = subprocess.run(
            ["node", "--input-type=module", "-e", script, str(cases_path)],
            cwd=root,
            check=False,
            capture_output=True,
            text=True,
            timeout=180,
        )
    assert completed.returncode == 0, completed.stdout + completed.stderr
    browser_profiles = json.loads(completed.stdout)
    assert len(browser_profiles) == 2
    assert all(len(rows) == len(cases) for rows in browser_profiles)

    from korean_ukrainian.ipa_target_renderer import render_ipa_sequence_to_ukrainian

    def python_trace(result):
        return [
            [
                row["source_ipa"], row["target_grapheme"], row["mapping_id"],
                row["mapping_status"], row["mapping_source"],
            ]
            for row in result.get("segments", [])
        ]

    for profile_index, ipa_profile in enumerate((None, profile)):
        browser_rows = browser_profiles[profile_index]
        for ipa, browser in zip(cases, browser_rows, strict=True):
            python_candidate = render_ipa_sequence_to_ukrainian(
                ipa, allow_provisional=True, ipa_profile=ipa_profile
            )
            assert browser[0] == python_candidate["ukrainian_orthography"], (ipa_profile, ipa)
            assert browser[1] == python_candidate["status"], (ipa_profile, ipa)
            assert browser[2] == python_candidate.get("reason"), (ipa_profile, ipa)
            assert browser[3] == python_trace(python_candidate), (ipa_profile, ipa)

            if python_candidate["status"] == "provisional":
                python_strict = render_ipa_sequence_to_ukrainian(
                    ipa, allow_provisional=False, ipa_profile=ipa_profile
                )
                assert browser[4] == [
                    python_strict["ukrainian_orthography"],
                    python_strict.get("candidate_orthography"),
                    python_strict["status"],
                    python_strict.get("reason"),
                ], (ipa_profile, ipa)
            else:
                assert browser[4] is None, (ipa_profile, ipa)
