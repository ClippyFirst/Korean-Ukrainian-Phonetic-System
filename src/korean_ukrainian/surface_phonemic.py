"""Ordered, source-traceable Korean surface-phonemic transducer.

This module reuses the repository's normative NIKL rule engine. It deliberately
does not apply broad/narrow allophonic rendering and never treats unreviewed
analyzer consensus as an approved rule license.
"""
from __future__ import annotations

from collections import defaultdict
from dataclasses import replace
from typing import Any, Sequence

from .hangul import decompose_hangul
from .phonemic_ir import (
    PhonemeSegment,
    PhonemicAnalysis,
    SEGMENT_PROVENANCE,
    UNDERLYING_PROFILE_ID,
    build_underlying_phonemic_analysis,
)
from .phonemic_morphology import MorphologyAnalysis, analyze_phonemic_morphemes
from .ipa import _NIKL_LEXICAL_LONG_VOWEL_FORMS, _word_form_at
from .phonology import (
    CONSONANT_PHONEMES,
    L_JAMO,
    T_JAMO,
    V_JAMO,
    VOWEL_IPA,
    parse_syllables,
    split_coda,
)
from .rules import FINAL_REPRESENTATIVE, apply_ordered_rules

SURFACE_PHONEMIC_PROFILE_ID = "korean-surface-phonemic-ipa-v1"
SURFACE_SEGMENT_PROVENANCE = "ordered-nikl-rule-transducer-v1"


# Exact source-attested lexical quantity. These are closed word-form licenses;
# length is never inferred from vowel identity or from the R007 environment.
_NIKL_LEXICAL_PHONEMIC_LENGTH = {
    "유사성": {
        "syllable_index": 0,
        "source_ref": "NIKL-BASIC-DICTIONARY-70710",
    },
    "미닫이": {
        "syllable_index": 0,
        "source_ref": "NIKL-ONLINE-QNA-313717",
    },
}


def _apply_lexical_phonemic_features(text: str, segments):
    license = _NIKL_LEXICAL_PHONEMIC_LENGTH.get(text)
    if license is None:
        return tuple(segments)
    output = []
    applied = False
    for segment in segments:
        if (
            not applied
            and segment.role == "nucleus"
            and segment.syllable_index == license["syllable_index"]
        ):
            features = dict(segment.features)
            features.update({
                "length": "long",
                "length_source": license["source_ref"],
            })
            symbol = segment.symbol
            output.append(replace(
                segment,
                symbol=symbol,
                features=features,
                provenance="nikl-normative-phonemic-length-v1",
            ))
            applied = True
        else:
            output.append(segment)
    if not applied:
        raise ValueError("lexical phonemic length license did not align to a nucleus")
    return tuple(output)


def _source_positions(text: str) -> list[int]:
    return [index for index, char in enumerate(text) if "가" <= char <= "힣"]


