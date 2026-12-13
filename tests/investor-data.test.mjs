import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { assertPublicBundle, buildData, byEdition, committedReleaseSource, date, editionKey,
  FLOW_TABLE_COLUMNS, BREADTH_INDICATORS, mergeNative, mergeStructured, project,
  PUBLIC_ARCHIVE_FIELDS, PUBLIC_CURRENT_FIELDS, releasePath } from "../scripts/investor-data.mjs";
import { publicReportFiles } from "../scripts/public-report.mjs";

test("rejects invalid calendar dates and unsafe pointer paths", () => {
  assert.equal(date("2026-02-30"), "");
  assert.equal(date("2024-02-29"), "2024-02-29");
  assert.equal(releasePath("releases/../report-data.json"), "");
  assert.equal(releasePath("https://example.com/report-data.json"), "");
  assert.ok(releasePath("releases/release-20261212T115028528842Z/report-data.json"));
});

test("derives basis-point changes and excludes observations after the cutoff", () => {
  const data = project({
    ai_meta: { source_dates: { as_of: "2026-12-11" } },
    macro_source_snapshot: { series: {
      US10YT_CMT: { latest_date: "2026-12-11", latest_value: 4.1, observations: [
        { date: "2026-12-10", value: 4 }, { date: "2026-12-12", value: 4.5 }
      ] },
      "CL=F": { latest_date: "2026-12-12", latest_value: 71 },
      "CNY=X": { latest_date: "2026-12-11", latest_value: 7 }
    } }
  });
  const find = symbol => data.markets.find(row => row.symbol === symbol);
  assert.equal(Math.round(find("US10YT_CMT").change), 10);
  assert.equal(find("US10YT_CMT").changeUnit, "bp");
  assert.equal(find("US10YT_CMT").points.length, 2);
  assert.equal(find("CL=F").value, null);
  assert.equal(find("CNH=X").value, null);
});

test("keeps internal metadata and diagnostics outside the presentation payload", () => {
  const data = project({ market_view: "Rates remain restrictive",
    executive_summary: ["Equity breadth narrowed.", "Snapshot ID private", "See C:\\private\\output.txt"],
    sources: [
      { status: "ok", url: "https://trusted.example/filing?secret=hidden", publisher: "Issuer" },
      { status: "ok", url: "https://trusted.example/internal/record" },
      { status: "ok", url: "https://user:password@trusted.example/story" },
      { status: "ok", url: "javascript:alert(1)" }
    ],
    ai_meta: { provider: "private", total_tokens: 3200 },
    lineage: { manifest: "private" }, research_funnel: [{ ticker: "ABCD" }], risk_bands: {
      not_a_directional_forecast: true, forecast_lifecycle: "EXPERIMENTAL", annualized_volatility_pct: 10
    }
  });
  assert.deepEqual(data.brief, ["Equity breadth narrowed."]);
  assert.deepEqual(data.sources, [{ url: "https://trusted.example/filing", name: "Issuer" }]);
  assert.equal(data.riskBands, null);
  assert.doesNotMatch(JSON.stringify(data), /private|secret|password|lineage|total_tokens|research_funnel|ABCD/);
});

test("normalizes zoned events, preserves date-only events, and deduplicates sourced headlines", () => {
  const first = { headline: "Results published", url: "https://issuer.example/news?ref=tracking",
    published_at: "2026-12-07T16:30:00-05:00", relevance: 2 };
  const data = project({ headlines: [first, { ...first, url: "https://mirror.example/news", relevance: 1 },
    { ...first, headline: "Time unspecified", published_at: "2026-12-07T12:00:00" }],
    catalysts: [{ event: "Policy meeting", date: "2026-12-08" },
      { event: "Earnings", timestamp: "2026-12-07T16:30:00-05:00" },
      { event: "Undated thesis catalyst", date: "TBD" }] });
  assert.equal(data.news.length, 1);
  assert.equal(data.news[0].timestamp, "2026-12-07T21:30:00.000Z");
  assert.equal(data.events[0].day, "2026-12-08");
  assert.equal(data.events[0].time, "");
  assert.equal(data.events[1].time, data.news[0].timestamp);
  assert.equal(data.events[2].day, "");
});

test("actionable ideas require the authoritative record and consistent published target", () => {
  const record = { ticker: "ABCD", snapshot_id: "example", status: "RESEARCHED", verdict: "BUY",
    actionable: true, base_target: 125, bear_target: 90, bull_target: 140 };
  const idea = { ticker: "ABCD", stance: "BUY", price: 100, base_target: 125, base_return_pct: 25,
    investment_record: record };
  const data = { snapshot_id: "example", ideas: [idea], investment_records: { ABCD: record } };
  assert.equal(project(data).ideas[0].actionable, true);
  assert.equal(project(data).ideas[0].target, 125);
  assert.equal(project({ ...data, snapshot_id: "mismatch" }).ideas[0].target, null);
  assert.equal(project({ ...data, investment_records: {} }).ideas[0].stance, "Research watch");
  assert.equal(project({ ...data, ideas: [{ ...idea, base_target: 175 }] }).ideas[0].actionable, false);
});

