#!/usr/bin/env python3
"""Download, prepare, benchmark and summarize the open supplemental Korean tracks."""
from __future__ import annotations

import hashlib
import json
import os
import shutil
import subprocess
import sys
import tarfile
import time
import urllib.error
import urllib.request
import zipfile
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.prepare_korean_open_benchmarks import prepare
from scripts.summarize_korean_benchmark_reports import summarize
KSPAN_BUNDLE_URL = (
    "https://dataverse.no/api/access/dataset/:persistentId/versions/2.1"
    "?persistentId=doi:10.18710/TWM79F&format=original"
)
KSPAN_METADATA_URL = "https://api.datacite.org/dois/10.18710/TWM79F"
KSPAN_FILE_URLS = {
    # Dataverse's default access representation is the archival .tab form.
    # The published MD5 pin is for the uploaded original kspan_base.csv.
    "kspan_base.csv": "https://dataverse.no/api/access/datafile/1010?format=original",
    "kspan_doc.pdf": "https://dataverse.no/api/access/datafile/1009",
}
# The paper-linked institutional Dataverse mirror is used only through its
# DOI-and-version-addressed bundle endpoint. File IDs are installation-local
# and must never be reused across Dataverse hosts.
KSPAN_BUNDLE_FALLBACK_URL = (
    "https://opendata.uit.no/api/access/dataset/:persistentId/versions/2.1"
    "?persistentId=doi:10.18710/TWM79F&format=original"
)
KSPAN_EXPECTED_MD5 = {
    "kspan_base.csv": "a0753c4f2421eb071d76b730eb87cbeb",
    "kspan_doc.pdf": "2bf63cc0704a2fe3b4c40445192af77f",
}
NIKL_LICENSE_URL = "https://korean.go.kr/front/reportData/reportDataView.do?mn_id=207&report_seq=1&searchOrder=years"
NIKL_ZIP_URL = (
    "https://korean.go.kr/common/download.do?c_file_name=2c6f86ef-d5fe-489d-a545-9f6115c3d594_0.zip"
    "&file_path=reportData&o_file_name=%ED%98%84%EB%8C%80+%EA%B5%AD%EC%96%B4+%EC%82%AC%EC%9A%A9+%EB%B9%88%EB%8F%84+%EC%A1%B0%EC%82%AC+2.zip"
)
IPA_DICT_COMMIT = "972cd67dd5f96bc5660e28070cde26e3928abcd7"

# The public benchmark contract has exactly two morphology modes.
BROWSER_MORPHOLOGY_MODES = ("strict", "soft")
IPA_DICT_URL = f"https://raw.githubusercontent.com/open-dict-data/ipa-dict/{IPA_DICT_COMMIT}/data/ko.txt"
IPA_DICT_README_URL = f"https://raw.githubusercontent.com/open-dict-data/ipa-dict/{IPA_DICT_COMMIT}/README.md"
SEOUL_URLS = (
    # OpenSLR's public canonical host plus its two known mirrors. All downloads
    # are checked against the same immutable SLR113 archive SHA-256 below.
    "https://www.openslr.org/resources/113/label.tgz",
    "https://openslr.elda.org/resources/113/label.tgz",
    "https://openslr.trmal.net/resources/113/label.tgz",
)
SEOUL_SHA256 = "63c3f8ffa6976307a732689d6c5be7b2db4ec20f14bf276faf98c886add0d24b"


class ExternalSourceUnavailable(RuntimeError):
    """A public source is temporarily inaccessible; core benchmarks can still run."""


