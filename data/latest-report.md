# AEGIS AI-First Market Intelligence

Research generated at: 12 December 2026, 10:54 UTC
Database freshness: equity 2026-12-11 (latest row retrieved 2026-12-12 13:09:45.622573+08:00)
Data cutoff: 2026-12-11 US cash close
Snapshot ID: aegis-hourly-20261212T093404Z

## Executive Summary

- **AI market view: research judgment only**
- The macro regime is late-cycle and high-rate, with a positively sloped curve and contained credit stress.
- The labor market is cooling modestly: unemployment was 4.0% in Nov 2026 and payrolls were 159,209 thousand, down from 159,293 thousand in Oct 2026.
- Inflation is anchored near target: CPI was 337.196 in Nov 2026 and 5-year/10-year breakevens were both 2.09% on 2026-12-11.
- The effective federal funds rate was 4.14% on 2026-12-10; the 2-year was 4.74% and the 10-year 4.88% on 2026-12-11.
- Risk sentiment is risk-on with caution: equities were firm, VIX was 23.25, high-yield OAS was 3.76% and investment-grade OAS was 0.97%.

## Data QC

- Status: **PASS_WITH_WARNINGS**
- Equity session: 0 completed session(s) behind inference date
- Macro session: 2026-12-11 (0 completed session(s) behind inference date)
- Equity provenance: 362 provisional / 12675 canonical
- Breadth lag: 0 session(s); ETF-flow lag: 0 session(s)
- Note: Equity session contains a mix of provisional yfinance and canonical Massive rows.
- External sources: 78 ok / 1 unavailable; retrieved 2026-12-12T10:46:07.484416+00:00

## Idea Discovery

- S&P 500 universe: 503; eligible: 499; transparent shortlist: 20
- Method: independent momentum/dislocation/PE/liquidity buckets; no composite score
- Evidence used: latest close, 20d and 60d price returns, 60d drawdown, trailing P/E, earnings yield, sector-relative P/E, dollar volume, GICS sector
- Not available as verified inputs: verified earnings-revision history for the full universe, FY+2 consensus, structured industry catalyst calendar
- Eligible but not shortlisted: 479 (outside the top independent momentum, dislocation, valuation and liquidity buckets)
- Included: PANW (top_20d_momentum); FTNT (top_20d_momentum); CHTR (top_20d_momentum); AXON (top_20d_momentum); AKAM (top_20d_momentum); FFIV (top_20d_momentum); BIIB (top_20d_momentum); CSCO (top_20d_momentum); SNDK (largest_20d_dislocation); AMD (largest_20d_dislocation); WSM (largest_20d_dislocation); LYB (largest_20d_dislocation); COIN (largest_20d_dislocation); NOW (largest_20d_dislocation); CRM (largest_20d_dislocation); ORCL (largest_20d_dislocation); NVDA (liquidity_leader); MU (liquidity_leader); AVGO (liquidity_leader); META (liquidity_leader)
- Excluded reasons: {"missing_recent_or_latest_price": 4}
- Valuation-quality rejected: []

## Market Snapshot

| Asset | Latest | Change | Observation |
| --- | --- | --- | --- |
| Health Care | 179.46 | -3.19% | Revenue growth is solid at a 7.8% median and 7.82% aggregate, operating margins are 13.78% median and 5.43% aggregate, and 20-day breadth is weak at 20.3%; the aggregate earnings decline is a caution. |
| Consumer Staples | 89.28 | -3.61% | Revenue growth is 5.08% median and 6.63% aggregate, operating margins are 13.69% median and 8.61% aggregate, and 20-day breadth is 34.4%; fundamentals are stable but not exceptional. |
| Consumer Discretionary | 115.27 | -3.90% | Revenue growth is 6.34% median and 7.87% aggregate, operating margins are 15.92% median and 11.29% aggregate, and 20-day breadth is 29.2%; fundamentals are adequate but not standout. |
| Real Estate | 43.57 | -1.78% | Revenue growth is 7.24% median and 12.86% aggregate, operating margins are 24.35% median and 27.68% aggregate, and 20-day breadth is 23.3%; fundamentals are strong but breadth is weak. |
| Financials | 54.31 | -3.79% | Revenue growth is 8.39% median and 6.67% aggregate, operating margins are 24.13% median and 21.40% aggregate, and 20-day breadth is weak at 11.8%; fundamentals are solid but participation is poor. |
| Utilities | 41.81 | -5.85% | Revenue growth is 8.33% median and 10.91% aggregate, operating margins are 23.04% median and 22.21% aggregate, and 20-day breadth is very weak at 10.0%; fundamentals are solid but participation is poor. |
| Materials | 49.86 | -5.19% | Revenue growth is 8.04% median and 9.11% aggregate, operating margins are 11.33% median and 13.58% aggregate, and 20-day breadth is 16.7%; fundamentals are adequate but participation is weak. |
| Industrials | 163.53 | -4.17% | Revenue growth is 7.96% median and 10.47% aggregate, operating margins are 17.34% median and 14.43% aggregate, and 20-day breadth is 31.3%; fundamentals are adequate with moderate participation. |
| Communication Services | 110.98 | +2.73% | Revenue growth is 9.01% median and 15.27% aggregate, operating margins are 19.97% median and 26.91% aggregate, and 20-day breadth is strong at 63.6%; the median earnings decline is a caution despite strong aggregate growth. |
| Information Technology | 156.07 | -2.95% | Revenue growth is 17.80% median and 30.81% aggregate, operating margins are 21.76% median and 33.99% aggregate, and 20-day breadth is weak at 18.4%; fundamentals are strong but participation is poor. |
| Energy | 58.82 | -6.50% | Revenue growth is 20.75% median and 22.19% aggregate, operating margins are 22.51% median and 15.81% aggregate, and 20-day breadth is zero; fundamentals are strong but participation is absent. |

## Macro, Fiscal, Rates, Liquidity and Credit

- Mixed but resilient: unemployment fell to 4.0% in Nov 2026 from 4.1% in Oct 2026, while nonfarm payrolls were 159,209 thousand in Nov 2026 versus 159,293 thousand in Oct 2026. GDP was 24,611.077 billion in Q3 2026 (2026-07-01), the latest available. Initial claims were 181,000 in the week to 2026-11-28 and continuing claims 1,730,000 as of 2026-11-21, indicating no sharp labor-market deterioration.
- Inflation appears anchored near target: CPI was 337.196 in Nov 2026 versus 337.476 in Oct 2026, and 5-year and 10-year breakevens were both 2.09% on 2026-12-11. Core CPI was 339.9 in Oct 2026 and core PCE was 131.312 in Oct 2026, but these are older observations and do not establish a recent trend.
- The effective federal funds rate was 4.14% on 2026-12-10. With inflation near target and the labor market cooling modestly, the policy stance is restrictive but not tightening; the data do not show an imminent hike or an aggressive easing cycle.
- The 2-year was 4.74% and the 10-year 4.88% on 2026-12-11, with the 10Y-2Y spread at +0.14 percentage points. The 30-year was 5.26% and the 20-year 5.30%, so the curve is positively sloped but long-end yields remain elevated. The MOVE index was 87.59, suggesting relatively contained rate volatility.
- Credit spreads are tight: high-yield OAS was 3.76% and investment-grade OAS 0.97% on 2026-12-10. HYG was 76.12, LQD 103.79, JNK 91.11 and IWD 248.58, consistent with supportive credit conditions rather than stress.
- Liquidity conditions appear supportive: the dollar index was 105.493, EUR/USD 1.0791, GBP/USD 1.2918, AUD/USD 0.6526, USD/CNY 6.6803 and USD/JPY 161.37 on 2026-12-11. Gold was 3,753.40 and WTI 76.95, with natural gas at 4.001 and Brent at 82.74. No liquidity stress indicators are present in the supplied data.
- Market volatility: the frozen 5-day forecast volatility is 0.2390, below the historical baseline of 0.2772 and below the EWMA baseline of 0.2452; the spike probability is 0.5215 against a 0.1850 threshold. The forecast is prospective and not yet realized; the frozen risk layer is risk-only.

