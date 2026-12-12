import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildData } from "./investor-data.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
if (process.argv.length !== 3) throw new Error("Usage: node scripts/build-investor-preview.mjs NEW_OUTPUT_DIRECTORY");
const output = path.resolve(process.argv[2]);
const data = buildData(path.join(root, "data"));
const configuredApi = process.env.MARKET_API_BASE_URL;
let api = "";
if (configuredApi) {
  const url = new URL(configuredApi);
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
    throw new Error("Market API configuration must be a public HTTPS URL");
  }
  api = url.href.replace(/\/+$/, "");
}
// A new directory guarantees there are no raw assets left over from an earlier build.
fs.mkdirSync(output);
const assets = [
  "index.html", "investor.css", "investor.js",
  "assets/images/aegis/investor-hero.webp", "assets/images/aegis/investor-avatar.webp"
];
for (const asset of assets) {
  fs.mkdirSync(path.dirname(path.join(output, asset)), { recursive: true });
  fs.copyFileSync(path.join(root, asset), path.join(output, asset));
}
fs.writeFileSync(path.join(output, "investor-data.json"), JSON.stringify(data) + "\n");
fs.writeFileSync(path.join(output, "config.js"), `window.MARKET_DASHBOARD_CONFIG = Object.freeze({ marketApiBaseUrl: ${JSON.stringify(api)} });\n`);
console.log(`Investor preview built with ${data.current.markets.filter(row => row.value !== null).length} market observations, ${data.current.sectors.length} sectors and ${data.archive.length} archived reports.`);
