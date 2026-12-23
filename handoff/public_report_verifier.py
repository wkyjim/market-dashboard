"""Review-only consumer contract for the staged public report pair.

The pair is the public Markdown/JSON edition. It also reconciles the structured ETF flow
and market breadth tables: every printed cell must equal the payload value at its printed
precision, a null must print as N/A, and an indicator the source cannot carry must stay
null with an explicit availability status.
"""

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
    "flowsTable", "breadthTable",
})
ARCHIVE_FIELDS = frozenset({
    "date", "publishedAt", "asOf", "regime", "brief", "macro", "outlook", "risks", "reportPath",
})

# Structured table contract. These mirror scripts/investor-data.mjs
# (FLOW_TABLE_COLUMNS / BREADTH_INDICATORS); tests/test_public_report_handoff.py compares
# both sides with tests/print-table-contract.mjs so drift fails the gate closed.
FLOW_TABLE_COLUMNS = (
    ("Ticker", "ticker", "text", 0),
    ("Observed", "observationDate", "text", 0),
    ("Flow 1D (USD)", "flow1d", "number", 2),
    ("Flow 5D (USD)", "flow5d", "number", 2),
    ("Flow 20D (USD)", "flow20d", "number", 2),
    ("Flow 60D (USD)", "flow60d", "number", 2),
    ("Flow/AUM 1D", "flowPctAum1d", "number", 4),
    ("Flow/AUM 20D", "flowPctAum20d", "number", 4),
    ("z 20", "z20", "number", 2),
    ("z 60", "z60", "number", 2),
    ("Return 1D %", "return1dPct", "number", 2),
    ("Return 20D %", "return20dPct", "number", 2),
    ("Price (USD)", "price", "number", 2),
    ("Price 1D %", "priceChangePct", "number", 2),
    ("Flow state", "flowState", "text", 0),
    ("Signal state", "signalState", "text", 0),
    ("Source", "source", "text", 0),
    ("Stale", "stale", "flag", 0),
)
BREADTH_INDICATORS = (
    ("Advancers", "advancers", ("advanceDecline", "advancers"), "count", "count", 0),
    ("Decliners", "decliners", ("advanceDecline", "decliners"), "count", "count", 0),
    ("Advance/decline ratio", "advanceDeclineRatio", ("advanceDecline", "advanceDeclineRatio"), "ratio", "number", 3),
    ("New 52-week highs", "newHighs", ("highsLows", "newHighs"), "count", "count", 0),
    ("New 52-week lows", "newLows", ("highsLows", "newLows"), "count", "count", 0),
    ("% above 50-day average", "pctAbove50d", ("movingAverageParticipation", "pctAbove50d"), "percent", "number", 2),
    ("% above 200-day average", "pctAbove200d", ("movingAverageParticipation", "pctAbove200d"), "percent", "number", 2),
    ("% up over 20 sessions", "pctPositive20d", ("movingAverageParticipation", "pctPositive20d"), "percent", "number", 2),
    ("% above 20-day average", "pctAbove20dma", ("movingAverageParticipation", "pctAbove20dma"), "percent", "number", 2),
    ("Breadth score", "breadthScore", ("breadthScore",), "score", "number", 2),
    ("S&P 500 close", "spxClose", ("index", "spxClose"), "USD", "number", 2),
    ("S&P 500 20-session return", "spxReturn20dPct", ("index", "spxReturn20dPct"), "percent", "number", 2),
    ("Sector breadth", "sectorBreadth", ("sectorBreadth",), "percent", "number", 2),
)
FLOW_AVAILABILITY_FIELDS = (
    "flow1d", "flow5d", "flow20d", "flow60d", "flowPctAum1d", "flowPctAum20d", "flowPctAum60d",
    "z20", "z60", "return1dPct", "return20dPct", "price", "flowState", "signalState",
)
# Mirrors the exporter's WINDOW_REQUIREMENTS: a metric is verified only when its own session
# lookback is present; a short window must carry an explicit unverified status.
FLOW_WINDOW_REQUIREMENTS = {
    "flow20d": {"window": 20, "minObs": 20}, "flow60d": {"window": 60, "minObs": 60},
    "z20": {"window": 20, "minObs": 10}, "z60": {"window": 60, "minObs": 30},
}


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