### Macro Source Snapshot

Latest dated observation per series; these values override older rows.

| Series | Latest date | Latest value | Rule |
| --- | --- | ---: | --- |
| 000001.SS | 2026-12-11 | 3629.0979 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| AUDUSD=X | 2026-12-11 | 0.6526 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| BAMLC0A0CM | 2026-12-10 | 0.97 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| BAMLH0A0HYM2 | 2026-12-10 | 3.76 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| BTC-USD | 2026-12-11 | 46930.4453 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| BZ=F | 2026-12-11 | 82.74 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| CCSA | 2026-11-21 | 1730000.0 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| CHFUSD=X | 2026-12-11 | 1.1594 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| CIHc1 | 2026-12-11 | 2793.4 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| CL=F | 2026-12-11 | 76.95 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| CNY=X | 2026-12-11 | 6.6803 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| CPIAUCSL | 2026-11-01 | 337.196 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| CPILFESL | 2026-10-01 | 339.9 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| DFF | 2026-12-10 | 4.14 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| DX-Y.NYB | 2026-12-11 | 105.493 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ES=F | 2026-12-11 | 7082.75 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ETH-USD | 2026-12-11 | 1448.6273 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| EURUSD=X | 2026-12-11 | 1.0791 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| GBPUSD=X | 2026-12-11 | 1.2918 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| GC=F | 2026-12-11 | 3753.3999 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| GDPC1 | 2026-07-01 | 24611.077 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| HG=F | 2026-12-11 | 5.4885 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| HK50 | 2026-12-11 | 22208.0 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| HKD=X | 2026-12-11 | 7.83 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| HYG | 2026-12-11 | 76.12 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ICSA | 2026-11-28 | 181000.0 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| IEF | 2026-12-11 | 91.73 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| IWD | 2026-12-11 | 248.58 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| IWF | 2026-12-11 | 106.77 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| JNK | 2026-12-11 | 91.11 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| JPY=X | 2026-12-11 | 161.37 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| KOR200c1 | 2026-12-11 | 779.95 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| LQD | 2026-12-11 | 103.79 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| NG=F | 2026-12-11 | 4.001 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| NIY=F | 2026-12-11 | 58700.0 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| NQ=F | 2026-12-11 | 26348.5 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| NZDUSD=X | 2026-12-11 | 0.5385 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| PAYEMS | 2026-11-01 | 159209.0 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| PCEPI | 2026-10-01 | 132.703 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| PCEPILFE | 2026-10-01 | 131.312 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| RSP | 2026-12-11 | 211.91 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| RTY=F | 2026-12-11 | 2650.2 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| SGD=X | 2026-12-11 | 1.2967 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| SHY | 2026-12-11 | 81.43 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| SI=F | 2026-12-11 | 43.885 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| T10Y2Y | 2026-12-11 | 0.14 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| T10YIE | 2026-12-11 | 2.09 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| T5YIE | 2026-12-11 | 2.09 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| TLT | 2026-12-11 | 81.78 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| UNRATE | 2026-11-01 | 4.0 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| US10YT=X | 2026-12-11 | 4.894 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| US10YT_CMT | 2026-12-11 | 4.88 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| US20YT=X | 2026-12-11 | 5.316 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| US20YT_CMT | 2026-12-11 | 5.3 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| US2YT=X | 2026-12-11 | 4.761 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| US2YT_CMT | 2026-12-11 | 4.74 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| US30YT=X | 2026-12-11 | 5.279 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| US30YT_CMT | 2026-12-11 | 5.26 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| US3YT=X | 2026-12-11 | 4.746 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| US3YT_CMT | 2026-12-11 | 4.72 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| US5YT=X | 2026-12-11 | 4.741 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| US5YT_CMT | 2026-12-11 | 4.73 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| US7YT=X | 2026-12-11 | 4.805 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| US7YT_CMT | 2026-12-11 | 4.8 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| YM=F | 2026-12-11 | 49102.0 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^DJI | 2026-12-11 | 48993.8789 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^FCHI | 2026-12-11 | 8230.29 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^FTSE | 2026-12-11 | 10790.9199 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^FVX | 2026-12-11 | 4.734 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^GDAXI | 2026-12-11 | 25315.5996 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^GSPC | 2026-12-11 | 7066.1699 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^HSI | 2026-12-11 | 22227.4102 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^IXIC | 2026-12-11 | 23587.9609 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^KS11 | 2026-12-11 | 5064.3198 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^MOVE | 2026-12-11 | 87.5938 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^N225 | 2026-12-11 | 57564.6094 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^NDX | 2026-12-11 | 26312.8457 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^RUT | 2026-12-11 | 2646.1592 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^SKEW | 2026-12-11 | 140.92 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^TNX | 2026-12-11 | 4.883 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^TYX | 2026-12-11 | 5.267 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |
| ^VIX | 2026-12-11 | 23.25 | LATEST_DATED_OBSERVATION_PER_SERIES; NEVER_BLEND_UNDATED_VALUES |

## Multi-Asset

- Late-cycle, high-rate conditions with a positively sloped curve and contained credit stress favor selective risk exposure over broad beta, with quality and communication services relative strength versus information technology and energy.
- Restrictive but not tightening policy, anchored inflation and contained rate volatility argue against a near-term hike or aggressive easing call; long-end yields remain elevated, so duration is not uniformly attractive.
- Tight credit spreads and supportive liquidity reduce near-term credit-stress risk, but mixed flows and weak breadth mean spread tightness should not be read as a broad credit rally.
- Key risks are a labor-market reversal, a rise in long yields or curve flattening, spread widening, and a jump in VIX or SKEW; the data do not support a directional forecast.

## US Equities and 11 GICS Sectors

Macro source IDs: S001, S002, S003, S004, S005, S006, S007

| GICS sector | Evidence | AI research stance | Source IDs |
| --- | --- | --- | --- |
| Health Care | Not produced this run: no supported evidence cell. | Revenue growth is solid at a 7.8% median and 7.82% aggregate, operating margins are 13.78% median and 5.43% aggregate, and 20-day breadth is weak at 20.3%; the aggregate earnings decline is a caution. | S064 |
| Consumer Staples | Not produced this run: no supported evidence cell. | Revenue growth is 5.08% median and 6.63% aggregate, operating margins are 13.69% median and 8.61% aggregate, and 20-day breadth is 34.4%; fundamentals are stable but not exceptional. | S057, S058 |
| Consumer Discretionary | Not produced this run: no supported evidence cell. | Revenue growth is 6.34% median and 7.87% aggregate, operating margins are 15.92% median and 11.29% aggregate, and 20-day breadth is 29.2%; fundamentals are adequate but not standout. | S060, S061 |
| Real Estate | Not produced this run: no supported evidence cell. | Revenue growth is 7.24% median and 12.86% aggregate, operating margins are 24.35% median and 27.68% aggregate, and 20-day breadth is 23.3%; fundamentals are strong but breadth is weak. | S059, S062 |
| Financials | Not produced this run: no supported evidence cell. | Revenue growth is 8.39% median and 6.67% aggregate, operating margins are 24.13% median and 21.40% aggregate, and 20-day breadth is weak at 11.8%; fundamentals are solid but participation is poor. | S063, S065 |
| Utilities | Not produced this run: no supported evidence cell. | Revenue growth is 8.33% median and 10.91% aggregate, operating margins are 23.04% median and 22.21% aggregate, and 20-day breadth is very weak at 10.0%; fundamentals are solid but participation is poor. | S066, S067 |
| Materials | Not produced this run: no supported evidence cell. | Revenue growth is 8.04% median and 9.11% aggregate, operating margins are 11.33% median and 13.58% aggregate, and 20-day breadth is 16.7%; fundamentals are adequate but participation is weak. | S068, S069 |
| Industrials | Not produced this run: no supported evidence cell. | Revenue growth is 7.96% median and 10.47% aggregate, operating margins are 17.34% median and 14.43% aggregate, and 20-day breadth is 31.3%; fundamentals are adequate with moderate participation. | S070, S071 |
| Communication Services | Not produced this run: no supported evidence cell. | Revenue growth is 9.01% median and 15.27% aggregate, operating margins are 19.97% median and 26.91% aggregate, and 20-day breadth is strong at 63.6%; the median earnings decline is a caution despite strong aggregate growth. | S072, S073 |
| Information Technology | Not produced this run: no supported evidence cell. | Revenue growth is 17.80% median and 30.81% aggregate, operating margins are 21.76% median and 33.99% aggregate, and 20-day breadth is weak at 18.4%; fundamentals are strong but participation is poor. | S074, S077 |
| Energy | Not produced this run: no supported evidence cell. | Revenue growth is 20.75% median and 22.19% aggregate, operating margins are 22.51% median and 15.81% aggregate, and 20-day breadth is zero; fundamentals are strong but participation is absent. | S075, S078 |

