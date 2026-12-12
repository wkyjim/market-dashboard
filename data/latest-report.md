# AEGIS AI-First Market Intelligence

> **STALE DATA NOTICE — LAST KNOWN GOOD RELEASE**
> This page is the rolled-back release `release-20261205T102756238058Z`.
> Report data cutoff: **2026-12-04 US cash close**. The 12 December preliminary
> report failed independent QC and is not approved for publication. A corrected
> release will replace this page only after automated and independent QC PASS.

Research generated at: 05 December 2026, 10:27 UTC
Database freshness: equity 2026-12-04 (latest row retrieved 2026-12-05 13:07:41.710745+08:00)
Data cutoff: 2026-12-04 US cash close
Snapshot ID: aegis-staged-aegis-staged-20261205T102604Z

## Executive Summary

- **AI market view: Late-cycle, growth-softening with elevated long-end rates and a risk-off equity tape**
- Dec 4, 2026 was a risk-off session: Nasdaq -2.59%, S&P 500 -1.47%, KOSPI -5.01%, while VIX rose 17.39% to 21.67.
- Rates remain restrictive: 10Y 5.013%, 20Y 5.419%, 2Y 4.802%, with a +0.22 10Y-2Y spread; the effective fed funds rate was 3.89%.
- Inflation and labor data are mixed/sticky: CPI 337.476, core PCE 131.312, unemployment 4.1%, initial claims 203k.
- Credit is calm: HY OAS 3.60%, IG OAS 0.96%, with HYG and JNK roughly flat.
- Crypto and high-beta assets sold off sharply (BTC -14.03%, ETH -12.33%), while gold and long Treasuries rallied.

## Data QC

- Status: **PASS_WITH_WARNINGS**
- Equity session: 0 completed session(s) behind inference date
- Macro session: 2026-12-04 (0 completed session(s) behind inference date)
- Equity provenance: 360 provisional / 12656 canonical
- Breadth lag: 0 session(s); ETF-flow lag: 0 session(s)
- Note: Equity session contains a mix of provisional yfinance and canonical Massive rows.
- External sources: 76 ok / 3 unavailable; retrieved 2026-12-05T10:26:04.823193+00:00

## Idea Discovery

- Eligible US equities universe: 9509; eligible: 9066; transparent shortlist: 20
- Method: independent momentum/dislocation/PE/liquidity buckets; no composite score
- Evidence used: latest close, 20d and 60d price returns, 60d drawdown, trailing P/E, earnings yield, sector-relative P/E, dollar volume, GICS sector
- Not available as verified inputs: verified earnings-revision history for the full universe, FY+2 consensus, structured industry catalyst calendar
- Eligible but not shortlisted: 9046 (outside the top independent momentum, dislocation, valuation and liquidity buckets)
- Included: AAPL (liquidity_leader, sec_sourceable); A (sec_sourceable); ABBV (sec_sourceable); ABNB (sec_sourceable); ABT (sec_sourceable); ACGL (sec_sourceable); ACN (sec_sourceable); ADBE (sec_sourceable); ADI (sec_sourceable); ADM (sec_sourceable); ADP (sec_sourceable); ADSK (sec_sourceable); RCT (top_20d_momentum); GOVX (top_20d_momentum); CCTG (top_20d_momentum); LAB (top_20d_momentum); TGL (top_20d_momentum); ARAI (top_20d_momentum); SLQT (top_20d_momentum); SOS (top_20d_momentum)
- Excluded reasons: {"insufficient_history": 10, "missing_latest_session": 433, "missing_recent_or_latest_price": 443}
- Valuation-quality rejected: []

## Market Snapshot

| Asset | Latest | Change | Observation |
| --- | --- | --- | --- |
| Health Care | 185.38 | +0.64% | No earnings or revision data supplied; relative strength and defensive exposure are the main evidence. |
| Consumer Staples | 92.62 | -0.06% | No earnings or revision data supplied; relative strength and defensive characteristics are the main evidence. |
| Consumer Discretionary | 119.95 | -0.02% | No earnings or revision data supplied; relative strength is the main evidence. |
| Real Estate | 44.36 | +0.50% | No earnings or revision data supplied; relative strength and valuation are the main evidence. |
| Financials | 56.45 | -1.24% | No earnings or revision data supplied; relative weakness and valuation are the main evidence. |
| Utilities | 44.41 | +1.55% | No earnings or revision data supplied; relative strength and below-market trailing valuation are the main evidence. |
| Materials | 52.59 | +0.84% | No earnings or revision data supplied; relative strength and valuation are the main evidence. |
| Industrials | 170.65 | +3.07% | No earnings or revision data supplied; relative strength and valuation are the main evidence. |
| Communication Services | 108.03 | +0.51% | No earnings or revision data supplied; relative strength and below-market trailing valuation are the main evidence. |
| Information Technology | 160.81 | +0.41% | No earnings or revision data supplied; relative weakness and valuation are the main evidence. |
| Energy | 62.91 | +2.01% | No earnings or revision data supplied; relative strength and below-market trailing valuation are the main evidence. |

## Macro, Fiscal, Rates, Liquidity and Credit

