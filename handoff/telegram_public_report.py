"""Review-only adapter to the existing Telegram ParsedReport contract."""

from datetime import datetime

from public_report_verifier import MARKDOWN, STRUCTURED, reconcile_public_report


def load_public_report(base_url, fetch_text, parse_latest_report, *, expected_edition=None):
    """Reuse the existing Telegram transport, parser, formatters and cache."""
    base = base_url.rstrip("/") + "/"
    markdown = fetch_text(base + MARKDOWN)
    data = reconcile_public_report(fetch_text(base + STRUCTURED), markdown)
    if expected_edition is not None and (data["reportDate"] != expected_edition or data.get("stale")):
        raise ValueError("The verified notification edition is unavailable")
    report = parse_latest_report(markdown)
    report.timestamp = data["reportDate"]
    brief = list(data["brief"])
    if data.get("stale"):
        brief.insert(0, "Historical edition. Market data as of " + (data.get("asOf") or "unavailable"))
    report.executive_summary = "\n".join(brief) or None
    report.market_snapshot = {
        "section": "\n".join(data["outlook"]),
        "tables": [
            {"Asset": row["name"], "Level": f'{row["value"]:,g} {row["unit"]}'.rstrip(),
             "Change": f'{row["change"]:+g} {row["changeUnit"]}' if row["change"] is not None else "Unavailable",
             "Date": row["date"]}
            for row in data["markets"] if row["value"] is not None
        ],
    }
    report.positioning = {"section": "\n".join(data["positioning"]), "tables": []}
    report.sector_signals = [
        {"Sector": row["name"], "ETF": row["etf"], "Score": str(row["score"]) if row["score"] is not None else "Unavailable",
         "20D vs SPY": str(row["intervals"]["20"]["relative"]) + " pp"
         if row["intervals"]["20"]["relative"] is not None else "Unavailable"}
        for row in data["sectors"]
    ]
    report.etf_flows = {"section": "\n".join(data["flows"]), "tables": []}
    report.news = [
        {"headline": row["title"], "summary": " · ".join(filter(None, [
            row["summary"], row["source"], row["timestamp"], row["url"]
        ])), "impact": row["implication"],
         "related": ", ".join(row["assets"])}
        for row in data["news"][:10]
    ]
    report.opportunities = [
        " · ".join(filter(None, [idea["symbol"], idea["stance"], idea["thesis"]]))
        for idea in data["ideas"] if idea["actionable"]
    ]
    report.risks = data["risks"]
    return report


def should_notify_public_update(edition, last_notified, *, force=False):
    """Preserve manual force while refusing a replay of an older edition."""
    if not last_notified:
        return True
    current = datetime.fromisoformat(edition)
    previous = datetime.fromisoformat(last_notified)
    return current > previous or (force and current == previous)


def format_public_notification(kind, report, *, send_time, links):
    """Render scheduled text from the same approved data as interactive commands."""
    titles = {"morning": "Morning Positioning Report", "eod": "End-of-Day Market Report",
              "report-update": "Latest Report Updated"}
    parts = [titles[kind], f"Time: {send_time}\nResearch edition: {report.timestamp}"]
    if report.executive_summary:
        parts.append("Investment brief\n" + report.executive_summary)
    if kind == "morning" and report.positioning.get("section"):
        parts.append("Positioning\n" + "\n".join(report.positioning["section"].splitlines()[:3]))
    if kind == "eod" and report.risks:
        parts.append("Risks\n" + "\n".join(report.risks[:3]))
    parts.append(links)
    return "\n\n".join(parts)
