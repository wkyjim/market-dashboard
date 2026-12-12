# Market Intelligence Dashboard

Static GitHub Pages dashboard for the Market Intelligence ecosystem.

Live site: https://wkyjim.github.io/market-dashboard/#overview
Repository: https://github.com/wkyjim/market-dashboard
Local path: `C:\Users\User\OneDrive\Coding\DB_builder\market-dashboard`

## Investor redesign preview

From the DB_builder root, export native data with the existing read-only audit
profile. Use a fresh output filename and a fresh preview directory. Serve the
preview only.

```powershell
$env:DB_BUILDER_AUDIT_MODE = '1'
$env:PYTHONPATH = (Resolve-Path src).Path
$pointer = Get-Content market-dashboard-redesign/data/current-release.json -Raw | ConvertFrom-Json
$report = Join-Path market-dashboard-redesign/data $pointer.data
python market-dashboard-redesign/scripts/export-investor-native.py outputs/investor-native.json --report $report
node market-dashboard-redesign/scripts/build-investor-preview.mjs outputs/investor-preview outputs/investor-native.json
python -m http.server 8000 --bind 127.0.0.1 --directory outputs/investor-preview
```

Open `http://127.0.0.1:8000/#overview`. Set the existing public
`MARKET_API_BASE_URL` before the build to enable market history, equity history and short-interest
lookup against the existing API. The preview functions without this setting,
with an explicit unavailable state for those lookups. Port 8000 is on the
existing API's local-origin allowlist.

### Data and presentation

| Investor view | Existing release input | Availability |
| --- | --- | --- |
| Overview and detailed research | `executive_summary`, `market_view`, `macro_analysis`, `multi_asset`, `risks`, sourced public links | The current edition supplies investor prose. The page omits internal report sections. |
| Global Markets | `macro_source_snapshot.series`, public source references | Uses instrument-specific units and dated observations. Changes and chart lines need at least two observations. WTI and Brent are futures. Offshore USD/CNH requires its own series. |
| Sectors & Flows | `sectors`, `flows_breadth`, source dates | Absolute and SPY-relative data are optional by window. Flows and breadth are shown as published research prose. |
| Opportunities and Equity Research | `ideas`, `investment_records`, the discovery funnel and optional equity history API | The published list is driven by the report's approved ideas. Separate research records preserve their verdicts and figures. Market closes come from `public.us_equities` bounded by the report's market date. These closes do not set the valuation basis. |
| Risk Monitor | `risks`, `positioning`, prospective `risk_bands` and optional short-interest API | Volatility is presented separately from directional research. |
| News | `public.news_articles`, eligible classifications and `public.security_classification` | Ranks with the existing news scorer. Uses 48 hours of publication timestamps, removes syndicated duplicates, and limits the public feed to 80 articles. The underlying classification records and aggregate `news_signals` stay private. |
| Calendar | `public.economic_release_calendar`, `sec_financials.earnings_calendar` and structured report catalysts | Rule-based times are tentative. The earnings view requires confirmed or official source-linked dates. Filing dates never supply earnings announcement dates. Undated catalysts remain in research detail. |
| Research Archive | Published release manifests and structured report data | The export keeps investor dates and research prose. Raw manifests and Markdown are excluded. |

The compatibility anchors `#cross-asset`, `#short-positioning`, `#report` and
`#explorer` route to the corresponding investor views.

### Release and rollback

The Dedicated Report Agent remains the source of research. The builder pins
the source to the current commit and checks the exact Git blob bytes of the
finalized internal `latest-report.md` and structured data against the same
approved release manifest. It generates the public Markdown from allowlisted
structured fields in that release. It also emits the structured public report
and a daily Markdown archive using Hong Kong publication dates. It does not
copy internal Markdown into the candidate. Git attributes preserve the sealed
bytes in fresh checkouts, including on Windows.

| Path | Role |
| --- | --- |
| `data/public-market-report.json` | Dashboard structured feed |
| `data/public-market-report.md` | Public readable report and source for the `#report` view |
| `data/public-market-report-YYYYMMDD.md` | Latest approved edition per Hong Kong publication day |
| `data/latest-report.md` | Existing production compatibility URL for Telegram and publisher checks. Its content and URL remain unchanged during transition. |
It includes an explicit static file inventory and does not copy the release tree.

The branch prepares an artifact-only Pages workflow. It packages only the verified
`_site` inventory and fails before upload if the approved native feed is missing
or stale. Point `INVESTOR_NATIVE_DATA_URL` at an approved private HTTPS handoff
and configure its read token in the `INVESTOR_NATIVE_DATA_TOKEN` Actions secret.
The token is used only by the build process and stays out of the Pages artifact.
The local exporter stays on the database host. Provisioning that handoff and
scheduling its refresh require separate approval.

