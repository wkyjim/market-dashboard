import { assertPublicBundle, byEdition, BREADTH_INDICATORS, breadthIndicatorStatus,
  FLOW_TABLE_COLUMNS } from "./investor-data.mjs";

const latestMarkdown = "data/public-market-report.md";
const latestJson = "data/public-market-report.json";

function plain(value) {
  return String(value ?? "").replace(/[\r\n\t]+/g, " ").trim()
    .replace(/[\\`*_\[\]<>!#|&]/g, char => "\\" + char);
}

// Markdown table cells carry the same numbers as the public JSON so the mirrored
// verifier can reconcile the pair. A missing value is N/A in both; never 0, never "-".
const formatNumber = (value, digits) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: digits ?? 2 }).format(value);
const tableCell = value => String(value ?? "").replace(/[|\r\n]+/g, " ").trim();
const flowCell = (row, column) => {
  const value = row[column.field];
  if (value === null || value === undefined) return "N/A";
  if (column.kind === "flag") return value ? "yes" : "no";
  if (column.kind === "number") return formatNumber(value, column.digits);
  return tableCell(value);
};
const markdownTable = (headings, rows) => ["| " + headings.join(" | ") + " |",
  "| " + headings.map(() => "---").join(" | ") + " |",
  ...rows.map(row => "| " + row.join(" | ") + " |")].join("\n");

function flowsMarkdown(table) {
  const { coverage } = table;
  return [
    "Coverage: " + coverage.tickersMaster + " master tickers · " + coverage.tickersSupported
      + " with flow support (" + coverage.tickersCurrent + " current, " + coverage.tickersStale
      + " stale) · " + coverage.tickersUnsupported + " unsupported"
      + (coverage.unsupportedTickers.length ? " (" + coverage.unsupportedTickers.join(", ") + ")" : "")
      + ". Observation date: " + table.observationDate + "; " + coverage.tickersPublished
      + " rows published, "
      + (coverage.staleTickers.length
        ? "including " + coverage.staleTickers.length + " stale rows shown at their own observation date ("
          + coverage.staleTickers.join(", ") + ")"
        : "no stale rows"),
    "Flow is in US dollars. Flow/AUM is the rolling 20- or 60-session sum of the daily "
      + "flow/AUM fraction. Returns and the price change are percent. z-scores are standard "
      + "deviations of the daily flow/AUM ratio over a 20- or 60-observation window. "
      + "N/A means the source has no value and is never zero; a zero flow is only published "
      + "when the source proves no creation or redemption. Rolling windows: "
      + (table.windowCompleteness?.unverifiedTickers?.length
        ? "unverified short lookback for " + table.windowCompleteness.unverifiedTickers.join(", ")
        : "every published row carries its full 20/60-session lookback"),
    markdownTable(FLOW_TABLE_COLUMNS.map(column => column.label),
      table.rows.map(row => FLOW_TABLE_COLUMNS.map(column => flowCell(row, column))))
  ].join("\n\n");
}

function breadthMarkdown(table) {
  const rows = BREADTH_INDICATORS.map(indicator => {
    const status = breadthIndicatorStatus(table, indicator.key);
    const value = status.value;
    return [tableCell(indicator.label),
      value === null || value === undefined ? "N/A" : formatNumber(value, indicator.digits),
      tableCell(indicator.unit), tableCell(status.observed), tableCell(status.status)];
  });
  return [
    "Observation date: " + table.observationDate + " · " + table.universe.constituents
      + " constituents, " + table.universe.priceRows + " priced rows. "
      + "An indicator that the source does not carry, or that is older than this session, "
      + "is published as N/A with an explicit status; no value is inferred or zero-filled.",
    markdownTable(["Indicator", "Value", "Unit", "Observed", "Status"], rows)
  ].join("\n\n");
}

function markdown(report) {
  const parts = [
    "# AEGIS Public Market Report",
    "Research edition: " + report.reportDate,
    "Market data as of: " + (report.asOf || "Unavailable")
  ];
  if (report.stale) parts.push("Historical edition. Market observations may have changed.");
  for (const [title, lines] of [
    ["Market regime", [report.regime]],
    ["Investment brief", report.brief],
    ["Macro analysis", report.macro],
    ["Cross-asset outlook", report.outlook],
    ["Risks and monitoring", report.risks],
    ["Undated research catalysts", report.events?.filter(event => !event.time && !event.day)
      .map(event => [event.name, event.implication].filter(Boolean).join(" · "))],
    ["Published investment ideas", report.ideas?.filter(idea => idea.actionable)
      .map(idea => [idea.symbol, idea.name, idea.stance, idea.thesis].filter(Boolean).join(" · "))]
  ]) {
    const entries = (lines ?? []).filter(Boolean);
    if (entries.length) parts.push("## " + title, entries.map(line => "- " + plain(line)).join("\n"));
    else if (title === "Published investment ideas" && report.ideas) parts.push("## " + title, "No investment-ready ideas were published in this edition.");
  }
  if (report.flowsTable) parts.push("## ETF flows", flowsMarkdown(report.flowsTable));
  if (report.breadthTable) parts.push("## Market breadth", breadthMarkdown(report.breadthTable));
  return parts.join("\n\n") + "\n";
}

export function publicReportFiles(bundle) {
  assertPublicBundle(bundle);
  const { current, archive } = bundle;
  if (!current.reportDate) throw new Error("The approved research edition has no timestamp");
  const daily = new Map();
  // D3/R3: rank by publication instant, falling back to the edition identity.
  const dated = [...archive.map(row => ({ ...row, reportDate: row.date })), current].sort(byEdition);
  const archiveDate = new Intl.DateTimeFormat("en", { timeZone: "Asia/Hong_Kong", year: "numeric",
    month: "2-digit", day: "2-digit" });
  for (const report of dated) {
    const parts = archiveDate.formatToParts(new Date(report.reportDate));
    const day = ["year", "month", "day"].map(type => parts.find(part => part.type === type).value).join("");
    if (!daily.has(day)) daily.set(day, report);
  }
  const files = new Map([[latestMarkdown, markdown(current)]]);
  const archiveLinks = new Map();
  for (const [day, report] of daily) {
    const file = `data/public-market-report-${day}.md`;
    files.set(file, markdown(report));
    archiveLinks.set(report.reportDate, file);
  }
  files.set(latestJson, JSON.stringify({
    ...bundle, current: { ...current, reportPath: latestMarkdown },
    archive: archive.map(report => ({ ...report, reportPath: archiveLinks.get(report.date) ?? "" }))
  }) + "\n");
  return files;
}