- Mixed/softening: real GDP was $24,611.1B (chained 2017 dollars) in July 2026, while the Nov 30 effective fed funds rate was 3.89% and the 10Y-2Y spread was +0.22, indicating a positive but narrow curve. Equity weakness on Dec 4 (Nasdaq -2.59%, S&P 500 -1.47%, KOSPI -5.01%) points to growth/valuation stress, but no direct growth forecast is provided.
- Sticky but not accelerating in the supplied data: CPI was 337.476 (Oct 2026) and core CPI 339.9; core PCE was 131.312 and PCE price index 132.703 (both Oct 2026). No inflation-rate change or forecast is supplied, so the outlook is neutral-to-upside risk rather than a clear disinflation signal.
- Restrictive and data-dependent: the effective federal funds rate was 3.89% on Nov 30, 2026. With inflation indices elevated and long yields near 5%, the policy path is likely to remain cautious; no explicit Fed guidance or forecast is provided.
- High and volatile: the 10Y yield was 5.013% and the 20Y 5.419% on Dec 4, with the 2Y at 4.802%; the 10Y-2Y spread was +0.22. Yields fell modestly on the day (10Y -1.57%, 2Y -1.62%), but the level remains restrictive. The curve is positively sloped but only slightly.
- Stable but not tight: high-yield OAS was 3.60% (Nov 30) and investment-grade OAS 0.96%; HYG was roughly flat (+0.03%) and JNK -0.01% on Dec 4. Credit spreads are not signaling acute stress, though the equity selloff and crypto drawdown warrant caution.
- Neutral-to-supportive at the policy rate level (3.89% effective) with a positive curve, but market liquidity appears stressed by the sharp risk-off move: VIX +17.39% to 21.67, MOVE -2.48% to 90.43, and BTC -14.03% / ETH -12.33%. No balance-sheet or reserve data are supplied.

## Multi-Asset

- Favor defensive and quality equity exposure: Health Care, Consumer Staples, Utilities, and Industrials have shown relative strength, while Information Technology remains weak.
- Use long-duration Treasuries and gold as hedges: TLT and GC=F rallied on Dec 4, but the 10Y near 5% and a +0.22 curve keep duration risk elevated.
- Monitor credit and crypto for spillover: HY OAS at 3.60% and IG OAS at 0.96% are not acute, but a further BTC/ETH drawdown could amplify risk-off flows.
- Treat the equity breadth as supportive but fragile: 64.06% above 50-day and 59.84% above 200-day are constructive, yet the 5-day breadth change and price-breadth divergence warrant caution.

## US Equities and 11 GICS Sectors

Macro source IDs: S001, S002, S003, S004, S005, S006, S007

| GICS sector | Evidence | AI research stance | Source IDs |
| --- | --- | --- | --- |
| Health Care |  | No earnings or revision data supplied; relative strength and defensive exposure are the main evidence. | S053, S057 |
| Consumer Staples |  | No earnings or revision data supplied; relative strength and defensive characteristics are the main evidence. | S056, S058 |
| Consumer Discretionary |  | No earnings or revision data supplied; relative strength is the main evidence. | S059, S061 |
| Real Estate |  | No earnings or revision data supplied; relative strength and valuation are the main evidence. | S060, S062 |
| Financials |  | No earnings or revision data supplied; relative weakness and valuation are the main evidence. | S063, S067 |
| Utilities |  | No earnings or revision data supplied; relative strength and below-market trailing valuation are the main evidence. | S064, S068 |
| Materials |  | No earnings or revision data supplied; relative strength and valuation are the main evidence. | S066, S079 |
| Industrials |  | No earnings or revision data supplied; relative strength and valuation are the main evidence. | S069, S074 |
| Communication Services |  | No earnings or revision data supplied; relative strength and below-market trailing valuation are the main evidence. | S070, S071 |
| Information Technology |  | No earnings or revision data supplied; relative weakness and valuation are the main evidence. | S072, S073 |
| Energy |  | No earnings or revision data supplied; relative strength and below-market trailing valuation are the main evidence. | S076, S078 |

### Sector fundamentals, valuation and earnings

| Sector | 5D rel SPY | 20D rel SPY | 60D rel SPY | Revenue growth median / aggregate / weighted | Earnings growth median / aggregate | Op margin median / aggregate | P/E TTM median (n) | P/E vs 1Y | Breadth >20D | Coverage | Measurement |
| --- | ---: | ---: | ---: | --- | --- | --- | ---: | ---: | ---: | --- | --- |
| Health Care | +0.67% | +0.92% | +15.83% | 7.72% / 7.82% / 7.82% | 10.8% / -8.32% | 14.17% / 5.44% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 61.0% (59) | 100.0% fin / 0.0% verified / 5.0% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Consumer Staples | -0.03% | +2.17% | +15.40% | 5.08% / 6.63% / 6.63% | 11.84% / 7.76% | 13.69% / 8.61% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 59.4% (32) | 93.9% fin / 0.0% verified / 6.1% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Consumer Discretionary | +0.01% | +2.63% | +11.07% | 6.34% / 7.87% / 7.87% | 6.87% / 28.76% | 15.92% / 11.29% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 51.1% (47) | 100.0% fin / 0.0% verified / 4.3% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Real Estate | +0.53% | +0.81% | +6.97% | 7.24% / 12.86% / 12.86% | 18.07% / 28.83% | 24.35% / 27.68% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 46.7% (30) | 100.0% fin / 0.0% verified / 16.7% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Financials | -1.21% | -1.16% | +3.19% | 8.39% / 6.67% / 6.67% | 15.42% / 13.72% | 24.13% / 21.4% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 30.7% (75) | 100.0% fin / 0.0% verified / 1.3% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Utilities | +1.58% | +3.23% | +8.37% | 8.33% / 10.94% / 10.94% | 10.87% / 17.9% | 23.04% / 22.21% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 80.6% (31) | 100.0% fin / 0.0% verified / 6.5% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Materials | +0.87% | +1.17% | +7.54% | 8.04% / 9.11% / 9.11% | 4.34% / 8.6% | 11.33% / 13.58% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 50.0% (24) | 100.0% fin / 0.0% verified / 0.0% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Industrials | +3.10% | +5.70% | +3.99% | 7.96% / 10.47% / 10.47% | 11.3% / 4.96% | 17.34% / 14.43% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 79.5% (83) | 97.6% fin / 0.0% verified / 6.0% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Communication Services | +0.54% | +4.21% | +0.82% | 9.01% / 15.27% / 15.27% | -4.79% / 50.41% | 19.97% / 26.91% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 81.8% (22) | 100.0% fin / 0.0% verified / 4.5% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Information Technology | +0.44% | -0.30% | -9.25% | 17.8% / 30.81% / 30.81% | 38.36% / 65.94% | 21.76% / 33.99% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 69.7% (76) | 100.0% fin / 0.0% verified / 1.3% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Energy | +2.04% | +2.75% | +0.82% | 20.75% / 22.19% / 22.19% | 41.09% / 100.62% | 22.51% / 15.81% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 61.9% (21) | 95.2% fin / 0.0% verified / 0.0% provisional | CLASSIFIED_RESEARCH_UNIVERSE |

