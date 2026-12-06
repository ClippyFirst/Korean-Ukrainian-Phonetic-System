#!/usr/bin/env python3
"""Multi-engine Korean-to-IPA diagnostic on the pinned UGTPHON Korean test split.

This is deliberately an external-comparison harness, not production code. Each
candidate keeps its own native output and a declared adapter. It never routes a
competitor's output back through the ClippyFirst phonological rules. A few
competitors need a representation adapter because they emit Hangul surface text
or a documented custom phone alphabet instead of IPA.
"""
from __future__ import annotations

import argparse
import importlib.util
import json
import math
import os
import random
import re
import subprocess
import sys
import time
import statistics
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any, Callable

from benchmark_ugtphon_ko import edit_distance, load_corpus, normalize_ipa

_HANGUL_TOKEN = re.compile(r"^[\uac00-\ud7a3]+$")
SEED = 20261024
BOOTSTRAP_REPLICATES = 1000
OWN_DOT_NORMALIZATION_ENGINES = frozenset({"clippyfirst_native", "clippyfirst_narrow_v36"})


def _remove_prediction_dots(engine_id: str | None) -> bool:
    return engine_id in OWN_DOT_NORMALIZATION_ENGINES

# KoG2P documents these romanized-phone labels in its README. This explicit
# adapter is lossy and is scored as a separate layer, not treated as KoG2P IPA.
_KOG2P_PHONE_TO_IPA = {
    "p0": "p", "ph": "pʰ", "pp": "p͈",
    "t0": "t", "th": "tʰ", "tt": "t͈",
    "k0": "k", "kh": "kʰ", "kk": "k͈",
    "s0": "s", "ss": "s͈", "h0": "h",
    "c0": "tɕ", "ch": "tɕʰ", "cc": "tɕ͈",
    "mm": "m", "nn": "n", "rr": "ɾ", "ll": "l",
    "kf": "k̚", "tf": "t̚", "pf": "p̚", "mf": "m", "nf": "n",
    "ng": "ŋ",
    "ks": "k̚s", "nc": "ntɕ", "nh": "nh", "lk": "lk", "lm": "lm",
    "lb": "lp", "ls": "ls", "lt": "lt", "lp": "lp", "lh": "lh", "ps": "ps",
    "aa": "a", "qq": "ɛ", "ya": "ja", "yq": "jɛ", "vv": "ʌ", "ee": "e",
    "yv": "jʌ", "ye": "je", "oo": "o", "wa": "wa", "wq": "wɛ", "wo": "we",
    "yo": "jo", "uu": "u", "wv": "wʌ", "we": "we", "wi": "wi", "yu": "ju",
    "xx": "ɯ", "xi": "ɰi", "ii": "i",
    # A silent onset may occur in intermediate output; it contributes no phone.
    "oh": "",
}


def kog2p_phones_to_ipa(value: str) -> str:
    """Map KoG2P's documented two-character labels to broad IPA transparently."""
    tokens = value.strip().split()
    if not tokens:
        raise ValueError("KoG2P returned an empty phone sequence")
    unknown = sorted(set(tokens) - set(_KOG2P_PHONE_TO_IPA))
    if unknown:
        raise ValueError(f"KoG2P phone labels lack an explicit IPA mapping: {unknown}")
    return "".join(_KOG2P_PHONE_TO_IPA[token] for token in tokens)


def _gold_variants(raw: str) -> list[str]:
    # Gold IPA is immutable: preserve syllable dots and phonetic distinctions.
    return [normalize_ipa(part, remove_dots=False) for part in raw.split(",") if part.strip()]


def normalize_ipa_dot_only(value: str, *, remove_dots: bool = True) -> str:
    """NFC-normalize; dot removal is selected per engine for predictions."""
    text = unicodedata.normalize("NFC", str(value or ""))
    return text.replace(".", "") if remove_dots else text


def _score_dot_only(prediction: str, gold_raw: str, engine_id: str | None = None) -> dict[str, Any]:
    """Score dot-only serialization with the mutable-engine-only prediction policy."""
    predicted = normalize_ipa_dot_only(prediction, remove_dots=_remove_prediction_dots(engine_id))
    variants = [
        normalize_ipa_dot_only(part, remove_dots=False)
        for part in str(gold_raw or "").split(",")
        if part.strip()
    ]
    if not variants:
        raise ValueError("no usable IPA reference variants for dot-only scoring")
    distance, closest = min(
        ((edit_distance(predicted, gold), gold) for gold in variants),
        key=lambda pair: pair[0],
    )
    return {
        "predicted": predicted,
        "closest_gold": closest,
        "distance": distance,
        "exact": distance == 0,
        "reference_length": len(closest),
    }


def _load_broad_candidate_profile() -> dict[str, Any]:
    path = Path(__file__).resolve().parents[1] / "data/korean/ipa/broad-candidate-normalization-v1.json"
    profile = json.loads(path.read_text(encoding="utf-8"))
    if profile.get("schema_version") != 1 or profile.get("profile_id") != "korean-broad-candidate-sensitivity-v1":
        raise ValueError("unsupported broad-candidate normalization profile")
    return profile


BROAD_CANDIDATE_BENCHMARK_VERSION = 3
_BROAD_CANDIDATE_PROFILE = _load_broad_candidate_profile()
_BROAD_OPS = _BROAD_CANDIDATE_PROFILE["operations"]
_BROAD_ALLOPHONE_MAP = _BROAD_OPS["allophone_map"]


def normalize_ipa_broad_candidate_with_loss(
    value: str, *, remove_dots: bool = True, remove_tie_bar: bool = False,
    remove_diacritics: bool = False
) -> tuple[str, dict[str, dict[str, int]]]:
    """Apply the broad profile; selected quality marks are removed only on prediction calls."""
    text = unicodedata.normalize("NFC", str(value or ""))
    losses: Counter[str] = Counter()
    serialization: Counter[str] = Counter()

    canonical_g = _BROAD_OPS["canonicalize_g"]
    if "g" in text:
        serialization["ascii_g_to_ipa_script_g"] += text.count("g")
        text = text.replace("g", canonical_g)

    tie_bar = _BROAD_OPS["remove_tie_bar"]
    if remove_tie_bar and tie_bar in text:
        serialization["affricate_tie_bar_removed"] += text.count(tie_bar)
        text = text.replace(tie_bar, "")

    chars = list(text)
    normalized: list[str] = []
    stress_markers = set(_BROAD_OPS["remove_stress_markers"])
    fricatives = set(_BROAD_OPS["remove_fricative_aspiration"]["after"])
    aspiration_marker = _BROAD_OPS["remove_fricative_aspiration"]["marker"]
    labialization = _BROAD_OPS["remove_h_labialization"]["marker"]
    labialization_base = _BROAD_OPS["remove_h_labialization"]["base"]

    index = 0
    while index < len(chars):
        char = chars[index]
        if char in stress_markers:
            losses["lexical_stress"] += 1
            index += 1
            continue
        if char in fricatives and index + 1 < len(chars) and chars[index + 1] == aspiration_marker:
            losses["fricative_aspiration"] += 1
            normalized.append(char)
            index += 2
            continue
        if char == labialization and normalized and normalized[-1] == labialization_base:
            losses["h_labialization"] += 1
            index += 1
            continue
        mapping = _BROAD_ALLOPHONE_MAP.get(char)
        if mapping:
            losses[mapping["loss"]] += 1
            normalized.append(mapping["to"])
        else:
            normalized.append(char)
        index += 1

    separators = set(_BROAD_OPS["remove_separators"])
    if not remove_dots:
        separators.discard(".")
    ignored_diacritics = set(_BROAD_OPS["remove_diacritics"]) if remove_diacritics else set()
    output: list[str] = []
    for char in normalized:
        if char.isspace() or char in separators:
            serialization["syllable_or_word_boundary_removed"] += 1
        elif char in ignored_diacritics:
            losses["selected_segmental_quality_diacritics"] += 1
        else:
            output.append(char)

    return unicodedata.normalize("NFC", "".join(output)), {
        "feature_loss_counts": dict(sorted(losses.items())),
        "serialization_normalization_counts": dict(sorted(serialization.items())),
    }


def normalize_ipa_broad_candidate(value: str, *, remove_diacritics: bool = False) -> str:
    return normalize_ipa_broad_candidate_with_loss(value, remove_diacritics=remove_diacritics)[0]



# Broad IPA segment inventory for a transparent PER/PFER-style diagnostic.
# This is deliberately an inspectable approximation, not a complete phonetic
# feature database. Unsupported segments are counted and reported.
_AFFRICATES = ("tɕ", "dʑ", "tʃ", "dʒ", "ts", "dz", "pf", "bv", "kx", "ɡɣ")
_MODIFIERS = set("ʰʲʷːˑ˞ʼ̩̃")
_PLACE = {
    **{x: "bilabial" for x in "pm bβ".replace(" ", "")},
    **{x: "labiodental" for x in "ɱfv"},
    **{x: "dental" for x in "θð"},
    **{x: "alveolar" for x in "tdnszɾrɹlɬɮ"},
    **{x: "postalveolar" for x in "ʃʒ"},
    **{x: "alveolopalatal" for x in "ɕʑ"},
    **{x: "palatal" for x in "cɟɲj"},
    **{x: "velar" for x in "kɡŋxɣɰ"},
    **{x: "uvular" for x in "qɢɴχʁ"},
    **{x: "glottal" for x in "hɦʔ"},
}
_MANNER = {
    **{x: "stop" for x in "pbtdɟc kɡqɢʔ".replace(" ", "")},
    **{x: "nasal" for x in "mnɱɲŋɴ"},
    **{x: "fricative" for x in "fvθðszʃʒɕʑxɣχʁhɦ"},
    **{x: "approximant" for x in "jwɰɹɾɻ"},
    **{x: "lateral" for x in "lɬɮʎ"},
    **{x: "trill" for x in "rʀ"},
}
_VOWEL_HEIGHT = {**{x:"high" for x in "i y ɨ ʉ ɯ u".split()}, **{x:"mid" for x in "e ø ɘ ɵ ɤ o ə".split()}, **{x:"low" for x in "ɛ œ ɜ ɞ ʌ ɔ æ ɐ a ɶ ɑ ɒ".split()}}
_VOWEL_BACKNESS = {**{x:"front" for x in "i y e ø ɛ œ æ ɶ".split()}, **{x:"central" for x in "ɨ ʉ ɘ ɵ ə ɜ ɞ ɐ".split()}, **{x:"back" for x in "ɯ u ɤ o ʌ ɔ ɑ ɒ".split()}}
_VOICED = set("bdɟɡɢɴmnɱɲŋvðzʒʑɣʁɦɹɾrʀljwɰ")
_UNVOICED = set("ptc kqʔfθsʃɕxχh".replace(" ", ""))


def _ipa_segments(value: str) -> list[str]:
    """Tokenize broad IPA into segment-like units, retaining length/aspiration."""
    text = unicodedata.normalize("NFD", value).replace("g", "ɡ").replace("\u0361", "").replace("\u035c", "")
    text = "".join(ch for ch in text if not ch.isspace() and ch != ".")
    result: list[str] = []
    i = 0
    while i < len(text):
        if unicodedata.category(text[i]).startswith("M"):
            if result:
                result[-1] += text[i]
            i += 1
            continue
        matched = next((aff for aff in _AFFRICATES if text.startswith(aff, i)), None)
        if matched:
            token = matched
            i += len(matched)
        else:
            token = text[i]
            i += 1
        while i < len(text) and (unicodedata.category(text[i]).startswith("M") or text[i] in _MODIFIERS):
            token += text[i]
            i += 1
        result.append(token)
    return result


