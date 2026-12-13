from __future__ import annotations

import csv
import hashlib
import sysconfig
import unicodedata
from pathlib import Path
from typing import Any

_SOURCE_DATA = Path(__file__).resolve().parents[2] / "data" / "korean"
_INSTALLED_DATA = (
    Path(sysconfig.get_path("data"))
    / "share"
    / "korean-ukrainian-phonetic-system"
)
_DATA_DIRS = (_SOURCE_DATA, _INSTALLED_DATA)


def _canonical_mapping_id(layer: str, input_jamo: str, ipa: str) -> str:
    key = f"{layer}|{input_jamo}|{ipa}".encode("utf-8")
    return "KUA-CAN-" + hashlib.sha1(key).hexdigest()[:12]


def _read_csv(name: str) -> list[dict[str, str]]:
    for directory in _DATA_DIRS:
        path = directory / name
        try:
            with path.open(encoding="utf-8-sig", newline="") as handle:
                return list(csv.DictReader(handle))
        except FileNotFoundError:
            continue
    return []


def _load_mappings() -> tuple[dict[str, dict[str, Any]], dict[str, str]]:
    """Load explicit Korean-specific IPA→Ukrainian mappings.

    The Ukrainian Phonetic Inventory remains the external source for Ukrainian
    phoneme/features/grapheme metadata. Cross-language correspondence policy
    is downstream and is therefore read from this repository's canonical
    correspondence table plus explicit sequence/allophone overrides.
    """
    mappings: dict[str, dict[str, Any]] = {}
    conflicts: dict[str, str] = {}

    for row in _read_csv("canonical_correspondence.csv"):
        ipa = unicodedata.normalize("NFC", (row.get("ipa") or "").strip())
        target = (row.get("ukrainian") or "").strip()
        status = (row.get("status") or "").strip()
        if not ipa or not target or "~" in ipa or status not in {"model-selected", "provisional"}:
            continue
        layer = (row.get("layer") or "").strip()
        input_jamo = (row.get("input") or "").strip()
        record = {
            "mapping_id": _canonical_mapping_id(layer, input_jamo, ipa),
            "source_ipa": ipa,
            "target_grapheme": target,
            "status": status,
            "scope": (row.get("scope") or "canonical-correspondence").strip(),
            "source_ref": f"data/korean/canonical_correspondence.csv#{layer}:{input_jamo}:{ipa}",
            "notes": (row.get("notes") or "").strip(),
            "mapping_source": "canonical_correspondence",
        }
        previous = mappings.get(ipa)
        if previous and previous["target_grapheme"] != target:
            conflicts[ipa] = "conflicting_canonical_correspondence"
            continue
        if previous:
            previous["correspondence_ids"].append(record["mapping_id"])
        else:
            record["correspondence_ids"] = [record["mapping_id"]]
            mappings[ipa] = record

    # Explicit sequence rules override general longest-match decomposition.
    for row in _read_csv("ipa_target_overrides.csv"):
        ipa = unicodedata.normalize("NFC", (row.get("source_ipa") or "").strip())
        target = (row.get("target_grapheme") or "").strip()
        mapping_id = (row.get("mapping_id") or "").strip()
        status = (row.get("status") or "").strip()
        if not ipa or not target or not mapping_id or status not in {"model-selected", "provisional"}:
            continue
        mappings[ipa] = {
            "mapping_id": mapping_id,
            "correspondence_ids": [mapping_id],
            "source_ipa": ipa,
            "target_grapheme": target,
            "status": status,
            "scope": (row.get("scope") or "ipa-sequence").strip(),
            "source_ref": (row.get("source_ref") or "").strip(),
            "notes": (row.get("notes") or "").strip(),
            "mapping_source": "ipa_target_overrides",
        }
        # An explicit reviewed override is the documented resolution for a
        # same-key conflict in the broader canonical correspondence table.
        conflicts.pop(ipa, None)

    return mappings, conflicts


_IPA_MAPPINGS, _IPA_MAPPING_CONFLICTS = _load_mappings()
_IPA_KEYS = tuple(sorted(_IPA_MAPPINGS, key=lambda value: (-len(value), value)))
_NARROW_V36_IPA_PROFILE = "clippyfirst-korean-narrow-contextual-allophones-v36"