ISO_DAY = re.compile(r"^[0-9]{4}-[0-9]{2}-[0-9]{2}$")


def _day(value, field):
    if not isinstance(value, str) or not ISO_DAY.match(value):
        raise ValueError("Invalid public " + field)
    try:
        datetime.strptime(value, "%Y-%m-%d")
    except ValueError:
        raise ValueError("Invalid public " + field) from None
    return value


def _number(value, field, low=None, high=None):
    """A public number, or None. Booleans, strings and out-of-range values are refused."""
    if value is None:
        return None
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise ValueError("Invalid public " + field)
    if (low is not None and value < low) or (high is not None and value > high):
        raise ValueError("Out-of-range public " + field)
    return float(value)


def _table_section(markdown, heading):
    """Return (header cells, data cells) of the first Markdown table after a heading."""
    lines = markdown.replace("\r\n", "\n").split("\n")
    title = "## " + heading
    if title not in lines:
        raise ValueError("Missing public table section: " + heading)
    rows = []
    for line in lines[lines.index(title) + 1:]:
        if line.startswith("## "):
            break
        if line.startswith("|"):
            rows.append([cell.strip() for cell in line.strip().strip("|").split("|")])
    if len(rows) < 2:
        raise ValueError("Missing public table: " + heading)
    return rows[0], rows[2:]


def _assert_number_cell(cell, value, field, digits):
    """Compare a printed cell with the payload value at the printed precision."""
    if value is None:
        if cell != "N/A":
            raise ValueError("Public " + field + " cell is not N/A although the source has no value")
        return
    try:
        printed = float(cell.replace(",", ""))
    except ValueError:
        raise ValueError("Unreadable public " + field + " cell") from None
    if abs(printed - float(value)) > 0.5 * 10 ** -digits + 1e-9:
        raise ValueError("Public " + field + " cell disagrees with the structured payload")