### Sector fundamentals, valuation and earnings

| Sector | 5D rel SPY | 20D rel SPY | 60D rel SPY | Revenue growth median / aggregate / weighted | Earnings growth median / aggregate | Op margin median / aggregate | P/E TTM median (n) | P/E vs 1Y | Breadth >20D | Coverage | Measurement |
| --- | ---: | ---: | ---: | --- | --- | --- | ---: | ---: | ---: | --- | --- |
| Health Care | -0.06% | +2.39% | +13.83% | 7.8% / 7.82% / 7.82% | 9.84% / -8.37% | 13.78% / 5.43% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 20.3% (59) | 100.0% fin / 0.0% verified / 5.1% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Consumer Staples | -0.48% | +4.90% | +14.45% | 5.08% / 6.63% / 6.63% | 11.84% / 7.76% | 13.69% / 8.61% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 34.4% (32) | 93.9% fin / 0.0% verified / 6.1% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Consumer Discretionary | -0.77% | +2.54% | +11.00% | 6.34% / 7.87% / 7.87% | 6.87% / 28.76% | 15.92% / 11.29% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 29.2% (48) | 97.9% fin / 0.0% verified / 4.2% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Real Estate | +1.35% | +5.07% | +8.99% | 7.24% / 12.86% / 12.86% | 18.07% / 25.38% | 24.35% / 27.68% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 23.3% (30) | 100.0% fin / 0.0% verified / 16.7% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Financials | -0.66% | +0.15% | +4.71% | 8.39% / 6.67% / 6.67% | 15.42% / 13.72% | 24.13% / 21.4% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 11.8% (76) | 98.7% fin / 0.0% verified / 1.3% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Utilities | -2.72% | +2.28% | +7.81% | 8.33% / 10.91% / 10.91% | 10.54% / 16.98% | 23.04% / 22.21% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 10.0% (30) | 100.0% fin / 0.0% verified / 6.7% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Materials | -2.06% | +2.11% | +5.84% | 8.04% / 9.11% / 9.11% | 4.34% / 8.6% | 11.33% / 13.58% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 16.7% (24) | 100.0% fin / 0.0% verified / 0.0% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Industrials | -1.04% | +3.36% | +4.28% | 7.96% / 10.47% / 10.47% | 11.3% / 4.96% | 17.34% / 14.43% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 31.3% (83) | 97.6% fin / 0.0% verified / 6.0% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Communication Services | +5.86% | +10.03% | +6.30% | 9.01% / 15.27% / 15.27% | -4.79% / 50.41% | 19.97% / 26.91% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 63.6% (22) | 100.0% fin / 0.0% verified / 4.5% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Information Technology | +0.18% | -3.34% | -9.49% | 17.8% / 30.81% / 30.81% | 38.36% / 65.94% | 21.76% / 33.99% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 18.4% (76) | 100.0% fin / 0.0% verified / 1.3% provisional | CLASSIFIED_RESEARCH_UNIVERSE |
| Energy | -3.37% | -1.72% | -1.26% | 20.75% / 22.19% / 22.19% | 41.09% / 100.88% | 22.51% / 15.81% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 0.0% (21) | 95.2% fin / 0.0% verified / 0.0% provisional | CLASSIFIED_RESEARCH_UNIVERSE |

Universe definitions: full historical US ticker set 15444; latest priced tickers 13037; classified research issuers 503; screening eligible universe 499. The 503-name classified research universe is not the entire US equity universe.
Point-in-time note: metrics use the active classified research universe where SEC/price coverage exists. Coverage counts are shown in the table; missing fields are not estimated. Sector performance is measured through the sector ETF proxy, not full constituent returns. Market-cap values are populated for only 362 latest priced rows, so no market-cap-weighted sector aggregate is claimed. TTM periods are issuer-specific and are not calendar-aligned; prior-year comparisons use the nearest TTM observation at least 300 days earlier. SEC facts are deduplicated by CIK, metric and period. Numeric P/E is withheld unless an issuer has independent corporate-action coverage and reconciled quarterly facts; the coverage column shows verified and provisional counts. Unresolved share-basis, non-positive TTM EPS and incomplete action history are excluded from published P/E. P/E vs 1Y and forward valuation are not published.

## Low-P/E vs High-P/E Performance

- DATA_UNAVAILABLE: no independently verified trailing P/E observations for a Low-P/E vs High-P/E comparison. Coverage: verified 0, provisional 22, partial 469, blocked 12. Screening P/E is not substituted.

## ETF Flows and Breadth

- Not produced this run: no flow or breadth commentary was returned for this snapshot; breadth and ETF-flow lags are reported in Data QC.

## Stock Ideas

Single-stock research uses reported EPS, forward P/E and company fundamentals. All ideas are research judgments, not validated return predictions.

No qualifying stock ideas this run.

## ETF Ideas

ETF research uses holdings, portfolio valuation and exposure. Single-stock EPS × P/E valuation is not applied to ETFs.

### Relative ETF positioning — no numeric expected return

The following ETFs have portfolio evidence, but verified dividend yield, portfolio earnings growth, valuation change and expense-ratio inputs are insufficient for a numeric expected-return forecast.

- **XLC:** Communication Services is the only sector ETF with positive 5-day and 20-day returns and the strongest 20-day relative performance (+10.03%), while its 60-day return is modestly negative; the holdings are concentrated in META, GOOGL/GOOG, APP, DIS and TTWO, and the moderate VIX/SKEW backdrop is consistent with selective risk-on rather than broad strength. (source IDs: S072, S073; coverage: 75.2081794%)
- **XLP:** Consumer Staples offers a defensive profile in a late-cycle, high-rate regime, with a positive 60-day return (+6.93%) and positive 20-day relative performance (+4.90%) despite recent 5-day and 20-day declines; holdings are led by WMT, COST, PG, KO, PM and MO, and the positively sloped curve with contained credit stress supports quality defensive exposure. (source IDs: S057, S058; coverage: 64.0931695%)
- **XLRE:** Real Estate shows the strongest 20-day relative performance among the candidates (+5.07%) with a positive 60-day return (+1.47%) and the smallest 5-day decline (-1.78%); holdings include WELL, PLD, EQIX, AMT, SPG, PSA, O and VTR, and the positively sloped curve with elevated long-end yields is a mixed but not prohibitive backdrop for real estate. (source IDs: S059, S062; coverage: 59.5801501%)