def _segment_features(segment: str) -> dict[str, str]:
    base = "".join(ch for ch in unicodedata.normalize("NFD", segment)
                   if not unicodedata.category(ch).startswith("M") and ch not in _MODIFIERS)
    features: dict[str, str] = {}
    if base in _AFFRICATES:
        place = (
            "alveolopalatal" if base in {"tɕ", "dʑ"} else
            "postalveolar" if base in {"tʃ", "dʒ"} else
            "labiodental" if base in {"pf", "bv"} else
            "velar" if base in {"kx", "ɡɣ"} else
            "alveolar"
        )
        features.update(place=place, manner="affricate")
        if base.startswith(("d", "b", "ɡ")):
            features["voicing"] = "voiced"
        elif base.startswith(("t", "p", "k")):
            features["voicing"] = "voiceless"
    elif base in _PLACE:
        features["place"] = _PLACE[base]
        features["manner"] = _MANNER.get(base, "other")
        if base in _VOICED:
            features["voicing"] = "voiced"
        elif base in _UNVOICED:
            features["voicing"] = "voiceless"
    elif base in _VOWEL_HEIGHT:
        features.update(kind="vowel", height=_VOWEL_HEIGHT[base],
                        backness=_VOWEL_BACKNESS.get(base, "unknown"),
                        rounded="rounded" if base in "yøʉɵuɔɒɶ" else "unrounded")
    else:
        features["kind"] = "unknown"
    features["aspiration"] = "yes" if "ʰ" in segment else "no"
    features["length"] = "long" if "ː" in segment else "half-long" if "ˑ" in segment else "short"
    features["fortis"] = "yes" if "͈" in unicodedata.normalize("NFD", segment) or "ʼ" in segment else "no"
    return features


def _feature_substitution_cost(left: str, right: str) -> float:
    a, b = _segment_features(left), _segment_features(right)
    keys = sorted(set(a) | set(b))
    if not keys:
        return 0.0
    mismatches = sum(a.get(key, "missing") != b.get(key, "missing") for key in keys)
    # Unknown phones must not be granted an artificial near-match.
    if a.get("kind") == "unknown" or b.get("kind") == "unknown":
        return 1.0 if left != right else 0.0
    return mismatches / len(keys)


def _segment_edit_distance(left: list[str], right: list[str], weighted: bool = False) -> float:
    previous = [float(j) for j in range(len(right) + 1)]
    for i, a in enumerate(left, 1):
        current = [float(i)]
        for j, b in enumerate(right, 1):
            substitution = (_feature_substitution_cost(a, b) if weighted else float(a != b))
            current.append(min(current[-1] + 1.0, previous[j] + 1.0, previous[j - 1] + substitution))
        previous = current
    return previous[-1]


def _latency_summary(samples_ms: list[float]) -> dict[str, Any]:
    if not samples_ms:
        return {"sample_count": 0, "total_ms": 0.0, "mean_ms": None, "p50_ms": None, "p95_ms": None}
    ordered = sorted(samples_ms)
    def percentile(p: float) -> float:
        """Nearest-rank percentile: rank=ceil(p*n), using one-based ranks."""
        if not 0 <= p <= 1:
            raise ValueError("percentile must be between 0 and 1")
        return ordered[max(0, math.ceil(p * len(ordered)) - 1)]
    return {
        "sample_count": len(ordered),
        "total_ms": round(sum(ordered), 3),
        "mean_ms": round(statistics.fmean(ordered), 6),
        "p50_ms": round(percentile(0.50), 6),
        "p95_ms": round(percentile(0.95), 6),
        "percentile_method": "nearest-rank (ceil(p*n), one-based rank)",
        "measurement_note": "in-process wall-clock diagnostic; compare only on the same runner and environment",
    }


def _score(prediction: str, gold_raw: str, engine_id: str | None = None) -> dict[str, Any]:
    """Score CER, PER and feature proxy using engine-aware syllable-dot normalization."""
    remove_dots = _remove_prediction_dots(engine_id)
    predicted = normalize_ipa(
        prediction, remove_dots=remove_dots, remove_tie_bar=True,
        remove_ignorable_diacritics=True
    )
    variants = _gold_variants(gold_raw)
    if not variants:
        raise ValueError("no usable IPA reference variants")
    distance, closest = min(((edit_distance(predicted, gold), gold) for gold in variants), key=lambda pair: pair[0])
    dot_only = _score_dot_only(prediction, gold_raw, engine_id)
    predicted_segments = _ipa_segments(predicted)
    phoneme_candidates = [(_segment_edit_distance(predicted_segments, _ipa_segments(gold)), gold, _ipa_segments(gold)) for gold in variants]
    phoneme_distance, phoneme_gold, phoneme_reference_segments = min(phoneme_candidates, key=lambda item: item[0])
    feature_candidates = [(_segment_edit_distance(predicted_segments, _ipa_segments(gold), weighted=True), gold, _ipa_segments(gold)) for gold in variants]
    feature_distance, feature_gold, feature_reference_segments = min(feature_candidates, key=lambda item: item[0])
    unsupported = sum(_segment_features(segment).get("kind") == "unknown" for segment in predicted_segments + feature_reference_segments)
    broad_prediction, prediction_loss = normalize_ipa_broad_candidate_with_loss(
        prediction, remove_dots=remove_dots, remove_tie_bar=True, remove_diacritics=True
    )
    # Broad-candidate simplification is prediction-side only. Keep each gold
    # IPA alternative intact (apart from technical NFC) so its phonetic
    # distinctions cannot be erased to manufacture a match.
    broad_gold_variants = [
        unicodedata.normalize("NFC", part)
        for part in gold_raw.split(",") if part.strip()
    ]
    broad_distance, broad_closest = min(
        ((edit_distance(broad_prediction, gold), gold) for gold in broad_gold_variants),
        key=lambda pair: pair[0],
    )
    return {
        "predicted": prediction, "normalized_predicted": predicted,
        "closest_normalized_gold": closest, "closest_phoneme_gold": phoneme_gold,
        "closest_feature_gold": feature_gold, "distance": distance,
        "exact": distance == 0, "reference_length": len(closest),
        "dot_only": dot_only,
        "predicted_phoneme_count": len(predicted_segments),
        "reference_phoneme_count": len(phoneme_reference_segments),
        "phoneme_distance": int(phoneme_distance),
        "feature_weighted_distance": round(feature_distance, 6),
        "feature_reference_phoneme_count": len(feature_reference_segments),
        "unsupported_feature_segments": unsupported,
        "broad_candidate": {
            "predicted": broad_prediction,
            "closest_gold": broad_closest,
            "distance": broad_distance,
            "exact": broad_distance == 0,
            "reference_length": len(broad_closest),
            "prediction_feature_loss_counts": prediction_loss["feature_loss_counts"],
            "prediction_serialization_normalization_counts": prediction_loss["serialization_normalization_counts"],
        },
    }



def _build_research_lexical_ablation_audit(items, native_cache, ablated_cache):
    """Compare full native outputs with no-research-overlay outputs per occurrence."""
    affected = []
    input_kind_counts: Counter[str] = Counter()
    for item in items:
        word = item.get("word", item.get("token", ""))
        native = native_cache.get(word, {})
        entries = native.get("research_lexical_entries") or []
        if not entries:
            continue
        kinds = sorted({str(entry.get("input_kind")) for entry in entries if entry.get("input_kind")})
        for kind in kinds:
            input_kind_counts[kind] += 1
        gold = item.get("gold", item.get("gold_ipa", ""))
        full_score = _score(native.get("ipa", ""), gold, "clippyfirst_native") if native.get("ipa") and gold else None
        ablated = ablated_cache.get(word, {})
        ablated_score = _score(ablated.get("ipa", ""), gold, "clippyfirst_native") if ablated.get("ipa") and gold else None
        affected.append({
            "occurrence_id": str(item.get("occurrence_id", "")),
            "row_id": str(item.get("row_id", "")),
            "word": word,
            "input_kinds": kinds,
            "full_native_exact": bool(full_score and full_score["exact"]),
            "no_research_lexical_exact": bool(ablated_score and ablated_score["exact"]),
            "full_native_distance": full_score["distance"] if full_score else None,
            "no_research_lexical_distance": ablated_score["distance"] if ablated_score else None,
        })
    return {
        "occurrence_count": len(affected),
        "unique_forms": len({item["word"] for item in affected}),
        "input_kind_counts": dict(sorted(input_kind_counts.items())),
        "full_native_exact_matches": sum(item["full_native_exact"] for item in affected),
        "no_research_lexical_exact_matches": sum(item["no_research_lexical_exact"] for item in affected),
        "occurrences": affected,
        "interpretation": "ablation diagnostic only; research overlays are not independently adjudicated IPA gold and do not license production generalization",
    }


def _build_pairwise_engine_audit(items, native_cache, candidate_predictions, *, candidate_name):
    """Build a complete occurrence-level pairwise audit against corpus references."""
    occurrences = []
    category_counts: Counter[str] = Counter()
    for item in items:
        word = item.get("word", item.get("token", ""))
        gold = item.get("gold", item.get("gold_ipa", ""))
        native = native_cache.get(word, {})
        candidate = candidate_predictions.get(word, {})
        native_score = None
        candidate_score = None
        if not native.get("unresolved") and not native.get("error") and native.get("ipa"):
            native_score = _score(native["ipa"], gold, "clippyfirst_native")
        if isinstance(candidate, dict) and not candidate.get("error") and candidate.get("ipa"):
            candidate_score = _score(candidate["ipa"], gold, candidate_name)
        if native.get("unresolved"):
            category = "native_abstained_g2pk_exact" if candidate_score and candidate_score["exact"] else "native_abstained_g2pk_not_exact"
        elif native.get("error") or not native.get("ipa"):
            category = "native_error_g2pk_exact" if candidate_score and candidate_score["exact"] else "native_error_g2pk_not_exact"
        elif not candidate_score:
            category = "g2pk_error_native_exact" if native_score and native_score["exact"] else "g2pk_error_native_not_exact"
        elif native_score["exact"] and candidate_score["exact"]:
            category = "both_exact"
        elif native_score["exact"]:
            category = "native_only_exact"
        elif candidate_score["exact"]:
            category = "g2pk_only_exact" if candidate_name == "g2pk_0_9_4" else "candidate_only_exact"
        else:
            category = "both_not_exact"
        category_counts[category] += 1
        native_entry = {
            "status": "unresolved" if native.get("unresolved") else "error" if native.get("error") else "scored" if native_score else "no_output",
            "ipa": native.get("ipa"),
            "reason": native.get("reason") or native.get("error"),
            "exact": native_score["exact"] if native_score else None,
            "distance": native_score["distance"] if native_score else None,
        }
        if native.get("unresolved_contexts"):
            native_entry["unresolved_contexts"] = native["unresolved_contexts"]
        candidate_entry = {
            "status": "scored" if candidate_score else "error_or_no_output",
            "ipa": candidate.get("ipa") if isinstance(candidate, dict) else None,
            "reason": candidate.get("error") if isinstance(candidate, dict) else None,
            "exact": candidate_score["exact"] if candidate_score else None,
            "distance": candidate_score["distance"] if candidate_score else None,
        }
        occurrences.append({
            "occurrence_id": str(item.get("occurrence_id", "")),
            "row_id": str(item.get("row_id", "")),
            "token": word,
            "gold": gold,
            "category": category,
            "native": native_entry,
            candidate_name: candidate_entry,
        })
    return {"occurrence_count": len(occurrences), "category_counts": dict(sorted(category_counts.items())), "occurrences": occurrences}

