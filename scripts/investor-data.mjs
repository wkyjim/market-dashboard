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
  "riskBands", "events", "scenarioReason", "scenarios", "sources", "reportPath"
]);
export const PUBLIC_ARCHIVE_FIELDS = Object.freeze([
  "date", "publishedAt", "asOf", "regime", "brief", "macro", "outlook", "risks", "reportPath"
]);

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
    sources: [...new Map([...sources.values()].map(source => [source.url, source])).values()]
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