No qualifying ETF ideas with numeric expected returns this run.
- XLC: ETF_VALUATION_METHOD_UNAVAILABLE — Numeric return assumptions were withheld; no defensible ETF valuation method was supplied.
- XLP: ETF_VALUATION_METHOD_UNAVAILABLE — Numeric return assumptions were withheld; no defensible ETF valuation method was supplied.
- XLRE: ETF_VALUATION_METHOD_UNAVAILABLE — Numeric return assumptions were withheld; no defensible ETF valuation method was supplied.

## Stock Research Funnel

Deterministic trace from screening through triage and company research. A ticker appears here only as research evidence, not as a recommendation.

Counts: screened=20; company jobs=2; watchlist/blocked=2; validated=0.

| Ticker | Screen rank | Triage action | Company status | Rejection / status reason |
| --- | ---: | --- | --- | --- |
| PANW | 1 | DEEP_RESEARCH_REQUIRED | NOT_RUN | Top-ranked 20-day momentum name with strong 20-day and 60-day gains, a modest 60-day drawdown, and a forward P/E of about 89x; the key question is whether the valuation is supported by accelerating growth and cash generation. |
| FTNT | 2 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| CHTR | 3 | DEEP_RESEARCH_REQUIRED | NOT_RUN | Third-ranked momentum name with positive 20-day and 60-day returns, a small 60-day drawdown, a trailing P/E of about 14.8x, and an unusually low forward P/E of about 3.9x; the key question is whether the low forward multiple reflects a genuine value opportunity or a fundamental risk. |
| AXON | 4 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| AKAM | 5 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| FFIV | 6 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| BIIB | 7 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| CSCO | 8 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| SNDK | 9 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| AMD | 10 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| WSM | 11 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| LYB | 12 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| COIN | 13 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| NOW | 14 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| CRM | 15 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| ORCL | 16 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| NVDA | 17 | NOT_RESEARCHED | WATCHLIST | REQUIRED_CLAIM_MISSING:capital_expenditure:9M:CURRENT |
| MU | 18 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| AVGO | 19 | NOT_RESEARCHED | WATCHLIST | UNSUPPORTED_PROSE_NUMBER:$71,089 million;UNSUPPORTED_PROSE_NUMBER:$35,306 million;UNSUPPORTED_PROSE_NUMBER:$6,892 million;UNSUPPORTED_PROSE_NUMBER:$1,006 million;UNSUPPORTED_PROSE_NUMBER:$508 million;UNSUPPORTED_PROSE_NUMBER:$2,019 million;UNSUPPORTED_PROSE_NUMBER:$2,006 million;REQUIRED_CLAIM_MISSING:capital_expenditure:9M:CURRENT |
| META | 20 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |

## Evidence-Labeled Watchlist

These names completed at least one research stage but are not approved as Buy ideas. The label records the stage outcome; it is not a price target.

- **NVDA** — WATCHLIST: REQUIRED_CLAIM_MISSING:capital_expenditure:9M:CURRENT
- **AVGO** — WATCHLIST: UNSUPPORTED_PROSE_NUMBER:$71,089 million;UNSUPPORTED_PROSE_NUMBER:$35,306 million;UNSUPPORTED_PROSE_NUMBER:$6,892 million;UNSUPPORTED_PROSE_NUMBER:$1,006 million;UNSUPPORTED_PROSE_NUMBER:$508 million;UNSUPPORTED_PROSE_NUMBER:$2,019 million;UNSUPPORTED_PROSE_NUMBER:$2,006 million;REQUIRED_CLAIM_MISSING:capital_expenditure:9M:CURRENT

## Quant Risk Layer

| Field | Value |
| --- | --- |
| Volatility model | vol5_ols_v1 |
| Spike model | spike_logit_v1 |
| As-of date | 2026-12-11 |
| Target window | 2026-12-14 to 2026-12-18 |
| Forecast 5D annualized volatility | 23.90% |
| Historical-vol baseline | 27.72% |
| EWMA baseline | 24.52% |
| Spike probability | 52.15% |
| Spike threshold | 18.50% |
| Forecast lifecycle | PROSPECTIVE |
| Frozen source status (not current lifecycle) | prospective |
| Forecast ID | a746f955287a2652 |

Risk-only; no directional interpretation or allocation implication.

### Realized Outcome (separate from frozen forecast)

- no realized outcome row for this frozen forecast.

### Risk-only volatility bands

These are volatility ranges, not directional forecasts.

| Horizon | One-sigma price range | Basis |
| --- | ---: | --- |
| 5 trading sessions | ±3.37% | annualized volatility × √(5/252) |
| 12 months | ±23.9% | annualized volatility |


## Investment Records

Snapshot ID: aegis-hourly-20261212T093404Z
One authoritative record per ticker, built from the validated equity workstream. Only an actionable record (a verdict plus a quantified base target) may publish BUY; an evidence-only name is NOT_RESEARCHED.

| Ticker | Status | Verdict | Actionable | Bull | Base | Bear | Source |
| --- | --- | --- | --- | ---: | ---: | ---: | --- |
| AKAM | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |
| AMD | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |
| AVGO | RESEARCHED | HOLD / WATCH | true | 511.20 | 350.74 | 237.15 | reports/equity_quality_calc.json |
| AXON | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |
| BIIB | RESEARCHED | AVOID / REDUCE | true | 410.74 | 276.42 | 168.96 | reports/equity_quality_calc.json |
| CHTR | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |
| COIN | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |
| CRM | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |
| CSCO | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |
| FFIV | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |
| FTNT | RESEARCHED | AVOID / REDUCE | true | 211.68 | 156.00 | 108.90 | reports/equity_quality_calc.json |
| LYB | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |
| META | RESEARCHED | AVOID / REDUCE | true | 924.14 | 640.87 | 429.30 | reports/equity_quality_calc.json |
| MU | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |
| NOW | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |
| NVDA | RESEARCHED | BUY | true | 244.14 | 166.50 | 98.16 | reports/equity_quality_calc.json |
| ORCL | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |
| PANW | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |
| SNDK | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |
| WSM | NOT_RESEARCHED | NONE | false | N/A | N/A | N/A | reports/equity_quality_calc.json |

## Scenarios

- **Scenarios withheld:** Fundamental market scenarios require explicit economic assumptions (growth, inflation, rates, earnings and probability basis). No validated assumption set was supplied; risk-only volatility is not converted into directional return forecasts.
- No directional S&P 500 scenario is published without explicit economic assumptions.

### Scenario Assumption Audit

- Status: WITHHELD
- Missing inputs: growth, inflation, rates, earnings, probability_basis
- Rule: No complete, evidence-backed scenario assumption set was supplied; risk-only volatility is not converted into directional probabilities.


### Scenario reconciliation with the Risk workstream

Generated from the two published distributions; no model prose is used here.

- **Risk artifact:** `reports/MARKET_INTELLIGENCE_RISK_SCENARIOS.md` (as of 2026-12-11).
- **Risk artifact ST** (horizon 1M/3M): Hawkish grind, orderly 45% (+1.89%) / Liquidity/credit squeeze 30% (-12.26%) / Relief / policy pause 25% (+6.42%) → probability-weighted -1.22%
- **Risk artifact LT** (horizon 6M/12M): Late-cycle normalisation 40% (+3.31%) / Hard landing / credit cycle turn 30% (-20.04%) / Reflation / AI capex re-acceleration 30% (+18.88%) → probability-weighted 0.98%
- **This report's AI scenarios:** ST not quantified; LT not quantified.
- **Disclosure — unresolved disagreement:** the two ST distributions are not the same horizon (this report: 5 trading sessions; Risk workstream: 1M/3M). The AI table is a short-horizon research judgment, the Risk artifact is the independent longer-horizon risk view, and their signs differ. The difference is disclosed here rather than silently resolved; readers must not substitute one for the other.

## Positioning

