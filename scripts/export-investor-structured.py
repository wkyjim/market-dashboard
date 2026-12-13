#!/usr/bin/env python3
"""Read-only exporter for the structured ETF flow and market breadth tables.

Contract: ``handoff/ETF_BREADTH_DATA_CONTRACT.md`` (task t_a64923e7) and
``handoff/etf_breadth_coverage.json``. Every public number has exactly one
authoritative column path; nothing here parses narrative prose, nothing here
writes to the database, and no value is inferred, carried forward or zero-filled.

Rules enforced on export (contract §6.3):
  * a missing value stays ``null`` and is displayed as ``N/A`` downstream;
  * ``0`` is emitted only when the source row exists and proves it (a
    ``shares_delta_zero_no_creation_redemption`` method => ``zeroFlowReason``);
  * every row keeps its own observation date, and a row older than the table
    headline date is flagged ``stale``;
  * units travel with the numbers (USD, fractionOfAum, percent, ratio, z);
  * ``etf_flow_features.flow_zscore_20/60`` are the published z-scores, and the
    z method (window, minimum observations) travels with them. The
    representative-layer ``etf_flow_signal_daily.flow_zscore_20d/60d`` columns
    are NOT published: they are NULL on 100% of rows since 2026-10-29 because
    the scheduled refresh window cannot satisfy ``min_periods=40``;
  * ``pctAbove20dma`` and ``breadthScore`` do not exist in the source schema, and
    sector breadth is stale, so all three ship as ``null`` with an explicit
    availability status instead of a number.

Usage (from the DB_builder root, PYTHONPATH=src, DB_BUILDER_AUDIT_MODE=1):

    python market-dashboard/scripts/export-investor-structured.py outputs/structured-tables.json
"""

import argparse
import json
import os
import sys
from datetime import datetime, timezone
from pathlib import Path

FLOWS_SQL = """
WITH latest_row AS (
    SELECT DISTINCT ON (f.ticker)
           f.ticker, f.date, f.primary_segment, f.issuer,
           f.flow_1d, f.flow_5d, f.flow_20d, f.flow_60d,
           f.flow_20d_pct_aum, f.flow_60d_pct_aum,
           f.flow_zscore_20, f.flow_zscore_60,
           f.return_1d, f.return_5d, f.return_20d,
           f.price_flow_state, f.data_quality_score
    FROM public.etf_flow_features f
    ORDER BY f.ticker, f.date DESC
)
SELECT r.ticker, r.date AS observation_date, r.primary_segment, r.issuer,
       r.flow_1d, r.flow_5d, r.flow_20d, r.flow_60d,
       r.flow_20d_pct_aum, r.flow_60d_pct_aum,
       r.flow_zscore_20, r.flow_zscore_60,
       r.return_1d, r.return_5d, r.return_20d,
       r.price_flow_state, r.data_quality_score,
       m.fund_name, m.asset_class,
       d.source, d.flow_method,
       q.flow_valid, q.missing_data_flags, q.flow_pct_aum_winsorized,
       u.close AS price_close, u.pct_chg AS price_change_pct,
       s.flow_state AS signal_state, s.interpretation AS signal_interpretation
FROM latest_row r
LEFT JOIN public.etf_master m ON m.ticker = r.ticker
LEFT JOIN public.etf_daily_data d ON d.date = r.date AND d.etf_ticker = r.ticker
LEFT JOIN public.etf_flow_daily q ON q.date = r.date AND q.ticker = r.ticker
LEFT JOIN public.us_equities u ON u.date = r.date AND u.ticker = r.ticker
LEFT JOIN public.etf_flow_signal_daily s ON s.date = r.date AND s.ticker = r.ticker
ORDER BY r.ticker
"""

SUMMARY_SQL = """
SELECT (SELECT count(DISTINCT ticker) FROM public.etf_flow_features) AS tickers_requested,
       (SELECT max(date) FROM public.etf_flow_features) AS flows_date,
       (SELECT count(*) FROM public.etf_flow_features
         WHERE date = (SELECT max(date) FROM public.etf_flow_features)) AS tickers_with_data,
       (SELECT count(*) FROM public.etf_flow_signal_daily
         WHERE date = (SELECT max(date) FROM public.etf_flow_signal_daily)) AS signal_tickers
"""

