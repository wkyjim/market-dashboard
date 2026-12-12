"""Review-only consumer contract for the staged public report pair."""

import hashlib
import json
import re
from pathlib import Path

MARKDOWN = "data/public-market-report.md"
STRUCTURED = "data/public-market-report.json"


def reconcile_public_report(structured: str, markdown: str) -> dict:
    bundle = json.loads(structured)
    if not isinstance(bundle, dict):
        raise ValueError("Unsupported public report")
    report = bundle.get("current")
    if bundle.get("version") != 1 or not isinstance(report, dict):
        raise ValueError("Unsupported public report")
    if report.get("reportPath") != MARKDOWN or not report.get("reportDate"):
        raise ValueError("Missing public report identity")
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