- Late-cycle, high-rate conditions with a positively sloped curve and contained credit stress favor selective risk exposure over broad beta, with quality and communication services relative strength versus information technology and energy.
- Restrictive but not tightening policy, anchored inflation and contained rate volatility argue against a near-term hike or aggressive easing call; long-end yields remain elevated, so duration is not uniformly attractive.
- Tight credit spreads and supportive liquidity reduce near-term credit-stress risk, but mixed flows and weak breadth mean spread tightness should not be read as a broad credit rally.

## Catalysts

No dated catalyst was verified for this window; no catalyst row is published this run.

## Key Risks

- Not produced this run: no key-risk narrative was returned for this snapshot; the frozen risk layer and the Risk workstream artifact remain the risk record.

## External Source Ledger

| ID | Type | Ticker | Published | Status | URL | Claims |
| --- | --- | --- | --- | --- | --- | --- |
| S001 | macro | macro | 2026-12-10 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFF&cosd=2026-01-01 | No complete claim sentence. |
| S002 | macro | macro | 2026-12-10 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLH0A0HYM2&cosd=2026-01-01 | No complete claim sentence. |
| S003 | macro | macro | 2026-12-10 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLC0A0CM&cosd=2026-01-01 | No complete claim sentence. |
| S004 | macro | macro | 2026-11-01 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCSL&cosd=2026-01-01 | No complete claim sentence. |
| S005 | macro | macro | 2026-11-01 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE&cosd=2026-01-01 | No complete claim sentence. |
| S006 | macro | macro | 2026-11-01 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=PAYEMS&cosd=2026-01-01 | No complete claim sentence. |
| S007 | macro | macro | 2026-12-11 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=T10Y2Y&cosd=2026-01-01 | No complete claim sentence. |
| S008 | filing | PANW | 2026-12-10 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001327567&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-12-10 (accession 0001193125-26-492721) 10-Q filed 2026-11-19 (accession 0001327567-26-000033) |
| S009 | filing | CHTR | 2026-11-06 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001091667&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-06 (accession 0001091667-26-000073) 8-K filed 2026-11-06 (accession 0001091667-26-000072) |
| S010 | filing | FTNT | 2026-10-30 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001262039&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-10-30 (accession 0001262039-26-000027) 8-K filed 2026-10-28 (accession 0001262039-26-000024) |
| S011 | news | FTNT | Sat, 12 Dec 2026 01:26:00 GMT | ok | https://news.google.com/rss/search?q=FTNT+Fortinet+stock&hl=en-US&gl=US&ceid=US:en | Why Fortinet Stock Bumped Higher Today - Nasdaq — Nasdaq (Sat, 12 Dec 2026 01:26:00 GMT) Why Fortinet Stock Bumped Higher Today - Yahoo Finance — Yahoo Finance (Sat, 12 Dec 2026 01:26:00 GMT) |
| S012 | news | PANW | Fri, 11 Dec 2026 08:29:43 GMT | ok | https://news.google.com/rss/search?q=PANW+Palo+Alto+Networks+stock&hl=en-US&gl=US&ceid=US:en | ‘Never Seen A Threat Environment Like This Before’: Palo Alto CEO Warns As Cybersecurity Stocks Rally On Rising Attacks, AI Fears - Yahoo Finance — Yahoo Finance (Fri, 11 Dec 2026 08:29:43 GMT) Truist ups price targets on Palo Alto, Check Point, Cloudflare, Fortinet (PANW:NASDAQ) - Seeking Alpha — Seeking Alpha (Thu, 10 Dec 2026 15:52:58 GMT) |
| S013 | filing | PANW | 2026-11-19 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001327567.json | Diluted EPS 0.57 for period ending 2026-10-31 (filed 2026-11-19) |
| S014 | news | CHTR | Wed, 09 Dec 2026 05:36:00 GMT | ok | https://news.google.com/rss/search?q=CHTR+Charter+Communications+stock&hl=en-US&gl=US&ceid=US:en | Charter Communications (CHTR) Joins Telco Rally as Merger Buzz Heats Up - Yahoo Finance — Yahoo Finance (Wed, 09 Dec 2026 05:36:00 GMT) Charter Communications Sees Exploding Free Cash Flow Ahead (NASDAQ:CHTR) - Seeking Alpha — Seeking Alpha (Thu, 10 Dec 2026 15:38:41 GMT) |
| S015 | filing | AXON | 2026-11-25 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001069183&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-25 (accession 0001628280-26-075976) 8-K filed 2026-11-18 (accession 0001628280-26-074663) |
| S016 | filing | CHTR | 2026-11-06 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001091667.json | Diluted EPS 0.38 for period ending 2026-09-30 (filed 2026-11-06) |
| S017 | filing | FTNT | 2026-10-30 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001262039.json | Diluted EPS 2.39 for period ending 2026-09-30 (filed 2026-10-30) |
| S018 | filing | AKAM | 2026-11-12 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001086222&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-12 (accession 0001193125-26-458699) 8-K filed 2026-11-10 (accession 0001193125-26-455539) |
| S019 | filing | AXON | 2026-11-06 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001069183.json | Diluted EPS 3.08 for period ending 2026-09-30 (filed 2026-11-06) |
| S020 | news | AXON | Fri, 11 Dec 2026 14:23:00 GMT | ok | https://news.google.com/rss/search?q=AXON+Axon+Enterprise+stock&hl=en-US&gl=US&ceid=US:en | Axon Enterprise vs. Synopsys: Which Stock Is a Better Buy for 2027? - Nasdaq — Nasdaq (Fri, 11 Dec 2026 14:23:00 GMT) What Is Axon Enterprise (AXON) Signaling With Five Texas TASER 10 Rollouts? - Yahoo Finance — Yahoo Finance (Sat, 12 Dec 2026 04:18:00 GMT) |
| S021 | filing | FFIV | 2026-12-04 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001048695&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-12-04 (accession 0001048695-26-000080) 10-K filed 2026-11-17 (accession 0001048695-26-000077) |
| S022 | filing | AKAM | 2026-11-06 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001086222.json | Diluted EPS 2 for period ending 2026-09-30 (filed 2026-11-06) |
| S023 | news | AKAM | Mon, 07 Dec 2026 15:09:12 GMT | ok | https://news.google.com/rss/search?q=AKAM+Akamai+Technologies+stock&hl=en-US&gl=US&ceid=US:en | Akamai Technologies (AKAM) Wins New AI Deployments, Is It Fully Priced? - Yahoo Finance — Yahoo Finance (Mon, 07 Dec 2026 15:09:12 GMT) Why Is Akamai Technologies Stock Soaring Monday? - Benzinga — Benzinga (Mon, 07 Dec 2026 11:19:31 GMT) |
| S024 | stock | FTNT | 2026-12-12 | ok | https://finance.yahoo.com/quote/FTNT | Trailing P/E: 54.266457 Forward P/E: 44.37102 |
| S025 | stock | PANW | 2026-12-12 | ok | https://finance.yahoo.com/quote/PANW | Trailing P/E: 771.6141 Forward P/E: 89.32296 |
| S026 | stock | AXON | 2026-12-12 | ok | https://finance.yahoo.com/quote/AXON | Trailing P/E: 126.71383 Forward P/E: 42.235905 |
| S027 | stock | AKAM | 2026-12-12 | ok | https://finance.yahoo.com/quote/AKAM | Trailing P/E: 42.54086 Forward P/E: 15.8001375 |
| S028 | filing | BIIB | 2026-10-28 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000875045&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-10-28 (accession 0000875045-26-000096) 8-K filed 2026-10-28 (accession 0000875045-26-000094) |
| S029 | stock | CHTR | 2026-12-12 | ok | https://finance.yahoo.com/quote/CHTR | Trailing P/E: 14.819562 Forward P/E: 3.8548212 |
| S030 | filing | FFIV | 2026-11-17 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001048695.json | Diluted EPS 12.52 for period ending 2026-09-30 (filed 2026-11-17) |
| S031 | news | FFIV | Wed, 09 Dec 2026 08:00:00 GMT | ok | https://news.google.com/rss/search?q=FFIV+F5%2C+Inc.+stock&hl=en-US&gl=US&ceid=US:en | F5 Networks Stock Price Forecast. Should You Buy FFIV? - StockInvest.us — StockInvest.us (Wed, 09 Dec 2026 08:00:00 GMT) FFIV: F5 Inc Latest Stock Price, Analysis, News and Trading Ideas - Stocktwits — Stocktwits (Mon, 30 Nov 2026 08:00:00 GMT) |
| S032 | filing | CSCO | 2026-11-17 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000858877&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-17 (accession 0000858877-26-000185) 8-K filed 2026-11-12 (accession 0000858877-26-000170) |
| S033 | filing | SNDK | 2026-11-19 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0002023554&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-19 (accession 0001628280-26-075127) 8-K filed 2026-11-18 (accession 0001628280-26-074848) |
| S034 | stock | BIIB | 2026-12-12 | ok | https://finance.yahoo.com/quote/BIIB | Trailing P/E: 130.66667 Forward P/E: 18.586012 |
| S035 | news | BIIB | Fri, 11 Dec 2026 04:49:04 GMT | ok | https://news.google.com/rss/search?q=BIIB+Biogen+stock&hl=en-US&gl=US&ceid=US:en | Biogen Inc. (BIIB) Stock Price, News, Quote & History - Yahoo! Finance Canada — Yahoo! Finance Canada (Fri, 11 Dec 2026 04:49:04 GMT) Biogen Inc. Common Stock (BIIB) Stock Price and Data - Business Insider — Business Insider (Wed, 09 Dec 2026 13:28:16 GMT) |
| S036 | filing | BIIB | 2026-10-28 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000875045.json | Diluted EPS 2.66 for period ending 2026-09-30 (filed 2026-10-28) |
| S037 | stock | CSCO | 2026-12-12 | ok | https://finance.yahoo.com/quote/CSCO | Trailing P/E: 29.542713 Forward P/E: 19.4368 |
| S038 | filing | SNDK | 2026-10-30 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0002023554.json | Diluted EPS 52.6 for period ending 2026-10-02 (filed 2026-10-30) |
| S039 | stock | FFIV | 2026-12-12 | ok | https://finance.yahoo.com/quote/FFIV | Trailing P/E: 31.865015 Forward P/E: 19.870136 |
| S040 | news | CSCO | Wed, 09 Dec 2026 01:34:00 GMT | ok | https://news.google.com/rss/search?q=CSCO+Cisco+stock&hl=en-US&gl=US&ceid=US:en | Is Cisco Systems (CSCO) Fully Priced After Its AI Push? - Yahoo Finance — Yahoo Finance (Wed, 09 Dec 2026 01:34:00 GMT) Where Could Cisco Stock Be A Year From Now? - Trefis — Trefis (Fri, 11 Dec 2026 10:48:19 GMT) |
| S041 | filing | CSCO | 2026-11-17 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000858877.json | Diluted EPS 1.14 for period ending 2026-10-24 (filed 2026-11-17) |
| S042 | filing | AMD | 2026-12-08 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000002488&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-12-08 (accession 0000002488-26-000223) 8-K filed 2026-11-20 (accession 0000002488-26-000218) |
| S043 | stock | SNDK | 2026-12-12 | ok | https://finance.yahoo.com/quote/SNDK | Trailing P/E: 5.2477007 Forward P/E: 2.412378 |
| S044 | news | SNDK | Thu, 10 Dec 2026 14:45:02 GMT | ok | https://news.google.com/rss/search?q=SNDK+Sandisk+stock&hl=en-US&gl=US&ceid=US:en | Prediction: These Will Be Micron's and Sandisk's Stock Prices by the End of 2027 (Hint: Only 1 Is a Buy) - The Motley Fool — The Motley Fool (Thu, 10 Dec 2026 14:45:02 GMT) Sandisk Is 1 of the Stock Market’s Biggest Bargains Entering 2027 - Yahoo Finance — Yahoo Finance (Fri, 11 Dec 2026 16:50:02 GMT) |
| S045 | filing | WSM | 2026-11-24 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000719955&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-24 (accession 0000719955-26-000248) 8-K filed 2026-11-19 (accession 0000719955-26-000244) |
| S046 | stock | AMD | 2026-12-12 | ok | https://finance.yahoo.com/quote/AMD | Trailing P/E: 89.80342 Forward P/E: 23.871204 |
| S047 | news | AMD | Fri, 11 Dec 2026 20:20:19 GMT | ok | https://news.google.com/rss/search?q=AMD+Advanced+Micro+Devices+stock&hl=en-US&gl=US&ceid=US:en | Advanced Micro Devices (AMD) Lands $8.2 Billion AI Deal With Fei Fei Li Startup - Yahoo Finance — Yahoo Finance (Fri, 11 Dec 2026 20:20:19 GMT) AMD vs. Qualcomm: As AI Bubble Fears Grow, Which Semiconductor Stock Offers Better Value for 2027? - The Motley Fool — The Motley Fool (Fri, 11 Dec 2026 16:45:02 GMT) |
| S048 | filing | LYB | 2026-11-20 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001489393&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-20 (accession 0001489393-26-000072) 10-Q filed 2026-10-30 (accession 0001489393-26-000070) |
| S049 | filing | AMD | 2026-11-04 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000002488.json | Diluted EPS 3.69 for period ending 2026-09-26 (filed 2026-11-04) |
| S050 | news | WSM | Mon, 07 Dec 2026 13:47:00 GMT | ok | https://news.google.com/rss/search?q=WSM+Williams-Sonoma%2C+Inc.+stock&hl=en-US&gl=US&ceid=US:en | Williams Sonoma Plunges 26% in a Month: Buy, Sell or Hold the Stock? - Nasdaq — Nasdaq (Mon, 07 Dec 2026 13:47:00 GMT) Williams-Sonoma (NYSE:WSM): A High-Rated Technical Breakout Setup - ChartMill — ChartMill (Thu, 19 Nov 2026 08:00:00 GMT) |
| S051 | stock | LYB | 2026-12-12 | ok | https://finance.yahoo.com/quote/LYB | Trailing P/E: 11.479419 Forward P/E: 7.5318885 |
| S052 | news | LYB | Fri, 11 Dec 2026 21:29:29 GMT | ok | https://news.google.com/rss/search?q=LYB+LyondellBasell+stock&hl=en-US&gl=US&ceid=US:en | LyondellBasell Industries N.V. (LYB) Stock Price, News, Quote & History - Yahoo! Finance Canada — Yahoo! Finance Canada (Fri, 11 Dec 2026 21:29:29 GMT) LyondellBasell Industries (NYSE:LYB) - Stock Analysis - Simply Wall St — Simply Wall St (Wed, 09 Dec 2026 03:34:15 GMT) |
| S053 | filing | WSM | 2026-11-24 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000719955.json | Diluted EPS 7.15 for period ending 2026-11-01 (filed 2026-11-24) |
| S054 | news | XLV | 2026-12-12 | unavailable | https://news.google.com/rss/search?q=XLV+Health+Care+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | No complete claim sentence. |
| S055 | filing | LYB | 2026-10-30 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001489393.json | Diluted EPS 4.42 for period ending 2026-09-30 (filed 2026-10-30) |
| S056 | stock | WSM | 2026-12-12 | ok | https://finance.yahoo.com/quote/WSM | Trailing P/E: 17.93412 Forward P/E: 17.492743 |
| S057 | etf | XLP | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLP | Trailing P/E: 25.62022 Market price: 89.28 |
| S058 | news | XLP | Wed, 25 Nov 2026 08:00:00 GMT | ok | https://news.google.com/rss/search?q=XLP+Consumer+Staples+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | Should You Invest in the State Street Consumer Staples Select Sector SPDR ETF (XLP)? - Yahoo Finance — Yahoo Finance (Wed, 25 Nov 2026 08:00:00 GMT) Sector ETF Flows Whipsaw During Volatile November - ETF Database — ETF Database (Thu, 10 Dec 2026 16:16:06 GMT) |
| S059 | news | XLRE | Sat, 05 Dec 2026 17:00:08 GMT | ok | https://news.google.com/rss/search?q=XLRE+Real+Estate+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | Real estate stocks gain in November despite sharp selloff in broader markets (XLRE:NYSEARCA) - Seeking Alpha — Seeking Alpha (Sat, 05 Dec 2026 17:00:08 GMT) XLRE vs. RWO: Which Real Estate ETF Offers Better Value - The Motley Fool — The Motley Fool (Sat, 03 Oct 2026 07:00:00 GMT) |
| S060 | news | XLY | Thu, 10 Dec 2026 01:11:29 GMT | ok | https://news.google.com/rss/search?q=XLY+Consumer+Discretionary+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | State Street Consumer Discretionary Select Sector SPDR ETF (XLY) stock price, news, quote and history - Yahoo Finance Singapore — Yahoo Finance Singapore (Thu, 10 Dec 2026 01:11:29 GMT) State Street Consumer Discretionary Select Sector SPDR ETF (XLY) stock price, news, quote and history - Yahoo Finance Australia — Yahoo Finance Australia (Wed, 09 Dec 2026 14:25:14 GMT) |
| S061 | etf | XLY | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLY | Trailing P/E: 24.102518 Market price: 115.27 |
| S062 | etf | XLRE | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLRE | Trailing P/E: 30.434048 Market price: 43.57 |
| S063 | etf | XLF | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLF | Trailing P/E: 15.425988 Market price: 54.31 |
| S064 | etf | XLV | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLV | Trailing P/E: 30.690247 Market price: 179.46 |
| S065 | news | XLF | Wed, 25 Nov 2026 08:00:00 GMT | ok | https://news.google.com/rss/search?q=XLF+Financials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | Should You Invest in the State Street Financial Select Sector SPDR ETF (XLF)? - Yahoo Finance — Yahoo Finance (Wed, 25 Nov 2026 08:00:00 GMT) State Street Financial Select Sector SPDR ETF (XLF) ETF Price and Holdings - Business Insider — Business Insider (Fri, 11 Dec 2026 18:26:15 GMT) |
| S066 | etf | XLU | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLU | Trailing P/E: 17.389015 Market price: 41.81 |
| S067 | news | XLU | Tue, 08 Dec 2026 03:29:37 GMT | ok | https://news.google.com/rss/search?q=XLU+Utilities+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | State Street Utilities Select Sector SPDR ETF (XLU) ETF Price and Holdings - Business Insider — Business Insider (Tue, 08 Dec 2026 03:29:37 GMT) Should You Invest in the State Street Utilities Select Sector SPDR ETF (XLU)? - Yahoo Finance — Yahoo Finance (Thu, 30 Apr 2026 07:00:00 GMT) |
| S068 | etf | XLB | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLB | Trailing P/E: 22.589167 Market price: 49.86 |
| S069 | news | XLB | Thu, 10 Dec 2026 14:45:29 GMT | ok | https://news.google.com/rss/search?q=XLB+Materials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | State Street Materials Select Sector SPDR ETF (XLB) stock price, news, quote and history - Yahoo Finance Australia — Yahoo Finance Australia (Thu, 10 Dec 2026 14:45:29 GMT) Should You Invest in the State Street Materials Select Sector SPDR ETF (XLB)? - Yahoo Finance — Yahoo Finance (Mon, 24 Aug 2026 07:00:00 GMT) |
| S070 | etf | XLI | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLI | Trailing P/E: 25.794949 Market price: 163.53 |
| S071 | news | XLI | Thu, 10 Dec 2026 23:28:00 GMT | ok | https://news.google.com/rss/search?q=XLI+Industrials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | State Street Industrial Select Sector SPDR ETF (XLI) Stock Price, News, Quote & History - Yahoo! Finance Canada — Yahoo! Finance Canada (Thu, 10 Dec 2026 23:28:00 GMT) State Street Industrial Select Sector SPDR ETF - ETF Database — ETF Database (Wed, 09 Dec 2026 21:48:44 GMT) |
| S072 | news | XLC | Tue, 08 Dec 2026 19:27:31 GMT | ok | https://news.google.com/rss/search?q=XLC+Communication+Services+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | State Street Communication Services Select Sector SPDR ETF - ETF Database — ETF Database (Tue, 08 Dec 2026 19:27:31 GMT) The Undervalued Side Of AI Is Being Missed (NYSEARCA:XLC) - Seeking Alpha — Seeking Alpha (Mon, 07 Dec 2026 10:51:51 GMT) |
| S073 | etf | XLC | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLC | Trailing P/E: 16.036081 Market price: 110.98 |
| S074 | etf | XLK | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLK | Trailing P/E: 24.014797 Market price: 156.07 |
| S075 | news | XLE | Fri, 11 Dec 2026 20:34:11 GMT | ok | https://news.google.com/rss/search?q=XLE+Energy+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | Helmerich & Payne retreats 9% amid steep energy-sector slide (HP:NYSE) - Seeking Alpha — Seeking Alpha (Fri, 11 Dec 2026 20:34:11 GMT) XLE Tops August Sector Rankings as Energy Stocks Surge - ETF Trends — ETF Trends (Wed, 02 Sep 2026 07:00:00 GMT) |
| S076 | news | ACWI | Tue, 26 May 2026 11:17:52 GMT | ok | https://news.google.com/rss/search?q=ACWI+ACWI+stock&hl=en-US&gl=US&ceid=US:en | ACWI - iShares MSCI ACWI ETF Stock Price and Quote - Finviz — Finviz (Tue, 26 May 2026 11:17:52 GMT) 2 Global ETFs Do the U.S.-vs.-International Rebalancing for You - 24/7 Wall St. — 24/7 Wall St. (Mon, 23 Nov 2026 08:00:00 GMT) |
| S077 | news | XLK | Wed, 09 Dec 2026 14:05:00 GMT | ok | https://news.google.com/rss/search?q=XLK+Information+Technology+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | Investors Looking to XLK for Broad Tech Exposure Should See This First - 24/7 Wall St. — 24/7 Wall St. (Wed, 09 Dec 2026 14:05:00 GMT) Better Tech ETF for 2027: State Street's XLK vs. Fidelity's FTEC - Yahoo Finance — Yahoo Finance (Thu, 12 Nov 2026 08:00:00 GMT) |
| S078 | etf | XLE | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLE | Trailing P/E: 12.965146 Market price: 58.82 |
| S079 | etf | ACWI | 2026-12-12 | ok | https://finance.yahoo.com/quote/ACWI | Trailing P/E: 18.418734 Market price: 146.69 |