def _build_per_engine_occurrences(
    items: list[dict[str, str]],
    scored_by_engine: dict[str, list[dict[str, Any]]],
    predictions: dict[str, dict[str, Any]],
    native_cache: dict[str, dict[str, Any]],
) -> dict[str, list[dict[str, Any]]]:
    """Build a complete occurrence ledger, preserving repeated words and abstentions."""
    ledgers: dict[str, list[dict[str, Any]]] = {}
    for engine, scored_items in scored_by_engine.items():
        scored_by_id = {str(item["occurrence_id"]): item for item in scored_items}
        if len(scored_by_id) != len(scored_items):
            raise ValueError(f"{engine}: duplicate scored occurrence IDs")
        records: list[dict[str, Any]] = []
        for item in items:
            occurrence_id = str(item["occurrence_id"])
            word = item["word"]
            record: dict[str, Any] = {
                "occurrence_id": occurrence_id,
                "row_id": str(item["row_id"]),
                "token": word,
                "gold": item["gold"],
            }
            if engine == "clippyfirst_native":
                source = native_cache.get(word, {})
                record.update({
                    "surface_hangul": source.get("surface_hangul"),
                    "ipa_profile": source.get("ipa_profile"),
                    "ipa_profile_version": source.get("ipa_profile_version"),
                    "ipa_profile_status": source.get("ipa_profile_status"),
                })
            scored = scored_by_id.get(occurrence_id)
            if scored is not None:
                record.update({
                    "status": "scored",
                    "ipa": scored.get("predicted"),
                    "normalized_predicted": scored.get("normalized_predicted"),
                    "dot_only": scored.get("dot_only"),
                    "exact": scored.get("exact"),
                    "distance": scored.get("distance"),
                    "reference_length": scored.get("reference_length"),
                    "broad_candidate": scored.get("broad_candidate"),
                })
            else:
                if engine == "clippyfirst_native":
                    source = native_cache.get(word, {})
                    status = "abstained" if source.get("unresolved") else "error" if source.get("error") else "missing"
                    reason = source.get("reason") or source.get("error")
                else:
                    source = predictions.get(engine, {}).get(word, {})
                    status = "error" if source.get("error") else "missing"
                    reason = source.get("error")
                record.update({"status": status, "reason": reason})
            records.append(record)
        ledgers[engine] = records
    return ledgers

def _metrics(items: list[dict[str, Any]]) -> dict[str, Any]:
    if not items:
        return {
            "scored_tokens": 0, "exact_matches": 0, "exact_match_rate": None,
            "character_error_rate": None, "phoneme_error_rate": None,
            "phonological_feature_error_rate_proxy": None, "phoneme_errors": 0,
            "reference_phonemes": 0, "feature_reference_phonemes": 0,
            "predicted_phonemes": 0, "unsupported_feature_segments": 0,
            "reference_characters": 0,
            "dot_only": {
                "scored_tokens": 0, "exact_matches": 0,
                "exact_match_rate": None, "character_error_rate": None,
                "reference_characters": 0,
            },
        }
    exact = sum(bool(x["exact"]) for x in items)
    distance = sum(int(x["distance"]) for x in items)
    ref_chars = sum(int(x["reference_length"]) for x in items)
    ref_phonemes = sum(int(x.get("reference_phoneme_count", 0)) for x in items)
    feature_ref_phonemes = sum(int(x.get("feature_reference_phoneme_count", x.get("reference_phoneme_count", 0))) for x in items)
    phoneme_errors = sum(int(x.get("phoneme_distance", 0)) for x in items)
    feature_errors = sum(float(x.get("feature_weighted_distance", 0)) for x in items)
    predicted_phonemes = sum(int(x.get("predicted_phoneme_count", 0)) for x in items)
    unsupported = sum(int(x.get("unsupported_feature_segments", 0)) for x in items)
    dot_records = [x.get("dot_only") for x in items]
    dot_metrics = None
    if dot_records and all(isinstance(record, dict) for record in dot_records):
        dot_exact = sum(bool(record["exact"]) for record in dot_records)
        dot_distance = sum(int(record["distance"]) for record in dot_records)
        dot_reference_characters = sum(int(record["reference_length"]) for record in dot_records)
        dot_metrics = {
            "scored_tokens": len(dot_records),
            "exact_matches": dot_exact,
            "exact_match_rate": round(dot_exact / len(dot_records), 6),
            "character_error_rate": (
                round(dot_distance / dot_reference_characters, 6)
                if dot_reference_characters else None
            ),
            "reference_characters": dot_reference_characters,
        }
    return {
        "scored_tokens": len(items), "exact_matches": exact,
        "dot_only": dot_metrics,
        "exact_match_rate": round(exact / len(items), 6),
        "character_error_rate": round(distance / ref_chars, 6) if ref_chars else None,
        "phoneme_error_rate": round(phoneme_errors / ref_phonemes, 6) if ref_phonemes else None,
        "phonological_feature_error_rate_proxy": round(feature_errors / feature_ref_phonemes, 6) if feature_ref_phonemes else None,
        "phoneme_errors": phoneme_errors, "reference_phonemes": ref_phonemes,
        "feature_reference_phonemes": feature_ref_phonemes,
        "predicted_phonemes": predicted_phonemes,
        "unsupported_feature_segments": unsupported, "reference_characters": ref_chars,
    }


def _broad_candidate_scoring_items(items: list[dict[str, Any]]) -> list[dict[str, Any]]:
    return [
        {
            **item,
            "exact": bool(item["broad_candidate"]["exact"]),
            "distance": int(item["broad_candidate"]["distance"]),
            "reference_length": int(item["broad_candidate"]["reference_length"]),
        }
        for item in items if isinstance(item.get("broad_candidate"), dict)
    ]


def _broad_candidate_metrics(items: list[dict[str, Any]]) -> dict[str, Any]:
    broad_items = [item.get("broad_candidate") for item in items if isinstance(item.get("broad_candidate"), dict)]
    if not broad_items:
        return {
            "scored_tokens": 0, "exact_matches": 0, "exact_match_rate": None,
            "character_error_rate": None, "character_errors": 0,
            "reference_characters": 0, "prediction_feature_loss_counts": {},
            "prediction_serialization_normalization_counts": {},
        }
    exact = sum(bool(item["exact"]) for item in broad_items)
    distance = sum(int(item["distance"]) for item in broad_items)
    reference_characters = sum(int(item["reference_length"]) for item in broad_items)
    feature_losses: Counter[str] = Counter()
    serialization: Counter[str] = Counter()
    for item in broad_items:
        feature_losses.update(item.get("prediction_feature_loss_counts", {}))
        serialization.update(item.get("prediction_serialization_normalization_counts", {}))
    return {
        "scored_tokens": len(broad_items),
        "exact_matches": exact,
        "exact_match_rate": round(exact / len(broad_items), 6),
        "character_error_rate": round(distance / reference_characters, 6) if reference_characters else None,
        "character_errors": distance,
        "reference_characters": reference_characters,
        "prediction_feature_loss_counts": dict(sorted(feature_losses.items())),
        "prediction_serialization_normalization_counts": dict(sorted(serialization.items())),
    }


def _reference_broad_candidate_loss(items: list[dict[str, Any]]) -> dict[str, int]:
    # Gold references are never passed through the broad-candidate profile.
    # Retain the field for report-schema continuity; no reference feature loss occurs.
    return {}


def _bootstrap_ci(items: list[dict[str, Any]], replicates: int = BOOTSTRAP_REPLICATES) -> dict[str, Any]:
    """Deterministic row-cluster bootstrap; repeated tokens in a sentence stay clustered."""
    grouped: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for item in items:
        grouped[str(item["row_id"])].append(item)
    clusters = list(grouped.values())
    if len(clusters) < 2:
        return {"method": "row-cluster percentile bootstrap", "replicates": 0, "note": "fewer than two scored rows"}
    rng = random.Random(SEED)
    exact_rates: list[float] = []
    cers: list[float] = []
    for _ in range(replicates):
        sample: list[dict[str, Any]] = []
        for _ in clusters:
            sample.extend(rng.choice(clusters))
        if not sample:
            continue
        exact_rates.append(sum(bool(x["exact"]) for x in sample) / len(sample))
        denominator = sum(int(x["reference_length"]) for x in sample)
        if denominator:
            cers.append(sum(int(x["distance"]) for x in sample) / denominator)
    def bounds(values: list[float]) -> list[float] | None:
        if not values:
            return None
        values.sort()
        return [round(values[int((len(values) - 1) * 0.025)], 6),
                round(values[int((len(values) - 1) * 0.975)], 6)]
    return {
        "method": "row-cluster percentile bootstrap",
        "seed": SEED,
        "replicates": len(exact_rates),
        "exact_match_rate_95pct_ci": bounds(exact_rates),
        "character_error_rate_95pct_ci": bounds(cers),
        "interpretation": "diagnostic uncertainty interval; rows are resampled as clusters",
    }


def _paired_bootstrap_delta_ci(
    candidate: list[dict[str, Any]],
    native: list[dict[str, Any]],
    replicates: int = BOOTSTRAP_REPLICATES,
) -> dict[str, Any]:
    """Paired row-cluster bootstrap for candidate-minus-native score deltas."""
    def index_unique(items: list[dict[str, Any]], label: str) -> dict[str, dict[str, Any]]:
        indexed: dict[str, dict[str, Any]] = {}
        for item in items:
            occurrence_id = str(item.get("occurrence_id", ""))
            if not occurrence_id:
                raise ValueError(f"{label} item is missing occurrence_id")
            if occurrence_id in indexed:
                raise ValueError(f"{label} contains duplicate occurrence_id: {occurrence_id}")
            if not str(item.get("row_id", "")):
                raise ValueError(f"{label} occurrence {occurrence_id} is missing row_id")
            indexed[occurrence_id] = item
        return indexed

    candidate_by_id = index_unique(candidate, "candidate")
    native_by_id = index_unique(native, "native")
    common = sorted(set(candidate_by_id) & set(native_by_id))
    row_mismatches = [
        occurrence_id for occurrence_id in common
        if str(candidate_by_id[occurrence_id]["row_id"]) != str(native_by_id[occurrence_id]["row_id"])
    ]
    if row_mismatches:
        raise ValueError(
            "paired occurrence row_id mismatch for: " + ", ".join(row_mismatches[:10])
        )
    grouped: dict[str, list[tuple[dict[str, Any], dict[str, Any]]]] = defaultdict(list)
    for occurrence_id in common:
        cand = candidate_by_id[occurrence_id]
        ref = native_by_id[occurrence_id]
        grouped[str(cand["row_id"])].append((cand, ref))
    clusters = list(grouped.values())
    pairing_counts = {
        "paired_occurrences": len(common),
        "candidate_only_occurrences": len(set(candidate_by_id) - set(native_by_id)),
        "native_only_occurrences": len(set(native_by_id) - set(candidate_by_id)),
        "paired_rows": len(clusters),
    }
    if len(clusters) < 2:
        return {
            "method": "paired row-cluster percentile bootstrap",
            **pairing_counts,
            "replicates": 0,
            "note": "fewer than two paired rows",
        }
    rng = random.Random(SEED + 1)
    exact_deltas: list[float] = []
    cer_deltas: list[float] = []
    for _ in range(replicates):
        sample: list[tuple[dict[str, Any], dict[str, Any]]] = []
        for _ in clusters:
            sample.extend(rng.choice(clusters))
        if not sample:
            continue
        cand_exact = sum(bool(cand["exact"]) for cand, _ in sample) / len(sample)
        native_exact = sum(bool(ref["exact"]) for _, ref in sample) / len(sample)
        exact_deltas.append(cand_exact - native_exact)
        cand_chars = sum(int(cand["reference_length"]) for cand, _ in sample)
        native_chars = sum(int(ref["reference_length"]) for _, ref in sample)
        if cand_chars and native_chars:
            cand_cer = sum(int(cand["distance"]) for cand, _ in sample) / cand_chars
            native_cer = sum(int(ref["distance"]) for _, ref in sample) / native_chars
            cer_deltas.append(cand_cer - native_cer)
    def bounds(values: list[float]) -> list[float] | None:
        if not values:
            return None
        values.sort()
        return [round(values[int((len(values) - 1) * 0.025)], 6),
                round(values[int((len(values) - 1) * 0.975)], 6)]
    exact_ci = bounds(exact_deltas)
    cer_ci = bounds(cer_deltas)

    def interval_direction(interval: list[float] | None) -> str:
        if interval is None:
            return "UNAVAILABLE"
        if interval[0] > 0:
            return "POSITIVE_INTERVAL"
        if interval[1] < 0:
            return "NEGATIVE_INTERVAL"
        return "CROSSES_ZERO"

    return {
        "method": "paired row-cluster percentile bootstrap",
        **pairing_counts,
        "seed": SEED + 1,
        "replicates": len(exact_deltas),
        "exact_rate_delta_candidate_minus_native_95pct_ci": exact_ci,
        "cer_delta_candidate_minus_native_95pct_ci": cer_ci,
        "exact_delta_interval_direction": interval_direction(exact_ci),
        "cer_delta_interval_direction": interval_direction(cer_ci),
        "interpretation": "paired diagnostic interval only; positive exact delta favors candidate, negative CER delta favors candidate. Interval direction is descriptive and is not a substitute for preregistered statistical inference or independent gold validation.",
    }