def _download_with_curl(url: str, destination: Path, timeout: int) -> None:
    """Retry a source with curl after urllib transport failures (not HTTP denials)."""
    partial = destination.with_name(destination.name + ".part")
    command = [
        "curl", "--fail", "--location", "--silent", "--show-error", "--http1.1",
        "--retry", "3", "--retry-all-errors", "--retry-delay", "2",
        "--retry-max-time", "300", "--connect-timeout", "30", "--max-time", "300",
        "--user-agent", "ClippyFirst-Korean-Benchmark/1.0",
        "--output", str(partial), url,
    ]
    try:
        subprocess.run(
            command, check=True, capture_output=True, text=True,
            timeout=max(timeout + 120, 300),
        )
        if not partial.is_file() or partial.stat().st_size == 0:
            raise RuntimeError("curl returned success without a non-empty response body")
        os.replace(partial, destination)
    except (OSError, subprocess.SubprocessError, RuntimeError) as exc:
        detail = getattr(exc, "stderr", None) or str(exc)
        raise ExternalSourceUnavailable(
            f"public source unavailable after urllib retries and curl fallback: {detail}: {url}"
        ) from exc
    finally:
        partial.unlink(missing_ok=True)


def _download(url: str, destination: Path, timeout: int = 180) -> None:
    destination.parent.mkdir(parents=True, exist_ok=True)
    last_error: Exception | None = None
    for attempt in range(3):
        try:
            request = urllib.request.Request(
                url,
                headers={"User-Agent": "ClippyFirst-Korean-Benchmark/1.0"},
            )
            with urllib.request.urlopen(request, timeout=timeout) as response:
                data = response.read()
            if not data:
                raise ValueError(f"empty response from {url}")
            destination.write_bytes(data)
            return
        except Exception as exc:  # network failures are retried, never silently skipped
            last_error = exc
            if attempt < 2:
                time.sleep(2 * (attempt + 1))
    if isinstance(last_error, urllib.error.HTTPError):
        if last_error.code in {403, 429, 500, 502, 503, 504}:
            raise ExternalSourceUnavailable(
                f"public source unavailable after 3 attempts: HTTP {last_error.code} "
                f"{last_error.reason}: {url}"
            ) from last_error
        raise RuntimeError(f"download failed after 3 attempts: {url}: {last_error}") from last_error
    if isinstance(last_error, (urllib.error.URLError, TimeoutError, ConnectionError)):
        # GitHub-hosted runners occasionally time out during the TLS handshake
        # to OpenSLR mirrors. Retry through curl's independent transport stack
        # before declaring the immutable source unavailable.
        _download_with_curl(url, destination, timeout)
        return
    raise RuntimeError(f"download failed after 3 attempts: {url}: {last_error}") from last_error


def _sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()

def _md5(path: Path) -> str:
    digest = hashlib.md5()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _extract_kspan_dataset_bundle(bundle_path: Path, destination: Path) -> tuple[Path, Path]:
    """Extract the two pinned K-SPAN v2.1 files from a versioned Dataverse bundle."""
    destination.mkdir(parents=True, exist_ok=True)
    extracted: dict[str, Path] = {}
    with zipfile.ZipFile(bundle_path) as archive:
        names = archive.namelist()
        for filename in ("kspan_base.csv", "kspan_doc.pdf"):
            matches = [
                name for name in names
                if Path(name).name == filename and not name.endswith("/")
            ]
            if len(matches) != 1:
                raise ValueError(
                    f"K-SPAN v2.1 bundle must contain exactly one {filename}; found {matches}"
                )
            target = destination / filename
            target.write_bytes(archive.read(matches[0]))
            extracted[filename] = target
    return extracted["kspan_base.csv"], extracted["kspan_doc.pdf"]


def _validate_kspan_metadata(payload: dict[str, Any]) -> None:
    """Require the official DOI record, exact v2.1 version and SPDX CC0 license."""
    attributes = payload.get("data", {}).get("attributes", {})
    titles = [str(item.get("title", "")) for item in attributes.get("titles", [])]
    has_cc0 = any(
        str(item.get("rightsIdentifier", "")).casefold() == "cc0-1.0"
        and str(item.get("rightsIdentifierScheme", "")).casefold() == "spdx"
        and item.get("rightsUri") == "https://creativecommons.org/publicdomain/zero/1.0/legalcode"
        for item in attributes.get("rightsList", [])
    )
    if (
        str(attributes.get("doi", "")).casefold() != "10.18710/twm79f"
        or "K-SPAN (Korean Surface Phones and Neighborhoods)" not in titles
        or str(attributes.get("version", "")) != "2.1"
        or attributes.get("publisher") != "DataverseNO"
        or attributes.get("types", {}).get("resourceTypeGeneral") != "Dataset"
        or not has_cc0
    ):
        raise ValueError(
            "K-SPAN DataCite DOI metadata no longer confirms the official dataset, "
            "version 2.1 and SPDX CC0-1.0 license"
        )


