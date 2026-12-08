import json
import tempfile
import unittest
from pathlib import Path
from scripts.build_full_korean_benchmark_summary import BROWSER_REPORTS, MULTI_ENGINE_REPORTS, build_summary

ENGINE_IDS = [
    "clippyfirst_native", "g2pk_0_9_4", "g2p_ko_1_0_0", "KoG2P_2019",
    "hama_1_7_0", "kokorog2p_0_9_15", "KoG2Padvanced_2022",
    "hangul_to_ipa_2026", "espeak_ng_ko", "phonemize_2_0_1",
]

IPA_DICT_FILTER = {
    "input_token_occurrences": 2,
    "ambiguous_reference_tokens_excluded": 0,
    "source_listed_multi_pronunciation_tokens_retained": 1,
    "retained_token_occurrences": 2,
    "policy": "retain-all-source-listed-pronunciation-alternatives",
}


def multi_report(eligible=2, input_reference_filter=None):
    exact_rate = 1 / eligible
    engines = {
        name: {
            "scored_tokens": eligible, "exact_matches": 1, "exact_match_rate": exact_rate,
            "character_error_rate": 0.1, "coverage": 1.0,
            "coverage_adjusted_exact_match_rate": exact_rate,
            "dot_only": {
                "scored_tokens": eligible, "exact_matches": 1, "exact_match_rate": exact_rate,
                "character_error_rate": 0.1, "reference_characters": 20,
            },
            "per_engine_occurrences": [{"token": "비공개", "gold": "secret"}],
        } for name in ENGINE_IDS
    }
    report = {
        "benchmark": "fixture", "dataset_source": "fixture source", "dataset_rows": eligible,
        "eligible_token_occurrences": eligible, "unique_hangul_words": eligible,
        "engine_order": ENGINE_IDS, "engines": engines,
        "dot_only_normalization": {
            "contract": "engine-owned-prediction-only-syllable-dot-v2",
            "prediction_policy": "remove dots only from owned engines; external dots preserved",
            "gold_variants": "Reference-side syllable dots are preserved exactly",
        },
        "per_engine_occurrences": [{"token": "비공개", "gold": "secret"}],
    }
    if input_reference_filter is not None:
        report["input_reference_filter"] = dict(input_reference_filter)
    return report


def narrow_six_corpus_report():
    names = ["UGTPHON", "SIGMORPHON", "Seoul Corpus SLR113", "K-SPAN Modern",
             "K-SPAN Conservative", "IPA-Dict Korean"]
    datasets = {}
    for name in names:
        eligible = 2
        dataset = {"extended_ipa": {
            "narrow": {"eligible_tokens": eligible, "scored_tokens": eligible,
                       "profile_id": "clippyfirst-korean-narrow-contextual-allophones-v36",
                       "profile_version": 36},
            "narrow_dot_normalized": {
                "normalization_contract": "engine-owned-prediction-only-syllable-dot-v2",
                "scoring_contract": "single-primary-output-dot-normalized-diagnostic-v1",
                "scored_tokens": eligible, "exact_matches": 1, "exact_match_rate": 1 / eligible,
                "character_error_rate": 0.1, "reference_characters": 20,
            },
            "narrow_soft_coverage": {
                "morphology_mode": "soft",
                "native_soft": {"candidate_output_availability_rate": 1.0},
                "narrow_v36_soft": {
                    "candidate_output_availability_rate": 1.0,
                    "candidate_token_availability_rate": 1.0,
                    "target_compatible": False,
                },
                "accuracy_claim": False,
            },
        }}
        if name == "IPA-Dict Korean":
            dataset["input_reference_filter"] = dict(IPA_DICT_FILTER)
        datasets[name] = dataset
    return {
        "narrow_dot_normalized_contract": "engine-owned-prediction-only-syllable-dot-v2",
        "datasets": datasets,
    }

def browser_report(mode):
    return {"benchmark":"fixture","dataset_source":"fixture source","split":"test",
      "morphology_mode":mode,"ipa_profile":"fixture","ipa_profile_version":1,
      "eligible_tokens":2,"scored_tokens":2,"coverage_rate":1.0,
      "source_resolved_coverage_rate":1.0,"input_hangul_units":10,"rule_covered_units":8,"rule_coverage_rate":0.8,
      "output_covered_units":10 if mode == "soft" else 8,"output_coverage_rate":1.0 if mode == "soft" else 0.8,
      "fallback_covered_units":2 if mode == "soft" else 0,"fallback_coverage_rate":0.2 if mode == "soft" else 0.0,"output_available_tokens":2,
      "output_availability_rate":1.0,"exact_matches":1,"exact_match_rate":0.5,
      "coverage_adjusted_exact_match_rate":0.5,"character_error_rate":0.1,
      "records":[{"occurrence_id":"0","token":"приватний","gold":"secret","pronunciation_status":"resolved","predicted":"ka"},{"occurrence_id":"1","token":"невідомий","gold":"secret","pronunciation_status":"unresolved","predicted":None}] if mode == "strict" else [{"occurrence_id":"0","token":"приватний","gold":"secret","pronunciation_status":"resolved","predicted":"ka"},{"occurrence_id":"1","token":"невідомий","gold":"secret","pronunciation_status":"heuristic","predicted":"nɯ"}]}

