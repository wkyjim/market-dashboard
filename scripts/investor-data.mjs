import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

// Only investor-facing fields are projected. Narrative is authored by the Report Agent.
const internal = /\b(?:snapshot[_ -]id|run[_ -]id|sha[_ -]?256|manifest|debug|token[_ -]usage|(?:prompt|completion|total)[_ -]tokens|(?:cost|elapsed)[_ -](?:usd|s)|kanban|qc (?:log|fail|gate)|validation log|model routing|provider diagnostics|connection string|api[_ -]key|password|data audit|report-data\.json|research_funnel|sql query)\b|[a-z]:[\\/]|\/(?:workspace|home|tmp|mnt)\/|\b[\da-f]{32,}\b|release-\d{8}T\d+Z|(?:https?|postgres(?:ql)?):\/\//i;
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
    importance: clean(row.importance), status: ["confirmed","tentative","unconfirmed"].includes(row.status) ? row.status : "",
    actual: number(row.actual), consensus: number(row.consensus), previous: number(row.previous),
    unit: clean(row.unit), ticker: ticker(row.ticker), timing: ["BMO","AMC"].includes(row.timing) ? row.timing : "",
    eps: number(row.eps_consensus), revenue: number(row.revenue_consensus), url: link(row.url)
  }));
}

function headlines(rows) {
  const seen = new Set();
  return list(rows).filter(row => row && clean(row.headline) && link(row.url) && time(row.published_at))
    .sort((a,b) => (number(b.relevance) ?? 0) - (number(a.relevance) ?? 0) ||
      Date.parse(b.published_at) - Date.parse(a.published_at))
    .flatMap(row => {
      const url = link(row.url), title = clean(row.headline), key = title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
      if (seen.has(url) || seen.has(key)) return [];
      seen.add(url); seen.add(key);
      return [{ title, url, timestamp: time(row.published_at), category: clean(row.category),
        source: clean(row.source) || new URL(url).hostname, summary: clean(row.summary),
        implication: clean(row.market_implications), assets: strings(row.assets) }];
    });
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
      number(idea.base_target) === target);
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

export function project(data, publication = {}) {
  const dates = data.ai_meta?.source_dates ?? {};
  const asOf = date(dates.latest_equity_date) || date(dates.as_of) || date(publication.source_timestamps?.equity);
  const reportDate = time(data.ai_meta?.generated_at) || time(publication.published_at);
  const risks = data.risk_bands ?? {};
  const sources = new Map(list(data.sources).filter(row => row?.status === "ok" && link(row.url))
    .map(row => [row.id ?? row.url, { url: link(row.url), name: clean(row.publisher) || new URL(link(row.url)).hostname }]));
  return { reportDate, asOf, stale: /STALE|ROLLBACK|ROLLED_BACK/i.test(publication.status ?? "") || Boolean(publication.stale),
    session: clean(dates.market_session), flowsDate: date(dates.flows_date), breadthDate: date(dates.breadth_date),
    regime: clean(data.market_view), brief: strings(data.executive_summary),
    macro: strings(data.macro_analysis), outlook: strings(data.multi_asset),
    markets: markets(data.macro_source_snapshot?.series, date(dates.latest_macro_date) || asOf, sources),
    sectors: sectors(data.sectors), flows: strings(data.flows_breadth), positioning: strings(data.positioning),
    news: headlines(data.headlines), ideas: ideas(data, sources),
    watchlist: list(data.watchlist).map(row => ticker(row?.ticker)).filter(Boolean),
    risks: strings(data.risks), riskBands: risks.not_a_directional_forecast === true && risks.forecast_lifecycle === "PROSPECTIVE"
      ? { annual: number(risks.annualized_volatility_pct), fiveDay: number(risks.five_session_one_sigma_pct) } : null,
    events: events(data.catalysts), scenarioReason: data.scenarios?.status === "UNAVAILABLE" ? clean(data.scenarios.reason) : "",
    scenarios: data.scenarios?.status === "VALIDATED" ? list(data.scenarios.cases).filter(row => row && ["bull","base","bear"].includes(row.case))
      .map(row => ({ name: row.case, assumptions: strings(row.assumptions), risks: strings(row.risks) })) : [],
    sources: [...new Map([...sources.values()].map(source => [source.url, source])).values()]
  };
}

export function releasePath(value) {
  return typeof value === "string" && /^releases\/release-\d{8}T\d{6,12}Z\/report-data\.json$/.test(value) ? value : "";
}

export function buildData(dataDir) {
  const read = name => JSON.parse(fs.readFileSync(path.join(dataDir, name), "utf8"));
  const pointer = read("current-release.json");
  const selected = pointer.schema === "aegis-release-pointer-v1" && releasePath(pointer.data);
  if (!selected) throw new Error("No supported canonical release pointer");
  function readPublished(file) {
    const manifest = file.replace(/report-data\.json$/, "release_manifest.json");
    const release = read(manifest);
    if (release.status !== "PUBLISHED" || release.qc_status !== "PASS") throw new Error("Invalid published research manifest");
    const report = fs.readFileSync(path.join(dataDir, file));
    const hash = content => createHash("sha256").update(content).digest("hex");
    const expected = release.files?.["report-data.json"]?.sha256;
    // Git for Windows can check out a signed LF artifact with CRLF line endings.
    const normalized = process.platform === "win32" ? report.toString("utf8").replace(/\r\n/g, "\n") : report;
    if (hash(report) !== expected && hash(normalized) !== expected) throw new Error("Canonical report integrity check failed");
    return { report: JSON.parse(report), release };
  }
  const selectedRelease = readPublished(selected);
  const current = project(selectedRelease.report, { ...selectedRelease.release, ...pointer });
  const files = fs.readdirSync(path.join(dataDir, "releases")).sort().reverse();
  const archive = files.flatMap(folder => {
    const file = releasePath(`releases/${folder}/report-data.json`);
    if (!file || file === selected || !fs.existsSync(path.join(dataDir, file))) return [];
    const manifest = file.replace(/report-data\.json$/, "release_manifest.json");
    if (!fs.existsSync(path.join(dataDir, manifest))) return [];
    const { report: content, release } = readPublished(file);
    const report = project(content, release);
    return report.reportDate ? [{ date: report.reportDate, asOf: report.asOf, regime: report.regime,
      brief: report.brief, macro: report.macro, outlook: report.outlook, risks: report.risks }] : [];
  }).sort((a,b) => b.date.localeCompare(a.date));
  return { version: 1, current, archive };
}
