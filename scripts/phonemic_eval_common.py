"""Layer-matched, one-result surface-phonemic diagnostics.

Only train/dev rows may be used for discovery. This module refuses holdout/test
rows and does not synthesize references or normalize phonemic contrasts away.
"""
from __future__ import annotations

import unicodedata
from datetime import datetime
import string
from urllib.parse import urlsplit
from collections import defaultdict
from typing import Any, Iterable, Sequence

from korean_ukrainian.phonemic_morphology import analyze_phonemic_morphemes
from korean_ukrainian.surface_phonemic import (
    render_surface_phonemic_ipa,
    surface_phonemicize,
)

PROFILE_ID = "korean-surface-phonemic-ipa-v1"
DEFAULT_RULE_IDS = (
    "R009", "R003", "R002", "R004", "R006", "R005", "R007",
    "R010", "R011", "R012", "R013", "R014", "R015", "R016", "R008", "R001",
)
PHONEME_INVENTORY = (
    "tɕ͈", "tɕʰ", "tɕ", "k͈", "kʰ", "k", "t͈", "tʰ", "t",
    "p͈", "pʰ", "p", "s͈", "s", "ŋ", "ɾ", "n", "m", "h",
    "ɰi", "ɯi", "ja", "jɛ", "jʌ", "je", "wa", "wɛ", "wʌ", "jo", "ju",
    "a", "ɛ", "ʌ", "e", "o", "u", "ɯ", "i", "ø", "we", "y",
)
_SORTED_PHONEMES = tuple(sorted(PHONEME_INVENTORY, key=lambda value: (-len(value), value)))


def normalize_exact(value: str) -> str:
    return unicodedata.normalize("NFC", value.strip())


def phoneme_tokens(value: str) -> list[str]:
    """Tokenize only symbols in the versioned Korean phonemic inventory."""
    text = normalize_exact(value).replace(".", "").replace(" ", "")
    tokens: list[str] = []
    offset = 0
    while offset < len(text):
        matched = next((item for item in _SORTED_PHONEMES if text.startswith(item, offset)), None)
        if matched is None:
            raise ValueError(f"IPA symbol outside phonemic inventory at offset {offset}: {text[offset:]!r}")
        offset += len(matched)
        if offset < len(text) and text[offset] == "ː":
            matched += "ː"
            offset += 1
        tokens.append(matched)
    return tokens


def edit_distance(left: Sequence[Any], right: Sequence[Any]) -> int:
    previous = list(range(len(right) + 1))
    for i, left_item in enumerate(left, 1):
        current = [i]
        for j, right_item in enumerate(right, 1):
            current.append(min(
                current[-1] + 1,
                previous[j] + 1,
                previous[j - 1] + (left_item != right_item),
            ))
        previous = current
    return previous[-1]


def _alignment_edits(reference: Sequence[str], prediction: Sequence[str]) -> list[dict[str, Any]]:
    rows, cols = len(reference), len(prediction)
    dp = [[0] * (cols + 1) for _ in range(rows + 1)]
    for i in range(rows + 1):
        dp[i][0] = i
    for j in range(cols + 1):
        dp[0][j] = j
    for i in range(1, rows + 1):
        for j in range(1, cols + 1):
            dp[i][j] = min(
                dp[i - 1][j] + 1,
                dp[i][j - 1] + 1,
                dp[i - 1][j - 1] + (reference[i - 1] != prediction[j - 1]),
            )
    edits = []
    i, j = rows, cols
    while i or j:
        if i and j and dp[i][j] == dp[i - 1][j - 1] + (reference[i - 1] != prediction[j - 1]):
            if reference[i - 1] != prediction[j - 1]:
                edits.append({"operation": "substitution", "reference": reference[i - 1], "prediction": prediction[j - 1], "position": i - 1, "prediction_position": j - 1, "alignment_anchor": "matched_prediction"})
            i -= 1
            j -= 1
        elif i and dp[i][j] == dp[i - 1][j] + 1:
            edits.append({"operation": "deletion", "reference": reference[i - 1], "prediction": None, "position": i - 1, "prediction_position": j if j < cols else (j - 1 if j else None), "alignment_anchor": "nearest_predicted_neighbor"})
            i -= 1
        else:
            edits.append({"operation": "insertion", "reference": None, "prediction": prediction[j - 1], "position": max(i - 1, 0), "prediction_position": j - 1, "alignment_anchor": "inserted_prediction"})
            j -= 1
    return list(reversed(edits))