def _surface_segments(items, source_positions: Sequence[int]) -> tuple[PhonemeSegment, ...]:
    segments: list[PhonemeSegment] = []
    original = []
    for item, source_index in zip(items, source_positions):
        decomposition = decompose_hangul(item.text)
        original.append({
            "onset": L_JAMO[decomposition["L"]],
            "nucleus": V_JAMO[decomposition["V"]],
            "coda": T_JAMO[decomposition["T"]],
            "span": (source_index, source_index + 1),
        })

    for index, item in enumerate(items):
        origin = original[index]
        if item.onset != "ㅇ":
            if item.onset_from_coda and index > 0:
                source_jamo = original[index - 1]["coda"]
                source_span = original[index - 1]["span"]
                source_components = split_coda(source_jamo)
                provenance = SURFACE_SEGMENT_PROVENANCE
            else:
                source_jamo = origin["onset"]
                source_span = origin["span"]
                source_components = ()
                provenance = (
                    SEGMENT_PROVENANCE
                    if item.onset == origin["onset"]
                    else SURFACE_SEGMENT_PROVENANCE
                )
            onset_features = {"segment_class": "consonant", "syllable_role": "onset"}
            if item.onset_from_coda and source_components:
                onset_features["source_component_jamo"] = source_components[-1]
            symbol = CONSONANT_PHONEMES[item.onset].strip("/")
            segments.append(PhonemeSegment(
                segment_id=f"s{item.index}:onset",
                symbol=symbol,
                phoneme_id=f"ko.consonant.{item.onset}",
                features=onset_features,
                source_jamo=source_jamo,
                source_span=source_span,
                syllable_index=item.index,
                role="onset",
                provenance=provenance,
            ))

        vowel_candidates = tuple(VOWEL_IPA[item.nucleus])
        lexical_long_vowel = _NIKL_LEXICAL_LONG_VOWEL_FORMS.get(_word_form_at(items, index)) == item.text
        vowel_features = {"segment_class": "vowel", "syllable_role": "nucleus"}
        if lexical_long_vowel:
            vowel_features["length"] = "long"
        segments.append(PhonemeSegment(
            segment_id=f"s{item.index}:nucleus",
            symbol=vowel_candidates[0] if len(vowel_candidates) == 1 else None,
            phoneme_id=f"ko.vowel.{item.nucleus}",
            features=vowel_features,
            source_jamo=origin["nucleus"],
            source_span=origin["span"],
            syllable_index=item.index,
            role="nucleus",
            provenance=(
                SEGMENT_PROVENANCE
                if item.nucleus == origin["nucleus"]
                else SURFACE_SEGMENT_PROVENANCE
            ),
            alternatives=vowel_candidates if len(vowel_candidates) > 1 else (),
        ))

        coda_components = split_coda(item.coda)
        original_coda_components = split_coda(origin["coda"]) if origin["coda"] else ()
        next_is_resyllabified = (
            index + 1 < len(items) and items[index + 1].onset_from_coda
        )
        for component_index, coda_jamo in enumerate(coda_components):
            coda_features = {"segment_class": "consonant", "syllable_role": "coda"}
            if item.coda == origin["coda"] and len(original_coda_components) > 1:
                coda_features["source_component_jamo"] = coda_jamo
            elif next_is_resyllabified and len(original_coda_components) > 1 and component_index == 0:
                coda_features["source_component_jamo"] = original_coda_components[0]
            segments.append(PhonemeSegment(
                segment_id=f"s{item.index}:coda:{component_index}",
                symbol=CONSONANT_PHONEMES[coda_jamo].strip("/"),
                phoneme_id=f"ko.consonant.{coda_jamo}",
                features=coda_features,
                source_jamo=origin["coda"] or coda_jamo,
                source_span=origin["span"],
                syllable_index=item.index,
                role="coda",
                provenance=(
                    SEGMENT_PROVENANCE
                    if item.coda == origin["coda"]
                    else SURFACE_SEGMENT_PROVENANCE
                ),
            ))
    return tuple(segments)


def _unresolved_rule_contexts(trace_dicts, final_items) -> tuple[dict[str, Any], ...]:
    """Distinguish real unresolved contexts from rules disabled globally.

    Several existing rule passes report conditional-disabled when their
    inventory has no licenses, even if their trigger is absent. Reuse the
    pipeline's established context filter for R002/R003/R004/R007/R008/R013,
    then add the remaining exact-morphology rule families here.
    """
    from .pipeline import _unlicensed_ambiguous_pronunciation_contexts

    findings = list(_unlicensed_ambiguous_pronunciation_contexts(
        trace_dicts, final_items, lexicon={}
    ))
    plain = {"ㄱ", "ㄷ", "ㅅ", "ㅈ"}
    for trace in trace_dicts:
        if trace.get("status") not in {"conditional-disabled", "partially-conditional"}:
            continue
        rule_id = trace.get("rule_id")
        if rule_id not in {"R009", "R010", "R011", "R012", "R014", "R015", "R016"}:
            continue
        before = trace.get("before") or []
        for index in range(len(before) - 1):
            left, right = before[index], before[index + 1]
            if left.get("boundary_after") == "word":
                continue
            if index + 1 >= len(final_items) or final_items[index + 1].onset != right.get("onset"):
                continue
            coda = left.get("coda", "")
            onset = right.get("onset", "")
            nucleus = right.get("nucleus", "")
            candidate = False
            reason = ""
            if rule_id == "R009":
                candidate = bool(coda) and onset == "ㅇ" and nucleus in {"ㅣ", "ㅑ", "ㅕ", "ㅛ", "ㅠ", "ㅖ", "ㅒ"}
                reason = "n-insertion before a glide requires a licensed lexical/phrase context"
            elif rule_id == "R010":
                representative = FINAL_REPRESENTATIVE.get(coda, coda)
                candidate = representative in {"ㄴ", "ㅁ"} and onset in plain
                reason = "stem nasal-coda fortition requires an adjudicated stem-ending boundary"
            elif rule_id == "R011":
                candidate = coda in {"ㄼ", "ㄾ"} and onset in plain
                reason = "ㄼ/ㄾ stem fortition requires an adjudicated stem-ending boundary"
            elif rule_id == "R012":
                candidate = coda == "ㄹ" and onset in {"ㄷ", "ㅅ", "ㅈ"}
                reason = "ㄹ-triggered Sino-Korean fortition requires a licensed lexical boundary"
            elif rule_id == "R014":
                candidate = bool(coda) and onset in plain
                reason = "compound fortition requires an adjudicated compound boundary"
            elif rule_id == "R015":
                candidate = coda == "ㅅ" and (
                    onset in plain or onset in {"ㄴ", "ㅁ"} or (onset == "ㅇ" and nucleus == "ㅣ")
                )
                reason = "saisiot alternation requires an exact lexical compound license"
            elif rule_id == "R016":
                candidate = coda == "ㄺ" and onset == "ㄱ"
                reason = "ㄺ-before-ㄱ behavior requires an adjudicated verb-stem analysis"
            if candidate:
                findings.append({
                    "rule_id": rule_id,
                    "input_span": left.get("text", "") + right.get("text", ""),
                    "pair": f"{left.get('text', '')}>{right.get('text', '')}",
                    "reason": reason,
                    "source": trace.get("source"),
                    "status": "unresolved-no-approved-license",
                })
    return tuple(findings)


