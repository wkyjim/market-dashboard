import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";

// Only investor-facing fields are projected. Narrative is authored by the Report Agent.
const internal = /\b(?:snapshot[_ -]id|snapshot[_ -]binding|run[_ -]id|run[_ -]dir|release[_ -]id|sha[_ -]?256|manifest|debug|token[_ -]usage|(?:prompt|completion|total)[_ -]tokens|(?:cost|elapsed)[_ -](?:usd|s)|kanban|qc[_ -]?status|qc (?:log|fail|gate)|validation log|model routing|provider diagnostics|connection string|api[_ -]key|password|data audit|report-data\.json|research_funnel|sql query)\b|[a-z]:[\\/]|\/(?:workspace|home|tmp|mnt)\/|\b[\da-f]{32,}\b|release-\d{8}T\d+Z|(?:https?|postgres(?:ql)?):\/\//i;
const clean = value => typeof value === "string" && !internal.test(value) ? value.trim().slice(0, 1800) : "";
const list = value => Array.isArray(value) ? value : [];
const strings = value => list(value).map(clean).filter(Boolean);
const number = value => typeof value === "number" && Number.isFinite(value) ? value : null;
export const date = value => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";
  const parsed = new Date(value);
  return Number.isFinite(+parsed) && parsed.toISOString().slice(0, 10) === value ? value : "";
};
const time = value => typeof value === "string" && date(value.slice(0, 10)) &&
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/.test(value) &&
  Number.isFinite(Date.parse(value)) ? new Date(value).toISOString() : "";
const ticker = value => typeof value === "string" && /^[A-Z][A-Z0-9.-]{0,11}$/.test(value) ? value : "";

// Public export allowlists. Every published field is enumerated: a key that is not
// listed here cannot reach the public bundle, whatever the internal payload holds.
// The Python consumer contract (handoff/public_report_verifier.py) mirrors these.
export const PUBLIC_CURRENT_FIELDS = Object.freeze([
  "reportDate", "publishedAt", "asOf", "stale", "session", "flowsDate", "breadthDate",
  "regime", "brief", "macro", "outlook", "markets", "sectors", "flows", "positioning",
  "news", "ideas", "research", "nativeAsOf", "earningsAvailable", "watchlist", "risks",
  "riskBands", "events", "scenarioReason", "scenarios", "sources", "reportPath",
  "flowsTable", "breadthTable"
]);
export const PUBLIC_ARCHIVE_FIELDS = Object.freeze([
  "date", "publishedAt", "asOf", "regime", "brief", "macro", "outlook", "risks", "reportPath"
]);

// Structured table contract. The Markdown renderer (scripts/public-report.mjs) and the
// mirrored Python verifier (handoff/public_report_verifier.py) both follow these column
// and indicator definitions; a null value is rendered as N/A and never as zero.
export const FLOW_TABLE_COLUMNS = Object.freeze([
  { label: "Ticker", field: "ticker", kind: "text" },
  { label: "Observed", field: "observationDate", kind: "text" },
  { label: "Flow 1D (USD)", field: "flow1d", kind: "number", digits: 2 },
  { label: "Flow 5D (USD)", field: "flow5d", kind: "number", digits: 2 },
  { label: "Flow 20D (USD)", field: "flow20d", kind: "number", digits: 2 },
  { label: "Flow 60D (USD)", field: "flow60d", kind: "number", digits: 2 },
  { label: "Flow/AUM 1D", field: "flowPctAum1d", kind: "number", digits: 4 },
  { label: "Flow/AUM 20D", field: "flowPctAum20d", kind: "number", digits: 4 },
  { label: "z 20", field: "z20", kind: "number", digits: 2 },
  { label: "z 60", field: "z60", kind: "number", digits: 2 },
  { label: "Return 1D %", field: "return1dPct", kind: "number", digits: 2 },
  { label: "Return 20D %", field: "return20dPct", kind: "number", digits: 2 },
  { label: "Price (USD)", field: "price", kind: "number", digits: 2 },
  { label: "Price 1D %", field: "priceChangePct", kind: "number", digits: 2 },
  { label: "Flow state", field: "flowState", kind: "text" },
  { label: "Signal state", field: "signalState", kind: "text" },
  { label: "Source", field: "source", kind: "text" },
  { label: "Stale", field: "stale", kind: "flag" }
]);

export const BREADTH_INDICATORS = Object.freeze([
  { label: "Advancers", key: "advancers", path: ["advanceDecline", "advancers"], unit: "count", kind: "count", digits: 0 },
  { label: "Decliners", key: "decliners", path: ["advanceDecline", "decliners"], unit: "count", kind: "count", digits: 0 },
  { label: "Advance/decline ratio", key: "advanceDeclineRatio", path: ["advanceDecline", "advanceDeclineRatio"], unit: "ratio", kind: "number", digits: 3 },
  { label: "New 52-week highs", key: "newHighs", path: ["highsLows", "newHighs"], unit: "count", kind: "count", digits: 0 },
  { label: "New 52-week lows", key: "newLows", path: ["highsLows", "newLows"], unit: "count", kind: "count", digits: 0 },
  { label: "% above 50-day average", key: "pctAbove50d", path: ["movingAverageParticipation", "pctAbove50d"], unit: "percent", kind: "number", digits: 2 },
  { label: "% above 200-day average", key: "pctAbove200d", path: ["movingAverageParticipation", "pctAbove200d"], unit: "percent", kind: "number", digits: 2 },
  { label: "% up over 20 sessions", key: "pctPositive20d", path: ["movingAverageParticipation", "pctPositive20d"], unit: "percent", kind: "number", digits: 2 },
  { label: "% above 20-day average", key: "pctAbove20dma", path: ["movingAverageParticipation", "pctAbove20dma"], unit: "percent", kind: "number", digits: 2 },
  { label: "Breadth score", key: "breadthScore", path: ["breadthScore"], unit: "score", kind: "number", digits: 2 },
  { label: "S&P 500 close", key: "spxClose", path: ["index", "spxClose"], unit: "USD", kind: "number", digits: 2 },
  { label: "S&P 500 20-session return", key: "spxReturn20dPct", path: ["index", "spxReturn20dPct"], unit: "percent", kind: "number", digits: 2 },
  { label: "Sector breadth", key: "sectorBreadth", path: ["sectorBreadth"], unit: "percent", kind: "number", digits: 2 }
]);

