import importlib
import json
import shutil
import subprocess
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


@pytest.mark.skipif(shutil.which("node") is None, reason="node is required to render the pair")
def test_structured_tables_reconcile_and_refuse_tampering(handoff, tmp_path):
    verifier, _ = handoff
    payload = {
        "version": 1,
        "flowsTable": {
            "observationDate": "2026-12-11", "retrievedAt": "2026-12-13T06:11:15Z",
            "coverage": {"tickersMaster": 4, "tickersSupported": 2, "tickersRequested": 2,
                         "tickersCurrent": 1, "tickersWithData": 1, "tickersPublished": 2,
                         "tickersStale": 1, "tickersUnsupported": 2,
                         "unsupportedTickers": ["EEM", "IWM"],
                         "reconciliation": {"master": 4, "supported": 2, "current": 1,
                                            "stale": 1, "unsupported": 2, "status": "RECONCILED"},
                         "signalLayerTickers": 1},
            "windowCompleteness": {"unverifiedTickers": []},
            "zMethod": {"z20": "rolling-z(dailyFlowPctAumWinsorized, window=20, minObs=10)"},
            "provenance": {"flows": "public.etf_flow_features.flow_1d"},
            "rows": [
                {"ticker": "QQQ", "observationDate": "2026-12-11", "flow1d": 1250000,
                 "flow20d": 12000000, "flow60d": 20000000, "flowPctAum1d": 0.0021,
                 "flowPctAum20d": 0.0441, "z20": -0.4773, "z60": -0.4244, "price": 146.69,
                 "flowState": "Buying Weakness", "signalState": "inflow",
                 "source": "issuer: BlackRock historical", "flowMethod": "shares_delta_x_today_nav",
                 "zeroFlowReason": None, "observedSessions": 237,
                 "windowComplete": {"flow20d": True, "flow60d": True, "z20": True, "z60": True},
                 "calculationStatus": "COMPLETE"},
                {"ticker": "SPY", "observationDate": "2026-12-10", "flow1d": 0, "flow20d": None,
                 "flow60d": None, "flowPctAum1d": 0, "flowPctAum20d": None, "z20": 1.25,
                 "z60": None, "price": 703.5, "flowState": "Distribution", "signalState": None,
                 "source": "issuer: State Street / SPDR navhist",
                 "flowMethod": "shares_delta_zero_no_creation_redemption",
                 "zeroFlowReason": "NO_CREATION_REDEMPTION", "observedSessions": 237,
                 "windowComplete": {"flow20d": True, "flow60d": True, "z20": True, "z60": True},
                 "calculationStatus": "COMPLETE"},
            ],
        },
        "breadthTable": {
            "observationDate": "2026-12-11",
            "universe": {"constituents": 503, "priceRows": 501},
            "advanceDecline": {"advancers": 241, "decliners": 258, "advanceDeclineRatio": 0.934},
            "highsLows": {"newHighs": 0, "newLows": 1},
            "movingAverageParticipation": {"pctAbove50d": 40.24, "pctAbove200d": 49.08,
                                           "pctPositive20d": 22.36},
            "index": {"spxClose": 7066.1699, "spxReturn20dPct": -6.93},
            "sectorBreadthStatus": "STALE", "sectorBreadthObservationDate": "2026-11-09",
            "history": [{"date": "2026-12-11", "pctAbove50d": 40.24}],
        },
    }
    payload_path = tmp_path / "payload.json"
    payload_path.write_text(json.dumps(payload), encoding="utf-8")
    site = tmp_path / "pair"
    subprocess.run(["node", str(ROOT / "tests/build-public-pair.mjs"), str(payload_path), str(site)],
                   check=True, cwd=ROOT)
    structured = (site / verifier.STRUCTURED).read_text(encoding="utf-8")
    markdown = (site / verifier.MARKDOWN).read_text(encoding="utf-8")
    report = verifier.reconcile_public_report(structured, markdown)
    assert [row["ticker"] for row in report["flowsTable"]["rows"]] == ["QQQ", "SPY"]
    assert report["flowsTable"]["rows"][1]["z60"] is None
    assert report["breadthTable"]["sectorBreadthStatus"] == "STALE"
    # A missing value stays N/A in the Markdown; a printed zero is a mismatch.
    tampered = markdown.replace("| SPY | 2026-12-10 | 0 | N/A |", "| SPY | 2026-12-10 | 0 | 0 |")
    with pytest.raises(ValueError, match="is not N/A although the source has no value"):
        verifier.reconcile_public_report(structured, tampered)
    # A payload that zero-fills a missing z-score is refused even when the pair is consistent.
    bundle = json.loads(structured)
    bundle["current"]["flowsTable"]["rows"][1]["z60"] = 0
    with pytest.raises(ValueError, match="flow availability disagrees"):
        verifier.reconcile_public_report(json.dumps(bundle), tampered.replace("| 0 |", "| N/A |"))
    # Exact coverage partition and rolling-window completeness are hard gates.
    assert report["flowsTable"]["coverage"]["tickersMaster"] == 4
    assert report["flowsTable"]["coverage"]["unsupportedTickers"] == ["EEM", "IWM"]
    assert report["flowsTable"]["rows"][0]["windowComplete"]["z60"] is True
    for mutate, message in (
        (lambda table: table["coverage"].__setitem__("tickersMaster", 5), "does not reconcile"),
        (lambda table: table["coverage"].__setitem__("unsupportedTickers", ["EEM", "EEM"]),
         "Invalid public unsupported ticker list"),
        (lambda table: table["rows"][0].__setitem__("calculationStatus", "UNVERIFIED_SHORT_WINDOW"),
         "calculation status disagrees"),
        (lambda table: table["rows"][0]["windowComplete"].__setitem__("z20", False),
         "window completeness disagrees"),
        (lambda table: table.__setitem__("windowCompleteness", {"unverifiedTickers": ["QQQ"]}),
         "window completeness disagrees with the rows"),
    ):
        broken = json.loads(structured)
        mutate(broken["current"]["flowsTable"])
        with pytest.raises(ValueError, match=message):
            verifier.reconcile_public_report(json.dumps(broken), markdown)
    # A missing row (supported count higher than the published rows) is refused.
    missing = json.loads(structured)
    missing["current"]["flowsTable"]["rows"].pop(0)
    with pytest.raises(ValueError, match="published row count"):
        verifier.reconcile_public_report(json.dumps(missing), markdown)


@pytest.mark.skipif(shutil.which("node") is None, reason="node is required")
def test_public_table_contract_matches_the_javascript_allowlist(handoff):
    verifier, _ = handoff
    out = subprocess.run(["node", str(ROOT / "tests/print-table-contract.mjs")], check=True,
                         capture_output=True, text=True, cwd=ROOT).stdout
    contract = json.loads(out)
    assert contract["flow"] == [list(row) for row in verifier.FLOW_TABLE_COLUMNS]
    assert contract["breadth"] == [[label, key, list(path), unit, kind, digits]
                                   for label, key, path, unit, kind, digits
                                   in verifier.BREADTH_INDICATORS]


@pytest.mark.skipif(not (ROOT / "public-site/config.js").is_file(),
                    reason="accepted Phase 1B seed not present")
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