def validate_flows_table(table, cutoff=None):
    """Refuse a structured ETF flow table that breaks the data contract."""
    if not isinstance(table, dict):
        raise ValueError("Invalid public flowsTable")
    headline = _day(table.get("observationDate"), "flowsTable observationDate")
    if cutoff and headline > cutoff:
        raise ValueError("Public flowsTable is newer than the edition market cutoff")
    rows = table.get("rows")
    if not isinstance(rows, list) or not rows:
        raise ValueError("Invalid public flowsTable rows")
    if [row.get("ticker") for row in rows] != sorted(str(row.get("ticker")) for row in rows):
        raise ValueError("Public flow rows are not in deterministic ticker order")
    seen = set()
    for row in rows:
        if not isinstance(row, dict):
            raise ValueError("Invalid public flowsTable row")
        symbol = row.get("ticker")
        if not isinstance(symbol, str) or not re.fullmatch(r"[A-Z][A-Z0-9.-]{0,11}", symbol):
            raise ValueError("Invalid public flow ticker")
        if symbol in seen:
            raise ValueError("Duplicate public flow ticker: " + symbol)
        seen.add(symbol)
        observed = _day(row.get("observationDate"), "flow observationDate")
        if observed > headline:
            raise ValueError("Public flow row is newer than its table: " + symbol)
        if row.get("stale") is not (observed < headline):
            raise ValueError("Public flow stale flag disagrees with its observation date: " + symbol)
        _number(row.get("flow1d"), "flow1d")
        for field in ("z20", "z60"):
            _number(row.get(field), field, -10, 10)
        for field in ("flowPctAum1d", "flowPctAum20d", "flowPctAum60d"):
            _number(row.get(field), field, -2, 2)
        for field in ("return1dPct", "return20dPct", "priceChangePct"):
            _number(row.get(field), field, -100, 100)
        _number(row.get("price"), "price", 0)
        _number(row.get("dataQualityScore"), "dataQualityScore", 0, 100)
        if _number(row.get("flow1d"), "flow1d") == 0 \
                and row.get("zeroFlowReason") != "NO_CREATION_REDEMPTION":
            raise ValueError("Unproven zero flow in the public table: " + symbol)
        availability = row.get("availability")
        if not isinstance(availability, dict):
            raise ValueError("Missing public flow availability flags: " + symbol)
        for field in FLOW_AVAILABILITY_FIELDS:
            if availability.get(field) is not (row.get(field) is not None):
                raise ValueError(
                    "Public flow availability disagrees with its value: " + symbol + "." + field)
        observed_sessions = row.get("observedSessions")
        if not isinstance(observed_sessions, int) or isinstance(observed_sessions, bool) \
                or observed_sessions < 1:
            raise ValueError("Invalid public flow observation count: " + symbol)
        complete = row.get("windowComplete")
        if not isinstance(complete, dict):
            raise ValueError("Missing public flow window completeness: " + symbol)
        for key, requirement in FLOW_WINDOW_REQUIREMENTS.items():
            if complete.get(key) is not (observed_sessions >= requirement["minObs"]):
                raise ValueError(
                    "Public flow window completeness disagrees with the observation count: " + symbol)
        status = "COMPLETE" if all(observed_sessions >= requirement["minObs"]
                                   for requirement in FLOW_WINDOW_REQUIREMENTS.values()) \
            else "UNVERIFIED_SHORT_WINDOW"
        if row.get("calculationStatus") != status:
            raise ValueError("Public flow calculation status disagrees with its window: " + symbol)
    coverage = table.get("coverage")
    if not isinstance(coverage, dict):
        raise ValueError("Missing public flow coverage")
    if sorted(coverage.get("staleTickers") or []) != sorted(
            row["ticker"] for row in rows if row["stale"]):
        raise ValueError("Public flow stale coverage disagrees with the rows")
    if coverage.get("tickersPublished") != len(rows):
        raise ValueError("Public flow coverage disagrees with the published row count")
    # Coverage partition: master = supported + unsupported, supported = current + stale, with
    # no duplicate and no overlap. A missing row or a duplicated key fails the gate closed.
    unsupported = coverage.get("unsupportedTickers")
    if not isinstance(unsupported, list) or unsupported != sorted(unsupported) \
            or len(set(unsupported)) != len(unsupported):
        raise ValueError("Invalid public unsupported ticker list")
    published = [row["ticker"] for row in rows]
    if set(unsupported) & set(published):
        raise ValueError("Unsupported tickers overlap the published rows")
    stale_rows = sum(1 for row in rows if row["stale"])
    master = coverage.get("tickersMaster")
    supported = coverage.get("tickersSupported")
    current = coverage.get("tickersCurrent")
    stale_count = coverage.get("tickersStale")
    unsupported_count = coverage.get("tickersUnsupported")
    if supported != len(rows):
        raise ValueError("Public flow coverage supported count disagrees with the rows")
    if master != supported + unsupported_count:
        raise ValueError("Public flow coverage does not reconcile: master != supported + unsupported")
    if current != len(rows) - stale_rows:
        raise ValueError("Public flow coverage current count disagrees with the rows")
    if stale_count != stale_rows:
        raise ValueError("Public flow coverage stale count disagrees with the rows")
    if unsupported_count != len(unsupported):
        raise ValueError("Public flow coverage unsupported count disagrees with the list")
    if coverage.get("reconciliation") != {
            "master": master, "supported": supported, "current": current,
            "stale": stale_count, "unsupported": unsupported_count, "status": "RECONCILED"}:
        raise ValueError("Public flow coverage reconciliation block disagrees with the counts")
    unverified = [row["ticker"] for row in rows if row.get("calculationStatus") != "COMPLETE"]
    if (table.get("windowCompleteness") or {}).get("unverifiedTickers") != unverified:
        raise ValueError("Public flow window completeness disagrees with the rows")
    return table


BREADTH_SECTOR_STATUSES = ("AVAILABLE", "STALE", "UNAVAILABLE")
BREADTH_LEGACY_SOURCES = ("legacy", "v2_raw", "derived_counts", "unavailable")
BREADTH_LEGACY_KEYS = {
    "pct_above_50d": "pctAbove50d",
    "pct_above_200d": "pctAbove200d",
    "pct_positive_20d": "pctPositive20d",
}


def _get_path(table, path):
    value = table
    for step in path:
        value = value.get(step) if isinstance(value, dict) else None
    return value


def _text_or_none(value, field):
    if value is None:
        return None
    if not isinstance(value, str):
        raise ValueError("Invalid public " + field)
    return value


def _assert_flag(value, field):
    if value is not None and not isinstance(value, bool):
        raise ValueError("Invalid public " + field)
    return value