def _load_narrow_v36_mappings() -> dict[str, dict[str, Any]]:
    """Load correspondences exclusive to the Narrow v36 IPA inventory."""
    result: dict[str, dict[str, Any]] = {}
    for row in _read_csv("narrow_v36_ipa_target_overrides.csv"):
        ipa = unicodedata.normalize("NFC", (row.get("source_ipa") or "").strip())
        target = (row.get("target_grapheme") or "").strip()
        mapping_id = (row.get("mapping_id") or "").strip()
        status = (row.get("status") or "").strip()
        if not ipa or not target or not mapping_id or status not in {"model-selected", "provisional"}:
            continue
        if ipa in result:
            raise ValueError(f"duplicate Narrow v36 IPA target mapping: {ipa}")
        result[ipa] = {
            "mapping_id": mapping_id, "correspondence_ids": [mapping_id],
            "source_ipa": ipa, "target_grapheme": target, "status": status,
            "scope": (row.get("scope") or "narrow-v36-segment").strip(),
            "source_ref": (row.get("source_ref") or "").strip(),
            "notes": (row.get("notes") or "").strip(),
            "mapping_source": "narrow_v36_ipa_target_overrides",
        }
    return result


_NARROW_V36_IPA_MAPPINGS = _load_narrow_v36_mappings()

_IPA_VOWEL_BASES = frozenset({
    "i", "y", "ɨ", "ɯ", "u", "e", "ɛ", "ø", "ɤ", "o", "ʌ", "ə",
    "ɐ", "ɘ", "a", "ɑ", "ɔ", "æ", "ɪ", "ʊ", "ʏ", "œ",
})


def _is_vowel_length_marker_position(ipa: str, offset: int) -> bool:
    """Accept ː only after a vowel base, allowing intervening vowel diacritics."""
    previous = offset - 1
    while previous >= 0 and unicodedata.category(ipa[previous]).startswith("M"):
        previous -= 1
    return previous >= 0 and ipa[previous] in _IPA_VOWEL_BASES