// A missing indicator is never "0" and never inferred: it is unavailable, or it is
// published with its own (older) observation date and an explicit stale label.
export function breadthIndicatorStatus(table, key) {
  const value = breadthIndicatorValue(table, key);
  if (value !== null) return { value, status: "Available", observed: table?.observationDate ?? "" };
  if (key === "sectorBreadth") {
    const observed = date(table?.sectorBreadthObservationDate);
    return { value: null, status: table?.sectorBreadthStatus === "STALE" ? "Stale" : "Not published",
      observed: observed || "N/A" };
  }
  return { value: null, status: "Not reported", observed: "N/A" };
}

export function breadthIndicatorValue(table, key) {
  const indicator = BREADTH_INDICATORS.find(row => row.key === key);
  if (!indicator || !table) return null;
  return indicator.path.reduce((node, step) => (node && typeof node === "object" ? node[step] : null), table) ?? null;
}

export function assertPublicFields(kind, value, allowed) {
  const unexpected = Object.keys(value ?? {}).filter(key => !allowed.includes(key));
  if (unexpected.length) throw new Error(`Unexpected public ${kind}: ${unexpected.join(", ")}`);
}

export function assertPublicBundle(bundle) {
  assertPublicFields("current field", bundle?.current, PUBLIC_CURRENT_FIELDS);
  for (const row of list(bundle?.archive)) assertPublicFields("archive field", row, PUBLIC_ARCHIVE_FIELDS);
  return bundle;
}

// D3 ordering: editions are ranked by the publication instant where it is known and
// fall back to the edition identity only for editions that carry no publication time.
export function editionKey(report) {
  return time(report?.publishedAt) || time(report?.reportDate) || time(report?.date);
}

export function byEdition(left, right) {
  const a = Date.parse(editionKey(left));
  const b = Date.parse(editionKey(right));
  return (Number.isFinite(b) ? b : 0) - (Number.isFinite(a) ? a : 0) ||
    String(right?.date ?? right?.reportDate ?? "").localeCompare(String(left?.date ?? left?.reportDate ?? ""));
}

function link(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.port ||
      !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(url.hostname) || /(?:^|\.)(?:local|internal|test)$/i.test(url.hostname)) return "";
    const pathname = decodeURIComponent(url.pathname);
    if (internal.test(pathname) || /\/(?:api|admin|internal|debug|releases|manifests)(?:\/|$)/i.test(pathname)) return "";
    return url.origin + url.pathname;
  } catch { return ""; }
}

// Rates and credit are supplied in percentage points. CNY=X is onshore and is
// deliberately excluded from the USDCNH slot. Neither oil slot can use spot data.
const instruments = [
  ["^GSPC","S&P 500","Equities"],["^IXIC","Nasdaq Composite","Equities"],["^DJI","Dow Jones","Equities"],
  ["^RUT","Russell 2000","Equities"],["^HSI","Hang Seng","Equities"],["^N225","Nikkei 225","Equities"],
  ["^KS11","KOSPI","Equities"],["^VIX","VIX","Volatility"],["^MOVE","MOVE","Volatility"],
  ["US2YT_CMT","US Treasury 2Y","Rates","%"],["US10YT_CMT","US Treasury 10Y","Rates","%"],
  ["US30YT_CMT","US Treasury 30Y","Rates","%"],["T10Y2Y","US 10Y–2Y curve","Rates","pp"],
  ["BAMLC0A0CM","US IG credit spread","Credit","%"],["BAMLH0A0HYM2","US HY credit spread","Credit","%"],
  ["DX-Y.NYB","US Dollar Index","FX"],["EURUSD=X","EUR/USD","FX"],["JPY=X","USD/JPY","FX"],
  ["CNH=X","USD/CNH","FX"],["CL=F","WTI futures","Commodities","USD/bbl"],["BZ=F","Brent futures","Commodities","USD/bbl"],
  ["GC=F","Gold futures","Commodities","USD/oz"],["BTC-USD","Bitcoin","Digital assets","USD"],["ETH-USD","Ethereum","Digital assets","USD"]
];

function markets(series, asOf, sources) {
  return instruments.map(([symbol, name, group, unit = ""]) => {
    const row = series?.[symbol] ?? {};
    const latestDate = date(row.latest_date);
    const value = latestDate && latestDate <= asOf ? number(row.latest_value) : null;
    const history = new Map();
    for (const observation of list(row.observations)) {
      const day = date(observation?.date);
      const level = number(observation?.value);
      if (day && day <= latestDate && level !== null && value !== null) history.set(day, level);
    }
    if (value !== null) history.set(latestDate, value);
    const points = [...history].sort(([a], [b]) => a.localeCompare(b)).slice(-90);
    const previous = points.at(-2)?.[1];
    const rates = group === "Rates" || group === "Credit";
    return { symbol, name, group, unit, value, date: value === null ? "" : latestDate,
      change: previous == null || (!rates && previous === 0) ? null :
        (rates ? (value - previous) * 100 : (value / previous - 1) * 100),
      changeUnit: rates ? "bp" : "%", points,
      source: list(row.latest_source_ids).map(id => sources.get(id)).find(Boolean) ?? null };
  });
}