// The approved artifact-only Pages repo no longer carries the internal release pointer or the
// raw release tree (cleanup 7dc58a4). These internal-build tests still run in a checkout that
// has the pointer committed; in the public repo they report an explicit skip instead of failing.
const committedInternalSource = repo => {
  try {
    const source = committedReleaseSource(repo);
    return source.files.includes("current-release.json") ? source : null;
  } catch {
    return null;
  }
};
const SKIP_INTERNAL = "the public artifact-only repository does not carry the internal release pointer";

test("builds an investor edition from the actual selected release and published history", (t) => {
  const repo = fileURLToPath(new URL("../", import.meta.url));
  const source = committedInternalSource(repo);
  if (!source) return t.skip(SKIP_INTERNAL);
  const bundle = buildData(path.join(repo, "data"), source);
  assert.equal(bundle.version, 1);
  assert.equal(bundle.current.sectors.length, 11);
  assert.equal(new Set(bundle.current.sectors.map(row => row.name)).size, 11);
  assert.ok(bundle.current.brief.length);
  assert.ok(bundle.archive.length);
  const output = JSON.stringify(bundle);
  assert.doesNotMatch(output, /"(?:snapshot_id|stage_records|lineage|research_funnel|ai_meta|macro_quality|qc_status)"|[a-z]:\\\\Users|\/workspace\/DB_builder/i);
});

test("native headlines exclude stale articles and deduplicate syndicated versions", () => {
  const title = "Central banks monitor global price pressures ahead of policy decision";
  const feed = mergeNative(project({}), { version: 1, as_of: "2026-12-12T12:00:00Z", events: [],
    headlines: [
      { headline: title, published_at: "2026-12-12T09:00:00Z", url: "https://issuer.example/news/a",
        relevance: 9, topics: ["central bank"], tickers: ["ABCD"], sentiment: "negative", impact: 75 },
      { headline: title + " today", published_at: "2026-12-12T10:00:00Z", url: "https://wire.example/news/b", relevance: 7 },
      { headline: "An expired article", published_at: "2026-12-09T10:00:00Z", url: "https://wire.example/news/c", relevance: 100 }
    ] });
  assert.equal(feed.news.length, 1);
  assert.deepEqual(feed.news[0].assets, ["ABCD"]);
  assert.equal(feed.news[0].category, "Central banks");
  assert.equal(feed.news[0].impact, 75);
  assert.equal(feed.news[0].sentiment, "negative");
});

test("economic dates retain status and earnings require confirmed source evidence", () => {
  const feed = mergeNative(project({ catalysts: [{ event: "Investigate rates", date: "TBD" }] }),
    { version: 1, as_of: "2026-12-12T12:00:00Z", headlines: [], events: [
      { type: "Economic release", event: "CPI", timestamp: "2026-12-15T13:30:00Z", status: "tentative",
        source: "Agency", indicators: ["CPIAUCSL"], raw_payload: { manifest: "private" } },
      { type: "Earnings", ticker: "ABCD", event: "ABCD earnings", date: "2026-12-21", status: "unconfirmed" },
      { type: "Earnings", ticker: "EFGH", event: "EFGH earnings", date: "2026-12-22", status: "confirmed",
        url: "https://issuer.example/events/earnings" }
    ] });
  assert.equal(feed.events.length, 3);
  assert.equal(feed.events[0].status, "tentative");
  assert.deepEqual(feed.events[0].indicators, ["CPIAUCSL"]);
  assert.equal(feed.events[1].ticker, "EFGH");
  assert.equal(feed.events[1].time, "");
  assert.equal(feed.earningsAvailable, true);
  assert.doesNotMatch(JSON.stringify(feed), /raw_payload|private|ABCD/);
});

