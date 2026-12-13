"""IPA feature analysis and Ukrainian target-candidate diagnostics.

This module owns segment-level IPA feature extraction, candidate ranking,
and the IPA-to-Ukrainian analysis/reporting helpers. The public pipeline
re-exports these names for backward compatibility.
"""
from __future__ import annotations

from .ukrainian_adapter import UkrainianTargetAdapter
from .ipa_target_renderer import render_ipa_sequence_to_ukrainian

DEFAULT_WEIGHTS={"consonantal":2.0,"sonorant":1.5,"syllabic":1.0,"voice":1.0,"continuant":1.5,"nasal":1.5,"lateral":1.0,"rhotic":1.0,"labial":1.5,"coronal":1.5,"dorsal":1.5,"palatal":2.0,"palatalized":1.5,"affricate":1.5,"aspirated":0.5,"long":0.5}

def _feature_vector_for_ipa(ipa:str)->dict:
    if ipa=="g": ipa="ɡ"
    consonants={"p":("0","0","1","0","0","0","0","0"),"p͈":("0","0","1","0","0","0","0","0"),"pʰ":("0","0","1","0","0","0","0","1"),"t":("0","1","0","0","0","0","0","0"),"t͈":("0","1","0","0","0","0","0","0"),"tʰ":("0","1","0","0","0","0","0","1"),"k":("0","0","0","1","0","0","0","0"),"k͈":("0","0","0","1","0","0","0","0"),"kʰ":("0","0","0","1","0","0","0","1"),"tɕ":("0","1","0","0","0","1","0","0"),"tɕ͈":("0","1","0","0","0","1","0","0"),"tɕʰ":("0","1","0","0","0","1","0","1"),"dʑ":("0","1","0","0","0","0","0","0"),"s":("0","1","0","0","1","0","0","0"),"ɕ":("0","1","0","0","1","0","0","0"),"s͈":("0","1","0","0","1","0","0","0"),"ɕ͈":("0","1","0","0","1","0","0","0"),"m":("1","0","1","0","0","1","0","0"),"n":("1","1","0","0","0","1","0","0"),"ŋ":("1","0","0","1","0","1","0","0"),"ɾ":("1","1","0","0","1","0","1","0"),"l":("1","1","0","0","1","0","0","0"),"h":("0","0","0","0","1","0","0","0"),"ɡ":("0","0","0","1","0","0","0","0"),"b":("0","0","1","0","0","0","0","0"),"d":("0","1","0","0","0","0","0","0"),"ɲ":("1","1","0","0","0","1","0","0")}
    if ipa in consonants:
        son,cor,lab,dor,cont,nas,rho,asp=consonants[ipa]
        return {"consonantal":"1","fortis":"1" if "͈" in ipa else "0","sonorant":son,"syllabic":"0","voice":"1" if ipa in {"m","n","ŋ","ɲ","ɾ","l","dʑ","ɡ","b","d"} else "0","continuant":cont,"nasal":nas,"lateral":"1" if ipa=="l" else "0","rhotic":rho,"labial":lab,"coronal":cor,"dorsal":dor,"palatal":"1" if ipa.startswith("tɕ") or ipa.startswith("ɕ") or ipa in {"dʑ","ɲ"} else "0","palatalized":"1" if ipa.startswith("ɕ") else "0","affricate":"1" if ipa.startswith("tɕ") or ipa=="dʑ" else "0","aspirated":asp}
    vowels={"i":("close","front","0"),"ɛ":("open-mid","front","0"),"a":("open","central","0"),"ʌ":("open-mid","back","0"),"o":("close-mid","back","1"),"u":("close","back","1"),"ɯ":("close","back","0"),"e":("close-mid","front","0"),"ø":("close-mid","front","1"),"y":("close","front","1")}
    if ipa in vowels:
        h,b,r=vowels[ipa]
        return {"consonantal":"0","fortis":"0","sonorant":"0","syllabic":"1","voice":"na","continuant":"0","nasal":"0","lateral":"0","rhotic":"0","labial":"0","coronal":"0","dorsal":"0","palatal":"0","palatalized":"0","affricate":"0","aspirated":"0","height":h,"backness":b,"rounded":r}
    if ipa=="j": return {"consonantal":"1","fortis":"0","sonorant":"1","syllabic":"0","voice":"1","continuant":"1","nasal":"0","lateral":"0","rhotic":"0","labial":"0","coronal":"0","dorsal":"0","palatal":"1","palatalized":"0","affricate":"0","aspirated":"0"}
    if ipa=="w": return {"consonantal":"1","fortis":"0","sonorant":"1","syllabic":"0","voice":"1","continuant":"1","nasal":"0","lateral":"0","rhotic":"0","labial":"1","coronal":"0","dorsal":"0","palatal":"0","palatalized":"0","affricate":"0","aspirated":"0"}
    if ipa=="ɰ": return {"consonantal":"1","fortis":"0","sonorant":"1","syllabic":"0","voice":"1","continuant":"1","nasal":"0","lateral":"0","rhotic":"0","labial":"0","coronal":"0","dorsal":"1","palatal":"0","palatalized":"0","affricate":"0","aspirated":"0"}
    return {}