function sectors(rows) {
  return list(rows).filter(row => clean(row?.sector)).map(row => {
    const metrics = row.fundamental_metrics ?? {};
    const intervals = Object.fromEntries([1, 5, 20, 60].map(days => [days, {
      absolute: number(row[`return_${days}d_pct`]), relative: number(row[`relative_${days}d_pct`])
    }]));
    return { name: clean(row.sector), etf: ticker(row.etf), score: number(row.score), intervals,
      stance: clean(row.view), drivers: strings(row.major_drivers), risks: strings(row.risks),
      catalysts: strings(row.catalysts), outlook: clean(row.fundamental_outlook),
      revisions: clean(row.earnings_revisions), valuation: clean(row.forward_valuation),
      valuationContext: clean(row.valuation_context), relativePosition: clean(row.relative_position),
      revenueGrowth: number(metrics.revenue_growth_aggregate_pct),
      earningsGrowth: number(metrics.earnings_growth_aggregate_pct),
      operatingMargin: number(metrics.operating_margin_aggregate_pct) };
  });
}

function events(rows) {
  return list(rows).filter(row => clean(row?.event)).map(row => ({
    name: clean(row.event), implication: clean(row.why), day: date(row.date),
    time: time(row.timestamp ?? row.datetime ?? row.date), country: clean(row.country), type: clean(row.type),
    importance: clean(row.importance), status: ["confirmed","scheduled","tentative","unconfirmed"].includes(row.status) ? row.status : "",
    actual: number(row.actual), consensus: number(row.consensus), previous: number(row.previous),
    unit: clean(row.unit), ticker: ticker(row.ticker), timing: ["BMO","AMC"].includes(row.timing) ? row.timing : "",
    eps: number(row.eps_consensus), revenue: number(row.revenue_consensus), url: link(row.url),
    indicators: strings(row.indicators).slice(0, 8), source: clean(row.source), category: clean(row.category)
  }));
}

function topic(row) {
  const topics = strings(row.topics);
  const value = [clean(row.category), ...topics].join(" ").toLowerCase();
  const rules = [
    [/cyber|ransomware/, "Cybersecurity"], [/central bank|federal reserve|monetary policy/, "Central banks"],
    [/geopolitic|tariff|sanction/, "Geopolitics"], [/credit|bond spread|default/, "Credit markets"],
    [/oil|energy|natural gas/, "Energy"], [/\bai\b|tech|semiconductor/, "AI and technology"],
    [/inflation|economic|macro|growth/, "Macro"]
  ];
  return rules.find(([pattern]) => pattern.test(value))?.[1] ||
    (list(row.tickers).length ? "Corporate developments" : "General markets");
}

function headlines(rows, cutoff) {
  const seen = new Set();
  const titles = [];
  return list(rows).filter(row => row && clean(row.headline) && link(row.url) && time(row.published_at))
    .filter(row => !cutoff || (Date.parse(row.published_at) <= Date.parse(cutoff) &&
      Date.parse(row.published_at) >= Date.parse(cutoff) - 48 * 3600000))
    .sort((a,b) => (number(b.relevance) ?? 0) - (number(a.relevance) ?? 0) ||
      Date.parse(b.published_at) - Date.parse(a.published_at))
    .flatMap(row => {
      const url = link(row.url), title = clean(row.headline), key = title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
      if (seen.has(url) || seen.has(key)) return [];
      const words = new Set(key.split(/\s+/).filter(word => word.length >= 3));
      if (words.size >= 5 && titles.some(other => {
        const shared = [...words].filter(word => other.has(word)).length;
        return shared / (words.size + other.size - shared) >= .82;
      })) return [];
      seen.add(url); seen.add(key);
      titles.push(words);
      return [{ title, url, timestamp: time(row.published_at), category: topic(row),
        source: clean(row.source) || new URL(url).hostname, summary: clean(row.summary),
        implication: clean(row.market_implications), assets: [...new Set([...strings(row.assets), ...list(row.tickers).map(ticker).filter(Boolean)])].slice(0, 12),
        topics: strings(row.topics).slice(0, 8), sectors: strings(row.sectors).slice(0, 8),
        impact: number(row.impact) >= 0 && number(row.impact) <= 100 ? number(row.impact) : null,
        sentiment: ["positive","neutral","negative"].includes(row.sentiment) ? row.sentiment : "" }];
    }).slice(0, 80);
}

function ideas(data, sources) {
  return list(data.ideas).flatMap(idea => {
    const symbol = ticker(idea?.ticker);
    if (!symbol) return [];
    const rec = Object.hasOwn(data.investment_records ?? {}, symbol) ? data.investment_records[symbol] : null;
    const kind = idea.security_type === "ETF" ? "ETF" : "Equity";
    const bound = rec?.ticker === symbol && rec?.snapshot_id &&
      rec.snapshot_id === data.snapshot_id && idea.investment_record?.snapshot_id === rec.snapshot_id &&
      idea.investment_record?.ticker === symbol && idea.investment_record?.verdict === rec.verdict &&
      number(idea.investment_record?.base_target) === number(rec.base_target);
    const price = number(idea.price);
    const target = number(rec?.base_target);
    const stance = clean(rec?.verdict);
    const actionable = Boolean(bound && rec.actionable === true && rec.status === "RESEARCHED" &&
      ["BUY", "SELL"].includes(stance) && idea.stance === stance && price > 0 && target > 0 &&
      number(idea.base_target) === target &&
      ["bear_target","bull_target"].every(key => idea[key] == null || number(idea[key]) === number(rec[key])));
    return [{ symbol, name: clean(idea.name), kind, actionable, stance: actionable ? stance : "Research watch",
      thesis: clean(idea.thesis), catalyst: clean(idea.catalyst), risk: clean(idea.key_risk),
      horizon: clean(rec?.horizon), price: actionable ? price : null, target: actionable ? target : null,
      upside: actionable ? number(idea.base_return_pct) : null,
      bear: actionable ? number(rec.bear_target) : null, bull: actionable ? number(rec.bull_target) : null,
      currency: actionable && /^[A-Z]{3}$/.test(rec.currency ?? "") ? rec.currency : "",
      priceDate: actionable ? date(idea.price_date) : "",
      valuation: actionable ? clean(idea.valuation_assumptions) : "", fiscalYear: actionable ? clean(idea.fiscal_year) : "",
      invalidation: actionable ? clean(rec.invalidation) : "",
      sources: list(idea.source_ids).map(id => sources.get(id)).filter(Boolean).slice(0, 8) }];
  });
}

