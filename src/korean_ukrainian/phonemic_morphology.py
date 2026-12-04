"""Evidence-gated adapter for optional Korean morphology analyses.

Analyzer output is preserved as hypotheses. Even two-analyzer agreement yields
diagnostic candidate licenses only; this adapter never promotes them to
approved normative rule licenses.
"""
from __future__ import annotations

from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from typing import Any

from .phonemic_ir import MorphemeSpan
from .phonology import parse_syllables


_STEM_TAGS = {"VV", "VA", "VX"}
_ENDING_TAGS = {"EC", "EF", "EP", "ETM", "ETN"}
_PARTICLE_TAGS = {"JC", "JKS", "JKC", "JKG", "JKO", "JKB", "JKV", "JKQ", "JX"}
_ROOT_TAG_PREFIXES = ("NN", "NR", "NP")
_SUFFIX_TAGS = {"XPN", "XSN", "XSV", "XSA", "XSM"}


@dataclass(frozen=True, slots=True)
class MorphologyHypothesis:
    analyzer: str
    morphemes: tuple[MorphemeSpan, ...]
    status: str
    raw_morphemes: tuple[Mapping[str, Any], ...] = ()
    errors: tuple[str, ...] = ()


@dataclass(frozen=True, slots=True)
class MorphologyAnalysis:
    text: str
    hypotheses: tuple[MorphologyHypothesis, ...]
    morpheme_spans: tuple[MorphemeSpan, ...]
    candidate_licenses: tuple[str, ...]
    approved_licenses: tuple[str, ...]
    status: str
    source: str = "optional-morphology-adapter-v1"


def _tag_parts(tag: str) -> set[str]:
    return {part.strip() for part in tag.split("+") if part.strip()}


def _morpheme_type(tag: str) -> str:
    tags = _tag_parts(tag)
    base_tags = {part.split("-", 1)[0] for part in tags}
    if base_tags & _STEM_TAGS:
        return "stem"
    if base_tags & _ENDING_TAGS:
        return "ending"
    if base_tags & _PARTICLE_TAGS:
        return "particle"
    if base_tags & _SUFFIX_TAGS:
        return "suffix"
    if any(part.startswith(_ROOT_TAG_PREFIXES) for part in base_tags):
        return "root"
    return "unknown"


def _as_mapping(value: Any) -> Mapping[str, Any]:
    if isinstance(value, Mapping):
        return value
    to_dict = getattr(value, "to_dict", None)
    if callable(to_dict):
        converted = to_dict()
        if isinstance(converted, Mapping):
            return converted
    raise TypeError("analyzer result must be a mapping or expose to_dict()")


def _parse_hypothesis(text: str, raw: Any) -> tuple[Mapping[str, Any], MorphologyHypothesis]:
    result = _as_mapping(raw)
    if result.get("text") != text:
        raise ValueError("morphology analysis must refer to the exact input text")
    analyzer = result.get("analyzer")
    if not isinstance(analyzer, str) or not analyzer.strip():
        raise ValueError("morphology analysis requires a named analyzer")
    items = result.get("morphemes")
    if not isinstance(items, (list, tuple)):
        raise ValueError("morphology analysis morphemes must be a sequence")

    spans: list[MorphemeSpan] = []
    errors: list[str] = []
    previous_end = 0
    raw_items: list[Mapping[str, Any]] = []
    for index, item in enumerate(items):
        if not isinstance(item, Mapping):
            errors.append(f"morpheme {index} is not an object")
            continue
        raw_items.append(dict(item))
        start, end = item.get("start"), item.get("end")
        if (
            isinstance(start, bool) or isinstance(end, bool)
            or not isinstance(start, int) or not isinstance(end, int)
            or start < 0 or end < start or end > len(text)
        ):
            errors.append(f"morpheme {index} has an invalid source span")
            continue

        span_status = str(item.get("span_status") or "surface_aligned")
        surface = item.get("surface")
        if end == start:
            if span_status != "zero_width_morph" or surface not in (None, ""):
                errors.append(f"morpheme {index} has an invalid zero-width span")
                continue
            status = "zero_width_morph"
        else:
            if span_status == "zero_width_morph" or surface != text[start:end]:
                errors.append(f"morpheme {index} failed exact surface alignment")
                continue
            if start < previous_end:
                errors.append(f"morpheme {index} overlaps or reorders source spans")
                continue
            previous_end = end
            status = "surface_aligned"

        tag = str(item.get("tag") or "unknown")
        confidence_value = item.get("confidence")
        confidence = (
            float(confidence_value)
            if isinstance(confidence_value, (int, float)) and not isinstance(confidence_value, bool)
            else None
        )
        if confidence is not None and not 0.0 <= confidence <= 1.0:
            errors.append(f"morpheme {index} confidence is outside [0, 1]")
            continue
        spans.append(MorphemeSpan(
            start=start,
            end=end,
            morpheme_type=_morpheme_type(tag),
            source=analyzer,
            confidence=confidence,
            status=status,
            form=str(item.get("form") or surface or ""),
            tag=tag,
            lemma=item.get("lemma") if isinstance(item.get("lemma"), str) else None,
            surface=str(surface or ""),
            analyzer=str(item.get("analyzer") or analyzer),
        ))

    normalized = dict(result)
    normalized["morphemes"] = raw_items
    if errors:
        return normalized, MorphologyHypothesis(
            analyzer=analyzer,
            morphemes=(),
            status="rejected_invalid_alignment",
            raw_morphemes=tuple(raw_items),
            errors=tuple(errors),
        )
    return normalized, MorphologyHypothesis(
        analyzer=analyzer,
        morphemes=tuple(spans),
        status=str(result.get("status") or "analyzed_not_adjudicated"),
        raw_morphemes=tuple(raw_items),
    )