## Sources

- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFF&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLH0A0HYM2&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLC0A0CM&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCSL&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=PAYEMS&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=T10Y2Y&cosd=2026-01-01 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001327567&type=10-Q&dateb=&owner=include&count=10 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001091667&type=10-Q&dateb=&owner=include&count=10 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001262039&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=FTNT+Fortinet+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=PANW+Palo+Alto+Networks+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001327567.json ()
- : https://news.google.com/rss/search?q=CHTR+Charter+Communications+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001069183&type=10-Q&dateb=&owner=include&count=10 ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001091667.json ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001262039.json ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001086222&type=10-Q&dateb=&owner=include&count=10 ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001069183.json ()
- : https://news.google.com/rss/search?q=AXON+Axon+Enterprise+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001048695&type=10-Q&dateb=&owner=include&count=10 ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001086222.json ()
- : https://news.google.com/rss/search?q=AKAM+Akamai+Technologies+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/FTNT ()
- : https://finance.yahoo.com/quote/PANW ()
- : https://finance.yahoo.com/quote/AXON ()
- : https://finance.yahoo.com/quote/AKAM ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000875045&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/CHTR ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001048695.json ()
- : https://news.google.com/rss/search?q=FFIV+F5%2C+Inc.+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000858877&type=10-Q&dateb=&owner=include&count=10 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0002023554&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/BIIB ()
- : https://news.google.com/rss/search?q=BIIB+Biogen+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000875045.json ()
- : https://finance.yahoo.com/quote/CSCO ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0002023554.json ()
- : https://finance.yahoo.com/quote/FFIV ()
- : https://news.google.com/rss/search?q=CSCO+Cisco+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000858877.json ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000002488&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/SNDK ()
- : https://news.google.com/rss/search?q=SNDK+Sandisk+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000719955&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/AMD ()
- : https://news.google.com/rss/search?q=AMD+Advanced+Micro+Devices+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001489393&type=10-Q&dateb=&owner=include&count=10 ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000002488.json ()
- : https://news.google.com/rss/search?q=WSM+Williams-Sonoma%2C+Inc.+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/LYB ()
- : https://news.google.com/rss/search?q=LYB+LyondellBasell+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000719955.json ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001489393.json ()
- : https://finance.yahoo.com/quote/WSM ()
- : https://finance.yahoo.com/quote/XLP ()
- : https://news.google.com/rss/search?q=XLP+Consumer+Staples+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLRE+Real+Estate+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLY+Consumer+Discretionary+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLY ()
- : https://finance.yahoo.com/quote/XLRE ()
- : https://finance.yahoo.com/quote/XLF ()
- : https://finance.yahoo.com/quote/XLV ()
- : https://news.google.com/rss/search?q=XLF+Financials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLU ()
- : https://news.google.com/rss/search?q=XLU+Utilities+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLB ()
- : https://news.google.com/rss/search?q=XLB+Materials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLI ()
- : https://news.google.com/rss/search?q=XLI+Industrials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLC+Communication+Services+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLC ()
- : https://finance.yahoo.com/quote/XLK ()
- : https://news.google.com/rss/search?q=XLE+Energy+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=ACWI+ACWI+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLK+Information+Technology+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLE ()
- : https://finance.yahoo.com/quote/ACWI ()

