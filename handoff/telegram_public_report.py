"""Review-only adapter to the existing Telegram ParsedReport contract."""

from public_report_verifier import MARKDOWN, STRUCTURED, reconcile_public_report


def load_public_report(base_url, fetch_text, parse_latest_report):
    """Reuse the existing Telegram transport, parser, formatters and cache."""
    base = base_url.rstrip("/") + "/"
    markdown = fetch_text(base + MARKDOWN)
    data = reconcile_public_report(fetch_text(base + STRUCTURED), markdown)
    report = parse_latest_report(markdown)
    report.timestamp = data["reportDate"]
    report.executive_summary = "\n".join(data["brief"]) or None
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
        {"headline": row["title"], "summary": row["summary"], "impact": row["implication"],
         "related": ", ".join(row["assets"])}
        for row in data["news"][:10]
    ]
    report.opportunities = [
        " · ".join(filter(None, [idea["symbol"], idea["stance"], idea["thesis"]]))
        for idea in data["ideas"] if idea["actionable"]
    ]
    report.risks = data["risks"]
    return report
