"""Export bounded, read-only investor inputs using DB_builder's audit profile."""

import argparse
import json
import os
import re
import sys
from datetime import date, timedelta, timezone
from pathlib import Path

from sqlalchemy import text

NEWS = """
WITH recent AS (
    SELECT article_id, title, summary, source_name, source_priority,
           COALESCE(NULLIF(url, ''), NULLIF(canonical_url, '')) AS url,
           published_at, related_tickers
    FROM public.news_articles
    WHERE published_at BETWEEN :start AND :cutoff
      AND language LIKE 'en%' AND length(btrim(title)) >= 16
      AND COALESCE(source_priority, 0) >= 50 AND btrim(source_name) <> ''
    ORDER BY published_at DESC, article_id
    LIMIT 2500
)
SELECT n.title, n.summary, n.source_name, n.source_priority, n.url, n.published_at,
       n.related_tickers, c.sentiment_score, c.impact_score, c.confidence_score,
       c.themes, c.affected_tickers
FROM recent n
LEFT JOIN public.news_classifications c
    ON c.article_id = n.article_id AND c.classified_at <= :cutoff
ORDER BY n.published_at DESC, n.article_id
"""
ECONOMIC = """
SELECT release_name, series_ids, category, country, importance, status,
       source, source_url, release_datetime
FROM public.economic_release_calendar
WHERE release_datetime >= :start AND release_datetime < :end
ORDER BY release_datetime, release_name, source
LIMIT 1000
"""
EARNINGS = """
SELECT ticker, expected_date, expected_time, timezone, source, source_url, confirmation_status
FROM sec_financials.earnings_calendar
WHERE expected_date BETWEEN :start AND :end
  AND lower(confirmation_status) IN ('confirmed', 'official')
  AND source_observed_at <= :cutoff AND source_url LIKE 'https://%'
  AND lower(COALESCE(event_status, '')) NOT IN ('cancelled','canceled','superseded')
ORDER BY expected_date, ticker
LIMIT 1000
"""
CLASSIFY = """
SELECT ticker, sector FROM public.security_classification
WHERE ticker = ANY(:tickers) AND is_active
"""
QUOTES = """
SELECT t.ticker, p.date, p.close
FROM unnest(CAST(:tickers AS text[])) AS t(ticker)
CROSS JOIN LATERAL (
    SELECT date, close FROM public.us_equities
    WHERE ticker = t.ticker AND date BETWEEN :start AND :cutoff AND close > 0
    ORDER BY date DESC LIMIT 1
) p
"""


def headline(row, cutoff, score_headline):
    if not row["url"] or not row["url"].startswith("https://"):
        return None
    scored = score_headline(dict(row), now=cutoff)
    if scored["relevance_type"] == "noisy":
        return None
    confidence = row["confidence_score"]
    interpreted = confidence is not None and confidence >= 0.60
    return {
        "headline": row["title"], "summary": row["summary"], "source": row["source_name"],
        "url": row["url"], "published_at": row["published_at"].isoformat(),
        "relevance": scored["news_score"],
        "tickers": sorted(set((row["affected_tickers"] or []) + (row["related_tickers"] or []))),
        "topics": row["themes"] or [],
        "impact": float(row["impact_score"]) if interpreted and row["impact_score"] is not None else None,
        "sentiment": scored["sentiment_label"] if interpreted and row["sentiment_score"] is not None else "",
    }


def earnings_time(row):
    # A date-only or BMO/AMC record does not imply a clock time. If stored HH:MM
    # is unambiguous in its source timezone, preserve it as an absolute instant.
    from datetime import datetime, time
    from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

    value = row["expected_time"] or ""
    if not re.fullmatch(r"(?:[01][0-9]|2[0-3]):[0-5][0-9]", value) or not row["timezone"]:
        return ""
    try:
        zone = ZoneInfo(row["timezone"])
    except ZoneInfoNotFoundError:
        return ""
    local = datetime.combine(row["expected_date"], time.fromisoformat(value), tzinfo=zone)
    if local.utcoffset() != local.replace(fold=1).utcoffset():
        return ""
    return local.isoformat()


