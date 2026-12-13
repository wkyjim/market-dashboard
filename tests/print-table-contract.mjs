import { BREADTH_INDICATORS, FLOW_TABLE_COLUMNS } from "../scripts/investor-data.mjs";

// Test-only contract dump: the Python verifier mirrors these definitions, and
// tests/test_public_report_handoff.py compares both sides so drift fails closed.
console.log(JSON.stringify({
  flow: FLOW_TABLE_COLUMNS.map(({ label, field, kind, digits = 0 }) => [label, field, kind, digits]),
  breadth: BREADTH_INDICATORS.map(({ label, key, path, unit, kind, digits }) =>
    [label, key, path, unit, kind, digits])
}));