def _native_competitor_error_analysis(
    scored_by_engine: dict[str, list[dict[str, Any]]],
) -> dict[str, Any]:
    """Compare Kozak Kim with g2pK and g2p-ko on identical scored occurrences."""
    native_by_id = {str(item["occurrence_id"]): item for item in scored_by_engine.get("clippyfirst_native", [])}
    comparisons: dict[str, Any] = {}
    competitor_names = ("g2pk_0_9_4", "g2p_ko_1_0_0")
    indexed: dict[str, dict[str, dict[str, Any]]] = {}

    def view(item: dict[str, Any], broad: bool) -> dict[str, Any]:
        if not broad:
            return item
        candidate = item.get("broad_candidate")
        if not isinstance(candidate, dict):
            raise ValueError("broad candidate score missing from occurrence ledger")
        return {
            **item,
            "exact": bool(candidate["exact"]),
            "distance": int(candidate["distance"]),
            "reference_length": int(candidate["reference_length"]),
        }

    for name in competitor_names:
        candidate_by_id = {str(item["occurrence_id"]): item for item in scored_by_engine.get(name, [])}
        indexed[name] = candidate_by_id
        common_ids = sorted(set(native_by_id) & set(candidate_by_id))
        candidate_items = [candidate_by_id[key] for key in common_ids]
        native_items = [native_by_id[key] for key in common_ids]
        for left, right in zip(candidate_items, native_items):
            if str(left["row_id"]) != str(right["row_id"]) or str(left["token"]) != str(right["token"]):
                raise ValueError(f"{name}: paired occurrence identity mismatch at {left['occurrence_id']}")

        def summary(broad: bool) -> dict[str, Any]:
            candidate_view = [view(item, broad) for item in candidate_items]
            native_view = [view(item, broad) for item in native_items]
            if broad:
                cm, nm = _broad_candidate_metrics(candidate_items), _broad_candidate_metrics(native_items)
            else:
                cm, nm = _metrics(candidate_view), _metrics(native_view)
            category_counts: Counter[str] = Counter()
            worse: list[dict[str, Any]] = []
            for candidate, native in zip(candidate_view, native_view):
                if candidate["exact"] and native["exact"]:
                    category = "both_exact"
                elif candidate["exact"]:
                    category = "competitor_only_exact"
                elif native["exact"]:
                    category = "native_only_exact"
                else:
                    category = "both_not_exact"
                category_counts[category] += 1
                if int(native["distance"]) > int(candidate["distance"]):
                    worse.append({
                        "occurrence_id": native["occurrence_id"],
                        "row_id": native["row_id"],
                        "token": native["token"],
                        "gold": native["gold"],
                        "native_ipa": native.get("predicted"),
                        "competitor_ipa": candidate.get("predicted"),
                        "native_distance": native["distance"],
                        "competitor_distance": candidate["distance"],
                        "native_exact": native["exact"],
                        "competitor_exact": candidate["exact"],
                    })
            return {
                "paired_scored_occurrences": len(common_ids),
                "native": nm,
                "competitor": cm,
                "competitor_minus_native_exact_rate": (
                    round(cm["exact_match_rate"] - nm["exact_match_rate"], 6)
                    if cm["exact_match_rate"] is not None and nm["exact_match_rate"] is not None else None
                ),
                "competitor_minus_native_cer": (
                    round(cm["character_error_rate"] - nm["character_error_rate"], 6)
                    if cm["character_error_rate"] is not None and nm["character_error_rate"] is not None else None
                ),
                "exact_classification_counts": dict(sorted(category_counts.items())),
                "native_distance_worse_occurrences": worse,
            }

        comparisons[name] = {
            "strict": summary(False),
            "broad_candidate": summary(True),
        }

    common_triad = set(native_by_id)
    for name in competitor_names:
        common_triad &= set(indexed.get(name, {}))
    triad_cases: dict[str, list[dict[str, Any]]] = {
        "strict_native_not_exact_both_competitors_exact": [],
        "strict_native_distance_worse_than_both": [],
        "broad_native_not_exact_both_competitors_exact": [],
        "broad_native_distance_worse_than_both": [],
    }
    for occurrence_id in sorted(common_triad):
        native = native_by_id[occurrence_id]
        g2pk = indexed["g2pk_0_9_4"][occurrence_id]
        g2p_ko = indexed["g2p_ko_1_0_0"][occurrence_id]
        if str(native["row_id"]) != str(g2pk["row_id"]) or str(native["row_id"]) != str(g2p_ko["row_id"]):
            raise ValueError(f"triad row identity mismatch at {occurrence_id}")

        def add_case(key: str, broad: bool, condition: bool) -> None:
            if not condition:
                return
            n, a, b = view(native, broad), view(g2pk, broad), view(g2p_ko, broad)
            triad_cases[key].append({
                "occurrence_id": occurrence_id,
                "row_id": native["row_id"],
                "token": native["token"],
                "gold": native["gold"],
                "native_ipa": native.get("predicted"),
                "g2pk_ipa": g2pk.get("predicted"),
                "g2p_ko_ipa": g2p_ko.get("predicted"),
                "native_distance": n["distance"],
                "g2pk_distance": a["distance"],
                "g2p_ko_distance": b["distance"],
                "native_exact": n["exact"],
                "g2pk_exact": a["exact"],
                "g2p_ko_exact": b["exact"],
            })

        add_case(
            "strict_native_not_exact_both_competitors_exact", False,
            not native["exact"] and g2pk["exact"] and g2p_ko["exact"],
        )
        add_case(
            "strict_native_distance_worse_than_both", False,
            native["distance"] > g2pk["distance"] and native["distance"] > g2p_ko["distance"],
        )
        nb, ab, bb = view(native, True), view(g2pk, True), view(g2p_ko, True)
        add_case(
            "broad_native_not_exact_both_competitors_exact", True,
            not nb["exact"] and ab["exact"] and bb["exact"],
        )
        add_case(
            "broad_native_distance_worse_than_both", True,
            nb["distance"] > ab["distance"] and nb["distance"] > bb["distance"],
        )

    return {
        "comparisons": comparisons,
        "three_way_common_scored_occurrences": len(common_triad),
        "native_loses_to_both": {
            key: {"count": len(values), "occurrences": values}
            for key, values in triad_cases.items()
        },
        "interpretation": (
            "Occurrence-level differential analysis only. UGTPHON/SIGMORPHON annotations are not normative IPA gold; "
            "a lower edit distance is a review priority, not proof of a correct pronunciation."
        ),
    }


def _load_kog2p(root: Path) -> tuple[Callable[[str], str], str]:
    script = root / "g2p.py"
    rulebook = root / "rulebook.txt"
    if not script.is_file() or not rulebook.is_file():
        raise FileNotFoundError(f"KoG2P checkout incomplete: expected {script} and {rulebook}")
    saved_argv = sys.argv[:]
    try:
        sys.argv = [str(script)]
        spec = importlib.util.spec_from_file_location("clippyfirst_external_kog2p", script)
        if spec is None or spec.loader is None:
            raise ImportError("could not load pinned KoG2P module")
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
    finally:
        sys.argv = saved_argv
    rule_in, rule_out = module.readRules(module.ver_info[0], str(rulebook))
    def run(word: str) -> str:
        return module.graph2prono(word, rule_in, rule_out)
    return run, "KoG2P custom phone labels -> explicit project-side label-to-IPA adapter"


def _load_hama_batch(words: list[str]) -> tuple[Callable[[], dict[str, dict[str, str]]], str]:
    """Load HAMA once and use its documented text-splitting batch API."""
    from hama import G2PModel

    model = G2PModel()

    def run_batch() -> dict[str, dict[str, str]]:
        result = model.predict(
            " ".join(words),
            split_delimiter=r"\s+",
            output_delimiter=" ",
            preserve_literals="none",
        )
        value = getattr(result, "ipa", None)
        if not isinstance(value, str) or not value.strip():
            raise ValueError("HAMA returned no canonical IPA for the batch")
        tokens = value.split()
        if len(tokens) != len(words):
            raise ValueError(
                f"HAMA batch output count mismatch: expected {len(words)}, got {len(tokens)}"
            )
        mapped: dict[str, dict[str, str]] = {}
        for word, ipa in zip(words, tokens):
            if not ipa.strip():
                mapped[word] = {"error": "empty IPA token"}
            else:
                mapped[word] = {"ipa": ipa}
        return mapped

    return run_batch, (
        "hamanlp/hama commit fb81fe97e54c00b3f73192b9351f96fcd4427b03; "
        "G2PModel.predict(text, split_delimiter=r'\\s+', output_delimiter=' ').ipa; "
        "sentence-level batch; upstream LICENSE says MIT while python/pyproject.toml "
        "metadata says Apache-2.0; external checkout only"
    )


def _load_kokorog2p() -> tuple[Callable[[str], str], str]:
    """Load kokorog2p's explicit Korean IPA output without external lexicon lookup."""
    from kokorog2p.ko.g2p import KoreanG2P

    engine = KoreanG2P(
        output="ipa",
        morphology="off",
        use_dict=False,
        lexicons=(),
        use_espeak_fallback=False,
        use_goruut_fallback=False,
    )

    def run(word: str) -> str:
        value = engine.lookup(word)
        if not isinstance(value, str) or not value.strip():
            raise ValueError(f"kokorog2p returned no IPA for {word!r}")
        return value

    return run, (
        "kokorog2p==0.9.15 KoreanG2P(output='ipa', morphology='off', "
        "use_dict=False, lexicons=()); internal g2pK-derived rules, no external lexicon"
    )


def _load_hangul_to_ipa(root: Path) -> tuple[Callable[[str], str], str]:
    if not (root / "src" / "worker.py").is_file():
        raise FileNotFoundError(f"hangul_to_ipa checkout incomplete: {root}")
    sys.path.insert(0, str(root))
    try:
        from src.worker import convert  # type: ignore[import-not-found]
    except Exception:
        sys.path.pop(0)
        raise
    def run(word: str) -> str:
        return convert(word, convention="ipa", sep="")
    return run, "upstream IPA output, default rules_to_apply=pastcnhovr"


def _load_espeak(words: list[str]) -> tuple[dict[str, str], str]:
    from phonemizer import phonemize as espeak_phonemize
    # Use eSpeak's own IPA output; do not post-process it through the project G2P.
    rendered = espeak_phonemize(
        words, language="ko", backend="espeak", strip=True,
        preserve_punctuation=False, with_stress=False, njobs=1,
    )
    if isinstance(rendered, str):
        rendered = [rendered]
    if len(rendered) != len(words):
        raise ValueError(f"eSpeak returned {len(rendered)} results for {len(words)} words")
    return dict(zip(words, rendered)), "phonemizer==3.3.0 / eSpeak NG Korean voice; direct IPA output"