Universe definitions: full historical US ticker set 15395; latest priced tickers 13016; classified research issuers 503; screening eligible universe 9066. The 503-name classified research universe is not the entire US equity universe.
Point-in-time note: metrics use the active classified research universe where SEC/price coverage exists. Coverage counts are shown in the table; missing fields are not estimated. Sector performance is measured through the sector ETF proxy, not full constituent returns. Market-cap values are populated for only 360 latest priced rows, so no market-cap-weighted sector aggregate is claimed. TTM periods are issuer-specific and are not calendar-aligned; prior-year comparisons use the nearest TTM observation at least 300 days earlier. SEC facts are deduplicated by CIK, metric and period. Numeric P/E is withheld unless an issuer has independent corporate-action coverage and reconciled quarterly facts; the coverage column shows verified and provisional counts. Unresolved share-basis, non-positive TTM EPS and incomplete action history are excluded from published P/E. P/E vs 1Y and forward valuation are not published. Sources: sec_financials.financial_metrics, public.us_equities, public.us_equities_indicators; sector relative performance uses sector ETF proxies.

### Sector-specific valuation readiness

| Sector | Status | Required metrics | Available metrics | Reason |
| --- | --- | --- | --- | --- |
| Communication Services | PROVISIONAL | GAAP TTM EPS | GAAP EPS (PROVISIONAL) | INDEPENDENT_CORPORATE_ACTION_COVERAGE_INCOMPLETE |
| Consumer Discretionary | PROVISIONAL | GAAP TTM EPS | GAAP EPS (PROVISIONAL) | INDEPENDENT_CORPORATE_ACTION_COVERAGE_INCOMPLETE |
| Consumer Staples | PROVISIONAL | GAAP TTM EPS | GAAP EPS (PROVISIONAL) | INDEPENDENT_CORPORATE_ACTION_COVERAGE_INCOMPLETE |
| Energy | PARTIAL | normalized EPS, operating cash flow, capex | GAAP EPS (PROVISIONAL) | NORMALIZED_EARNINGS_AND_CASH_FLOW_CONTEXT_NOT_VERIFIED |
| Financials | DATA_UNAVAILABLE | P/B, ROE, ROTCE, underwriting, reserves, investment income | — | BANK_INSURER_METRICS_NOT_INGESTED |
| Health Care | PROVISIONAL | GAAP TTM EPS | GAAP EPS (PROVISIONAL) | INDEPENDENT_CORPORATE_ACTION_COVERAGE_INCOMPLETE |
| Industrials | PROVISIONAL | GAAP TTM EPS | GAAP EPS (PROVISIONAL) | INDEPENDENT_CORPORATE_ACTION_COVERAGE_INCOMPLETE |
| Information Technology | PROVISIONAL | GAAP EPS, adjusted EPS, SBC, operating cash flow | GAAP EPS (PROVISIONAL) | GAAP_EPS_PROVISIONAL; ADJUSTED_EPS_SBC_AND_CASH_FLOW_NOT_VERIFIED |
| Materials | DATA_UNAVAILABLE | GAAP TTM EPS | — | INDEPENDENT_CORPORATE_ACTION_COVERAGE_INCOMPLETE |
| Real Estate | DATA_UNAVAILABLE | FFO, AFFO, P/FFO, P/AFFO | — | REIT_METRICS_NOT_INGESTED |
| Utilities | PROVISIONAL | GAAP TTM EPS | GAAP EPS (PROVISIONAL) | INDEPENDENT_CORPORATE_ACTION_COVERAGE_INCOMPLETE |

## Low-P/E vs High-P/E Performance

- DATA_UNAVAILABLE: no independently verified trailing P/E observations for a Low-P/E vs High-P/E comparison. Coverage: verified 0, provisional 22, partial 471, blocked 10. Screening P/E is not substituted.

## ETF Flows and Breadth