test("a research BUY is explicitly separate from published ideas and not-researched verdicts are withheld", () => {
  const report = project({ snapshot_id: "example", ai_meta: { source_dates: { latest_equity_date: "2026-12-11" } },
    research_funnel_counts: { validated_recommendations: 0 }, research_funnel: [
      { ticker: "ABCD", triage_status: "TRIAGED_SELECTED", sector: "Information Technology" },
      { ticker: "EFGH", triage_status: "NOT_RESEARCHED", sector: "Utilities" }
    ], investment_records: {
      ABCD: { ticker: "ABCD", snapshot_id: "example", status: "RESEARCHED", verdict: "BUY",
        actionable: true, bear_target: 8, base_target: 13, bull_target: 17 },
      EFGH: { ticker: "EFGH", snapshot_id: "example", status: "NOT_RESEARCHED", verdict: "BUY",
        actionable: true, base_target: 90 }
    }
  });
  const bundle = mergeNative(report, { version: 1, as_of: "2026-12-12T12:00:00Z", headlines: [], events: [],
    research_as_of: "2026-12-11", quotes: [{ ticker: "ABCD", date: "2026-12-11", close: 10.5 },
      { ticker: "EFGH", date: "2026-12-12", close: 70 }] });
  assert.equal(bundle.ideas.length, 0);
  assert.equal(bundle.research.validated, 0);
  assert.equal(bundle.research.quantified, 1);
  assert.deepEqual(bundle.research.records.map(row => [row.verdict, row.bear, row.base, row.bull, row.quote?.date]), [
    ["BUY", 8, 13, 17, "2026-12-11"], ["", null, null, null, undefined]
  ]);
  assert.equal(bundle.research.records[0].upside, null);
});

test("names both public formats from the same approved edition and archives by Hong Kong publication date", () => {
  const current = project({ ai_meta: { generated_at: "2026-12-11T17:00:00Z",
      source_dates: { latest_equity_date: "2026-12-11" } },
    executive_summary: ["Public rates outlook", "Snapshot ID confidential", "<script>alert(1)</script>"],
    investment_records: { INTERNAL: { source: "/workspace/private" } } });
  const archive = [
    { date: "2026-12-11T16:00:00.000Z", brief: ["Same Hong Kong day, earlier release"] },
    { date: "2026-12-05T10:00:00.000Z", brief: ["Earlier published day"], asOf: "2026-12-04" }
  ];
  const files = publicReportFiles({ version: 1, current, archive });
  const json = JSON.parse(files.get("data/public-market-report.json"));
  const markdown = files.get("data/public-market-report.md");
  assert.equal(json.current.reportPath, "data/public-market-report.md");
  assert.ok(markdown.includes("Research edition: " + json.current.reportDate));
  assert.ok(markdown.includes("Market data as of: " + json.current.asOf));
  assert.ok(markdown.includes("Public rates outlook"));
  assert.doesNotMatch(markdown, /<script>|confidential|\/workspace\/private|Same Hong Kong day/);
  assert.doesNotMatch(files.get("data/public-market-report.json"), /confidential|\/workspace\/private/);
  assert.equal(files.get("data/public-market-report-20261212.md"), markdown);
  assert.equal(json.archive[0].reportPath, "");
  assert.equal(json.archive[1].reportPath, "data/public-market-report-20261205.md");
  assert.ok(!files.has("data/latest-report.md"));
  assert.ok(!files.has("investor-data.json"));
});

test("a changed finalized internal Markdown or conflicting pointer blocks public export", t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "aegis-report-test-"));
  const release = "releases/release-20261212T115028Z";
  const target = path.join(directory, release);
  fs.mkdirSync(target, { recursive: true });
  const pointer = path.join(directory, "current-release.json");
  const body = '{ "ai_meta": { "generated_at": "2026-12-12T01:00:00Z" } }';
  const approved = "# Finalized report\n";
  const sha = value => createHash("sha256").update(value).digest("hex");
  const assets = new Map([["latest-report.md", approved], ["report-data.json", body]]);
  const canonical = { schema: "aegis-release-pointer-v1", data: release + "/report-data.json",
    report: release + "/latest-report.md", manifest: release + "/release_manifest.json" };
  function writePointer(value) { fs.writeFileSync(pointer, JSON.stringify(value)); }
  for (const [name, value] of assets) fs.writeFileSync(path.join(target, name), value);
  fs.writeFileSync(path.join(target, "release_manifest.json"), JSON.stringify({
    status: "PUBLISHED", qc_status: "PASS", files: Object.fromEntries([...assets].map(([name, value]) => [name, { sha256: sha(value) }]))
  }));
  t.after(() => {
    for (const name of [...assets.keys(), "release_manifest.json"]) fs.unlinkSync(path.join(target, name));
    fs.unlinkSync(pointer);
    fs.rmdirSync(target);
    fs.rmdirSync(path.dirname(target));
    fs.rmdirSync(directory);
  });
  writePointer(canonical);
  assert.ok(buildData(directory).current.reportDate);
  fs.writeFileSync(path.join(target, "latest-report.md"), approved.replaceAll("\n", "\r\n"));
  assert.throws(() => buildData(directory), /integrity check failed/);
  fs.writeFileSync(path.join(target, "latest-report.md"), "# Different snapshot\n");
  assert.throws(() => buildData(directory), /integrity check failed/);
  writePointer({ ...canonical, report: "latest-report.md" });
  assert.throws(() => buildData(directory), /No supported canonical release pointer/);
});