def _load_phonemize(path: Path, corpus: Path, output: Path, eligible_words: list[str]) -> tuple[dict[str, str], str]:
    adapter = Path(__file__).with_name("benchmark_phonemize_adapter.cjs")
    env = os.environ.copy()
    env["PHONEMIZE_BASELINE_DIR"] = str(path)
    command = ["node", str(adapter), "--corpus", str(corpus), "--output", str(output)]
    result = subprocess.run(command, check=False, capture_output=True, text=True, env=env)
    if result.returncode:
        raise RuntimeError(f"phonemize adapter exited {result.returncode}: {result.stderr[-1500:]}")
    data = json.loads(output.read_text(encoding="utf-8"))
    predictions = data.get("predictions")
    if not isinstance(predictions, dict):
        raise ValueError("phonemize adapter output has no predictions object")
    eligible = set(eligible_words)
    return {
        word: entry["ipa"] for word, entry in predictions.items()
        if word in eligible and isinstance(entry, dict) and isinstance(entry.get("ipa"), str)
    }, "phonemize@2.0.1 all-language preset; anyAscii=true and stripStress=true; direct IPA output"


def _load_rows_and_words(rows: list[dict[str, Any]]) -> tuple[list[dict[str, str]], list[str]]:
    items: list[dict[str, str]] = []
    unique: list[str] = []
    seen: set[str] = set()
    occurrence_id = 0
    for row in rows:
        for token in row["tokens"]:
            word = token.get("canonical", "")
            gold = token.get("phoneme", "")
            if not isinstance(word, str) or not _HANGUL_TOKEN.fullmatch(word):
                continue
            if not isinstance(gold, str) or not _gold_variants(gold):
                continue
            items.append({"occurrence_id": str(occurrence_id), "row_id": str(row["id"]), "word": word, "gold": gold})
            occurrence_id += 1
            if word not in seen:
                unique.append(word)
                seen.add(word)
    return items, unique


def _g2pk_surface_to_ipa(g2p: Callable[[str], str], word: str) -> str:
    """Render a g2pk surface Hangul form without reapplying native rules."""
    from korean_ukrainian.phonology import parse_syllables
    from korean_ukrainian.ipa import realize_syllables

    surface = g2p(word)
    if not isinstance(surface, str):
        raise TypeError(f"g2pk returned {type(surface).__name__}")
    surface = "".join(surface.split())
    if not _HANGUL_TOKEN.fullmatch(surface):
        raise ValueError(f"not a single Hangul surface form: {surface!r}")
    return realize_syllables(parse_syllables(surface), level="broad")["ipa"]


def _g2p_ko_result_to_ipa(result: Any, word: str) -> str:
    """Convert one complete g2p-ko result's Korean surface pronunciation to broad IPA."""
    if not getattr(result, "complete", False):
        raise ValueError(f"g2p-ko did not complete for {word!r}")
    surface = getattr(result, "surface_pronunciation", None)
    if not isinstance(surface, str):
        raise TypeError(f"g2p-ko returned {type(surface).__name__} surface pronunciation")
    surface = "".join(surface.split())
    if not _HANGUL_TOKEN.fullmatch(surface):
        raise ValueError(f"g2p-ko returned a non-Hangul surface form: {surface!r}")
    from korean_ukrainian.phonology import parse_syllables
    from korean_ukrainian.ipa import realize_syllables
    return realize_syllables(parse_syllables(surface), level="broad")["ipa"]


def _load_g2p_ko() -> tuple[Callable[[str], str], str]:
    """Load g2p-ko's morphology-aware surface pronunciation as a comparison candidate.

    Its output is Korean pronunciation spelling, not IPA. The shared broad-IPA
    renderer is an explicit adapter boundary; no native G2P rules are reapplied.
    """
    from g2p_ko import G2P

    engine = G2P()

    def run(word: str) -> str:
        return _g2p_ko_result_to_ipa(engine.convert(word, normalize=False), word)

    return run, (
        "smbslt3/g2p-korean commit fc382a3f17e70b605b271cad8c87dd571284e5b3 "
        "(g2p-ko 1.0.0, MIT; kiwipiepy==0.23.2); normalize=False; "
        "surface pronunciation -> shared broad-IPA renderer; comparison-only"
    )


def _compose_kog2padvanced_surface(surface: str, join_jamos: Callable[[str], str]) -> str:
    """Compose mixed precomposed Hangul and compatibility jamo deterministically."""
    compatibility = "ㄱㄲㄳㄴㄵㄶㄷㄸㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅃㅄㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"
    vowels = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"
    # An isolated compatibility vowel following a complete syllable is an
    # onset-less syllable in the upstream output; add ㅇ before composing.
    surface = re.sub(rf"(?<![{re.escape(compatibility)}])([{re.escape(vowels)}])", r"ㅇ\1", surface)
    return unicodedata.normalize("NFC", join_jamos(surface))


def _load_kog2padvanced_batch(root: Path, words: list[str]) -> tuple[Callable[[], dict[str, dict[str, str]]], str]:
    """Load upstream KoG2Padvanced without copying its source into this repository.

    The upstream function uses relative dictionary paths and initializes Kkma
    internally, so it is evaluated as a sentence-level batch. Its Hangul surface
    output is rendered through the same explicit project IPA adapter as g2pk.
    """
    module_path = root / "G2P" / "KoG2Padvanced.py"
    required = [
        module_path,
        root / "G2P" / "KoG2P.py",
        root / "G2P" / "Dic" / "rulebook.txt",
        root / "G2P" / "Dic" / "nSheetWords.csv",
        root / "G2P" / "Dic" / "KoG2PDic.txt",
    ]
    if any(not path.is_file() for path in required):
        raise FileNotFoundError(f"KoG2Padvanced checkout incomplete under {root}")
    sys.path.insert(0, str(root))
    original_cwd = Path.cwd()
    try:
        os.chdir(root)
        module = importlib.import_module("G2P.KoG2Padvanced")
    finally:
        os.chdir(original_cwd)

    def run_batch() -> dict[str, dict[str, str]]:
        current_cwd = Path.cwd()
        try:
            os.chdir(root)
            surface = module.KoG2Padvanced(" ".join(words))
        finally:
            os.chdir(current_cwd)
        if not isinstance(surface, str):
            raise TypeError(f"KoG2Padvanced returned {type(surface).__name__}")
        output_words = surface.split()
        if len(output_words) != len(words):
            raise ValueError(
                f"KoG2Padvanced changed token count: expected {len(words)}, got {len(output_words)}"
            )
        from korean_ukrainian.phonology import parse_syllables
        from korean_ukrainian.ipa import realize_syllables

        mapped: dict[str, dict[str, str]] = {}
        for word, raw_output in zip(words, output_words):
            try:
                output = _compose_kog2padvanced_surface(raw_output, module.join_jamos)
                if not _HANGUL_TOKEN.fullmatch(output):
                    raise ValueError(f"non-Hangul surface after jamo composition: {output!r}")
                mapped[word] = {"ipa": realize_syllables(parse_syllables(output), level="broad")["ipa"]}
            except Exception as exc:
                mapped[word] = {"error": f"{type(exc).__name__}: {exc}", "surface": raw_output}
        return mapped

    return run_batch, (
        "seongmin-mun/KoG2Padvanced commit 491b2d7269a4666b0d7556efb26755219f861163; "
        "upstream Hangul output -> project broad-IPA renderer; batch mode; "
        "upstream repository has no declared license, not vendored"
    )


