import importlib
import json
import shutil
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]


@pytest.fixture
def public_release(tmp_path, monkeypatch):
    monkeypatch.syspath_prepend(str(ROOT / "handoff"))
    verifier = importlib.import_module("public_report_verifier")
    edition = "2026-12-12T10:54:11.221Z"
    current = {"reportPath": verifier.MARKDOWN, "reportDate": edition, "asOf": "2026-12-11"}
    (tmp_path / "data").mkdir()
    (tmp_path / verifier.STRUCTURED).write_bytes(json.dumps({"version": 1, "current": current}).encode())
    (tmp_path / verifier.MARKDOWN).write_bytes(
        f"# AEGIS Public Market Report\n\nResearch edition: {edition}\n\nMarket data as of: 2026-12-11\n".encode()
    )
    return verifier, tmp_path, edition


@pytest.fixture
def handoff(public_release, monkeypatch):
    verifier, _, _ = public_release
    daily = importlib.import_module("daily_publication")
    return verifier, daily


def pair(structured: dict, markdown: str):
    return json.dumps(structured), markdown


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


def test_publication_instant_is_a_separate_validated_clock(public_release):
    verifier, _, edition = public_release
    markdown = f"# AEGIS Public Market Report\n\nResearch edition: {edition}\n\nMarket data as of: 2026-12-11\n"
    current = {"reportPath": verifier.MARKDOWN, "reportDate": edition, "asOf": "2026-12-11",
               "publishedAt": "2026-12-12T11:50:50.828Z"}
    report = verifier.reconcile_public_report(*pair({"version": 1, "current": current, "archive": []}, markdown))
    assert report["reportDate"] == edition
    assert report["publishedAt"] == "2026-12-12T11:50:50.828Z"
    assert verifier.parse_instant(report["publishedAt"]) > verifier.parse_instant(report["reportDate"])

    # The publication instant never becomes the edition identity, and an unknown instant
    # stays null rather than being inferred from the identity.
    for value in (None, ""):
        bundle = {"version": 1, "current": {**current, "publishedAt": value}, "archive": []}
        assert verifier.reconcile_public_report(*pair(bundle, markdown))["reportDate"] == edition
        assert verifier.parse_instant(value) is None

    for bad in ("2026-12-12 11:50:50", "2026-12-12T11:50:50", "11:50", 1750000000):
        bundle = {"version": 1, "current": {**current, "publishedAt": bad}, "archive": []}
        with pytest.raises(ValueError, match="Invalid public publishedAt"):
            verifier.reconcile_public_report(*pair(bundle, markdown))


def test_publication_instant_must_advance(public_release):
    verifier, _, _ = public_release
    earlier = {"publishedAt": "2026-12-12T11:50:50.828Z"}
    later = {"publishedAt": "2026-12-12T12:00:00.000Z"}
    verifier.assert_publication_advances(later, earlier)
    for current, prior in ((earlier, earlier), (earlier, later)):
        with pytest.raises(ValueError, match="advance the publication instant"):
            verifier.assert_publication_advances(current, prior)
    # An edition that genuinely carries no instant cannot violate the rule.
    verifier.assert_publication_advances({"publishedAt": None}, earlier)
    verifier.assert_publication_advances(later, {})


def test_archive_identity_is_unique_and_ordered_by_publication_instant(public_release):
    verifier, _, edition = public_release
    archive = [
        {"date": "2026-12-05T10:34:18.015Z", "publishedAt": "2026-12-05T10:34:18.015Z", "reportPath": ""},
        {"date": "2026-11-29T09:16:15.853Z", "publishedAt": "2026-11-29T09:16:15.853Z", "reportPath": ""},
    ]
    verifier.assert_archive_identity(archive, edition)
    assert verifier.order_archive(archive) == archive
    assert verifier.order_archive(list(reversed(archive))) == archive

    with pytest.raises(ValueError, match="Duplicate or missing public archive identity"):
        verifier.assert_archive_identity([archive[0], archive[0]], edition)
    with pytest.raises(ValueError, match="Duplicate or missing public archive identity"):
        verifier.assert_archive_identity([{"publishedAt": "2026-12-05T10:34:18.015Z"}], edition)
    with pytest.raises(ValueError, match="duplicates the current edition"):
        verifier.assert_archive_identity([{"date": edition}], edition)

    # The publication instant outranks the identity when the two disagree.
    odd = [{"date": "2026-12-11T18:00:00.000Z", "publishedAt": "2026-12-11T16:00:00.000Z"},
           {"date": "2026-12-11T16:00:00.000Z", "publishedAt": "2026-12-11T17:00:00.000Z"}]
    assert verifier.order_archive(odd)[0]["date"] == "2026-12-11T16:00:00.000Z"


