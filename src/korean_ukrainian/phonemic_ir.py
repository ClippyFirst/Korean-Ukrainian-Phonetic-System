"""Typed Korean phonemic intermediate representation.

This layer preserves the current grapheme-derived underlying mapping. It does
not apply surface phonological rules and does not render narrow allophones.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from types import MappingProxyType
from typing import Mapping

from .phonology import (
    CONSONANT_PHONEMES,
    VOWEL_IPA,
    parse_syllables,
    split_coda,
)
from .ipa import _NIKL_LEXICAL_LONG_VOWEL_FORMS, _word_form_at

UNDERLYING_PROFILE_ID = "korean-underlying-phonemic-grapheme-v1"
SEGMENT_PROVENANCE = "hangul-structural-jamo-map-v1"


@dataclass(frozen=True, slots=True)
class PhonemeSegment:
    segment_id: str
    symbol: str | None
    phoneme_id: str
    features: Mapping[str, str]
    source_jamo: str
    source_span: tuple[int, int]
    syllable_index: int
    role: str
    provenance: str
    alternatives: tuple[str, ...] = ()

    def __post_init__(self) -> None:
        if not self.segment_id or not self.phoneme_id or not self.provenance:
            raise ValueError("segment identifiers and provenance must be non-empty")
        if self.role not in {"onset", "nucleus", "coda"}:
            raise ValueError(f"unsupported segment role: {self.role!r}")
        start, end = self.source_span
        if start < 0 or end <= start:
            raise ValueError("segment source span must be non-empty")
        if self.symbol is None and not self.alternatives:
            raise ValueError("an unresolved segment symbol requires alternatives")
        if self.symbol is not None and self.alternatives:
            raise ValueError("a selected segment symbol cannot also carry alternatives")
        object.__setattr__(self, "features", MappingProxyType(dict(self.features)))
        object.__setattr__(self, "alternatives", tuple(self.alternatives))


@dataclass(frozen=True, slots=True)
class MorphemeSpan:
    start: int
    end: int
    morpheme_type: str
    source: str
    confidence: float | None
    status: str
    form: str = ""
    tag: str = ""
    lemma: str | None = None
    surface: str = ""
    analyzer: str = ""

    def __post_init__(self) -> None:
        if self.start < 0 or self.end < self.start or (self.end == self.start and self.status != "zero_width_morph"):
            raise ValueError("morpheme span must be a non-empty source span unless explicitly zero-width")
        if not self.morpheme_type or not self.source or not self.status:
            raise ValueError("morpheme type, source, and status must be non-empty")
        if self.confidence is not None and not 0.0 <= self.confidence <= 1.0:
            raise ValueError("morpheme confidence must be between 0 and 1")


@dataclass(frozen=True, slots=True)
class PhonemicAnalysis:
    input_text: str
    underlying_segments: tuple[PhonemeSegment, ...]
    surface_segments: tuple[PhonemeSegment, ...] = ()
    morpheme_spans: tuple[MorphemeSpan, ...] = ()
    hypotheses: tuple[tuple[PhonemeSegment, ...], ...] = ()
    word_boundaries: tuple[int, ...] = ()
    status: str = "resolved"
    profile_id: str = UNDERLYING_PROFILE_ID
    rule_trace: tuple[Mapping[str, object], ...] = ()
    unresolved_reasons: tuple[Mapping[str, object], ...] = ()
    morphology_status: str = "not_provided"
    morphology_hypotheses: tuple[object, ...] = ()
    morphology_candidate_licenses: tuple[str, ...] = ()
    morphology_approved_licenses: tuple[str, ...] = ()


def _consonant_segment(
    *,
    jamo: str,
    syllable_index: int,
    source_span: tuple[int, int],
    role: str,
    component_index: int = 0,
) -> PhonemeSegment:
    symbol = CONSONANT_PHONEMES[jamo].strip("/")
    suffix = f":{component_index}" if role == "coda" else ""
    return PhonemeSegment(
        segment_id=f"s{syllable_index}:{role}{suffix}",
        symbol=symbol,
        phoneme_id=f"ko.consonant.{jamo}",
        features={"segment_class": "consonant", "syllable_role": role},
        source_jamo=jamo,
        source_span=source_span,
        syllable_index=syllable_index,
        role=role,
        provenance=SEGMENT_PROVENANCE,
    )


def build_underlying_phonemic_analysis(text: str) -> PhonemicAnalysis:
    """Build a provenance-bearing underlying representation from Hangul jamo."""
    if not isinstance(text, str):
        raise TypeError("Korean input must be a string")
    syllables = parse_syllables(text)
    if not syllables:
        raise ValueError("input must contain at least one Hangul syllable")

    source_positions = [
        index for index, char in enumerate(text) if "가" <= char <= "힣"
    ]
    if len(source_positions) != len(syllables):
        raise ValueError("Hangul source alignment failed")

    segments: list[PhonemeSegment] = []
    ambiguous = False
    word_boundaries: list[int] = []

    for syllable, source_index in zip(syllables, source_positions):
        span = (source_index, source_index + 1)
        if syllable.onset != "ㅇ":
            segments.append(_consonant_segment(
                jamo=syllable.onset,
                syllable_index=syllable.index,
                source_span=span,
                role="onset",
            ))

        vowel_candidates = tuple(VOWEL_IPA[syllable.nucleus])
        if len(vowel_candidates) == 1:
            vowel_symbol: str | None = vowel_candidates[0]
            alternatives: tuple[str, ...] = ()
        else:
            vowel_symbol = None
            alternatives = vowel_candidates
            ambiguous = True
        vowel_features = {"segment_class": "vowel", "syllable_role": "nucleus"}
        if _NIKL_LEXICAL_LONG_VOWEL_FORMS.get(_word_form_at(syllables, syllable.index)) == syllable.text:
            vowel_features["length"] = "long"
        segments.append(PhonemeSegment(
            segment_id=f"s{syllable.index}:nucleus",
            symbol=vowel_symbol,
            phoneme_id=f"ko.vowel.{syllable.nucleus}",
            features=vowel_features,
            source_jamo=syllable.nucleus,
            source_span=span,
            syllable_index=syllable.index,
            role="nucleus",
            provenance=SEGMENT_PROVENANCE,
            alternatives=alternatives,
        ))

        for component_index, coda_jamo in enumerate(split_coda(syllable.coda)):
            segments.append(_consonant_segment(
                jamo=coda_jamo,
                syllable_index=syllable.index,
                source_span=span,
                role="coda",
                component_index=component_index,
            ))

        if syllable.boundary_after == "word":
            word_boundaries.append(syllable.index + 1)

    return PhonemicAnalysis(
        input_text=text,
        underlying_segments=tuple(segments),
        word_boundaries=tuple(word_boundaries),
        status="ambiguous" if ambiguous else "resolved",
    )