BREADTH_SQL = """
SELECT date, constituents, price_rows, indicator_rows_50, indicator_rows_200,
       indicator_rows_20, coverage_pct, indicator_coverage_pct,
       pct_above_50d, pct_above_200d, pct_positive_20d,
       advancers, decliners, advance_decline_ratio,
       new_highs, new_lows, pct_new_highs, pct_new_lows,
       above_50, above_200, positive_20d,
       spx_close, spx_return_20d_pct,
       breadth_50d_change_5d, breadth_50d_change_20d,
       breadth_200d_change_5d, breadth_200d_change_20d,
       price_breadth_divergence, standardized_divergence,
       negative_divergence, bullish_divergence, bearish_divergence,
       indicator_rows_52w_high, indicator_rows_52w_low
FROM public.sp500_breadth_daily
ORDER BY date DESC
LIMIT 1
"""

BREADTH_HISTORY_SQL = """
SELECT date, advance_decline_ratio, pct_above_50d, pct_above_200d, pct_positive_20d
FROM public.sp500_breadth_daily
ORDER BY date DESC
LIMIT 30
"""

SECTOR_SQL = "SELECT max(date) AS max_date FROM public.research_sector_breadth_hist"

# Coverage reconciliation substrate: the master universe, the supported (feature) universe and
# the observation history each row's rolling metric needs. These are read-only counts; no
# value is inferred from them and no ticker is silently dropped.
MASTER_SQL = "SELECT ticker FROM public.etf_master ORDER BY ticker"

OBSERVATIONS_SQL = """
SELECT ticker, count(*) AS observations, min(date) AS first_date, max(date) AS last_date
FROM public.etf_flow_features
GROUP BY ticker
ORDER BY ticker
"""

# A rolling metric is only verifiable when its own lookback is present. z-scores additionally
# carry the builder's minimum-observation floor. The window is row-based (sessions), never a
# calmer calendar-day approximation (SR-29).
WINDOW_REQUIREMENTS = {
    "flow20d": {"window": 20, "minObs": 20},
    "flow60d": {"window": 60, "minObs": 60},
    "z20": {"window": 20, "minObs": 10},
    "z60": {"window": 60, "minObs": 30},
}

ZERO_FLOW_METHOD = "shares_delta_zero_no_creation_redemption"

MONEY_DIGITS = 2
FRACTION_DIGITS = 6
Z_DIGITS = 4
PERCENT_DIGITS = 4
RATIO_DIGITS = 6
PRICE_DIGITS = 4
SCORE_DIGITS = 2

UNITS = {
    "flow": "USD",
    "flowPctAum": "fractionOfAum",
    "z": "z",
    "return": "percent",
    "price": "USD",
    "breadth": "percent",
    "ratio": "ratio",
    "count": "count",
}

Z_METHOD = {
    "z20": "rolling-z(dailyFlowPctAumWinsorized, window=20, minObs=10)",
    "z60": "rolling-z(dailyFlowPctAumWinsorized, window=60, minObs=30)",
}

PROVENANCE = {
    "flows": "public.etf_flow_features.flow_1d|flow_5d|flow_20d|flow_60d",
    "flowPctAum1d": "public.etf_flow_daily.flow_pct_aum_winsorized "
                    "(the daily flow/AUM ratio the z-scores are computed from)",
    "flowPctAum": "public.etf_flow_features.flow_20d_pct_aum|flow_60d_pct_aum "
                  "(rolling sum of the winsorized daily flow/AUM ratio)",
    "z": "public.etf_flow_features.flow_zscore_20|flow_zscore_60",
    "returns": "public.etf_flow_features.return_1d|return_5d|return_20d",
    "price": "public.us_equities.close|pct_chg (pct_chg is already a percent in this "
             "database: 0.1638 means +0.16%, and it equals etf_flow_features.return_1d x 100)",
    "state": "public.etf_flow_features.price_flow_state",
    "signal": "public.etf_flow_signal_daily.flow_state|interpretation "
              "(representative tickers only)",
    "source": "public.etf_daily_data.source|flow_method",
    "quality": "public.etf_flow_features.data_quality_score; "
               "public.etf_flow_daily.flow_valid|missing_data_flags",
}