def render_ipa_sequence_to_ukrainian(
    ipa: str, *, allow_provisional: bool = False, ipa_profile: str | None = None
) -> dict[str, Any]:
    """Render a source IPA sequence through the project's licensed target policy.

    Runtime input is IPA only. Hangul/Jamo are retained as provenance upstream,
    but are never consulted to choose a Ukrainian grapheme. Dots preserve
    syllable-boundary metadata and are not emitted in practical Ukrainian.
    Source vowel length remains in the returned IPA and trace metadata; it is
    deliberately not encoded in Ukrainian practical orthography. Provisional
    correspondences are withheld from final output unless the caller explicitly
    opts into research-candidate mode with allow_provisional=True.
    """
    if not isinstance(ipa, str):
        raise TypeError("IPA input must be a string")
    if not isinstance(allow_provisional, bool):
        raise TypeError("allow_provisional must be a bool")
    if ipa_profile is not None and not isinstance(ipa_profile, str):
        raise TypeError("ipa_profile must be a string or None")
    mappings = _IPA_MAPPINGS
    mapping_conflicts = _IPA_MAPPING_CONFLICTS
    if ipa_profile == _NARROW_V36_IPA_PROFILE:
        mappings = {**_IPA_MAPPINGS, **_NARROW_V36_IPA_MAPPINGS}
        mapping_conflicts = {
            key: value for key, value in _IPA_MAPPING_CONFLICTS.items()
            if key not in _NARROW_V36_IPA_MAPPINGS
        }
    mapping_keys = tuple(sorted(mappings, key=lambda value: (-len(value), value)))
    source_ipa = unicodedata.normalize("NFC", ipa.strip())
    if not source_ipa:
        return {
            "ipa": ipa,
            "status": "unavailable",
            "reason": "empty_ipa",
            "ukrainian_orthography": None,
            "segments": [],
            "ignored_source_markers": [],
        }
    if ipa_profile == _NARROW_V36_IPA_PROFILE and not _NARROW_V36_IPA_MAPPINGS:
        return {
            "ipa": source_ipa, "status": "unavailable",
            "reason": "narrow_profile_target_registry_unavailable",
            "ukrainian_orthography": None, "segments": [],
            "ignored_source_markers": [],
        }
    if not mappings:
        return {
            "ipa": source_ipa,
            "status": "unavailable",
            "reason": "local_correspondence_data_unavailable",
            "ukrainian_orthography": None,
            "segments": [],
            "ignored_source_markers": [],
        }

    has_renderable_segment = any(
        not char.isspace() and char not in ".#ː" for char in source_ipa
    )
    invalid_length_offset = next(
        (
            index for index, char in enumerate(source_ipa)
            if has_renderable_segment and char == "ː"
            and not _is_vowel_length_marker_position(source_ipa, index)
        ),
        None,
    )
    if invalid_length_offset is not None:
        return {
            "ipa": source_ipa,
            "status": "unavailable",
            "reason": "invalid_vowel_length_marker_position",
            "ukrainian_orthography": None,
            "segments": [],
            "unmapped_fragment": "ː",
            "unmapped_offset": invalid_length_offset,
            "ignored_source_markers": [],
            "length_adaptation_status": "not-marked",
            "renderer": "korean_ipa_correspondence",
            "score_type": "explicit_correspondence_not_probability",
        }

    ignored_markers = sorted(set("ː" for char in source_ipa if char == "ː"))
    lookup_ipa = source_ipa.replace("ː", "")
    output: list[str] = []
    trace: list[dict[str, Any]] = []
    i = 0
    syllable_index = 0
    word_index = 0

    while i < len(lookup_ipa):
        char = lookup_ipa[i]
        if char == ".":
            syllable_index += 1
            i += 1
            continue
        if char == "#" or char.isspace():
            if output and output[-1] != " ":
                output.append(" ")
            word_index += 1
            syllable_index = 0
            i += 1
            continue

        key = next((candidate for candidate in mapping_keys if lookup_ipa.startswith(candidate, i)), None)
        if key is None:
            return {
                "ipa": source_ipa,
                "status": "unavailable",
                "reason": "unmapped_ipa_sequence",
                "ukrainian_orthography": None,
                "segments": trace,
                "unmapped_fragment": lookup_ipa[i:i + 12],
                "unmapped_offset": i,
                "ignored_source_markers": ignored_markers,
                "length_adaptation_status": (
                    "preserved-in-IPA-not-rendered-in-practical-orthography"
                    if ignored_markers else "not-marked"
                ),
            }

        if key in mapping_conflicts:
            return {
                "ipa": source_ipa,
                "status": "unavailable",
                "reason": "ambiguous_ipa_mapping",
                "ukrainian_orthography": None,
                "segments": trace,
                "unmapped_fragment": key,
                "unmapped_offset": i,
                "ignored_source_markers": ignored_markers,
                "mapping_conflict": mapping_conflicts[key],
            }

        mapping = mappings[key]
        output.append(mapping["target_grapheme"])
        # Segment-level mapping_status is distinct from the overall render status.
        # In profile mode only the Narrow registry is layered over shared mappings.
        trace.append({
            "source_ipa": key,
            "target_grapheme": mapping["target_grapheme"],
            "mapping_id": mapping["mapping_id"],
            "correspondence_ids": list(mapping["correspondence_ids"]),
            "mapping_status": mapping["status"],
            "scope": mapping["scope"],
            "source_ref": mapping["source_ref"],
            "notes": mapping["notes"],
            "mapping_source": mapping["mapping_source"],
            "source_syllable_index": syllable_index,
            "source_word_index": word_index,
        })
        i += len(key)

    if not trace:
        return {
            "ipa": source_ipa,
            "status": "unavailable",
            "reason": "no_renderable_ipa_segments",
            "ukrainian_orthography": None,
            "segments": [],
            "ignored_source_markers": ignored_markers,
            "length_adaptation_status": (
                "preserved-in-IPA-not-rendered-in-practical-orthography"
                if ignored_markers else "not-marked"
            ),
            "renderer": "korean_ipa_correspondence",
            "score_type": "explicit_correspondence_not_probability",
        }

    overall_status = (
        "provisional"
        if any(item["mapping_status"] == "provisional" for item in trace)
        else "model-selected"
    )
    candidate_orthography = "".join(output)
    # A provisional target correspondence is useful for research comparison,
    # but must never be promoted to a production orthographic answer by default.
    if overall_status == "provisional" and not allow_provisional:
        return {
            "ipa": source_ipa,
            "status": "unavailable",
            "reason": "provisional_mapping_requires_review",
            "ukrainian_orthography": None,
            "candidate_orthography": candidate_orthography,
            "candidate_status": "provisional",
            "segments": trace,
            "ignored_source_markers": ignored_markers,
            "length_adaptation_status": (
                "preserved-in-IPA-not-rendered-in-practical-orthography"
                if ignored_markers else "not-marked"
            ),
            "renderer": "korean_ipa_correspondence",
            "score_type": "explicit_correspondence_not_probability",
        }
    return {
        "ipa": source_ipa,
        "status": overall_status,
        "reason": None,
        "ukrainian_orthography": "".join(output),
        "segments": trace,
        "ignored_source_markers": ignored_markers,
        "length_adaptation_status": (
            "preserved-in-IPA-not-rendered-in-practical-orthography"
            if ignored_markers else "not-marked"
        ),
        "renderer": "korean_ipa_correspondence",
        "score_type": "explicit_correspondence_not_probability",
    }