def _word_bounds(text: str, start: int, end: int) -> tuple[int, int]:
    left = text.rfind(" ", 0, start) + 1
    right = text.find(" ", end)
    return left, len(text) if right < 0 else right


def _segment_context(
    text: str,
    segment: Any,
    position: int,
    predicted_tokens: Sequence[str],
    morpheme_spans: Sequence[Any],
    morphology_status: str,
) -> dict[str, Any]:
    start, end = segment.source_span
    word_start, word_end = _word_bounds(text, start, end)
    morpheme = next(
        (
            span for span in morpheme_spans
            if (span.start < end and span.end > start)
            or (span.start == span.end == start)
        ),
        None,
    )
    return {
        "phoneme_position": position,
        "phoneme_before": predicted_tokens[position - 1] if position > 0 else None,
        "phoneme_after": predicted_tokens[position + 1] if position + 1 < len(predicted_tokens) else None,
        "segment_role": segment.role,
        "syllable_index": segment.syllable_index,
        "source_span": [start, end],
        "source_grapheme": text[start:end],
        "source_jamo": segment.source_jamo,
        "source_grapheme_before": text[start - 1] if start > word_start else None,
        "source_grapheme_after": text[end] if end < word_end else None,
        "source_context": text[max(word_start, start - 1):min(word_end, end + 1)],
        "word_length_syllables": sum(
            1 for char in text[word_start:word_end]
            if 0xAC00 <= ord(char) <= 0xD7A3
        ),
        "morphology_status": morphology_status,
        "morpheme_type": getattr(morpheme, "morpheme_type", None),
        "morpheme_tag": getattr(morpheme, "tag", None),
        "morpheme_source": getattr(morpheme, "source", None),
        "morpheme_boundary_before": bool(morpheme and morpheme.start == start),
        "morpheme_boundary_after": bool(morpheme and morpheme.end == end),
    }


def _error_contexts_for_edits(
    edits: Sequence[dict[str, Any]],
    segment_contexts: Sequence[dict[str, Any]],
) -> list[dict[str, Any]]:
    contexts = []
    for edit in edits:
        position = edit.get("prediction_position")
        context = (
            dict(segment_contexts[position])
            if isinstance(position, int) and 0 <= position < len(segment_contexts)
            else {
                "phoneme_position": position,
                "alignment_anchor": edit.get("alignment_anchor"),
                "source_alignment": "unavailable",
            }
        )
        context["operation"] = edit["operation"]
        context["reference_phoneme"] = edit.get("reference")
        context["predicted_phoneme"] = edit.get("prediction")
        context["reference_position"] = edit.get("position")
        context["alignment_anchor"] = edit.get("alignment_anchor")
        contexts.append(context)
    return contexts


