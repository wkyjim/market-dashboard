import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { buildData, date, project, releasePath } from "../scripts/investor-data.mjs";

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
  const bundle = buildData(fileURLToPath(new URL("../data", import.meta.url)));
  assert.equal(bundle.version, 1);
  assert.equal(bundle.current.sectors.length, 11);
  assert.equal(new Set(bundle.current.sectors.map(row => row.name)).size, 11);
  assert.ok(bundle.current.brief.length);
  assert.ok(bundle.archive.length);
  const output = JSON.stringify(bundle);
  assert.doesNotMatch(output, /"(?:snapshot_id|stage_records|lineage|research_funnel|ai_meta|macro_quality|qc_status)"|[a-z]:\\\\Users|\/workspace\/DB_builder/i);
});
