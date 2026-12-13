import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { buildData, committedReleaseSource, mergeNative, mergeStructured } from "./investor-data.mjs";
import { publicReportFiles } from "./public-report.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
if (![3, 4].includes(process.argv.length)) {
  throw new Error("Usage: node scripts/build-investor-preview.mjs NEW_OUTPUT_DIRECTORY [NATIVE_INPUT_JSON]");
}
const output = path.resolve(process.argv[2]);
const source = committedReleaseSource(root);
const privateDataDir = process.env.INVESTOR_CANONICAL_DATA_DIR;
const stagedDir = process.env.INVESTOR_APPROVED_STAGE_DIR;
if (stagedDir && !privateDataDir) throw new Error("Staged export requires private canonical data");
const data = privateDataDir
  ? buildData(path.resolve(privateDataDir), undefined, stagedDir ? path.resolve(stagedDir) : undefined)
  : buildData(path.join(root, "data"), source);
const nativeUrl = process.env.INVESTOR_NATIVE_DATA_URL;
if (process.argv[3] && nativeUrl) throw new Error("Choose one native data source");
let native;
if (process.argv[3]) native = JSON.parse(fs.readFileSync(process.argv[3], "utf8"));
if (nativeUrl) {
  const url = new URL(nativeUrl);
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
    throw new Error("Native data URL must be HTTPS without embedded credentials");
  }
  const token = process.env.INVESTOR_NATIVE_DATA_TOKEN;
  if (!token) throw new Error("Native data handoff requires the approved read token");
  const response = await fetch(url, {
    redirect: "error", signal: AbortSignal.timeout(10000),
    headers: { Accept: "application/json", Authorization: `Bearer ${token}` }
  });
  if (!response.ok) throw new Error("Native data download failed");
  native = await response.json();
}
if (native) data.current = mergeNative(data.current, native);
if (process.env.INVESTOR_REQUIRE_NATIVE === "1") {
  const age = Date.now() - Date.parse(data.current.nativeAsOf);
  if (!(age >= -300000 && age <= 48 * 3600000) || !data.current.news.length ||
      !data.current.events.some(event => event.type === "Economic release")) {
    throw new Error("Production artifact requires a fresh native news and economic snapshot");
  }
}
// Structured ETF flow and market breadth tables come from the read-only exporter
// (scripts/export-investor-structured.py). They are validated here against the public
// contract before they can reach the site; without the input both tables stay null.
const structuredPath = process.env.INVESTOR_STRUCTURED_TABLES;
if (structuredPath && process.env.INVESTOR_NATIVE_DATA_URL) {
  throw new Error("Structured tables come from the local read-only exporter only");
}
if (structuredPath) {
  data.current = mergeStructured(data.current, JSON.parse(fs.readFileSync(path.resolve(structuredPath), "utf8")));
} else data.current = mergeStructured(data.current, null);
if (process.env.INVESTOR_REQUIRE_STRUCTURED_TABLES === "1" &&
    (!data.current.flowsTable?.rows?.length || !data.current.breadthTable?.observationDate)) {
  throw new Error("Production artifact requires the structured ETF flow and breadth tables");
}
const configuredApi = process.env.MARKET_API_BASE_URL;
let api = "";
if (configuredApi) {
  const url = new URL(configuredApi);
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
    throw new Error("Market API configuration must be a public HTTPS URL");
  }
  api = url.href.replace(/\/+$/, "");
}
const reports = publicReportFiles(data);
// A new directory guarantees there are no raw assets left over from an earlier build.
fs.mkdirSync(output);
const assets = [
  "index.html", "investor.css", "investor.js",
  "assets/images/aegis/investor-hero.webp", "assets/images/aegis/investor-avatar.webp",
  // Original brand URLs are externally documented. They are not loaded by the new dashboard.
  "assets/images/aegis/aegis-avatar.png", "assets/images/aegis/aegis-hero.png",
  "assets/images/aegis/aegis-hero-mobile.png"
];
const config = `window.MARKET_DASHBOARD_CONFIG = Object.freeze({ marketApiBaseUrl: ${JSON.stringify(api)} });\n`;
const version = createHash("sha256");
for (const asset of assets) version.update(fs.readFileSync(path.join(root, asset)));
const assetVersion = version.update(config).digest("hex").slice(0, 16);
for (const asset of assets) {
  if (asset === "index.html") continue;
  fs.mkdirSync(path.dirname(path.join(output, asset)), { recursive: true });
  fs.copyFileSync(path.join(root, asset), path.join(output, asset));
}
const index = fs.readFileSync(path.join(root, "index.html"), "utf8");
fs.writeFileSync(path.join(output, "index.html"), index.replaceAll(
  /(["'])(investor\.css|config\.js|investor\.js|assets\/images\/aegis\/investor-avatar\.webp)\1/g,
  (_, quote, asset) => `${quote}${asset}?v=${assetVersion}${quote}`
));
fs.mkdirSync(path.join(output, "data"));
for (const [file, contents] of reports) fs.writeFileSync(path.join(output, file), contents, { flag: "wx" });
fs.writeFileSync(path.join(output, "config.js"), config);
fs.writeFileSync(path.join(output, ".nojekyll"), "");
// Retain the existing static shell URLs for cached pages. No legacy report data is included.
const legacyStatic = ["app.js", "styles.css"];
for (const file of legacyStatic) fs.writeFileSync(path.join(output, file), source.readPath(file), { flag: "wx" });
const expected = [...assets, ...legacyStatic, ".nojekyll", "config.js", ...reports.keys()].sort();
const actual = fs.readdirSync(output, { recursive: true, withFileTypes: true }).filter(item => item.isFile())
  .map(item => path.relative(output, path.join(item.parentPath, item.name)).replaceAll(path.sep, "/")).sort();
if (JSON.stringify(expected) !== JSON.stringify(actual)) throw new Error("Unexpected public asset inventory");
console.log(`Investor preview built with ${data.current.markets.filter(row => row.value !== null).length} market observations, ${data.current.sectors.length} sectors and ${data.archive.length} archived reports.`);
console.log(`Native coverage: ${data.current.news.length} headlines, ${data.current.events.filter(event => event.type === "Economic release").length} economic events, ${data.current.events.filter(event => event.type === "Earnings").length} earnings events.`);