- Breadth: {"date": "2026-12-04", "advance_decline_ratio": 1.242, "new_highs": 0, "new_lows": 0}
- ETF flow TLT: 20D z=0.337531993362928, 60D z=0.14823748628234157, state=neutral, price=down, structure=Structural accumulation
- ETF flow SOXX: 20D z=-0.9586126178897041, 60D z=1.8603818282872127, state=neutral, price=flat, structure=Medium-term deterioration
- ETF flow SMH: 20D z=-1.1833582651290566, 60D z=-0.6078963989082043, state=outflow, price=down, structure=Medium-term deterioration; Exceptional institutional selling
- ETF flow SHY: 20D z=-1.4252327760710282, 60D z=-0.16519329962406495, state=neutral, price=flat, structure=Medium-term deterioration
- ETF flow SGOV: 20D z=-0.34425535206720703, 60D z=-1.6635333529379683, state=neutral, price=flat, structure=Medium-term recovery
- ETF flow QUAL: 20D z=-0.28434756817953655, 60D z=2.646664532956521, state=neutral, price=down, structure=Medium-term deterioration; Exceptional institutional buying
- ETF flow LQD: 20D z=0.31878442094887216, 60D z=1.387956457006667, state=neutral, price=down, structure=Structural accumulation
- ETF flow IWM: 20D z=-0.9034583684045056, 60D z=0.9216893642918892, state=outflow, price=up, structure=Medium-term deterioration
- ETF flow IWF: 20D z=2.0837954409986845, 60D z=1.7503198718312873, state=inflow, price=flat, structure=Strong confirmation; Exceptional institutional buying, Strong sponsorship
- ETF flow IWD: 20D z=0.38989567253606683, 60D z=-0.3738626135190717, state=inflow, price=flat, structure=Medium-term recovery

## Stock Ideas

Single-stock research uses reported EPS, forward P/E and company fundamentals. All ideas are research judgments, not validated return predictions.

No qualifying stock ideas this run.

## ETF Ideas

ETF research uses holdings, portfolio valuation and exposure. Single-stock EPS × P/E valuation is not applied to ETFs.

### Relative ETF positioning — no numeric expected return

The following ETFs have portfolio evidence, but verified dividend yield, portfolio earnings growth, valuation change and expense-ratio inputs are insufficient for a numeric expected-return forecast.

- **XLV:** Health care offers defensive exposure in a late-cycle, risk-off tape with elevated long-end rates; the fund's 60-day return of 11.9% and 20-day relative strength of +0.92% contrast with the broad equity selloff, and its top holdings are large, established pharma and health-care names. This is a qualitative defensive tilt, not a valuation or return forecast. (source IDs: S053, S057; coverage: 60.47184%)
- **XLU:** Utilities can provide defensive income and lower cyclical sensitivity as growth softens and rates remain restrictive; the ETF posted a 5-day return of 1.55%, a 20-day return of 2.56%, and the strongest 20-day relative performance among the sector candidates at +3.23%. Its holdings are large regulated utilities and power-related names, though the high-rate backdrop remains a headwind. (source IDs: S064, S068; coverage: 58.3216397%)
- **XLP:** Consumer staples are a defensive sector with relatively stable demand in a growth-softening environment; the ETF returned 11.47% over 60 days and showed +2.17% relative 20-day performance, with a 5-day return of -0.06% indicating resilience rather than a sharp drawdown. Its holdings are large staples and consumer-packaged-goods companies. (source IDs: S056, S058; coverage: 64.0931695%)

No qualifying ETF ideas with numeric expected returns this run.
- XLV: ETF_VALUATION_METHOD_UNAVAILABLE — Numeric return assumptions were withheld; no defensible ETF valuation method was supplied.
- XLU: ETF_VALUATION_METHOD_UNAVAILABLE — Numeric return assumptions were withheld; no defensible ETF valuation method was supplied.
- XLP: ETF_VALUATION_METHOD_UNAVAILABLE — Numeric return assumptions were withheld; no defensible ETF valuation method was supplied.
## Quant Risk Layer

| Field | Value |
| --- | --- |
| Volatility model | vol5_ols_v1 |
| Spike model | spike_logit_v1 |
| As-of date | 2026-11-27 |
| Target window | 2026-11-30 to 2026-12-04 |
| Forecast 5D annualized volatility | 22.14% |
| Historical-vol baseline | 32.40% |
| EWMA baseline | 28.24% |
| Spike probability | 39.40% |
| Spike threshold | 18.50% |
| Status | prospective |
| Forecast ID | e7ce29ad8d72013a |

Risk-only; no directional interpretation or allocation implication.

### Risk-only volatility bands

These are volatility ranges, not directional forecasts.

| Horizon | One-sigma price range | Basis |
| --- | ---: | --- |
| 5 trading sessions | ±3.12% | annualized volatility × √(5/252) |
| 12 months | ±22.14% | annualized volatility |

## Scenarios

- **Scenarios withheld:** Fundamental market scenarios require explicit economic assumptions (growth, inflation, rates, earnings and probability basis). No validated assumption set was supplied; risk-only volatility is not converted into directional return forecasts.
- No directional S&P 500 scenario is published without explicit economic assumptions.

## Positioning