test("D3 keeps the publication instant separate from the edition identity and never back-fills it", () => {
  const publication = { published_at: "2026-12-12T11:50:50.828636+00:00" };
  const data = { ai_meta: { generated_at: "2026-12-12T10:54:11.221760+00:00",
    source_dates: { latest_equity_date: "2026-12-11" } } };

  const current = project(data, publication);
  assert.equal(current.reportDate, "2026-12-12T10:54:11.221Z");
  assert.equal(current.publishedAt, "2026-12-12T11:50:50.828Z");
  assert.equal(current.asOf, "2026-12-11");
  assert.ok(Date.parse(current.publishedAt) > Date.parse(current.reportDate));

  // The legacy identity fallback is preserved: an edition without ai_meta still keys on
  // its publication instant, while the two clocks stay separately addressable.
  const legacy = project({ ai_meta: {} }, publication);
  assert.equal(legacy.reportDate, "2026-12-12T11:50:50.828Z");
  assert.equal(legacy.publishedAt, "2026-12-12T11:50:50.828Z");

  // Unknown instants are null: never derived from the edition identity, never empty text.
  assert.equal(project(data).publishedAt, null);
  assert.equal(project(data, { published_at: "not-an-instant" }).publishedAt, null);
  assert.equal(project({}).publishedAt, null);

  // A staged release has not been published yet.
  const staged = project(data, { ...publication, staged: true });
  assert.equal(staged.publishedAt, null);
  assert.equal(staged.reportDate, "2026-12-12T10:54:11.221Z");
});

test("D3 orders editions by publication instant and suppresses duplicate archive links", () => {
  assert.equal(editionKey({ reportDate: "2026-12-12T10:54:11.221Z",
    publishedAt: "2026-12-12T11:50:50.828Z" }), "2026-12-12T11:50:50.828Z");
  assert.equal(editionKey({ date: "2026-12-05T10:34:18.015Z" }), "2026-12-05T10:34:18.015Z");
  assert.equal(editionKey({ publishedAt: "garbage", date: "2026-12-05T10:34:18.015Z" }),
    "2026-12-05T10:34:18.015Z");
  const older = { date: "2026-12-11T18:00:00.000Z", publishedAt: "2026-12-11T16:00:00.000Z" };
  const newer = { reportDate: "2026-12-11T16:00:00.000Z", publishedAt: "2026-12-11T17:00:00.000Z" };
  assert.ok(byEdition(older, newer) > 0);
  assert.ok(byEdition(newer, older) < 0);

  const current = project({ ai_meta: { generated_at: "2026-12-11T16:00:00Z",
    source_dates: { latest_equity_date: "2026-12-11" } }, market_view: "Current edition" },
  { published_at: "2026-12-11T17:00:00Z" });
  const archive = [{ date: "2026-12-11T18:00:00.000Z", publishedAt: "2026-12-11T16:00:00.000Z",
    asOf: "2026-12-11", regime: "Later generation, earlier publication", risks: ["keep this"] }];
  const files = publicReportFiles({ version: 1, current, archive });
  const json = JSON.parse(files.get("data/public-market-report.json"));
  const sameDay = files.get("data/public-market-report-20261212.md");
  assert.equal(json.current.reportPath, "data/public-market-report.md");
  assert.ok(sameDay.includes("Current edition"));
  assert.ok(!sameDay.includes("Later generation"));
  assert.equal(json.archive[0].reportPath, "");
  assert.equal(json.archive[0].date, archive[0].date);
  assert.equal(json.archive[0].publishedAt, archive[0].publishedAt);
  assert.equal(new Set(json.archive.map(row => row.date)).size, json.archive.length);
  assert.ok(!json.archive.some(row => row.date === json.current.reportDate));
});

test("D3 carries a real publication instant on the current and every archived edition", (t) => {
  const repo = fileURLToPath(new URL("../", import.meta.url));
  const source = committedInternalSource(repo);
  if (!source) return t.skip(SKIP_INTERNAL);
  const bundle = buildData(path.join(repo, "data"), source);
  assert.equal(bundle.current.reportDate, "2026-12-12T10:54:11.221Z");
  assert.equal(bundle.current.publishedAt, "2026-12-12T11:50:50.828Z");
  assert.ok(Date.parse(bundle.current.publishedAt) > Date.parse(bundle.current.reportDate));
  const known = ["2026-12-05T10:34:18.015Z", "2026-11-29T09:16:15.853Z", "2026-11-28T22:45:31.806Z"];
  const dates = bundle.archive.map(row => row.date);
  assert.ok(dates.length >= known.length);
  for (const date of known) assert.ok(dates.includes(date), "missing historical edition " + date);
  for (const row of bundle.archive) {
    assert.match(row.asOf, /^\d{4}-\d{2}-\d{2}$/);
    if (known.includes(row.date)) assert.equal(row.publishedAt, row.date, "legacy identity fell back to the same instant");
    else assert.ok(!row.publishedAt || Number.isFinite(Date.parse(row.publishedAt)));
  }
  assert.equal(new Set(dates).size, dates.length);
  assert.ok(!dates.includes(bundle.current.reportDate));
  // Identity is not rewritten by the separate clock.
  assert.notEqual(bundle.current.reportDate, bundle.current.publishedAt);
});