def source_features_for_ipa(ipa:str)->dict: return _feature_vector_for_ipa(ipa)

_IPA_SEGMENT_INVENTORY=("tɕ͈","tɕʰ","tɕ","dʑ","ɕ͈","ɕ","s͈","pʰ","tʰ","kʰ","p͈","t͈","k͈","ɡ","g","ɾ","ŋ","ɲ","ɯ","ʌ","ɛ","ø","ɰ","j","w","p","t","k","b","d","m","n","s","h","a","e","o","u","i","l","y")
_IPA_VOWEL_TOKENS={"a","e","i","o","u","y","ɯ","ʌ","ɛ","ø"}

def tokenize_ipa_with_modifiers(ipa:str)->list[dict]:
    """Tokenize IPA while preserving boundaries and modifier metadata.

    The compatibility tokenizer exposes only segment strings, but the research
    adapter retains source syllable/word indices and the boundary before each
    segment. Length is analysis metadata, not a Ukrainian grapheme. Unsupported
    modifiers and invalid modifier placement fail closed.
    """
    tokens=[]; i=0; syllable_start=0
    syllable_index=0; word_index=0; pending_boundary="start"
    last_boundary_token_count=-1
    while i<len(ipa):
        char=ipa[i]
        if char==".":
            if tokens and last_boundary_token_count!=len(tokens):
                syllable_index+=1
                last_boundary_token_count=len(tokens)
            if pending_boundary!="word":
                pending_boundary="syllable"
            syllable_start=len(tokens)
            i+=1
            continue
        if char=="#" or char.isspace():
            if tokens:
                if last_boundary_token_count!=len(tokens):
                    syllable_index+=1
                    word_index+=1
                    last_boundary_token_count=len(tokens)
                elif pending_boundary!="word":
                    word_index+=1
            pending_boundary="word"
            syllable_start=len(tokens)
            i+=1
            continue
        if char=="ː":
            # Some lexical rows place the length mark after the coda (e.g.
            # anː), although length belongs to the vowel nucleus. Associate
            # it with the last supported vowel in this syllable, not blindly
            # with the immediately preceding segment.
            vowel=next((token for token in reversed(tokens[syllable_start:])
                        if token["segment"] in _IPA_VOWEL_TOKENS),None)
            if vowel is None:
                raise ValueError(f"IPA length mark at index {i} has no supported vowel in its syllable")
            if vowel["long"]:
                raise ValueError(f"duplicate IPA length mark at index {i} in the same syllable")
            vowel["long"]=True
            i+=1
            continue
        if char=="̚":
            # A combining diacritic belongs to the immediately preceding stop
            # in the same syllable; never attach it across a syllable boundary
            # or to a vowel/sonorant just because a token exists globally.
            if len(tokens)<=syllable_start:
                raise ValueError(f"IPA unreleased-stop diacritic at index {i} has no preceding segment in its syllable")
            previous=tokens[-1]
            stop_segments={"p","p͈","pʰ","b","t","t͈","tʰ","d","k","k͈","kʰ","ɡ"}
            if previous["segment"] not in stop_segments:
                raise ValueError(f"IPA unreleased-stop diacritic at index {i} follows non-stop segment {previous['segment']!r}")
            if previous["unreleased"]:
                raise ValueError(f"duplicate IPA unreleased-stop diacritic at index {i}")
            previous["unreleased"]=True
            i+=1
            continue
        match=next((x for x in _IPA_SEGMENT_INVENTORY if ipa.startswith(x,i)),None)
        if match is None:
            raise ValueError(f"unsupported IPA segment or modifier at index {i}: {ipa[i]!r}")
        tokens.append({
            "segment":"ɡ" if match=="g" else match,
            "long":False,
            "unreleased":False,
            "syllable_index":syllable_index,
            "word_index":word_index,
            "boundary_before":pending_boundary,
        })
        pending_boundary="within"
        i+=len(match)
    return tokens

def tokenize_ipa(ipa:str)->list[str]:
    """Return segment tokens for compatibility; use the metadata API for audits."""
    return [item["segment"] for item in tokenize_ipa_with_modifiers(ipa)]