def _evaluate_surface_phonemic_rows(
    rows: Iterable[dict[str, Any]],
    *,
    active_rule_ids: Sequence[str] | None = None,
    allowed_splits: frozenset[str] = frozenset({"train", "dev"}),
    include_rows: bool = True,
    analyzer_results_by_row_id: dict[str, Sequence[Any]] | None = None,
) -> dict[str, Any]:
    seen: set[str] = set()
    output_rows: list[dict[str, Any]] = []
    eligible = scored = unresolved = ambiguous = exact = total_per_edits = total_reference_phonemes = total_cer_edits = total_reference_chars = 0
    for index, row in enumerate(rows):
        if not isinstance(row, dict):
            raise ValueError(f"row {index} must be an object")
        row_id = row.get("id")
        if not isinstance(row_id, str) or not row_id.strip() or row_id in seen:
            raise ValueError(f"row {index} requires a unique non-empty id")
        seen.add(row_id)
        split = row.get("split")
        if split not in allowed_splits:
            raise ValueError("rule discovery accepts train/dev only; frozen test/holdout rows require the separate frozen scorer")
        if row.get("reference_profile_id") != PROFILE_ID:
            raise ValueError(f"row {row_id} reference profile mismatch")
        if row.get("reference_level") != "phonemic":
            raise ValueError(f"row {row_id} reference level must be phonemic")
        required_provenance = ("source_id", "source_url", "source_license", "reference_convention_id", "adjudication_status", "annotator_id")
        missing_provenance = [key for key in required_provenance if not isinstance(row.get(key), str) or not row[key].strip()]
        if missing_provenance:
            raise ValueError(f"row {row_id} missing source/license provenance: {', '.join(missing_provenance)}")
        parsed_source = urlsplit(row["source_url"])
        if parsed_source.scheme not in {"https", "http"} or not parsed_source.netloc:
            raise ValueError(f"row {row_id} source_url must be an absolute HTTP(S) URL")
        if row["adjudication_status"] not in {"independently_adjudicated", "source_attested", "project_fixture"}:
            raise ValueError(f"row {row_id} has unsupported adjudication_status")
        text, reference = row.get("input"), row.get("reference")
        if not isinstance(text, str) or not text.strip():
            raise ValueError(f"row {row_id} has no input")
        if not isinstance(reference, str) or not reference.strip():
            raise ValueError(f"row {row_id} has no reference")
        eligible += 1
        morphology = analyze_phonemic_morphemes(
            text,
            analyzer_results=(analyzer_results_by_row_id or {}).get(row_id),
        )
        analysis = surface_phonemicize(
            text, morphology=morphology, rule_ids=active_rule_ids
        )
        prediction = (
            render_surface_phonemic_ipa(analysis)
            if analysis.status == "resolved" else None
        )
        segment_contexts = []
        predicted_tokens = phoneme_tokens(prediction) if prediction is not None else []
        if prediction is not None:
            segment_contexts = [
                _segment_context(
                    text, segment, position, predicted_tokens,
                    analysis.morpheme_spans, analysis.morphology_status,
                )
                for position, segment in enumerate(analysis.surface_segments)
            ]
            if len(segment_contexts) != len(predicted_tokens):
                raise ValueError(
                    f"row {row_id} typed segment/token alignment mismatch: "
                    f"{len(segment_contexts)} segments vs {len(predicted_tokens)} tokens"
                )
        item = {
            "id": row_id,
            "input": text,
            "reference": normalize_exact(reference),
            "status": analysis.status,
            "prediction": prediction,
            "applied_rules": sorted({
                str(trace.get("rule_id"))
                for trace in analysis.rule_trace if trace.get("changed")
            }),
            "unresolved_reasons": list(analysis.unresolved_reasons),
            "morphology_status": analysis.morphology_status,
            "morphology_candidate_licenses": list(analysis.morphology_candidate_licenses),
            "morphology_approved_licenses": list(analysis.morphology_approved_licenses),
            "surface_segment_contexts": segment_contexts,
            "exact": None,
            "phoneme_error_rate": None,
            "character_error_rate": None,
            "phoneme_edits": [],
            "phoneme_error_contexts": [],
        }
        if prediction is None:
            if analysis.status == "ambiguous":
                ambiguous += 1
            else:
                unresolved += 1
            output_rows.append(item)
            continue
        scored += 1
        predicted = normalize_exact(prediction)
        expected = normalize_exact(reference)
        item["exact"] = predicted == expected
        exact += int(item["exact"])
        expected_tokens = phoneme_tokens(expected)
        predicted_tokens = phoneme_tokens(predicted)
        per_edits = edit_distance(expected_tokens, predicted_tokens)
        cer_edits = edit_distance(list(expected), list(predicted))
        item["phoneme_error_rate"] = per_edits / len(expected_tokens) if expected_tokens else (0.0 if not predicted_tokens else 1.0)
        item["character_error_rate"] = cer_edits / len(expected) if expected else (0.0 if not predicted else 1.0)
        item["phoneme_edits"] = _alignment_edits(expected_tokens, predicted_tokens)
        item["phoneme_error_contexts"] = _error_contexts_for_edits(
            item["phoneme_edits"], segment_contexts
        )
        total_per_edits += per_edits
        total_reference_phonemes += len(expected_tokens)
        total_cer_edits += cer_edits
        total_reference_chars += len(expected)
        output_rows.append(item)
    return {
        "metric": "surface_phonemic_exact",
        "profile_id": PROFILE_ID,
        "normalization_profile_id": "unicode-nfc-exact-v1",
        "split_scope": "/".join(sorted(allowed_splits)),
        "eligible_count": eligible,
        "scored_count": scored,
        "denominator": scored,
        "exact_matches": exact,
        "surface_phonemic_exact": exact / scored if scored else None,
        "phoneme_error_rate": total_per_edits / total_reference_phonemes if total_reference_phonemes else None,
        "character_error_rate": total_cer_edits / total_reference_chars if total_reference_chars else None,
        "unresolved_count": unresolved,
        "unresolved_rate": unresolved / eligible if eligible else None,
        "ambiguous_count": ambiguous,
        "ambiguous_rate": ambiguous / eligible if eligible else None,
        "prediction_cardinality": "one",
        **({"rows": output_rows} if include_rows else {}),
    }