__all__ = ["render_ipa_sequence_to_ukrainian"]


# Profiles enter this allowlist when their selected IPA inventory has complete,
# traceable target correspondences and passes project regression/parity gates.
# Narrow v36 retains partial source-phonology status; approval covers only
# IPA→Ukrainian adaptation of its selected phones. Provisional rows stay gated.
_NARROW_V36_PROFILE_KEY = f"{_NARROW_V36_IPA_PROFILE}@36:narrow"
_ADAPTER_COMPATIBLE_IPA_PROFILES: frozenset[str] = frozenset({_NARROW_V36_PROFILE_KEY})


def render_profiled_ipa_to_ukrainian(
    source: str,
    ipa_result: dict[str, Any],
    *,
    allow_provisional: bool = False,
    allow_project_approved_partial: bool = False,
) -> dict[str, Any]:
    """Render only an exact allowlisted profile through its target adapter.

    Project-approved partial source profiles require the explicit
    allow_project_approved_partial opt-in. Source status and provisional
    correspondence statuses remain visible and are never silently promoted.
    """
    if not isinstance(allow_provisional, bool):
        raise TypeError("allow_provisional must be a bool")
    if not isinstance(allow_project_approved_partial, bool):
        raise TypeError("allow_project_approved_partial must be a bool")
    if not isinstance(ipa_result, dict):
        return {
            "ipa": None, "status": "unavailable",
            "reason": "ipa_profile_result_required",
            "ukrainian_orthography": None, "segments": [],
            "ignored_source_markers": [],
        }
    ipa = ipa_result.get("ipa")
    profile = ipa_result.get("ipa_profile")
    version = ipa_result.get("ipa_profile_version")
    level = ipa_result.get("ipa_profile_level")
    profile_status = ipa_result.get("ipa_profile_status")
    base = {
        "ipa": ipa if isinstance(ipa, str) else None,
        "ipa_profile": profile,
        "ipa_profile_version": version,
        "ipa_profile_level": level,
        "ipa_profile_status": profile_status,
        "ukrainian_orthography": None,
        "segments": [],
        "ignored_source_markers": [],
        "status": "unavailable",
    }
    if (
        not isinstance(ipa, str) or not ipa.strip()
        or not isinstance(profile, str) or not profile
        or not isinstance(version, int) or isinstance(version, bool) or version < 1
        or not isinstance(level, str) or not level
        or not isinstance(profile_status, str) or not profile_status
    ):
        return {**base, "reason": "ipa_profile_metadata_incomplete"}
    if ipa_result.get("ipa_is_diagnostic_only") or ipa_result.get("diagnostic_only"):
        return {**base, "reason": "diagnostic_ipa_not_accepted"}
    if profile == _NARROW_V36_IPA_PROFILE and version != 36:
        return {**base, "reason": "ipa_profile_version_mismatch"}
    if profile == _NARROW_V36_IPA_PROFILE and level != "narrow":
        return {**base, "reason": "ipa_profile_level_mismatch"}
    profile_key = f"{profile}@{version}:{level}"
    transcription_profile = ipa_result.get("transcription_profile")
    target_compatible = (
        ipa_result.get("target_compatible") is True
        or (
            isinstance(transcription_profile, dict)
            and transcription_profile.get("target_compatible") is True
        )
    )
    project_approved_partial = (
        allow_project_approved_partial
        and target_compatible
        and profile_key == _NARROW_V36_PROFILE_KEY
        and profile_status in {"partial-research-only", "soft-maximum-coverage"}
    )
    if profile_status != "adjudicated-compatible" and not project_approved_partial:
        reason = (
            "ipa_profile_partial_research_only"
            if profile_status == "partial-research-only"
            else "ipa_profile_not_adjudicated_compatible"
        )
        return {**base, "reason": reason}
    if profile_key not in _ADAPTER_COMPATIBLE_IPA_PROFILES:
        return {**base, "reason": "ipa_profile_not_allowlisted_for_target_adapter"}
    adapted = render_ipa_sequence_to_ukrainian(
        ipa, allow_provisional=allow_provisional, ipa_profile=profile
    )
    return {
        **adapted,
        "ipa_profile": profile,
        "ipa_profile_version": version,
        "ipa_profile_level": level,
        "ipa_profile_status": profile_status,
    }


