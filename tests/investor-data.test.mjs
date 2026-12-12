import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { buildData, committedReleaseSource, date, mergeNative, project, releasePath } from "../scripts/investor-data.mjs";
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

test("builds an investor edition from the actual selected release and published history", () => {
  const repo = fileURLToPath(new URL("../", import.meta.url));
  const bundle = buildData(path.join(repo, "data"), committedReleaseSource(repo));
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