The isolated artifact intentionally excludes the internal report, raw manifests
and snapshots. Uploading it over the current Pages root would remove legacy
machine-readable URLs. Keep it in preview during the transition. Approval to
operate the public exporter does not authorize changing Telegram, the publisher
or those URLs. Keep `INVESTOR_PAGES_CUTOVER_APPROVED` unset until a separately
approved production handoff retains the existing legacy responses. See the
[release acceptance record](docs/release-acceptance.md) for active consumers and
rollback criteria.

After visual approval, verify the deployment artifact inventory, the selected
research and market dates, legacy links, and empty states on a staging deployment.
Retain the previous Pages artifact and deployment revision. Roll back the
presentation by redeploying the previous approved artifact if data, navigation
or privacy checks fail. Keep research release pointers and immutable artifacts
under the existing Report Agent recovery procedure.

## Purpose

Market Intelligence presents deterministic market analytics from the PostgreSQL / Neon-backed market data stack. It combines a cross-asset macro tape, OHLCV price-history charting, an AI-first sourced market report, a frozen volatility-risk layer, and unified single-stock short-positioning, price, technical and historical analytics.

Aegis is the dashboard identity: the Market Intelligence Sentinel. The visual system is designed to feel institutional, calm, precise, risk-aware, and data-driven.

Primary message: See clearly. Decide precisely. Act with discipline.

## Project Structure

```text
market-dashboard/
|-- index.html
|-- styles.css
|-- app.js
|-- config.example.js
|-- scripts/
|   `-- build-runtime-config.mjs
|-- assets/
|   `-- images/
|       `-- aegis/
|           |-- aegis-avatar.png
|           |-- aegis-hero.png
|           `-- aegis-hero-mobile.png
|-- data/
|   `-- latest-report.md
|-- .github/
|   `-- workflows/
|       `-- pages.yml
|-- .gitignore
|-- .nojekyll
`-- README.md
```

The site intentionally remains a lightweight static application. CSS and JavaScript were kept in root files to preserve the existing GitHub Pages deployment and reduce risk to the working API integration.

## Data Sources

- Public API base URL: supplied through `MARKET_API_BASE_URL`
- Published report path: `data/latest-report.md`
- Live dashboard URL: `https://wkyjim.github.io/market-dashboard/#overview`

The API is consumed by `app.js` through the generated `config.js`. The generated file is ignored by Git and GitHub Pages creates it from the repository variable `MARKET_API_BASE_URL`. Do not commit API tokens, database URLs, Neon credentials, Telegram tokens, or private config files.

## Main Navigation

The dashboard preserves these hash routes:

```text
#overview
#cross-asset
#report
#explorer
```

These routes are used by the page shell, sidebar, top navigation, browser history, and linked Telegram/dashboard references.

## Aegis Assets

Image assets live under:

```text
assets/images/aegis/aegis-avatar.png
assets/images/aegis/aegis-hero.png
assets/images/aegis/aegis-hero-mobile.png
```

Usage:

- `aegis-avatar.png`: header identity, sidebar sentinel marker, favicon.
- `aegis-hero.png`: desktop overview hero.
- `aegis-hero-mobile.png`: mobile and narrow-tablet overview hero.

Keep the PNG originals in the repository. Optional optimized WebP variants may be added later, but do not remove the supplied PNG files unless all references are updated and visually verified.

## Local Preview

From this folder:

```powershell
$env:MARKET_API_BASE_URL = "https://api.138.2.69.165.sslip.io"
node scripts/build-runtime-config.mjs
python -m http.server 8000
```

Open:

```text
http://localhost:8000
```

For GitHub Pages, configure `MARKET_API_BASE_URL` under `Settings > Secrets and variables > Actions > Variables`. The deployment workflow fails clearly if this variable is absent.

Useful checks:

- `http://localhost:8000/#overview`
- `http://localhost:8000/#cross-asset`
- `http://localhost:8000/#report`
- `http://localhost:8000/#explorer`

## GitHub Pages Deployment

The site deploys from the `main` branch using `.github/workflows/pages.yml`.

The workflow uploads the static repository contents as a GitHub Pages artifact. Preserve relative asset paths so the site works under:

```text
https://wkyjim.github.io/market-dashboard/
```

## Report Publishing

The generated deterministic report is expected at:

```text
data/latest-report.md
```

The DB_builder rule engine now writes its audit-only output to `data/latest-rule-report.md`; the active dashboard report is the AI-first `data/latest-report.md`. The dashboard then renders the report and exposes it to the Telegram bot through the public GitHub Pages URL.

## Ecosystem Architecture

```text
Market data ingestion / PostgreSQL / Neon
-> Render market API
-> AI-first research + frozen risk layer
-> market-dashboard/data/latest-report.md
-> GitHub Pages dashboard
-> Telegram bot report links and commands
```

Related local projects under `C:\Users\User\OneDrive\Coding\DB_builder` include the database/report generator workspace, the Market Dashboard repository, and the standalone Telegram bot repository. Keep independent Git repositories separate.

## Security Notes

- Do not commit `.env` files.
- Do not commit Neon connection strings.
- Do not commit Telegram credentials.
- Do not expose private Render or database configuration in static files.
- Public URLs already used by the dashboard and Telegram bot are safe to document.