def map_ipa_to_ukrainian(ipa,target_adapter=None,source_features=None,weights=None):
    """Return optional UPI candidate analysis for IPA; this does not render output."""
    # This public boundary can be called without Korean orthographic input.
    # Validate before loading the optional target inventory so invalid/empty
    # IPA cannot look like a successful zero-segment analysis.
    if not isinstance(ipa,str):
        raise TypeError("IPA input must be a string")
    tokens=tokenize_ipa_with_modifiers(ipa)
    if not tokens:
        raise ValueError("IPA input must contain at least one supported segment")
    adapter=target_adapter if isinstance(target_adapter,UkrainianTargetAdapter) else UkrainianTargetAdapter()
    weights=weights or DEFAULT_WEIGHTS
    grouped=[]
    for index,item in enumerate(tokens):
        segment=item["segment"]
        features=source_features if source_features and len(tokens)==1 else source_features_for_ipa(segment)
        grouped.append({
            "source_ipa":segment,
            "source_features":features,
            "source_length":"long" if item["long"] else "unspecified",
            "source_diacritics":{"unreleased":item["unreleased"]},
            "source_syllable_index":item["syllable_index"],
            "source_word_index":item["word_index"],
            "source_boundary_before":item["boundary_before"],
            "length_adaptation_status":"preserved-in-analysis-not-rendered" if item["long"] else "not-marked",
            "target":adapter.candidates(features,weights,source_ipa=segment)
        })
    return {"ipa":ipa,"segments":grouped,"status":"segmentwise-candidate-analysis"}

def rank_ukrainian_candidates(candidates):
    return sorted(candidates,key=lambda x:(x.get("score",float("inf")),x.get("candidate_id","")))

def _select_target(target):
    """Select an inventory candidate for diagnostics; not the production output renderer."""
    # Empty IPA is not a successful zero-segment transcription. Fail closed so
    # blank input cannot be reported as a selected Ukrainian target.
    if not target.get("segments"):
        return None
    selected=[]
    for segment in target["segments"]:
        candidates=segment["target"].get("candidates",[])
        # A feature-near target phoneme is not a licensed correspondence by itself.
        # Require an explicit IPA-to-target mapping and a renderable Ukrainian
        # grapheme; otherwise this segment remains unresolved instead of guessing.
        licensed=[candidate for candidate in candidates
                  if candidate.get("mapping_id") and candidate.get("grapheme")]
        if not licensed: return None
        chosen=dict(licensed[0])
        # Carry source provenance through candidate selection so the final
        # orthographic renderer can preserve word boundaries without inventing
        # a Ukrainian grapheme for a Korean syllable boundary.
        for key in ("source_ipa","source_features","source_length","source_diacritics",
                    "source_syllable_index","source_word_index","source_boundary_before"):
            chosen[key]=segment.get(key)
        selected.append(chosen)
    return {"segments":selected,"score_type":"heuristic_cost","status":"top_ranked_segmentwise"}


def _target_unavailable_reason(target):
    """Explain target abstention at the smallest inspectable IPA-segment boundary."""
    segments = target.get("segments", [])
    if not segments:
        return "no_target_segments", None, []

    first_target = segments[0].get("target", {})
    adapter_status = first_target.get("adapter", {}) if isinstance(first_target, dict) else {}
    if not adapter_status.get("available", False):
        return "target_inventory_unavailable", adapter_status or None, []
    error = str(adapter_status.get("error") or "")
    if error.startswith("mapping export unavailable:"):
        return "target_mapping_export_unavailable", adapter_status, []

    segment_reasons = []
    for segment in segments:
        target_result = segment.get("target", {})
        candidates = target_result.get("candidates", []) if isinstance(target_result, dict) else []
        licensed = [
            candidate for candidate in candidates
            if candidate.get("mapping_id") and candidate.get("grapheme")
        ]
        if licensed:
            continue
        if not candidates:
            reason = "no_target_candidates"
        elif any(candidate.get("mapping_id") and not candidate.get("grapheme")
                 for candidate in candidates):
            reason = "licensed_mapping_missing_grapheme"
        elif any(candidate.get("grapheme") and not candidate.get("mapping_id")
                 for candidate in candidates):
            reason = "grapheme_without_licensed_mapping"
        else:
            reason = "no_licensed_ipa_to_ukrainian_mapping"
        segment_reasons.append({
            "source_ipa": segment.get("source_ipa"),
            "reason": reason,
        })

    if not segment_reasons:
        # Defensive fallback: _select_target() and this diagnostic helper should
        # agree. Keep abstaining rather than inventing a target if they diverge.
        return "target_selection_inconsistent", adapter_status, []
    reasons = sorted({item["reason"] for item in segment_reasons})
    reason = reasons[0] if len(reasons) == 1 else "multiple_target_blockers"
    return reason, adapter_status, segment_reasons