def _download_kspan_sources(workdir: Path) -> tuple[Path, Path]:
    """Fetch pinned K-SPAN v2.1 originals; never reuse file IDs across hosts.

    Dataverse's versioned bundle can be denied independently of public
    per-file access. The per-file CSV request explicitly asks for the saved
    original because the published MD5 is not the generated archival .tab
    representation. If canonical access fails, the institutional mirror is
    queried by DOI and version, not by installation-local file IDs.
    """
    workdir.mkdir(parents=True, exist_ok=True)
    bundle = workdir / "kspan-dataverse-v2.1.zip"
    try:
        _download(KSPAN_BUNDLE_URL, bundle)
    except RuntimeError as bundle_error:
        print(
            "K-SPAN versioned bundle endpoint unavailable; trying canonical "
            f"version-pinned file URLs: {bundle_error}",
            file=sys.stderr,
            flush=True,
        )
        paths = {
            filename: workdir / filename
            for filename in ("kspan_base.csv", "kspan_doc.pdf")
        }
        try:
            for filename, url in KSPAN_FILE_URLS.items():
                _download(url, paths[filename])
            sources = paths
        except ExternalSourceUnavailable as file_error:
            fallback_bundle = workdir / "kspan-institutional-v2.1.zip"
            print(
                "K-SPAN canonical file access unavailable; trying the "
                f"paper-linked mirror by DOI/version: {file_error}",
                file=sys.stderr,
                flush=True,
            )
            try:
                _download(KSPAN_BUNDLE_FALLBACK_URL, fallback_bundle)
            except ExternalSourceUnavailable as fallback_error:
                message = (
                    "K-SPAN v2.1 unavailable through the canonical versioned "
                    "bundle, canonical pinned files, and DOI-versioned "
                    f"institutional mirror: bundle={bundle_error}; "
                    f"files={file_error}; mirror={fallback_error}"
                )
                if isinstance(bundle_error, ExternalSourceUnavailable):
                    raise ExternalSourceUnavailable(message) from fallback_error
                raise RuntimeError(message) from fallback_error
            csv_path, doc_path = _extract_kspan_dataset_bundle(fallback_bundle, workdir)
            sources = {"kspan_base.csv": csv_path, "kspan_doc.pdf": doc_path}
        except RuntimeError as file_error:
            message = (
                "K-SPAN v2.1 download failed through the versioned bundle and "
                f"canonical pinned file endpoints; bundle={bundle_error}; "
                f"files={file_error}"
            )
            if isinstance(bundle_error, ExternalSourceUnavailable) and isinstance(file_error, ExternalSourceUnavailable):
                raise ExternalSourceUnavailable(message) from file_error
            raise RuntimeError(message) from file_error
    else:
        csv_path, doc_path = _extract_kspan_dataset_bundle(bundle, workdir)
        sources = {"kspan_base.csv": csv_path, "kspan_doc.pdf": doc_path}

    for filename, source_path in sources.items():
        actual_hash = _md5(source_path)
        expected_hash = KSPAN_EXPECTED_MD5[filename]
        if actual_hash != expected_hash:
            raise ValueError(
                f"K-SPAN {filename} MD5 mismatch for Dataverse v2.1 source: "
                f"expected {expected_hash}, got {actual_hash} "
                f"({source_path.stat().st_size} bytes; prefix={source_path.read_bytes()[:8].hex()})"
            )
    return sources["kspan_base.csv"], sources["kspan_doc.pdf"]


