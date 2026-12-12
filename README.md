# Market Intelligence Dashboard

Static GitHub Pages dashboard for the Market Intelligence ecosystem.

Live site: https://wkyjim.github.io/market-dashboard/#overview
Repository: https://github.com/wkyjim/market-dashboard
Local path: `C:\Users\User\OneDrive\Coding\DB_builder\market-dashboard`

## Investor redesign preview

From the redesign branch, use a fresh destination for each build. Serve the output
directory only.

```powershell
node scripts/build-investor-preview.mjs ../outputs/investor-preview
python -m http.server 8000 --bind 127.0.0.1 --directory ../outputs/investor-preview
node --test tests/investor-data.test.mjs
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
| Opportunities and Equity Research | `ideas`, `investment_records`, `watchlist` and optional equity history API | A BUY or SELL needs a matching canonical record, a published price and a matching target. Standalone comparison, consensus and statement-history data are still needed for full single-stock research. |
| Risk Monitor | `risks`, `positioning`, prospective `risk_bands` and optional short-interest API | Volatility is presented separately from directional research. |
| Calendar and News | `catalysts`, optional dated `headlines` | Undated items remain on the watchlist. Timed observations require a timezone. Upcoming earnings, economic events and linked headlines require a structured upstream feed. |
| Research Archive | Published release manifests and structured report data | The export keeps investor dates and research prose. Raw manifests and Markdown are excluded. |

The compatibility anchors `#cross-asset`, `#short-positioning`, `#report` and
`#explorer` route to the corresponding investor views.

### Release and rollback

The Dedicated Report Agent remains the source of research. The builder reads its
pointer, checks the released data against the approved manifest, and writes a
separate allowlisted presentation artifact.
It includes an explicit static file inventory and does not copy the release tree.

The current Pages workflow uploads the checkout root, which includes historical
manifests, raw report data, raw Markdown and snapshot files. A branch merge using
that workflow would omit the generated investor feed and would keep those files
public. Production release requires a separately approved publisher and Pages
handoff to regenerate the investor artifact after each canonical release, upload
only that artifact and decide explicitly which historical URLs receive reviewed
public replacements or redirects. Historical files and existing links remain
untouched during preview.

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
