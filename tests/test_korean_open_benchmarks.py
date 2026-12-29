import csv
import hashlib
import json
import tempfile
import unittest
import zipfile
from pathlib import Path
from unittest.mock import patch

from scripts.run_open_korean_benchmark_ci import (
    BROWSER_MORPHOLOGY_MODES,
    ExternalSourceUnavailable,
    KSPAN_EXPECTED_MD5,
    KSPAN_FILE_URLS,
    KSPAN_BUNDLE_URL,
    KSPAN_BUNDLE_FALLBACK_URL,
    KSPAN_METADATA_URL,
    _validate_kspan_metadata,
    _download_kspan_sources,
    main as run_open_benchmark_main,
    _extract_kspan_dataset_bundle,
    _download_seoul_archive,
    SEOUL_URLS,
)
from scripts.prepare_korean_open_benchmarks import (
    _load_kspan,
    _read_nikl_word_index,
    key_to_ipa,
    key_to_worldbet,
    prepare,
    worldbet_to_ipa,
)


class KoreanOpenBenchmarkPreparationTests(unittest.TestCase):
    def test_main_records_external_blocker_without_failing_core_workflow(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            workdir = root / "open-korean-work"
            with patch("sys.argv", ["run_open_korean_benchmark_ci.py", "--workdir", str(workdir)]):
                with patch(
                    "scripts.run_open_korean_benchmark_ci.run",
                    side_effect=ExternalSourceUnavailable("HTTP 403 Forbidden: Dataverse"),
                ):
                    self.assertEqual(run_open_benchmark_main(), 0)

            status_path = root / "open-korean-benchmark-status.json"
            status = json.loads(status_path.read_text(encoding="utf-8"))
            self.assertEqual(status["status"], "BLOCKED_EXTERNAL_SOURCE")
            self.assertFalse(status["benchmark_scores_produced"])
            self.assertTrue(status["retry_required"])
            self.assertIn("HTTP 403", status["reason"])

    def test_transient_public_source_http_403_is_classified_as_external_blocker(self):
        import urllib.error
        from scripts.run_open_korean_benchmark_ci import _download

        with tempfile.TemporaryDirectory() as directory:
            destination = Path(directory) / "source.html"
            denied = urllib.error.HTTPError("https://example.test/source", 403, "Forbidden", {}, None)
            with patch("scripts.run_open_korean_benchmark_ci.urllib.request.urlopen", side_effect=denied):
                with patch("scripts.run_open_korean_benchmark_ci.time.sleep"):
                    with self.assertRaises(ExternalSourceUnavailable):
                        _download("https://example.test/source", destination)
            self.assertFalse(destination.exists())

    def test_dns_and_timeout_failures_are_classified_as_external_blockers(self):
        import urllib.error
        from scripts.run_open_korean_benchmark_ci import _download

        failures = [
            urllib.error.URLError("Name or service not known"),
            TimeoutError("connection timed out"),
            ConnectionError("connection reset"),
        ]
        with tempfile.TemporaryDirectory() as directory:
            for index, failure in enumerate(failures):
                destination = Path(directory) / f"source-{index}.dat"
                with patch("scripts.run_open_korean_benchmark_ci.urllib.request.urlopen", side_effect=failure):
                    with patch("scripts.run_open_korean_benchmark_ci.time.sleep"):
                        with patch(
                            "scripts.run_open_korean_benchmark_ci.subprocess.run",
                            side_effect=OSError("curl transport unavailable in test"),
                        ):
                            with self.assertRaises(ExternalSourceUnavailable):
                                _download("https://example.test/source", destination)
                self.assertFalse(destination.exists())

    def test_download_falls_back_to_curl_after_urllib_tls_handshake_timeouts(self):
        import urllib.error
        from scripts.run_open_korean_benchmark_ci import _download

        failure = urllib.error.URLError(TimeoutError("TLS handshake operation timed out"))
        with tempfile.TemporaryDirectory() as directory:
            destination = Path(directory) / "slr113-label.tgz"

            def fake_curl(command, **kwargs):
                output = Path(command[command.index("--output") + 1])
                output.write_bytes(b"verified-by-caller")
                return None

            with patch("scripts.run_open_korean_benchmark_ci.urllib.request.urlopen", side_effect=failure):
                with patch("scripts.run_open_korean_benchmark_ci.time.sleep"):
                    with patch("scripts.run_open_korean_benchmark_ci.subprocess.run", side_effect=fake_curl) as curl:
                        _download("https://www.openslr.org/resources/113/label.tgz", destination)

            self.assertEqual(destination.read_bytes(), b"verified-by-caller")
            self.assertEqual(curl.call_count, 1)
            self.assertIn("--http1.1", curl.call_args.args[0])
            self.assertFalse(destination.with_name(destination.name + ".part").exists())


    def test_seoul_mirror_transport_failures_remain_external_blockers(self):
        with tempfile.TemporaryDirectory() as directory:
            destination = Path(directory) / "label.tgz"
            failures = [ExternalSourceUnavailable(f"TLS timeout: {url}") for url in SEOUL_URLS]
            with patch("scripts.run_open_korean_benchmark_ci._download", side_effect=failures):
                with self.assertRaisesRegex(
                    ExternalSourceUnavailable,
                    "all SLR113 label archive mirrors are temporarily unavailable",
                ):
                    _download_seoul_archive(destination)

    def test_seoul_mirror_hash_mismatch_is_not_downgraded_to_transport_blocker(self):
        with tempfile.TemporaryDirectory() as directory:
            destination = Path(directory) / "label.tgz"

            def wrong_payload(url, path):
                path.write_bytes(b"not-the-pinned-SLR113-archive")

            with patch("scripts.run_open_korean_benchmark_ci._download", side_effect=wrong_payload):
                with patch("scripts.run_open_korean_benchmark_ci._sha256", return_value="wrong-hash"):
                    with self.assertRaisesRegex(RuntimeError, "failed validation"):
                        _download_seoul_archive(destination)

    def test_kspan_bundle_and_pinned_file_403s_become_external_blocker(self):
        import urllib.error

        denied_bundle = urllib.error.HTTPError(KSPAN_FILE_URLS["kspan_base.csv"], 403, "Forbidden", {}, None)
        with tempfile.TemporaryDirectory() as directory:
            with patch("scripts.run_open_korean_benchmark_ci._download", side_effect=[
                ExternalSourceUnavailable("HTTP 403 Forbidden: bundle"),
                ExternalSourceUnavailable("HTTP 403 Forbidden: canonical file"),
                ExternalSourceUnavailable("DNS failure: institutional versioned bundle"),
            ]) as download:
                with self.assertRaisesRegex(ExternalSourceUnavailable, "canonical versioned bundle, canonical pinned files, and DOI-versioned institutional mirror"):
                    _download_kspan_sources(Path(directory))
            self.assertEqual(download.call_count, 3)

    def test_kspan_bundle_403_with_non_http_fallback_error_stays_failure(self):
        with tempfile.TemporaryDirectory() as directory:
            with patch("scripts.run_open_korean_benchmark_ci._download", side_effect=[
                ExternalSourceUnavailable("HTTP 403 Forbidden: bundle"),
                RuntimeError("invalid pinned file payload"),
            ]):
                with self.assertRaisesRegex(RuntimeError, "invalid pinned file payload"):
                    _download_kspan_sources(Path(directory))


    def test_kspan_metadata_verifies_official_doi_version_and_spdx_cc0(self):
        payload = {
            "data": {
                "attributes": {
                    "doi": "10.18710/twm79f",
                    "titles": [{"title": "K-SPAN (Korean Surface Phones and Neighborhoods)"}],
                    "publisher": "DataverseNO",
                    "version": "2.1",
                    "types": {"resourceTypeGeneral": "Dataset"},
                    "rightsList": [{
                        "rights": "Creative Commons Zero v1.0 Universal",
                        "rightsUri": "https://creativecommons.org/publicdomain/zero/1.0/legalcode",
                        "rightsIdentifier": "cc0-1.0",
                        "rightsIdentifierScheme": "SPDX",
                    }],
                }
            }
        }
        self.assertTrue(KSPAN_METADATA_URL.startswith("https://api.datacite.org/dois/"))
        self.assertEqual(KSPAN_FILE_URLS["kspan_base.csv"], "https://dataverse.no/api/access/datafile/1010?format=original")
        self.assertEqual(KSPAN_FILE_URLS["kspan_doc.pdf"], "https://dataverse.no/api/access/datafile/1009")
        self.assertIn("/versions/2.1?", KSPAN_BUNDLE_FALLBACK_URL)
        self.assertIn("persistentId=doi:10.18710/TWM79F", KSPAN_BUNDLE_FALLBACK_URL)
        _validate_kspan_metadata(payload)

        payload["data"]["attributes"]["version"] = "2.2"
        with self.assertRaisesRegex(ValueError, "version 2.1"):
            _validate_kspan_metadata(payload)

        payload["data"]["attributes"]["version"] = "2.1"
        payload["data"]["attributes"]["rightsList"] = []
        with self.assertRaisesRegex(ValueError, "SPDX CC0-1.0"):
            _validate_kspan_metadata(payload)

    def test_kspan_v2_1_md5_pins_match_published_dataverse_metadata(self):
        self.assertEqual(
            KSPAN_EXPECTED_MD5,
            {
                "kspan_base.csv": "a0753c4f2421eb071d76b730eb87cbeb",
                "kspan_doc.pdf": "2bf63cc0704a2fe3b4c40445192af77f",
            },
        )

    def test_versioned_kspan_bundle_extracts_exact_named_sources(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            bundle = root / "kspan-v2.1.zip"
            output = root / "sources"
            with zipfile.ZipFile(bundle, "w", compression=zipfile.ZIP_DEFLATED) as archive:
                archive.writestr("K-SPAN/kspan_base.csv", b"WordNum,ModernKey\\n1,rlur\\n")
                archive.writestr("K-SPAN/kspan_doc.pdf", b"%PDF-1.4\nfixture")
                archive.writestr("MANIFEST.TXT", "K-SPAN v2.1")
            csv_path, pdf_path = _extract_kspan_dataset_bundle(bundle, output)
            self.assertEqual(csv_path.read_bytes(), b"WordNum,ModernKey\\n1,rlur\\n")
            self.assertEqual(pdf_path.read_bytes(), b"%PDF-1.4\nfixture")

    def test_kspan_institutional_fallback_uses_doi_versioned_bundle_and_hash_pins(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            csv_bytes = b"WordNum,ModernKey\n1,rk\n"
            pdf_bytes = b"%PDF-1.4\nK-SPAN v2.1 fixture"
            expected = {
                "kspan_base.csv": hashlib.md5(csv_bytes).hexdigest(),
                "kspan_doc.pdf": hashlib.md5(pdf_bytes).hexdigest(),
            }

            def fake_download(url, destination):
                if url == KSPAN_BUNDLE_URL:
                    raise ExternalSourceUnavailable("HTTP 403 Forbidden: canonical bundle")
                if url == KSPAN_FILE_URLS["kspan_base.csv"]:
                    raise ExternalSourceUnavailable("HTTP 403 Forbidden: canonical original CSV")
                if url != KSPAN_BUNDLE_FALLBACK_URL:
                    raise AssertionError(f"unexpected K-SPAN URL: {url}")
                with zipfile.ZipFile(destination, "w", compression=zipfile.ZIP_DEFLATED) as archive:
                    archive.writestr("K-SPAN/kspan_base.csv", csv_bytes)
                    archive.writestr("K-SPAN/kspan_doc.pdf", pdf_bytes)

            with patch("scripts.run_open_korean_benchmark_ci._download", side_effect=fake_download):
                with patch.dict(KSPAN_EXPECTED_MD5, expected, clear=True):
                    csv_path, pdf_path = _download_kspan_sources(root)

            self.assertEqual(csv_path.read_bytes(), csv_bytes)
            self.assertEqual(pdf_path.read_bytes(), pdf_bytes)


    def test_versioned_kspan_bundle_rejects_ambiguous_source_names(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            bundle = root / "kspan-v2.1.zip"
            with zipfile.ZipFile(bundle, "w") as archive:
                archive.writestr("a/kspan_base.csv", b"one")
                archive.writestr("b/kspan_base.csv", b"two")
                archive.writestr("kspan_doc.pdf", b"%PDF")
            with self.assertRaisesRegex(ValueError, "exactly one kspan_base.csv"):
                _extract_kspan_dataset_bundle(bundle, root / "sources")

    def test_kspan_key_and_worldbet_mapping_examples(self):
        # Dubeolsik O/P keys are ㅐ/ㅔ respectively; WorldBet E/e represent
        # /ɛ/ and /e/ in the K-SPAN encoding.
        self.assertEqual(key_to_worldbet("o"), "e")
        self.assertEqual(key_to_worldbet("p"), "E")
        # Exhaustive K-SPAN 2.1 kspan_doc.pdf Table 1 contract. The source
        # explicitly distinguishes the single-character Key encoding from
        # the WorldBet strings stored in ModernPhon/ConservativePhon.
        self.assertEqual(
            key_to_worldbet("qQveExrRzwWctTasdfgkjhnmlop1234567OPiuyb:"),
            "pp*phtt*thkk*khtc}tc}*tc}hss*mnNlha^ouixieEwaw^we7ywEixijejEjaj^joju:",
        )
        self.assertEqual(key_to_ipa("o"), "e")
        self.assertEqual(key_to_ipa("p"), "ɛ")
        self.assertEqual(key_to_worldbet("rlur"), "kij^k")
        self.assertEqual(key_to_ipa("rlur"), "kijʌk")
        self.assertEqual(key_to_worldbet("rk"), "ka")
        self.assertEqual(key_to_ipa("rk"), "ka")
        # K-SPAN 2.1 kspan_doc.pdf, Table 1: key m -> WorldBet ix -> IPA ɯ;
        # key 7 -> WorldBet ixi -> IPA ɯi. Longest-match preserves ixi as one segment.
        self.assertEqual(worldbet_to_ipa("p*thtc}hNixwE"), "p͈tʰtɕʰŋɯwɛ")
        self.assertEqual(worldbet_to_ipa("ix"), "ɯ")
        # Hieronymus WorldBet uses ^ for IPA /ʌ/; K-SPAN j^ and w^ preserve glides.
        self.assertEqual(worldbet_to_ipa("^j^w^"), "ʌjʌwʌ")
        self.assertEqual(worldbet_to_ipa("ixi"), "ɯi")
        # K-SPAN paper Table 1 explicitly attests modern /y/ -> WorldBet wi.
        self.assertEqual(worldbet_to_ipa("wi"), "wi")
        self.assertEqual(worldbet_to_ipa("kanixnkwi"), "kanɯnkwi")
        self.assertEqual(worldbet_to_ipa("j^w^"), "jʌwʌ")
        self.assertEqual(key_to_ipa("m"), "ɯ")
        self.assertEqual(key_to_ipa("7"), "ɯi")
        # Standalone WorldBet x is a consonant symbol, not the K-SPAN ix vowel.
        self.assertEqual(worldbet_to_ipa("xki"), "xki")

    def test_kspan_full_join_enforces_key_worldbet_integrity(self):
        # Exercise CSV -> NIKL WordNum join -> paired key/WorldBet encodings -> IPA.
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            nikl = root / "nikl.zip"
            kspan = root / "kspan.csv"
            self._write_nikl_zip(nikl)
            fields = [
                "WordNum", "ModernKey", "ConservativeKey", "OrthographyKey",
                "ModernPhon", "ConservativePhon", "SyllableCount",
                "OrthographyNumNeighbors", "OrthographyMeanNeighborFreq",
                "ModernNumNeighbors", "ModernMeanNeighborFreq",
                "ConservativeNumNeighbors", "ConservativeMeanNeighborFreq",
                "OrthographyNumNeighborsSyll", "OrthographyMeanNeighborFreqSyll",
                "ModernNumNeighborsSyll", "ModernMeanNeighborFreqSyll",
                "ConservativeNumNeighborsSyll", "ConservativeMeanNeighborFreqSyll",
            ]
            with kspan.open("w", encoding="utf-8", newline="") as stream:
                writer = csv.writer(stream, delimiter="\t")
                writer.writerow(fields)
                writer.writerow(["3", "o", "p", "o", "e", "E", "1"] + ["0"] * 12)

            modern, conservative, metadata = _load_kspan(kspan, nikl, expected_rows=1)
            self.assertEqual(modern[0]["canonical"], "나")
            self.assertEqual(modern[0]["phonemes"], "e")
            self.assertEqual(conservative[0]["phonemes"], "ɛ")
            self.assertEqual(metadata["key_worldbet_integrity_status"], "PASS")
            self.assertEqual(metadata["key_worldbet_integrity_mismatches"], 0)
            self.assertEqual(
                metadata["key_worldbet_integrity_mismatches_by_track"],
                {"modern": 0, "conservative": 0},
            )


    def test_kspan_key_worldbet_mismatch_is_reported_without_replacing_worldbet(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            nikl = root / "nikl.zip"
            kspan = root / "kspan.csv"
            self._write_nikl_zip(nikl)
            self._write_kspan(kspan)
            with kspan.open("r", encoding="utf-8", newline="") as stream:
                rows = list(csv.reader(stream, delimiter="\t"))
            rows[1][4] = "kij^t"
            with kspan.open("w", encoding="utf-8", newline="") as stream:
                csv.writer(stream, delimiter="\t").writerows(rows)
            modern, conservative, metadata = _load_kspan(kspan, nikl, expected_rows=None)
            self.assertEqual(modern[0]["phonemes"], "kijʌt")
            self.assertEqual(conservative[0]["phonemes"], "kijʌk")
            self.assertEqual(metadata["key_worldbet_integrity_status"], "WARN")
            self.assertEqual(metadata["key_worldbet_integrity_mismatches"], 1)
            self.assertEqual(
                metadata["key_worldbet_integrity_mismatches_by_track"],
                {"modern": 1, "conservative": 0},
            )
            self.assertIn("1:modern", metadata["key_worldbet_integrity_examples"][0])
            self.assertEqual(metadata["key_worldbet_mismatch_symbols_by_track"]["modern"], {"k>t": 1})
            self.assertEqual(metadata["key_worldbet_mismatch_symbols_by_track"]["conservative"], {})

    def test_unknown_kspan_key_is_not_silently_guessed(self):
        with self.assertRaisesRegex(ValueError, "unknown K-SPAN"):
            key_to_worldbet("rlur?")

    def _write_nikl_zip(self, path: Path):
        content = "순위 빈도 표제어 동형어 품사\n1 500 기역 - 명사\n2 400 가 - 명사\n3 300 나 - 명사\n4 200 다 - 명사\n".encode("cp949")
        with zipfile.ZipFile(path, "w", compression=zipfile.ZIP_DEFLATED) as archive:
            archive.writestr("MKUFS2/일반어휘통계.txt", content)

    def _write_kspan(self, path: Path):
        fields = [
            "WordNum", "ModernKey", "ConservativeKey", "OrthographyKey",
            "ModernPhon", "ConservativePhon", "SyllableCount",
            "OrthographyNumNeighbors", "OrthographyMeanNeighborFreq",
            "ModernNumNeighbors", "ModernMeanNeighborFreq",
            "ConservativeNumNeighbors", "ConservativeMeanNeighborFreq",
            "OrthographyNumNeighborsSyll", "OrthographyMeanNeighborFreqSyll",
            "ModernNumNeighborsSyll", "ModernMeanNeighborFreqSyll",
            "ConservativeNumNeighborsSyll", "ConservativeMeanNeighborFreqSyll",
        ]
        rows = [
            ["1", "rlur", "rlur", "rlur", "kij^k", "kij^k", "2"] + ["0"] * 12,
            ["2", "rk", "rk", "rk", "ka", "ka", "1"] + ["0"] * 12,
        ]
        with path.open("w", encoding="utf-8", newline="") as stream:
            writer = csv.writer(stream, delimiter="\t")
            writer.writerow(fields)
            writer.writerows(rows)

    def test_nikl_word_index_supports_utf16_little_and_big_endian_exports(self):
        text = "순위 빈도 표제어 동형어 품사\n1 500 기역 - 명사\n2 400 가 - 명사\n"
        fixtures = (
            ("utf-16-le", text.encode("utf-16-le")),
            ("utf-16-be", text.encode("utf-16-be")),
            ("utf-16-bom", b"\xff\xfe" + text.encode("utf-16-le")),
        )
        for encoding, encoded in fixtures:
            with self.subTest(encoding=encoding), tempfile.TemporaryDirectory() as directory:
                archive_path = Path(directory) / "nikl.zip"
                with zipfile.ZipFile(archive_path, "w", compression=zipfile.ZIP_DEFLATED) as archive:
                    archive.writestr("MKUFS2/일반어휘통계.txt", encoded)
                index = _read_nikl_word_index(archive_path)
                self.assertEqual(index, {1: "기역", 2: "가"})

    def test_nikl_word_index_rejects_unrecognized_encoding_with_actionable_error(self):
        with tempfile.TemporaryDirectory() as directory:
            archive_path = Path(directory) / "nikl.zip"
            with zipfile.ZipFile(archive_path, "w") as archive:
                archive.writestr("MKUFS2/일반어휘통계.txt", bytes(range(256)) * 8)
            with self.assertRaisesRegex(ValueError, "numbered word records"):
                _read_nikl_word_index(archive_path)

    def test_nikl_word_index_and_kspan_worldbet_integrity(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            nikl = root / "nikl.zip"
            kspan = root / "kspan.csv"
            self._write_nikl_zip(nikl)
            self._write_kspan(kspan)
            index = _read_nikl_word_index(nikl)
            self.assertEqual(index[1], "기역")
            self.assertEqual(index[2], "가")
            modern, conservative, metadata = _load_kspan(kspan, nikl, expected_rows=None)
            self.assertEqual([row["canonical"] for row in modern], ["기역", "가"])
            self.assertEqual([row["tokens"][0]["phoneme"] for row in modern], ["kijʌk", "ka"])
            self.assertEqual([row["tokens"][0]["phoneme"] for row in conservative], ["kijʌk", "ka"])
            self.assertEqual(metadata["key_worldbet_integrity_status"], "PASS")
            self.assertEqual(metadata["key_worldbet_integrity_mismatches"], 0)
            self.assertEqual(metadata["source_delimiter"], "\t")

    def test_kspan_row_count_gate_detects_dataset_drift(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            nikl = root / "nikl.zip"
            kspan = root / "kspan.csv"
            self._write_nikl_zip(nikl)
            self._write_kspan(kspan)
            with self.assertRaisesRegex(ValueError, "row-count drift"):
                _load_kspan(kspan, nikl)

    def test_prepare_builds_overlap_filtered_reproducible_tracks(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            nikl = root / "nikl.zip"
            kspan = root / "kspan.csv"
            ipa_dict = root / "ko.txt"
            ugt = root / "ugt.json"
            sig = root / "sig.json"
            seoul = root / "seoul.json"
            output = root / "out"
            self._write_nikl_zip(nikl)
            self._write_kspan(kspan)
            ipa_dict.write_text("가\tka\n나\tna\n다\tta\n", encoding="utf-8")
            ugt.write_text(json.dumps([{
                "id": "u1", "lang": "ko", "split": "test", "text": "가",
                "canonical": "가", "phonemes": "ka",
                "tokens": [{"canonical": "가", "phoneme": "ka"}],
            }], ensure_ascii=False), encoding="utf-8")
            sig.write_text(json.dumps([{
                "id": "s1", "lang": "ko", "split": "test", "text": "나",
                "canonical": "나", "phonemes": "na",
                "tokens": [{"canonical": "나", "phoneme": "na"}],
            }], ensure_ascii=False), encoding="utf-8")
            seoul.write_text(json.dumps([
                {"source": "다", "gold": "ta", "weight": 2},
                {"source": "라", "gold": "ɾa", "weight": 1},
            ], ensure_ascii=False), encoding="utf-8")

            manifest = prepare(
                kspan, nikl, ipa_dict, ugt, sig, seoul, output,
                sample_size=1, seed=123, expected_kspan_rows=None,
            )
            modern = json.loads((output / "kspan-modern.json").read_text(encoding="utf-8"))
            ipa = json.loads((output / "ipa-dict-ko.json").read_text(encoding="utf-8"))
            seoul_rows = json.loads((output / "seoul-ipa.json").read_text(encoding="utf-8"))
            self.assertEqual(len(modern), 1)
            self.assertEqual(modern[0]["canonical"], "기역")
            self.assertEqual(len(ipa), 1)
            self.assertEqual(ipa[0]["canonical"], "다")
            self.assertEqual(len(seoul_rows), 1)
            self.assertEqual(seoul_rows[0]["lang"], "ko")
            self.assertEqual(manifest["kspan"]["overlap_excluded_word_types"], 1)
            self.assertEqual(manifest["ipa_dict"]["overlap_excluded_word_types"], 2)
            self.assertTrue((output / "manifest.json").exists())


class KoreanOpenBenchmarkModeContractTests(unittest.TestCase):
    def test_browser_benchmark_runs_only_strict_and_soft_modes(self):
        self.assertEqual(BROWSER_MORPHOLOGY_MODES, ("strict", "soft"))
        self.assertNotIn("super-soft", BROWSER_MORPHOLOGY_MODES)


class NarrowBenchmarkWorkflowOrderTests(unittest.TestCase):
    def test_paired_narrow_exact_runs_before_slow_multi_engine_comparison(self):
        workflow = (Path(__file__).resolve().parents[1] / ".github/workflows/multi-engine-ipa-benchmark.yml").read_text(encoding="utf-8")
        self.assertLess(
            workflow.index("Run paired standard versus Extended IPA layer benchmark"),
            workflow.index("Run multi-engine comparison"),
            "Narrow Exact/CER must not wait behind the unrelated broad multi-engine comparison",
        )
        self.assertLess(
            workflow.index("Upload paired standard versus Extended IPA report"),
            workflow.index("Run multi-engine comparison"),
        )


if __name__ == "__main__":
    unittest.main()