def _target_inventory_diagnostic(ipa, target_adapter=None):
    """Keep UPI candidate analysis inspectable, but never use it as output authority."""
    try:
        target = map_ipa_to_ukrainian(ipa, target_adapter)
        selected = _select_target(target)
        if selected:
            reason, adapter_status, segment_reasons = None, None, []
            status = "selected"
        else:
            reason, adapter_status, segment_reasons = _target_unavailable_reason(target)
            status = "unavailable"
        return target, selected, {
            "status": status,
            "reason": reason,
            "adapter_status": adapter_status,
            "segment_reasons": segment_reasons,
        }
    except Exception as exc:
        return {
            "ipa": ipa,
            "segments": [],
            "status": "unavailable",
            "error": str(exc),
        }, None, {
            "status": "unavailable",
            "reason": "target_inventory_analysis_failed",
            "error": str(exc),
            "adapter_status": None,
            "segment_reasons": [],
        }


def render_ipa_analysis_to_ukrainian(
    text, word_analyses, *, pronunciation_surface, phonetics, ipa,
    pronunciation_engine, target_adapter=None, morphology_mode="unspecified",
):
    """Render Ukrainian practical orthography from IPA using local licensed correspondences.

    UPI remains the external source for Ukrainian phoneme/features/grapheme
    candidate analysis. Korean-specific source-to-target correspondence policy
    is owned downstream in canonical_correspondence.csv and explicit IPA
    sequence overrides. UPI availability is reported separately and cannot
    silently suppress or fabricate the actual IPA-derived output.
    """
    import re

    surface_tokens = re.findall(r"[가-힣]+|[^가-힣]+", pronunciation_surface)
    output_parts = []
    candidate_output_parts = []
    all_candidates_available = True
    targets = []
    inventory_analyses = []
    unavailable_reasons = set()
    all_mapped = True
    word_index = 0
    output_statuses = []
    adapter = target_adapter if isinstance(target_adapter, UkrainianTargetAdapter) else UkrainianTargetAdapter()
    try:
        inventory_status = adapter.status()
    except Exception as exc:
        inventory_status = {
            "available": False,
            "package": getattr(adapter, "package_name", None),
            "version": getattr(adapter, "version", None),
            "error": f"optional target-inventory diagnostics failed: {type(exc).__name__}: {exc}",
        }
    ipa_diagnostic_only = bool(
        (isinstance(ipa, dict) and ipa.get("is_diagnostic_only"))
        or (isinstance(phonetics, dict) and phonetics.get("ipa_is_diagnostic_only"))
    )

    for token in surface_tokens:
        if not re.fullmatch(r"[가-힣]+", token):
            output_parts.append(token)
            candidate_output_parts.append(token)
            continue

        if word_index >= len(word_analyses):
            all_mapped = False
            unavailable_reasons.add("missing_word_ipa_analysis")
            targets.append({
                "surface_hangul": token,
                "ipa": None,
                "status": "unavailable",
                "reason": "missing_word_ipa_analysis",
                "renderer": "korean_ipa_correspondence",
                "mapping_trace": [],
            })
            word_index += 1
            continue

        word_analysis = word_analyses[word_index]
        word_ipa = word_analysis.get("ipa")
        word_diagnostic_only = bool(
            ipa_diagnostic_only
            or word_analysis.get("is_diagnostic_only")
            or word_analysis.get("status") == "diagnostic_only_unresolved_pronunciation"
        )
        word_index += 1
        if not word_ipa:
            all_mapped = False
            unavailable_reasons.add("empty_word_ipa_analysis")
            targets.append({
                "surface_hangul": token,
                "ipa": word_ipa,
                "status": "unavailable",
                "reason": "empty_word_ipa_analysis",
                "renderer": "korean_ipa_correspondence",
                "mapping_trace": [],
            })
            continue

        inventory_analysis, inventory_selected, inventory_diagnostic = _target_inventory_diagnostic(
            word_ipa, adapter
        )
        inventory_analyses.append({
            "surface_hangul": token,
            "ipa": word_ipa,
            "analysis": inventory_analysis,
            "summary": inventory_diagnostic,
        })

        if word_diagnostic_only:
            local = {
                "ipa": word_ipa,
                "status": "unavailable",
                "reason": "diagnostic_ipa_not_accepted",
                "ukrainian_orthography": None,
                "segments": [],
                "ignored_source_markers": [],
            }
        else:
            try:
                # Production-facing pipeline uses the strict renderer default.
                # A provisional spelling remains candidate-only and cannot become
                # the orthographic result merely because this is a research build.
                local = render_ipa_sequence_to_ukrainian(word_ipa)
            except (TypeError, ValueError) as exc:
                local = {
                    "ipa": word_ipa,
                    "status": "unavailable",
                    "reason": "invalid_ipa_input",
                    "error": str(exc),
                    "ukrainian_orthography": None,
                    "segments": [],
                    "ignored_source_markers": [],
                }

        if local.get("ukrainian_orthography") is None:
            all_mapped = False
            reason = local.get("reason") or "target_mapping_unavailable"
            unavailable_reasons.add(reason)
            candidate = local.get("candidate_orthography")
            if candidate is not None:
                candidate_output_parts.append(candidate)
            else:
                candidate_output_parts.append("")
                all_candidates_available = False
            targets.append({
                "surface_hangul": token,
                "ipa": word_ipa,
                "status": "unavailable",
                "reason": reason,
                "candidate_orthography": candidate,
                "candidate_status": local.get("candidate_status"),
                "renderer": "korean_ipa_correspondence",
                "mapping_trace": local.get("segments", []),
                "unmapped_fragment": local.get("unmapped_fragment"),
                "unmapped_offset": local.get("unmapped_offset"),
                "ignored_source_markers": local.get("ignored_source_markers", []),
                "target_inventory_analysis_status": inventory_diagnostic["status"],
                "target_inventory_unavailable_reason": inventory_diagnostic["reason"],
                "target_inventory_segment_reasons": inventory_diagnostic["segment_reasons"],
                "target_inventory_adapter_status": inventory_diagnostic["adapter_status"],
            })
            continue

        output_parts.append(local["ukrainian_orthography"])
        candidate_output_parts.append(local["ukrainian_orthography"])
        output_statuses.append(local["status"])
        targets.append({
            "surface_hangul": token,
            "ipa": word_ipa,
            "status": local["status"],
            "renderer": local["renderer"],
            "ukrainian_orthography": local["ukrainian_orthography"],
            "mapping_trace": local["segments"],
            "ignored_source_markers": local.get("ignored_source_markers", []),
            "length_adaptation_status": local.get("length_adaptation_status"),
            "target_inventory_analysis_status": inventory_diagnostic["status"],
            "target_inventory_unavailable_reason": inventory_diagnostic["reason"],
            "target_inventory_segment_reasons": inventory_diagnostic["segment_reasons"],
            "target_inventory_adapter_status": inventory_diagnostic["adapter_status"],
            "target_inventory_selected": bool(inventory_selected),
        })

    if word_index != len(word_analyses):
        all_mapped = False
        unavailable_reasons.add("word_ipa_analysis_alignment_mismatch")

    overall_status = (
        "unavailable" if not all_mapped
        else "provisional" if "provisional" in output_statuses
        else "model-selected"
    )
    return {
        "input": text,
        "pronunciation_engine": pronunciation_engine,
        "pronunciation_surface": pronunciation_surface,
        "phonetics": phonetics,
        "ipa": ipa,
        "ipa_status": ipa.get("status") if isinstance(ipa, dict) else None,
        "ipa_is_diagnostic_only": ipa_diagnostic_only,
        "ipa_status_reason": (
            ipa.get("status_reason") if isinstance(ipa, dict) else None
        ) or (phonetics.get("ipa_status_reason") if isinstance(phonetics, dict) else None),
        "target_analysis": targets,
        "target_inventory_analysis": inventory_analyses,
        "target_inventory_status": inventory_status,
        "unavailable_reasons": sorted(unavailable_reasons),
        "ukrainian_orthography": "".join(output_parts) if all_mapped else None,
        "candidate_orthography": "".join(candidate_output_parts) if (not all_mapped and all_candidates_available and any(target.get("candidate_orthography") for target in targets)) else None,
        "candidate_status": "provisional" if any(target.get("candidate_status") == "provisional" for target in targets) else None,
        "target_status": overall_status,
        "score_type": "explicit_correspondence_not_probability",
        "confidence": None,
        "selection_status": (
            "source IPA → Korean-specific licensed correspondence → Ukrainian practical orthography"
            if all_mapped else
            "Ukrainian output withheld because IPA is diagnostic-only, a correspondence is missing, or word alignment failed"
        ),
        "analysis_status": "research-prototype",
        "morphology_mode": morphology_mode,
    }