def breadth_indicator_status(table, key, path):
    """Mirror scripts/investor-data.mjs breadthIndicatorStatus."""
    if key == "sectorBreadth":
        status = table.get("sectorBreadthStatus")
        observed = table.get("sectorBreadthObservationDate")
        if status == "AVAILABLE":
            return None, observed or "N/A", "Available · sector table"
        if status == "STALE":
            return None, observed or "N/A", "Stale"
        return None, "N/A", "Not published"
    value = _get_path(table, path)
    if value is not None:
        return value, table["observationDate"], "Available"
    return None, "N/A", "Not reported"


def validate_breadth_table(table):
    """Refuse a structured breadth table that breaks the Breadth v2 contract."""
    if not isinstance(table, dict):
        raise ValueError("Invalid public breadthTable")
    observed = _day(table.get("observationDate"), "breadthTable observationDate")
    # Legacy published editions (before Breadth v2 exporter sync) carry only the
    # old projection keys. They stay accepted as immutable published history; new
    # exporter output must carry the full honest contract below.
    legacy_format = "rawObservationDate" not in table and "legacyMetricsSource" not in table
    if legacy_format:
        raw_observed = observed
        latest_complete = observed
    else:
        raw_observed = _day(table.get("rawObservationDate"), "breadthTable rawObservationDate")
        latest_complete = _day(table.get("latestCompleteObservationDate"),
                               "breadthTable latestCompleteObservationDate")
        if raw_observed < observed or latest_complete > raw_observed:
            raise ValueError("Invalid public breadthTable observation dates")
    availability = table.get("availability")
    if not isinstance(availability, dict):
        raise ValueError("Missing public breadth availability flags")
    if any(not isinstance(value, bool) for value in availability.values()):
        raise ValueError("Invalid public breadth availability flags")
    universe = table.get("universe") or {}
    advance = table.get("advanceDecline") or {}
    highs = table.get("highsLows") or {}
    participation = table.get("movingAverageParticipation") or {}
    index = table.get("index") or {}
    changes = table.get("changes") or {}
    divergence = table.get("divergence") or {}
    mcclellan = table.get("mcclellan") or {}
    thrust = table.get("thrust") or {}

    def _count(value, field, low=0):
        if value is None:
            return None
        if isinstance(value, bool) or not isinstance(value, int):
            raise ValueError("Invalid public " + field)
        if low is not None and value < low:
            raise ValueError("Out-of-range public " + field)
        return value

    advancers = _count(advance.get("advancers"), "advancers")
    decliners = _count(advance.get("decliners"), "decliners")
    price_rows = _count(universe.get("priceRows"), "priceRows")
    ratio = _number(advance.get("advanceDeclineRatio"), "advanceDeclineRatio", 0)
    if None not in (advancers, decliners, price_rows) and advancers + decliners > price_rows:
        raise ValueError("Public advancers plus decliners exceed the priced universe")
    if None not in (advancers, decliners, ratio) and decliners:
        if abs(ratio - advancers / decliners) >= 0.002:
            raise ValueError("Public advance/decline ratio disagrees with its counts")

    for field in ("pctAbove50d", "pctAbove200d", "pctPositive20d", "pctAbove20dma"):
        _number(participation.get(field), field, 0, 100)
    _number(index.get("spxClose"), "spxClose", 0)
    _number(index.get("spxReturn20dPct"), "spxReturn20dPct", -100, 100)
    for field in ("breadth50dChange5d", "breadth50dChange20d", "breadth200dChange5d",
                  "breadth200dChange20d", "breadthScoreChange5d", "breadthScoreChange20d"):
        _number(changes.get(field), field, -100, 100)
    _number(divergence.get("priceBreadthDivergence"), "priceBreadthDivergence", -100, 100)
    _number(divergence.get("standardizedDivergence"), "standardizedDivergence", -10, 10)
    for field in ("negativeDivergence", "bullishDivergence", "bearishDivergence",
                  "spxBreadthBearishDivergence20dma"):
        _assert_flag(divergence.get(field), field)
    _number(mcclellan.get("oscillator"), "mcclellan oscillator", -10000, 10000)
    _number(mcclellan.get("summationIndex"), "mcclellan summationIndex", -1e9, 1e9)
    _number(thrust.get("ratio"), "thrust ratio", 0, 1)
    _assert_flag(thrust.get("flag"), "thrust flag")

    legacy_source = table.get("legacyMetricsSource")
    legacy_complete = all(participation.get(flag) is not None
                          for flag in BREADTH_LEGACY_KEYS.values())
    if legacy_format:
        legacy_source = {key: ("legacy" if participation.get(flag) is not None else "unavailable")
                         for key, flag in BREADTH_LEGACY_KEYS.items()}
    elif not isinstance(legacy_source, dict) or set(legacy_source) != set(BREADTH_LEGACY_KEYS):
        raise ValueError("Invalid public breadth legacy metric sources")
    for source in legacy_source.values():
        if source not in BREADTH_LEGACY_SOURCES:
            raise ValueError("Invalid public breadth legacy metric source")
    if legacy_format:
        table["legacyMetricsComplete"] = legacy_complete
        table["legacyRowMissing"] = not legacy_complete
    if legacy_complete != (table.get("legacyMetricsComplete") is True):
        raise ValueError("Public breadth legacy completeness disagrees with its metrics")
    if not isinstance(table.get("legacyRowMissing"), bool):
        raise ValueError("Invalid public breadth legacyRowMissing flag")
    if not legacy_complete and table.get("legacyRowMissing") is not True:
        raise ValueError("A breadth row with NULL legacy metrics must be marked legacyRowMissing")
    for legacy_key, flag in BREADTH_LEGACY_KEYS.items():
        available = participation.get(flag) is not None
        if available != (legacy_source[legacy_key] != "unavailable"):
            raise ValueError("Public breadth legacy metric source disagrees with " + flag)

    score = _number(table.get("breadthScore"), "breadthScore", 0, 100)
    score_status = _text_or_none(table.get("breadthScoreStatus"), "breadthScoreStatus")
    if score is not None and score_status != "OK":
        raise ValueError("Public breadth breadthScore carries a value without breadthScoreStatus OK")
    if score is None and score_status == "OK":
        raise ValueError("Public breadth breadthScore is null while breadthScoreStatus is OK")

    expected_availability = {
        "constituents": universe.get("constituents") is not None,
        "advancers": advancers is not None,
        "decliners": decliners is not None,
        "advanceDeclineRatio": ratio is not None,
        "newHighs": highs.get("newHighs") is not None,
        "newLows": highs.get("newLows") is not None,
        "pctAbove50d": participation.get("pctAbove50d") is not None,
        "pctAbove200d": participation.get("pctAbove200d") is not None,
        "pctPositive20d": participation.get("pctPositive20d") is not None,
        "pctAbove20dma": participation.get("pctAbove20dma") is not None,
        "breadthScore": score is not None,
    }
    for key, expected in expected_availability.items():
        if availability.get(key) is not expected:
            raise ValueError("Public breadth availability disagrees for " + key)

    sector_status = table.get("sectorBreadthStatus")
    if sector_status not in BREADTH_SECTOR_STATUSES:
        raise ValueError("Invalid public sector breadth status")
    sector = table.get("sectorBreadth")
    sector_observed = table.get("sectorBreadthObservationDate")
    if availability.get("sectorBreadth") is not (sector is not None):
        raise ValueError("Public breadth availability disagrees for sectorBreadth")
    if sector_status == "UNAVAILABLE":
        if sector is not None or sector_observed is not None:
            raise ValueError("Unavailable sector breadth still carries a value or date")
    elif legacy_format and sector_status == "STALE" and sector is None:
        _day(sector_observed, "sectorBreadthObservationDate")
    else:
        _day(sector_observed, "sectorBreadthObservationDate")
        if not isinstance(sector, dict) or not sector.get("sectors"):
            raise ValueError("Sector breadth block has no sector rows")
        if sector.get("status") != sector_status or sector.get("observationDate") != sector_observed:
            raise ValueError("Sector breadth block disagrees with the table status")
        if sector_status == "STALE" and not sector_observed < observed:
            raise ValueError("Sector breadth is STALE without an older observation date")
        if sector_status == "AVAILABLE" and sector_observed < observed:
            raise ValueError("Sector breadth is AVAILABLE while older than the breadth row")
        seen = set()
        for item in sector["sectors"]:
            if not isinstance(item, dict):
                raise ValueError("Invalid public sector breadth row")
            name = item.get("sector")
            if not isinstance(name, str) or not name.strip() or name in seen:
                raise ValueError("Sector breadth has an empty or duplicate sector")
            seen.add(name)
            if item.get("observationDate") != sector_observed or item.get("stale") is not (
                    sector_status == "STALE"):
                raise ValueError("Sector breadth row date/stale flag disagrees: " + str(name))
            for field in ("pctAbove20dma", "pctAbove50d", "pctAbove200d", "pctPositive20d",
                          "pctNear52wHigh", "pctNear52wLow"):
                _number(item.get(field), "sector " + field, 0, 100)
            _number(item.get("advanceDeclineRatio"), "sector advanceDeclineRatio", 0)
            item_score = _number(item.get("breadthScore"), "sector breadthScore", 0, 100)
            if item_score is not None and item.get("breadthScoreStatus") != "OK":
                raise ValueError("Sector breadth score carries a value without breadthScoreStatus OK")
            if item_score is None and item.get("breadthScoreStatus") == "OK":
                raise ValueError("Sector breadth score is null while breadthScoreStatus is OK")

    history = table.get("history")
    if not isinstance(history, list):
        raise ValueError("Invalid public breadth history")
    for point in history:
        if not isinstance(point, dict):
            raise ValueError("Invalid public breadth history")
        day = _day(point.get("date"), "breadth history date")
        if day > raw_observed:
            raise ValueError("Public breadth history is newer than the raw observation date")
        _number(point.get("advanceDeclineRatio"), "history ratio", 0)
        for field in ("pctAbove20dma", "pctAbove50d", "pctAbove200d", "pctPositive20d",
                      "breadthScore"):
            _number(point.get(field), "history " + field, 0, 100)
    return table