## AI Provenance

- Provider / model: nous / upstage/solar-mini-4-5:free
- Market research: attempts=2 tokens=20817 (prompt=18122, completion=2695) runtime=10.91s
- Market research termination: finish_reason=stop max_tokens=not recorded truncations_rejected=0
- Fundamental research: generated this run at 2026-12-12T10:54:11.221760+00:00
- Evidence source dates: {'as_of': '2026-12-11', 'latest_equity_date': '2026-12-11', 'latest_macro_date': '2026-12-11', 'flows_date': '2026-12-11', 'breadth_date': '2026-12-11'}
- Evidence fingerprint: a082a8ec02417367
- Source citations are retrieved external records in the ledger above; market values remain from the verified database snapshot.


## Disclosures

- This is research and market intelligence, not investment advice.
- AI conclusions are research judgments, not validated return predictions.
- The frozen risk layer is risk-only and is not used for directional views or allocations.
- Legacy scores are not active inputs or outputs.
- Relative-performance figures are computed against SPY (the S&P 500 ETF proxy), not the S&P 500 index; the label says so.
- Trailing P/E is published only from the evidence row; a model-authored trailing multiple is removed before rendering.
- AI prose that was truncated, internally contradictory or unsupported by the retrieved evidence is removed before rendering, and every removal is listed below.