OMITTED = [
    {"field": "marketPrice",
     "reason": "public.etf_daily_data.market_price is NULL on 42 of 44 latest rows; "
               "price comes from public.us_equities.close"},
    {"field": "signalZ20",
     "reason": "public.etf_flow_signal_daily.flow_zscore_20d is NULL on 100% of rows "
               "since 2026-10-29; published z-scores come from etf_flow_features"},
    {"field": "pctAbove20dma",
     "reason": "the column does not exist in public.sp500_breadth_daily"},
    {"field": "breadthScore",
     "reason": "the column does not exist in public.sp500_breadth_daily"},
    {"field": "sectorBreadth",
     "reason": "public.research_sector_breadth_hist is stale; never published as current"},
]

FLOW_AVAILABILITY = (
    "flow1d", "flow5d", "flow20d", "flow60d", "flowPctAum1d", "flowPctAum20d", "flowPctAum60d",
    "z20", "z60", "return1dPct", "return20dPct", "price", "flowState", "signalState",
)


def _float(value):
    """Decimal/None/NaN -> float or None. Never emits NaN or infinity."""
    if value is None:
        return None
    number = float(value)
    if number != number or number in (float("inf"), float("-inf")):
        return None
    return number


def _rounded(value, digits):
    number = _float(value)
    return None if number is None else round(number, digits)


def _percent(value):
    """Source ratios are fractions; percent is applied exactly once, at export."""
    number = _float(value)
    return None if number is None else round(number * 100, PERCENT_DIGITS)


def _count(value):
    number = _float(value)
    return None if number is None else int(round(number))


def _day(value):
    if value is None:
        return None
    text = value.isoformat() if hasattr(value, "isoformat") else str(value)
    return text[:10] if len(text) >= 10 else None


def _text(value, limit=180):
    if not isinstance(value, str):
        return None
    text = " ".join(value.split())
    return text[:limit] or None


def window_status(observations):
    """Per-metric lookback completeness. Short windows ship as explicitly unverified."""
    complete = {key: observations >= requirement["minObs"]
                for key, requirement in WINDOW_REQUIREMENTS.items()}
    return {
        "observedSessions": observations,
        "windowComplete": complete,
        "calculationStatus": "COMPLETE" if all(complete.values()) else "UNVERIFIED_SHORT_WINDOW",
    }


def flow_row(row, headline_date, observations=0):
    """Project one joined source row into the public ETF flow row contract."""
    observation_date = _day(row["observation_date"])
    flow_method = _text(row["flow_method"], 60)
    flow1d = _rounded(row["flow_1d"], MONEY_DIGITS)
    zero_flow = flow1d == 0 and flow_method == ZERO_FLOW_METHOD
    availability = {
        "flow1d": flow1d is not None,
        "flow5d": _float(row["flow_5d"]) is not None,
        "flow20d": _float(row["flow_20d"]) is not None,
        "flow60d": _float(row["flow_60d"]) is not None,
        "flowPctAum1d": _float(row["flow_pct_aum_winsorized"]) is not None,
        "flowPctAum20d": _float(row["flow_20d_pct_aum"]) is not None,
        "flowPctAum60d": _float(row["flow_60d_pct_aum"]) is not None,
        "z20": _float(row["flow_zscore_20"]) is not None,
        "z60": _float(row["flow_zscore_60"]) is not None,
        "return1dPct": _float(row["return_1d"]) is not None,
        "return20dPct": _float(row["return_20d"]) is not None,
        "price": _float(row["price_close"]) is not None,
        "flowState": _text(row["price_flow_state"]) is not None,
        "signalState": _text(row["signal_state"]) is not None,
    }
    return {
        "ticker": _text(row["ticker"], 12),
        "name": _text(row["fund_name"]),
        "segment": _text(row["primary_segment"]) or _text(row["asset_class"]),
        "observationDate": observation_date,
        "stale": bool(observation_date and headline_date and observation_date < headline_date),
        "flow1d": flow1d,
        "flow5d": _rounded(row["flow_5d"], MONEY_DIGITS),
        "flow20d": _rounded(row["flow_20d"], MONEY_DIGITS),
        "flow60d": _rounded(row["flow_60d"], MONEY_DIGITS),
        "flowPctAum1d": _rounded(row["flow_pct_aum_winsorized"], FRACTION_DIGITS),
        "flowPctAum20d": _rounded(row["flow_20d_pct_aum"], FRACTION_DIGITS),
        "flowPctAum60d": _rounded(row["flow_60d_pct_aum"], FRACTION_DIGITS),
        "z20": _rounded(row["flow_zscore_20"], Z_DIGITS),
        "z60": _rounded(row["flow_zscore_60"], Z_DIGITS),
        "return1dPct": _percent(row["return_1d"]),
        "return20dPct": _percent(row["return_20d"]),
        "price": _rounded(row["price_close"], PRICE_DIGITS),
        "priceChangePct": _rounded(row["price_change_pct"], PERCENT_DIGITS),
        "flowState": _text(row["price_flow_state"]),
        "signalState": _text(row["signal_state"]),
        "interpretation": _text(row["signal_interpretation"]),
        "source": _text(row["source"]) or _text(row["issuer"]),
        "flowMethod": flow_method,
        "zeroFlowReason": "NO_CREATION_REDEMPTION" if zero_flow else None,
        "dataQualityScore": _rounded(row["data_quality_score"], SCORE_DIGITS),
        "flowValid": row["flow_valid"] if isinstance(row["flow_valid"], bool) else None,
        "availability": availability,
        **window_status(observations),
    }