- Favor defensive and quality equity exposure: Health Care, Consumer Staples, Utilities, and Industrials have shown relative strength, while Information Technology remains weak.
- Use long-duration Treasuries and gold as hedges: TLT and GC=F rallied on Dec 4, but the 10Y near 5% and a +0.22 curve keep duration risk elevated.
- Monitor credit and crypto for spillover: HY OAS at 3.60% and IG OAS at 0.96% are not acute, but a further BTC/ETH drawdown could amplify risk-off flows.

## Catalysts

| Date | Event | Why it matters |
| --- | --- | --- |
|  | Dec 4 equity selloff, especially Nasdaq -2.59% and KOSPI -5.01% | macro catalyst |
|  | VIX +17.39% to 21.67 and MOVE -2.48% to 90.43 | macro catalyst |
|  | Crypto liquidation risk: BTC -14.03% to $45,358; ETH -12.33% to $1,412 | macro catalyst |
|  | Long-end yields near 5% (10Y 5.013%, 20Y 5.419%) with a +0.22 10Y-2Y spread | macro catalyst |
|  | Inflation data through Oct 2026 (CPI 337.476; core PCE 131.312) and labor data (unemployment 4.1% in Oct; initial claims 203k on Nov 14) | macro catalyst |

## Key Risks

- Growth disappointment or a sharper equity de-rating, given the Dec 4 selloff and KOSPI -5.01%
- Sticky inflation keeping policy restrictive and long yields elevated
- Credit stress if spreads widen further; HY OAS at 3.60% and IG OAS at 0.96%
- Crypto/asset-liquidation spillover from a 14% BTC drop
- Data gaps: no explicit growth/inflation forecasts, no Fed guidance, and mixed provisional/canonical equity data

## External Source Ledger