def test_public_payload_allowlist_refuses_unexpected_fields(public_release):
    verifier, _, edition = public_release
    markdown = f"# AEGIS Public Market Report\n\nResearch edition: {edition}\n\nMarket data as of: 2026-12-11\n"
    current = {"reportPath": verifier.MARKDOWN, "reportDate": edition, "asOf": "2026-12-11", "risks": ["keep this"]}
    for extra in ("snapshot_id", "qc_status", "source_timestamps", "run_dir", "lineage"):
        bundle = {"version": 1, "current": {**current, extra: "private"}, "archive": []}
        with pytest.raises(ValueError, match="Unexpected public current field: " + extra):
            verifier.reconcile_public_report(*pair(bundle, markdown))
    entry = {"date": "2026-12-05T10:34:18.015Z", "publishedAt": "2026-12-05T10:34:18.015Z"}
    bundle = {"version": 1, "current": current, "archive": [{**entry, "pointer": "/workspace/DB_builder/x"}]}
    with pytest.raises(ValueError, match="Unexpected public archive field: pointer"):
        verifier.reconcile_public_report(*pair(bundle, markdown))


def test_private_gate_blocks_internal_diagnostics_and_keeps_material_disclosures(handoff):
    verifier, daily = handoff
    for marker in ("snapshot_id", "snapshot binding", "section_snapshot_ids", "release_manifest",
                   "release_id", "run_dir", "raw_payload", "stage_records", "lineage", "research_funnel",
                   "source_timestamps", "qc_status", "PASS_WITH_WARNINGS", "total_tokens",
                   "model routing", "provider diagnostics", "DB_BUILDER_AUDIT_MODE",
                   "INVESTOR_NATIVE_DATA_TOKEN", "api_key", "/workspace/DB_builder", "C:\\private\\run"):
        assert daily.PRIVATE.search(marker), marker

    # Material investor disclosures -- including the accepted historical vendor-provenance
    # caveat (D6 R1) -- must never be treated as a leak by the D4 gate.
    for disclosure in (
        "股票資料含 provisional yfinance 列，資料品質有警告",
        "Data gaps: no explicit growth/inflation forecasts, no Fed guidance, and mixed provisional/canonical equity data",
        "Labour market cooling and wage growth are the main risk to the disinflation path.",
        "Brent and West Texas Intermediate crude prices are poised for their biggest one-day percentage drop.",
        "Scenario analysis is unavailable because the edition carries no explicit economic assumptions.",
    ):
        assert daily.PRIVATE.search(disclosure) is None, disclosure
    assert verifier.parse_instant("2026-12-12T11:50:50.828Z") is not None


@pytest.mark.skipif(not (ROOT / "public-site").is_dir(), reason="accepted Phase 1B seed not present")
def test_accepted_seed_tree_keeps_every_edition_and_withholds_internal_diagnostics(handoff, tmp_path):
    _, daily = handoff
    seed = ROOT / "public-site"
    files, current = daily.read_site(seed)
    assert len(files) == 17
    assert current["reportDate"] == "2026-12-12T10:54:11.221Z"

    bundle = json.loads(files[daily.STRUCTURED])
    assert [row["date"] for row in bundle["archive"]] == [
        "2026-12-05T10:34:18.015Z", "2026-11-29T09:16:15.853Z", "2026-11-28T22:45:31.806Z"]
    # D6 R1: both historical editions stay public with their data-quality caveat verbatim.
    for name, caveat in (
        ("data/public-market-report-20261129.md", "provisional yfinance"),
        ("data/public-market-report-20261205.md", "provisional/canonical equity data"),
    ):
        assert name in files
        assert caveat in files[name].decode("utf-8")
    assert "provisional" not in files["data/public-market-report.md"].decode("utf-8")

    copied = tmp_path / "site"
    shutil.copytree(seed, copied)
    (copied / "data/private.json").write_text("{}", encoding="utf-8")
    with pytest.raises(ValueError, match="Unexpected public tree path"):
        daily.read_site(copied)

    copied = tmp_path / "duplicate"
    shutil.copytree(seed, copied)
    structured = json.loads((copied / daily.STRUCTURED).read_bytes())
    structured["archive"].append(dict(structured["archive"][0]))
    (copied / daily.STRUCTURED).write_text(json.dumps(structured), encoding="utf-8")
    with pytest.raises(ValueError, match="Duplicate or missing public archive identity"):
        daily.read_site(copied)

    copied = tmp_path / "leak"
    shutil.copytree(seed, copied)
    (copied / daily.MARKDOWN).write_bytes(
        (copied / daily.MARKDOWN).read_bytes() + b"\nsnapshot_id: private\n")
    with pytest.raises(ValueError, match="Internal marker in public report"):
        daily.read_site(copied)