def evaluate(rows: list[dict[str, Any]], args: argparse.Namespace) -> dict[str, Any]:
    from korean_ukrainian.pipeline import phoneticize_korean
    from korean_ukrainian.phonology import parse_syllables
    from korean_ukrainian.ipa import realize_syllables
    from g2pk import G2p

    items, words = _load_rows_and_words(rows)
    predictions: dict[str, dict[str, Any]] = {}
    engine_meta: dict[str, dict[str, Any]] = {}

    def execute(name: str, source: str, fn: Callable[[str], str], adapter: str) -> None:
        output: dict[str, Any] = {}
        errors: list[dict[str, str]] = []
        per_word_ms: list[float] = []
        repeat_totals_ms: list[float] = []
        repeat_word_latencies_ms: list[float] = []
        # One warm-up call is recorded separately and excluded from reported timings.
        try:
            if words:
                fn(words[0])
        except Exception:
            pass
        engine_started = time.perf_counter()
        for word in words:
            word_started = time.perf_counter()
            try:
                value = fn(word)
                if not isinstance(value, str) or not value.strip():
                    raise ValueError(f"empty or non-string output: {value!r}")
                output[word] = {"ipa": value}
            except Exception as exc:
                output[word] = {"error": f"{type(exc).__name__}: {exc}"}
                if len(errors) < 30:
                    errors.append({"word": word, "error": output[word]["error"]})
            finally:
                per_word_ms.append((time.perf_counter() - word_started) * 1000)
        elapsed_ms = (time.perf_counter() - engine_started) * 1000
        for _ in range(max(0, args.timing_repetitions)):
            repeat_started = time.perf_counter()
            for word in words:
                word_started = time.perf_counter()
                try:
                    value = fn(word)
                    if not isinstance(value, str) or not value.strip():
                        raise ValueError("empty or non-string output during repeat timing")
                except Exception:
                    pass
                finally:
                    repeat_word_latencies_ms.append((time.perf_counter() - word_started) * 1000)
            repeat_totals_ms.append((time.perf_counter() - repeat_started) * 1000)
        predictions[name] = output
        engine_meta[name] = {
            "status": "PARTIAL" if errors else "AVAILABLE",
            "source": source, "adapter": adapter,
            "unique_words": len(words), "outputs": len(words) - len(errors),
            "engine_errors": len(errors), "error_examples": errors,
            "runtime": {
                "total_ms": round(elapsed_ms, 3),
                "throughput_words_per_second": round(len(words) / (elapsed_ms / 1000), 3) if elapsed_ms > 0 else None,
                "per_word_latency": _latency_summary(per_word_ms),
                "repeatability": {
                    "warmup_calls_excluded": 1 if words else 0,
                    "measured_repetitions": len(repeat_totals_ms),
                    "total_ms_samples": [round(x, 3) for x in repeat_totals_ms],
                    "total_ms_median": round(statistics.median(repeat_totals_ms), 3) if repeat_totals_ms else None,
                    "total_ms_min": round(min(repeat_totals_ms), 3) if repeat_totals_ms else None,
                    "total_ms_max": round(max(repeat_totals_ms), 3) if repeat_totals_ms else None,
                    "per_word_latency": _latency_summary(repeat_word_latencies_ms),
                    "method": "same unique-word list repeated in the same process after one warm-up; includes Python adapter overhead",
                },
                "timing_scope": "unique-word engine calls; includes Python adapter overhead, excludes corpus loading and scoring",
            },
        }

    execute(
        "clippyfirst_native", "ClippyFirst native Python research engine",
        lambda word: _native_ipa(phoneticize_korean, word),
        "native public pipeline output; unresolved predictions are abstentions",
    )
    g2p = G2p()
    execute("g2pk_0_9_4", "g2pk==0.9.4",
            lambda word: _g2pk_surface_to_ipa(g2p, word),
            "g2pk surface Hangul -> project segment renderer; native rules not rerun")

    try:
        g2p_ko_fn, g2p_ko_adapter = _load_g2p_ko()
        execute(
            "g2p_ko_1_0_0",
            "smbslt3/g2p-korean commit fc382a3f17e70b605b271cad8c87dd571284e5b3",
            g2p_ko_fn,
            g2p_ko_adapter,
        )
    except Exception as exc:
        predictions["g2p_ko_1_0_0"] = {}
        engine_meta["g2p_ko_1_0_0"] = {
            "status": "BLOCKED_OR_ERROR",
            "source": "smbslt3/g2p-korean commit fc382a3f17e70b605b271cad8c87dd571284e5b3",
            "adapter": "surface pronunciation -> shared broad-IPA renderer; normalize=False",
            "engine_errors": len(words),
            "error_examples": [{"error": f"{type(exc).__name__}: {exc}"}],
        }

    try:
        kog2p_fn, kog2p_adapter = _load_kog2p(args.kog2p_root)
        execute("KoG2P_2019", "scarletcho/KoG2P commit cbc69bbe1439862364d4ffd1552f59b930f655c7",
                lambda word: kog2p_phones_to_ipa(kog2p_fn(word)), kog2p_adapter)
    except Exception as exc:
        predictions["KoG2P_2019"] = {}
        engine_meta["KoG2P_2019"] = {
            "status": "BLOCKED_OR_ERROR", "source": "scarletcho/KoG2P commit cbc69bbe1439862364d4ffd1552f59b930f655c7",
            "adapter": "custom phone labels -> explicit IPA mapping",
            "engine_errors": len(words), "error_examples": [{"error": f"{type(exc).__name__}: {exc}"}],
        }

    try:
        hama_batch, hama_adapter = _load_hama_batch(words)
        hama_started = time.perf_counter()
        hama_map = hama_batch()
        hama_elapsed_ms = (time.perf_counter() - hama_started) * 1000
        hama_repeat_totals_ms = []
        for _ in range(max(0, args.timing_repetitions)):
            repeat_started = time.perf_counter()
            hama_batch()
            hama_repeat_totals_ms.append((time.perf_counter() - repeat_started) * 1000)
        hama_predictions = {
            word: value for word, value in hama_map.items()
            if isinstance(value, dict) and isinstance(value.get("ipa"), str)
        }
        hama_errors = [
            {"word": word, **value} for word, value in hama_map.items()
            if not isinstance(value, dict) or not isinstance(value.get("ipa"), str)
        ]
        predictions["hama_1_7_0"] = {
            word: {"ipa": value["ipa"]} if isinstance(value, dict) and isinstance(value.get("ipa"), str)
            else {"error": value.get("error", "invalid output")} for word, value in hama_map.items()
        }
        engine_meta["hama_1_7_0"] = {
            "status": "AVAILABLE" if len(hama_predictions) == len(words) else ("PARTIAL" if hama_predictions else "BLOCKED_OR_ERROR"),
            "source": "hamanlp/hama commit fb81fe97e54c00b3f73192b9351f96fcd4427b03",
            "adapter": hama_adapter,
            "unique_words": len(words), "outputs": len(hama_predictions),
            "engine_errors": len(hama_errors), "error_examples": hama_errors[:10],
            "runtime": {
                "total_ms": round(hama_elapsed_ms, 3),
                "throughput_words_per_second": round(len(words) / (hama_elapsed_ms / 1000), 3) if hama_elapsed_ms else None,
                "repeatability": {
                    "warmup_calls_excluded": 1,
                    "measured_repetitions": len(hama_repeat_totals_ms),
                    "total_ms_samples": [round(x, 3) for x in hama_repeat_totals_ms],
                    "total_ms_median": round(statistics.median(hama_repeat_totals_ms), 3) if hama_repeat_totals_ms else None,
                    "total_ms_min": round(min(hama_repeat_totals_ms), 3) if hama_repeat_totals_ms else None,
                    "total_ms_max": round(max(hama_repeat_totals_ms), 3) if hama_repeat_totals_ms else None,
                    "method": "one scored full-batch call precedes repeated batch timing samples",
                },
                "timing_scope": "one sentence-level HAMA batch call; includes model inference and IPA splitting; not comparable with per-word timings",
            },
        }
    except Exception as exc:
        predictions["hama_1_7_0"] = {}
        engine_meta["hama_1_7_0"] = {
            "status": "BLOCKED_OR_ERROR",
            "source": "hamanlp/hama commit fb81fe97e54c00b3f73192b9351f96fcd4427b03",
            "adapter": "G2PModel.predict(text, split_delimiter, output_delimiter).ipa batch output",
            "engine_errors": len(words),
            "error_examples": [{"error": f"{type(exc).__name__}: {exc}"}],
        }

    try:
        kokoro_fn, kokoro_adapter = _load_kokorog2p()
        execute(
            "kokorog2p_0_9_15",
            "buchwandler/kokorog2p==0.9.15 (Apache-2.0)",
            kokoro_fn,
            kokoro_adapter,
        )
    except Exception as exc:
        predictions["kokorog2p_0_9_15"] = {}
        engine_meta["kokorog2p_0_9_15"] = {
            "status": "BLOCKED_OR_ERROR",
            "source": "buchwandler/kokorog2p==0.9.15 (Apache-2.0)",
            "adapter": "direct KoreanG2P output='ipa'; lexicon lookup disabled",
            "engine_errors": len(words),
            "error_examples": [{"error": f"{type(exc).__name__}: {exc}"}],
        }

    try:
        advanced_batch, advanced_adapter = _load_kog2padvanced_batch(args.kog2padvanced_root, words)
        advanced_started = time.perf_counter()
        advanced_map = advanced_batch()
        advanced_elapsed_ms = (time.perf_counter() - advanced_started) * 1000
        advanced_repeat_totals_ms = []
        for _ in range(max(0, args.timing_repetitions)):
            repeat_started = time.perf_counter()
            advanced_batch()
            advanced_repeat_totals_ms.append((time.perf_counter() - repeat_started) * 1000)
        advanced_predictions = {word: value for word, value in advanced_map.items() if isinstance(value, dict) and isinstance(value.get("ipa"), str)}
        advanced_errors = [
            {"word": word, **value} for word, value in advanced_map.items()
            if not isinstance(value, dict) or not isinstance(value.get("ipa"), str)
        ]
        predictions["KoG2Padvanced_2022"] = {
            word: {"ipa": value["ipa"]} if isinstance(value, dict) and isinstance(value.get("ipa"), str)
            else {"error": value.get("error", "invalid output")} for word, value in advanced_map.items()
        }
        engine_meta["KoG2Padvanced_2022"] = {
            "status": "AVAILABLE" if len(advanced_predictions) == len(words) else ("PARTIAL" if advanced_predictions else "BLOCKED_OR_ERROR"),
            "source": "seongmin-mun/KoG2Padvanced commit 491b2d7269a4666b0d7556efb26755219f861163",
            "adapter": advanced_adapter,
            "unique_words": len(words), "outputs": len(advanced_predictions),
            "engine_errors": len(advanced_errors), "error_examples": advanced_errors[:10],
            "runtime": {
                "total_ms": round(advanced_elapsed_ms, 3),
                "throughput_words_per_second": round(len(words) / (advanced_elapsed_ms / 1000), 3) if advanced_elapsed_ms else None,
                "repeatability": {
                    "warmup_calls_excluded": 1,
                    "measured_repetitions": len(advanced_repeat_totals_ms),
                    "total_ms_samples": [round(x, 3) for x in advanced_repeat_totals_ms],
                    "total_ms_median": round(statistics.median(advanced_repeat_totals_ms), 3) if advanced_repeat_totals_ms else None,
                    "total_ms_min": round(min(advanced_repeat_totals_ms), 3) if advanced_repeat_totals_ms else None,
                    "total_ms_max": round(max(advanced_repeat_totals_ms), 3) if advanced_repeat_totals_ms else None,
                    "method": "one scored full-batch call precedes repeated full-corpus timing samples; each call initializes Kkma",
                },
                "timing_scope": "one sentence-level batch call; includes Kkma initialization and shared IPA adapter; not comparable with per-word timing",
            },
        }
    except Exception as exc:
        predictions["KoG2Padvanced_2022"] = {}
        engine_meta["KoG2Padvanced_2022"] = {
            "status": "BLOCKED_OR_ERROR",
            "source": "seongmin-mun/KoG2Padvanced commit 491b2d7269a4666b0d7556efb26755219f861163",
            "adapter": "upstream Hangul output -> project broad-IPA renderer; no source vendoring",
            "engine_errors": len(words),
            "error_examples": [{"error": f"{type(exc).__name__}: {exc}"}],
        }

    try:
        hangul_fn, hangul_adapter = _load_hangul_to_ipa(args.hangul_to_ipa_root)
        execute("hangul_to_ipa_2026", "stannam/hangul_to_ipa commit 942abf132ea969a7e3476a1487c06710fb8db74b",
                hangul_fn, hangul_adapter)
    except Exception as exc:
        predictions["hangul_to_ipa_2026"] = {}
        engine_meta["hangul_to_ipa_2026"] = {
            "status": "BLOCKED_OR_ERROR", "source": "stannam/hangul_to_ipa commit 942abf132ea969a7e3476a1487c06710fb8db74b",
            "adapter": "direct upstream IPA output",
            "engine_errors": len(words), "error_examples": [{"error": f"{type(exc).__name__}: {exc}"}],
        }

    try:
        espeak_started = time.perf_counter()
        espeak_map, espeak_adapter = _load_espeak(words)
        espeak_elapsed_ms = (time.perf_counter() - espeak_started) * 1000
        espeak_repeat_totals_ms = []
        for _ in range(max(0, args.timing_repetitions)):
            repeat_started = time.perf_counter()
            _load_espeak(words)
            espeak_repeat_totals_ms.append((time.perf_counter() - repeat_started) * 1000)
        predictions["espeak_ng_ko"] = {word: {"ipa": ipa} for word, ipa in espeak_map.items()}
        engine_meta["espeak_ng_ko"] = {
            "status": "AVAILABLE" if len(espeak_map) == len(words) else "PARTIAL",
            "source": "eSpeak NG via phonemizer==3.3.0",
            "adapter": espeak_adapter, "unique_words": len(words), "outputs": len(espeak_map),
            "engine_errors": len(words) - len(espeak_map), "error_examples": [],
            "runtime": {
                "total_ms": round(espeak_elapsed_ms, 3),
                "throughput_words_per_second": round(len(espeak_map) / (espeak_elapsed_ms / 1000), 3) if espeak_elapsed_ms > 0 else None,
                "repeatability": {
                    "warmup_calls_excluded": 1,
                    "measured_repetitions": len(espeak_repeat_totals_ms),
                    "total_ms_samples": [round(x, 3) for x in espeak_repeat_totals_ms],
                    "total_ms_median": round(statistics.median(espeak_repeat_totals_ms), 3) if espeak_repeat_totals_ms else None,
                    "total_ms_min": round(min(espeak_repeat_totals_ms), 3) if espeak_repeat_totals_ms else None,
                    "total_ms_max": round(max(espeak_repeat_totals_ms), 3) if espeak_repeat_totals_ms else None,
                    "method": "one scored batch call precedes repeated full-batch timing samples; backend is warm in later samples",
                },
                "timing_scope": "one batched phonemizer call including backend startup; not directly comparable with per-word timings",
            },
        }
    except Exception as exc:
        predictions["espeak_ng_ko"] = {}
        engine_meta["espeak_ng_ko"] = {
            "status": "BLOCKED_OR_ERROR", "source": "eSpeak NG via phonemizer==3.3.0",
            "adapter": "direct eSpeak IPA output",
            "engine_errors": len(words), "error_examples": [{"error": f"{type(exc).__name__}: {exc}"}],
        }

    try:
        phonemize_started = time.perf_counter()
        phonemize_map, phonemize_adapter = _load_phonemize(
            args.phonemize_root, args.corpus, args.phonemize_output, words,
        )
        phonemize_elapsed_ms = (time.perf_counter() - phonemize_started) * 1000
        phonemize_repeat_totals_ms = []
        for _ in range(max(0, args.timing_repetitions)):
            repeat_started = time.perf_counter()
            _load_phonemize(args.phonemize_root, args.corpus, args.phonemize_output, words)
            phonemize_repeat_totals_ms.append((time.perf_counter() - repeat_started) * 1000)
        predictions["phonemize_2_0_1"] = {word: {"ipa": ipa} for word, ipa in phonemize_map.items()}
        engine_meta["phonemize_2_0_1"] = {
            "status": "AVAILABLE" if len(phonemize_map) == len(words) else "PARTIAL",
            "source": "hans00/phonemize npm package 2.0.1",
            "adapter": phonemize_adapter, "unique_words": len(words), "outputs": len(phonemize_map),
            "engine_errors": len(words) - len(phonemize_map), "error_examples": [],
            "runtime": {
                "total_ms": round(phonemize_elapsed_ms, 3),
                "throughput_words_per_second": round(len(phonemize_map) / (phonemize_elapsed_ms / 1000), 3) if phonemize_elapsed_ms > 0 else None,
                "repeatability": {
                    "warmup_calls_excluded": 1,
                    "measured_repetitions": len(phonemize_repeat_totals_ms),
                    "total_ms_samples": [round(x, 3) for x in phonemize_repeat_totals_ms],
                    "total_ms_median": round(statistics.median(phonemize_repeat_totals_ms), 3) if phonemize_repeat_totals_ms else None,
                    "total_ms_min": round(min(phonemize_repeat_totals_ms), 3) if phonemize_repeat_totals_ms else None,
                    "total_ms_max": round(max(phonemize_repeat_totals_ms), 3) if phonemize_repeat_totals_ms else None,
                    "method": "one scored Node batch call precedes repeated subprocess/batch timing samples",
                },
                "timing_scope": "includes Node subprocess startup and batch processing; not directly comparable with per-word timings",
            },
        }
    except Exception as exc:
        predictions["phonemize_2_0_1"] = {}
        engine_meta["phonemize_2_0_1"] = {
            "status": "BLOCKED_OR_ERROR", "source": "hans00/phonemize npm package 2.0.1",
            "adapter": "direct IPA output",
            "engine_errors": len(words), "error_examples": [{"error": f"{type(exc).__name__}: {exc}"}],
        }

    scored_by_engine: dict[str, list[dict[str, Any]]] = {name: [] for name in predictions}
    errors_by_engine: dict[str, int] = {name: 0 for name in predictions}
    unresolved_native = 0
    mismatch_details: list[dict[str, Any]] = []

    # Re-evaluate native separately to preserve its explicit abstention state.
    native_cache: dict[str, dict[str, Any]] = {}
    ablated_native_cache: dict[str, dict[str, Any]] = {}
    for word in words:
        try:
            result = phoneticize_korean(word)
            ipa_payload = result.get("ipa", {})
            research_entries = [
                {"input_kind": trace.get("input_kind"), "source": trace.get("source")}
                for trace in result.get("rules", [])
                if trace.get("input_kind") in {"kozak-research-only", "variant-aware-research"}
                and trace.get("status") == "lexical-override"
            ]
            native_cache[word] = {
                "ipa": ipa_payload.get("ipa"),
                "surface_hangul": result.get("surface_hangul"),
                "ipa_profile": ipa_payload.get("ipa_profile"),
                "ipa_profile_version": ipa_payload.get("ipa_profile_version"),
                "ipa_profile_level": ipa_payload.get("ipa_profile_level"),
                "ipa_profile_status": ipa_payload.get("ipa_profile_status"),
                "unresolved": result.get("pronunciation_status") == "unresolved",
                "reason": result.get("ipa_status_reason"),
                "unresolved_contexts": result.get("unresolved_contexts", []),
                "research_lexical_entries": research_entries,
            }
            ablated = phoneticize_korean(word, include_research_lexical=False)
            ablated_native_cache[word] = {
                "ipa": ablated.get("ipa", {}).get("ipa"),
                "unresolved": ablated.get("pronunciation_status") == "unresolved",
                "reason": ablated.get("ipa_status_reason"),
            }
        except Exception as exc:
            native_cache[word] = {"error": f"{type(exc).__name__}: {exc}"}
            ablated_native_cache[word] = {"error": f"{type(exc).__name__}: {exc}"}
    native_abstentions_unique = sum(bool(value.get("unresolved")) for value in native_cache.values())
    native_runtime_errors_unique = sum(bool(value.get("error")) for value in native_cache.values())
    engine_meta["clippyfirst_native"].update({
        "status": "PARTIAL" if native_abstentions_unique or native_runtime_errors_unique else "AVAILABLE",
        "outputs": len(words) - native_abstentions_unique - native_runtime_errors_unique,
        "engine_errors": native_runtime_errors_unique,
        "abstentions": native_abstentions_unique,
        "error_examples": [
            {"word": word, "error": value.get("error") or value.get("reason") or "unresolved"}
            for word, value in native_cache.items()
            if value.get("error") or value.get("unresolved")
        ][:30],
    })

    for item in items:
        word, gold = item["word"], item["gold"]
        row_id = item["row_id"]
        for name, engine_predictions in predictions.items():
            entry = engine_predictions.get(word)
            if name == "clippyfirst_native":
                native = native_cache.get(word, {})
                if native.get("unresolved"):
                    unresolved_native += 1
                    continue
                if native.get("error") or not native.get("ipa"):
                    errors_by_engine[name] += 1
                    continue
                raw_prediction = native["ipa"]
            else:
                if not entry or entry.get("error") or not entry.get("ipa"):
                    errors_by_engine[name] += 1
                    continue
                raw_prediction = entry["ipa"]
            try:
                scored = _score(raw_prediction, gold, name)
                scored.update({"occurrence_id": item["occurrence_id"], "row_id": row_id, "token": word, "gold": gold})
                scored_by_engine[name].append(scored)
            except Exception:
                errors_by_engine[name] += 1

    native_scored = scored_by_engine["clippyfirst_native"]
    engine_results: dict[str, Any] = {}
    for name, scored in scored_by_engine.items():
        attempted = len(items)
        metrics = _metrics(scored)
        broad_metrics = _broad_candidate_metrics(scored)
        result: dict[str, Any] = {
            **metrics,
            "broad_candidate": {
                **broad_metrics,
                "coverage_adjusted_exact_match_rate": (
                    round(broad_metrics["exact_matches"] / attempted, 6) if attempted else None
                ),
                "bootstrap_95pct_ci": _bootstrap_ci(_broad_candidate_scoring_items(scored)),
            },
            "attempted_tokens": attempted,
            "coverage": round(len(scored) / attempted, 6) if attempted else None,
            "coverage_adjusted_exact_match_rate": round(metrics["exact_matches"] / attempted, 6) if attempted else None,
            "abstentions_or_unresolved": unresolved_native if name == "clippyfirst_native" else 0,
            "engine_errors_on_token_loop": errors_by_engine[name],
            "unique_word_engine_status": engine_meta[name],
            "bootstrap_95pct_ci": _bootstrap_ci(scored),
        }
        if name != "clippyfirst_native":
            by_key = {x["occurrence_id"]: x for x in scored}
            native_by_key = {x["occurrence_id"]: x for x in native_scored}
            keys = sorted(set(by_key) & set(native_by_key))
            paired_candidate = [by_key[k] for k in keys]
            paired_native = [native_by_key[k] for k in keys]
            cm, nm = _metrics(paired_candidate), _metrics(paired_native)
            broad_cm = _broad_candidate_metrics(paired_candidate)
            broad_nm = _broad_candidate_metrics(paired_native)
            result["paired_with_native"] = {
                "paired_tokens": len(keys),
                "candidate": cm, "native": nm,
                "broad_candidate": {
                    "candidate": broad_cm,
                    "native": broad_nm,
                    "exact_rate_delta_candidate_minus_native": (
                        round(broad_cm["exact_match_rate"] - broad_nm["exact_match_rate"], 6)
                        if broad_cm["exact_match_rate"] is not None and broad_nm["exact_match_rate"] is not None else None
                    ),
                    "cer_delta_candidate_minus_native": (
                        round(broad_cm["character_error_rate"] - broad_nm["character_error_rate"], 6)
                        if broad_cm["character_error_rate"] is not None and broad_nm["character_error_rate"] is not None else None
                    ),
                    "paired_bootstrap_delta_95pct_ci": _paired_bootstrap_delta_ci(
                        _broad_candidate_scoring_items(paired_candidate),
                        _broad_candidate_scoring_items(paired_native),
                    ),
                },
                "exact_rate_delta_candidate_minus_native": (
                    round(cm["exact_match_rate"] - nm["exact_match_rate"], 6)
                    if cm["exact_match_rate"] is not None and nm["exact_match_rate"] is not None else None
                ),
                "cer_delta_candidate_minus_native": (
                    round(cm["character_error_rate"] - nm["character_error_rate"], 6)
                    if cm["character_error_rate"] is not None and nm["character_error_rate"] is not None else None
                ),
                "candidate_bootstrap_95pct_ci": _bootstrap_ci(paired_candidate),
                "native_bootstrap_95pct_ci": _bootstrap_ci(paired_native),
                "paired_bootstrap_delta_95pct_ci": _paired_bootstrap_delta_ci(paired_candidate, paired_native),
            }
        engine_results[name] = result

    # Store representative errors without dumping every token or external corpus text.
    for item in items:
        word, gold, row_id = item["word"], item["gold"], item["row_id"]
        native = native_cache.get(word, {})
        row: dict[str, Any] = {"row_id": row_id, "token": word, "gold": gold}
        any_error = False
        for name, engine_predictions in predictions.items():
            if name == "clippyfirst_native":
                entry = native
            else:
                entry = engine_predictions.get(word, {})
            value = entry.get("ipa") if isinstance(entry, dict) else None
            if entry.get("error") or entry.get("unresolved") or not value:
                row[name] = {"status": "unresolved_or_error", "reason": entry.get("error") or entry.get("reason")}
                any_error = True
                continue
            scored = _score(value, gold, name)
            row[name] = {"ipa": value, "exact": scored["exact"], "distance": scored["distance"]}
            if not scored["exact"]:
                any_error = True
        if any_error and len(mismatch_details) < 250:
            mismatch_details.append(row)

    # Preserve every abstained token occurrence, not just a truncated sample.
    # Repeated words in separate rows count as separate occurrences.
    native_abstention_audit: list[dict[str, Any]] = []
    unresolved_context_counts: dict[str, int] = defaultdict(int)
    for item in items:
        native = native_cache.get(item["word"], {})
        if not native.get("unresolved"):
            continue
        contexts = native.get("unresolved_contexts", [])
        for context in contexts:
            label = str(context.get("rule_id") or "unknown_rule") + ":" + str(
                context.get("reason") or "unspecified_reason"
            )
            unresolved_context_counts[label] += 1
        occurrence: dict[str, Any] = {
            "occurrence_id": item["occurrence_id"],
            "row_id": item["row_id"],
            "token": item["word"],
            "gold": item["gold"],
            "native_status": "unresolved",
            "native_reason": native.get("reason"),
            "unresolved_contexts": contexts,
            "candidate_outputs": {},
        }
        for name, engine_predictions in predictions.items():
            if name == "clippyfirst_native":
                continue
            candidate = engine_predictions.get(item["word"], {})
            value = candidate.get("ipa") if isinstance(candidate, dict) else None
            if isinstance(value, str) and value:
                scored_candidate = _score(value, item["gold"], name)
                occurrence["candidate_outputs"][name] = {
                    "ipa": value,
                    "exact": scored_candidate["exact"],
                    "distance": scored_candidate["distance"],
                }
            else:
                occurrence["candidate_outputs"][name] = {
                    "status": "error_or_no_output",
                    "reason": candidate.get("error") if isinstance(candidate, dict) else None,
                }
        native_abstention_audit.append(occurrence)

    # Keep the complete native-vs-g2pk occurrence-level ledger in the artifact.
    # The capped multi-engine mismatch sample is useful for quick reading but
    # cannot support a full error count or explain aggregate score differences.
    g2pk_predictions = predictions.get("g2pk_0_9_4", {})
    pairwise_audit = _build_pairwise_engine_audit(items, native_cache, g2pk_predictions, candidate_name="g2pk_0_9_4")
    native_g2pk_pairwise_audit = pairwise_audit["occurrences"]
    pairwise_category_counts = Counter(pairwise_audit["category_counts"])
    research_lexical_ablation_audit = _build_research_lexical_ablation_audit(items, native_cache, ablated_native_cache)

    return {
        "benchmark": args.benchmark_name,
        "benchmark_version": "multi-engine-ipa-diagnostic-v7",
        "broad_candidate_benchmark": "broad-candidate-ipa-v3",
        "dataset_source": args.dataset_source,
        "native_abstention_audit": {
            "occurrence_count": len(native_abstention_audit),
            "unique_words": len({item["token"] for item in native_abstention_audit}),
            "context_counts": dict(sorted(unresolved_context_counts.items())),
            "occurrences": native_abstention_audit,
            "interpretation": "diagnostic triage only; external predictions are not gold and must not be copied into production rules without source adjudication",
        },
        "purpose": "diagnostic G2P comparison only; this dataset is not a normative NIKL acceptance set and this benchmark does not score Ukrainian orthography",
        "dataset_rows": len(rows),
        "eligible_token_occurrences": len(items),
        "unique_hangul_words": len(words),
        "normalization": {
            "normalization_contract": "multi-engine-prediction-only-diacritic-normalization-v3",
            "function": "benchmark_ugtphon_ko.normalize_ipa",
            "rules": "NFD canonicalization and g->ɡ are normalized for comparison; tie bars and selected narrow quality diacritics are removed from prediction samples only and preserved in gold references; prediction syllable dots are removed only for clippyfirst_native and clippyfirst_narrow_v36, retained for all external engines; gold-side reference dots are preserved",
            "prediction_diacritic_contract": "prediction-only-selected-quality-diacritics-v1",
            "prediction_quality_diacritics_removed": ["U+031D", "U+0339", "U+031E", "U+0320"],
            "gold_diacritic_policy": "preserve-all-present-diacritics",
            "prediction_tie_bar_contract": "prediction-only-affricate-tie-bar-removal-v1",
            "gold_tie_bar_policy": "preserve-present-affricate-tie-bars",
            "gold_variants": "CER, PER and feature proxy independently select the best comma-separated IPA alternative for their own metric",
        },
        "dot_only_normalization": {
            "contract": "engine-owned-prediction-only-syllable-dot-normalization-v2",
            "prediction_policy": "remove U+002E only for clippyfirst_native and clippyfirst_narrow_v36; preserve U+002E for all nine packaged external engines",
            "rules": "NFC canonicalization; dot handling follows engine ownership; all phonetic features are preserved",
            "gold_variants": "Reference-side syllable dots are preserved exactly; only Native and Narrow predictions have U+002E removed",
        },
        "broad_candidate_profile": {
            **_BROAD_CANDIDATE_PROFILE,
            "diacritic_application_policy": "selected quality diacritics removed from prediction only; gold references retain them",
            "gold_reference_policy": "NFC-only; no broad-candidate feature or serialization transformations are applied to gold",
            "reference_feature_loss_counts": _reference_broad_candidate_loss(items),
        },
        "engine_order": list(engine_results),
        "native_ipa_profile": next((
            {
                "ipa_profile": value.get("ipa_profile"),
                "ipa_profile_version": value.get("ipa_profile_version"),
                "ipa_profile_level": value.get("ipa_profile_level"),
                "ipa_profile_status": value.get("ipa_profile_status"),
            }
            for value in native_cache.values() if value.get("ipa_profile")
        ), None),
        "engines": engine_results,
        "occurrence_ledger_schema_version": 2,
        "broad_candidate_benchmark_version": BROAD_CANDIDATE_BENCHMARK_VERSION,
        "per_engine_occurrences": _build_per_engine_occurrences(
            items, scored_by_engine, predictions, native_cache
        ),
        "supplemental_metrics_status": {
            "phoneme_error_rate": "MEASURED; broad-IPA segment tokenizer and current inventory; inspect unsupported_feature_segments",
            "phonological_feature_error_rate_proxy": "MEASURED; project-defined feature-weighted edit distance, not a universally standardized PFER implementation",
            "execution_time": (f"MEASURED; one initial pass plus {args.timing_repetitions} same-process timing repetitions. Per-word timings and batched backend timings have different scopes and must not be ranked naively against one another."),
            "rule_accuracy": "NOT_MEASURED: the corpus does not provide independently adjudicated per-token rule-application labels",
            "ukrainian_target_CER_and_exact_match": "NOT_MEASURED: this IPA benchmark has no independently adjudicated Korean-to-Ukrainian target gold set",
            "ipa_to_ukrainian_pipeline_consistency": "NOT_MEASURED: this benchmark compares Korean IPA outputs and does not run every competitor through a common Ukrainian target adapter",
            "determinism_and_repeatability": (f"PARTIALLY_MEASURED: one excluded warm-up plus {args.timing_repetitions} same-process timing repetitions; repeated output equivalence is not separately asserted." if args.timing_repetitions > 0 else "NOT_MEASURED: timing repetitions disabled; output equivalence is not separately asserted."),
            "memory_usage": "NOT_MEASURED: workflow does not collect comparable per-engine peak RSS; candidates share a process",
            "coverage_adjusted_exact_match_rate": "MEASURED; exact matches divided by all eligible occurrences, so abstentions/errors count as non-matches",
        },
        "diagnostic_mismatch_sample": mismatch_details,
        "native_g2pk_pairwise_audit": {
            "occurrence_count": len(native_g2pk_pairwise_audit),
            "category_counts": dict(sorted(pairwise_category_counts.items())),
            "interpretation": "complete occurrence-level native-vs-g2pk diagnostic; categories compare each prediction to the corpus annotation, which is not normative gold",
            "occurrences": native_g2pk_pairwise_audit,
        },
        "research_lexical_ablation_audit": research_lexical_ablation_audit,
        "native_competitor_error_analysis": _native_competitor_error_analysis(scored_by_engine),
        "upstream_pins": {
            "g2pk": "0.9.4",
            "KoG2P": "scarletcho/KoG2P commit cbc69bbe1439862364d4ffd1552f59b930f655c7; GPL-3.0; executed as external checkout, not vendored",
            "KoG2Padvanced": "seongmin-mun/KoG2Padvanced commit 491b2d7269a4666b0d7556efb26755219f861163; no upstream license declared; external comparison checkout only, not vendored; Hangul output mapped by shared project IPA renderer",
            "HAMA": "hamanlp/hama commit fb81fe97e54c00b3f73192b9351f96fcd4427b03; direct IPA API; upstream LICENSE says MIT while package metadata says Apache-2.0; external checkout only; Korean output quality must be established empirically",
            "kokorog2p": "buchwandler/kokorog2p==0.9.15; Apache-2.0; direct output='ipa'; morphology and external lexicon disabled; implementation is g2pK-derived and not an independent phonological lineage",
            "g2p-ko": "smbslt3/g2p-korean commit fc382a3f17e70b605b271cad8c87dd571284e5b3; g2p-ko 1.0.0 MIT; kiwipiepy==0.23.2; normalize=False; Hangul surface pronunciation rendered to broad IPA by shared adapter",
            "hangul_to_ipa": "stannam/hangul_to_ipa commit 942abf132ea969a7e3476a1487c06710fb8db74b; MIT; executed as external checkout, not vendored",
            "phonemize": "hans00/phonemize npm 2.0.1; MIT",
            "eSpeak": "eSpeak NG system package via phonemizer==3.3.0; exact runtime version recorded in CI logs",
        },
        "limitations": [
            (
                "UGTPHON contains noisy user-generated text, not a balanced official standard-pronunciation test set."
                if "UGTPHON" in args.benchmark_name else
                "SIGMORPHON is a WikiPron-derived lexical word-level test set, not a sentence-context or normative NIKL test set."
                if "SIGMORPHON" in args.benchmark_name else
                "Seoul Corpus references are phonemic word-level IPA aligned to orthographic intervals, not narrow phonetic gold."
                if "Seoul" in args.benchmark_name else
                "K-SPAN is a lexical surface-phonetic database with distinct modern and conservative reference tracks; it is not a sentence-context test."
                if "K-SPAN" in args.benchmark_name else
                "IPA-Dict Korean is a Wiktionary-derived broad-phonemic lexicon; its lineage overlaps SIGMORPHON and it is not an independent holdout."
                if "IPA-Dict" in args.benchmark_name else
                "This is a lexical diagnostic set; inspect its source provenance, transcription level, and overlap before treating it as an independent holdout."
            ),
            "IPA conventions differ between systems and reference annotations; exact match and CER are diagnostic, not absolute truth.",
            "g2pk output is converted through the project's segment renderer, which shares a representation layer with the native system and may bias comparison.",
            "KoG2P uses a documented custom phone alphabet; the explicit adapter is lossy, and its score must be read with adapter limitations.",
            "KoG2Padvanced and g2pk predictions are rendered to IPA through the shared project broad-IPA adapter; these scores compare pronunciation surfaces, not independent native IPA encoders.",
            "HAMA's input vocabulary includes Korean jamo, but Korean phonological competence is not assumed from vocabulary membership; interpret only its measured output and note the upstream license metadata conflict.",
            "kokorog2p uses its explicit IPA mode but its Korean implementation is g2pK-derived; treat it as a variant/configuration comparison, not a fully independent algorithm family.",
            "Equivalent IPA affricate letters ʨ/ʥ are canonicalized to tɕ/dʑ before scoring; all engines are rerun under this normalization.",
            "hangul_to_ipa explicitly omits several morphology-sensitive processes (including n-insertion and liquid tensification); this is a scope limitation, not an unexpected runtime failure.",
            "phonemize's published Korean evaluation uses a small LLM-judged sample, not this benchmark's independent human-gold IPA.",
            "eSpeak is a TTS-oriented phonemizer baseline, not a claim of narrow-IPA or Korean standard-pronunciation authority.",
            "This benchmark measures Korean IPA output only. It does not compare Ukrainian adaptation quality.",
            "g2p-ko is a separate morphology-aware comparison candidate, but it emits Korean surface pronunciation rather than IPA; the shared project IPA renderer is an adapter and therefore this is not a fully independent IPA encoding.",
            "No candidate is considered universally best based on one dataset. Report coverage, abstention, CER, exact match and confidence intervals together.",
        ],
    }


