from __future__ import annotations
import json
import re
import unicodedata
from .phonology import parse_syllables
from .rules import apply_ordered_rules
from .ipa import generate_vowel_variants, realize_syllables, nucleus_ipa, render_syllable_sequence, NARROW_REFERENCE_VOWEL_QUALITY_BY_HANGUL
from .ipa_profiles import PROFILE_REGISTRY, build_extended_ipa_result
from .ipa_trace import build_ipa_trace
from .ukrainian_adapter import UkrainianTargetAdapter
from .orthography import render_sequence
from .structural_analysis import (
    _validate_korean_input,
    analyze_korean,
    phonologize_korean,
    _render_surface_hangul,
)
from .ipa_target_renderer import render_ipa_sequence_to_ukrainian, render_profiled_ipa_to_ukrainian, render_research_profile_candidate
from .source_adjudications import source_adjudications_for_input, registry_metadata
from .narrow_reference_variants import (
    REFERENCE_QUALITY_BASE_CANDIDATE_LIMIT,
    REFERENCE_QUALITY_EVIDENCE_REFS,
    POST_CODA_UI_REFERENCE_FORMS,
    SIGMORPHON_OPTIONAL_LENGTH_WORDS,
    SIGMORPHON_OPTIONAL_FIRST_SYLLABLE_LENGTH_WORDS,
    _apply_narrow_reference_quality_to_sequence,
    _apply_reference_quality_variants_to_narrow,
)
from .target_analysis import (
    DEFAULT_WEIGHTS,
    _feature_vector_for_ipa,
    _select_target,
    _target_inventory_diagnostic,
    _target_unavailable_reason,
    map_ipa_to_ukrainian,
    rank_ukrainian_candidates,
    render_ipa_analysis_to_ukrainian,
    source_features_for_ipa,
    tokenize_ipa,
    tokenize_ipa_with_modifiers,
)

from .lexical_pronunciations import (
    _apply_lexical_ipa,
    _apply_lexical_length_to_narrow,
    _apply_lexical_alternatives_to_narrow,
    LEXICAL_PRONUNCIATIONS,
    RESEARCH_LEXICAL_INPUT_KINDS,
    _INSTALLED_LEXICON_PATH,
    _LEXICON_PATH,
    _apply_lexical_pronunciations,
    _load_lexicon as _load_lexicon_from_paths,
)

# Keep the historical pipeline-level helper import available to callers.
from .pronunciation_diagnostics import _unlicensed_ambiguous_pronunciation_contexts


def _load_lexicon():
    """Compatibility wrapper honoring historical pipeline-level path overrides."""
    return _load_lexicon_from_paths(_LEXICON_PATH, _INSTALLED_LEXICON_PATH)


from .soft_fallbacks import (
    _apply_soft_fallbacks_to_layer,
    _soft_orthographic_fallback_contexts,
)