function coverage(data, sources) {
  const funnel = list(data.research_funnel).flatMap(row => {
    const symbol = ticker(row?.ticker);
    if (!symbol || !["NOT_RESEARCHED","TRIAGED_SELECTED","TRIAGED_NOT_SELECTED","TRIAGE_FAILED"].includes(row.triage_status)) return [];
    return [{ symbol, name: clean(row.company), sector: clean(row.sector), rank: number(row.screening_rank),
      status: row.triage_status === "NOT_RESEARCHED" ? "Not researched" :
        row.triage_status === "TRIAGED_SELECTED" ? "Selected for research" :
          row.triage_status === "TRIAGE_FAILED" ? "Research assessment unavailable" : "Screened",
      reason: clean(row.screening_reason), sources: list(row.source_ids).map(id => sources.get(id)).filter(Boolean).slice(0, 5) }];
  });
  const records = Object.entries(data.investment_records ?? {}).flatMap(([symbol, row]) => {
    if (!ticker(symbol) || row?.ticker !== symbol || row?.snapshot_id !== data.snapshot_id || !data.snapshot_id) return [];
    const researched = row.status === "RESEARCHED";
    const item = funnel.find(entry => entry.symbol === symbol);
    const quant = researched && row.actionable === true && number(row.base_target) !== null;
    const verdicts = ["BUY","SELL","HOLD / WATCH","HOLD","WATCH","NEUTRAL","AVOID / REDUCE","AVOID","REDUCE"];
    return [{ symbol, name: item?.name ?? "", sector: item?.sector ?? "", status: researched ? "Research record" : "Not researched",
      verdict: quant && verdicts.includes(row.verdict) ? row.verdict : "",
      base: quant ? number(row.base_target) : null, bear: quant ? number(row.bear_target) : null,
      bull: quant ? number(row.bull_target) : null, upside: quant ? number(row.base_return_pct) : null,
      targetDate: quant ? date(row.target_date) : "", quote: null }];
  }).sort((a,b) => Number(b.base !== null) - Number(a.base !== null) || a.symbol.localeCompare(b.symbol));
  const counts = data.research_funnel_counts ?? {};
  return { records, funnel, classified: number(data.universe_definitions?.classified_research_universe),
    eligible: number(data.universe_definitions?.screening_eligible_universe),
    shortlisted: number(counts.screened), jobs: number(counts.company_jobs),
    validated: number(counts.validated_recommendations), quantified: records.filter(row => row.base !== null).length };
}

// Structured ETF flow and market breadth tables. The exporter
// (scripts/export-investor-structured.py) reads the authoritative columns; this layer only
// re-validates and sanitizes what it is handed, so an unexpected key, an unproven zero or a
// value newer than the edition cutoff fails the export closed instead of reaching the site.
const FLOW_UNITS = Object.freeze({ flow: "USD", flowPctAum: "fractionOfAum", return: "percent",
  z: "z", price: "USD" });
const BREADTH_UNITS = Object.freeze({ percent: "percent", ratio: "ratio", count: "count", price: "USD" });
const FLOW_AVAILABILITY_FIELDS = Object.freeze(["flow1d", "flow5d", "flow20d", "flow60d",
  "flowPctAum1d", "flowPctAum20d", "flowPctAum60d", "z20", "z60", "return1dPct", "return20dPct",
  "price", "flowState", "signalState"]);
const FLOW_PROVENANCE_FIELDS = Object.freeze(["flows", "flowPctAum1d", "flowPctAum", "z", "returns",
  "price", "state", "signal", "source", "quality"]);
// Mirrored with scripts/export-investor-structured.py: a rolling metric is only verified when
// its own session window is present. A short window ships as an explicit unverified status.
const FLOW_WINDOWS = Object.freeze({
  flow20d: Object.freeze({ window: 20, minObs: 20 }), flow60d: Object.freeze({ window: 60, minObs: 60 }),
  z20: Object.freeze({ window: 20, minObs: 10 }), z60: Object.freeze({ window: 60, minObs: 30 })
});

const label = (value, limit = 160) => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().replace(/\s+/g, " ");
  return trimmed && !internal.test(trimmed) ? trimmed.slice(0, limit) : null;
};
const bounded = (value, field, min, max) => {
  if (value === null || value === undefined) return null;
  const parsed = number(value);
  if (parsed === null) throw new Error("Invalid public " + field);
  if ((min !== undefined && parsed < min) || (max !== undefined && parsed > max)) {
    throw new Error("Out-of-range public " + field);
  }
  return parsed;
};
const whole = (value, field, min = 0) => {
  const parsed = bounded(value, field, min);
  return parsed === null ? null : Math.round(parsed);
};
const boolean = value => (value === true ? true : value === false ? false : null);