def flows_table(rows, summary, master_tickers, observation_counts, retrieved_at):
    """Build the ETF flow table block, ordered by ticker (deterministic)."""
    headline_date = _day(summary["flows_date"])
    master = sorted({_text(ticker, 12) for ticker in master_tickers if _text(ticker, 12)})
    counts = {_text(ticker, 12): _count(item["observations"]) or 0
              for ticker, item in observation_counts.items() if _text(ticker, 12)}
    projected = [flow_row(row, headline_date, counts.get(_text(row["ticker"], 12), 0))
                 for row in rows]
    projected = [row for row in projected if row["ticker"]]
    projected.sort(key=lambda row: row["ticker"])
    published = {row["ticker"] for row in projected}
    if len(published) != len(projected):
        raise ValueError("Duplicate ticker in the ETF flow export")
    unknown = sorted(published - set(master))
    if unknown:
        raise ValueError("ETF flow row is outside the master universe: " + ",".join(unknown))
    unsupported = [ticker for ticker in master if ticker not in published]
    stale = sorted(row["ticker"] for row in projected if row["stale"])
    with_data = [row["ticker"] for row in projected if not row["stale"]]
    requested = _count(summary["tickers_requested"]) or len(projected)
    if requested != len(projected):
        raise ValueError("Supported ticker count disagrees with the exported rows")
    if len(master) != len(projected) + len(unsupported):
        raise ValueError("Coverage does not reconcile: master != published + unsupported")
    if len(projected) != len(with_data) + len(stale):
        raise ValueError("Coverage does not reconcile: supported != current + stale")
    unverified = sorted(row["ticker"] for row in projected
                        if row["calculationStatus"] != "COMPLETE")
    for row in projected:
        if row["observedSessions"] < 1:
            raise ValueError("Flow row has no observation history: " + row["ticker"])
    return {
        "observationDate": headline_date,
        "retrievedAt": retrieved_at,
        "coverage": {
            "tickersMaster": len(master),
            "tickersSupported": len(projected),
            "tickersRequested": requested,
            "tickersCurrent": len(with_data),
            "tickersWithData": len(with_data),
            "tickersPublished": len(projected),
            "tickersStale": len(stale),
            "tickersUnsupported": len(unsupported),
            "unsupportedTickers": unsupported,
            "signalLayerTickers": _count(summary["signal_tickers"]),
            "staleTickers": stale,
            "reconciliation": {
                "master": len(master), "supported": len(projected),
                "current": len(with_data), "stale": len(stale),
                "unsupported": len(unsupported), "status": "RECONCILED",
            },
            "status": ("COMPLETE" if len(with_data) == requested
                       else "PARTIAL_%d_OF_%d" % (len(with_data), requested)),
        },
        "windowCompleteness": {
            "requirements": WINDOW_REQUIREMENTS,
            "unverifiedTickers": unverified,
            "status": "COMPLETE" if not unverified else "PARTIAL_%d_OF_%d" % (
                len(unverified), len(projected)),
        },
        "units": UNITS,
        "zMethod": Z_METHOD,
        "provenance": PROVENANCE,
        "omittedFields": OMITTED,
        "rows": projected,
    }


