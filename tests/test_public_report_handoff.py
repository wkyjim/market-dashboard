import importlib
import json
from pathlib import Path

import pytest


@pytest.fixture
def public_release(tmp_path, monkeypatch):
    monkeypatch.syspath_prepend(str(Path(__file__).resolve().parents[1] / "handoff"))
    verifier = importlib.import_module("public_report_verifier")
    edition = "2026-12-12T10:54:11.221Z"
    current = {"reportPath": verifier.MARKDOWN, "reportDate": edition, "asOf": "2026-12-11"}
    (tmp_path / "data").mkdir()
    (tmp_path / verifier.STRUCTURED).write_bytes(json.dumps({"version": 1, "current": current}).encode())
    (tmp_path / verifier.MARKDOWN).write_bytes(
        f"# AEGIS Public Market Report\n\nResearch edition: {edition}\n\nMarket data as of: 2026-12-11\n".encode()
    )
    return verifier, tmp_path, edition


def test_trusted_public_seal_verifies_exact_http_bytes(public_release):
    verifier, directory, edition = public_release
    seal = verifier.seal_public_artifact(directory, expected_edition=edition)
    path = directory / "seal.json"
    path.write_text(json.dumps(seal), encoding="utf8")
    digests = verifier.read_trusted_seal(path, expected_edition=edition)

    def fetch(name):
        return (directory / name).read_bytes()

    assert verifier.verify_public_assets(fetch, digests, expected_edition=edition) == digests
    with pytest.raises(ValueError, match="checksum mismatch"):
        verifier.verify_public_assets(lambda name: fetch(name).replace(b"\n", b"\r\n"), digests, expected_edition=edition)


def test_wrong_edition_and_unsafe_seal_paths_are_refused(public_release):
    verifier, directory, edition = public_release
    with pytest.raises(ValueError, match="Unexpected build research edition"):
        verifier.seal_public_artifact(directory, expected_edition="another-edition")
    seal = verifier.seal_public_artifact(directory, expected_edition=edition)
    seal["sha256"]["data/latest-report.md"] = "a" * 64
    path = directory / "seal.json"
    path.write_text(json.dumps(seal), encoding="utf8")
    with pytest.raises(ValueError, match="Invalid trusted public report seal"):
        verifier.read_trusted_seal(path, expected_edition=edition)