### Prose removed before rendering (deterministic guards)

- `truncated_or_unterminated`: removed 87 characters of model prose (sha256 90101a8c9df5); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 1704 characters of model prose (sha256 608c66f17e99); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 94 characters of model prose (sha256 18b87fab3251); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 103 characters of model prose (sha256 8d4095bf2cd5); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 106 characters of model prose (sha256 b7059a537767); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 105 characters of model prose (sha256 d47fdda6e4c6); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 126 characters of model prose (sha256 fbfdc8894637); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 126 characters of model prose (sha256 7c4859bd1dcb); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 107 characters of model prose (sha256 e175fc146672); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 106 characters of model prose (sha256 f8690e2b5b57); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 105 characters of model prose (sha256 6dcf20f94e51); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 125 characters of model prose (sha256 3be64837374a); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 125 characters of model prose (sha256 2b7439d04cf4); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 116 characters of model prose (sha256 8ec9fe1c87a0); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 74 characters of model prose (sha256 c28385a5620a); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 59 characters of model prose (sha256 0078d62708f3); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 52 characters of model prose (sha256 235de4dc515a); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 78 characters of model prose (sha256 8d4fcf657605); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 70 characters of model prose (sha256 c5c866b1c1f5); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 68 characters of model prose (sha256 35a942cba21e); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 72 characters of model prose (sha256 f005f6d2b7be); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 56 characters of model prose (sha256 5e5c59426339); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 64 characters of model prose (sha256 c2b01d006dea); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 66 characters of model prose (sha256 dfe45bfc8965); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 67 characters of model prose (sha256 4d09db31129d); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 52703bedc932); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 43 characters of model prose (sha256 d14a1b46fcd2); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 0d9b43302cff); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 43 characters of model prose (sha256 71356e778b13); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 b972ee87e4c6); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 43 characters of model prose (sha256 1f20afc3842c); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 010cd485cf10); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 43 characters of model prose (sha256 a1d28b2466cd); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 464fd08ee48e); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 46 characters of model prose (sha256 e066e1fb0adb); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 cae211803618); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 48 characters of model prose (sha256 2ac89a395c82); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 24 characters of model prose (sha256 edc568712361); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 47 characters of model prose (sha256 888e1ca43d02); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 4e7fa93e92cb); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 48 characters of model prose (sha256 12a09bf83017); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 656afa540880); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 44 characters of model prose (sha256 37f2ff07595d); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 24 characters of model prose (sha256 3c61db33535b); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 46 characters of model prose (sha256 d56b13e0a9bc); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 27c2dbe6173a); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 44 characters of model prose (sha256 d671f6f91177); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 592650f27bee); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 44 characters of model prose (sha256 9066db4f1e23); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 34 characters of model prose (sha256 3300e4927d09); the removed text is recorded in the run snapshot, not republished here.

## Generation Records

| Stage | Substage | Ticker | Model | Provider | Prompt | Completion | Total | Cost (USD) | Cost source | Finish reason | Attempts |
| --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- | ---: |
| company_research | 4A | AVGO | upstage/solar-mini-4-5:free | nous | 36455 | 2050 | 38505 | 0.0 | free_path | stop | 1 |
| company_research | 4A | NVDA | upstage/solar-mini-4-5:free | nous | 42586 | 2497 | 45083 | 0.0 | free_path | stop | 1 |
| etf_research | etf |  | upstage/solar-mini-4-5:free | nous | 5411 | 383 | 5794 | 0.0 | free_path | stop | 1 |
| macro_analysis | macro |  | upstage/solar-mini-4-5:free | nous | 11331 | 1475 | 12806 | 0.0 | free_path | stop | 1 |
| macro_analysis | multi_asset |  | upstage/solar-mini-4-5:free | nous | 6791 | 1220 | 8011 | 0.0 | free_path | stop | 1 |
| research_selection | triage |  | upstage/solar-mini-4-5:free | nous | 8670 | 509 | 9179 | 0.0 | free_path | stop | 1 |
| sector_research | sectors |  | upstage/solar-mini-4-5:free | nous | 16126 | 4455 | 20581 | 0.0 | free_path | stop | 1 |

Configured model path: `upstage/solar-mini-4-5:free` / provider `nous`; paid fallback disabled. Every row above is one recorded AI call; cost is verified zero by the fail-closed runtime contract.