test("D4 publishes exactly the investor field allowlist and refuses anything else", (t) => {
  const allowed = new Set(PUBLIC_CURRENT_FIELDS);
  const allowedArchive = new Set(PUBLIC_ARCHIVE_FIELDS);
  assert.equal(allowed.size, PUBLIC_CURRENT_FIELDS.length);
  assert.equal(allowedArchive.size, PUBLIC_ARCHIVE_FIELDS.length);
  const repo = fileURLToPath(new URL("../", import.meta.url));
  const source = committedInternalSource(repo);
  if (!source) return t.skip(SKIP_INTERNAL);
  const bundle = buildData(path.join(repo, "data"), source);
  const projected = Object.keys(bundle.current).filter(key => key !== "reportPath");
  assert.deepEqual(projected.sort(), [...allowed].filter(key => key !== "reportPath").sort());
  for (const row of bundle.archive) {
    for (const key of Object.keys(row)) assert.ok(allowedArchive.has(key), "archive field " + key);
  }
  const current = { ...bundle.current, snapshot_binding: "private" };
  const archive = { ...bundle.archive[0], run_dir: "C:\\private\\run" };
  assert.throws(() => assertPublicBundle({ ...bundle, current }), /Unexpected public current field: snapshot_binding/);
  assert.throws(() => assertPublicBundle({ ...bundle, archive: [archive] }), /Unexpected public archive field: run_dir/);
  assert.throws(() => publicReportFiles({ version: 1, current, archive: bundle.archive }),
    /Unexpected public current field/);
  const output = JSON.stringify({ current: bundle.current, archive: bundle.archive });
  assert.doesNotMatch(output,
    /"(?:snapshot_id|snapshot_binding|section_snapshot_ids|stage_records|lineage|research_funnel|ai_meta|macro_quality|qc_status|release_id|run_dir|pointer|source_timestamps)"|PASS_WITH_WARNINGS/i);
  assert.ok(!/\/workspace\//.test(output));
  assert.ok(!/[a-z]:\\/i.test(output));
});

test("D6 preserves historical data-quality caveats and withholds no edition", (t) => {
  const repo = fileURLToPath(new URL("../", import.meta.url));
  const source = committedInternalSource(repo);
  if (!source) return t.skip(SKIP_INTERNAL);
  const bundle = buildData(path.join(repo, "data"), source);
  const byDate = new Map(bundle.archive.map(row => [row.date, row]));
  const nov29 = byDate.get("2026-11-29T09:16:15.853Z");
  const dec05 = byDate.get("2026-12-05T10:34:18.015Z");
  const nov28 = byDate.get("2026-11-28T22:45:31.806Z");
  assert.ok(nov29.risks.some(line => line.includes("provisional yfinance")));
  assert.ok(dec05.risks.some(line => line.includes("provisional/canonical equity data")));
  assert.ok(nov28.risks.some(line => line.includes("provisional yfinance")));
  // D6 R1: the three historical editions stay public, verbatim, with their material caveat.
  assert.ok(bundle.archive.length >= 3);
  assert.doesNotMatch(JSON.stringify(bundle.current), /yfinance|provisional|canonical/i);
  // clean() must not scrub a material data-quality disclosure.
  assert.deepEqual(project({ risks: [nov29.risks.find(line => line.includes("provisional yfinance"))] }).risks,
    [nov29.risks.find(line => line.includes("provisional yfinance"))]);
});

// ---- Structured ETF flow / market breadth tables -------------------------------------
const structuredFixture = () => ({
  version: 1,
  retrievedAt: "2026-12-13T06:11:15Z",
  flowsTable: {
    observationDate: "2026-12-11",
    retrievedAt: "2026-12-13T06:11:15Z",
    coverage: { tickersMaster: 5, tickersSupported: 3, tickersRequested: 3, tickersCurrent: 2,
      tickersWithData: 2, tickersPublished: 3, tickersStale: 1, tickersUnsupported: 2,
      unsupportedTickers: ["EEM", "IWM"],
      reconciliation: { master: 5, supported: 3, current: 2, stale: 1, unsupported: 2,
        status: "RECONCILED" },
      signalLayerTickers: 1 },
    windowCompleteness: { unverifiedTickers: [] },
    zMethod: { z20: "rolling-z(dailyFlowPctAumWinsorized, window=20, minObs=10)",
      z60: "rolling-z(dailyFlowPctAumWinsorized, window=60, minObs=30)" },
    provenance: { flows: "public.etf_flow_features.flow_1d|flow_5d",
      z: "public.etf_flow_features.flow_zscore_20|flow_zscore_60" },
    omittedFields: [{ field: "marketPrice", reason: "market_price is NULL on 42 of 44 latest rows" }],
    rows: [
      { ticker: "QQQ", observationDate: "2026-12-11", flow1d: 1250000, flow5d: 5000000, flow20d: 12000000,
        flow60d: 20000000, flowPctAum1d: 0.0021, flowPctAum20d: 0.0441, flowPctAum60d: 0.0547,
        z20: -0.4773, z60: -0.4244, return1dPct: 0.1639, return20dPct: -6.2863, price: 146.69,
        priceChangePct: 0.1639, flowState: "Buying Weakness", signalState: "inflow",
        source: "issuer: BlackRock historical", flowMethod: "shares_delta_x_today_nav",
        zeroFlowReason: null, dataQualityScore: 100, flowValid: true,
        observedSessions: 237, windowComplete: { flow20d: true, flow60d: true, z20: true, z60: true },
        calculationStatus: "COMPLETE" },
      { ticker: "SPY", observationDate: "2026-12-11", flow1d: 0, flow5d: -1000000, flow20d: null,
        flow60d: null, flowPctAum1d: 0, flowPctAum20d: null, flowPctAum60d: null, z20: 1.25, z60: null,
        return1dPct: -2.93, return20dPct: -6.19, price: 703.5, priceChangePct: -2.93,
        flowState: "Distribution", signalState: null, source: "issuer: State Street / SPDR navhist",
        flowMethod: "shares_delta_zero_no_creation_redemption", zeroFlowReason: "NO_CREATION_REDEMPTION",
        dataQualityScore: 100, flowValid: true,
        observedSessions: 237, windowComplete: { flow20d: true, flow60d: true, z20: true, z60: true },
        calculationStatus: "COMPLETE" },
      { ticker: "TLT", observationDate: "2026-12-10", flow1d: -3300000000, flow5d: -10000000000,
        flow20d: -2000000000, flow60d: -95000000, flowPctAum1d: -0.0044, flowPctAum20d: -0.0015,
        flowPctAum60d: -0.0021, z20: -0.7, z60: null, return1dPct: -2.93, return20dPct: -6.19,
        price: 703.5, priceChangePct: -2.93, flowState: "Distribution", signalState: null,
        source: "issuer: State Street / SPDR navhist", flowMethod: "shares_delta_x_today_nav",
        zeroFlowReason: null, dataQualityScore: 100, flowValid: true,
        observedSessions: 236, windowComplete: { flow20d: true, flow60d: true, z20: true, z60: true },
        calculationStatus: "COMPLETE" }
    ]
  },
  breadthTable: {
    observationDate: "2026-12-11",
    retrievedAt: "2026-12-13T06:11:15Z",
    universe: { constituents: 503, priceRows: 501, coveragePct: 99.6, indicatorRows50: 497,
      indicatorRows200: 487, indicatorRows20: 501, indicatorCoveragePct: 98.81,
      indicatorRows52wHigh: 486, indicatorRows52wLow: 486 },
    advanceDecline: { advancers: 241, decliners: 258, advanceDeclineRatio: 0.934,
      note: "advancers and decliners need not sum to priceRows" },
    highsLows: { newHighs: 0, newLows: 1, pctNewHighs: 0, pctNewLows: 0.21 },
    movingAverageParticipation: { pctAbove50d: 40.24, pctAbove200d: 49.08, above50: 200,
      above200: 239, pctPositive20d: 22.36, positive20d: 112 },
    index: { spxClose: 7066.1699, spxReturn20dPct: -6.93 },
    changes: { breadth50dChange5d: -23.82, breadth50dChange20d: -29.5,
      breadth200dChange5d: -10.76, breadth200dChange20d: -12.47 },
    divergence: { priceBreadthDivergence: 22.57, standardizedDivergence: 0.5454,
      negativeDivergence: false, bullishDivergence: false, bearishDivergence: false },
    sectorBreadthStatus: "STALE", sectorBreadthObservationDate: "2026-11-09",
    history: [{ date: "2026-12-10", pctAbove50d: 55.5 }, { date: "2026-12-11", pctAbove50d: 40.24 }]
  }
});
const structuredBase = () => project({ ai_meta: { generated_at: "2026-12-12T10:54:11Z",
  source_dates: { latest_equity_date: "2026-12-11" } } });

test("structured ETF flow rows keep authoritative values, nulls and stale observation dates", () => {
  const table = mergeStructured(structuredBase(), structuredFixture()).flowsTable;
  assert.deepEqual(table.rows.map(row => row.ticker), ["QQQ", "SPY", "TLT"]);
  assert.equal(table.coverage.tickersWithData, 2);
  assert.equal(table.coverage.tickersPublished, 3);
  assert.equal(table.coverage.status, "PARTIAL_2_OF_3");
  assert.deepEqual(table.coverage.staleTickers, ["TLT"]);
  assert.equal(table.coverage.tickersMaster, 5);
  assert.equal(table.coverage.tickersSupported, 3);
  assert.equal(table.coverage.tickersCurrent, 2);
  assert.equal(table.coverage.tickersStale, 1);
  assert.equal(table.coverage.tickersUnsupported, 2);
  assert.deepEqual(table.coverage.unsupportedTickers, ["EEM", "IWM"]);
  assert.equal(table.coverage.reconciliation.status, "RECONCILED");
  assert.equal(table.windowCompleteness.status, "COMPLETE");
  assert.deepEqual(table.rows[0].windowComplete,
    { flow20d: true, flow60d: true, z20: true, z60: true });
  assert.deepEqual(table.units, { flow: "USD", flowPctAum: "fractionOfAum", return: "percent",
    z: "z", price: "USD" });
  assert.equal(table.retrievedAt, "2026-12-13T06:11:15.000Z");
  assert.ok(table.zMethod.z60.includes("minObs=30"));
  assert.ok(table.provenance.flows.startsWith("public.etf_flow_features"));
  const spy = table.rows.find(row => row.ticker === "SPY");
  assert.equal(spy.flow20d, null);
  assert.equal(spy.flowPctAum20d, null);
  assert.equal(spy.availability.flow20d, false);
  assert.equal(spy.signalState, null);
  assert.equal(spy.availability.signalState, false);
  assert.equal(spy.flow1d, 0);
  assert.equal(spy.zeroFlowReason, "NO_CREATION_REDEMPTION");
  const tlt = table.rows.find(row => row.ticker === "TLT");
  assert.equal(tlt.stale, true);
  assert.equal(tlt.observationDate, "2026-12-10");
  assert.equal(tlt.z60, null);
  assert.equal(tlt.availability.z60, false);
});

test("a structured table refuses unproven zeros, duplicates, bad ranges and a newer date", () => {
  const reject = (change, pattern) => {
    const fixture = structuredFixture();
    change(fixture);
    assert.throws(() => mergeStructured(structuredBase(), fixture), pattern);
  };
  reject(fixture => { fixture.flowsTable.rows[1].zeroFlowReason = null; }, /zero flow is not provable/);
  reject(fixture => { fixture.flowsTable.rows.push({ ...fixture.flowsTable.rows[0] }); }, /Duplicate public flow ticker/);
  reject(fixture => { fixture.flowsTable.rows[0].z20 = 42; }, /Out-of-range public z20/);
  reject(fixture => { fixture.flowsTable.rows[0].flowPctAum20d = 7; }, /Out-of-range public flowPctAum20d/);
  reject(fixture => { fixture.flowsTable.rows[0].observationDate = "2026-12-12"; }, /Invalid public flow row/);
  reject(fixture => { fixture.flowsTable.observationDate = "2026-12-12"; }, /newer than the edition market cutoff/);
  reject(fixture => { fixture.flowsTable.rows = []; }, /Invalid public flowsTable row count/);
  reject(fixture => { fixture.breadthTable = null; }, /structured tables are incomplete/);
  reject(fixture => { fixture.version = 2; }, /Unsupported structured table payload/);
  // Coverage partition: a missing row, a duplicate key or an overlap must fail closed.
  reject(fixture => { fixture.flowsTable.coverage.tickersMaster = 6; }, /does not reconcile/);
  reject(fixture => { fixture.flowsTable.coverage.tickersCurrent = 3; }, /current or stale count/);
  reject(fixture => { fixture.flowsTable.coverage.unsupportedTickers = ["EEM", "EEM"]; }, /Duplicate unsupported ticker/);
  reject(fixture => { fixture.flowsTable.coverage.unsupportedTickers = ["EEM", "QQQ"]; }, /overlaps the published rows/);
  // A short rolling window must be labelled unverified, never silently published as complete.
  reject(fixture => { fixture.flowsTable.rows[0].windowComplete.z60 = false; }, /window completeness disagrees/);
  reject(fixture => { fixture.flowsTable.rows[0].calculationStatus = "UNVERIFIED_SHORT_WINDOW"; },
    /calculation status disagrees/);
  reject(fixture => { fixture.flowsTable.windowCompleteness.unverifiedTickers = ["QQQ"]; },
    /completeness disagrees with the rows/);
  reject(fixture => { fixture.breadthTable.advanceDecline.advanceDeclineRatio = 2; }, /ratio disagrees/);
  reject(fixture => { fixture.breadthTable.universe.priceRows = 100; }, /exceed the priced universe/);
  // Unsafe text never reaches the payload.
  const poisoned = structuredFixture();
  poisoned.flowsTable.rows[0].source = "C:\\private\\run";
  assert.equal(mergeStructured(structuredBase(), poisoned).flowsTable.rows[0].source, null);
});

test("the breadth table never fabricates an indicator the source cannot carry", () => {
  const table = mergeStructured(structuredBase(), structuredFixture()).breadthTable;
  assert.equal(table.movingAverageParticipation.pctAbove20dma, null);
  assert.equal(table.breadthScore, null);
  assert.equal(table.sectorBreadth, null);
  assert.equal(table.availability.pctAbove20dma, false);
  assert.equal(table.availability.breadthScore, false);
  assert.equal(table.availability.sectorBreadth, false);
  assert.equal(table.availability.advancers, true);
  assert.equal(table.sectorBreadthStatus, "STALE");
  assert.equal(table.sectorBreadthObservationDate, "2026-11-09");
  assert.deepEqual(table.history.map(row => row.date), ["2026-12-10", "2026-12-11"]);
  // A supplied number for a column that does not exist is discarded, never published.
  const supplied = structuredFixture();
  supplied.breadthTable.movingAverageParticipation.pctAbove20dma = 0.42;
  supplied.breadthTable.breadthScore = 3;
  supplied.breadthTable.sectorBreadth = 12.5;
  const sanitized = mergeStructured(structuredBase(), supplied).breadthTable;
  assert.equal(sanitized.movingAverageParticipation.pctAbove20dma, null);
  assert.equal(sanitized.breadthScore, null);
  assert.equal(sanitized.sectorBreadth, null);
});

test("the public pair carries both tables and prints N/A for a missing value", () => {
  const current = mergeStructured(structuredBase(), structuredFixture());
  const files = publicReportFiles({ version: 1, current, archive: [] });
  const markdown = files.get("data/public-market-report.md");
  const bundled = JSON.parse(files.get("data/public-market-report.json"));
  assert.ok(markdown.includes("## ETF flows"));
  assert.ok(markdown.includes("## Market breadth"));
  assert.equal(bundled.current.flowsTable.rows.length, 3);
  assert.equal(bundled.current.breadthTable.observationDate, "2026-12-11");
  const cells = markdown.split("\n").filter(line => line.startsWith("| "));
  assert.equal(cells.length, 5 + 15); // two headers + separators, 3 ETF rows, 13 indicators
  assert.equal(cells[0].split("|").length - 2, FLOW_TABLE_COLUMNS.length);
  const tlt = cells.find(line => line.startsWith("| TLT "));
  assert.match(tlt, /\| N\/A \|/);
  assert.match(tlt, /\| yes \|$/);
  assert.ok(markdown.includes("| % above 20-day average | N/A | percent | N/A | Not reported |"));
  assert.ok(markdown.includes("| Sector breadth | N/A | percent | 2026-11-09 | Stale |"));
  // The AI narrative is separate from the numeric tables and still published.
  assert.ok(Array.isArray(bundled.current.flows));
  assert.doesNotMatch(markdown, /snapshot_id|\/workspace\/|[a-z]:\\/i);
  // An edition without the exporter keeps both tables null rather than empty.
  const plain = project({});
  assert.equal(plain.flowsTable, null);
  assert.equal(plain.breadthTable, null);
  assert.deepEqual(mergeStructured(plain, null), { ...plain, flowsTable: null, breadthTable: null });
});

test("both table contracts publish a stable column and indicator registry", () => {
  assert.equal(FLOW_TABLE_COLUMNS.length, 18);
  assert.equal(BREADTH_INDICATORS.length, 13);
  assert.equal(new Set(FLOW_TABLE_COLUMNS.map(column => column.label)).size, FLOW_TABLE_COLUMNS.length);
  assert.equal(new Set(BREADTH_INDICATORS.map(row => row.key)).size, BREADTH_INDICATORS.length);
  for (const column of FLOW_TABLE_COLUMNS) {
    if (column.kind === "number") assert.ok(Number.isInteger(column.digits) && column.digits > 0);
  }
});