def evaluate_surface_phonemic_rows(
    rows: Iterable[dict[str, Any]],
    *,
    active_rule_ids: Sequence[str] | None = None,
    analyzer_results_by_row_id: dict[str, Sequence[Any]] | None = None,
) -> dict[str, Any]:
    """Discovery/evaluation helper that is permanently restricted to train/dev."""
    return _evaluate_surface_phonemic_rows(
        rows, active_rule_ids=active_rule_ids,
        allowed_splits=frozenset({"train", "dev"}), include_rows=True,
        analyzer_results_by_row_id=analyzer_results_by_row_id,
    )


def score_frozen_surface_phonemic_holdout(
    rows: Iterable[dict[str, Any]],
    *,
    manifest: dict[str, Any],
    actual_component_hashes: dict[str, str],
) -> dict[str, Any]:
    """Aggregate-only scoring for a frozen test/holdout with exact component hashes."""
    required_components = {
        "rules", "phonemic_ir", "phonemic_morphology", "morphology_rule_licenses", "surface_phonemic", "pipeline", "phonology", "ipa", "hangul", "browser_phonemic", "browser_rules", "browser_shared", "profile", "evaluator", "holdout_scorer", "dataset_split"
    }
    if manifest.get("frozen") is not True:
        raise ValueError("holdout scoring requires an explicitly frozen manifest")
    if manifest.get("profile_id") != PROFILE_ID:
        raise ValueError("freeze manifest profile mismatch")
    if not manifest.get("freeze_record_id") or not manifest.get("convention_review_id") or not manifest.get("source_licensing_review_id"):
        raise ValueError("freeze manifest requires freeze, convention and source-licensing review IDs")
    frozen_at = manifest.get("frozen_at")
    try:
        parsed_frozen_at = datetime.fromisoformat(str(frozen_at).replace("Z", "+00:00"))
        if parsed_frozen_at.tzinfo is None:
            raise ValueError("timezone is required")
    except ValueError as exc:
        raise ValueError("freeze manifest frozen_at must be a timezone-aware ISO timestamp") from exc
    evaluation_split = manifest.get("evaluation_split")
    if evaluation_split not in {"test", "holdout"}:
        raise ValueError("freeze manifest evaluation_split must be test or holdout")
    expected_hashes = manifest.get("component_sha256")
    if not isinstance(expected_hashes, dict) or set(expected_hashes) != required_components:
        raise ValueError("freeze manifest component hash set is incomplete")
    if set(actual_component_hashes) != required_components:
        raise ValueError("actual component hash set is incomplete")
    for component in sorted(required_components):
        expected = expected_hashes[component]
        actual = actual_component_hashes[component]
        if (
            not isinstance(expected, str) or len(expected) != 64
            or any(char not in string.hexdigits for char in expected)
            or not isinstance(actual, str) or len(actual) != 64
            or any(char not in string.hexdigits for char in actual)
            or expected.lower() != actual.lower()
        ):
            raise ValueError(f"frozen component hash mismatch: {component}")
    frozen_rows = list(rows)
    if not frozen_rows:
        raise ValueError("frozen holdout split cannot be empty")
    if any(row.get("split") != evaluation_split for row in frozen_rows):
        raise ValueError("row split does not match frozen manifest evaluation_split")
    if any(row.get("adjudication_status") not in {"independently_adjudicated", "source_attested"} for row in frozen_rows):
        raise ValueError("frozen holdout rows must be independently adjudicated or source-attested")
    report = _evaluate_surface_phonemic_rows(
        frozen_rows, allowed_splits=frozenset({evaluation_split}), include_rows=False,
    )
    report["evaluation_mode"] = "frozen_holdout_aggregate_only"
    report["holdout_used"] = True
    report["freeze_record_id"] = manifest["freeze_record_id"]
    report["convention_review_id"] = manifest["convention_review_id"]
    report["component_sha256"] = dict(expected_hashes)
    return report


