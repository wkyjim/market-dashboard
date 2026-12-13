"""Prepare report-only Daily Report Agent updates and assemble a Pages artifact."""

import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path
from urllib.parse import urlsplit

from public_report_verifier import (
    MARKDOWN, STRUCTURED, assert_archive_identity, assert_publication_advances, order_archive,
    read_trusted_seal, reconcile_public_report, seal_public_artifact, verify_public_assets,
)

DASHBOARD = Path(__file__).resolve().parents[1]
STATIC = frozenset(name for name in json.loads(
    (DASHBOARD / "handoff/public-candidate-sha256.json").read_bytes()
) if not name.startswith("data/"))
ARCHIVE = re.compile(r"data/public-market-report-\d{8}\.md")
# D4: internal QC diagnostics, model telemetry and raw manifests never reach the public
# tree. Vendor provenance inside a material data-quality caveat is deliberately NOT
# matched here: D6 accepts it as an investor disclosure (forward-only wording).
PRIVATE = re.compile(
    r"(?i)snapshot[_ -]?id|snapshot[_ -]?binding|section[_ -]?snapshot[_ -]?ids|release[_ -]?manifest"
    r"|release[_ -]?id|run[_ -]?dir|raw[_ -]?payload|stage[_ -]?records|lineage|research[_ -]?funnel"
    r"|source[_ -]?timestamps|qc[_ -]?status|PASS_WITH_WARNINGS|(?:prompt|completion|total)[_ -]tokens"
    r"|model[_ -]?routing|provider[_ -]?diagnostics"
    r"|DB_BUILDER_AUDIT_MODE|INVESTOR_NATIVE_DATA_TOKEN|api[_ -]?key|/workspace/DB_builder|\b[a-z]:[\\/]"
)


def read_site(directory: Path) -> dict:
    files = {}
    for path in directory.rglob("*"):
        if path.is_symlink():
            raise ValueError("Symbolic link in public tree")
        if not path.is_file():
            continue
        name = path.relative_to(directory).as_posix()
        if name not in STATIC and name not in {MARKDOWN, STRUCTURED} and not ARCHIVE.fullmatch(name):
            raise ValueError("Unexpected public tree path: " + name)
        body = path.read_bytes()
        if name.startswith("data/") and PRIVATE.search(body.decode("utf-8")):
            raise ValueError("Internal marker in public report: " + name)
        files[name] = body
    return files, check_reports(files)


def check_reports(files):
    if not (STATIC | {MARKDOWN, STRUCTURED}) <= files.keys():
        raise ValueError("Incomplete public dashboard tree")
    current = reconcile_public_report(files[STRUCTURED].decode("utf-8"), files[MARKDOWN].decode("utf-8"))
    archive = json.loads(files[STRUCTURED])["archive"]
    assert_archive_identity(archive, current["reportDate"])
    if archive != order_archive(archive):
        raise ValueError("Public archive is not ordered by publication instant")
    for item in archive:
        link = item.get("reportPath")
        if link and (not ARCHIVE.fullmatch(link) or link not in files
                     or f'\nResearch edition: {item["date"]}\n' not in files[link].decode("utf-8")):
            raise ValueError("Missing or mismatched public archive")
    return current


def write_site(directory: Path, files: dict):
    directory.mkdir()
    for name, contents in files.items():
        file = directory / name
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_bytes(contents)