| ID | Type | Ticker | Published | Status | URL | Claims |
| --- | --- | --- | --- | --- | --- | --- |
| S001 | macro | macro | 2026-12-03 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFF&cosd=2026-01-01 | Effective federal funds rate (DFF) latest observation 2026-12-03: 3.89 |
| S002 | macro | macro | 2026-12-03 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLH0A0HYM2&cosd=2026-01-01 | US high-yield OAS (BAMLH0A0HYM2) latest observation 2026-12-03: 3.48 |
| S003 | macro | macro | 2026-12-03 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLC0A0CM&cosd=2026-01-01 | US investment-grade OAS (BAMLC0A0CM) latest observation 2026-12-03: 0.93 |
| S004 | macro | macro | 2026-10-01 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCSL&cosd=2026-01-01 | US CPI (CPIAUCSL) latest observation 2026-10-01: 337.476 |
| S005 | macro | macro | 2026-11-01 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE&cosd=2026-01-01 | US unemployment rate (UNRATE) latest observation 2026-11-01: 4.0 |
| S006 | macro | macro | 2026-11-01 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=PAYEMS&cosd=2026-01-01 | US nonfarm payrolls (PAYEMS) latest observation 2026-11-01: 159209 |
| S007 | macro | macro | 2026-12-04 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=T10Y2Y&cosd=2026-01-01 | 10Y-2Y Treasury spread (T10Y2Y) latest observation 2026-12-04: 0.22 |
| S008 | filing | AAPL | 2026-11-09 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000320193&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-09 (accession 0001140361-26-042798); 10-K filed 2026-11-03 (accession 0000320193-26-000026); 8-K filed 2026-11-02 (accession 0000320193-26-000024) |
| S009 | filing | A | 2026-11-23 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001090872&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-23 (accession 0001090872-26-000082); 8-K filed 2026-11-20 (accession 0001193125-26-470278); 8-K filed 2026-09-08 (accession 0001193125-26-384426) |
| S010 | filing | ABBV | 2026-11-03 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001551152&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-03 (accession 0001551152-26-000037); 8-K filed 2026-11-02 (accession 0001104659-26-121322); 8-K filed 2026-10-30 (accession 0001551152-26-000033) |
| S011 | news | AAPL | Fri, 04 Dec 2026 20:58:51 GMT | ok | https://news.google.com/rss/search?q=AAPL+Apple+Inc.+stock&hl=en-US&gl=US&ceid=US:en | APPLE INC (AAPL-USD.SW) Interactive Stock Chart - Yahoo Finance - Yahoo! Finance Canada — Yahoo! Finance Canada (Fri, 04 Dec 2026 20:58:51 GMT); Bill Gates Warns AI Poses Unprecedented Risks - Apple (NASDAQ:AAPL), Microsoft (NASDAQ:MSFT) - Benzinga — Benzinga (Sat, 05 Dec 2026 08:43:19 GMT); Nasdaq-100® Inside the Index: Apple (AAPL) - Nasdaq — Nasdaq (Wed, 02 Dec 2026 10:39:00 GMT) |
| S012 | news | A | Fri, 04 Dec 2026 21:50:00 GMT | ok | https://news.google.com/rss/search?q=A+Agilent+Technologies+stock&hl=en-US&gl=US&ceid=US:en | Agilent Technologies Inc. stock underperforms Friday when compared to competitors despite daily gains - MarketWatch — MarketWatch (Fri, 04 Dec 2026 21:50:00 GMT); Agilent Technologies Stock Price Forecast. Should You Buy A? - StockInvest.us — StockInvest.us (Wed, 02 Dec 2026 08:00:00 GMT); Agilent Technologies Stock Jumps on Higher Demand for Its Lab Devices - Barron's — Barron's (Tue, 24 Nov 2026 08:00:00 GMT) |
| S013 | filing | ABNB | 2026-11-05 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001559720&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-05 (accession 0001559720-26-000032); 8-K filed 2026-11-05 (accession 0001193125-26-449727); 10-Q filed 2026-08-06 (accession 0001559720-26-000027) |
| S014 | filing | AAPL | 2026-11-03 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000320193.json | Diluted EPS 8.98 for period ending 2026-09-26 (filed 2026-11-03) |
| S015 | stock | A | 2026-12-05 | ok | https://finance.yahoo.com/quote/A | Trailing P/E: 35.8; Forward P/E: 24.429121; Forward EPS: 7.54714; Price: 184.37; Market price: 184.37; Market cap: 51964575744; Sector: Healthcare; Trailing Eps: 5.15; Revenue Growth: 0.096; Earnings Growth: 0.042; Gross Margin: 0.54562; Operating Margin: 0.2258; Profit Margin: 0.19295; Return On Equity: 0.20031999; Total Revenue: 7551000064; Market Cap: 51964575744; Consensus EPS FY+1: 7.54714; growth: 0.1234 |
| S016 | stock | AAPL | 2026-12-05 | ok | https://finance.yahoo.com/quote/AAPL | Trailing P/E: 38.51559; Forward P/E: 32.713406; Forward EPS: 10.57273; Price: 345.87; Market price: 345.87; Market cap: 5026245771264; Sector: Technology; Trailing Eps: 8.98; Revenue Growth: 0.117; Earnings Growth: 0.141; Gross Margin: 0.48786; Operating Margin: 0.33009997; Profit Margin: 0.27604; Return On Equity: 1.42257; Total Revenue: 478833999872; Market Cap: 5026245771264; Consensus EPS FY+1: 10.59913; growth: 0.124 |
| S017 | filing | ABBV | 2026-11-03 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001551152.json | Diluted EPS 4.79 for period ending 2026-09-30 (filed 2026-11-03) |
| S018 | filing | A | 2026-09-01 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001090872.json | Diluted EPS 3.55 for period ending 2026-07-31 (filed 2026-09-01) |
| S019 | news | ABBV | Sat, 05 Dec 2026 02:08:00 GMT | ok | https://news.google.com/rss/search?q=ABBV+AbbVie+stock&hl=en-US&gl=US&ceid=US:en | Can Skyrizi and Rinvoq Replace Humira and Sustain AbbVie’s (ABBV) Long-Term Growth? - Yahoo Finance — Yahoo Finance (Sat, 05 Dec 2026 02:08:00 GMT); 3 Reasons to Buy AbbVie Stock Before 2027 Arrives - The Motley Fool — The Motley Fool (Fri, 04 Dec 2026 15:30:02 GMT); What Is The Best Case For AbbVie Stock Now? - Trefis — Trefis (Mon, 30 Nov 2026 12:06:29 GMT) |
| S020 | stock | ABBV | 2026-12-05 | ok | https://finance.yahoo.com/quote/ABBV | Trailing P/E: 49.836487; Forward P/E: 17.847435; Forward EPS: 16.22362; Price: 289.55; Market price: 289.55; Market cap: 511813255168; Sector: Healthcare; Trailing Eps: 5.81; Revenue Growth: 0.103; Earnings Growth: 22.821; Gross Margin: 0.73724; Operating Margin: 0.36635; Profit Margin: 0.15666; Total Revenue: 66013999104; Market Cap: 511813255168; Consensus EPS FY+1: 16.22362; growth: 0.1601 |
| S021 | filing | ABT | 2026-11-16 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000001800&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-16 (accession 0001104659-26-127273); 10-Q filed 2026-11-04 (accession 0001628280-26-070154); 8-K filed 2026-10-21 (accession 0001104659-26-117587) |
| S022 | filing | ABNB | 2026-12-05 | unavailable | https://data.sec.gov/api/xbrl/companyfacts/CIK0001559720.json |  |
| S023 | filing | ACGL | 2026-11-05 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000947484&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-05 (accession 0000947484-26-000159); 10-Q filed 2026-11-04 (accession 0000947484-26-000152); 8-K filed 2026-10-30 (accession 0000947484-26-000140) |
| S024 | stock | ACGL | 2026-12-05 | ok | https://finance.yahoo.com/quote/ACGL | Trailing P/E: 8.6148815; Forward P/E: 10.557569; Forward EPS: 9.97957; Price: 105.36; Market price: 105.36; Market cap: 34297350144; Sector: Financial Services; Trailing Eps: 12.23; Revenue Growth: -0.089; Earnings Growth: -0.157; Gross Margin: 0.3764; Operating Margin: 0.27096; Profit Margin: 0.23309; Return On Equity: 0.18741; Total Revenue: 18777999360; Market Cap: 34297350144; Consensus EPS FY+1: 9.97957; growth: -0.024500001 |
| S025 | stock | ABNB | 2026-12-05 | ok | https://finance.yahoo.com/quote/ABNB | Trailing P/E: 33.857414; Forward P/E: 28.466103; Forward EPS: 6.33947; Price: 180.46; Market price: 180.46; Market cap: 107688099840; Sector: Consumer Cyclical; Trailing Eps: 5.33; Revenue Growth: 0.189; Earnings Growth: 0.427; Gross Margin: 0.83119005; Operating Margin: 0.22493; Profit Margin: 0.23017; Return On Equity: 0.35788; Total Revenue: 13932999680; Market Cap: 107688099840; Consensus EPS FY+1: 6.37836; growth: 0.14310001 |
| S026 | news | ABT | Fri, 04 Dec 2026 21:50:01 GMT | ok | https://news.google.com/rss/search?q=ABT+Abbott+Laboratories+stock&hl=en-US&gl=US&ceid=US:en | Why the Market Dipped But Abbott (ABT) Gained Today - Yahoo Finance — Yahoo Finance (Fri, 04 Dec 2026 21:50:01 GMT); Abbott Laboratories vs. UnitedHealth: Which Healthcare Stock Is a Better Buy for 2027? - Nasdaq — Nasdaq (Fri, 04 Dec 2026 21:10:00 GMT); Abbott Laboratories(ABT) Stock Price Today | Quotes & News - Moomoo — Moomoo (Thu, 03 Dec 2026 17:25:00 GMT) |
| S027 | news | ABNB | Thu, 03 Dec 2026 13:00:06 GMT | ok | https://news.google.com/rss/search?q=ABNB+Airbnb+stock&hl=en-US&gl=US&ceid=US:en | Here is What to Know Beyond Why Airbnb, Inc. (ABNB) is a Trending Stock - Yahoo Finance — Yahoo Finance (Thu, 03 Dec 2026 13:00:06 GMT); Can Airbnb Stock Fall 30%? - Trefis — Trefis (Thu, 03 Dec 2026 11:31:55 GMT); Airbnb vs. Coupang: Which Stock Is a Better Buy for 2027? - The Motley Fool — The Motley Fool (Thu, 03 Dec 2026 16:00:02 GMT) |
| S028 | stock | ABT | 2026-12-05 | ok | https://finance.yahoo.com/quote/ABT | Trailing P/E: 38.735073; Forward P/E: 17.505016; Forward EPS: 5.9303; Price: 103.81; Market price: 103.81; Market cap: 179792855040; Sector: Healthcare; Trailing Eps: 2.68; Revenue Growth: 0.145; Earnings Growth: -0.436; Gross Margin: 0.57171; Operating Margin: 0.15648; Profit Margin: 0.09747; Return On Equity: 0.09137999; Total Revenue: 48228999168; Market Cap: 179792855040; Consensus EPS FY+1: 5.9303; growth: 0.0748 |
| S029 | filing | ACN | 2026-10-16 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001467373&type=10-Q&dateb=&owner=include&count=10 | 10-K filed 2026-10-16 (accession 0001467373-26-000049); 8-K filed 2026-10-14 (accession 0001467373-26-000042); 8-K filed 2026-10-01 (accession 0001467373-26-000037) |
| S030 | filing | ABT | 2026-11-04 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000001800.json | Diluted EPS 1.67 for period ending 2026-09-30 (filed 2026-11-04) |
| S031 | filing | ACGL | 2026-11-04 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000947484.json | Diluted EPS 8.89 for period ending 2026-09-30 (filed 2026-11-04) |
| S032 | filing | ADBE | 2026-09-22 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000796343&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-09-22 (accession 0000796343-26-000156); 8-K filed 2026-09-10 (accession 0000796343-26-000147); 8-K filed 2026-09-08 (accession 0000796343-26-000144) |
| S033 | news | ACGL | Fri, 04 Dec 2026 16:00:06 GMT | ok | https://news.google.com/rss/search?q=ACGL+Arch+Capital+Group+stock&hl=en-US&gl=US&ceid=US:en | Arch Capital (ACGL) Upgraded to Buy: Here's What You Should Know - Yahoo Finance — Yahoo Finance (Fri, 04 Dec 2026 16:00:06 GMT); Arch Capital Group (ACGL) Detracts Amid Industry Pricing Softening and Cycle Management - Yahoo Finance — Yahoo Finance (Mon, 30 Nov 2026 14:42:35 GMT); Arch Capital Group Stock Price Forecast. Should You Buy ACGL? - StockInvest.us — StockInvest.us (Fri, 27 Nov 2026 22:19:52 GMT) |
| S034 | stock | ACN | 2026-12-05 | ok | https://finance.yahoo.com/quote/ACN | Trailing P/E: 18.925516; Forward P/E: 16.153856; Forward EPS: 15.88661; Price: 256.63; Market price: 256.63; Market cap: 151600955392; Sector: Technology; Trailing Eps: 13.56; Revenue Growth: 0.062; Earnings Growth: 0.464; Gross Margin: 0.3205; Operating Margin: 0.16419001; Profit Margin: 0.11279; Return On Equity: 0.26025; Total Revenue: 74183442432; Market Cap: 151600955392; Consensus EPS FY+1: 15.88661; growth: 0.0834 |
| S035 | news | ACN | Fri, 04 Dec 2026 14:56:59 GMT | ok | https://news.google.com/rss/search?q=ACN+Accenture+stock&hl=en-US&gl=US&ceid=US:en | Why Did Accenture Stock Jump? - Trefis — Trefis (Fri, 04 Dec 2026 14:56:59 GMT); Accenture (ACN) Shares Surge Nearly 50% in Q3 as Growing AI Services Counter “AI Victim” Narrative - Yahoo Finance — Yahoo Finance (Wed, 02 Dec 2026 15:39:37 GMT); Here’s How Much You Would Have Made Owning Accenture Stock In The Last 20 Years - Benzinga — Benzinga (Thu, 03 Dec 2026 22:15:38 GMT) |
| S036 | stock | ADBE | 2026-12-05 | ok | https://finance.yahoo.com/quote/ADBE | Trailing P/E: 12.205472; Forward P/E: 7.953881; Forward EPS: 27.48344; Price: 218.6; Market price: 218.6; Market cap: 85079121920; Sector: Technology; Trailing Eps: 17.91; Revenue Growth: 0.129; Earnings Growth: 0.105; Gross Margin: 0.89252996; Operating Margin: 0.36323002; Profit Margin: 0.28048; Return On Equity: 0.61902; Total Revenue: 25969999872; Market Cap: 85079121920; Consensus EPS FY+1: 27.48344; growth: 0.1268 |
| S037 | filing | ADM | 2026-11-03 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000007084&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-03 (accession 0000007084-26-000057); 8-K filed 2026-11-03 (accession 0000007084-26-000054); 8-K filed 2026-08-12 (accession 0001193125-26-345800) |
| S038 | filing | ACN | 2026-10-16 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001467373.json | Diluted EPS 13.56 for period ending 2026-08-31 (filed 2026-10-16) |
| S039 | filing | ADBE | 2026-09-22 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000796343.json | Diluted EPS 13.47 for period ending 2026-08-28 (filed 2026-09-22) |
| S040 | stock | ADM | 2026-12-05 | ok | https://finance.yahoo.com/quote/ADM | Trailing P/E: 12.894531; Forward P/E: 11.454248; Forward EPS: 5.7638; Price: 66.02; Market price: 66.02; Market cap: 31420184576; Sector: Consumer Defensive; Trailing Eps: 5.12; Revenue Growth: 0.096; Earnings Growth: 6.71; Gross Margin: 0.07442; Operating Margin: 0.02912; Profit Margin: 0.02954; Return On Equity: 0.10639; Total Revenue: 84062003200; Market Cap: 31420184576; Consensus EPS FY+1: 5.7638; growth: 0.0105 |