def build(connection, score_headline, report):
    connection.execute(text("SET LOCAL statement_timeout = '12s'"))
    cutoff = connection.execute(text("SELECT now()")).scalar_one().astimezone(timezone.utc)
    candidates = connection.execute(text(NEWS), {"start": cutoff - timedelta(hours=48), "cutoff": cutoff}).mappings()
    headlines = [item for row in candidates if (item := headline(row, cutoff, score_headline))]
    headlines.sort(key=lambda item: (item["relevance"], item["published_at"]), reverse=True)
    tickers = sorted({symbol for row in headlines for symbol in row["tickers"]})
    sectors = {}
    if tickers:
        sectors = dict(connection.execute(text(CLASSIFY), {"tickers": tickers}).all())
    for row in headlines:
        row["sectors"] = sorted({sectors[t] for t in row["tickers"] if sectors.get(t)})
    start, end = cutoff - timedelta(days=7), cutoff + timedelta(days=32)
    economic = connection.execute(text(ECONOMIC), {"start": start, "end": end}).mappings()
    events = [{
        "event": row["release_name"], "timestamp": row["release_datetime"].isoformat(),
        "country": row["country"], "type": "Economic release", "category": row["category"],
        "importance": row["importance"], "source": row["source"], "url": row["source_url"],
        "indicators": row["series_ids"],
        "status": "tentative" if (row["status"] or "").startswith("rule_based_") else
                  "scheduled" if row["status"] == "scheduled" else "unconfirmed",
    } for row in economic]
    earnings = connection.execute(
        text(EARNINGS), {"start": cutoff.date(), "end": end.date(), "cutoff": cutoff}
    ).mappings()
    events.extend({
        "event": f"{row['ticker']} earnings", "ticker": row["ticker"],
        "date": row["expected_date"].isoformat(), "timestamp": earnings_time(row),
        "type": "Earnings", "source": row["source"], "url": row["source_url"], "status": "confirmed",
        "timing": row["expected_time"] if row["expected_time"] in {"BMO", "AMC"} else "",
    } for row in earnings)
    quotes = []
    report_date = report.get("ai_meta", {}).get("source_dates", {}).get("latest_equity_date")
    if report_date:
        session = date.fromisoformat(report_date)
        records = report.get("investment_records", {})
        symbols = sorted({symbol for symbol in records if re.fullmatch(r"[A-Z][A-Z0-9.-]{0,11}", symbol)})
        if symbols and session <= cutoff.date():
            rows = connection.execute(text(QUOTES), {
                "tickers": symbols[:100], "start": session - timedelta(days=7), "cutoff": session
            }).mappings()
            quotes = [{"ticker": row["ticker"], "date": row["date"].isoformat(), "close": float(row["close"])}
                      for row in rows]
    return {"version": 1, "as_of": cutoff.isoformat(), "headlines": headlines, "events": events,
            "research_as_of": report_date, "quotes": quotes}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("--report", type=Path, help="Selected canonical report-data.json for research quote context")
    args = parser.parse_args()
    if os.environ.get("DB_BUILDER_AUDIT_MODE") != "1":
        parser.exit(1, "Set DB_BUILDER_AUDIT_MODE=1 before exporting.\n")
    try:
        from db_builder.config import local_engine
        from db_builder.news_scoring import score_headline

        report = json.loads(args.report.read_text(encoding="utf-8-sig")) if args.report else {}
        with local_engine().connect() as connection:
            payload = build(connection, score_headline, report)
        # Write a new file so a failed run cannot masquerade as a current export.
        with args.output.open("x", encoding="utf-8") as output:
            output.write(json.dumps(payload, ensure_ascii=False) + "\n")
    except Exception as exc:
        parser.exit(1, f"Native data export failed ({type(exc).__name__}).\n")
    print(f"Read-only export complete: {len(payload['headlines'])} headline candidates and {len(payload['events'])} events.")


if __name__ == "__main__":
    sys.exit(main())
