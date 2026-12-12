import { assertPublicBundle, byEdition } from "./investor-data.mjs";

const latestMarkdown = "data/public-market-report.md";
const latestJson = "data/public-market-report.json";

function plain(value) {
  return String(value ?? "").replace(/[\r\n\t]+/g, " ").trim()
    .replace(/[\\`*_\[\]<>!#|&]/g, char => "\\" + char);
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