def _native_ipa(phoneticize: Callable[[str], dict[str, Any]], word: str) -> str:
    result = phoneticize(word)
    if result.get("pronunciation_status") == "unresolved":
        raise ValueError("native pronunciation unresolved")
    ipa = result.get("ipa", {}).get("ipa")
    if not isinstance(ipa, str) or not ipa.strip():
        raise ValueError("native engine returned no IPA")
    return ipa


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--corpus", type=Path, default=os.environ.get("UGTPHON_KO_TEST_PATH"))
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--benchmark-name", default="UGTPHON Korean test split", help="human-readable dataset/split label")
    parser.add_argument("--dataset-source", default="naver-ai/UGTPHON@ef0d5a09c2ea1874c7206020f875cbd9cfea2f54:ko/test.json (Apache-2.0)", help="dataset provenance and license statement")
    parser.add_argument("--kog2p-root", type=Path, default=os.environ.get("KOG2P_ROOT", "/tmp/KoG2P"))
    parser.add_argument("--kog2padvanced-root", type=Path, default=os.environ.get("KOG2PADVANCED_ROOT", "/tmp/KoG2Padvanced"))
    parser.add_argument("--hangul-to-ipa-root", type=Path, default=os.environ.get("HANGUL_TO_IPA_ROOT", "/tmp/hangul_to_ipa"))
    parser.add_argument("--phonemize-root", type=Path, default=os.environ.get("PHONEMIZE_BASELINE_DIR", "/tmp/phonemize-baseline"))
    parser.add_argument("--phonemize-output", type=Path, default=Path("/tmp/phonemize-predictions.json"))
    parser.add_argument("--timing-repetitions", type=int, default=5, help="warm-up excluded; repeated per-word timings")
    args = parser.parse_args()
    if args.timing_repetitions < 0:
        parser.error("--timing-repetitions must be >= 0")
    if args.corpus is None:
        parser.error("provide --corpus or set UGTPHON_KO_TEST_PATH")
    try:
        rows = load_corpus(args.corpus)
        report = evaluate(rows, args)
    except Exception as exc:
        print(f"multi-engine benchmark failed: {type(exc).__name__}: {exc}", file=sys.stderr)
        return 2
    rendered = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(rendered, encoding="utf-8")
    print(rendered, end="")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