def analyze_phonemic_morphemes(
    text: str,
    *,
    analyzer_results: Sequence[Any] | None = None,
) -> MorphologyAnalysis:
    """Preserve analyzer parses and expose only low-confidence candidate licenses."""
    if not isinstance(text, str):
        raise TypeError("Korean input must be a string")
    if not parse_syllables(text):
        raise ValueError("input must contain at least one Hangul syllable")
    if analyzer_results is None or len(analyzer_results) == 0:
        return MorphologyAnalysis(
            text=text,
            hypotheses=(),
            morpheme_spans=(),
            candidate_licenses=(),
            approved_licenses=(),
            status="not_provided",
        )

    normalized_results: list[Mapping[str, Any]] = []
    hypotheses: list[MorphologyHypothesis] = []
    for raw in analyzer_results:
        normalized, hypothesis = _parse_hypothesis(text, raw)
        normalized_results.append(normalized)
        hypotheses.append(hypothesis)

    if any(hypothesis.status == "rejected_invalid_alignment" for hypothesis in hypotheses):
        return MorphologyAnalysis(
            text=text,
            hypotheses=tuple(hypotheses),
            morpheme_spans=(),
            candidate_licenses=(),
            approved_licenses=(),
            status="invalid_analyzer_alignment",
        )

    if len(hypotheses) == 1:
        return MorphologyAnalysis(
            text=text,
            hypotheses=tuple(hypotheses),
            morpheme_spans=(),
            candidate_licenses=(),
            approved_licenses=(),
            status="single_analyzer_unconfirmed",
        )

    analyzer_names = [hypothesis.analyzer for hypothesis in hypotheses]
    if len(set(analyzer_names)) != len(analyzer_names):
        return MorphologyAnalysis(
            text=text,
            hypotheses=tuple(hypotheses),
            morpheme_spans=(),
            candidate_licenses=(),
            approved_licenses=(),
            status="non_independent",
        )

    signatures = [
        tuple((span.start, span.end, span.morpheme_type) for span in hypothesis.morphemes)
        for hypothesis in hypotheses
    ]
    if any(signature != signatures[0] for signature in signatures[1:]):
        return MorphologyAnalysis(
            text=text,
            hypotheses=tuple(hypotheses),
            morpheme_spans=(),
            candidate_licenses=(),
            approved_licenses=(),
            status="conflicting",
        )

    candidate_licenses: tuple[str, ...] = ()
    try:
        from .morphology_rule_licenses import analyzer_consensus_rule_licenses

        audit = analyzer_consensus_rule_licenses(text, normalized_results)
        candidate_licenses = tuple(sorted(set(audit.get("candidate_licenses", ()))))
    except ValueError:
        # The existing consensus adapter intentionally supports only a single
        # Hangul token. Other inputs retain morphology hypotheses but no rules.
        candidate_licenses = ()

    return MorphologyAnalysis(
        text=text,
        hypotheses=tuple(hypotheses),
        morpheme_spans=hypotheses[0].morphemes,
        candidate_licenses=candidate_licenses,
        approved_licenses=(),
        status="consensus_diagnostic_only",
    )