def breadth_table(row, history, sector_max_date, retrieved_at):
    """Build the market breadth block. Missing indicators stay null, never zero."""
    observation_date = _day(row["date"])
    sector_date = _day(sector_max_date)
    if not sector_date:
        sector_status = "UNAVAILABLE"
    elif observation_date and sector_date >= observation_date:
        sector_status = "AVAILABLE_NOT_PUBLISHED"
    else:
        sector_status = "STALE"
    availability = {
        "constituents": row["constituents"] is not None,
        "advancers": row["advancers"] is not None,
        "decliners": row["decliners"] is not None,
        "advanceDeclineRatio": row["advance_decline_ratio"] is not None,
        "newHighs": row["new_highs"] is not None,
        "newLows": row["new_lows"] is not None,
        "pctAbove50d": row["pct_above_50d"] is not None,
        "pctAbove200d": row["pct_above_200d"] is not None,
        "pctPositive20d": row["pct_positive_20d"] is not None,
        "pctAbove20dma": False,
        "breadthScore": False,
        "sectorBreadth": False,
    }
    points = []
    for item in sorted(history, key=lambda entry: entry["date"]):
        points.append({
            "date": _day(item["date"]),
            "advanceDeclineRatio": _rounded(item["advance_decline_ratio"], RATIO_DIGITS),
            "pctAbove50d": _rounded(item["pct_above_50d"], PERCENT_DIGITS),
            "pctAbove200d": _rounded(item["pct_above_200d"], PERCENT_DIGITS),
            "pctPositive20d": _rounded(item["pct_positive_20d"], PERCENT_DIGITS),
        })
    return {
        "observationDate": observation_date,
        "universe": {
            "constituents": _count(row["constituents"]),
            "priceRows": _count(row["price_rows"]),
            "coveragePct": _rounded(row["coverage_pct"], PERCENT_DIGITS),
            "indicatorRows50": _count(row["indicator_rows_50"]),
            "indicatorRows200": _count(row["indicator_rows_200"]),
            "indicatorRows20": _count(row["indicator_rows_20"]),
            "indicatorCoveragePct": _rounded(row["indicator_coverage_pct"], PERCENT_DIGITS),
            "indicatorRows52wHigh": _count(row["indicator_rows_52w_high"]),
            "indicatorRows52wLow": _count(row["indicator_rows_52w_low"]),
        },
        "advanceDecline": {
            "advancers": _count(row["advancers"]),
            "decliners": _count(row["decliners"]),
            "advanceDeclineRatio": _rounded(row["advance_decline_ratio"], RATIO_DIGITS),
            "unit": UNITS["ratio"],
            "note": "advancers and decliners need not sum to priceRows; "
                    "no universe total is derived from them",
        },
        "highsLows": {
            "newHighs": _count(row["new_highs"]),
            "newLows": _count(row["new_lows"]),
            "pctNewHighs": _rounded(row["pct_new_highs"], PERCENT_DIGITS),
            "pctNewLows": _rounded(row["pct_new_lows"], PERCENT_DIGITS),
        },
        "movingAverageParticipation": {
            "pctAbove50d": _rounded(row["pct_above_50d"], PERCENT_DIGITS),
            "pctAbove200d": _rounded(row["pct_above_200d"], PERCENT_DIGITS),
            "above50": _count(row["above_50"]),
            "above200": _count(row["above_200"]),
            "pctPositive20d": _rounded(row["pct_positive_20d"], PERCENT_DIGITS),
            "positive20d": _count(row["positive_20d"]),
            "pctAbove20dma": None,
            "unit": UNITS["breadth"],
        },
        "index": {
            "spxClose": _rounded(row["spx_close"], PRICE_DIGITS),
            "spxReturn20dPct": _rounded(row["spx_return_20d_pct"], PERCENT_DIGITS),
        },
        "changes": {
            "breadth50dChange5d": _rounded(row["breadth_50d_change_5d"], PERCENT_DIGITS),
            "breadth50dChange20d": _rounded(row["breadth_50d_change_20d"], PERCENT_DIGITS),
            "breadth200dChange5d": _rounded(row["breadth_200d_change_5d"], PERCENT_DIGITS),
            "breadth200dChange20d": _rounded(row["breadth_200d_change_20d"], PERCENT_DIGITS),
        },
        "divergence": {
            "priceBreadthDivergence": _rounded(row["price_breadth_divergence"], PERCENT_DIGITS),
            "standardizedDivergence": _rounded(row["standardized_divergence"], Z_DIGITS),
            "negativeDivergence": row["negative_divergence"]
            if isinstance(row["negative_divergence"], bool) else None,
            "bullishDivergence": row["bullish_divergence"]
            if isinstance(row["bullish_divergence"], bool) else None,
            "bearishDivergence": row["bearish_divergence"]
            if isinstance(row["bearish_divergence"], bool) else None,
        },
        "breadthScore": None,
        "sectorBreadth": None,
        "sectorBreadthStatus": sector_status,
        "sectorBreadthObservationDate": sector_date,
        "availability": availability,
        "units": {"percent": UNITS["breadth"], "ratio": UNITS["ratio"],
                  "count": UNITS["count"], "price": UNITS["price"]},
        "provenance": {
            "table": "public.sp500_breadth_daily",
            "rowKey": "date = observationDate (one row per session)",
            "calendar": "488 SPY sessions equal 488 breadth rows; "
                        "no breadth date outside the equity calendar",
        },
        "history": points,
    }


