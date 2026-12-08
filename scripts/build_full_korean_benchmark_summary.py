#!/usr/bin/env python3
"""Build a schema-validated aggregate-only summary across all Korean benchmark tracks."""
from __future__ import annotations
import argparse
import json
from pathlib import Path
import jsonschema
try:
    # Package import is used by pytest and module-based callers.
    from .summarize_korean_benchmark_reports import summarize
except ImportError:
    # Direct script execution places scripts/ (not the repository root) on sys.path.
    from summarize_korean_benchmark_reports import summarize

MULTI_ENGINE_REPORTS = (
    ("ugtphon", "multi-engine-ipa-report.json"),
    ("sigmorphon", "sigmorphon-multi-engine-ipa-report.json"),
    ("seoul-ipa", "open-korean-benchmarks-work/prepared/seoul-ipa-multi-engine-report.json"),
    ("kspan-modern", "open-korean-benchmarks-work/prepared/kspan-modern-multi-engine-report.json"),
    ("kspan-conservative", "open-korean-benchmarks-work/prepared/kspan-conservative-multi-engine-report.json"),
    ("ipa-dict-ko", "open-korean-benchmarks-work/prepared/ipa-dict-ko-multi-engine-report.json"),
)
NARROW_SIX_CORPUS_REPORT = "narrow-v36-six-corpus-report.json"
NARROW_DATASET_BY_TRACK = {
    "ugtphon": "UGTPHON",
    "sigmorphon": "SIGMORPHON",
    "seoul-ipa": "Seoul Corpus SLR113",
    "kspan-modern": "K-SPAN Modern",
    "kspan-conservative": "K-SPAN Conservative",
    "ipa-dict-ko": "IPA-Dict Korean",
}
DOT_NORMALIZATION_CONTRACT = "engine-owned-prediction-only-syllable-dot-v2"
EXPECTED_ENGINE_COUNT = 11
EXPECTED_MULTI_ENGINE_COUNT = 10

BROWSER_REPORTS = (
    ("ugtphon-strict", "kozak-kim-browser-ugtphon-report.json"),
    ("ugtphon-soft", "kozak-kim-browser-ugtphon-soft-report.json"),
    *tuple((f"sigmorphon-{mode}", f"kozak-kim-browser-sigmorphon-{mode}-report.json")
           for mode in ("strict", "soft")),
    *tuple((f"{dataset}-{mode}", f"open-korean-benchmarks-work/prepared/{dataset}-browser-{mode}-report.json")
           for dataset in ("kspan-modern", "kspan-conservative", "ipa-dict-ko")
           for mode in ("strict", "soft")),
)

def assert_soft_preserves_strict_outputs(runner_temp: Path) -> None:
    """Soft may add fallback outputs, but must not rewrite any Strict-resolved IPA."""
    browser_paths = {name: runner_temp / relative for name, relative in BROWSER_REPORTS}
    for dataset in ("ugtphon", "sigmorphon", "kspan-modern", "kspan-conservative", "ipa-dict-ko"):
        strict_path = browser_paths[f"{dataset}-strict"]
        soft_path = browser_paths[f"{dataset}-soft"]
        strict_report = json.loads(strict_path.read_text(encoding="utf-8"))
        soft_report = json.loads(soft_path.read_text(encoding="utf-8"))
        strict_records = strict_report.get("records")
        soft_records = soft_report.get("records")
        if not isinstance(strict_records, list) or not isinstance(soft_records, list):
            raise AssertionError(f"{dataset}: Strict/Soft reports must retain per-occurrence IPA records for preservation validation")
        strict_resolved = {
            str(record.get("occurrence_id")): record
            for record in strict_records
            if record.get("pronunciation_status") == "resolved"
        }
        soft_by_occurrence = {
            str(record.get("occurrence_id")): record
            for record in soft_records
        }
        mismatches = []
        for occurrence_id, strict_record in strict_resolved.items():
            strict_ipa = strict_record.get("predicted")
            soft_record = soft_by_occurrence.get(occurrence_id)
            soft_ipa = soft_record.get("predicted") if soft_record else None
            if not isinstance(strict_ipa, str) or not strict_ipa:
                mismatches.append((occurrence_id, "Strict-resolved record has no IPA", strict_ipa, soft_ipa))
            elif soft_ipa != strict_ipa:
                mismatches.append((occurrence_id, "Soft changed or dropped Strict-resolved IPA", strict_ipa, soft_ipa))
        if mismatches:
            raise AssertionError(
                f"{dataset}: Soft must preserve all {len(strict_resolved)} Strict-resolved IPA outputs unchanged; "
                f"{len(mismatches)} violations; examples={mismatches[:10]}"
            )