RESEARCH_ONLY_IPA_PROFILE_STATUSES = frozenset({
    "partial-research-only",
    "unadjudicated-cross-runtime",
    "rule-supported-broad",
    "available-research-representation",
})


def render_research_profile_candidate(
    source: str,
    ipa_result: dict[str, Any],
    *,
    allow_provisional: bool = True,
) -> dict[str, Any]:
    """Render a typed research IPA as a candidate, never accepted target text."""
    if not isinstance(allow_provisional, bool):
        raise TypeError("allow_provisional must be a bool")
    if not isinstance(ipa_result, dict):
        return {
            "ipa": None, "status": "unavailable",
            "reason": "ipa_profile_result_required",
            "ukrainian_orthography": None, "candidate_orthography": None,
            "segments": [],
        }
    ipa = ipa_result.get("ipa")
    profile = ipa_result.get("ipa_profile")
    version = ipa_result.get("ipa_profile_version")
    level = ipa_result.get("ipa_profile_level")
    profile_status = ipa_result.get("ipa_profile_status")
    base = {
        "ipa": ipa if isinstance(ipa, str) else None,
        "ipa_profile": profile,
        "ipa_profile_version": version,
        "ipa_profile_level": level,
        "ipa_profile_status": profile_status,
        "ukrainian_orthography": None,
        "candidate_orthography": None,
        "candidate_status": "research-only",
        "segments": [],
        "status": "unavailable",
    }
    if (
        not isinstance(ipa, str) or not ipa.strip()
        or not isinstance(profile, str) or not profile
        or not isinstance(version, int) or isinstance(version, bool) or version < 1
        or not isinstance(level, str) or not level
        or not isinstance(profile_status, str) or not profile_status
    ):
        return {**base, "reason": "ipa_profile_metadata_incomplete"}
    if profile == _NARROW_V36_IPA_PROFILE and version != 36:
        return {**base, "reason": "ipa_profile_version_mismatch"}
    if profile == _NARROW_V36_IPA_PROFILE and level != "narrow":
        return {**base, "reason": "ipa_profile_level_mismatch"}
    if profile == _NARROW_V36_IPA_PROFILE and not _NARROW_V36_IPA_MAPPINGS:
        return {**base, "reason": "narrow_profile_target_registry_unavailable"}
    if ipa_result.get("ipa_is_diagnostic_only") or ipa_result.get("diagnostic_only"):
        return {**base, "reason": "diagnostic_ipa_not_accepted"}
    if profile_status == "adjudicated-compatible":
        return {**base, "reason": "use_adjudicated_profile_renderer"}
    if profile_status not in RESEARCH_ONLY_IPA_PROFILE_STATUSES:
        return {**base, "reason": "ipa_profile_not_research_renderable"}
    rendered = render_ipa_sequence_to_ukrainian(
        ipa, allow_provisional=allow_provisional, ipa_profile=profile
    )
    candidate = rendered.get("ukrainian_orthography") or rendered.get("candidate_orthography")
    if candidate is None:
        return {
            **base,
            "reason": rendered.get("reason", "unmapped_ipa_sequence"),
            "segments": rendered.get("segments", []),
            "unmapped_fragment": rendered.get("unmapped_fragment"),
            "unmapped_offset": rendered.get("unmapped_offset"),
            "mapping_status": rendered.get("status"),
        }
    return {
        **base,
        "status": "research-candidate",
        "reason": "research_profile_not_approved_for_target",
        "candidate_orthography": candidate,
        "candidate_status": "research-only" if rendered.get("status") == "model-selected" else rendered.get("status"),
        "mapping_status": rendered.get("status"),
        "segments": rendered.get("segments", []),
        "ignored_source_markers": rendered.get("ignored_source_markers", []),
        "length_adaptation_status": rendered.get("length_adaptation_status"),
        "renderer": rendered.get("renderer"),
        "score_type": rendered.get("score_type"),
    }


__all__.append("render_research_profile_candidate")