def surface_phonemicize(
    text: str,
    *,
    morphology: MorphologyAnalysis | None = None,
    rule_ids: Sequence[str] | None = None,
) -> PhonemicAnalysis:
    """Apply ordered, licensed surface rules and retain the underlying layer."""
    underlying = build_underlying_phonemic_analysis(text)
    items = parse_syllables(text)
    positions = _source_positions(text)
    if len(items) != len(positions):
        raise ValueError("Hangul source alignment failed")

    morphology_result = morphology or analyze_phonemic_morphemes(text)
    if morphology_result.text != text:
        raise ValueError("morphology analysis does not match exact input text")

    # Only adjudicated licenses may enter the normative transducer. The current
    # analyzer adapter deliberately returns no approved licenses.
    approved_licenses = tuple(getattr(morphology_result, "approved_licenses", ()))
    items, traces = apply_ordered_rules(
        items,
        rule_ids,
        boundary_mode="same_word",
        rule_licenses=approved_licenses,
        morphology_mode="strict",
    )
    trace_dicts = tuple(trace.to_dict() for trace in traces)
    segments = _apply_lexical_phonemic_features(text, _surface_segments(items, positions))
    underlying_segments = _apply_lexical_phonemic_features(text, underlying.underlying_segments)

    unresolved_reasons = _unresolved_rule_contexts(trace_dicts, items)
    ambiguous_segments = any(segment.symbol is None for segment in segments)
    status = (
        "unresolved" if unresolved_reasons
        else "ambiguous" if ambiguous_segments
        else "resolved"
    )
    return PhonemicAnalysis(
        input_text=text,
        underlying_segments=underlying_segments,
        surface_segments=segments,
        morpheme_spans=tuple(getattr(morphology_result, "morpheme_spans", ())),
        hypotheses=(),
        word_boundaries=underlying.word_boundaries,
        status=status,
        profile_id=SURFACE_PHONEMIC_PROFILE_ID,
        rule_trace=trace_dicts,
        unresolved_reasons=unresolved_reasons,
        morphology_status=morphology_result.status,
        morphology_hypotheses=tuple(morphology_result.hypotheses),
        morphology_candidate_licenses=tuple(morphology_result.candidate_licenses),
        morphology_approved_licenses=tuple(morphology_result.approved_licenses),
    )


def render_surface_phonemic_ipa(analysis: PhonemicAnalysis) -> str:
    """Render only a resolved one-result phonemic analysis."""
    if analysis.status != "resolved":
        raise ValueError(f"surface phonemic result is not resolved: {analysis.status}")
    if any(segment.symbol is None for segment in analysis.surface_segments):
        raise ValueError("surface phonemic result contains ambiguous segments")

    grouped: dict[int, list[str]] = defaultdict(list)
    for segment in analysis.surface_segments:
        if segment.symbol is None:
            raise ValueError("ambiguous segment cannot be rendered as one IPA result")
        grouped[segment.syllable_index].append(segment.symbol)

    word_boundaries = set(analysis.word_boundaries)
    output: list[str] = []
    previous_index: int | None = None
    for syllable_index in sorted(grouped):
        if previous_index is not None:
            output.append(" " if syllable_index in word_boundaries else ".")
        rendered_segments = []
        for segment in (item for item in analysis.surface_segments if item.syllable_index == syllable_index):
            symbol = segment.symbol or ""
            if segment.role == "nucleus" and segment.features.get("length") == "long":
                symbol += "ː"
            rendered_segments.append(symbol)
        output.append("".join(rendered_segments))
        previous_index = syllable_index
    return "".join(output)