class FullAggregateArtifactTests(unittest.TestCase):
    def test_combines_all_tracks_and_excludes_occurrence_data(self):
        with tempfile.TemporaryDirectory() as directory:
            root=Path(directory); prepared=root/"open-korean-benchmarks-work"/"prepared"
            prepared.mkdir(parents=True)
            (prepared/"manifest.json").write_text(json.dumps({"schema_version":1,"kspan":{
              "key_worldbet_integrity_status":"WARN","key_worldbet_integrity_mismatches":22843,
              "key_worldbet_integrity_mismatches_by_track":{"modern":13078,"conservative":9765},
              "key_worldbet_integrity_examples":["private-row-example"]}}),encoding="utf-8")
            for track,relative in MULTI_ENGINE_REPORTS:
                path=root/relative; path.parent.mkdir(parents=True,exist_ok=True)
                report = multi_report(
                    eligible=2,
                    input_reference_filter=IPA_DICT_FILTER if track == "ipa-dict-ko" else None,
                )
                path.write_text(json.dumps(report),encoding="utf-8")
            for track,relative in BROWSER_REPORTS:
                path=root/relative; path.parent.mkdir(parents=True,exist_ok=True)
                path.write_text(json.dumps(browser_report(track.rsplit("-",1)[-1])),encoding="utf-8")
            (root/"narrow-v36-six-corpus-report.json").write_text(json.dumps(narrow_six_corpus_report()),encoding="utf-8")
            result=build_summary(root); rendered=json.dumps(result,ensure_ascii=False)
            self.assertEqual(len(result["multi_engine_tracks"]),6)
            self.assertEqual(len(result["browser_mode_tracks"]),10)
            matrix=result["dotless_engine_matrix"]
            self.assertEqual(matrix["engine_count"],11)
            self.assertEqual(matrix["track_count"],6)
            self.assertEqual(len(matrix["engine_order"]),11)
            self.assertEqual(len(matrix["tracks"]),6)
            self.assertEqual(matrix["normalization_contract"],"engine-owned-prediction-only-syllable-dot-v2")
            self.assertIn("all nine packaged external-engine predictions",matrix["prediction_dot_policy"])
            self.assertIn("every gold-reference U+002E position",matrix["gold_reference_policy"])
            self.assertEqual(matrix["tracks"][0]["engines"]["clippyfirst_native"]["exact_matches"],1)
            self.assertEqual(matrix["tracks"][0]["engines"]["g2pk_0_9_4"]["exact_matches"],1)
            self.assertEqual(matrix["tracks"][0]["engines"]["clippyfirst_narrow_v36"]["exact_matches"],1)
            self.assertEqual({row["morphology_mode"] for row in result["browser_mode_tracks"]},{"strict","soft"})
            for dataset in {row["benchmark"] for row in result["browser_mode_tracks"]}:
                modes={row["morphology_mode"]:row for row in result["browser_mode_tracks"] if row["benchmark"]==dataset}
                self.assertEqual(modes["strict"]["rule_coverage_rate"],0.8)
                self.assertEqual(modes["soft"]["rule_coverage_rate"],0.8)
                self.assertEqual(modes["soft"]["output_coverage_rate"],1.0)
            self.assertEqual(result["manifest"]["kspan"]["key_worldbet_integrity_status"],"WARN")
            self.assertNotIn("per_engine_occurrences",rendered)
            self.assertNotIn('"token"',rendered); self.assertNotIn('"gold"',rendered)
            self.assertNotIn("private-row-example",rendered)


    def test_rejects_narrow_denominator_mismatch_in_11_by_6_matrix(self):
        with tempfile.TemporaryDirectory() as directory:
            root=Path(directory); prepared=root/"open-korean-benchmarks-work"/"prepared"
            prepared.mkdir(parents=True)
            (prepared/"manifest.json").write_text(json.dumps({"schema_version":1,"kspan":{
              "key_worldbet_integrity_status":"WARN","key_worldbet_integrity_mismatches":22843,
              "key_worldbet_integrity_mismatches_by_track":{"modern":13078,"conservative":9765}}}),encoding="utf-8")
            for track,relative in MULTI_ENGINE_REPORTS:
                path=root/relative; path.parent.mkdir(parents=True,exist_ok=True)
                report = multi_report(
                    eligible=1 if track == "ipa-dict-ko" else 2,
                    input_reference_filter=IPA_DICT_FILTER if track == "ipa-dict-ko" else None,
                )
                path.write_text(json.dumps(report),encoding="utf-8")
            for track,relative in BROWSER_REPORTS:
                path=root/relative; path.parent.mkdir(parents=True,exist_ok=True)
                path.write_text(json.dumps(browser_report(track.rsplit("-",1)[-1])),encoding="utf-8")
            narrow=narrow_six_corpus_report()
            narrow["datasets"]["UGTPHON"]["extended_ipa"]["narrow"]["eligible_tokens"]=3
            (root/"narrow-v36-six-corpus-report.json").write_text(json.dumps(narrow),encoding="utf-8")
            with self.assertRaisesRegex(AssertionError,"Narrow eligible denominator"):
                build_summary(root)


    def test_rejects_ipa_dict_cohort_filter_mismatch(self):
        with tempfile.TemporaryDirectory() as directory:
            root=Path(directory); prepared=root/"open-korean-benchmarks-work"/"prepared"
            prepared.mkdir(parents=True)
            (prepared/"manifest.json").write_text(json.dumps({"schema_version":1,"kspan":{
              "key_worldbet_integrity_status":"WARN","key_worldbet_integrity_mismatches":22843,
              "key_worldbet_integrity_mismatches_by_track":{"modern":13078,"conservative":9765}}}),encoding="utf-8")
            for track,relative in MULTI_ENGINE_REPORTS:
                path=root/relative; path.parent.mkdir(parents=True,exist_ok=True)
                report=multi_report(
                    eligible=1 if track == "ipa-dict-ko" else 2,
                    input_reference_filter=IPA_DICT_FILTER if track == "ipa-dict-ko" else None,
                )
                if track == "ipa-dict-ko":
                    report["input_reference_filter"]["ambiguous_reference_tokens_excluded"] = 0
                path.write_text(json.dumps(report),encoding="utf-8")
            for track,relative in BROWSER_REPORTS:
                path=root/relative; path.parent.mkdir(parents=True,exist_ok=True)
                path.write_text(json.dumps(browser_report(track.rsplit("-",1)[-1])),encoding="utf-8")
            (root/"narrow-v36-six-corpus-report.json").write_text(json.dumps(narrow_six_corpus_report()),encoding="utf-8")
            with self.assertRaisesRegex(AssertionError,"IPA-Dict multi-engine denominator differs from its complete source-alternative cohort"):
                build_summary(root)

    def test_rejects_soft_rewriting_a_strict_resolved_ipa(self):
        with tempfile.TemporaryDirectory() as directory:
            root=Path(directory); prepared=root/"open-korean-benchmarks-work"/"prepared"
            prepared.mkdir(parents=True)
            (prepared/"manifest.json").write_text(json.dumps({"schema_version":1,"kspan":{
              "key_worldbet_integrity_status":"WARN","key_worldbet_integrity_mismatches":22843,
              "key_worldbet_integrity_mismatches_by_track":{"modern":13078,"conservative":9765}}}),encoding="utf-8")
            for track,relative in MULTI_ENGINE_REPORTS:
                path=root/relative; path.parent.mkdir(parents=True,exist_ok=True)
                report = multi_report(
                    eligible=1 if track == "ipa-dict-ko" else 2,
                    input_reference_filter=IPA_DICT_FILTER if track == "ipa-dict-ko" else None,
                )
                path.write_text(json.dumps(report),encoding="utf-8")
            for track,relative in BROWSER_REPORTS:
                path=root/relative; path.parent.mkdir(parents=True,exist_ok=True)
                path.write_text(json.dumps(browser_report(track.rsplit("-",1)[-1])),encoding="utf-8")
            (root/"narrow-v36-six-corpus-report.json").write_text(json.dumps(narrow_six_corpus_report()),encoding="utf-8")
            soft_path=root/dict(BROWSER_REPORTS)["ugtphon-soft"]
            soft=json.loads(soft_path.read_text(encoding="utf-8"))
            soft["records"][0]["predicted"]="changed-IPA"
            soft_path.write_text(json.dumps(soft),encoding="utf-8")
            with self.assertRaisesRegex(AssertionError,"Soft changed or dropped Strict-resolved IPA"):
                build_summary(root)

    def test_workflow_uploads_only_aggregate_summary_and_source_hashes(self):
        workflow=(Path(__file__).resolve().parents[1]/".github/workflows/multi-engine-ipa-benchmark.yml").read_text(encoding="utf-8")
        upload=workflow.split("name: multi-engine-korean-ipa-diagnostic",1)[1].split("retention-days: 30",1)[0]
        self.assertIn("korean-benchmark-aggregate-summary.json",upload)
        self.assertIn("source-sha256.txt",upload)
        for forbidden in ("multi-engine-ipa-report.json","sigmorphon-kor-test.tsv",
          "phonemize-predictions.json","mismatch-fragments.csv","reviewer-a.csv",
          "ipa-holdout-review-packets/"):
            self.assertNotIn(forbidden,upload)

if __name__=="__main__": unittest.main()
