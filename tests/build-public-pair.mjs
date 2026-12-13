// Test-only helper: build a real public Markdown/JSON pair from a structured payload so
// the mirrored Python verifier can be exercised against the real renderer.
import fs from "node:fs";
import path from "node:path";
import { mergeStructured, project } from "../scripts/investor-data.mjs";
import { publicReportFiles } from "../scripts/public-report.mjs";

const [payloadPath, outputDirectory] = process.argv.slice(2);
if (!payloadPath || !outputDirectory) throw new Error("Usage: build-public-pair.mjs PAYLOAD OUTPUT_DIR");
const payload = JSON.parse(fs.readFileSync(payloadPath, "utf8"));
const current = mergeStructured(project({
  ai_meta: { generated_at: "2026-12-12T10:54:11Z", source_dates: { latest_equity_date: "2026-12-11" } },
  executive_summary: ["Structured tables published alongside the narrative edition."]
}), payload);
for (const [file, contents] of publicReportFiles({ version: 1, current, archive: [] })) {
  const target = path.join(outputDirectory, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents);
}
