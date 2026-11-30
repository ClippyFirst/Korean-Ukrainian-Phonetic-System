"""Ordered, source-traceable Korean surface-phonemic transducer.

This module reuses the repository's normative NIKL rule engine. It deliberately
does not apply broad/narrow allophonic rendering and never treats unreviewed
analyzer consensus as an approved rule license.
"""
from __future__ import annotations

from collections import defaultdict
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
from .phonology import (
    CONSONANT_PHONEMES,
    L_JAMO,
    T_JAMO,
    V_JAMO,
    VOWEL_IPA,
    parse_syllables,
    split_coda,
)
from .rules import apply_ordered_rules

SURFACE_PHONEMIC_PROFILE_ID = "korean-surface-phonemic-ipa-v1"
SURFACE_SEGMENT_PROVENANCE = "ordered-nikl-rule-transducer-v1"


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
                provenance = SURFACE_SEGMENT_PROVENANCE
            else:
                source_jamo = origin["onset"]
                source_span = origin["span"]
                provenance = (
                    SEGMENT_PROVENANCE
                    if item.onset == origin["onset"]
                    else SURFACE_SEGMENT_PROVENANCE
                )
            symbol = CONSONANT_PHONEMES[item.onset].strip("/")
            segments.append(PhonemeSegment(
                segment_id=f"s{item.index}:onset",
                symbol=symbol,
                phoneme_id=f"ko.consonant.{item.onset}",
                features={"segment_class": "consonant", "syllable_role": "onset"},
                source_jamo=source_jamo,
                source_span=source_span,
                syllable_index=item.index,
                role="onset",
                provenance=provenance,
            ))

        vowel_candidates = tuple(VOWEL_IPA[item.nucleus])
        segments.append(PhonemeSegment(
            segment_id=f"s{item.index}:nucleus",
            symbol=vowel_candidates[0] if len(vowel_candidates) == 1 else None,
            phoneme_id=f"ko.vowel.{item.nucleus}",
            features={"segment_class": "vowel", "syllable_role": "nucleus"},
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

        for component_index, coda_jamo in enumerate(split_coda(item.coda)):
            segments.append(PhonemeSegment(
                segment_id=f"s{item.index}:coda:{component_index}",
                symbol=CONSONANT_PHONEMES[coda_jamo].strip("/"),
                phoneme_id=f"ko.consonant.{coda_jamo}",
                features={"segment_class": "consonant", "syllable_role": "coda"},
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
    segments = _surface_segments(items, positions)

    unresolved_rules = any(
        trace.get("status") in {"conditional-disabled", "partially-conditional"}
        for trace in trace_dicts
    )
    ambiguous_segments = any(segment.symbol is None for segment in segments)
    status = (
        "unresolved" if unresolved_rules
        else "ambiguous" if ambiguous_segments
        else "resolved"
    )
    return PhonemicAnalysis(
        input_text=text,
        underlying_segments=underlying.underlying_segments,
        surface_segments=segments,
        morpheme_spans=tuple(getattr(morphology_result, "morpheme_spans", ())),
        hypotheses=(),
        word_boundaries=underlying.word_boundaries,
        status=status,
        profile_id=SURFACE_PHONEMIC_PROFILE_ID,
        rule_trace=trace_dicts,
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
        output.append("".join(grouped[syllable_index]))
        previous_index = syllable_index
    return "".join(output)
