const escape = value => String(value ?? "").replace(/[&<>"']/g, char =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const text = (value, fallback = "Unavailable") => escape(value || fallback);
const fmt = (value, digits = 2) => Number.isFinite(value)
  ? new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(value) : "—";
const direction = n => n > 0 ? "pos" : n < 0 ? "neg" : "";
// Legacy gateway payloads labelled curve spreads with a two-letter unit token or a
// spelled-out wording. Spreads are quoted in %; normalise at merge and render time
// so a stale payload can never surface the legacy label.
const LEGACY_SPREAD_UNIT = /^(?:p{2}|percentage\s+points?)$/i;
const unitLabel = unit => LEGACY_SPREAD_UNIT.test(String(unit ?? "").trim()) ? "%" : (unit ?? "");
const move = (n, unit = "%") => {
  const suffix = unitLabel(unit);
  return Number.isFinite(n)
    ? `<span class="${direction(n)}">${n > 0 ? "+" : ""}${fmt(n)}${suffix === "%" ? suffix : " " + escape(suffix)}</span>` : "—";
};
const list = rows => rows?.length ? `<ul class="text-list">${rows.map(row => `<li>${escape(row)}</li>`).join("")}</ul>` : empty();
const empty = (message = "No published data available.") => `<p class="empty">${escape(message)}</p>`;
// Structured tables print N/A for a missing value. They never print 0, "-" or an
// estimate: a null in the public JSON stays visibly absent here.
const NA = '<span class="fine">N/A</span>';
const fixed = (value, digits = 2) => Number.isFinite(value)
  ? new Intl.NumberFormat("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value) : NA;
const usd = value => Number.isFinite(value) ? "$" + fixed(value) : NA;
const signedPercent = value => Number.isFinite(value)
  ? `<span class="${direction(value)}">${value > 0 ? "+" : ""}${fixed(value)}%</span>` : NA;
const signedZ = value => Number.isFinite(value)
  ? `<span class="${direction(value)}">${value > 0 ? "+" : ""}${fixed(value)}</span>` : NA;
const wholeNumber = value => Number.isFinite(value)
  ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value) : NA;
const fraction = value => Number.isFinite(value) ? fixed(value, 4) : NA;
const section = (title, contents, extra = "") => `<section class="section"><div class="section-head"><h2>${escape(title)}</h2>${extra}</div>${contents}</section>`;
const details = (title, contents, id = "") => `<details${id ? ' id="' + id + '"' : ""}><summary>${escape(title)}</summary>${contents}</details>`;
const head = (title, description) => `<h1>${escape(title)}</h1><p class="muted">${escape(description)}</p>`;
const safeHref = value => typeof value === "string" && /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(?:\/|$)/i.test(value) ? escape(value) : "";
const link = (url, label) => safeHref(url) ? `<a href="${safeHref(url)}" rel="noreferrer">${escape(label)}</a>` : escape(label);
const option = (value, label = value, selected = "") => `<option value="${escape(value)}"${String(value) === String(selected) ? " selected" : ""}>${escape(label)}</option>`;
const $ = selector => document.querySelector(selector);
const nav = { overview: "Overview", news: "News & Catalysts", markets: "Global Markets",
  sectors: "Sectors & Flows", opportunities: "Opportunities", risk: "Risk Monitor",
  calendar: "Calendar", equity: "Equity Research", archive: "Research Archive" };
const aliases = { "cross-asset": "markets", "short-positioning": "risk", report: "overview", explorer: "equity" };
const state = { group: "", symbol: "^GSPC", chartWindow: "max", ma: [20, 50],
  equitySymbol: "", equityWindow: "max", equityMa: [20, 50],
  sectorPeriod: "20", sector: "",
  ideaFilter: "", opportunityView: "published", newsFilter: "", newsQuery: "", timezone: "Asia/Hong_Kong",
  window: "week", eventType: "", importance: "", symbolFilter: "", sort: {} };
let payload;
let loaded = false;
let baseMarkets = [];
let universeRefreshError = "";
const UNIVERSE_GATEWAY = "https://markets.138.2.69.165.sslip.io/markets-snapshot";
const HISTORY_GATEWAY = UNIVERSE_GATEWAY.replace(/\/markets-snapshot$/, "/markets-history");
const EQUITY_HISTORY_GATEWAY = UNIVERSE_GATEWAY.replace(/\/markets-snapshot$/, "/equities-history");
const SECTORS_ROTATION_GATEWAY = UNIVERSE_GATEWAY.replace(/\/markets-snapshot$/, "/sectors-rotation");
const BREADTH_GATEWAY = UNIVERSE_GATEWAY.replace(/\/markets-snapshot$/, "/breadth");
const ETF_FLOWS_GATEWAY = UNIVERSE_GATEWAY.replace(/\/markets-snapshot$/, "/etf-flows");
const POSITIONING_GATEWAY = UNIVERSE_GATEWAY.replace(/\/markets-snapshot$/, "/positioning");
const SHORT_ANALYTICS_GATEWAY = UNIVERSE_GATEWAY.replace(/\/markets-snapshot$/, "/short-analytics/latest");
let sectorsRotationLive = null;
let breadthLive = null;
let etfFlowsLive = null;
let positioningLive = null;
let sectorsFlowsFetchedAt = 0;
let sectorsFlowsInFlight = null;
let positioningFetchedAt = 0;
let positioningInFlight = null;
const UNIVERSE_SNAPSHOT = "assets/universe-markets.json";
const UNIVERSE_REFRESH_MS = 15 * 60 * 1000;
// Phase 2D interactive chart: market-chart.js exposes a global namespace so the
// page still loads without a build step; lightweight-charts is vendored under assets/vendor.
// Re-resolve it at render/activation time as well: the classic script installs
// `AegisMarketChart` on globalThis, and a module that evaluates before it (or a
// script that arrives late) must not stay stuck on a permanent undefined.
let marketChart = globalThis.AegisMarketChart;
const resolveMarketChart = () => (marketChart = marketChart || globalThis.AegisMarketChart);
let chartController = null;
let equityChartController = null;
const historyCache = new Map();
const equityHistoryCache = new Map();
const publicMarkdown = "data/public-market-report.md";

function localDay(instant, zone) {
  const parts = new Intl.DateTimeFormat("en", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" })
    .formatToParts(instant);
  const value = type => parts.find(part => part.type === type).value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}

function shiftDay(day, delta) {
  const instant = new Date(day + "T00:00:00Z");
  instant.setUTCDate(instant.getUTCDate() + delta);
  return instant.toISOString().slice(0, 10);
}

function calendarBounds(today, range) {
  const fromMonday = (new Date(today + "T00:00:00Z").getUTCDay() + 6) % 7;
  if (range === "today") return [today, today];
  if (range === "tomorrow") return [shiftDay(today, 1), shiftDay(today, 1)];
  if (range === "week") return [shiftDay(today, -fromMonday), shiftDay(today, 6 - fromMonday)];
  if (range === "next") return [shiftDay(today, 7 - fromMonday), shiftDay(today, 13 - fromMonday)];
  if (range === "calendarMonth") {
    const first = today.slice(0, 7) + "-01";
    const end = new Date(first + "T00:00:00Z");
    end.setUTCMonth(end.getUTCMonth() + 1, 0);
    return [first, end.toISOString().slice(0, 10)];
  }
  return [today, shiftDay(today, 29)];
}

function dateTime(value, zone = "Asia/Hong_Kong") {
  return value ? new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: zone })
    .format(new Date(value)) : "Unavailable";
}

function sortable(id, caption, headings, rows, variant = "") {
  const ordering = state.sort[id];
  const sorted = ordering ? [...rows].sort((a, b) => {
    const left = a[ordering.index][0], right = b[ordering.index][0];
    if (left == null || right == null) return left == null ? (right == null ? 0 : 1) : -1;
    return ordering.direction * (typeof left === "number" && typeof right === "number"
      ? left - right : String(left).localeCompare(String(right)));
  }) : rows;
  return `<div class="table-scroll" tabindex="0" role="region" aria-label="${escape(caption)}"><table${variant ? ` class="${escape(variant)}"` : ""}>
    <caption>${escape(caption)}</caption><thead><tr>${headings.map((heading, index) =>
      `<th scope="col"${ordering?.index === index ? ` aria-sort="${ordering.direction === 1 ? "ascending" : "descending"}"` : ""}><button type="button" data-sort="${id}:${index}">${escape(heading)} ↕</button></th>`).join("")}</tr></thead>
    <tbody>${sorted.map(row => `<tr>${row.map(([value, html]) => `<td${typeof value === "number" ? ' class="numeric"' : ""}>${html ?? escape(value ?? "—")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function chart(row, period, compact = false) {
  if (!row?.points?.length || row.points.length < 2) return compact ? "" : empty("A price history is not available in this edition.");
  const cutoff = shiftDay(row.points.at(-1)[0], -Number(period));
  const points = row.points.filter(([date]) => date >= cutoff);
  if (points.length < 2) return compact ? "" : empty("This range has fewer than two dated observations.");
  const levels = points.map(([, value]) => value);
  const min = Math.min(...levels), max = Math.max(...levels);
  const first = Date.parse(points[0][0]), timeSpan = Date.parse(points.at(-1)[0]) - first;
  const line = points.map(([date, level]) => {
    const x = 8 + 624 * ((Date.parse(date) - first) / timeSpan);
    const y = max === min ? 90 : 168 - 156 * ((level - min) / (max - min));
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ");
  const label = `${row.name}, ${points.length} observations, from ${points[0][0]} to ${points.at(-1)[0]}. Low ${fmt(min)}, high ${fmt(max)} ${unitLabel(row.unit)}.`;
  if (compact) return `<svg class="sparkline ${direction(row.change)}" viewBox="0 0 640 180" role="img" aria-label="${escape(label)}">
    <polyline class="chart-line" points="${line}"/></svg>`;
  return `<svg class="chart" viewBox="0 0 640 180" role="img" aria-label="${escape(label)}">
    <path class="chart-grid" d="M8 12H632 M8 90H632 M8 168H632"/><polyline class="chart-line" points="${line}"/></svg>
    <div class="chart-labels"><span>${escape(points[0][0])}</span><span>${fmt(min)}–${fmt(max)} ${escape(unitLabel(row.unit))}</span><span>${escape(points.at(-1)[0])}</span></div>`;
}

function quote(row, asOf) {
  return `<article class="quote"><span>${escape(row.name)}</span>
    <strong>${fmt(row.value)} <small>${escape(unitLabel(row.unit))}</small></strong>
    <small>${move(row.change, row.changeUnit)}</small>
    ${chart(row, 30, true)}
    <time${row.date ? ` datetime="${escape(row.date)}"` : ""}>${text(row.date, "No observation")}${row.date && row.date < asOf ? " · Earlier observation" : ""}</time></article>`;
}

function sectorHeat(items, period, interactive) {
  return `<div class="heatmap">${items.map(row => {
    const value = row.intervals?.[period]?.relative ?? null;
    const contents = `<span>${escape(row.name)}</span><strong>${move(value, "%")}</strong>`;
    return interactive ? `<button type="button" class="tile ${direction(value)}" data-sector="${escape(row.name)}" aria-pressed="${String(row.name === state.sector)}">${contents}</button>`
      : `<a class="button tile ${direction(value)}" href="#sectors">${contents}</a>`;
  }).join("")}</div>`;
}

function eventRows(rows) {
  if (!rows.length) return empty("No dated events in this window.");
  return sortable("events", "Time uses the selected timezone. Date-only events retain the source date.", [
    "Date / time", "Event", "Country", "Importance", "Status", "Actual", "Consensus", "Previous"
  ], rows.map(row => [
    [row.time || row.day, escape(row.time ? dateTime(row.time, state.timezone) : row.day + " · Time unavailable")],
    [row.name, `${link(row.url, row.name)}<div class="fine">${escape([row.type, row.ticker, row.timing].filter(Boolean).join(" · "))}</div>
    <div class="fine">${escape([row.source, ...row.indicators].filter(Boolean).join(" · "))}</div>
    ${row.implication ? `<div class="fine">${escape(row.implication)}</div>` : ""}
    ${row.eps != null || row.revenue != null ? `<div class="fine">EPS consensus ${fmt(row.eps)} · Revenue consensus ${fmt(row.revenue)}</div>` : ""}`],
    [row.country || null], [row.importance || null], [row.status || null, text(({ tentative: "Tentative · rule-based", scheduled: "Scheduled",
      confirmed: "Confirmed", unconfirmed: "Unconfirmed" })[row.status], "Unconfirmed")],
    ...[row.actual, row.consensus, row.previous].map(value => [value, value == null ? "—" : fmt(value) + " " + escape(unitLabel(row.unit))])
  ]));
}

function watchlist(rows) {
  return rows.length ? `<ul class="text-list">${rows.map(row => `<li>${link(row.url, row.name)}
    ${row.time || row.day ? `<span class="fine"> · ${escape(row.time ? dateTime(row.time, state.timezone) : row.day)}${row.status === "tentative" ? " · Tentative" : ""}</span>` : ""}
    ${row.implication ? ` <span class="fine">· ${escape(row.implication)}</span>` : ""}</li>`).join("")}</ul>` : empty();
}

function pickEvents(rows, start, end) {
  return rows.filter(row => {
    const day = row.time ? localDay(new Date(row.time), state.timezone) : row.day;
    return day && day >= start && day <= end;
  }).sort((a, b) => (a.time || a.day).localeCompare(b.time || b.day));
}

function newsCards(rows) {
  return rows.length ? `<div class="cards">${rows.map(row =>
    `<article class="panel"><p class="kicker">${text(row.category, "Market news")}</p>
    <h3>${link(row.url, row.title)}</h3><p class="fine">${escape(row.source)} · ${escape(dateTime(row.timestamp))} HKT</p>
    ${row.summary.length > 360 ? details("Read summary", `<p>${escape(row.summary)}</p>`) :
      row.summary ? `<p>${escape(row.summary)}</p>` : ""}
    ${row.implication ? `<p class="fine">Research implication · ${escape(row.implication)}</p>` : ""}
    ${row.impact != null || row.sentiment ? `<p class="fine">Research classification · ${escape([
      row.sentiment, row.impact == null ? "" : "impact " + fmt(row.impact, 0) + "/100"
    ].filter(Boolean).join(" · "))}</p>` : ""}
    ${[row.assets, row.sectors, row.topics].filter(items => items.length).map(items => `<p class="fine">${escape(items.join(" · "))}</p>`).join("")}</article>`).join("")}</div>`
    : empty("No recent sourced headlines match this view.");
}

function recentNews(data) {
  const cutoff = Date.now();
  return data.news.filter(row => Date.parse(row.timestamp) >= cutoff - 48 * 3600000 &&
    Date.parse(row.timestamp) <= cutoff + 300000);
}

function ideaCards(rows) {
  return rows.length ? `<div class="cards">${rows.map(row => `<article class="panel">
    <p class="kicker">${escape(row.symbol)} · ${escape(row.kind)}</p><h3>${text(row.name, row.symbol)}</h3>
    <p><span class="badge">${escape(row.stance)}</span></p><p>${text(row.thesis, "No published thesis.")}</p>
    ${row.actionable ? `<p>Reference ${fmt(row.price)} · Target ${fmt(row.target)} ${escape(row.currency)} · ${move(row.upside)}
      <span class="fine">${escape([row.priceDate, row.horizon, row.valuation, row.fiscalYear].filter(Boolean).join(" · "))}</span></p>
      <p class="fine">Bear ${fmt(row.bear)} · Bull ${fmt(row.bull)}</p>` : ""}
    ${[[row.catalyst,"Catalyst"],[row.risk,"Key risk"],[row.invalidation,"Thesis invalidation"]].map(([value, label]) =>
      value ? `<p class="fine">${label} · ${escape(value)}</p>` : "").join("")}
    ${row.sources.length ? `<p class="fine">Sources · ${row.sources.map(source => link(source.url, source.name)).join(" · ")}</p>` : ""}</article>`).join("")}</div>`
    : empty("No investment-ready ideas were published in this edition.");
}

function fullResearch(data) {
  return `<div class="panel"><h2>Full daily research</h2>
    <details data-public-report><summary>Read the public market report</summary>
      <div role="status"></div>
      <p><a href="${publicMarkdown}">Open the Markdown report</a></p>
    </details>
    ${details("Macro analysis", list(data.macro))}
    ${details("Cross-asset outlook", list(data.outlook))}
    ${details("Risks and monitoring", list(data.risks))}
    ${details("Undated research catalysts", watchlist(data.events.filter(row => !row.time && !row.day)))}
    ${details("Research sources", data.sources.length ? `<ul class="text-list">${data.sources.map(source =>
      `<li>${link(source.url, source.name)}</li>`).join("")}</ul>` : empty())}
    <p class="fine">The investor edition includes the available published research sections.</p></div>`;
}

function overview(data) {
  const featured = ["^GSPC", "^IXIC", "^VIX", "US10YT_CMT", "CL=F", "BTC-USD"].map(symbol =>
    data.markets.find(row => row.symbol === symbol)).filter(Boolean);
  const now = new Date(), today = localDay(now, state.timezone);
  const upcoming = data.events.filter(row => !row.time || Date.parse(row.time) >= +now);
  const sevenDays = pickEvents(upcoming, today, shiftDay(today, 6));
  const nextDay = sevenDays.filter(row => row.time && Date.parse(row.time) >= +now && Date.parse(row.time) <= +now + 86400000);
  const edition = Date.parse(data.asOf + "T00:00:00Z");
  const old = Number.isFinite(edition) && +now - edition > 4 * 86400000;
  return `<section class="hero" aria-labelledby="hero-title"><div class="hero-content">
    <p class="kicker">Investor dashboard</p><h1 id="hero-title">AEGIS Market Intelligence</h1>
    <p>Intelligence. Conviction. Opportunity.</p>
    <div class="hero-actions"><a class="button primary" href="#report">Read daily research <span aria-hidden="true">↗</span></a>
    <a href="#markets">Explore global markets</a></div></div></section>
    ${data.stale || old ? `<p class="callout section">Historical edition · Market data as of ${text(data.asOf)}.</p>` : ""}
    ${section("Global market tape", `<div class="strip">${featured.map(row => quote(row, data.asOf)).join("")}</div>
    ${details("More market snapshot rows", `<div class="strip">${data.markets.filter(row => !featured.includes(row)).map(row => quote(row, data.asOf)).join("")}</div>`)}`, '<a href="#markets">All markets →</a>')}
    <div class="grid section"><article class="panel"><p class="kicker">Daily research</p><h2>Investment brief</h2>
    ${data.brief.length ? `<p>${escape(data.brief[0])}</p>` + (data.brief.length > 1 ? details("Read the full brief", list(data.brief.slice(1))) : "") : empty()}
    </article><article class="panel"><p class="kicker">Research outlook</p><h2>Market regime</h2>
    <p>${text(data.regime, "No published market regime.")}</p>${data.riskBands?.annual != null ? `<p class="fine">Annualized volatility ${fmt(data.riskBands.annual)}% · Risk estimate</p>` : ""}
    <a href="#risk">Open risk monitor →</a></article></div>
    ${section("Sectors & flows", `<p class="fine">20-session performance relative to SPY, in % · ${escape(sectorHeatLabel(data, sectorsRotationLive))}</p>${sectorHeat(mergeSectorRotation(data, sectorsRotationLive), "20", false)}`, '<a href="#sectors">Sector drill-down →</a>')}
    <div class="grid section"><article class="panel"><h2>Investment opportunities</h2>${ideaCards(data.ideas.filter(row => row.actionable).slice(0, 3))}<a href="#opportunities">View opportunities and watchlist →</a></article>
    <article class="panel"><h2>Key risks</h2>${list(data.risks.slice(0, 3))}</article></div>
    ${section("Latest headlines", newsCards(recentNews(data).slice(0, 8)), '<a href="#news">News &amp; catalysts →</a>')}
    <div class="grid section"><article class="panel"><h2>Upcoming catalysts</h2><h3>Next 24 hours</h3>${watchlist(nextDay)}
    <h3>Next seven days</h3>${watchlist(sevenDays.slice(0, 7))}<a href="#calendar">Open calendar →</a></article>
    <article class="panel"><h2>Cross-asset outlook</h2>${list(data.outlook)}</article></div>
    ${section("Market scenarios", scenarioSection(data))}
    <div class="section" id="daily-research">${fullResearch(data)}</div>`;
}

function scenarioSection(data) {
  return data.scenarios.length ? `<div class="cards">${data.scenarios.map(row => `<article class="panel">
    <h3>${escape(row.name.toUpperCase())}</h3>${list(row.assumptions)}${details("Scenario risks", list(row.risks))}</article>`).join("")}</div>`
    : `<div class="panel">${empty(data.scenarioReason || "No validated directional scenarios were published.")}</div>`;
}

function mergeUniverseMarkets(current, snapshot, base, sourceLabel = "") {
  const incoming = new Map((snapshot?.series ?? []).map(row => [row.symbol, row]));
  const merged = (base ?? current.markets).map(row => {
    const next = incoming.get(row.symbol);
    return next ? { ...row, ...next, name: next.name || row.name, group: next.group || row.group,
      unit: unitLabel(next.unit ?? row.unit), value: next.value, date: next.date,
      change: next.change, changeUnit: next.changeUnit, points: next.points,
      source: next.source ?? row.source, derivation: next.derivation,
      observedAt: next.observedAt, sourceDate: next.sourceDate } : { ...row };
  });
  const present = new Set(merged.map(row => row.symbol));
  for (const row of snapshot?.series ?? []) {
    if (!present.has(row.symbol)) merged.push({ ...row, unit: unitLabel(row.unit) });
  }
  return { ...current, markets: merged, marketsSnapshot: {
    schema: snapshot.schema, generatedAt: snapshot.generatedAt, retrievedAt: snapshot.retrievedAt,
    observationAsOf: snapshot.observationAsOf, api: snapshot.api, coverage: snapshot.coverage,
    notes: snapshot.notes, sourceLabel } };
}

function universeStatus(data) {
  const snapshot = data.marketsSnapshot;
  const button = '<button type="button" data-refresh-markets>Refresh snapshot</button>';
  if (!snapshot) {
    return `<div class="markets-refresh" role="status" aria-live="polite"><span>` +
      `${universeRefreshError ? escape(universeRefreshError) + " " : ""}` +
      `Showing the last published research observations; these are delayed, not live.</span>${button}</div>`;
  }
  const age = Date.now() - Date.parse(snapshot.retrievedAt);
  const stale = !Number.isFinite(age) || age > 24 * 60 * 60 * 1000;
  const unsupported = (snapshot.coverage?.unsupported ?? []).map(row => row.assetClass).filter(Boolean);
  const source = snapshot.sourceLabel || "Universe-DB snapshot";
  return `<div class="markets-refresh" role="status" aria-live="polite"><span>` +
    `${stale ? '<span class="badge stale">Stale snapshot</span>' : `<span class="badge">${escape(source)}</span>`} ` +
    `Observed ${text(snapshot.observationAsOf)} · Retrieved ${text(dateTime(snapshot.retrievedAt))} HKT · ` +
    `${escape(source)} · Daily/EOD, not real-time.` +
    (unsupported.length ? ` Unavailable from Universe-DB: ${escape(unsupported.join(", "))}.` : "") +
    `${universeRefreshError ? " " + escape(universeRefreshError) : ""}</span>${button}</div>`;
}

async function fetchUniverseSnapshot(url, kind) {
  const response = await fetch(`${url}${url.includes("?") ? "&" : "?"}v=${Date.now()}`, {
    cache: "no-store", signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error("Unavailable");
  const snapshot = await response.json();
  if (snapshot.schema !== "aegis-universe-markets-v1" || !Array.isArray(snapshot.series)) {
    throw new Error("Unsupported snapshot");
  }
  const header = response.headers.get("x-markets-source");
  const sourceLabel = kind === "gateway"
    ? (header === "cache" ? "Gateway cache" : "Live gateway")
    : "Static fallback";
  return { snapshot, sourceLabel };
}

async function loadUniverseSnapshot({ renderAfter = true } = {}) {
  if (!payload?.current || !document.querySelector("main")) return false;
  universeRefreshError = "";
  try {
    let result;
    try {
      result = await fetchUniverseSnapshot(UNIVERSE_GATEWAY, "gateway");
    } catch {
      result = await fetchUniverseSnapshot(UNIVERSE_SNAPSHOT, "static");
      universeRefreshError = "Live gateway unavailable; showing the static fallback snapshot.";
    }
    payload.current = mergeUniverseMarkets(payload.current, result.snapshot, baseMarkets, result.sourceLabel);
    if (renderAfter) render();
    return true;
  } catch {
    universeRefreshError = "Universe-DB live gateway and static snapshot are unavailable; showing the last published research observations.";
    if (renderAfter) render();
    return false;
  }
}

// --- Markets Phase 2.2B: live Sectors & Flows merge helpers ------------------
// The gateway routes /sectors-rotation and /breadth are merged over the
// published snapshot at render time. The published snapshot stays the fallback:
// a failed or unavailable route never blanks the tab and never hides the
// published research edition.
const SECTOR_ETF_KEY = value => String(value ?? "").toUpperCase().replace(/[^A-Z]/g, "");

function mergeSectorRotation(data, live) {
  const published = data?.sectors ?? [];
  const payload = live?.ok ? live.payload : null;
  if (!payload?.sectors?.length) return published;
  const byEtf = new Map(published.map(row => [SECTOR_ETF_KEY(row.etf), row]));
  const merged = payload.sectors.map(item => {
    const base = byEtf.get(SECTOR_ETF_KEY(item.etf)) ?? {};
    return {
      ...base,
      name: base.name || item.name,
      etf: item.etf,
      observationDate: item.observationDate ?? null,
      stale: Boolean(item.stale),
      intervals: item.returns ?? base.intervals,
      live: true
    };
  });
  for (const [key, row] of byEtf) {
    if (!merged.some(item => SECTOR_ETF_KEY(item.etf) === key)) merged.push(row);
  }
  return merged;
}

// Overview heatmap label. When the live /sectors-rotation payload answers it is
// labelled with its own observation date; the published fallback is labelled
// with the sector aggregation's real observation date (never the edition asOf,
// which can be days later than the static intervals).
function sectorHeatLabel(data, live) {
  const payload = live?.ok ? live.payload : null;
  if (payload?.observationAsOf) {
    return `Sector returns as of ${payload.observationAsOf} · Daily/EOD, not real-time.`;
  }
  const observed = [...new Set((data?.sectors ?? []).map(row => row?.observationDate).filter(Boolean))]
    .sort().at(-1);
  const dated = observed ? `Sector intervals observed ${observed}` : "Sector interval date unavailable";
  return live?.error
    ? `Published snapshot · ${dated} · live sector route unavailable.`
    : `Published snapshot · ${dated}.`;
}

// Positioning list (#risk). The published snapshot is the fallback; a missing
// flow amount is never rendered as "(None)" because the source has no flow_20d
// column for the signal layer.
function positioningFallbackRows(data) {
  return (data?.positioning ?? []).map(row => String(row ?? "")
    .replace(/\s*\(\s*(?:None|null|undefined|N\/A)\s*\)\s*$/i, "").trim()).filter(Boolean);
}

function positioningStateRows(data, live) {
  const payload = live?.ok ? live.payload : null;
  if (!payload?.rows?.length) return null;
  const publishedTickers = new Set((data?.positioning ?? []).map(row => {
    const match = String(row ?? "").match(/^([A-Za-z][A-Za-z0-9.\-]{0,11}):/);
    return match ? match[1].toUpperCase() : "";
  }).filter(Boolean));
  const matched = payload.rows.filter(row =>
    !publishedTickers.size || publishedTickers.has(String(row.ticker || "").toUpperCase()));
  const selected = matched.length ? matched : payload.rows;
  return selected.map(row => ({
    ticker: String(row.ticker || ""),
    date: row.date || null,
    stale: row.stale === true,
    state: [row.flowState ? `flow state ${row.flowState}` : "",
      row.priceState ? `price state ${row.priceState}` : "",
      row.regimeBias ? `regime bias ${row.regimeBias}` : ""].filter(Boolean).join(" · ") || "state unavailable"
  }));
}

function positioningSection(data, live) {
  const payload = live?.ok ? live.payload : null;
  const stateRows = positioningStateRows(data, live);
  if (payload && stateRows) {
    const staleCount = stateRows.filter(row => row.stale).length;
    return `<p class="fine"><span class="badge">Live gateway · positioning</span> Signal states as of ${escape(payload.observationDate || "N/A")}` +
      (staleCount ? ` · ${staleCount} stale row${staleCount === 1 ? "" : "s"} kept at its own date` : "") +
      ` · State only; no flow amount is reported (source has no flow_20d).</p>` +
      `<ul class="text-list">${stateRows.map(row => `<li><strong>${escape(row.ticker)}</strong> · ${escape(row.state)}` +
        (row.date ? ` <span class="fine">· ${escape(row.date)}${row.stale ? " · Stale" : ""}</span>` : "") +
        `</li>`).join("")}</ul>`;
  }
  const fallback = positioningFallbackRows(data);
  const banner = live?.error
    ? `<p class="callout" role="status" data-positioning-live-status><span class="badge">Published snapshot · not live</span> Live positioning API unavailable (${escape(live.error)}); showing the published snapshot${data?.asOf ? ` (asOf ${escape(data.asOf)})` : ""} · state only.</p>`
    : `<p class="fine" role="status" aria-live="polite" data-positioning-live-status><span class="badge">Published snapshot · state only</span> Positioning states from the published snapshot${data?.asOf ? ` (asOf ${escape(data.asOf)})` : ""}; no live positioning route answered.</p>`;
  return banner + (fallback.length
    ? `<ul class="text-list">${fallback.map(row => `<li>${escape(row)}</li>`).join("")}</ul>`
    : empty("No positioning states were published in this edition."));
}

function mergeBreadthTable(data, live) {
  const published = data?.breadthTable ?? null;
  const payload = live?.ok ? live.payload : null;
  if (!payload?.observationDate) return published;
  const base = published ?? {};
  return {
    ...base,
    ...payload,
    retrievedAt: base.retrievedAt ?? null,
    live: true,
    liveSourceLabel: live.sourceLabel || ""
  };
}

// Phase 2.2C: the gateway /etf-flows route is merged over the published
// flowsTable at render time. The published snapshot stays the fallback: a
// failed or unavailable route never blanks the table. Every live row keeps its
// own observationDate and is flagged stale when that date is older than the
// headline observationDate, so stale State Street SPDR rows are never shown as
// current and are never forward-filled.
function mergeFlowsTable(data, live) {
  const published = data?.flowsTable ?? null;
  const payload = live?.ok ? live.payload : null;
  if (!payload?.observationDate || !Array.isArray(payload.rows) || !payload.rows.length) {
    return published;
  }
  const base = published ?? {};
  const baseCoverage = base.coverage ?? {};
  const liveCoverage = payload.coverage ?? {};
  const rows = payload.rows.map(row => {
    const observationDate = row?.observationDate ?? null;
    const stale = row?.stale === true
      || Boolean(observationDate && payload.observationDate && observationDate < payload.observationDate);
    return { ...row, observationDate, stale };
  });
  return {
    ...base,
    ...payload,
    retrievedAt: base.retrievedAt ?? null,
    coverage: {
      ...baseCoverage,
      ...liveCoverage,
      tickersRequested: Number.isFinite(liveCoverage.tickersSupported)
        ? liveCoverage.tickersSupported : baseCoverage.tickersRequested,
      staleTickers: Array.isArray(liveCoverage.staleTickers) ? liveCoverage.staleTickers : []
    },
    rows,
    live: true,
    liveSourceLabel: live.sourceLabel || ""
  };
}

// One honest status line for the live ETF flow table. A route error falls back
// to the published snapshot, which is labelled with its own dated edition.
function flowsStatus(data, live) {
  const payload = live?.ok ? live.payload : null;
  if (!payload?.observationDate) return "";
  const coverage = payload.coverage ?? {};
  const source = live?.sourceLabel || "Live gateway";
  const staleByIssuer = coverage.staleByIssuer && typeof coverage.staleByIssuer === "object"
    ? Object.entries(coverage.staleByIssuer)
      .filter(([, count]) => Number.isFinite(count) && count > 0)
      .map(([issuer, count]) => `${issuer}: ${count} stale`).join(", ")
    : "";
  const staleRows = Number.isFinite(coverage.tickersStale) ? coverage.tickersStale : 0;
  const currentRows = Number.isFinite(coverage.tickersCurrent) ? coverage.tickersCurrent : 0;
  const signalTickers = Number.isFinite(coverage.signalLayerTickers)
    ? coverage.signalLayerTickers : (data?.flowsTable?.coverage?.signalLayerTickers ?? "N/A");
  return `${source} · ETF flow observation ${payload.observationDate} · ` +
    `${currentRows} current / ${staleRows} stale rows kept at their own dates · ` +
    `signal layer ${signalTickers} tickers` +
    (staleByIssuer ? ` · Stale rows by issuer: ${staleByIssuer}` : "") +
    ` · Daily/EOD, not real-time.`;
}

// Live sector breadth (public.sector_breadth_daily via /breadth) is a nested
// block; the published snapshot keeps its scalar/null sectorBreadth field.
function liveSectorBreadth(table) {
  const sector = table?.sectorBreadth;
  if (!sector || typeof sector !== "object" || !Array.isArray(sector.sectors) || !sector.sectors.length) {
    return null;
  }
  return sector;
}

// A sector breadth score is withheld when any component is missing. The most
// common case is a sector with no new 52-week highs and no new lows
// (new_high_low_share denominator is zero); say so in one concise line.
function sectorBreadthScoreNote(row) {
  if (Number.isFinite(row?.breadthScore)) return "";
  const highs = Number.isFinite(row?.newHighsNew) ? row.newHighsNew : null;
  const lows = Number.isFinite(row?.newLowsNew) ? row.newLowsNew : null;
  if (highs !== null && lows !== null && highs + lows === 0) {
    return "No new 52-week highs or lows; score withheld";
  }
  const missing = row?.breadthScoreMissingInputs;
  return missing ? `Score withheld (${missing})` : "Score withheld";
}

function sectorsFlowsStatus(data, rotation, breadth) {
  const asOf = data?.asOf ?? "N/A";
  const rotationPayload = rotation?.ok ? rotation.payload : null;
  const breadthPayload = breadth?.ok ? breadth.payload : null;
  const source = entry => entry?.sourceLabel || "Live gateway";
  const status = { rotation: "", rotationBanner: "", breadth: "", breadthBanner: "" };
  if (rotationPayload) {
    status.rotation = `${source(rotation)} · Sector returns as of ${rotationPayload.observationAsOf ?? "N/A"} · Daily/EOD, not real-time.`;
  } else if (rotation?.error) {
    status.rotationBanner = `Live sector API unavailable; showing the published research edition (asOf ${asOf}).`;
  } else {
    status.rotation = "Loading live sector returns…";
  }
  if (breadthPayload) {
    const behind = Number.isFinite(breadthPayload.sessionsBehind) && breadthPayload.sessionsBehind > 0
      ? ` · Stale breadth: ${breadthPayload.sessionsBehind} session${breadthPayload.sessionsBehind === 1 ? "" : "s"} behind the latest ^GSPC close`
      : "";
    status.breadth = `${source(breadth)} · Breadth observation ${breadthPayload.observationDate} · ` +
      `${breadthPayload.universe?.constituents ?? "N/A"} constituents${behind} · Daily/EOD, not real-time.`;
  } else if (breadth?.error) {
    status.breadthBanner = `Live breadth API unavailable; showing the published snapshot (asOf ${asOf}).`;
  } else {
    status.breadth = "Loading live market breadth…";
  }
  return status;
}

async function fetchSectorsFlowsJson(url, schema, validate) {
  const response = await fetch(`${url}${url.includes("?") ? "&" : "?"}v=${Date.now()}`, {
    cache: "no-store", signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error(`Unavailable (${response.status})`);
  const payload = await response.json();
  if (payload?.schema !== schema || !validate(payload)) throw new Error("Unsupported payload");
  const header = response.headers.get("x-markets-source");
  const sourceLabel = header === "cache" ? "Gateway cache"
    : header === "stale-cache" ? "Gateway stale cache" : "Live gateway";
  return { payload, sourceLabel };
}

async function loadSectorsRotationLive() {
  try {
    const result = await fetchSectorsFlowsJson(SECTORS_ROTATION_GATEWAY,
      "aegis-universe-sectors-rotation-v1",
      payload => Array.isArray(payload.sectors) && payload.sectors.length > 0);
    return { ok: true, ...result, error: "" };
  } catch (error) {
    return { ok: false, payload: null, sourceLabel: "",
      error: error?.message || "sectors_rotation_unavailable" };
  }
}

async function loadBreadthLive() {
  try {
    const result = await fetchSectorsFlowsJson(BREADTH_GATEWAY, "aegis-universe-breadth-v1",
      payload => Boolean(payload.observationDate) && Array.isArray(payload.history));
    return { ok: true, ...result, error: "" };
  } catch (error) {
    return { ok: false, payload: null, sourceLabel: "", error: error?.message || "breadth_unavailable" };
  }
}

async function loadEtfFlowsLive() {
  try {
    const result = await fetchSectorsFlowsJson(ETF_FLOWS_GATEWAY, "aegis-universe-etf-flows-v1",
      payload => Boolean(payload.observationDate) && Array.isArray(payload.rows)
        && payload.rows.length > 0);
    return { ok: true, ...result, error: "" };
  } catch (error) {
    return { ok: false, payload: null, sourceLabel: "", error: error?.message || "etf_flows_unavailable" };
  }
}

async function loadPositioningLive() {
  try {
    const result = await fetchSectorsFlowsJson(POSITIONING_GATEWAY, "aegis-universe-positioning-v1",
      payload => Boolean(payload.observationDate) && Array.isArray(payload.rows)
        && payload.rows.length > 0);
    return { ok: true, ...result, error: "" };
  } catch (error) {
    return { ok: false, payload: null, sourceLabel: "", error: error?.message || "positioning_unavailable" };
  }
}

// Non-blocking: fetch the positioning signal states for #risk; the published
// snapshot stays visible underneath and the page re-renders when it lands.
async function activatePositioning() {
  if (!payload?.current || !document.querySelector("main")) return;
  if (positioningInFlight) return positioningInFlight;
  if (positioningFetchedAt && Date.now() - positioningFetchedAt < UNIVERSE_REFRESH_MS) return;
  positioningInFlight = (async () => {
    positioningLive = await loadPositioningLive();
    positioningFetchedAt = Date.now();
    positioningInFlight = null;
    const hash = location.hash.slice(1);
    const active = Object.hasOwn(aliases, hash) ? aliases[hash] : Object.hasOwn(pages, hash) ? hash : "overview";
    if (active === "risk") render();
  })();
  return positioningInFlight;
}

// Non-blocking: fetch the three gateway routes in parallel, keep the published
// snapshot visible underneath and re-render when the results land.
async function activateSectorsFlows() {
  if (!payload?.current || !document.querySelector("main")) return;
  if (sectorsFlowsInFlight) return sectorsFlowsInFlight;
  if (sectorsFlowsFetchedAt && Date.now() - sectorsFlowsFetchedAt < UNIVERSE_REFRESH_MS) return;
  sectorsFlowsInFlight = (async () => {
    const [rotation, breadth, flows] = await Promise.all([
      loadSectorsRotationLive(), loadBreadthLive(), loadEtfFlowsLive()
    ]);
    sectorsRotationLive = rotation;
    breadthLive = breadth;
    etfFlowsLive = flows;
    sectorsFlowsFetchedAt = Date.now();
    sectorsFlowsInFlight = null;
    const hash = location.hash.slice(1);
    const active = Object.hasOwn(aliases, hash) ? aliases[hash] : Object.hasOwn(pages, hash) ? hash : "overview";
    if (active === "sectors" || active === "overview") render();
  })();
  return sectorsFlowsInFlight;
}

// --- Markets Phase 2D: interactive chart state, loading and lifecycle ---------
function activeMaPeriods() {
  const chosen = Array.isArray(state.ma) ? state.ma.map(Number) : [];
  const all = marketChart?.MA_PERIODS ?? [20, 50, 100, 200];
  return all.filter(period => chosen.includes(period));
}

function marketHistoryKey(symbol, window) {
  return `${symbol}|${window}`;
}

// Gateway-first via /markets-history. When the gateway cannot serve the symbol
// (not deployed yet, upstream gap, 404/503) fall back to the published snapshot
// closes for that instrument, labelled as a static fallback. Nothing is invented.
async function loadMarketHistory(symbol, window) {
  const key = marketHistoryKey(symbol, window);
  if (historyCache.has(key)) return historyCache.get(key);
  let entry;
  try {
    const result = await marketChart.fetchMarketHistory({
      gatewayBase: HISTORY_GATEWAY, symbol, window,
      loadStatic: async () => {
        const row = payload?.current?.markets.find(item => item.symbol === symbol);
        if (!row?.points?.length) throw new Error(`No static history for ${symbol}`);
        return marketChart.shapeStaticPoints({ symbol, name: row.name, group: row.group, unit: unitLabel(row.unit),
          provenance: "Published snapshot closes" }, row.points);
      }
    });
    entry = { shaped: result.shaped, sourceLabel: result.sourceLabel, origin: result.origin,
      fallbackReason: result.fallbackReason, fetchedAt: Date.now(), error: "" };
  } catch (error) {
    entry = { shaped: null, sourceLabel: "", origin: "", fallbackReason: "",
      fetchedAt: Date.now(), error: error?.message || "market_history_unavailable" };
  }
  if (entry.shaped) historyCache.set(key, entry);
  return entry;
}

function disposeMarketChart() {
  if (!chartController) return;
  try { chartController.destroy(); } catch { /* the plot node may already be detached */ }
  chartController = null;
}

function chartStatusHtml(entry, shaped) {
  const mode = shaped.kind === "ohlcv" ? "Candlestick + volume" : "Close line";
  const origin = entry.origin === "gateway"
    ? `${entry.sourceLabel} · /markets-history`
    : `${entry.sourceLabel} (published closes only)`;
  const truncated = shaped.truncated ? " · Truncated by the gateway page cap" : "";
  const fallback = entry.origin === "static"
    ? ` · Live /markets-history unavailable (${entry.fallbackReason || "gateway error"}); showing the static fallback.`
    : "";
  return `${escape(mode)} · ${escape(origin)} · ${shaped.range.count} observations · ` +
    `${escape(shaped.range.start)} to ${escape(shaped.range.end)} · window ${escape(shaped.window)}` +
    `${escape(truncated)}${escape(fallback)} · Daily/EOD, not real-time.`;
}

function syncMaToggleAvailability(shaped) {
  document.querySelectorAll("[data-ma-toggle]").forEach(input => {
    const period = Number(input.dataset.maToggle);
    const label = input.closest("label");
    if (!label) return;
    const enough = Boolean(shaped.maSufficient?.[period]);
    const note = label.querySelector("[data-ma-na]");
    if (!enough && !note) {
      const small = document.createElement("small");
      small.dataset.maNa = "";
      small.textContent = "n/a";
      label.appendChild(small);
    } else if (enough && note) note.remove();
    input.title = enough
      ? `MA${period} uses the last ${period} observations`
      : `n/a: ${shaped.range.count} observations is fewer than ${period}`;
  });
}

async function activateMarketsChart() {
  const status = $("[data-chart-status]");
  const plot = $("[data-market-chart]");
  const legend = $("[data-chart-legend]");
  if (!status || !plot) return;
  resolveMarketChart();
  if (!marketChart) {
    status.classList.add("error");
    status.textContent = "The chart module did not load; market history cannot be drawn.";
    return;
  }
  const symbol = state.symbol;
  const window = state.chartWindow;
  status.classList.remove("error");
  status.textContent = "Loading daily history…";
  const entry = await loadMarketHistory(symbol, window);
  if (state.symbol !== symbol || state.chartWindow !== window) return;
  if (!$("[data-market-chart]") || !plot.isConnected) return;
  if (!entry.shaped) {
    disposeMarketChart();
    plot.hidden = true;
    if (legend) { legend.hidden = true; legend.textContent = ""; }
    status.classList.add("error");
    status.textContent = `Daily history is unavailable for ${symbol} (${entry.error}). No data is fabricated or substituted.`;
    return;
  }
  const shaped = entry.shaped;
  try {
    disposeMarketChart();
    plot.hidden = false;
    if (legend) legend.hidden = false;
    chartController = marketChart.createMarketChart(plot, {
      shaped, activePeriods: activeMaPeriods(), legend
    });
  } catch (error) {
    plot.hidden = true;
    status.classList.add("error");
    status.textContent = "Interactive chart could not be initialised (the chart library is unavailable).";
    return;
  }
  status.innerHTML = chartStatusHtml(entry, shaped);
  syncMaToggleAvailability(shaped);
}

// --- Markets Phase 2.1C: Equity Research company history chart ----------------
function activeEquityMaPeriods() {
  const chosen = Array.isArray(state.equityMa) ? state.equityMa.map(Number) : [];
  const all = marketChart?.MA_PERIODS ?? [20, 50, 100, 200];
  return all.filter(period => chosen.includes(period));
}

function equityHistoryKey(ticker, window) {
  return `${ticker}|${window}`;
}

// Company history comes from the authenticated markets gateway `/equities-history`
// route (Universe-DB public.us_equities), never from neon-api and never from the
// published snapshot. Failures are surfaced verbatim; no points are invented.
async function loadEquityHistory(ticker, window) {
  const key = equityHistoryKey(ticker, window);
  if (equityHistoryCache.has(key)) return equityHistoryCache.get(key);
  let entry;
  try {
    const result = await marketChart.fetchEquityHistory({
      gatewayBase: EQUITY_HISTORY_GATEWAY, ticker, window
    });
    entry = { shaped: result.shaped, sourceLabel: result.sourceLabel, fetchedAt: Date.now(), error: "" };
  } catch (error) {
    entry = { shaped: null, sourceLabel: "", fetchedAt: Date.now(),
      error: error?.message || "equity_history_unavailable" };
  }
  if (entry.shaped) equityHistoryCache.set(key, entry);
  return entry;
}

function disposeEquityChart() {
  if (!equityChartController) return;
  try { equityChartController.destroy(); } catch { /* the plot node may already be detached */ }
  equityChartController = null;
}

function equityChartStatusHtml(entry, shaped) {
  const mode = shaped.kind === "ohlcv" ? "Candlestick + volume" : "Close line";
  const truncated = shaped.truncated ? " · Truncated by the gateway page cap" : "";
  return `${escape(mode)} · ${escape(entry.sourceLabel)} · /equities-history · ` +
    `${shaped.range.count} observations · ${escape(shaped.range.start)} to ${escape(shaped.range.end)} · ` +
    `window ${escape(shaped.window)}${escape(truncated)} · Coverage: stored Universe-DB ` +
    `public.us_equities history (Massive daily bars); only returned sessions are plotted and no ` +
    `points are fabricated. Daily/EOD, not intraday.`;
}

function syncEquityMaToggleAvailability(shaped) {
  document.querySelectorAll("[data-equity-ma-toggle]").forEach(input => {
    const period = Number(input.dataset.equityMaToggle);
    const label = input.closest("label");
    if (!label) return;
    const enough = Boolean(shaped.maSufficient?.[period]);
    const note = label.querySelector("[data-equity-ma-na]");
    if (!enough && !note) {
      const small = document.createElement("small");
      small.dataset.equityMaNa = "";
      small.textContent = "n/a";
      label.appendChild(small);
    } else if (enough && note) note.remove();
    input.title = enough
      ? `MA${period} uses the last ${period} observations`
      : `n/a: ${shaped.range.count} observations is fewer than ${period}`;
  });
}

function equityChartMarkup(symbol) {
  const periods = activeEquityMaPeriods();
  const windows = marketChart?.HISTORY_WINDOWS ?? ["max"];
  const windowLabels = { max: "Max available", "5y": "5 years", "3y": "3 years", "2y": "2 years", "1y": "1 year" };
  const maToggles = (marketChart?.MA_PERIODS ?? [20, 50, 100, 200]).map(period =>
    `<label class="ma-toggle"><input type="checkbox" data-equity-ma-toggle="${period}"${periods.includes(period) ? " checked" : ""}><span>MA${period}</span></label>`).join("");
  return `<h3>${escape(symbol)} · Company market history</h3>
    <div class="toolbar"><label>History window<select data-equity-window>${windows.map(key => option(key, windowLabels[key] || key, state.equityWindow)).join("")}</select></label>
    <button type="button" data-equity-history-reload>Reload history</button></div>
    <div class="ma-toggles" role="group" aria-label="Moving average overlays">${maToggles}</div>
    <p class="fine">Daily/EOD OHLCV candles and volume from Universe-DB public.us_equities via the authenticated markets gateway. MA20, MA50, MA100 and MA200 are computed in the browser from the returned history; a period with fewer observations than its window shows n/a and is not drawn.</p>
    <div class="market-chart-status fine" role="status" aria-live="polite" data-equity-chart-status>Loading daily history…</div>
    <div class="market-chart-legend" data-equity-chart-legend hidden></div>
    <div class="market-chart" data-equity-market-chart hidden></div>`;
}

async function activateEquityChart() {
  const status = $("[data-equity-chart-status]");
  const plot = $("[data-equity-market-chart]");
  const legend = $("[data-equity-chart-legend]");
  if (!status || !plot) return;
  resolveMarketChart();
  if (!marketChart) {
    status.classList.add("error");
    status.textContent = "The chart module did not load; company history cannot be drawn.";
    return;
  }
  const symbol = state.equitySymbol;
  const window = state.equityWindow;
  if (!symbol) return;
  status.classList.remove("error");
  status.textContent = "Loading daily history…";
  const entry = await loadEquityHistory(symbol, window);
  if (state.equitySymbol !== symbol || state.equityWindow !== window) return;
  if (!$("[data-equity-market-chart]") || !plot.isConnected) return;
  if (!entry.shaped) {
    disposeEquityChart();
    plot.hidden = true;
    if (legend) { legend.hidden = true; legend.textContent = ""; }
    status.classList.add("error");
    status.textContent = `Company history is unavailable for ${symbol} (${entry.error}). No data is fabricated or substituted.`;
    return;
  }
  const shaped = entry.shaped;
  try {
    disposeEquityChart();
    plot.hidden = false;
    if (legend) legend.hidden = false;
    equityChartController = marketChart.createMarketChart(plot, {
      shaped, activePeriods: activeEquityMaPeriods(), legend
    });
  } catch {
    plot.hidden = true;
    status.classList.add("error");
    status.textContent = "Interactive chart could not be initialised (the chart library is unavailable).";
    return;
  }
  status.innerHTML = equityChartStatusHtml(entry, shaped);
  syncEquityMaToggleAvailability(shaped);
}

function marketsPage(data) {
  const groups = [...new Set(data.markets.map(row => row.group))];
  const rows = data.markets.filter(row => !state.group || row.group === state.group);
  const active = rows.find(row => row.symbol === state.symbol) ?? rows[0];
  if (active && active.symbol !== state.symbol) state.symbol = active.symbol;
  const periods = activeMaPeriods();
  const windows = marketChart?.HISTORY_WINDOWS ?? ["max"];
  const windowLabels = { max: "Max available", "5y": "5 years", "3y": "3 years", "2y": "2 years", "1y": "1 year" };
  const maToggles = (marketChart?.MA_PERIODS ?? [20, 50, 100, 200]).map(period =>
    `<label class="ma-toggle"><input type="checkbox" data-ma-toggle="${period}"${periods.includes(period) ? " checked" : ""}><span>MA${period}</span></label>`).join("");
  return head("Global Markets", "Latest published observations across equities, rates, credit, FX, commodities and digital assets.") +
    universeStatus(data) +
    `<div class="toolbar"><label>Asset class<select data-state="group">${option("", "All asset classes", state.group)}
    ${groups.map(group => option(group, group, state.group)).join("")}</select></label>
    <label>Instrument<select data-state="symbol">${rows.map(row => option(row.symbol, row.name, active?.symbol)).join("")}</select></label>
    <label>History window<select data-state="chartWindow">${windows.map(key => option(key, windowLabels[key] || key, state.chartWindow)).join("")}</select></label></div>
    <div class="panel market-chart-panel"><div class="section-head"><h2>${text(active?.name, "Instrument history")}</h2>
    <div class="ma-toggles" role="group" aria-label="Moving average overlays">${maToggles}</div>
    <button type="button" data-history-reload>Reload history</button></div>
    ${active?.source ? `<p class="fine">Source · ${link(active.source.url, active.source.name)}</p>` : ""}
    <p class="fine">Daily/EOD observations, not real-time. MA20, MA50, MA100 and MA200 are computed in the browser from the returned history; a period with fewer observations than its window shows n/a and is not drawn.</p>
    <div class="market-chart-status fine" role="status" aria-live="polite" data-chart-status>Loading daily history…</div>
    <div class="market-chart-legend" data-chart-legend hidden></div>
    <div class="market-chart" data-market-chart hidden></div></div>` +
    section("Market Snapshot", `<div class="panel">${sortable("markets", "Change is from the prior available observation. Rates and spreads change in basis points. Stale marks an older observation; unavailable values stay blank.", ["Instrument","Asset class","Level","Change","Observed"],
      rows.map(row => {
        const stale = data.marketsSnapshot?.observationAsOf && row.date && row.date < data.marketsSnapshot.observationAsOf;
        return [[row.name], [row.group], [row.value, fmt(row.value) + " " + escape(unitLabel(row.unit))],
          [row.change, move(row.change, row.changeUnit)],
          [row.date || null, row.date ? `${escape(row.date)}${stale ? ' <span class="badge stale">Stale</span>' : ""}` : null]];
      }))}</div>`) +
    section("Cross-asset research", `<div class="panel">${list(data.outlook)}</div>`);
}

// Structured ETF flow and market breadth tables. Both render N/A for a missing value and
// keep the narrative flow commentary below them untouched.
function flowTablePanel(table) {
  if (!table?.rows?.length) {
    return empty("Structured ETF flow data is unavailable in this edition.");
  }
  const rows = table.rows.map(row => [
    [row.ticker, `<strong>${escape(row.ticker)}</strong>${row.stale ? ' <span class="badge stale">Stale</span>' : ""}` +
      (row.name && row.name !== row.ticker ? `<div class="fine">${escape(row.name)}</div>` : "") +
      (row.source ? `<div class="fine">${escape(row.source)}</div>` : "")],
    [row.observationDate],
    [row.flow1d, usd(row.flow1d)],
    [row.flow20d, usd(row.flow20d)],
    [row.flow60d, usd(row.flow60d)],
    [row.flowPctAum1d, fraction(row.flowPctAum1d)],
    [row.flowPctAum20d, fraction(row.flowPctAum20d)],
    [row.z20, signedZ(row.z20)],
    [row.z60, signedZ(row.z60)],
    [row.return1dPct, signedPercent(row.return1dPct)],
    [row.return20dPct, signedPercent(row.return20dPct)],
    [row.price, usd(row.price)],
    [row.flowState || null, row.flowState ? escape(row.flowState) : NA],
    [row.signalState || null, row.signalState ? escape(row.signalState) : NA]
  ]);
  return `<p class="fine">${wholeNumber(table.coverage?.tickersMaster)} master tickers · ` +
    `${wholeNumber(table.coverage?.tickersSupported)} with flow support · ` +
    `${wholeNumber(table.coverage?.tickersCurrent)} current · ` +
    `${wholeNumber(table.coverage?.tickersStale)} stale · ` +
    `${wholeNumber(table.coverage?.tickersUnsupported)} unsupported` +
    (table.coverage?.unsupportedTickers?.length
      ? ` (${table.coverage.unsupportedTickers.map(escape).join(", ")})` : "") +
    (table.windowCompleteness?.unverifiedTickers?.length
      ? `. Unverified short lookback: ${table.windowCompleteness.unverifiedTickers.map(escape).join(", ")}`
      : "") + `</p>` +
    sortable("flows",
      "ETF flows are fund creation and redemption activity in US dollars. Flow/AUM is the fraction of assets under management. z-scores compare the daily flow/AUM ratio with its own 20- and 60-observation history. A stale row keeps its own observation date. N/A is a value the source does not carry; it is never zero.",
    ["Ticker", "Observed", "Flow 1D", "Flow 20D", "Flow 60D", "Flow/AUM 1D", "Flow/AUM 20D",
      "z 20", "z 60", "Return 1D", "Return 20D", "Price", "Flow state", "Signal state"],
    rows, "wide");
}

function breadthTablePanel(table) {
  if (!table?.observationDate) return empty("Structured market breadth data is unavailable in this edition.");
  const pick = path => path.reduce((node, key) => (node && typeof node === "object" ? node[key] : null), table);
  const sectorLive = liveSectorBreadth(table);
  const sectorObserved = (sectorLive?.observationDate || table.sectorBreadthObservationDate) || "N/A";
  const sectorStatus = sectorLive ? `${sectorLive.stale ? "STALE · " : ""}${sectorObserved} · live` : table.sectorBreadthStatus === "STALE" ? `STALE · ${sectorObserved} · value withheld` : "Not published";
  const percent = value => Number.isFinite(value) ? fixed(value, 2) + "%" : NA;
  const ratio = value => Number.isFinite(value) ? fixed(value, 3) : NA;
  const score = value => Number.isFinite(value) ? fixed(value, 2) : NA;
  const signed = value => Number.isFinite(value)
    ? `<span class="${direction(value)}">${value > 0 ? "+" : ""}${fixed(value)}</span>` : NA;
  const flag = value => value === true ? "Yes" : value === false ? "No" : NA;
  const indicators = [
    ["Advancers", pick(["advanceDecline", "advancers"]), "count", wholeNumber],
    ["Decliners", pick(["advanceDecline", "decliners"]), "count", wholeNumber],
    ["Advance/decline ratio", pick(["advanceDecline", "advanceDeclineRatio"]), "ratio", ratio],
    ["Net advances", pick(["advanceDecline", "netAdvances"]), "count", wholeNumber],
    ["Advance/decline line", pick(["advanceDecline", "adLine"]), "count", wholeNumber],
    ["A/D line change, 5 sessions", pick(["advanceDecline", "adLineChange5d"]), "count", wholeNumber],
    ["A/D line change, 20 sessions", pick(["advanceDecline", "adLineChange20d"]), "count", wholeNumber],
    ["New 52-week highs", pick(["highsLows", "newHighs"]), "count", wholeNumber],
    ["New 52-week lows", pick(["highsLows", "newLows"]), "count", wholeNumber],
    ["New 52-week highs (close-based)", pick(["highsLows", "newHighsNew"]), "count", wholeNumber],
    ["New 52-week lows (close-based)", pick(["highsLows", "newLowsNew"]), "count", wholeNumber],
    ["% near 52-week high", pick(["highsLows", "pctNear52wHigh"]), "percent", percent],
    ["% near 52-week low", pick(["highsLows", "pctNear52wLow"]), "percent", percent],
    ["% above 50-day average", pick(["movingAverageParticipation", "pctAbove50d"]), "percent", percent],
    ["% above 200-day average", pick(["movingAverageParticipation", "pctAbove200d"]), "percent", percent],
    ["% up over 20 sessions", pick(["movingAverageParticipation", "pctPositive20d"]), "percent", percent],
    ["% above 20-day average", pick(["movingAverageParticipation", "pctAbove20dma"]), "percent", percent],
    ["% above 20-day average change, 5 sessions", pick(["movingAverageParticipation", "pctAbove20dmaChange5d"]), "percent", percent],
    ["% above 20-day average change, 20 sessions", pick(["movingAverageParticipation", "pctAbove20dmaChange20d"]), "percent", percent],
    ["Breadth score", table.breadthScore, "score", score],
    ["Breadth score change, 5 sessions", pick(["changes", "breadthScoreChange5d"]), "score", signed],
    ["Breadth score change, 20 sessions", pick(["changes", "breadthScoreChange20d"]), "score", signed],
    ["McClellan oscillator (S&P 500)", pick(["mcclellan", "oscillator"]), "count", signed],
    ["McClellan summation index", pick(["mcclellan", "summationIndex"]), "count", score],
    ["Breadth thrust ratio", pick(["thrust", "ratio"]), "ratio", ratio],
    ["Breadth thrust signal", pick(["thrust", "flag"]), "boolean", flag],
    ["Price-breadth divergence", pick(["divergence", "priceBreadthDivergence"]), "percent", signed],
    ["Standardized divergence", pick(["divergence", "standardizedDivergence"]), "z", score],
    ["Negative divergence", pick(["divergence", "negativeDivergence"]), "boolean", flag],
    ["S&P 500 bearish divergence vs 20-DMA", pick(["divergence", "spxBreadthBearishDivergence20dma"]), "boolean", flag],
    ["S&P 500 close", pick(["index", "spxClose"]), "USD", usd],
    ["S&P 500 20-session return", pick(["index", "spxReturn20dPct"]), "percent", signedPercent],
    ["Sector breadth", table.sectorBreadth, "percent", percent]
  ];
  const rows = indicators.map(([label, value, unit, format]) => {
    const available = Number.isFinite(value) || typeof value === "boolean";
    const sector = label === "Sector breadth";
    const observed = available
      ? (sector && sectorLive ? sectorObserved : table.observationDate)
      : sector ? sectorObserved : "N/A";
    const status = available ? "Available" : sector ? sectorStatus
      : label === "Breadth score" && table.breadthScoreStatus ? `Withheld (${table.breadthScoreStatus})` : "Not reported";
    return [[label], [available ? value : null, available ? format(value) : NA], [unit],
      [observed], [status]];
  });
  const scoreNote = table.breadthScoreStatus
    ? `<p class="fine">Breadth score vintage ${escape(table.breadthScoreVersion || "N/A")} · ${escape(table.breadthScoreStatus)}` +
      `${table.breadthScoreMissingInputs ? ` · missing inputs: ${escape(table.breadthScoreMissingInputs)}` : ""}` +
      `${table.metricVersion ? ` · metric ${escape(table.metricVersion)}` : ""}` +
      `${table.consistencyStatus ? ` · consistency ${escape(table.consistencyStatus)}` : ""}` +
      `${Number.isFinite(table.provisionalRows) ? ` · ${wholeNumber(table.provisionalRows)} provisional rows` : ""}</p>`
    : "";
  const history = (table.history || []).filter(point => Number.isFinite(point.pctAbove50d));
  const visual = history.length >= 2
    ? `<p class="fine">Share of constituents above their 50-day average, ${history.length} sessions to ${escape(table.observationDate)}</p>` +
      chart({ name: "S&P 500 constituents above the 50-day average", unit: "%",
        points: history.map(point => [point.date, point.pctAbove50d]) }, 30, true)
    : "";
  return sortable("breadth",
    "Market breadth describes participation across S&P 500 constituents. An indicator the source does not carry, or one observed on an older session, is labelled unavailable or stale; no value is inferred or zero-filled.",
    ["Indicator", "Value", "Unit", "Observed", "Status"], rows) + scoreNote + visual;
}

function sectorBreadthPanel(table) {
  const sector = liveSectorBreadth(table);
  if (!sector) return "";
  const rows = sector.sectors.map(row => {
    const note = sectorBreadthScoreNote(row);
    const scoreCell = Number.isFinite(row.breadthScore)
      ? `<strong>${fixed(row.breadthScore, 2)}</strong>`
      : `<span class="fine">${escape(note || "Score withheld")}</span>`;
    return [
      [row.sector, `${escape(row.sector)}${row.stale ? ' <span class="badge stale">Stale</span>' : ""}`],
      [row.observationDate || null, escape(row.observationDate || "N/A")],
      [row.pctAbove20dma, Number.isFinite(row.pctAbove20dma) ? fixed(row.pctAbove20dma, 2) + "%" : NA],
      [row.breadthScore, scoreCell],
      [row.breadthScoreBand || row.breadthScoreStatus || null,
        escape(row.breadthScoreBand || row.breadthScoreStatus || "N/A")],
      [row.newHighsNew, Number.isFinite(row.newHighsNew) ? wholeNumber(row.newHighsNew) : NA],
      [row.newLowsNew, Number.isFinite(row.newLowsNew) ? wholeNumber(row.newLowsNew) : NA],
      [row.netAdvances, Number.isFinite(row.netAdvances) ? wholeNumber(row.netAdvances) : NA]
    ];
  });
  const caveat = sector.caveat
    || "Sector labels use the current GICS snapshot; historical sector attribution carries a look-ahead caveat.";
  return `<div class="panel"><h2>Sector breadth</h2><p class="fine">Observation ${escape(sector.observationDate || "N/A")}${sector.stale ? " · STALE" : ""} · ${wholeNumber(sector.sectors.length)} GICS sectors · ${escape(caveat)}</p>${sortable("sector-breadth", "Sector breadth describes participation within each S&P 500 GICS sector. A score stays N/A when an input is unavailable (for example no new 52-week highs or lows); it is never zero-filled.", ["Sector", "Observed", "% above 20-DMA", "Breadth score", "Band / status", "New highs", "New lows", "Net advances"], rows)}</div>`;
}

const flowCommentary = data => data.flows?.length
  ? list(data.flows)
  : empty("No flow commentary was published in this edition.");

function flowsBreadthSection(data) {
  const flows = mergeFlowsTable(data, etfFlowsLive);
  const flowsLive = etfFlowsLive?.ok ? etfFlowsLive.payload : null;
  const breadth = mergeBreadthTable(data, breadthLive);
  const status = sectorsFlowsStatus(data, sectorsRotationLive, breadthLive);
  const coverage = flows?.coverage;
  const summary = coverage
    ? `<p class="fine">ETF flow observation ${escape(flows.observationDate)} · ${wholeNumber(coverage.tickersWithData)} of ${wholeNumber(coverage.tickersRequested)} tracked tickers observed that session · ${wholeNumber(coverage.tickersPublished)} rows published, including ${wholeNumber(coverage.staleTickers.length)} stale rows kept at their own date · signal layer ${wholeNumber(coverage.signalLayerTickers)} tickers.</p>`
    : `<p class="fine">Flows ${text(data.flowsDate)} · Breadth ${text(data.breadthDate)}. ETF flows describe fund activity. Breadth describes participation across stocks.</p>`;
  const flowsBadge = flowsLive
    ? `<p class="fine"><span class="badge">Live gateway · ETF flows</span> Rows keep their own observation date; a row older than ${escape(flows.observationDate)} is flagged stale and never presented as current. ${escape(flowsStatus(data, etfFlowsLive))}</p>`
    : etfFlowsLive?.error
    ? `<p class="callout" role="status" data-flows-live-status><span class="badge">Published snapshot · not live</span> Live ETF flow API unavailable (${escape(etfFlowsLive.error)}); showing the published snapshot${flows?.observationDate ? ` · ETF flow observation ${escape(flows.observationDate)}` : ""}.</p>`
    : `<p class="fine" role="status" aria-live="polite" data-flows-live-status><span class="badge">Published snapshot · not live</span> ETF flows remain the published snapshot; no live flow route ships in this edition.</p>`;
  const breadthLine = breadth?.observationDate
    ? `<p class="fine">Breadth observation ${escape(breadth.observationDate)} · ${wholeNumber(breadth.universe.constituents)} constituents · ${wholeNumber(breadth.universe.priceRows)} priced rows.</p>`
    : `<p class="fine">Market breadth is unavailable in this edition.</p>`;
  const sectorLive = liveSectorBreadth(breadth);
  const sectorLine = sectorLive
    ? `<p class="fine">Sector breadth · ${escape(sectorLive.observationDate || "N/A")}${sectorLive.stale ? " · STALE" : ""} · ${wholeNumber(sectorLive.sectors.length)} sectors · current GICS snapshot (look-ahead caveat)</p>`
    : breadth?.sectorBreadthStatus === "STALE"
    ? `<p class="fine">Sector breadth · STALE · ${escape(breadth.sectorBreadthObservationDate || "N/A")} · value withheld</p>`
    : "";
  const breadthStatus = status.breadthBanner
    ? `<p class="callout" role="status" data-breadth-live-status>${escape(status.breadthBanner)}</p>`
    : `<p class="fine" role="status" aria-live="polite" data-breadth-live-status>${escape(status.breadth)}</p>`;
  return `${summary}
    <div class="panel"><h2>ETF flows</h2>${flowsBadge}${flowTablePanel(flows)}<p class="fine">Flow is in US dollars. Flow/AUM is a fraction of assets under management. A zero flow is shown only when the source proves no creation or redemption.</p></div>
    <div class="panel"><h2>Market breadth</h2>${breadthStatus}${breadthLine}${sectorLine}${breadthTablePanel(breadth)}</div>
    ${sectorBreadthPanel(breadth)}
    <div class="panel"><h2>Published flow and breadth commentary</h2>${flowCommentary(data)}</div>`;
}

function sectorPage(data) {
  const sectors = mergeSectorRotation(data, sectorsRotationLive);
  const active = sectors.find(row => row.name === state.sector) ?? sectors[0];
  if (active) state.sector = active.name;
  const period = state.sectorPeriod;
  const status = sectorsFlowsStatus(data, sectorsRotationLive, breadthLive);
  const editionLabel = `Published research edition · asOf ${data.asOf ?? "N/A"}`;
  const liveLine = status.rotationBanner
    ? `<p class="callout" role="status" data-sectors-live-status>${escape(status.rotationBanner)}</p>`
    : `<p class="fine" role="status" aria-live="polite" data-sectors-live-status>${escape(status.rotation)}</p>`;
  return head("Sectors & Flows", "Compare sector ETF performance proxies with SPY. Reported fundamentals describe sector constituents.") +
    `<div class="toolbar"><label>Return window<select data-state="sectorPeriod">${[1, 5, 20, 60].map(days =>
      option(days, days + (days === 1 ? " session" : " sessions"), period)).join("")}</select></label></div>
    <div class="panel"><h2>Sector rotation</h2>${liveLine}<p class="fine">Returns relative to SPY, in %.</p>
    ${sectors.length ? sectorHeat(sectors, period, true) : empty()}</div>` +
    (active ? section(active.name, `<p class="fine"><span class="badge">${escape(editionLabel)}</span> Narrative, valuation and revisions are the published research edition; returns are live where the gateway is available.</p><div class="grid"><article class="panel">
      <p class="kicker">${text(active.etf, "Sector research")}</p><h3>${text(active.stance || active.relativePosition, active.name)}</h3>
      ${active.outlook ? `<p>${escape(active.outlook)}</p>` : ""}
      <dl><dt>Forward valuation</dt><dd>${text(active.valuation)}</dd><dt>Earnings revisions</dt><dd>${text(active.revisions)}</dd></dl>
      ${details("Valuation context", active.valuationContext ? `<p>${escape(active.valuationContext)}</p>` : empty())}
      </article><article class="panel"><h3>Drivers, catalysts and risks</h3>${list(active.drivers)}
      ${details("Catalysts", list(active.catalysts))}${details("Risks", list(active.risks))}</article></div>`) : "") +
    section("Sector comparison", `<div class="panel"><p class="fine"><span class="badge">${escape(editionLabel)}</span> Fundamentals remain the published edition; returns are live where the gateway is available.</p>${sortable("sectors", "Absolute and relative returns use the selected session window.", [
      "Sector","ETF","Absolute","vs SPY","Revenue growth","Earnings growth","Operating margin"
    ], sectors.map(row => [[row.name], [row.etf || null], [row.intervals[period].absolute, move(row.intervals[period].absolute)],
      [row.intervals[period].relative, move(row.intervals[period].relative, "%")],
      ...[row.revenueGrowth, row.earningsGrowth, row.operatingMargin].map(n => [n, n == null ? "—" : fmt(n) + "%"])
    ]))}</div>`) +
    section("ETF flows and breadth", flowsBreadthSection(data));
}

function opportunitiesPage(data) {
  const choices = ["Actionable", "Research watch", "Equity", "ETF"];
  const rows = data.ideas.filter(row => !state.ideaFilter || row.kind === state.ideaFilter ||
    (row.actionable ? "Actionable" : "Research watch") === state.ideaFilter);
  const research = data.research;
  const selector = `<div class="toolbar"><label>Investment view<select data-state="opportunityView">${[
    ["published","Published investment ideas"],["records","Research coverage and investment records"],["discovery","Discovery watchlist"]
  ].map(([key, name]) => option(key,name,state.opportunityView)).join("")}</select></label></div>`;
  const heading = head("Opportunities", "Published ideas, research records and screened candidates have separate eligibility.");
  if (state.opportunityView === "records") {
    const counts = [
      ["Classified", research.classified], ["Eligible", research.eligible], ["Shortlisted", research.shortlisted],
      ["Quantified", research.quantified], ["Research jobs", research.jobs], ["Validated ideas", research.validated]
    ];
    return heading + selector + `<div class="strip">${counts.map(([label,value]) =>
      `<article class="quote"><span>${label}</span><strong>${fmt(value,0)}</strong></article>`).join("")}</div>` +
      section("Investment records", `<div class="panel"><p class="callout">Research verdicts are unpublished evaluations. They are not validated investment recommendations.</p>
      <p class="fine">Report · ${escape(dateTime(data.reportDate))} HKT. Market closes provide context and do not set the valuation basis.</p>
      ${sortable("records", "Targets and return estimates are shown only when supplied by the authoritative record.", [
        "Ticker","Sector","Status","Research verdict","Market close","Bear","Base","Bull","Base return","Target date"
      ], research.records.map(row => [[row.symbol], [row.sector || null], [row.status], [row.verdict || null],
        [row.quote?.close ?? null, row.quote ? `${fmt(row.quote.close)}<div class="fine">${escape(row.quote.date)}</div>` : "—"],
        [row.bear], [row.base], [row.bull], [row.upside, move(row.upside)], [row.targetDate || null]]))}</div>`);
  }
  if (state.opportunityView === "discovery") {
    return heading + selector + section("Discovery watchlist", `<div class="panel"><p class="fine">Screening and selection are research stages. They do not imply a rating.</p>
      ${sortable("funnel","Screened candidates in the current report.", ["Rank","Ticker","Company","Sector","Research status","Screening rationale"],
        research.funnel.map(row => [[row.rank],[row.symbol],[row.name],[row.sector],[row.status],
          [row.reason, `${text(row.reason,"—")}${row.sources.length ? `<div class="fine">${row.sources.map(source => link(source.url,source.name)).join(" · ")}</div>` : ""}`]]))}</div>`) +
      section("Report watchlist", `<div class="panel">${list(data.watchlist)}</div>`);
  }
  return heading + selector +
    `<div class="toolbar"><label>Show<select data-state="ideaFilter">${option("", "All ideas", state.ideaFilter)}
    ${choices.map(value => option(value, value, state.ideaFilter)).join("")}</select></label></div>` +
    ideaCards(rows) + (rows.length ? section("Compare ideas", `<div class="panel">${sortable("ideas", "Approved records supply reference prices and targets.", [
      "Ticker","Company","Stance","Price","Target","Expected return"
    ], rows.map(row => [[row.symbol], [row.name], [row.stance], [row.price], [row.target], [row.upside, move(row.upside)]]))}</div>`) : "") +
    section("Research watchlist", `<div class="panel">${list(data.watchlist)}</div>`);
}

function riskPage(data) {
  const risk = data.riskBands;
  return head("Risk Monitor", "Published downside risks, volatility estimates and positioning evidence.") +
    `<div class="grid"><section class="panel"><h2>Risks to the outlook</h2>${list(data.risks)}</section>
    <section class="panel"><h2>Volatility outlook</h2>${risk ? `<p>Annualized volatility <strong>${fmt(risk.annual)}%</strong></p>
      <p>Five-session one-sigma range <strong>${fmt(risk.fiveDay)}%</strong></p>
      <p class="fine">Volatility describes the magnitude of market moves. It does not forecast their direction.</p>` : empty()}</section></div>` +
    section("Short positioning", `<div class="panel">${positioningSection(data, positioningLive)}
    <p class="fine">Daily short volume measures trading activity. Published short interest measures outstanding positions.</p>
    ${lookup("short", "Short interest lookup")}</div>`) + section("Market scenarios", scenarioSection(data));
}

function newsPage(data) {
  const categories = ["Macro", "Central banks", "Geopolitics", "Corporate developments", "AI and technology",
    "Cybersecurity", "Credit markets", "Energy", "General markets"];
  const terms = state.newsQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const rows = recentNews(data).filter(row => {
    const metadata = [row.title, row.summary, row.source, row.category, ...row.assets, ...row.topics, ...row.sectors].join(" ").toLowerCase();
    return (!state.newsFilter || row.category === state.newsFilter) && terms.every(term => metadata.includes(term));
  });
  return head("News & Catalysts", "Published headlines with original sources and research implications where available.") +
    `<form class="toolbar" data-news-search><label>Search headlines<input name="query" maxlength="100" value="${escape(state.newsQuery)}" placeholder="Headline, ticker or sector"></label>
    <button type="submit">Search</button><label>Topic<select data-state="newsFilter">${option("", "All topics", state.newsFilter)}${categories.map(value =>
      option(value, value, state.newsFilter)).join("")}</select></label></form>
    <p class="fine">${fmt(rows.length,0)} recent headlines${data.nativeAsOf ? " · Updated " + escape(dateTime(data.nativeAsOf)) + " HKT" : ""}</p>` + newsCards(rows) +
    section("Dated catalysts", `<div class="panel"><a href="#calendar">View upcoming economic releases and earnings →</a></div>`);
}

function calendarPage(data) {
  const today = localDay(new Date(), state.timezone);
  const [start, end] = calendarBounds(today, state.window);
  const filtered = pickEvents(data.events, start, end).filter(row => (!state.eventType || row.type === state.eventType) &&
    (!state.importance || row.importance.toLowerCase() === state.importance));
  return head("Calendar", "Economic releases and source-backed earnings dates. Rule-based release estimates are labelled tentative.") +
    `<div class="toolbar"><label>Date window<select data-state="window">
    ${[["today","Today"],["tomorrow","Tomorrow"],["week","This week"],["next","Next week"],["calendarMonth","This month"],["month","Next 30 days"]]
      .map(([key, value]) => option(key, value, state.window)).join("")}</select></label>
    <label>Timezone<select data-state="timezone">${[["Asia/Hong_Kong","Hong Kong"],["America/New_York","New York"],["UTC","UTC"]]
      .map(([key, value]) => option(key, value, state.timezone)).join("")}</select></label>
    <label>Event type<select data-state="eventType">${["","Economic release","Earnings"].map(value =>
      option(value,value || "All events",state.eventType)).join("")}</select></label>
    <label>Importance<select data-state="importance">${["","high","medium"].map(value =>
      option(value,value || "Any importance",state.importance)).join("")}</select></label></div>
    ${data.earningsAvailable ? "" : '<p class="callout">Earnings calendar unavailable. No source-backed announcement dates are in the current feed.</p>'}
    <div class="panel"><h2>${escape(start)}${end !== start ? " – " + escape(end) : ""}</h2>
    ${eventRows(filtered)}</div>`;
}

function lookup(kind, label) {
  return `<form class="toolbar" data-lookup="${kind}"><label>${escape(label)}<input name="ticker" maxlength="12" pattern="[A-Za-z][A-Za-z0-9.\\-]{0,11}" placeholder="Ticker" required autocapitalize="characters"></label>
    <button type="submit">Look up</button></form><div class="lookup-result" role="status"></div>`;
}

function equityPage(data) {
  const symbol = state.symbolFilter.toUpperCase();
  const items = data.ideas.filter(row => row.kind === "Equity" &&
    (!symbol || row.symbol.includes(symbol) || row.name.toUpperCase().includes(symbol)));
  return head("Equity Research", "Company theses and valuation records from published research, with historical market data where available.") +
    `<div class="panel"><h2>Company market history</h2>${lookup("equity", "Company ticker")}</div>
    <div class="toolbar"><label>Filter published research<input data-state="symbolFilter" value="${escape(state.symbolFilter)}" placeholder="Company or ticker"></label></div>
    ${ideaCards(items)}` + section("Research watchlist", `<div class="panel">${list(data.watchlist.filter(row => !symbol || row.includes(symbol)))}</div>`);
}

function archivePage(data) {
  const editions = [{ date: data.reportDate, ...data }, ...payload.archive];
  return head("Research Archive", "Browse available research editions by their publication date.") +
    editions.filter(row => row.date).map((row, index) => `<article class="panel">
    <p class="kicker">${escape(dateTime(row.date))} HKT</p><h2>${text(row.regime, "Market research edition")}</h2>
    <p class="fine">Market data as of ${text(row.asOf)}</p>
    ${details("Investment brief", list(row.brief))}${details("Macro analysis", list(row.macro))}
    ${details("Cross-asset outlook", list(row.outlook))}${details("Risks", list(row.risks))}
    ${index === 0 ? '<a href="#report">Current daily research →</a>' :
      /^data\/public-market-report-\d{8}\.md$/.test(row.reportPath ?? "") ?
        `<a href="${escape(row.reportPath)}">Open archived public report →</a>` : ""}</article>`).join("");
}

document.addEventListener("toggle", async event => {
  const panel = event.target;
  if (!panel.matches?.("[data-public-report]") || !panel.open || panel.dataset.loaded) return;
  const target = panel.querySelector("[role=status]");
  const edition = payload?.current.reportDate;
  panel.dataset.loaded = "loading";
  target.innerHTML = empty("Loading the public market report…");
  try {
    const response = await fetch(publicMarkdown, { cache: "no-cache", signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Unavailable");
    const blocks = (await response.text()).trim().split(/\r?\n\s*\r?\n/);
    if (!edition || blocks[0] !== "# AEGIS Public Market Report" || blocks[1] !== "Research edition: " + edition) {
      throw new Error("Edition unavailable");
    }
    const display = value => escape(value.replace(/\\([\\`*_\[\]<>!#|&])/g, "$1"));
    target.innerHTML = blocks.slice(2).map(block => {
      if (block.startsWith("## ")) return `<h3>${display(block.slice(3))}</h3>`;
      const lines = block.split(/\r?\n/);
      if (lines.every(line => line.startsWith("- "))) {
        return `<ul class="text-list">${lines.map(line => `<li>${display(line.slice(2))}</li>`).join("")}</ul>`;
      }
      return `<p>${display(block)}</p>`;
    }).join("");
    panel.dataset.loaded = "ready";
  } catch {
    target.innerHTML = empty("The readable report for this edition is unavailable. Refresh the dashboard to try again.");
    delete panel.dataset.loaded;
  }
}, true);

const pages = { overview, news: newsPage, markets: marketsPage, sectors: sectorPage, opportunities: opportunitiesPage,
  risk: riskPage, calendar: calendarPage, equity: equityPage, archive: archivePage };

function render(navigate = false) {
  if (!loaded) return;
  resolveMarketChart();
  const hash = location.hash.slice(1);
  const page = Object.hasOwn(aliases, hash) ? aliases[hash] : Object.hasOwn(pages, hash) ? hash : "overview";
  document.title = (page === "overview" ? "" : nav[page] + " · ") + "AEGIS Market Intelligence";
  document.querySelectorAll(".nav a").forEach(anchor => {
    if (anchor.hash === "#" + page) anchor.setAttribute("aria-current", "page");
    else anchor.removeAttribute("aria-current");
  });
  disposeMarketChart();
  disposeEquityChart();
  $("#main").innerHTML = payload ? pages[page](payload.current) :
    head(nav[page], "The investor data feed is currently unavailable.") + empty("Try again when a research edition is available.");
  if (page === "markets") activateMarketsChart();
  if (page === "sectors" || page === "overview") activateSectorsFlows();
  if (page === "risk") activatePositioning();
  if (page === "equity" && state.equitySymbol) {
    const result = $(".lookup-result");
    if (result) {
      result.innerHTML = equityChartMarkup(state.equitySymbol);
      activateEquityChart();
    }
  }
  if (hash === "report") {
    const report = $("#daily-research");
    if (report) {
      report.querySelectorAll("details").forEach((item, index) => { item.open = index === 0; });
      if (navigate) report.scrollIntoView();
    }
  } else if (navigate && hash !== "main") {
    window.scrollTo(0, 0);
    $("#main").focus({ preventScroll: true });
  }
}

document.addEventListener("click", async event => {
  const equityReload = event.target.closest("[data-equity-history-reload]");
  if (equityReload) {
    equityHistoryCache.delete(equityHistoryKey(state.equitySymbol, state.equityWindow));
    await activateEquityChart();
    return;
  }
  const reload = event.target.closest("[data-history-reload]");
  if (reload) {
    historyCache.delete(marketHistoryKey(state.symbol, state.chartWindow));
    await activateMarketsChart();
    return;
  }
  const action = event.target.closest("[data-sort],[data-sector]");
  if (!action) return;
  if (action.dataset.sort) {
    const [id, raw] = action.dataset.sort.split(":");
    const index = Number(raw), previous = state.sort[id];
    state.sort[id] = { index, direction: previous?.index === index ? -previous.direction : 1 };
  } else state.sector = action.dataset.sector;
  const attribute = action.dataset.sort ? "data-sort" : "data-sector";
  const value = action.getAttribute(attribute);
  render();
  document.querySelectorAll(`[${attribute}]`).forEach(element => {
    if (element.getAttribute(attribute) === value) element.focus({ preventScroll: true });
  });
});

document.addEventListener("change", event => {
  const equityToggle = event.target.closest?.("[data-equity-ma-toggle]");
  if (equityToggle) {
    const period = Number(equityToggle.dataset.equityMaToggle);
    const chosen = new Set(activeEquityMaPeriods());
    if (equityToggle.checked) chosen.add(period); else chosen.delete(period);
    state.equityMa = [...chosen].sort((a, b) => a - b);
    equityChartController?.setActiveMAs(state.equityMa);
    return;
  }
  const equityWindow = event.target.closest?.("[data-equity-window]");
  if (equityWindow) {
    state.equityWindow = event.target.value;
    activateEquityChart();
    return;
  }
  const toggle = event.target.closest?.("[data-ma-toggle]");
  if (toggle) {
    const period = Number(toggle.dataset.maToggle);
    const chosen = new Set(activeMaPeriods());
    if (toggle.checked) chosen.add(period); else chosen.delete(period);
    state.ma = [...chosen].sort((a, b) => a - b);
    chartController?.setActiveMAs(state.ma);
    return;
  }
  const key = event.target.dataset.state;
  if (!Object.hasOwn(state, key)) return;
  state[key] = event.target.value;
  render();
  $(`[data-state="${key}"]`)?.focus({ preventScroll: true });
});

// Gateway-only short-positioning lookup (replaces the retired Neon API read).
async function fetchShortAnalyticsLive(symbol) {
  const response = await fetch(`${SHORT_ANALYTICS_GATEWAY}?ticker=${encodeURIComponent(symbol)}`, {
    cache: "no-store", signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error(`Unavailable (${response.status})`);
  const payload = await response.json();
  if (payload?.schema !== "aegis-universe-short-analytics-v1" || payload.ticker !== symbol) {
    throw new Error("Unsupported payload");
  }
  return payload;
}

document.addEventListener("click", async event => {
  const refresh = event.target.closest("[data-refresh-markets]");
  if (!refresh) return;
  refresh.disabled = true;
  await loadUniverseSnapshot({ renderAfter: true });
});

document.addEventListener("submit", async event => {
  if (event.target.matches("[data-news-search]")) {
    event.preventDefault();
    state.newsQuery = String(new FormData(event.target).get("query")).slice(0,100);
    render();
    $("[data-news-search] input")?.focus({ preventScroll: true });
    return;
  }
  const kind = event.target.dataset.lookup;
  if (!kind) return;
  event.preventDefault();
  const result = event.target.nextElementSibling;
  const symbol = String(new FormData(event.target).get("ticker")).trim().toUpperCase();
  if (!/^[A-Z][A-Z0-9.-]{0,11}$/.test(symbol)) {
    result.innerHTML = empty("Enter a valid ticker (letters, digits, dot or hyphen).");
    return;
  }
  if (kind === "equity") {
    state.equitySymbol = symbol;
    state.equityWindow = "max";
    resolveMarketChart();
    result.innerHTML = equityChartMarkup(symbol);
    await activateEquityChart();
    return;
  }
  result.innerHTML = empty("Loading short positioning…");
  try {
    const data = await fetchShortAnalyticsLive(symbol);
    result.innerHTML = `<h3>${escape(symbol)} · Live short positioning</h3>
      <p>Short interest ${fmt(data.shortInterest, 0)} · Days to cover ${fmt(data.daysToCover)}
      · Short interest change ${move(data.siChangePctLatest, "%")}</p>
      <p class="fine">Settlement ${text(data.latestSiSettlementDate, "N/A")} · Publication ${text(data.latestSiPublicationDate, "N/A")} · Short volume ratio ${Number.isFinite(data.shortVolumeRatio) ? fixed(data.shortVolumeRatio, 3) : NA}</p>
      <p class="fine">Live gateway · Analytics date ${text(data.analyticsDate, "N/A")} · Daily FINRA short-sale volume is distinct from settled short interest.</p>`;
  } catch {
    result.innerHTML = empty("No observations are available for that ticker.");
  }
});

window.addEventListener("hashchange", () => render(true));
$(".skip").addEventListener("click", event => {
  event.preventDefault();
  $("#main").focus();
  $("#main").scrollIntoView();
});
try {
  const response = await fetch("data/public-market-report.json", { cache: "no-cache", signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error("Unavailable");
  const data = await response.json();
  if (data.version !== 1 || !data.current || !Array.isArray(data.archive)) throw new Error("Unsupported edition");
  payload = data;
} catch {
  payload = null;
}
baseMarkets = payload?.current?.markets ?? [];
await loadUniverseSnapshot({ renderAfter: false });
loaded = true;
$("#main").setAttribute("aria-busy", "false");
const current = payload?.current;
$("#vintage").innerHTML = current ? `<span>Latest research<b>${escape(dateTime(current.reportDate))} HKT</b></span>
  <span>Market data as of<b>${text(current.asOf)}</b></span><span>Market session<b>${text(current.session, "Published observations")}</b></span>`
  : "<span>Research dates unavailable</span>";
render(location.hash === "#report");
setInterval(() => {
  if (!document.hidden && payload) loadUniverseSnapshot();
}, UNIVERSE_REFRESH_MS);