def build_dotless_engine_matrix(multi_engine_tracks: list[dict], narrow_report: dict) -> dict:
    """Join ten-engine dot-only ledgers with primary Narrow v36 across six tracks."""
    if narrow_report.get("narrow_dot_normalized_contract") != DOT_NORMALIZATION_CONTRACT:
        raise AssertionError("Narrow six-corpus report has the wrong prediction-only dot contract")
    datasets = narrow_report.get("datasets")
    if not isinstance(datasets, dict) or set(datasets) != set(NARROW_DATASET_BY_TRACK.values()):
        raise AssertionError("Narrow report must contain exactly the six canonical benchmark tracks")

    matrix_tracks = []
    common_engine_order = None
    for track in multi_engine_tracks:
        track_name = track.get("track")
        dataset_name = NARROW_DATASET_BY_TRACK.get(track_name)
        if dataset_name is None:
            raise AssertionError(f"unexpected multi-engine track: {track_name!r}")
        engine_order = track.get("engine_order")
        if not isinstance(engine_order, list) or len(engine_order) != EXPECTED_MULTI_ENGINE_COUNT:
            raise AssertionError(f"{track_name}: expected exactly ten shared multi-engine outputs")
        if "clippyfirst_native" not in engine_order or "clippyfirst_narrow_v36" in engine_order:
            raise AssertionError(f"{track_name}: Native/Narrow engine identity is inconsistent")
        if common_engine_order is None:
            common_engine_order = list(engine_order)
        elif engine_order != common_engine_order:
            raise AssertionError(f"{track_name}: multi-engine order differs across tracks")

        dot_meta = track.get("dot_only_normalization") or {}
        if dot_meta.get("contract") != DOT_NORMALIZATION_CONTRACT:
            raise AssertionError(f"{track_name}: multi-engine report lacks dot-normalization v2")
        if "preserve" not in str(dot_meta.get("gold_variants", "")).lower():
            raise AssertionError(f"{track_name}: gold dot preservation is not declared")

        eligible = track.get("eligible_token_occurrences")
        if not isinstance(eligible, int) or eligible < 1:
            raise AssertionError(f"{track_name}: invalid eligible-token denominator")
        extended = datasets[dataset_name].get("extended_ipa", {})
        narrow_strict = extended.get("narrow", {})
        narrow_dot = extended.get("narrow_dot_normalized", {})
        soft_coverage = extended.get("narrow_soft_coverage") or {}
        if soft_coverage.get("morphology_mode") != "soft":
            raise AssertionError(f"{track_name}: Narrow v36 Soft coverage report is missing")
        if (soft_coverage.get("native_soft", {}).get("candidate_output_availability_rate") != 1.0
                or soft_coverage.get("narrow_v36_soft", {}).get("candidate_output_availability_rate") != 1.0
                or soft_coverage.get("narrow_v36_soft", {}).get("candidate_token_availability_rate") != 1.0):
            raise AssertionError(f"{track_name}: Native/Narrow Soft candidate availability must both be 100%")
        if soft_coverage.get("narrow_v36_soft", {}).get("target_compatible") is not False:
            raise AssertionError(f"{track_name}: Narrow v36 must remain target-incompatible in Soft mode")
        if soft_coverage.get("accuracy_claim") is not False:
            raise AssertionError(f"{track_name}: Soft candidate availability must not be represented as accuracy")
        if track_name == "ipa-dict-ko":
            multi_filter = track.get("input_reference_filter") or {}
            narrow_filter = datasets[dataset_name].get("input_reference_filter") or {}
            expected_filter_policy = "retain-all-source-listed-pronunciation-alternatives"
            for field in (
                "input_token_occurrences",
                "ambiguous_reference_tokens_excluded",
                "source_listed_multi_pronunciation_tokens_retained",
                "retained_token_occurrences",
                "policy",
            ):
                if multi_filter.get(field) != narrow_filter.get(field):
                    raise AssertionError(
                        "IPA-Dict multi-engine and Narrow cohorts differ for "
                        f"{field}: {multi_filter.get(field)!r} != {narrow_filter.get(field)!r}"
                    )
            if multi_filter.get("policy") != expected_filter_policy:
                raise AssertionError("IPA-Dict matrix must retain every source-listed pronunciation alternative")
            if multi_filter.get("ambiguous_reference_tokens_excluded") != 0:
                raise AssertionError("IPA-Dict source alternatives must not be excluded")
            if multi_filter.get("retained_token_occurrences") != eligible:
                raise AssertionError("IPA-Dict multi-engine denominator differs from its complete source-alternative cohort")
        if narrow_strict.get("eligible_tokens") != eligible:
            raise AssertionError(
                f"{track_name}: Narrow eligible denominator {narrow_strict.get('eligible_tokens')} "
                f"does not match multi-engine denominator {eligible}"
            )
        if (narrow_dot.get("normalization_contract") != DOT_NORMALIZATION_CONTRACT
                or narrow_dot.get("scoring_contract") != "single-primary-output-dot-normalized-diagnostic-v1"
                or narrow_dot.get("scored_tokens") != narrow_strict.get("scored_tokens")):
            raise AssertionError(f"{track_name}: Narrow dot-only score is missing or uses a different cohort")

        engines = {}
        for engine in engine_order:
            source = (track.get("engines") or {}).get(engine, {})
            dot = source.get("dot_only")
            if not isinstance(dot, dict) or dot.get("scored_tokens", 0) < 1:
                raise AssertionError(f"{track_name}/{engine}: dot-only metrics are missing")
            if dot.get("exact_matches") is None or dot.get("exact_match_rate") is None or dot.get("character_error_rate") is None:
                raise AssertionError(f"{track_name}/{engine}: dot-only Exact/CER metrics are incomplete")
            scored = dot["scored_tokens"]
            engines[engine] = {
                "eligible_tokens": eligible,
                "scored_tokens": scored,
                "coverage": scored / eligible,
                "exact_matches": dot["exact_matches"],
                "exact_match_rate": dot["exact_match_rate"],
                "coverage_adjusted_exact_match_rate": dot["exact_matches"] / eligible,
                "character_error_rate": dot["character_error_rate"],
                "reference_characters": dot.get("reference_characters"),
                "scoring_contract": "single-primary-output-dot-normalized-diagnostic-v1",
            }

        narrow_scored = narrow_dot["scored_tokens"]
        engines["clippyfirst_narrow_v36"] = {
            "eligible_tokens": eligible,
            "scored_tokens": narrow_scored,
            "coverage": narrow_scored / eligible,
            "exact_matches": narrow_dot["exact_matches"],
            "exact_match_rate": narrow_dot["exact_match_rate"],
            "coverage_adjusted_exact_match_rate": narrow_dot["exact_matches"] / eligible,
            "character_error_rate": narrow_dot["character_error_rate"],
            "reference_characters": narrow_dot["reference_characters"],
            "scoring_contract": narrow_dot["scoring_contract"],
            "profile_id": narrow_strict.get("profile_id"),
            "profile_version": narrow_strict.get("profile_version"),
        }
        order = [*engine_order, "clippyfirst_narrow_v36"]
        if len(order) != EXPECTED_ENGINE_COUNT or len(engines) != EXPECTED_ENGINE_COUNT:
            raise AssertionError(f"{track_name}: expected exactly eleven engines")
        matrix_tracks.append({
            "track": track_name,
            "benchmark": track.get("benchmark"),
            "eligible_tokens": eligible,
            "engine_order": order,
            "engines": engines,
        })

    expected_tracks = list(NARROW_DATASET_BY_TRACK)
    if [track["track"] for track in matrix_tracks] != expected_tracks:
        raise AssertionError("the 11 × 6 matrix is missing, duplicated or reordered benchmark tracks")
    return {
        "schema_version": 1,
        "engine_count": EXPECTED_ENGINE_COUNT,
        "track_count": len(matrix_tracks),
        "engine_order": [*common_engine_order, "clippyfirst_narrow_v36"],
        "track_order": expected_tracks,
        "scoring_contract": "single-primary-output-dot-normalized-diagnostic-v1",
        "normalization_contract": DOT_NORMALIZATION_CONTRACT,
        "prediction_dot_policy": (
            "Remove literal U+002E only from ClippyFirst Native and ClippyFirst Narrow v36 predictions; "
            "preserve exact U+002E positions in all nine packaged external-engine predictions."
        ),
        "gold_reference_policy": (
            "Preserve every gold-reference U+002E position and all phonetic distinctions; "
            "no gold-side dot or diacritic normalization."
        ),
        "other_normalization": "NFC only; no tie-bar, quality-diacritic, aspiration, length, tone or segment normalization.",
        "tracks": matrix_tracks,
        "interpretation": (
            "Comparable primary-output dot-policy matrix across six corpus tracks. External engines retain "
            "their native syllable dots; Native and Narrow omit only their own dots. This is a diagnostic "
            "comparison, not independently adjudicated pronunciation truth or Ukrainian target accuracy."
        ),
    }