def mine_error_clusters(rows: Sequence[dict[str, Any]]) -> dict[str, Any]:
    """Mine phoneme errors with source, positional, word-length and morphology context."""
    errors = [row for row in rows if row.get("status") == "resolved" and row.get("exact") is False]
    controls = [row for row in rows if row.get("status") == "resolved" and row.get("exact") is True]
    clusters: dict[tuple[str, str, str, tuple[str, ...]], list[dict[str, Any]]] = defaultdict(list)
    context_clusters: dict[tuple[Any, ...], list[dict[str, Any]]] = defaultdict(list)

    for row in errors:
        for edit, context in zip(row.get("phoneme_edits", []), row.get("phoneme_error_contexts", [])):
            rules = tuple(row.get("applied_rules", []))
            key = (
                edit["operation"],
                edit.get("reference") or "∅",
                edit.get("prediction") or "∅",
                rules,
            )
            case = {
                "id": row["id"],
                "input": row["input"],
                "position": edit["position"],
                "prediction_position": edit.get("prediction_position"),
                "context": context,
            }
            clusters[key].append(case)
            context_key = (
                edit["operation"],
                edit.get("reference") or "∅",
                edit.get("prediction") or "∅",
                context.get("segment_role"),
                context.get("source_jamo"),
                context.get("source_grapheme_before"),
                context.get("source_grapheme"),
                context.get("source_grapheme_after"),
                context.get("word_length_syllables"),
                context.get("morphology_status"),
                context.get("morpheme_type"),
                context.get("morpheme_tag"),
                rules,
            )
            context_clusters[context_key].append(case)

    rendered = []
    contrast_pairs = []
    for (operation, reference, prediction, rules), cases in sorted(clusters.items()):
        controls_for_cluster = [
            control for control in controls
            if set(rules).intersection(control.get("applied_rules", []))
        ]
        if not controls_for_cluster:
            controls_for_cluster = controls
        for case in cases:
            error_context = case["context"]
            candidates = []
            for control in controls_for_cluster:
                control_contexts = control.get("surface_segment_contexts", [])
                if not control_contexts:
                    continue
                best_context = max(
                    control_contexts,
                    key=lambda candidate: sum((
                        candidate.get("segment_role") == error_context.get("segment_role"),
                        candidate.get("word_length_syllables") == error_context.get("word_length_syllables"),
                        candidate.get("morphology_status") == error_context.get("morphology_status"),
                        candidate.get("source_jamo") == error_context.get("source_jamo"),
                    )),
                )
                dimensions = [
                    name for name, same in (
                        ("segment_role", best_context.get("segment_role") == error_context.get("segment_role")),
                        ("word_length_syllables", best_context.get("word_length_syllables") == error_context.get("word_length_syllables")),
                        ("morphology_status", best_context.get("morphology_status") == error_context.get("morphology_status")),
                        ("source_jamo", best_context.get("source_jamo") == error_context.get("source_jamo")),
                    ) if same
                ]
                candidates.append((
                    len(dimensions),
                    -abs(len(control.get("input", "").replace(" ", "")) - len(case["input"].replace(" ", ""))),
                    control["id"],
                    best_context,
                    dimensions,
                ))
            if candidates:
                _, _, control_id, control_context, dimensions = max(candidates)
                selected_control = next(item for item in controls if item["id"] == control_id)
                contrast_pairs.append({
                    "error_id": case["id"],
                    "control_id": control_id,
                    "shared_rule_ids": sorted(set(rules).intersection(selected_control.get("applied_rules", []))),
                    "feature_dimensions": dimensions,
                    "error_context": error_context,
                    "control_context": control_context,
                })
        rendered.append({
            "operation": operation,
            "reference_phoneme": reference,
            "predicted_phoneme": prediction,
            "applied_rule_ids": list(rules),
            "count": len(cases),
            "cases": cases,
        })

    rendered_context = []
    for key, cases in sorted(context_clusters.items(), key=lambda item: tuple(str(part) for part in item[0])):
        (
            operation, reference, prediction, segment_role, source_jamo,
            grapheme_before, source_grapheme, grapheme_after, word_length,
            morphology_status, morpheme_type, morpheme_tag, rules,
        ) = key
        rendered_context.append({
            "operation": operation,
            "reference_phoneme": reference,
            "predicted_phoneme": prediction,
            "segment_role": segment_role,
            "source_jamo": source_jamo,
            "source_grapheme_before": grapheme_before,
            "source_grapheme": source_grapheme,
            "source_grapheme_after": grapheme_after,
            "word_length_syllables": word_length,
            "morphology_status": morphology_status,
            "morpheme_type": morpheme_type,
            "morpheme_tag": morpheme_tag,
            "applied_rule_ids": list(rules),
            "count": len(cases),
            "cases": cases,
        })
    return {
        "error_count": len(errors),
        "correct_control_count": len(controls),
        "clusters": rendered,
        "context_clusters": rendered_context,
        "contrast_pairs": contrast_pairs,
    }