## Sources

- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFF&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLH0A0HYM2&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLC0A0CM&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCSL&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=PAYEMS&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=T10Y2Y&cosd=2026-01-01 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000320193&type=10-Q&dateb=&owner=include&count=10 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001090872&type=10-Q&dateb=&owner=include&count=10 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001551152&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=AAPL+Apple+Inc.+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=A+Agilent+Technologies+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001559720&type=10-Q&dateb=&owner=include&count=10 ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000320193.json ()
- : https://finance.yahoo.com/quote/A ()
- : https://finance.yahoo.com/quote/AAPL ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001551152.json ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001090872.json ()
- : https://news.google.com/rss/search?q=ABBV+AbbVie+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ABBV ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000001800&type=10-Q&dateb=&owner=include&count=10 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000947484&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/ACGL ()
- : https://finance.yahoo.com/quote/ABNB ()
- : https://news.google.com/rss/search?q=ABT+Abbott+Laboratories+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=ABNB+Airbnb+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ABT ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001467373&type=10-Q&dateb=&owner=include&count=10 ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000001800.json ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000947484.json ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000796343&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=ACGL+Arch+Capital+Group+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ACN ()
- : https://news.google.com/rss/search?q=ACN+Accenture+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ADBE ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000007084&type=10-Q&dateb=&owner=include&count=10 ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001467373.json ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000796343.json ()
- : https://finance.yahoo.com/quote/ADM ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000008670&type=10-Q&dateb=&owner=include&count=10 ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000007084.json ()
- : https://news.google.com/rss/search?q=ADI+Analog+Devices+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000006281&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/ADP ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000769397&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/ADI ()
- : https://finance.yahoo.com/quote/ADSK ()
- : https://news.google.com/rss/search?q=ADP+Automatic+Data+Processing+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000008670.json ()
- : https://finance.yahoo.com/quote/XLV ()
- : https://news.google.com/rss/search?q=ADSK+Autodesk+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000006281.json ()
- : https://finance.yahoo.com/quote/XLP ()
- : https://news.google.com/rss/search?q=XLV+Health+Care+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLP+Consumer+Staples+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLY+Consumer+Discretionary+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLRE ()
- : https://finance.yahoo.com/quote/XLY ()
- : https://news.google.com/rss/search?q=XLRE+Real+Estate+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLF ()
- : https://finance.yahoo.com/quote/XLU ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000769397.json ()
- : https://finance.yahoo.com/quote/XLB ()
- : https://news.google.com/rss/search?q=XLF+Financials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLU+Utilities+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLI+Industrials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLC ()
- : https://news.google.com/rss/search?q=XLC+Communication+Services+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLK ()
- : https://news.google.com/rss/search?q=XLK+Information+Technology+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLI ()
- : https://finance.yahoo.com/quote/ACWI ()
- : https://news.google.com/rss/search?q=XLE+Energy+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=ACWI+ACWI+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLE ()
- : https://news.google.com/rss/search?q=XLB+Materials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()

## AI Provenance

- Provider / model: unknown / upstage/solar-mini4:free
- Market research: attempts=None tokens=None (prompt=None, completion=None) runtime=Nones
- Fundamental research: generated this run at this run
- Evidence source dates: {}
- Evidence fingerprint: 
- Source citations are retrieved external records in the ledger above; market values remain from the verified database snapshot.


## Disclosures

- This is research and market intelligence, not investment advice.
- AI conclusions are research judgments, not validated return predictions.
- The frozen risk layer is risk-only and is not used for directional views or allocations.
- Legacy scores are not active inputs or outputs.