def build_summary(runner_temp: Path) -> dict:
    multi = [f"{name}={runner_temp / path}" for name, path in MULTI_ENGINE_REPORTS]
    browser = [f"{name}={runner_temp / path}" for name, path in BROWSER_REPORTS]
    manifest = runner_temp / "open-korean-benchmarks-work/prepared/manifest.json"
    result = summarize(multi, browser, manifest)
    assert_soft_preserves_strict_outputs(runner_temp)
    if len(result["multi_engine_tracks"]) != 6 or len(result["browser_mode_tracks"]) != 10:
        raise AssertionError("Expected six multi-engine tracks and ten Strict/Soft Browser mode reports")
    narrow_report_path = runner_temp / NARROW_SIX_CORPUS_REPORT
    if not narrow_report_path.is_file():
        raise AssertionError("missing six-corpus Narrow v36 report required for the 11 × 6 matrix")
    narrow_report = json.loads(narrow_report_path.read_text(encoding="utf-8"))
    result["dotless_engine_matrix"] = build_dotless_engine_matrix(result["multi_engine_tracks"], narrow_report)
    schema_path = Path(__file__).resolve().parents[1] / "schemas/korean-benchmark-summary.schema.json"
    jsonschema.validate(instance=result, schema=json.loads(schema_path.read_text(encoding="utf-8")))
    kspan = result["manifest"].get("kspan", {})
    if kspan.get("key_worldbet_integrity_status") != "WARN":
        raise AssertionError("K-SPAN key/WorldBet discrepancy warning must remain visible")
    if kspan.get("key_worldbet_integrity_mismatches") != 22843:
        raise AssertionError("K-SPAN aggregate mismatch count changed; review source evidence")
    if "key_worldbet_integrity_examples" in kspan:
        raise AssertionError("Row-level K-SPAN examples must not enter aggregate artifacts")
    for dataset in ("ugtphon", "sigmorphon", "kspan-modern", "kspan-conservative", "ipa-dict-ko"):
        modes = {row["morphology_mode"]: row for row in result["browser_mode_tracks"]
                 if row["track"].startswith(dataset + "-")}
        if set(modes) != {"strict", "soft"}:
            raise AssertionError(f"{dataset}: expected exactly Strict and Soft Browser modes")
        strict = modes["strict"]
        soft = modes["soft"]
        strict_rule_rate = strict.get("rule_coverage_rate")
        soft_rule_rate = soft.get("rule_coverage_rate")
        soft_output_rate = soft.get("output_coverage_rate")
        if soft_output_rate != 1.0:
            raise AssertionError(f"{dataset}: Soft must emit IPA for every eligible Hangul syllable, got {soft_output_rate}")
        if strict_rule_rate is None or soft_rule_rate is None or soft_rule_rate != strict_rule_rate:
            raise AssertionError(f"{dataset}: Soft must preserve Strict rule coverage exactly: {strict_rule_rate} -> {soft_rule_rate}")
    return result

def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--runner-temp", type=Path, required=True)
    args = parser.parse_args()
    result = build_summary(args.runner_temp)
    output = args.runner_temp / "korean-benchmark-aggregate-summary.json"
    output.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({
        "output": str(output),
        "multi_engine_tracks": 6,
        "dotless_engine_matrix": {"engine_count": 11, "track_count": 6},
        "browser_mode_reports": 10,
        "artifact_scope": "aggregate-only",
    }))
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