def _download_seoul_archive(destination: Path) -> Path:
    """Fetch SLR113 from its mirrors and preserve transport-blocker classification."""
    errors: list[Exception] = []
    for url in SEOUL_URLS:
        try:
            _download(url, destination)
            actual_hash = _sha256(destination)
            if actual_hash != SEOUL_SHA256:
                raise ValueError(
                    f"SLR113 mirror returned an unexpected archive hash: {url} "
                    f"(expected {SEOUL_SHA256}, got {actual_hash})"
                )
            return destination
        except Exception as exc:
            errors.append(exc)

    detail = "; ".join(f"{type(error).__name__}: {error}" for error in errors)
    if errors and all(isinstance(error, ExternalSourceUnavailable) for error in errors):
        raise ExternalSourceUnavailable(
            f"all SLR113 label archive mirrors are temporarily unavailable: {detail}"
        ) from errors[-1]
    raise RuntimeError(f"all SLR113 label archive mirrors failed validation: {detail}") from errors[-1]


def _extract_seoul_archive(archive_path: Path, destination: Path) -> Path:
    destination.mkdir(parents=True, exist_ok=True)
    with tarfile.open(archive_path, "r:gz") as archive:
        archive.extractall(destination, filter="data")
    textgrid_zip = next(destination.rglob("label-TextGrid.zip"), None)
    if textgrid_zip is None:
        raise FileNotFoundError("SLR113 label archive did not contain label-TextGrid.zip")
    textgrid_root = destination / "textgrids"
    textgrid_root.mkdir(exist_ok=True)
    with zipfile.ZipFile(textgrid_zip) as archive:
        for name in archive.namelist():
            target = Path(name)
            if target.is_absolute() or ".." in target.parts:
                raise ValueError(f"unsafe path in Seoul TextGrid zip: {name}")
        archive.extractall(textgrid_root)
    return textgrid_root


def _run(command: list[str], env: dict[str, str], stdout_path: Path | None = None) -> None:
    print("+", " ".join(command), flush=True)
    if stdout_path is None:
        subprocess.run(command, cwd=ROOT, env=env, check=True)
    else:
        with stdout_path.open("w", encoding="utf-8") as stream:
            subprocess.run(command, cwd=ROOT, env=env, stdout=stream, stderr=subprocess.STDOUT, check=True)


