"""Review-only consumer contract for the staged public report pair."""

import hashlib
import json
import re
from datetime import datetime, timezone
from pathlib import Path

MARKDOWN = "data/public-market-report.md"
STRUCTURED = "data/public-market-report.json"

# Public field allowlists. These mirror scripts/investor-data.mjs
# (PUBLIC_CURRENT_FIELDS / PUBLIC_ARCHIVE_FIELDS); drift fails the gate closed.
CURRENT_FIELDS = frozenset({
    "reportDate", "publishedAt", "asOf", "stale", "session", "flowsDate", "breadthDate",
    "regime", "brief", "macro", "outlook", "markets", "sectors", "flows", "positioning",
    "news", "ideas", "research", "nativeAsOf", "earningsAvailable", "watchlist", "risks",
    "riskBands", "events", "scenarioReason", "scenarios", "sources", "reportPath",
})
ARCHIVE_FIELDS = frozenset({
    "date", "publishedAt", "asOf", "regime", "brief", "macro", "outlook", "risks", "reportPath",
})


def parse_instant(value, field="publishedAt"):
    """Return an aware UTC instant, or None when the instant is genuinely unknown."""
    if value in (None, ""):
        return None
    if not isinstance(value, str):
        raise ValueError("Invalid public " + field)
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        raise ValueError("Invalid public " + field) from None
    if parsed.tzinfo is None:
        raise ValueError("Invalid public " + field)
    return parsed.astimezone(timezone.utc)


def edition_sort_key(item):
    """D3/R3: rank by the publication instant, falling back to the edition identity."""
    instant = parse_instant(item.get("publishedAt")) or parse_instant(item.get("date"))
    return (instant is not None, instant or datetime.min.replace(tzinfo=timezone.utc),
            item.get("date") or "")


def order_archive(items):
    """Newest publication first; editions without an instant keep their identity order."""
    return sorted(items, key=edition_sort_key, reverse=True)


def assert_publication_advances(current, prior):
    """D3/R2: a new edition must advance the publication instant when both carry one."""
    now = parse_instant(current.get("publishedAt"))
    before = parse_instant(prior.get("publishedAt"))
    if now is not None and before is not None and now <= before:
        raise ValueError("The approved edition must advance the publication instant")


def assert_archive_identity(archive, current_report_date):
    """D3/R1/R5: one entry per edition identity, never a duplicate of the current edition."""
    seen = set()
    for item in archive:
        edition = item.get("date")
        if not edition or edition in seen:
            raise ValueError("Duplicate or missing public archive identity")
        if edition == current_report_date:
            raise ValueError("Public archive duplicates the current edition")
        seen.add(edition)


def assert_public_fields(kind, value, allowed):
    unexpected = sorted(set(value) - set(allowed))
    if unexpected:
        raise ValueError("Unexpected public " + kind + ": " + ", ".join(unexpected))


def reconcile_public_report(structured: str, markdown: str) -> dict:
    bundle = json.loads(structured)
    if not isinstance(bundle, dict):
        raise ValueError("Unsupported public report")
    report = bundle.get("current")
    if bundle.get("version") != 1 or not isinstance(report, dict):
        raise ValueError("Unsupported public report")
    if report.get("reportPath") != MARKDOWN or not report.get("reportDate"):
        raise ValueError("Missing public report identity")
    assert_public_fields("current field", report, CURRENT_FIELDS)
    parse_instant(report.get("publishedAt"))
    archive = bundle.get("archive") or []
    if not isinstance(archive, list):
        raise ValueError("Unsupported public report")
    for item in archive:
        if not isinstance(item, dict):
            raise ValueError("Unsupported public report")
        assert_public_fields("archive field", item, ARCHIVE_FIELDS)
        parse_instant(item.get("publishedAt"))
    header = markdown.replace("\r\n", "\n").rstrip("\n").split("\n\n", 3)
    cutoff = report.get("asOf") or "Unavailable"
    if header[:3] != ["# AEGIS Public Market Report",
                      "Research edition: " + report["reportDate"], "Market data as of: " + cutoff]:
        raise ValueError("Public report edition or cutoff mismatch")
    return report


def _sha256(content: bytes) -> str:
    return hashlib.sha256(content).hexdigest()


def seal_public_artifact(directory: Path, *, expected_edition: str) -> dict:
    """Create private deployment evidence from the approved local build."""
    markdown = (directory / MARKDOWN).read_bytes()
    structured = (directory / STRUCTURED).read_bytes()
    current = reconcile_public_report(structured.decode("utf-8"), markdown.decode("utf-8"))
    if current["reportDate"] != expected_edition:
        raise ValueError("Unexpected build research edition")
    return {"edition": expected_edition, "sha256": {MARKDOWN: _sha256(markdown), STRUCTURED: _sha256(structured)}}


def read_trusted_seal(path: Path, *, expected_edition: str) -> dict:
    """Load a local handoff seal bound to the publisher's approved edition."""
    seal = json.loads(path.read_bytes())
    if not isinstance(seal, dict):
        raise ValueError("Invalid trusted public report seal")
    checksums = seal.get("sha256")
    if (seal.get("edition") != expected_edition or not isinstance(checksums, dict)
            or set(checksums) != {MARKDOWN, STRUCTURED}
            or any(not isinstance(digest, str) or not re.fullmatch(r"[0-9a-f]{64}", digest)
                   for digest in checksums.values())):
        raise ValueError("Invalid trusted public report seal")
    return checksums


def verify_public_assets(fetch, expected_sha256: dict, *, expected_edition: str) -> dict:
    """Check trusted build digests against HTTP bytes, then reconcile the pair.

    fetch is the publisher's bounded transport, adapted to take a fixed path
    and return bytes. The inventory and expected edition come from the trusted
    candidate build, never from an HTTP copy of the public feed.
    """
    bodies = {}
    for path in (STRUCTURED, MARKDOWN):
        expected = expected_sha256.get(path)
        if not expected:
            raise ValueError("Missing trusted checksum for " + path)
        body = fetch(path)
        if _sha256(body) != expected:
            raise ValueError("Public asset checksum mismatch for " + path)
        bodies[path] = body.decode("utf-8")
    report = reconcile_public_report(bodies[STRUCTURED], bodies[MARKDOWN])
    if report["reportDate"] != expected_edition:
        raise ValueError("Unexpected live research edition")
    return {path: expected_sha256[path] for path in bodies}