def _fail(message):
    raise ValueError(message)


def validate(payload):
    """Fail closed on anything the data contract forbids (contract §8)."""
    flows = payload["flowsTable"]
    breadth = payload["breadthTable"]
    rows = flows["rows"]
    if not rows:
        _fail("No ETF flow rows were exported")
    headline = flows["observationDate"]
    if not headline:
        _fail("The ETF flow table has no observation date")
    for row in rows:
        if not row["observationDate"] or row["observationDate"] > headline:
            _fail("Row observation date is missing or newer than the table date: " + row["ticker"])
        if row["z20"] is not None and not -10 <= row["z20"] <= 10:
            _fail("z20 outside [-10, 10] for " + row["ticker"])
        if row["z60"] is not None and not -10 <= row["z60"] <= 10:
            _fail("z60 outside [-10, 10] for " + row["ticker"])
        for key in ("flowPctAum1d", "flowPctAum20d", "flowPctAum60d"):
            if row[key] is not None and not -2 <= row[key] <= 2:
                _fail(key + " outside [-2, 2] for " + row["ticker"])
        if row["flow1d"] == 0 and row["zeroFlowReason"] != "NO_CREATION_REDEMPTION":
            _fail("A zero flow is not provable for " + row["ticker"])
        for key in FLOW_AVAILABILITY:
            if row["availability"][key] != (row[key] is not None):
                _fail("Availability flag disagrees with the value for " + row["ticker"] + "." + key)
    stale = [row for row in rows if row["stale"]]
    if len(stale) != len(flows["coverage"]["staleTickers"]):
        _fail("Stale rows disagree with the stale coverage list")

    # Coverage reconciliation is a hard gate: the exact master / supported / current / stale /
    # unsupported partition must be arithmetically consistent and free of duplicate keys.
    coverage = flows["coverage"]
    tickers = [row["ticker"] for row in rows]
    if len(set(tickers)) != len(tickers):
        _fail("Duplicate ticker in the ETF flow table")
    unsupported = coverage["unsupportedTickers"]
    if unsupported != sorted(unsupported) or len(set(unsupported)) != len(unsupported):
        _fail("Unsupported tickers are not a sorted unique list")
    if set(unsupported) & set(tickers):
        _fail("Unsupported tickers overlap the published rows")
    expected = {
        "tickersMaster": coverage["tickersSupported"] + coverage["tickersUnsupported"],
        "tickersSupported": len(rows),
        "tickersCurrent": len(rows) - len(stale),
        "tickersStale": len(stale),
        "tickersUnsupported": len(unsupported),
    }
    for key, value in expected.items():
        if coverage[key] != value:
            _fail("Coverage " + key + " does not reconcile with the rows")
    if coverage["reconciliation"] != {
            "master": expected["tickersMaster"], "supported": expected["tickersSupported"],
            "current": expected["tickersCurrent"], "stale": expected["tickersStale"],
            "unsupported": expected["tickersUnsupported"], "status": "RECONCILED"}:
        _fail("Coverage reconciliation block disagrees with the coverage counts")

    # Rolling windows: an unverified short window must say so, never ship a silent partial.
    unverified = []
    for row in rows:
        complete = {key: row["observedSessions"] >= requirement["minObs"]
                    for key, requirement in WINDOW_REQUIREMENTS.items()}
        if row["windowComplete"] != complete:
            _fail("Window completeness disagrees with the observation count: " + row["ticker"])
        status = "COMPLETE" if all(complete.values()) else "UNVERIFIED_SHORT_WINDOW"
        if row["calculationStatus"] != status:
            _fail("Calculation status disagrees with the window: " + row["ticker"])
        if status != "COMPLETE":
            unverified.append(row["ticker"])
    if flows["windowCompleteness"]["unverifiedTickers"] != sorted(unverified):
        _fail("Window completeness block disagrees with the rows")

    for key, field in (("pctAbove50d", "pctAbove50d"), ("pctAbove200d", "pctAbove200d"),
                       ("pctPositive20d", "pctPositive20d")):
        value = breadth["movingAverageParticipation"][field]
        if value is not None and not 0 <= value <= 100:
            _fail("Breadth " + key + " outside [0, 100]")
    if breadth["movingAverageParticipation"]["pctAbove20dma"] is not None:
        _fail("pctAbove20dma does not exist in the source and must stay null")
    if breadth["breadthScore"] is not None:
        _fail("breadthScore does not exist in the source and must stay null")
    if breadth["sectorBreadth"] is not None:
        _fail("Sector breadth is stale and must not be published as a value")
    if breadth["sectorBreadthStatus"] != "AVAILABLE_NOT_PUBLISHED" and not breadth[
            "sectorBreadthObservationDate"]:
        _fail("Sector breadth status has no observation date")
    advancers = breadth["advanceDecline"]["advancers"]
    decliners = breadth["advanceDecline"]["decliners"]
    priced = breadth["universe"]["priceRows"]
    ratio = breadth["advanceDecline"]["advanceDeclineRatio"]
    if None not in (advancers, decliners, priced) and advancers + decliners > priced:
        _fail("Advancers plus decliners exceed the priced universe")
    if None not in (advancers, decliners, ratio) and decliners:
        if abs(ratio - advancers / decliners) >= 0.002:
            _fail("The advance/decline ratio disagrees with its counts")
    return payload