def run(workdir: Path, sample_size: int = 1000, seed: int = 20261108) -> Path:
    workdir.mkdir(parents=True, exist_ok=True)
    seoul_root = workdir / "seoul-labels"
    open_root = workdir / "prepared"
    workdir.mkdir(parents=True, exist_ok=True)

    # Verify the source license statements before downloading/reusing the datasets.
    kspan_metadata = workdir / "kspan-datacite.json"
    nikl_license = workdir / "nikl-license.html"
    ipa_readme = workdir / "ipa-dict-README.md"
    _download(KSPAN_METADATA_URL, kspan_metadata)
    try:
        kspan_metadata_payload = json.loads(kspan_metadata.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, UnicodeDecodeError) as exc:
        raise ValueError("K-SPAN DataCite DOI endpoint did not return valid JSON metadata") from exc
    _validate_kspan_metadata(kspan_metadata_payload)
    _download(NIKL_LICENSE_URL, nikl_license)
    nikl_html = nikl_license.read_text(encoding="utf-8", errors="replace")
    if "제1유형" not in nikl_html or "출처표시" not in nikl_html:
        raise ValueError("NIKL MKUFS2 source page no longer confirms KOGL Type 1 attribution terms")
    _download(IPA_DICT_README_URL, ipa_readme)
    ipa_credits = ipa_readme.read_text(encoding="utf-8", errors="replace")
    if "Korean data provided by" not in ipa_credits or "CC BY-SA" not in ipa_credits:
        raise ValueError("pinned IPA-Dict README does not document Korean source attribution/license")

    nikl_zip = workdir / "nikl-frequency.zip"
    ipa_dict = workdir / "ipa-dict-ko.txt"
    # Prefer one immutable versioned bundle; if Dataverse denies that route,
    # fetch the exact published file IDs and enforce the same immutable MD5 pins.
    kspan_csv, kspan_doc = _download_kspan_sources(workdir)
    # Print the publisher-supplied encoding table before validating the corpus.
    # This is diagnostic evidence only; the adapter mapping remains hard-coded
    # and is never inferred from benchmark labels.
    from pypdf import PdfReader

    kspan_doc_text = "\n".join(page.extract_text() or "" for page in PdfReader(str(kspan_doc)).pages)
    if not kspan_doc_text.strip():
        raise ValueError("K-SPAN 2.1 documentation PDF contains no extractable text")
    print("BEGIN OFFICIAL K-SPAN 2.1 DOCUMENT TEXT", file=sys.stderr, flush=True)
    print(kspan_doc_text, file=sys.stderr, flush=True)
    print("END OFFICIAL K-SPAN 2.1 DOCUMENT TEXT", file=sys.stderr, flush=True)
    _download(NIKL_ZIP_URL, nikl_zip)
    _download(IPA_DICT_URL, ipa_dict)

    seoul_archive = workdir / "seoul-label.tgz"
    _download_seoul_archive(seoul_archive)
    textgrid_root = _extract_seoul_archive(seoul_archive, seoul_root)

    inventory = workdir / "seoul-corpus-inventory.json"
    seoul_word_pairs = workdir / "seoul-word-pairs.json"
    seoul_ipa_pairs = workdir / "seoul-ipa-word-pairs.json"
    inspect_log = workdir / "seoul-textgrid-inspection.json"
    _run([
        sys.executable, str(ROOT / "scripts/inspect_seoul_corpus_textgrids.py"),
        "--root", str(textgrid_root),
        "--output", str(inventory),
        "--pairs-output", str(seoul_word_pairs),
        "--ipa-pairs-output", str(seoul_ipa_pairs),
    ], os.environ.copy(), inspect_log)

    manifest = prepare(
        kspan_csv=kspan_csv,
        nikl_zip=nikl_zip,
        ipa_dict=ipa_dict,
        ugtphon_json=Path(os.environ["RUNNER_TEMP"]) / "ko-test.json",
        sigmorphon_json=Path(os.environ["RUNNER_TEMP"]) / "sigmorphon-kor-test.json",
        seoul_ipa_pairs=seoul_ipa_pairs,
        output_dir=open_root,
        sample_size=sample_size,
        seed=seed,
        expected_kspan_rows=63836,
    )
    manifest["kspan"]["documentation_sha256"] = _sha256(kspan_doc)
    manifest["source_checks"] = {
        "kspan_license": "CC0 1.0 verified from Dataverse dataset landing page",
        "nikl_license": "KOGL Type 1 attribution verified from official NIKL report page",
        "ipa_dict_license": "Korean source CC BY-SA 4.0 and source attribution verified from pinned README",
        "seoul_archive_sha256": SEOUL_SHA256,
    }
    (open_root / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    (open_root / "source-sha256.txt").write_text(
        "\n".join(
            f"{_sha256(path)}  {path.name}"
            for path in (kspan_csv, kspan_doc, nikl_zip, ipa_dict, seoul_archive)
        ) + "\n",
        encoding="utf-8",
    )

    assert manifest["kspan"]["raw_rows"] == 63836
    assert manifest["kspan"]["key_worldbet_integrity_status"] == "WARN"
    assert manifest["kspan"]["key_worldbet_integrity_mismatches"] == 22843
    assert manifest["kspan"]["key_worldbet_integrity_mismatches_by_track"] == {
        "modern": 13078,
        "conservative": 9765,
    }
    assert manifest["kspan"]["key_worldbet_integrity_examples"]
    print(
        "K-SPAN source-field warning: scoring uses ModernPhon/ConservativePhon "
        "WorldBet references; parallel key fields differ in 22,843 rows "
        "(Modern 13,078; Conservative 9,765)."
    )
    assert manifest["kspan"]["unmatched_word_numbers"] == 0
    assert manifest["kspan"]["sampled_modern_word_types"] == sample_size
    assert manifest["kspan"]["sampled_conservative_word_types"] == sample_size
    assert manifest["ipa_dict"]["sampled_word_types"] == sample_size
    assert manifest["seoul"]["sampled_occurrences"] == sample_size

    env = os.environ.copy()
    node = shutil.which("node")
    if not node:
        raise RuntimeError("Node.js is required to create the IPA-Dict shared single-reference cohort")
    ipa_dict_shared_path = open_root / "ipa-dict-ko-single-reference.json"
    ipa_dict_filter_path = open_root / "ipa-dict-ko-single-reference-filter.json"
    _run([
        node, str(ROOT / "scripts/export_ipa_dict_single_reference_cohort.mjs"),
        "--input", str(open_root / "ipa-dict-ko.json"),
        "--output", str(ipa_dict_shared_path),
        "--metadata", str(ipa_dict_filter_path),
    ], env)
    ipa_dict_filter = json.loads(ipa_dict_filter_path.read_text(encoding="utf-8"))
    ipa_dict_shared_rows = json.loads(ipa_dict_shared_path.read_text(encoding="utf-8"))
    if (
        ipa_dict_filter.get("input_token_occurrences") != sample_size
        or ipa_dict_filter.get("retained_token_occurrences") != len(ipa_dict_shared_rows)
        or ipa_dict_filter.get("retained_token_occurrences", 0) < 1
        or ipa_dict_filter.get("input_token_occurrences")
            != ipa_dict_filter.get("ambiguous_reference_tokens_excluded", 0)
            + ipa_dict_filter.get("retained_token_occurrences", 0)
        or ipa_dict_filter.get("policy")
            != "exclude-multi-pronunciation-tokens-without-selecting-a-pronunciation"
    ):
        raise AssertionError("IPA-Dict shared single-reference cohort has inconsistent filtering metadata")
    print("IPA-Dict shared single-reference cohort", ipa_dict_filter, flush=True)

    for variable in ("KOG2P_ROOT", "KOG2PADVANCED_ROOT", "HANGUL_TO_IPA_ROOT", "PHONEMIZE_BASELINE_DIR"):
        if not env.get(variable):
            raise RuntimeError(f"required external engine path is not set: {variable}")

    tracks = (
        ("seoul-ipa", "Seoul Corpus SLR113 phonemic IPA sample",
         "OpenSLR SLR113; CC BY-NC 2.0; 1,000 weighted word occurrences; phonemic IPA, aggregate-only artifact",
         "seoul-ipa.json", sample_size),
        ("kspan-modern", "K-SPAN 2.1 Modern surface-phonetic sample",
         "K-SPAN 2.1 kspan_base.csv; CC0 1.0; joined to NIKL MKUFS2 (KOGL Type 1); official keystroke-to-IPA mapping",
         "kspan-modern.json", sample_size),
        ("kspan-conservative", "K-SPAN 2.1 Conservative surface-phonetic sample",
         "K-SPAN 2.1 kspan_base.csv; CC0 1.0; joined to NIKL MKUFS2 (KOGL Type 1); official keystroke-to-IPA mapping",
         "kspan-conservative.json", sample_size),
        ("ipa-dict-ko", "IPA-Dict Korean shared single-reference residual lexical sample",
         f"open-dict-data/ipa-dict@{IPA_DICT_COMMIT} data/ko.txt; Korean source CC BY-SA 4.0; Wiktionary lineage; exact overlap excluded; multi-pronunciation tokens excluded without selecting a variant",
         "ipa-dict-ko-single-reference.json", ipa_dict_filter["retained_token_occurrences"]),
    )
    multi_paths: list[str] = []
    for track, label, source, corpus_filename, expected_tokens in tracks:
        report = open_root / f"{track}-multi-engine-report.json"
        stdout = open_root / f"{track}-multi-engine-stdout.json"
        phonemize = open_root / f"{track}-phonemize-predictions.json"
        corpus_path = open_root / corpus_filename
        command = [
            sys.executable, str(ROOT / "scripts/benchmark_multi_engine_ko.py"),
            "--corpus", str(corpus_path),
            "--output", str(report),
            "--benchmark-name", label,
            "--dataset-source", source,
            "--kog2p-root", env["KOG2P_ROOT"],
            "--kog2padvanced-root", env["KOG2PADVANCED_ROOT"],
            "--hangul-to-ipa-root", env["HANGUL_TO_IPA_ROOT"],
            "--phonemize-root", env["PHONEMIZE_BASELINE_DIR"],
            "--phonemize-output", str(phonemize),
            "--timing-repetitions", "1",
        ]
        _run(command, env, stdout)
        if track in {"seoul-ipa", "kspan-modern", "kspan-conservative", "ipa-dict-ko"}:
            node = shutil.which("node")
            if not node:
                raise RuntimeError("Node.js is required for symmetric reference-aware IPA scoring")
            _run([
                node, str(ROOT / "scripts/score_reference_aware_engine_matrix.mjs"),
                "--report", str(report),
                "--corpus", str(corpus_path),
                "--track", {
                    "seoul-ipa": "Seoul Corpus SLR113",
                    "kspan-modern": "K-SPAN Modern",
                    "kspan-conservative": "K-SPAN Conservative",
                    "ipa-dict-ko": "IPA-Dict Korean",
                }[track],
            ], env)
        result = json.loads(report.read_text(encoding="utf-8"))
        if track == "ipa-dict-ko":
            result["input_reference_filter"] = ipa_dict_filter
            report.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        if result["eligible_token_occurrences"] != expected_tokens or len(result["engine_order"]) != 10:
            raise AssertionError(f"{track}: expected {expected_tokens} shared-cohort tokens and 10 engines")
        if set(result["engine_order"]) != set(result["engines"]):
            raise AssertionError(f"{track}: engine result keys differ from engine_order")
        if result["engines"]["clippyfirst_native"]["scored_tokens"] <= 0:
            raise AssertionError(f"{track}: ClippyFirst Native produced no scored tokens")
        for name in result["engine_order"]:
            metrics = result["engines"][name]
            print("ENGINE", track, name, {
                "strict_exact": metrics.get("exact_match_rate"),
                "strict_cer": metrics.get("character_error_rate"),
                "broad_exact": metrics.get("broad_candidate", {}).get("exact_match_rate"),
                "broad_cer": metrics.get("broad_candidate", {}).get("character_error_rate"),
            }, flush=True)
        multi_paths.append(f"{track}={report}")

    # Aggregate residual errors across the same 11 primary engine outputs.
    # Raw occurrence ledgers stay in runner temp storage and are never uploaded.
    mismatch_diagnostics = []
    for track, benchmark_name in (
        ("seoul-ipa", "Seoul Corpus SLR113"),
        ("kspan-modern", "K-SPAN Modern"),
        ("kspan-conservative", "K-SPAN Conservative"),
    ):
        diagnostic = open_root / f"{track}-reference-aware-mismatch-diagnostic.json"
        _run([
            node, str(ROOT / "scripts/analyze_reference_aware_mismatches.mjs"),
            "--report", str(open_root / f"{track}-multi-engine-report.json"),
            "--corpus", str(open_root / f"{track}.json"),
            "--track", benchmark_name,
            "--output", str(diagnostic),
        ], env)
        mismatch_diagnostics.append(json.loads(diagnostic.read_text(encoding="utf-8")))
    mismatch_summary = {
        "schema_version": 1,
        "report_scope": "aggregate-only; IPA-segment and codepoint-CER edits, word-context co-occurrence, and Narrow source-syllable provenance counts; no tokens, row IDs, raw IPA sequences or occurrence records",
        "tracks": mismatch_diagnostics,
    }
    mismatch_path = workdir.parent / "korean-reference-aware-mismatch-diagnostic.json"
    mismatch_path.write_text(json.dumps(mismatch_summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"reference_aware_mismatch_diagnostic": str(mismatch_path), "tracks": len(mismatch_diagnostics)}, ensure_ascii=False), flush=True)

    browser_paths: list[str] = []
    browser_tracks = (
        ("kspan-modern", "K-SPAN 2.1 Modern surface-phonetic sample", "K-SPAN 2.1; CC0 1.0; NIKL MKUFS2 word-index join; modern surface-phonetic IPA"),
        ("kspan-conservative", "K-SPAN 2.1 Conservative surface-phonetic sample", "K-SPAN 2.1; CC0 1.0; NIKL MKUFS2 word-index join; conservative surface-phonetic IPA"),
        ("ipa-dict-ko", "IPA-Dict Korean residual lexical sample", "IPA-Dict Korean; CC BY-SA 4.0; Wiktionary lineage; orthographic overlap excluded"),
    )
    node = shutil.which("node")
    if not node:
        raise RuntimeError("Node.js is required for Browser Strict/Soft benchmarks")
    for track, label, source in browser_tracks:
        mode_reports = {}
        for mode in BROWSER_MORPHOLOGY_MODES:
            report = open_root / f"{track}-browser-{mode}-report.json"
            _run([
                node, str(ROOT / "scripts/benchmark_kozak_kim_browser.mjs"),
                "--corpus", str(open_root / f"{track}.json"),
                "--split", "test",
                "--mode", mode,
                "--benchmark-name", label,
                "--dataset-source", source,
                "--output", str(report),
            ], env)
            result = json.loads(report.read_text(encoding="utf-8"))
            if result["eligible_tokens"] != sample_size or result["morphology_mode"] != mode:
                raise AssertionError(f"{track}/{mode}: unexpected eligible count or mode")
            if result["engine_errors"] != 0:
                raise AssertionError(f"{track}/{mode}: Browser engine errors: {result['engine_errors']}")
            mode_reports[mode] = result
            browser_paths.append(f"{track}-{mode}={report}")
        if mode_reports["soft"]["scored_tokens"] < mode_reports["strict"]["scored_tokens"]:
            raise AssertionError(f"{track}: Soft lost Strict-resolved source-scored outputs")
        if mode_reports["soft"]["output_available_tokens"] != sample_size:
            raise AssertionError(f"{track}: Soft did not emit an IPA candidate for every eligible word")
        for mode, result in mode_reports.items():
            print("BROWSER", track, mode, {
                "eligible": result["eligible_tokens"],
                "source_resolved_scored": result["scored_tokens"],
                "coverage": result["coverage_rate"],
                "candidate_available": result["output_available_tokens"],
                "exact": result["exact_match_rate"],
                "coverage_adjusted_exact": result["coverage_adjusted_exact_match_rate"],
                "cer": result["character_error_rate"],
                "heuristic": result["heuristic_tokens"],
                "typed_fallback": result["typed_fallback_tokens"],
            }, flush=True)

    summary_path = workdir.parent / "open-korean-benchmark-summary.json"
    summary = summarize(multi_paths, browser_paths, open_root / "manifest.json")
    summary_path.write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({
        "summary": str(summary_path),
        "manifest": str(open_root / "manifest.json"),
        "multi_engine_tracks": len(multi_paths),
        "browser_mode_reports": len(browser_paths),
        "sample_size": sample_size,
    }, ensure_ascii=False, indent=2), flush=True)
    return summary_path


def main() -> int:
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--workdir", type=Path, required=True)
    parser.add_argument("--sample-size", type=int, default=1000)
    parser.add_argument("--seed", type=int, default=20261108)
    args = parser.parse_args()
    try:
        run(args.workdir, args.sample_size, args.seed)
    except ExternalSourceUnavailable as exc:
        status_path = args.workdir.parent / "open-korean-benchmark-status.json"
        status = {
            "schema_version": 1,
            "status": "BLOCKED_EXTERNAL_SOURCE",
            "scope": "supplemental Seoul / K-SPAN / IPA-Dict matrix only",
            "reason": str(exc),
            "benchmark_scores_produced": False,
            "core_ugtphon_sigmorphon_and_standard_vs_extended_reports": "completed in preceding workflow steps",
            "retry_required": True,
        }
        status_path.parent.mkdir(parents=True, exist_ok=True)
        status_path.write_text(json.dumps(status, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(json.dumps(status, ensure_ascii=False, indent=2), flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