function flowTableRow(row, headlineDate) {
  const symbol = ticker(row?.ticker);
  if (!symbol) return null;
  const observed = date(row?.observationDate);
  if (!observed || observed > headlineDate) throw new Error("Invalid public flow row observation date");
  const projected = {
    ticker: symbol, name: label(row.name), segment: label(row.segment),
    observationDate: observed, stale: observed < headlineDate,
    flow1d: bounded(row.flow1d, "flow1d"), flow5d: bounded(row.flow5d, "flow5d"),
    flow20d: bounded(row.flow20d, "flow20d"), flow60d: bounded(row.flow60d, "flow60d"),
    flowPctAum1d: bounded(row.flowPctAum1d, "flowPctAum1d", -2, 2),
    flowPctAum20d: bounded(row.flowPctAum20d, "flowPctAum20d", -2, 2),
    flowPctAum60d: bounded(row.flowPctAum60d, "flowPctAum60d", -2, 2),
    z20: bounded(row.z20, "z20", -10, 10), z60: bounded(row.z60, "z60", -10, 10),
    return1dPct: bounded(row.return1dPct, "return1dPct", -100, 100),
    return20dPct: bounded(row.return20dPct, "return20dPct", -100, 100),
    price: bounded(row.price, "price", 0), priceChangePct: bounded(row.priceChangePct, "priceChangePct", -100, 100),
    flowState: label(row.flowState), signalState: label(row.signalState),
    interpretation: label(row.interpretation, 240),
    source: label(row.source), flowMethod: label(row.flowMethod, 60),
    zeroFlowReason: row.zeroFlowReason === "NO_CREATION_REDEMPTION" ? "NO_CREATION_REDEMPTION" : null,
    dataQualityScore: bounded(row.dataQualityScore, "dataQualityScore", 0, 100),
    flowValid: boolean(row.flowValid)
  };
  projected.availability = Object.fromEntries(FLOW_AVAILABILITY_FIELDS.map(field =>
    [field, projected[field] !== null]));
  if (projected.flow1d === 0 && projected.zeroFlowReason === null) {
    throw new Error("A zero flow is not provable for " + symbol);
  }
  // Rolling-window completeness: the count and the flags must agree, and a short window is
  // published as explicitly unverified rather than as a silent partial calculation.
  const observedSessions = whole(row.observedSessions, "observedSessions", 1);
  if (observedSessions === null) {
    throw new Error("Missing public flow observation count: " + symbol);
  }
  const windowComplete = Object.fromEntries(Object.keys(FLOW_WINDOWS).map(key =>
    [key, row.windowComplete?.[key] === true]));
  for (const [key, requirement] of Object.entries(FLOW_WINDOWS)) {
    if (windowComplete[key] !== (observedSessions >= requirement.minObs)) {
      throw new Error("Public flow window completeness disagrees with the observation count: " + symbol);
    }
  }
  const calculationStatus = Object.values(windowComplete).every(Boolean)
    ? "COMPLETE" : "UNVERIFIED_SHORT_WINDOW";
  if (row.calculationStatus !== calculationStatus) {
    throw new Error("Public flow calculation status disagrees with its window: " + symbol);
  }
  projected.observedSessions = observedSessions;
  projected.windowComplete = windowComplete;
  projected.calculationStatus = calculationStatus;
  return projected;
}

export function structuredFlowsTable(table) {
  if (table === null || table === undefined) return null;
  if (typeof table !== "object") throw new Error("Invalid public flowsTable");
  const headline = date(table.observationDate);
  if (!headline) throw new Error("Invalid public flowsTable observation date");
  const rows = list(table.rows).map(row => flowTableRow(row, headline)).filter(Boolean)
    .sort((left, right) => left.ticker.localeCompare(right.ticker));
  if (!rows.length || rows.length > 400) throw new Error("Invalid public flowsTable row count");
  if (new Set(rows.map(row => row.ticker)).size !== rows.length) throw new Error("Duplicate public flow ticker");
  const coverage = table.coverage ?? {};
  const withData = rows.filter(row => !row.stale).length;
  const published = new Set(rows.map(row => row.ticker));
  // Unsupported = a master ticker with no flow-feature support. It is published as a named
  // gap, never dropped and never confused with a stale row.
  const unsupported = list(coverage.unsupportedTickers).map(value => ticker(value)).filter(Boolean);
  if (unsupported.length !== new Set(unsupported).size) throw new Error("Duplicate unsupported ticker");
  if (unsupported.join("|") !== [...unsupported].sort().join("|")) {
    throw new Error("Unsupported tickers are not in deterministic order");
  }
  if (unsupported.some(symbol => published.has(symbol))) {
    throw new Error("Unsupported ticker overlaps the published rows");
  }
  const master = whole(coverage.tickersMaster, "tickersMaster", rows.length);
  if (master === null) throw new Error("Missing public master ticker count");
  const supported = whole(coverage.tickersSupported, "tickersSupported", rows.length) ?? rows.length;
  if (supported !== rows.length) throw new Error("Coverage supported count disagrees with the rows");
  if (master !== supported + unsupported.length) {
    throw new Error("Coverage does not reconcile: master != supported + unsupported");
  }
  const current = whole(coverage.tickersCurrent, "tickersCurrent") ?? withData;
  const staleCount = whole(coverage.tickersStale, "tickersStale") ?? rows.length - withData;
  if (current !== withData || staleCount !== rows.length - withData) {
    throw new Error("Coverage current or stale count disagrees with the rows");
  }
  const requested = whole(coverage.tickersRequested, "tickersRequested") ?? supported;
  if (requested !== supported) throw new Error("Coverage requested count disagrees with the supported count");
  const reconciliation = coverage.reconciliation ?? {};
  if (reconciliation.status !== "RECONCILED" || reconciliation.master !== master
    || reconciliation.supported !== supported || reconciliation.current !== current
    || reconciliation.stale !== staleCount || reconciliation.unsupported !== unsupported.length) {
    throw new Error("Coverage reconciliation block disagrees with the counts");
  }
  const unverified = rows.filter(row => row.calculationStatus !== "COMPLETE").map(row => row.ticker);
  const reportedUnverified = list(table.windowCompleteness?.unverifiedTickers)
    .map(value => ticker(value)).filter(Boolean);
  if (reportedUnverified.join("|") !== unverified.join("|")) {
    throw new Error("Window completeness disagrees with the rows");
  }
  const omitted = list(table.omittedFields).flatMap(row => {
    const field = label(row?.field, 40), reason = label(row?.reason, 300);
    return field && reason ? [{ field, reason }] : [];
  });
  return {
    observationDate: headline,
    retrievedAt: time(table.retrievedAt) || null,
    coverage: { tickersMaster: master, tickersSupported: supported, tickersRequested: requested,
      tickersCurrent: current, tickersWithData: withData, tickersPublished: rows.length,
      tickersStale: staleCount, tickersUnsupported: unsupported.length, unsupportedTickers: unsupported,
      signalLayerTickers: whole(coverage.signalLayerTickers, "signalLayerTickers")
        ?? rows.filter(row => row.signalState !== null).length,
      staleTickers: rows.filter(row => row.stale).map(row => row.ticker),
      reconciliation: { master, supported, current, stale: staleCount, unsupported: unsupported.length,
        status: "RECONCILED" },
      status: requested === withData ? "COMPLETE" : `PARTIAL_${withData}_OF_${requested}` },
    windowCompleteness: {
      requirements: Object.fromEntries(Object.entries(FLOW_WINDOWS).map(([key, spec]) =>
        [key, { window: spec.window, minObs: spec.minObs }])),
      unverifiedTickers: unverified,
      status: unverified.length ? `PARTIAL_${unverified.length}_OF_${rows.length}` : "COMPLETE"
    },
    units: { ...FLOW_UNITS },
    zMethod: { z20: label(table.zMethod?.z20, 200), z60: label(table.zMethod?.z60, 200) },
    provenance: Object.fromEntries(FLOW_PROVENANCE_FIELDS
      .flatMap(key => { const value = label(table.provenance?.[key], 300); return value ? [[key, value]] : []; })),
    omittedFields: omitted.slice(0, 10),
    rows
  };
}