def run_rule_ablation(
    rows: Sequence[dict[str, Any]],
    *,
    interaction_sets: Sequence[Sequence[str]] = (),
    analyzer_results_by_row_id: dict[str, Sequence[Any]] | None = None,
) -> dict[str, Any]:
    """Measure single-rule removal and predeclared interaction removals."""
    baseline = evaluate_surface_phonemic_rows(
        rows, analyzer_results_by_row_id=analyzer_results_by_row_id
    )
    baseline_by_id = {row["id"]: row for row in baseline["rows"]}

    def compare(label: str, removed: Sequence[str]) -> dict[str, Any]:
        active = [rule for rule in DEFAULT_RULE_IDS if rule not in set(removed)]
        report = evaluate_surface_phonemic_rows(
            rows, active_rule_ids=active,
            analyzer_results_by_row_id=analyzer_results_by_row_id,
        )
        by_id = {row["id"]: row for row in report["rows"]}
        regressions = improvements = unresolved_delta = ambiguous_delta = 0
        for row_id, original in baseline_by_id.items():
            candidate = by_id[row_id]
            if original["exact"] is True and candidate["exact"] is False:
                regressions += 1
            elif original["exact"] is False and candidate["exact"] is True:
                improvements += 1
            unresolved_delta += int(candidate["status"] == "unresolved") - int(original["status"] == "unresolved")
            ambiguous_delta += int(candidate["status"] == "ambiguous") - int(original["status"] == "ambiguous")
        return {
            "label": label,
            "removed_rule_ids": list(removed),
            "surface_phonemic_exact": report["surface_phonemic_exact"],
            "exact_delta": (
                report["surface_phonemic_exact"] - baseline["surface_phonemic_exact"]
                if report["surface_phonemic_exact"] is not None and baseline["surface_phonemic_exact"] is not None
                else None
            ),
            "phoneme_error_rate": report["phoneme_error_rate"],
            "phoneme_error_rate_delta": (
                report["phoneme_error_rate"] - baseline["phoneme_error_rate"]
                if report["phoneme_error_rate"] is not None and baseline["phoneme_error_rate"] is not None
                else None
            ),
            "unresolved_count": report["unresolved_count"],
            "unresolved_count_delta": unresolved_delta,
            "ambiguous_count": report["ambiguous_count"],
            "ambiguous_count_delta": ambiguous_delta,
            "regressions": regressions,
            "improvements": improvements,
        }

    single = [compare(rule, [rule]) for rule in DEFAULT_RULE_IDS]
    interactions = [
        compare("+".join(group), group)
        for group in interaction_sets
        if group and set(group).issubset(DEFAULT_RULE_IDS)
    ]
    return {
        "profile_id": PROFILE_ID,
        "split_scope": "train/dev",
        "baseline": {
            key: baseline[key]
            for key in (
                "eligible_count", "scored_count", "surface_phonemic_exact",
                "phoneme_error_rate", "character_error_rate", "unresolved_count", "ambiguous_count",
            )
        },
        "single_rule_removals": single,
        "interaction_removals": interactions,
        "holdout_used": False,
    }