def phoneticize_korean(text,*,rule_ids=None,boundary_mode="same_word",ipa_level="broad",n_insertion_licensed=False,rule_licenses=None,morphology_mode="strict",include_research_lexical=True):
    _validate_korean_input(text)
    underlying_items=parse_syllables(text)
    # Keep an untouched source-syllable sequence for evidence-scoped variants after surface phonology.
    items=parse_syllables(text)
    items,traces=apply_ordered_rules(items,rule_ids,boundary_mode=boundary_mode,n_insertion_licensed=n_insertion_licensed,rule_licenses=rule_licenses,morphology_mode=morphology_mode)
    active_lexicon = LEXICAL_PRONUNCIATIONS if include_research_lexical else {
        word: entry for word, entry in LEXICAL_PRONUNCIATIONS.items()
        if entry.get("input_kind", "") not in RESEARCH_LEXICAL_INPUT_KINDS
    }
    lexical_traces=_apply_lexical_pronunciations(items,include_research_lexical=include_research_lexical)
    surface_hangul=_render_surface_hangul(items)
    ipa=_apply_lexical_ipa(items,realize_syllables(items,level=ipa_level,source_items=underlying_items),lexicon=active_lexicon)
    all_traces=[x.to_dict() for x in traces]+lexical_traces
    unresolved_contexts=_unlicensed_ambiguous_pronunciation_contexts(all_traces, items, lexicon=active_lexicon)
    # A lexicon entry may have directly attested Korean surface Hangul while
    # its IPA rendering remains unreviewed. Do not let a lexical override
    # silently promote project-generated IPA to an accepted pronunciation.
    i=0
    while i<len(items):
        j=i+1
        while j<len(items) and items[j-1].boundary_after!="word":
            j+=1
        word="".join(s.text for s in items[i:j])
        entry=active_lexicon.get(word)
        if entry and entry.get("ipa_adjudication_status")=="diagnostic_only_unresolved_pronunciation":
            unresolved_contexts.append({
                "rule_id":"IPA_ADJUDICATION",
                "input_span":word,
                "syllable_indices":list(range(i, j)),
                "reason":"source-backed Korean surface spelling exists, but project IPA lacks independent adjudication",
                "source":entry.get("source_url",""),
                "status":"unresolved-ipa-adjudication",
            })
        i=j
    if morphology_mode == "soft" and ipa_level == "narrow":
        sonorant_codas = {"ㄴ", "ㄹ", "ㅁ", "ㅇ", "ㄵ", "ㄶ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㅀ"}
        for index in range(1, len(items)):
            previous, current = items[index - 1], items[index]
            if (previous.boundary_after != "word" and previous.coda in sonorant_codas
                    and current.onset == "ㅎ"):
                if any(index in context.get("syllable_indices", []) for context in unresolved_contexts):
                    continue
                start = index - 1
                while start > 0 and items[start - 1].boundary_after != "word":
                    start -= 1
                end = index
                while end + 1 < len(items) and items[end].boundary_after != "word":
                    end += 1
                unresolved_contexts.append({
                    "rule_id": "NARROW_H_VARIATION",
                    "input_span": "".join(item.text for item in items[start:end + 1]),
                    "syllable_indices": [index],
                    "reason": "post-sonorant /h/ weakening/deletion is speaker- and dialect-conditioned; retain the profile's conservative grapheme-derived candidate",
                    "status": "unresolved-narrow-variation",
                })

    soft_fallback_contexts, remaining_unresolved_contexts = _soft_orthographic_fallback_contexts(
        text, unresolved_contexts, morphology_mode=morphology_mode,
        ipa_level=ipa_level, underlying_items=underlying_items, render_items=items
    )
    for fallback in soft_fallback_contexts:
        all_traces.append({
            "rule_id": "SOFT_ORTHOGRAPHIC_FALLBACK",
            "name": "soft-orthographic-phonemic-fallback",
            "changed": False,
            "status": "heuristic-low-confidence",
            "confidence": "low",
            "input_span": fallback["input_span"],
            "source_span": fallback["source_span"],
            "fallback_rule_id": fallback["rule_id"],
            "pair": fallback.get("pair"),
            "fallback_ipa": fallback.get("fallback_ipa"),
            "fallback_strategy": fallback.get("fallback_strategy"),
            "reason": fallback["reason"],
        })

    # Build all three inspectable IPA layers from the same structural analysis.
    # The phonemic layer uses untouched underlying syllables; broad/narrow use
    # rule-derived surface items. The existing ipa payload remains unchanged.
    phonemic_layer = realize_syllables(underlying_items, level="phonemic")
    broad_layer = _apply_lexical_ipa(
        items, realize_syllables(items, level="broad", source_items=underlying_items), lexicon=active_lexicon
    )
    narrow_layer = realize_syllables(items, level="narrow", source_items=underlying_items)
    narrow_layer = _apply_lexical_length_to_narrow(items, narrow_layer, lexicon=active_lexicon, source_items=underlying_items)
    narrow_layer = _apply_lexical_alternatives_to_narrow(items, narrow_layer, lexicon=active_lexicon, source_text=text)
    narrow_layer = _apply_reference_quality_variants_to_narrow(items, narrow_layer, source_text=text, source_items=underlying_items)
    if soft_fallback_contexts:
        _apply_soft_fallbacks_to_layer(ipa, soft_fallback_contexts, items)
        if ipa_level == "broad":
            _apply_soft_fallbacks_to_layer(broad_layer, soft_fallback_contexts, items)
        elif ipa_level == "narrow":
            _apply_soft_fallbacks_to_layer(narrow_layer, soft_fallback_contexts, items)
    layer_payloads = {}
    for level, layer_result in (
        ("phonemic", phonemic_layer), ("broad", broad_layer), ("narrow", narrow_layer)
    ):
        profile = PROFILE_REGISTRY[level]
        layer_payloads[level] = {
            "ipa": layer_result.get("ipa"),
            "profile_id": layer_result.get("ipa_profile", profile["profile_id"]),
            "profile_version": layer_result.get("ipa_profile_version", profile["profile_version"]),
            "level": level,
            "status": (
                "diagnostic-only-unresolved-source" if remaining_unresolved_contexts
                else "provisional-soft-orthographic-fallback" if soft_fallback_contexts and level == ipa_level
                else layer_result.get("status", profile["status"])
            ),
            "evidence_status": profile["evidence_status"],
            "target_compatible": (
                bool(profile.get("target_compatible", False))
                and not remaining_unresolved_contexts
                and not (soft_fallback_contexts and level == ipa_level)
            ),
        }

    trace_data = build_ipa_trace(
        text=text,
        underlying_items=underlying_items,
        items=items,
        phonemic_layer=phonemic_layer,
        broad_layer=broad_layer,
        narrow_layer=narrow_layer,
        ipa_level=ipa_level,
        soft_fallback_contexts=soft_fallback_contexts,
        all_traces=all_traces,
        narrow_reference_vowel_quality_by_hangul=NARROW_REFERENCE_VOWEL_QUALITY_BY_HANGUL,
    )
    source_spans = trace_data["source_spans"]
    boundaries = trace_data["boundaries"]
    extended_variants = trace_data["extended_variants"]
    extended_trace = trace_data["extended_trace"]

    extended_ipa = build_extended_ipa_result(
        text,
        layer_payloads,
        variants=extended_variants,
        boundaries=boundaries,
        trace=extended_trace,
        pronunciation_status=(
            "unresolved" if remaining_unresolved_contexts
            else "heuristic" if soft_fallback_contexts
            else "provisional"
        ),
        target_adapter={
            "status": "not-run-by-phoneticizer",
            "input_layer": "none",
            "profile_id": None,
        },
    )

    pronunciation_status = (
        "unresolved" if remaining_unresolved_contexts
        else "heuristic" if soft_fallback_contexts
        else "provisional"
    )
    ipa_status = (
        "diagnostic_only_unresolved_pronunciation" if remaining_unresolved_contexts
        else "provisional_soft_fallback" if soft_fallback_contexts
        else "provisional"
    )
    ipa_is_diagnostic_only = bool(remaining_unresolved_contexts or soft_fallback_contexts)
    ipa_status_reason = (
        "independent_ipa_adjudication_required"
        if any(x.get("rule_id") == "IPA_ADJUDICATION" for x in remaining_unresolved_contexts)
        else "unresolved_morphophonological_context" if remaining_unresolved_contexts
        else "soft_low_confidence_orthographic_fallback" if soft_fallback_contexts
        else None
    )
    # Mirror acceptance metadata inside the IPA payload as well as at the
    # analysis root. This protects clients that pass the IPA object around
    # without carrying the enclosing pronunciation analysis.
    ipa.update({
        "status": ipa_status,
        "is_diagnostic_only": ipa_is_diagnostic_only,
        "status_reason": ipa_status_reason,
    })
    if soft_fallback_contexts:
        ipa.update({
            "phonetic_result_type": (
                "mixed-surface-ipa-and-orthographic-fallback" if ipa_level == "broad"
                else "mixed-narrow-ipa-and-underlying-grapheme-fallback"
            ),
            "fallback_type": f"underlying-grapheme-derived-{ipa_level}-ipa",
            "fallback_contexts": soft_fallback_contexts,
            "confidence": "low",
        })
    eligible_syllables = len(underlying_items)
    ipa_syllables = ipa.get("syllables", []) if isinstance(ipa, dict) else []
    candidate_syllables = sum(
        1 for value in ipa_syllables if isinstance(value, str) and value
    )
    fallback_indices = {
        index for fallback in soft_fallback_contexts
        for index in fallback.get("syllable_indices", [])
    }
    candidate_output = {
        "scope": "parsed-modern-hangul-syllable-positions",
        "eligible_syllables": eligible_syllables,
        "candidate_syllables": candidate_syllables,
        "candidate_output_availability_rate": (
            candidate_syllables / eligible_syllables if eligible_syllables else 1.0
        ),
        "fallback_syllables": len(fallback_indices),
        "fallback_coverage_rate": (
            len(fallback_indices) / eligible_syllables if eligible_syllables else 0.0
        ),
        "accuracy_claim": False,
        "interpretation": "candidate availability is not source-resolved pronunciation accuracy",
    }
    return {
        "input":text,
        "source_adjudication_registry":registry_metadata(),
        "source_adjudications":source_adjudications_for_input(text),
        "surface_hangul":surface_hangul,
        "surface_syllables":[x.to_dict() for x in items],
        "rules":all_traces,
        "ipa":ipa,
        "extended_ipa":extended_ipa,
        "morphology_mode":morphology_mode,
        "lexical_policy":"research-overlays-included" if include_research_lexical else "research-overlays-excluded",
        "surface_status":"rule-and-lexicon-derived-research-analysis",
        "pronunciation_status": pronunciation_status,
        # Keep diagnostic IPA inspectable for research, but make its acceptance
        # status explicit at the same API level as the IPA value. Downstream
        # callers must not infer that a syntactically valid IPA string is
        # approved when a morphophonological context remains unresolved.
        "ipa_status":ipa_status,
        "ipa_is_diagnostic_only":ipa_is_diagnostic_only,
        "ipa_status_reason":ipa_status_reason,
        "unresolved_contexts": remaining_unresolved_contexts,
        "fallback_contexts": soft_fallback_contexts,
        "candidate_output": candidate_output,
        "ipa_mode": (
            "native-soft" if ipa_level == "broad" and morphology_mode == "soft"
            else "narrow-soft" if ipa_level == "narrow" and morphology_mode == "soft"
            else f"{ipa_level}-{morphology_mode}"
        ),
    }