export function structuredBreadthTable(table) {
  if (table === null || table === undefined) return null;
  if (typeof table !== "object") throw new Error("Invalid public breadthTable");
  const observed = date(table.observationDate);
  if (!observed) throw new Error("Invalid public breadthTable observation date");
  const universe = table.universe ?? {}, advance = table.advanceDecline ?? {};
  const highs = table.highsLows ?? {}, participation = table.movingAverageParticipation ?? {};
  const index = table.index ?? {}, changes = table.changes ?? {}, divergence = table.divergence ?? {};
  const advancers = whole(advance.advancers, "advancers");
  const decliners = whole(advance.decliners, "decliners");
  const priceRows = whole(universe.priceRows, "priceRows");
  const ratio = bounded(advance.advanceDeclineRatio, "advanceDeclineRatio", 0);
  if (advancers !== null && decliners !== null && priceRows !== null && advancers + decliners > priceRows) {
    throw new Error("Advancers plus decliners exceed the priced universe");
  }
  if (ratio !== null && advancers !== null && decliners) {
    if (Math.abs(ratio - advancers / decliners) >= 0.002) {
      throw new Error("The advance/decline ratio disagrees with its counts");
    }
  }
  const sectorObserved = date(table.sectorBreadthObservationDate);
  const sectorStatus = table.sectorBreadthStatus === "STALE" ? "STALE"
    : table.sectorBreadthStatus === "AVAILABLE_NOT_PUBLISHED" ? "AVAILABLE_NOT_PUBLISHED" : "UNAVAILABLE";
  if (sectorStatus === "STALE" && !sectorObserved) {
    throw new Error("Sector breadth status has no observation date");
  }
  const history = list(table.history).flatMap(point => {
    const day = date(point?.date);
    return day && day <= observed ? [{ date: day,
      advanceDeclineRatio: bounded(point.advanceDeclineRatio, "history ratio", 0),
      pctAbove50d: bounded(point.pctAbove50d, "history pctAbove50d", 0, 100),
      pctAbove200d: bounded(point.pctAbove200d, "history pctAbove200d", 0, 100),
      pctPositive20d: bounded(point.pctPositive20d, "history pctPositive20d", 0, 100) }] : [];
  }).sort((left, right) => left.date.localeCompare(right.date)).slice(-40);
  const projected = {
    observationDate: observed,
    retrievedAt: time(table.retrievedAt) || null,
    universe: { constituents: whole(universe.constituents, "constituents"),
      priceRows, coveragePct: bounded(universe.coveragePct, "coveragePct", 0, 100),
      indicatorRows50: whole(universe.indicatorRows50, "indicatorRows50"),
      indicatorRows200: whole(universe.indicatorRows200, "indicatorRows200"),
      indicatorRows20: whole(universe.indicatorRows20, "indicatorRows20"),
      indicatorCoveragePct: bounded(universe.indicatorCoveragePct, "indicatorCoveragePct", 0, 100),
      indicatorRows52wHigh: whole(universe.indicatorRows52wHigh, "indicatorRows52wHigh"),
      indicatorRows52wLow: whole(universe.indicatorRows52wLow, "indicatorRows52wLow") },
    advanceDecline: { advancers, decliners, advanceDeclineRatio: ratio, unit: "ratio",
      note: label(advance.note, 160) },
    highsLows: { newHighs: whole(highs.newHighs, "newHighs"), newLows: whole(highs.newLows, "newLows"),
      pctNewHighs: bounded(highs.pctNewHighs, "pctNewHighs", 0, 100),
      pctNewLows: bounded(highs.pctNewLows, "pctNewLows", 0, 100) },
    movingAverageParticipation: { pctAbove50d: bounded(participation.pctAbove50d, "pctAbove50d", 0, 100),
      pctAbove200d: bounded(participation.pctAbove200d, "pctAbove200d", 0, 100),
      above50: whole(participation.above50, "above50"), above200: whole(participation.above200, "above200"),
      pctPositive20d: bounded(participation.pctPositive20d, "pctPositive20d", 0, 100),
      positive20d: whole(participation.positive20d, "positive20d"),
      // These two indicators are not in the source schema; they can never carry a number.
      pctAbove20dma: null, unit: "percent" },
    index: { spxClose: bounded(index.spxClose, "spxClose", 0),
      spxReturn20dPct: bounded(index.spxReturn20dPct, "spxReturn20dPct", -100, 100) },
    changes: { breadth50dChange5d: bounded(changes.breadth50dChange5d, "breadth50dChange5d", -100, 100),
      breadth50dChange20d: bounded(changes.breadth50dChange20d, "breadth50dChange20d", -100, 100),
      breadth200dChange5d: bounded(changes.breadth200dChange5d, "breadth200dChange5d", -100, 100),
      breadth200dChange20d: bounded(changes.breadth200dChange20d, "breadth200dChange20d", -100, 100) },
    divergence: { priceBreadthDivergence: bounded(divergence.priceBreadthDivergence, "priceBreadthDivergence", -100, 100),
      standardizedDivergence: bounded(divergence.standardizedDivergence, "standardizedDivergence", -10, 10),
      negativeDivergence: boolean(divergence.negativeDivergence),
      bullishDivergence: boolean(divergence.bullishDivergence),
      bearishDivergence: boolean(divergence.bearishDivergence) },
    breadthScore: null, sectorBreadth: null,
    sectorBreadthStatus: sectorStatus, sectorBreadthObservationDate: sectorObserved || null,
    units: { ...BREADTH_UNITS },
    provenance: { table: label(table.provenance?.table, 120), rowKey: label(table.provenance?.rowKey, 200),
      calendar: label(table.provenance?.calendar, 300) },
    availability: {
      constituents: whole(universe.constituents, "constituents") !== null,
      advancers: advancers !== null, decliners: decliners !== null, advanceDeclineRatio: ratio !== null,
      newHighs: whole(highs.newHighs, "newHighs") !== null, newLows: whole(highs.newLows, "newLows") !== null,
      pctAbove50d: bounded(participation.pctAbove50d, "pctAbove50d", 0, 100) !== null,
      pctAbove200d: bounded(participation.pctAbove200d, "pctAbove200d", 0, 100) !== null,
      pctPositive20d: bounded(participation.pctPositive20d, "pctPositive20d", 0, 100) !== null,
      pctAbove20dma: false, breadthScore: false, sectorBreadth: false
    },
    history
  };
  return projected;
}