def prepare(args):
    stage = args.stage.resolve()
    if any(args.output.resolve().is_relative_to(directory.resolve())
           for directory in (args.private_data, stage, args.previous_site)):
        raise ValueError("Prepared output must be separate from all inputs")
    if args.run_dir:
        # Reuse the Daily Report Agent's exact QC and stage gates. validate is read-only.
        platform = DASHBOARD.parent
        sys.path.insert(0, str(platform / "src"))
        from db_builder.market_intelligence.auto_publication import AutoPublisher

        private = args.private_data.resolve()
        publisher = AutoPublisher(root=platform, run_dir=args.run_dir.resolve(), data_dir=private,
                                  release_root=private / "releases", pointer_path=private / "current-release.json",
                                  git_repo=None, base_url="", authorized=False)
        _, _, release = publisher.validate_release(stage)
        if release.stage_dir.resolve() != stage:
            raise ValueError("Daily run did not approve the requested release")
    previous, prior = read_site(args.previous_site)
    env = {**os.environ, "INVESTOR_CANONICAL_DATA_DIR": str(args.private_data.resolve()),
           "INVESTOR_APPROVED_STAGE_DIR": str(stage), "INVESTOR_REQUIRE_NATIVE": "1"}
    env.pop("INVESTOR_NATIVE_DATA_URL", None)
    env.pop("MARKET_API_BASE_URL", None)
    with tempfile.TemporaryDirectory(prefix="aegis-daily-export-") as temp:
        output = Path(temp) / "site"
        subprocess.run(["node", str(DASHBOARD / "scripts/build-investor-preview.mjs"), str(output),
                        str(args.native.resolve())], env=env, check=True)
        exported, current = read_site(output)
    if current["reportDate"] <= prior["reportDate"]:
        raise ValueError("The approved edition must advance the public report")
    assert_publication_advances(current, prior)
    updated = {**previous, MARKDOWN: exported[MARKDOWN], STRUCTURED: exported[STRUCTURED]}
    for name, body in exported.items():
        if not ARCHIVE.fullmatch(name):
            continue
        if name not in updated or body == exported[MARKDOWN]:
            updated[name] = body
    projected = json.loads(updated[STRUCTURED])
    earlier = json.loads(previous[STRUCTURED])["archive"]
    prior_summary = {key: prior[key] for key in ("asOf", "regime", "brief", "macro", "outlook", "risks")}
    prior_summary["date"] = prior["reportDate"]
    # The publication instant is carried forward when the deployed edition has one.
    prior_summary["publishedAt"] = prior.get("publishedAt")
    # The fresh export is authoritative for every edition it re-reads from private data;
    # an earlier public entry survives only when its release is no longer exported.
    history = {item["date"]: item for item in [prior_summary, *earlier, *projected["archive"]]}
    links = {}
    for name, body in updated.items():
        if ARCHIVE.fullmatch(name):
            parts = body.decode("utf-8").split("\n\n", 2)
            if len(parts) >= 2 and parts[1].startswith("Research edition: "):
                links[parts[1].removeprefix("Research edition: ")] = name
    projected["archive"] = order_archive([{**history[edition], "reportPath": links.get(edition, "")}
                                          for edition in history if edition != current["reportDate"]])
    updated[STRUCTURED] = (json.dumps(projected, ensure_ascii=False, separators=(",", ":")) + "\n").encode("utf-8")
    check_reports(updated)
    args.output.mkdir()
    site = args.output / "site"
    write_site(site, updated)
    seal = seal_public_artifact(site, expected_edition=current["reportDate"])
    seal["previous_edition"] = prior["reportDate"]
    seal["previous_structured_sha256"] = hashlib.sha256(previous[STRUCTURED]).hexdigest()
    seal["changed_files"] = {name: hashlib.sha256(body).hexdigest()
                              for name, body in updated.items() if previous.get(name) != body}
    (args.output / "seal.json").write_text(json.dumps(seal, indent=2) + "\n", encoding="utf-8")
    print("Prepared verified public reports; the site and private seal are separate")


def stage_update(checkout: Path, bundle: Path):
    """Stage only the prepared reports in a clean, dedicated publisher checkout."""
    checkout = checkout.resolve()
    git = ["git", "-C", str(checkout)]
    top = subprocess.check_output([*git, "rev-parse", "--show-toplevel"], text=True).strip()
    if Path(top).resolve() != checkout or subprocess.check_output([*git, "status", "--porcelain"]):
        raise ValueError("Expected a clean, dedicated publisher checkout")
    site = checkout / "public-site"
    previous, prior = read_site(site)
    updated, current = read_site(bundle / "site")
    seal_path = bundle / "seal.json"
    seal = json.loads(seal_path.read_bytes())
    if (seal.get("previous_edition") != prior["reportDate"]
            or seal.get("previous_structured_sha256") != hashlib.sha256(previous[STRUCTURED]).hexdigest()):
        raise ValueError("Prepared update no longer matches the deployed baseline")
    checksums = read_trusted_seal(seal_path, expected_edition=current["reportDate"])
    verify_public_assets(updated.__getitem__, checksums, expected_edition=current["reportDate"])
    changed = {name for name, body in updated.items() if previous.get(name) != body}
    if (previous.keys() - updated.keys() or not {MARKDOWN, STRUCTURED} <= changed
            or any(name not in {MARKDOWN, STRUCTURED} and not ARCHIVE.fullmatch(name) for name in changed)):
        raise ValueError("Prepared update contains changes outside the report-only scope")
    if seal.get("changed_files") != {name: hashlib.sha256(updated[name]).hexdigest() for name in changed}:
        raise ValueError("Prepared files differ from the private seal")
    for name in sorted(changed):
        (site / name).write_bytes(updated[name])
    subprocess.run([*git, "add", "--", *("public-site/" + name for name in sorted(changed))], check=True)
    print("Staged verified report-only paths; commit and push remain with the existing publisher")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    daily = commands.add_parser("prepare")
    for name in ("stage", "private-data", "native", "previous-site", "output"):
        daily.add_argument("--" + name, required=True, type=Path)
    daily.add_argument("--run-dir", type=Path, help="Validate the recurring Daily Report Agent run before exporting")
    stage = commands.add_parser("stage")
    stage.add_argument("checkout", type=Path)
    stage.add_argument("bundle", type=Path)
    pages = commands.add_parser("assemble")
    pages.add_argument("source", type=Path)
    pages.add_argument("output", type=Path)
    pages.add_argument("--require-market-api", action="store_true")
    args = parser.parse_args()
    if args.command == "prepare":
        prepare(args)
    elif args.command == "stage":
        stage_update(args.checkout, args.bundle)
    else:
        files, _ = read_site(args.source)
        if args.require_market_api:
            base = os.environ.get("MARKET_API_BASE_URL", "").rstrip("/")
            url = urlsplit(base)
            expected = f"window.MARKET_DASHBOARD_CONFIG = Object.freeze({{ marketApiBaseUrl: {json.dumps(base)} }});\n"
            if (url.scheme != "https" or not url.hostname or url.username or url.password or url.query or url.fragment
                    or files["config.js"] != expected.encode("utf-8")):
                raise ValueError("Approved public market API configuration is missing or changed")
        write_site(args.output, files)


if __name__ == "__main__":
    main()