def build_payload(flows_rows, summary, master_tickers, observation_counts,
                  breadth_row, history_rows, sector_max_date, retrieved_at):
    return {
        "version": 1,
        "retrievedAt": retrieved_at,
        "flowsTable": flows_table(flows_rows, summary, master_tickers, observation_counts,
                                  retrieved_at),
        "breadthTable": breadth_table(breadth_row, history_rows, sector_max_date, retrieved_at),
    }


def export(connection):
    from sqlalchemy import text

    connection.execute(text("SET TRANSACTION READ ONLY"))
    flows_rows = connection.execute(text(FLOWS_SQL)).mappings().all()
    summary = connection.execute(text(SUMMARY_SQL)).mappings().one()
    master = [row[0] for row in connection.execute(text(MASTER_SQL))]
    observation_counts = {row["ticker"]: row for row in
                          connection.execute(text(OBSERVATIONS_SQL)).mappings().all()}
    breadth_row = connection.execute(text(BREADTH_SQL)).mappings().one_or_none()
    if breadth_row is None:
        raise ValueError("public.sp500_breadth_daily has no rows")
    history = connection.execute(text(BREADTH_HISTORY_SQL)).mappings().all()
    sector = connection.execute(text(SECTOR_SQL)).scalar_one_or_none()
    return build_payload(flows_rows, summary, master, observation_counts,
                         breadth_row, history, sector,
                         datetime.now(timezone.utc).isoformat(timespec="seconds"))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    if os.environ.get("DB_BUILDER_AUDIT_MODE") != "1":
        parser.exit(1, "Set DB_BUILDER_AUDIT_MODE=1 before exporting.\n")
    try:
        from db_builder.config import local_engine

        with local_engine().connect() as connection:
            payload = export(connection)
        validate(payload)
        # Write a new file so a failed run cannot masquerade as a current export.
        with args.output.open("x", encoding="utf-8") as output:
            output.write(json.dumps(payload, ensure_ascii=False) + "\n")
    except Exception as exc:  # noqa: BLE001 - report the class only, never a credential
        parser.exit(1, "Structured investor export failed (%s).\n" % type(exc).__name__)
    flows = payload["flowsTable"]
    print("Read-only structured export complete: %d ETF rows on %s, %d stale, breadth %s."
          % (len(flows["rows"]), flows["observationDate"], len(flows["coverage"]["staleTickers"]),
             payload["breadthTable"]["observationDate"]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