export function mergeStructured(current, payload) {
  if (payload === null || payload === undefined) {
    return { ...(current ?? {}), flowsTable: null, breadthTable: null };
  }
  if (typeof payload !== "object" || payload.version !== 1) throw new Error("Unsupported structured table payload");
  // A table observed after the edition cutoff would present data the edition cannot carry.
  // This runs before projection so the date refusal wins over any downstream inconsistency.
  const asOf = date(current?.asOf);
  for (const [name, raw] of [["flowsTable", payload.flowsTable], ["breadthTable", payload.breadthTable]]) {
    const observed = date(raw?.observationDate);
    if (observed && asOf && observed > asOf) {
      throw new Error("Public " + name + " is newer than the edition market cutoff");
    }
  }
  const merged = { ...current, flowsTable: structuredFlowsTable(payload.flowsTable),
    breadthTable: structuredBreadthTable(payload.breadthTable) };
  if ((merged.flowsTable === null) !== (merged.breadthTable === null)) {
    throw new Error("Public structured tables are incomplete");
  }
  return merged;
}

export function mergeNative(current, native) {
  const asOf = time(native?.as_of);
  if (native?.version !== 1 || !asOf || !Array.isArray(native.headlines) || !Array.isArray(native.events)) {
    throw new Error("Unsupported native investor snapshot");
  }
  const combined = events(native.events).filter(row => row.time || row.day)
    .filter(row => row.type !== "Earnings" || (row.status === "confirmed" && row.url && row.ticker));
  const seen = new Set();
  const deduplicated = [...combined, ...current.events].filter(row => {
    if (!row.time && !row.day) return true;
    const key = [row.name.toLowerCase(), row.time || row.day].join("|");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const quotes = new Map();
  if (native.research_as_of === current.asOf && current.asOf) {
    for (const row of list(native.quotes)) {
      if (ticker(row.ticker) && date(row.date) && row.date <= current.asOf && row.close > 0 && number(row.close) !== null) {
        quotes.set(row.ticker, { date: row.date, close: row.close });
      }
    }
  }
  return { ...current, nativeAsOf: asOf, news: headlines([...native.headlines], asOf),
    events: deduplicated, earningsAvailable: combined.some(row => row.type === "Earnings"),
    research: { ...current.research, records: current.research.records.map(row => ({ ...row, quote: quotes.get(row.symbol) ?? null })) } };
}

export function project(data, publication = {}) {
  const dates = data.ai_meta?.source_dates ?? {};
  const asOf = date(dates.latest_equity_date) || date(dates.as_of) || date(publication.source_timestamps?.equity);
  const reportDate = time(data.ai_meta?.generated_at) || time(publication.published_at);
  // D3: the publication instant is a separate clock. It is never the edition identity,
  // it is never back-filled from reportDate, and a staged (not yet published) release
  // emits null because no publication instant exists yet.
  const publishedAt = publication.staged === true ? null : time(publication.published_at) || null;
  const risks = data.risk_bands ?? {};
  const sources = new Map(list(data.sources).filter(row => row?.status === "ok" && link(row.url))
    .map(row => [row.id ?? row.url, { url: link(row.url), name: clean(row.publisher) || new URL(link(row.url)).hostname }]));
  return { reportDate, publishedAt, asOf, stale: /STALE|ROLLBACK|ROLLED_BACK/i.test(publication.status ?? "") || Boolean(publication.stale),
    session: clean(dates.market_session), flowsDate: date(dates.flows_date), breadthDate: date(dates.breadth_date),
    regime: clean(data.market_view), brief: strings(data.executive_summary),
    macro: strings(data.macro_analysis), outlook: strings(data.multi_asset),
    markets: markets(data.macro_source_snapshot?.series, date(dates.latest_macro_date) || asOf, sources),
    sectors: sectors(data.sectors), flows: strings(data.flows_breadth), positioning: strings(data.positioning),
    news: headlines(data.headlines), ideas: ideas(data, sources), research: coverage(data, sources), nativeAsOf: "", earningsAvailable: false,
    watchlist: list(data.watchlist).map(row => ticker(row?.ticker)).filter(Boolean),
    risks: strings(data.risks), riskBands: risks.not_a_directional_forecast === true && risks.forecast_lifecycle === "PROSPECTIVE"
      ? { annual: number(risks.annualized_volatility_pct), fiveDay: number(risks.five_session_one_sigma_pct) } : null,
    events: events(data.catalysts), scenarioReason: data.scenarios?.status === "UNAVAILABLE" ? clean(data.scenarios.reason) : "",
    scenarios: data.scenarios?.status === "VALIDATED" ? list(data.scenarios.cases).filter(row => row && ["bull","base","bear"].includes(row.case))
      .map(row => ({ name: row.case, assumptions: strings(row.assumptions), risks: strings(row.risks) })) : [],
    sources: [...new Map([...sources.values()].map(source => [source.url, source])).values()],
    // Structured tables are supplied by scripts/export-investor-structured.py through
    // mergeStructured(). An edition without that export keeps both fields null, and the
    // dashboard renders them as unavailable rather than as zeros.
    flowsTable: null, breadthTable: null
  };
}

export function releasePath(value) {
  return typeof value === "string" && /^releases\/release-\d{8}T\d{6,12}Z\/report-data\.json$/.test(value) ? value : "";
}

export function committedReleaseSource(repo) {
  const git = (...args) => execFileSync("git", args, { cwd: repo, windowsHide: true });
  const revision = git("rev-parse", "HEAD").toString("ascii").trim();
  const files = git("ls-tree", "-r", "--name-only", "-z", revision, "--", "data/")
    .toString("utf8").split("\0").filter(Boolean).map(name => name.slice("data/".length));
  const readPath = name => git("cat-file", "blob", `${revision}:${name}`);
  return { files, readPath, read: name => readPath(`data/${name}`) };
}

export function buildData(dataDir, source, stagedDir) {
  const readBytes = source?.read ?? (name => fs.readFileSync(path.join(dataDir, name)));
  const read = name => JSON.parse(readBytes(name));
  const pointer = read("current-release.json");
  const selected = pointer.schema === "aegis-release-pointer-v1" && releasePath(pointer.data);
  if (!selected || pointer.report !== selected.replace(/report-data\.json$/, "latest-report.md") ||
      pointer.manifest !== selected.replace(/report-data\.json$/, "release_manifest.json")) {
    throw new Error("No supported canonical release pointer");
  }
  function readRelease(file, reader = readBytes, status = "PUBLISHED") {
    const directory = path.posix.dirname(file);
    const manifest = `${directory}/release_manifest.json`;
    const release = JSON.parse(reader(manifest));
    if (release.status !== status || release.qc_status !== "PASS") throw new Error("Invalid approved research manifest");
    const hash = content => createHash("sha256").update(content).digest("hex");
    function verifiedAsset(name) {
      const content = reader(`${directory}/${name}`);
      const expected = release.files?.[name]?.sha256;
      if (hash(content) !== expected) throw new Error("Canonical report integrity check failed");
      return content;
    }
    verifiedAsset("latest-report.md");
    return { report: JSON.parse(verifiedAsset("report-data.json")), release };
  }
  const selectedRelease = readRelease(selected);
  const next = stagedDir ? readRelease("stage/report-data.json",
    name => fs.readFileSync(path.join(stagedDir, path.posix.basename(name))), "STAGED") : selectedRelease;
  if (stagedDir && next.release.release_id !== path.basename(stagedDir)) throw new Error("Staged release ID mismatch");
  const current = project(next.report, stagedDir
    ? { ...next.release, published_at: next.release.created_at, staged: true }
    : { ...next.release, ...pointer });
  const files = source?.files ?? fs.readdirSync(path.join(dataDir, "releases"), { recursive: true })
    .map(name => "releases/" + name.split(path.sep).join("/"));
  const available = new Set(files);
  const archive = files.filter(releasePath).flatMap(file => {
    if (!stagedDir && file === selected) return [];
    const manifest = file.replace(/report-data\.json$/, "release_manifest.json");
    if (!available.has(manifest)) return [];
    const { report: content, release } = readRelease(file);
    const report = project(content, release);
    return report.reportDate ? [{ date: report.reportDate, publishedAt: report.publishedAt, asOf: report.asOf,
      regime: report.regime, brief: report.brief, macro: report.macro, outlook: report.outlook, risks: report.risks }] : [];
  }).sort(byEdition);
  assertPublicBundle({ version: 1, current, archive });
  return { version: 1, current, archive };
}