def transliterate_korean(text,*,rule_ids=None,boundary_mode="same_word",ipa_level="broad",target_adapter=None,n_insertion_licensed=False,rule_licenses=None,morphology_mode="strict",require_adjudicated_ipa_profile=False,include_research_target_candidate=False):
    if not isinstance(require_adjudicated_ipa_profile, bool):
        raise TypeError("require_adjudicated_ipa_profile must be a bool")
    if not isinstance(include_research_target_candidate, bool):
        raise TypeError("include_research_target_candidate must be a bool")
    if require_adjudicated_ipa_profile and include_research_target_candidate:
        raise ValueError("choose either accepted-profile gating or research target candidates, not both")
    surface=phoneticize_korean(text,rule_ids=rule_ids,boundary_mode=boundary_mode,ipa_level=ipa_level,n_insertion_licensed=n_insertion_licensed,rule_licenses=rule_licenses,morphology_mode=morphology_mode)
    source_ipa=surface["ipa"]["ipa"]
    target_inventory_analysis,selected,inventory_diagnostic=_target_inventory_diagnostic(source_ipa,target_adapter)

    if surface["pronunciation_status"] == "unresolved":
        target_mapping={
            "ipa":source_ipa,"status":"unresolved_due_to_ambiguous_korean_phonology",
            "reason":"unresolved_korean_phonology","ukrainian_orthography":None,
            "segments":[],"ignored_source_markers":[],
        }
    elif surface["pronunciation_status"] == "heuristic" and morphology_mode == "soft" and surface.get("fallback_contexts"):
        target_mapping = dict(render_ipa_sequence_to_ukrainian(source_ipa))
        candidate = target_mapping.get("ukrainian_orthography") or target_mapping.get("candidate_orthography")
        target_mapping["candidate_orthography"] = candidate
        target_mapping["candidate_status"] = "soft-low-confidence" if candidate else None
        target_mapping["ukrainian_orthography"] = None
        target_mapping["status"] = "unavailable"
        target_mapping["reason"] = "soft_low_confidence_ipa_not_accepted"
    elif surface["ipa_is_diagnostic_only"]:
        target_mapping={
            "ipa":source_ipa,"status":"unavailable",
            "reason":"diagnostic_ipa_not_accepted","ukrainian_orthography":None,
            "segments":[],"ignored_source_markers":[],
        }
    elif require_adjudicated_ipa_profile:
        target_mapping=render_profiled_ipa_to_ukrainian(text, surface["ipa"])
    elif include_research_target_candidate:
        target_mapping=render_research_profile_candidate(text, surface["ipa"])
    elif surface["ipa"].get("transcription_profile", {}).get("target_compatible") is True:
        # Narrow v36 is approved for the selected IPA inventory under the
        # project's internal correspondence criteria. Its source profile
        # remains partial; provisional mappings and unresolved IPA still fail closed.
        target_mapping=render_profiled_ipa_to_ukrainian(
            text, surface["ipa"], allow_project_approved_partial=True
        )
    elif surface["ipa"].get("transcription_profile", {}).get("target_compatible") is False:
        target_mapping={
            "ipa":source_ipa,"status":"unavailable",
            "reason":"narrow_ipa_profile_not_target_compatible","ukrainian_orthography":None,
            "segments":[],"ignored_source_markers":[],
        }
    else:
        # Use the strict default: provisional target mappings are candidates,
        # never the accepted Ukrainian orthographic result.
        target_mapping=render_ipa_sequence_to_ukrainian(source_ipa)

    orthographic=target_mapping.get("ukrainian_orthography")
    lexical=LEXICAL_PRONUNCIATIONS.get(text)
    lexical_reference="".join(lexical["target_syllables"].split("|")) if lexical and lexical.get("target_syllables") else None
    lexical_reference_status=lexical.get("target_status","model-selected") if lexical is not None else None
    # A provisional lexical target is a review reference, never an accepted
    # output merely because its IPA segments happen to have model-selected mappings.
    if lexical_reference_status == "provisional":
        target_mapping = dict(target_mapping)
        if orthographic is not None:
            target_mapping["candidate_orthography"] = orthographic
            target_mapping["candidate_status"] = "provisional"
            target_mapping["ukrainian_orthography"] = None
            target_mapping["status"] = "unavailable"
            orthographic = None
        if target_mapping.get("candidate_orthography") is not None:
            target_mapping["candidate_status"] = "provisional"
            target_mapping["reason"] = "lexical_target_reference_provisional"
    if lexical_reference is None:
        lexical_comparison="no_lexical_reference"
    elif orthographic is None:
        lexical_comparison="unavailable_without_ipa_target"
    else:
        lexical_comparison="matches_reference" if orthographic==lexical_reference else "differs_from_reference"

    target_status=(
        "unresolved" if surface["pronunciation_status"] == "unresolved"
        else "provisional" if surface["pronunciation_status"] == "heuristic" and morphology_mode == "soft"
        else "unresolved" if surface["ipa_is_diagnostic_only"]
        else target_mapping.get("status","unavailable")
    )
    target_unavailable_reason=target_mapping.get("reason") if orthographic is None else None
    target_unavailable_segments=[]
    if target_unavailable_reason=="unmapped_ipa_sequence":
        target_unavailable_segments=[{
            "source_ipa":target_mapping.get("unmapped_fragment"),
            "reason":"unmapped_ipa_sequence",
            "offset":target_mapping.get("unmapped_offset"),
        }]
    selection_status=(
        "unresolved_due_to_ambiguous_korean_phonology"
        if surface["pronunciation_status"]=="unresolved"
        else "soft_low_confidence_ipa_candidate_only"
        if surface["pronunciation_status"]=="heuristic" and morphology_mode=="soft"
        else "diagnostic_ipa_not_accepted"
        if target_unavailable_reason=="diagnostic_ipa_not_accepted"
        else "source IPA → Korean-specific licensed correspondence → Ukrainian practical orthography"
        if orthographic is not None
        else f"Ukrainian target unavailable: {target_unavailable_reason}"
    )
    target_inventory_status = inventory_diagnostic.get("adapter_status")
    if not target_inventory_status:
        for segment in target_inventory_analysis.get("segments", []):
            target_result = segment.get("target", {})
            if isinstance(target_result, dict) and target_result.get("adapter"):
                target_inventory_status = target_result["adapter"]
                break

    return {
        "input":text,
        "source_adjudication_registry":surface["source_adjudication_registry"],
        "source_adjudications":surface["source_adjudications"],
        "orthography":analyze_korean(text),
        "phonology":phonologize_korean(text),
        "phonetics":surface,
        "ipa":surface["ipa"],
        "ipa_level":ipa_level,
        "ipa_mode":surface.get("ipa_mode"),
        "candidate_output":surface.get("candidate_output"),
        "fallback_contexts":surface.get("fallback_contexts", []),
        "ipa_status":surface["ipa_status"],
        "ipa_is_diagnostic_only":surface["ipa_is_diagnostic_only"],
        "ipa_status_reason":surface["ipa_status_reason"],
        "target_analysis":target_mapping,
        "target_inventory_analysis":target_inventory_analysis,
        "target_inventory_diagnostic":inventory_diagnostic,
        "target_inventory_status":target_inventory_status,
        "candidates":[g["target"]["candidates"] for g in target_inventory_analysis.get("segments", [])],
        "selected_candidate":selected,
        "selected_candidate_is_output_source":False,
        "ukrainian_orthography":orthographic,
        "candidate_orthography":target_mapping.get("candidate_orthography"),
        "candidate_status":target_mapping.get("candidate_status"),
        "target_status":target_status,
        "target_unavailable_reason":target_unavailable_reason,
        "target_unavailable_segments":target_unavailable_segments,
        "lexical_target_reference":lexical_reference,
        "lexical_target_reference_status":lexical_reference_status,
        "lexical_target_comparison":lexical_comparison,
        "score_type":"explicit_correspondence_not_probability",
        "target_inventory_score_type":"heuristic_cost",
        "confidence":None,
        "selection_status":selection_status,
        "sources":["S001","S003","S004","S005"],
        "analysis_status":"research-prototype",
        "morphology_mode":morphology_mode,
    }