def reconcile_flows_table(table, markdown, cutoff=None):
    validate_flows_table(table, cutoff)
    header, rows = _table_section(markdown, "ETF flows")
    expected = [column[0] for column in FLOW_TABLE_COLUMNS]
    if header != expected:
        raise ValueError("Public ETF flow table columns disagree with the contract")
    published = table["rows"]
    if len(rows) != len(published):
        raise ValueError("Public ETF flow table row count disagrees with the structured payload")
    for cells, row in zip(rows, published):
        if len(cells) != len(FLOW_TABLE_COLUMNS):
            raise ValueError("Public ETF flow table row width is invalid")
        for cell, (_, field, kind, digits) in zip(cells, FLOW_TABLE_COLUMNS):
            value = row.get(field)
            if kind == "number":
                _assert_number_cell(cell, value, field, digits)
            elif kind == "flag":
                if cell != ("yes" if value is True else "no"):
                    raise ValueError("Public " + field + " cell disagrees with the structured payload")
            elif cell != ("N/A" if value is None else str(value)):
                raise ValueError("Public " + field + " cell disagrees with the structured payload")
    return table


def reconcile_breadth_table(table, markdown):
    validate_breadth_table(table)
    header, rows = _table_section(markdown, "Market breadth")
    if header != ["Indicator", "Value", "Unit", "Observed", "Status"]:
        raise ValueError("Public market breadth table columns disagree with the contract")
    if len(rows) != len(BREADTH_INDICATORS):
        raise ValueError("Public market breadth table row count disagrees with the contract")
    for cells, (label, key, path, unit, kind, digits) in zip(rows, BREADTH_INDICATORS):
        if len(cells) != 5:
            raise ValueError("Public market breadth table row width is invalid")
        value, observed, status = breadth_indicator_status(table, key, path)
        if cells[0] != label or cells[2] != unit:
            raise ValueError("Public market breadth row is out of contract order: " + label)
        if cells[3] != observed or cells[4] != status:
            raise ValueError("Public market breadth availability disagrees for " + label)
        _assert_number_cell(cells[1], value, key, digits)
    return table


def reconcile_structured_tables(report, markdown):
    """Reconcile the structured ETF flow and breadth tables with the Markdown edition."""
    flows, breadth = report.get("flowsTable"), report.get("breadthTable")
    if (flows is None) != (breadth is None):
        raise ValueError("Public structured tables are incomplete")
    if flows is None:
        return report
    cutoff = report.get("asOf") or None
    reconcile_flows_table(flows, markdown, cutoff)
    reconcile_breadth_table(breadth, markdown)
    return report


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
    reconcile_structured_tables(report, markdown)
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
