from pathlib import Path
import tomllib

ROOT = Path(__file__).resolve().parents[1]


def test_python_distribution_declares_the_existing_custom_project_license():
    project = tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))["project"]
    assert project["license"] == "LicenseRef-ClippyFirst-Project-License"
    assert project["license-files"] == ["LICENSE"]
    license_text = (ROOT / "LICENSE").read_text(encoding="utf-8")
    assert "CLIPPYFIRST PROJECT LICENSE" in license_text
    assert "not an OSI-approved Open Source license" in license_text


def test_python_distribution_does_not_misrepresent_the_custom_license_as_open_source():
    project = tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))["project"]
    assert project["license"].startswith("LicenseRef-")
    assert "OSI Approved" not in project.get("classifiers", [])
