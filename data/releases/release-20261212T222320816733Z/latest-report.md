# AEGIS AI-First Market Intelligence

Research generated at: 12 December 2026, 22:21 UTC
Database freshness: equity 2026-12-11 (latest row retrieved 2026-12-12 13:09:45.622573+08:00)
Data cutoff: 2026-12-11 US cash close
Snapshot ID: aegis-hourly-20261212T093404Z

## Executive Summary

- **AI market view: Late-cycle, high-rate, risk-neutral: equities near highs with elevated volatility and a positively sloped curve, while policy rates remain restrictive.**
- The labor market is stable: unemployment 4.0% and payrolls 159,209k in Nov 2026, down slightly from 4.1% and 159,293k in Oct 2026.
- Inflation is anchored: CPI 337.196 in Nov 2026, down from 337.476 in Oct 2026, with 5-year and 10-year breakevens at 2.09%.
- Policy remains restrictive at a 4.14% effective fed funds rate (Dec 10, 2026), while the curve is positively sloped with a 10Y-2Y spread of +0.14 and 10-year at 4.88%.
- Credit markets are calm: HY OAS 3.76% and IG OAS 0.97% (Dec 10, 2026), though long yields at 5.26% for the 30-year remain a valuation risk.

## Data QC

- Status: **PASS_WITH_WARNINGS**
- Equity session: 0 completed session(s) behind inference date
- Macro session: 2026-12-11 (0 completed session(s) behind inference date)
- Equity provenance: 362 provisional / 12675 canonical
- Breadth lag: 0 session(s); ETF-flow lag: 0 session(s)
- Note: Equity session contains a mix of provisional yfinance and canonical Massive rows.
- External sources: 79 ok / 0 unavailable; retrieved 2026-12-12T22:19:54.438971+00:00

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
| Health Care | 179.46 | -3.19% | Revenue growth is solid at a 7.8% median and 7.82% aggregate, but earnings dispersion is wide and margins are moderate; breadth is weak at 20.3% positive over 20 days. |
| Consumer Staples | 89.28 | -3.61% | Revenue growth is moderate at a 5.08% median and 6.63% aggregate, with positive earnings growth and moderate margins; breadth is 34.4% positive over 20 days. |
| Consumer Discretionary | 115.27 | -3.90% | Revenue growth is moderate at a 6.34% median and 7.87% aggregate, with positive earnings growth and above-median margins; breadth is 29.2% positive over 20 days. |
| Real Estate | 43.57 | -1.78% | Revenue growth is solid at a 7.24% median and 12.86% aggregate, with strong earnings growth and high margins; breadth is 23.3% positive over 20 days. |
| Financials | 54.31 | -3.79% | Revenue growth is moderate at an 8.39% median and 6.67% aggregate, with strong earnings growth and high margins; breadth is 11.8% positive over 20 days. |
| Utilities | 41.81 | -5.85% | Revenue growth is solid at an 8.33% median and 10.91% aggregate, with positive earnings growth and high margins; breadth is 10.0% positive over 20 days. |
| Materials | 49.86 | -5.19% | Revenue growth is solid at an 8.04% median and 9.11% aggregate, with positive earnings growth and moderate margins; breadth is 16.7% positive over 20 days. |
| Industrials | 163.53 | -4.17% | Revenue growth is solid at a 7.96% median and 10.47% aggregate, with positive earnings growth and above-median margins; breadth is 31.3% positive over 20 days. |
| Communication Services | 110.98 | +2.73% | Revenue growth is strong at a 9.01% median and 15.27% aggregate, with wide earnings dispersion and high margins; breadth is 63.6% positive over 20 days. |
| Information Technology | 156.07 | -2.95% | Revenue growth is the strongest among the sectors at a 17.8% median and 30.81% aggregate, with very high earnings growth and margins; breadth is 18.4% positive over 20 days. |
| Energy | 58.82 | -6.50% | Revenue growth is the highest among the sectors at a 20.75% median and 22.19% aggregate, with very strong earnings growth and above-median margins; breadth is 0.0% positive over 20 days. |

## Macro, Fiscal, Rates, Liquidity and Credit

- Mixed but resilient: unemployment at 4.0% (Nov 2026, S005) and payrolls at 159,209k (Nov 2026, S006) point to a stable labor market, though the prior 4.1% (Oct 2026) and 159,293k (Oct 2026) show only modest softening. GDP is 24,611.077 (Q3 2026, latest available), but no newer GDP data is supplied.
- Anchored near target: CPI is 337.196 (Nov 2026, S004), down from 337.476 (Oct 2026), and 5-year/10-year breakevens are both 2.09% (Dec 11, 2026). Core CPI is 339.9 (Oct 2026), the latest available.
- Restrictive and data-dependent: the effective federal funds rate is 4.14% (Dec 10, 2026, S001). With inflation near target and unemployment low, the Fed is not shown as easing; policy stays restrictive unless labor or inflation data deteriorate.
- Elevated and upward-sloping: the 2-year is 4.74% and the 10-year is 4.88% (Dec 11, 2026), with the 10Y-2Y spread at +0.14 (S007). The 30-year is 5.26%, and the 20-year is 5.30%, indicating a steep curve rather than recession pricing.
- Stable but not loose: high-yield OAS is 3.76% and investment-grade OAS is 0.97% (Dec 10, 2026, S002/S003). HYG is 76.12 and LQD is 103.79 (Dec 11, 2026), consistent with functioning credit markets.
- Supportive but tight: the effective fed funds rate is 4.14% (Dec 10, 2026, S001), and the 10Y-2Y spread is positive at +0.14 (S007). No direct liquidity aggregate is supplied, so this is inferred from rates and curve.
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

- Equities: favor defensives/relative laggards such as Health Care, Consumer Staples, and Real Estate over Information Technology and Energy, given weak 20-day breadth and IT's -10.19% return.
- Rates: a steep, positively sloped curve with restrictive policy and anchored inflation favors carry and term-premium compensation; long yields near 5.26%-5.30% remain a headwind for equity valuations.
- Credit: stable HY/IG spreads and functioning markets support risk assets, but outflows from LQD and persistent selling in some assets argue for selectivity and monitoring of spread widening.
- Risk: VIX 23.25 and SKEW 140.92 imply tail-risk awareness; a sharp VIX rise or inflation reacceleration would be the key downside trigger, while labor-market stability and a +0.14 curve slope limit recession pricing.

## US Equities and 11 GICS Sectors

Macro source IDs: S001, S002, S003, S004, S005, S006, S007

| GICS sector | Evidence | AI research stance | Source IDs |
| --- | --- | --- | --- |
| Health Care | Not produced this run: no supported evidence cell. | Revenue growth is solid at a 7.8% median and 7.82% aggregate, but earnings dispersion is wide and margins are moderate; breadth is weak at 20.3% positive over 20 days. | S054, S058 |
| Consumer Staples | Not produced this run: no supported evidence cell. | Revenue growth is moderate at a 5.08% median and 6.63% aggregate, with positive earnings growth and moderate margins; breadth is 34.4% positive over 20 days. | S056, S060 |
| Consumer Discretionary | Not produced this run: no supported evidence cell. | Revenue growth is moderate at a 6.34% median and 7.87% aggregate, with positive earnings growth and above-median margins; breadth is 29.2% positive over 20 days. | S059, S061 |
| Real Estate | Not produced this run: no supported evidence cell. | Revenue growth is solid at a 7.24% median and 12.86% aggregate, with strong earnings growth and high margins; breadth is 23.3% positive over 20 days. | S062, S063 |
| Financials | Not produced this run: no supported evidence cell. | Revenue growth is moderate at an 8.39% median and 6.67% aggregate, with strong earnings growth and high margins; breadth is 11.8% positive over 20 days. | S064, S065 |
| Utilities | Not produced this run: no supported evidence cell. | Revenue growth is solid at an 8.33% median and 10.91% aggregate, with positive earnings growth and high margins; breadth is 10.0% positive over 20 days. | S066, S067 |
| Materials | Not produced this run: no supported evidence cell. | Revenue growth is solid at an 8.04% median and 9.11% aggregate, with positive earnings growth and moderate margins; breadth is 16.7% positive over 20 days. | S068, S071 |
| Industrials | Not produced this run: no supported evidence cell. | Revenue growth is solid at a 7.96% median and 10.47% aggregate, with positive earnings growth and above-median margins; breadth is 31.3% positive over 20 days. | S069, S070 |
| Communication Services | Not produced this run: no supported evidence cell. | Revenue growth is strong at a 9.01% median and 15.27% aggregate, with wide earnings dispersion and high margins; breadth is 63.6% positive over 20 days. | S072, S074 |
| Information Technology | Not produced this run: no supported evidence cell. | Revenue growth is the strongest among the sectors at a 17.8% median and 30.81% aggregate, with very high earnings growth and margins; breadth is 18.4% positive over 20 days. | S073, S075 |
| Energy | Not produced this run: no supported evidence cell. | Revenue growth is the highest among the sectors at a 20.75% median and 22.19% aggregate, with very strong earnings growth and above-median margins; breadth is 0.0% positive over 20 days. | S076, S078 |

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

- **XLC:** Communication Services is the only sector with positive recent returns and the strongest relative 20-day performance (+10.03%), with a 60-day return of -1.22% versus a broad drawdown in several other sectors; its holdings are concentrated in META, GOOGL/GOOG, APP, DIS and TTWO, though the 5-day and 20-day moves remain modest and the 60-day trend is slightly negative. (source IDs: S072, S074; coverage: 75.2081794%)
- **XLP:** Consumer Staples offers a defensive profile in a late-cycle, high-rate, risk-neutral regime, with a 60-day return of 6.93% and the strongest relative 20-day performance among the listed sectors (+4.90%); holdings are led by WMT, COST, PG, KO, PM and MO, though recent 5-day and 20-day returns are negative. (source IDs: S056, S060; coverage: 64.0931695%)
- **XLRE:** Real Estate shows the strongest relative 20-day performance (+5.07%) and the smallest 5-day decline (-1.78%) among the sector ETFs, with a 60-day return of 1.47%; holdings include WELL, PLD, EQIX, AMT, SPG and PSA, but the 20-day return is still negative and the 60-day trend is modest. (source IDs: S062, S063; coverage: 59.5801501%)

No qualifying ETF ideas with numeric expected returns this run.
- XLC: ETF_VALUATION_METHOD_UNAVAILABLE — Numeric return assumptions were withheld; no defensible ETF valuation method was supplied.
- XLP: ETF_VALUATION_METHOD_UNAVAILABLE — Numeric return assumptions were withheld; no defensible ETF valuation method was supplied.
- XLRE: ETF_VALUATION_METHOD_UNAVAILABLE — Numeric return assumptions were withheld; no defensible ETF valuation method was supplied.

## Stock Research Funnel

Deterministic trace from screening through triage and company research. A ticker appears here only as research evidence, not as a recommendation.

Counts: screened=20; company jobs=2; watchlist/blocked=2; validated=0.

| Ticker | Screen rank | Triage action | Company status | Rejection / status reason |
| --- | ---: | --- | --- | --- |
| PANW | 1 | DEEP_RESEARCH_REQUIRED | WATCHLIST | UNKNOWN_SOURCE_IDS:S001 |
| FTNT | 2 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| CHTR | 3 | DEEP_RESEARCH_REQUIRED | WATCHLIST | UNSUPPORTED_PROSE_NUMBER:$6,326 million;UNSUPPORTED_PROSE_NUMBER:$1,630 million;REQUIRED_CLAIM_MISSING:operating_cash_flow:9M:CURRENT;REQUIRED_CLAIM_MISSING:capital_expenditure:9M:CURRENT |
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
| NVDA | 17 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| MU | 18 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| AVGO | 19 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |
| META | 20 | NOT_RESEARCHED | NOT_RUN | The triage model returned no assessment for this ticker. Not examined, therefore NOT_RESEARCHED (not REJECTED). |

## Evidence-Labeled Watchlist

These names completed at least one research stage but are not approved as Buy ideas. The label records the stage outcome; it is not a price target.

- **PANW** — WATCHLIST: UNKNOWN_SOURCE_IDS:S001
- **CHTR** — WATCHLIST: UNSUPPORTED_PROSE_NUMBER:$6,326 million;UNSUPPORTED_PROSE_NUMBER:$1,630 million;REQUIRED_CLAIM_MISSING:operating_cash_flow:9M:CURRENT;REQUIRED_CLAIM_MISSING:capital_expenditure:9M:CURRENT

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

- Equities: favor defensives/relative laggards such as Health Care, Consumer Staples, and Real Estate over Information Technology and Energy, given weak 20-day breadth and IT's -10.19% return.
- Rates: a steep, positively sloped curve with restrictive policy and anchored inflation favors carry and term-premium compensation; long yields near 5.26%-5.30% remain a headwind for equity valuations.
- Credit: stable HY/IG spreads and functioning markets support risk assets, but outflows from LQD and persistent selling in some assets argue for selectivity and monitoring of spread widening.

## Catalysts

No dated catalyst was verified for this window; no catalyst row is published this run.

## Key Risks

- Reacceleration in inflation if CPI or breakevens rise above 2.09%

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
| S008 | filing | FTNT | 2026-10-30 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001262039&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-10-30 (accession 0001262039-26-000027) 8-K filed 2026-10-28 (accession 0001262039-26-000024) |
| S009 | filing | PANW | 2026-12-10 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001327567&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-12-10 (accession 0001193125-26-492721) 10-Q filed 2026-11-19 (accession 0001327567-26-000033) |
| S010 | filing | CHTR | 2026-11-06 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001091667&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-06 (accession 0001091667-26-000073) 8-K filed 2026-11-06 (accession 0001091667-26-000072) |
| S011 | news | PANW | Fri, 11 Dec 2026 08:29:43 GMT | ok | https://news.google.com/rss/search?q=PANW+Palo+Alto+Networks+stock&hl=en-US&gl=US&ceid=US:en | ‘Never Seen A Threat Environment Like This Before’: Palo Alto CEO Warns As Cybersecurity Stocks Rally On Rising Attacks, AI Fears - Yahoo Finance — Yahoo Finance (Fri, 11 Dec 2026 08:29:43 GMT) CrowdStrike, Palo Alto Networks among Jefferies' top cybersecurity stocks for 2027 (CRWD:NASDAQ) - Seeking Alpha — Seeking Alpha (Sat, 12 Dec 2026 13:00:45 GMT) |
| S012 | news | FTNT | Wed, 09 Dec 2026 05:35:00 GMT | ok | https://news.google.com/rss/search?q=FTNT+Fortinet+stock&hl=en-US&gl=US&ceid=US:en | Fortinet (FTNT) Jumps 10% Ahead of Business Updates Next Week - Yahoo Finance — Yahoo Finance (Wed, 09 Dec 2026 05:35:00 GMT) Why Fortinet Stock Bumped Higher Today - Nasdaq — Nasdaq (Sat, 12 Dec 2026 01:26:00 GMT) |
| S013 | filing | FTNT | 2026-10-30 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001262039.json | Diluted EPS 2.39 for period ending 2026-09-30 (filed 2026-10-30) |
| S014 | filing | AXON | 2026-11-25 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001069183&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-25 (accession 0001628280-26-075976) 8-K filed 2026-11-18 (accession 0001628280-26-074663) |
| S015 | filing | PANW | 2026-11-19 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001327567.json | Diluted EPS 0.57 for period ending 2026-10-31 (filed 2026-11-19) |
| S016 | stock | PANW | 2026-12-12 | ok | https://finance.yahoo.com/quote/PANW | Trailing P/E: 771.6141 Forward P/E: 89.32296 |
| S017 | filing | CHTR | 2026-11-06 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001091667.json | Diluted EPS 0.38 for period ending 2026-09-30 (filed 2026-11-06) |
| S018 | stock | FTNT | 2026-12-12 | ok | https://finance.yahoo.com/quote/FTNT | Trailing P/E: 60.954227 Forward P/E: 44.37102 |
| S019 | stock | CHTR | 2026-12-12 | ok | https://finance.yahoo.com/quote/CHTR | Trailing P/E: 16.518795 Forward P/E: 3.8530374 |
| S020 | news | CHTR | Sat, 12 Dec 2026 11:07:46 GMT | ok | https://news.google.com/rss/search?q=CHTR+Charter+Communications+stock&hl=en-US&gl=US&ceid=US:en | How Cost Cuts At Charter Communications Stock Has Changed Its Investment Story - Yahoo Finance — Yahoo Finance (Sat, 12 Dec 2026 11:07:46 GMT) Can Charter Communications (CHTR) Still Look Undervalued On Its Cost Cut And Capex Plan? - Yahoo Finance — Yahoo Finance (Sat, 12 Dec 2026 10:10:02 GMT) |
| S021 | filing | AKAM | 2026-11-12 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001086222&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-12 (accession 0001193125-26-458699) 8-K filed 2026-11-10 (accession 0001193125-26-455539) |
| S022 | filing | FFIV | 2026-12-04 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001048695&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-12-04 (accession 0001048695-26-000080) 10-K filed 2026-11-17 (accession 0001048695-26-000077) |
| S023 | stock | AXON | 2026-12-12 | ok | https://finance.yahoo.com/quote/AXON | Trailing P/E: 126.71383 Forward P/E: 42.235905 |
| S024 | news | AKAM | Thu, 10 Dec 2026 12:43:31 GMT | ok | https://news.google.com/rss/search?q=AKAM+Akamai+Technologies+stock&hl=en-US&gl=US&ceid=US:en | Akamai Technologies Inc (AKAM) Stock Price and Data - Business Insider — Business Insider (Thu, 10 Dec 2026 12:43:31 GMT) Why Is Akamai Technologies Stock Soaring Monday? - Benzinga — Benzinga (Mon, 07 Dec 2026 11:19:31 GMT) |
| S025 | news | AXON | Fri, 11 Dec 2026 14:23:00 GMT | ok | https://news.google.com/rss/search?q=AXON+Axon+Enterprise+stock&hl=en-US&gl=US&ceid=US:en | Axon Enterprise vs. Synopsys: Which Stock Is a Better Buy for 2027? - Nasdaq — Nasdaq (Fri, 11 Dec 2026 14:23:00 GMT) Have Axon Enterprise Insiders Been Selling Stock? - Moomoo — Moomoo (Sat, 12 Dec 2026 14:28:55 GMT) |
| S026 | filing | AXON | 2026-11-06 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001069183.json | Diluted EPS 3.08 for period ending 2026-09-30 (filed 2026-11-06) |
| S027 | stock | AKAM | 2026-12-12 | ok | https://finance.yahoo.com/quote/AKAM | Trailing P/E: 42.54086 Forward P/E: 15.8001375 |
| S028 | filing | AKAM | 2026-11-06 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001086222.json | Diluted EPS 2 for period ending 2026-09-30 (filed 2026-11-06) |
| S029 | news | FFIV | Mon, 30 Nov 2026 08:00:00 GMT | ok | https://news.google.com/rss/search?q=FFIV+F5%2C+Inc.+stock&hl=en-US&gl=US&ceid=US:en | FFIV: F5 Inc Latest Stock Price, Analysis, News and Trading Ideas - Stocktwits — Stocktwits (Mon, 30 Nov 2026 08:00:00 GMT) PENG vs. FFIV: Which Stock Is the Better Value Option? - Nasdaq — Nasdaq (Mon, 07 Dec 2026 15:40:00 GMT) |
| S030 | filing | BIIB | 2026-10-28 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000875045&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-10-28 (accession 0000875045-26-000096) 8-K filed 2026-10-28 (accession 0000875045-26-000094) |
| S031 | stock | FFIV | 2026-12-12 | ok | https://finance.yahoo.com/quote/FFIV | Trailing P/E: 30.92636 Forward P/E: 20.64994 |
| S032 | filing | CSCO | 2026-11-17 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000858877&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-17 (accession 0000858877-26-000185) 8-K filed 2026-11-12 (accession 0000858877-26-000170) |
| S033 | filing | FFIV | 2026-11-17 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001048695.json | Diluted EPS 12.52 for period ending 2026-09-30 (filed 2026-11-17) |
| S034 | news | BIIB | Fri, 11 Dec 2026 17:55:18 GMT | ok | https://news.google.com/rss/search?q=BIIB+Biogen+stock&hl=en-US&gl=US&ceid=US:en | Biogen Inc. (BIIB) Stock Price, News, Quote & History - Yahoo! Finance Canada — Yahoo! Finance Canada (Fri, 11 Dec 2026 17:55:18 GMT) Biogen Inc. Common Stock (BIIB) Stock Price and Data - Business Insider — Business Insider (Wed, 09 Dec 2026 13:28:16 GMT) |
| S035 | stock | CSCO | 2026-12-12 | ok | https://finance.yahoo.com/quote/CSCO | Trailing P/E: 31.271276 Forward P/E: 19.4368 |
| S036 | filing | SNDK | 2026-11-19 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0002023554&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-19 (accession 0001628280-26-075127) 8-K filed 2026-11-18 (accession 0001628280-26-074848) |
| S037 | filing | AMD | 2026-12-08 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000002488&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-12-08 (accession 0000002488-26-000223) 8-K filed 2026-11-20 (accession 0000002488-26-000218) |
| S038 | stock | BIIB | 2026-12-12 | ok | https://finance.yahoo.com/quote/BIIB | Trailing P/E: 129.54507 Forward P/E: 18.56539 |
| S039 | stock | SNDK | 2026-12-12 | ok | https://finance.yahoo.com/quote/SNDK | Trailing P/E: 5.472506 Forward P/E: 2.412378 |
| S040 | filing | BIIB | 2026-10-28 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000875045.json | Diluted EPS 2.66 for period ending 2026-09-30 (filed 2026-10-28) |
| S041 | news | CSCO | Wed, 09 Dec 2026 01:34:00 GMT | ok | https://news.google.com/rss/search?q=CSCO+Cisco+stock&hl=en-US&gl=US&ceid=US:en | Is Cisco Systems (CSCO) Fully Priced After Its AI Push? - Yahoo Finance — Yahoo Finance (Wed, 09 Dec 2026 01:34:00 GMT) Where Could Cisco Stock Be A Year From Now? - Trefis — Trefis (Fri, 11 Dec 2026 10:48:19 GMT) |
| S042 | filing | SNDK | 2026-10-30 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0002023554.json | Diluted EPS 52.6 for period ending 2026-10-02 (filed 2026-10-30) |
| S043 | news | SNDK | Fri, 11 Dec 2026 16:50:02 GMT | ok | https://news.google.com/rss/search?q=SNDK+Sandisk+stock&hl=en-US&gl=US&ceid=US:en | Sandisk Is 1 of the Stock Market’s Biggest Bargains Entering 2027 - Yahoo Finance — Yahoo Finance (Fri, 11 Dec 2026 16:50:02 GMT) SanDisk Is Down 20% in a Month as TrendForce Forecasts NAND Prices Will Start Falling in 2027. What Will It Take to Get SNDK Stock Back to $100? - 24/7 Wall St. — 24/7 Wall St. (Fri, 11 Dec 2026 19:07:00 GMT) |
| S044 | filing | WSM | 2026-11-24 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000719955&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-24 (accession 0000719955-26-000248) 8-K filed 2026-11-19 (accession 0000719955-26-000244) |
| S045 | stock | AMD | 2026-12-12 | ok | https://finance.yahoo.com/quote/AMD | Trailing P/E: 89.80342 Forward P/E: 23.827019 |
| S046 | filing | AMD | 2026-11-04 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000002488.json | Diluted EPS 3.69 for period ending 2026-09-26 (filed 2026-11-04) |
| S047 | filing | CSCO | 2026-11-17 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000858877.json | Diluted EPS 1.14 for period ending 2026-10-24 (filed 2026-11-17) |
| S048 | filing | LYB | 2026-11-20 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001489393&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-20 (accession 0001489393-26-000072) 10-Q filed 2026-10-30 (accession 0001489393-26-000070) |
| S049 | news | WSM | Fri, 11 Dec 2026 21:22:47 GMT | ok | https://news.google.com/rss/search?q=WSM+Williams-Sonoma%2C+Inc.+stock&hl=en-US&gl=US&ceid=US:en | Williams-Sonoma, Inc. (WSM) Stock Price, News, Quote & History - Yahoo! Finance Canada — Yahoo! Finance Canada (Fri, 11 Dec 2026 21:22:47 GMT) Williams Sonoma Plunges 26% in a Month: Buy, Sell or Hold the Stock? - Nasdaq — Nasdaq (Mon, 07 Dec 2026 13:47:00 GMT) |
| S050 | stock | WSM | 2026-12-12 | ok | https://finance.yahoo.com/quote/WSM | Trailing P/E: 17.93412 Forward P/E: 17.492743 |
| S051 | news | AMD | Fri, 11 Dec 2026 17:17:32 GMT | ok | https://news.google.com/rss/search?q=AMD+Advanced+Micro+Devices+stock&hl=en-US&gl=US&ceid=US:en | Nvidia Isn’t the Only AI Chip Stock That Could Make Investors Rich - Yahoo Finance — Yahoo Finance (Fri, 11 Dec 2026 17:17:32 GMT) AMD vs. Qualcomm: As AI Bubble Fears Grow, Which Semiconductor Stock Offers Better Value for 2027? - The Motley Fool — The Motley Fool (Fri, 11 Dec 2026 16:45:02 GMT) |
| S052 | news | LYB | Sat, 12 Dec 2026 09:19:46 GMT | ok | https://news.google.com/rss/search?q=LYB+LyondellBasell+stock&hl=en-US&gl=US&ceid=US:en | LyondellBasell Industries N.V. (LYB) Stock Price, News, Quote & History - Yahoo! Finance Canada — Yahoo! Finance Canada (Sat, 12 Dec 2026 09:19:46 GMT) Lyondellbasell Industries Nv Stock Price Forecast. Should You Buy LYB? - StockInvest.us — StockInvest.us (Thu, 10 Dec 2026 08:00:00 GMT) |
| S053 | stock | LYB | 2026-12-12 | ok | https://finance.yahoo.com/quote/LYB | Trailing P/E: 11.479419 Forward P/E: 7.5318885 |
| S054 | etf | XLV | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLV | Trailing P/E: 30.690247 Market price: 179.46 |
| S055 | filing | WSM | 2026-11-24 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000719955.json | Diluted EPS 7.15 for period ending 2026-11-01 (filed 2026-11-24) |
| S056 | etf | XLP | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLP | Trailing P/E: 25.62022 Market price: 89.28 |
| S057 | filing | LYB | 2026-10-30 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001489393.json | Diluted EPS 4.42 for period ending 2026-09-30 (filed 2026-10-30) |
| S058 | news | XLV | Mon, 07 Dec 2026 19:08:21 GMT | ok | https://news.google.com/rss/search?q=XLV+Health+Care+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | Sector Update: Healthcare Stocks Lower in Afternoon Trading - Moomoo — Moomoo (Mon, 07 Dec 2026 19:08:21 GMT) Healthcare ETFs Shine as Investors Rotate Out of Tech - Yahoo Finance — Yahoo Finance (Thu, 19 Nov 2026 08:00:00 GMT) |
| S059 | etf | XLY | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLY | Trailing P/E: 24.102518 Market price: 115.27 |
| S060 | news | XLP | Mon, 07 Dec 2026 10:20:02 GMT | ok | https://news.google.com/rss/search?q=XLP+Consumer+Staples+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | Should You Invest in the Invesco S&P 500 Equal Weight Consumer Staples ETF (RSPS)? - Yahoo Finance — Yahoo Finance (Mon, 07 Dec 2026 10:20:02 GMT) Sector ETF Flows Whipsaw During Volatile November - ETF Database — ETF Database (Thu, 10 Dec 2026 16:16:06 GMT) |
| S061 | news | XLY | Thu, 10 Dec 2026 07:46:17 GMT | ok | https://news.google.com/rss/search?q=XLY+Consumer+Discretionary+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | State Street Consumer Discretionary Select Sector SPDR ETF (XLY) stock price, news, quote and history - Yahoo Finance Singapore — Yahoo Finance Singapore (Thu, 10 Dec 2026 07:46:17 GMT) State Street Consumer Discretionary Select Sector SPDR ETF (XLY) stock price, news, quote and history - Yahoo Finance Australia — Yahoo Finance Australia (Wed, 09 Dec 2026 14:25:14 GMT) |
| S062 | news | XLRE | Sat, 12 Dec 2026 17:00:59 GMT | ok | https://news.google.com/rss/search?q=XLRE+Real+Estate+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | Real estate stocks decline on Fed rate hike; 2027 could see slowing housing inflation (XLRE:NYSEARCA) - Seeking Alpha — Seeking Alpha (Sat, 12 Dec 2026 17:00:59 GMT) XLRE vs. RWO: Which Real Estate ETF Offers Better Value - The Motley Fool — The Motley Fool (Sat, 03 Oct 2026 07:00:00 GMT) |
| S063 | etf | XLRE | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLRE | Trailing P/E: 30.434048 Market price: 43.57 |
| S064 | etf | XLF | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLF | Trailing P/E: 15.425988 Market price: 54.31 |
| S065 | news | XLF | Wed, 25 Nov 2026 08:00:00 GMT | ok | https://news.google.com/rss/search?q=XLF+Financials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | Should You Invest in the State Street Financial Select Sector SPDR ETF (XLF)? - Yahoo Finance — Yahoo Finance (Wed, 25 Nov 2026 08:00:00 GMT) Should You Invest in the State Street Financial Select Sector SPDR ETF (XLF)? - Yahoo Finance — Yahoo Finance (Wed, 23 Sep 2026 07:00:00 GMT) |
| S066 | etf | XLU | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLU | Trailing P/E: 17.389015 Market price: 41.81 |
| S067 | news | XLU | Tue, 08 Dec 2026 03:29:37 GMT | ok | https://news.google.com/rss/search?q=XLU+Utilities+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | State Street Utilities Select Sector SPDR ETF (XLU) ETF Price and Holdings - Business Insider — Business Insider (Tue, 08 Dec 2026 03:29:37 GMT) Should You Invest in the State Street Utilities Select Sector SPDR ETF (XLU)? - Yahoo Finance — Yahoo Finance (Thu, 30 Apr 2026 07:00:00 GMT) |
| S068 | etf | XLB | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLB | Trailing P/E: 22.589167 Market price: 49.86 |
| S069 | news | XLI | Fri, 11 Dec 2026 18:57:59 GMT | ok | https://news.google.com/rss/search?q=XLI+Industrials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | State Street Industrial Select Sector SPDR ETF (XLI) Stock Price, News, Quote & History - Yahoo! Finance Canada — Yahoo! Finance Canada (Fri, 11 Dec 2026 18:57:59 GMT) Industrial Select Sector SPDR ETF (XLI) stock price, news, quote and history - Yahoo Finance UK — Yahoo Finance UK (Fri, 11 Dec 2026 13:23:13 GMT) |
| S070 | etf | XLI | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLI | Trailing P/E: 25.794949 Market price: 163.53 |
| S071 | news | XLB | Mon, 24 Aug 2026 07:00:00 GMT | ok | https://news.google.com/rss/search?q=XLB+Materials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | Should You Invest in the State Street Materials Select Sector SPDR ETF (XLB)? - Yahoo Finance — Yahoo Finance (Mon, 24 Aug 2026 07:00:00 GMT) Should You Invest in the State Street Materials Select Sector SPDR ETF (XLB)? - Yahoo Finance — Yahoo Finance (Wed, 28 Oct 2026 07:00:00 GMT) |
| S072 | etf | XLC | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLC | Trailing P/E: 16.036081 Market price: 110.98 |
| S073 | etf | XLK | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLK | Trailing P/E: 24.014797 Market price: 156.07 |
| S074 | news | XLC | Sat, 12 Dec 2026 10:36:40 GMT | ok | https://news.google.com/rss/search?q=XLC+Communication+Services+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | State Street Communication Services Select Sector SPDR ETF (XLC) Stock Price, News, Quote & History - Yahoo! Finance Canada — Yahoo! Finance Canada (Sat, 12 Dec 2026 10:36:40 GMT) State Street Communication Services Select Sector SPDR ETF - ETF Database — ETF Database (Tue, 08 Dec 2026 19:27:31 GMT) |
| S075 | news | XLK | Wed, 09 Dec 2026 14:05:00 GMT | ok | https://news.google.com/rss/search?q=XLK+Information+Technology+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | Investors Looking to XLK for Broad Tech Exposure Should See This First - 24/7 Wall St. — 24/7 Wall St. (Wed, 09 Dec 2026 14:05:00 GMT) Better Tech ETF for 2027: State Street's XLK vs. Fidelity's FTEC - Yahoo Finance — Yahoo Finance (Thu, 12 Nov 2026 08:00:00 GMT) |
| S076 | news | XLE | Fri, 11 Dec 2026 20:34:11 GMT | ok | https://news.google.com/rss/search?q=XLE+Energy+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en | Helmerich & Payne retreats 9% amid steep energy-sector slide (HP:NYSE) - Seeking Alpha — Seeking Alpha (Fri, 11 Dec 2026 20:34:11 GMT) XLE Tops August Sector Rankings as Energy Stocks Surge - ETF Trends — ETF Trends (Wed, 02 Sep 2026 07:00:00 GMT) |
| S077 | etf | ACWI | 2026-12-12 | ok | https://finance.yahoo.com/quote/ACWI | Trailing P/E: 18.418734 Market price: 146.69 |
| S078 | etf | XLE | 2026-12-12 | ok | https://finance.yahoo.com/quote/XLE | Trailing P/E: 12.965146 Market price: 58.82 |
| S079 | news | ACWI | Tue, 26 May 2026 11:17:52 GMT | ok | https://news.google.com/rss/search?q=ACWI+ACWI+stock&hl=en-US&gl=US&ceid=US:en | ACWI - iShares MSCI ACWI ETF Stock Price and Quote - Finviz — Finviz (Tue, 26 May 2026 11:17:52 GMT) 2 Global ETFs Do the U.S.-vs.-International Rebalancing for You - 24/7 Wall St. — 24/7 Wall St. (Mon, 23 Nov 2026 08:00:00 GMT) |

## Sources

- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFF&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLH0A0HYM2&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLC0A0CM&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCSL&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=PAYEMS&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=T10Y2Y&cosd=2026-01-01 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001262039&type=10-Q&dateb=&owner=include&count=10 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001327567&type=10-Q&dateb=&owner=include&count=10 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001091667&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=PANW+Palo+Alto+Networks+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=FTNT+Fortinet+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001262039.json ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001069183&type=10-Q&dateb=&owner=include&count=10 ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001327567.json ()
- : https://finance.yahoo.com/quote/PANW ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001091667.json ()
- : https://finance.yahoo.com/quote/FTNT ()
- : https://finance.yahoo.com/quote/CHTR ()
- : https://news.google.com/rss/search?q=CHTR+Charter+Communications+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001086222&type=10-Q&dateb=&owner=include&count=10 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001048695&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/AXON ()
- : https://news.google.com/rss/search?q=AKAM+Akamai+Technologies+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=AXON+Axon+Enterprise+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001069183.json ()
- : https://finance.yahoo.com/quote/AKAM ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001086222.json ()
- : https://news.google.com/rss/search?q=FFIV+F5%2C+Inc.+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000875045&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/FFIV ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000858877&type=10-Q&dateb=&owner=include&count=10 ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001048695.json ()
- : https://news.google.com/rss/search?q=BIIB+Biogen+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/CSCO ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0002023554&type=10-Q&dateb=&owner=include&count=10 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000002488&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/BIIB ()
- : https://finance.yahoo.com/quote/SNDK ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000875045.json ()
- : https://news.google.com/rss/search?q=CSCO+Cisco+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0002023554.json ()
- : https://news.google.com/rss/search?q=SNDK+Sandisk+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000719955&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/AMD ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000002488.json ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000858877.json ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001489393&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=WSM+Williams-Sonoma%2C+Inc.+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/WSM ()
- : https://news.google.com/rss/search?q=AMD+Advanced+Micro+Devices+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=LYB+LyondellBasell+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/LYB ()
- : https://finance.yahoo.com/quote/XLV ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000719955.json ()
- : https://finance.yahoo.com/quote/XLP ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001489393.json ()
- : https://news.google.com/rss/search?q=XLV+Health+Care+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLY ()
- : https://news.google.com/rss/search?q=XLP+Consumer+Staples+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLY+Consumer+Discretionary+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLRE+Real+Estate+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLRE ()
- : https://finance.yahoo.com/quote/XLF ()
- : https://news.google.com/rss/search?q=XLF+Financials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLU ()
- : https://news.google.com/rss/search?q=XLU+Utilities+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLB ()
- : https://news.google.com/rss/search?q=XLI+Industrials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLI ()
- : https://news.google.com/rss/search?q=XLB+Materials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLC ()
- : https://finance.yahoo.com/quote/XLK ()
- : https://news.google.com/rss/search?q=XLC+Communication+Services+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLK+Information+Technology+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLE+Energy+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ACWI ()
- : https://finance.yahoo.com/quote/XLE ()
- : https://news.google.com/rss/search?q=ACWI+ACWI+stock&hl=en-US&gl=US&ceid=US:en ()

## AI Provenance

- Provider / model: nous / upstage/solar-mini-4-5:free
- Market research: attempts=2 tokens=20361 (prompt=17961, completion=2400) runtime=7.98s
- Market research termination: finish_reason=stop max_tokens=not recorded truncations_rejected=0
- Fundamental research: generated this run at 2026-12-12T22:21:15.097949+00:00
- Evidence source dates: {'as_of': '2026-12-11', 'latest_equity_date': '2026-12-11', 'latest_macro_date': '2026-12-11', 'flows_date': '2026-12-11', 'breadth_date': '2026-12-11'}
- Evidence fingerprint: 70d881ac4d5b914d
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

- `dangling_clause`: removed 181 characters of model prose (sha256 2f28a1229da9); the removed text is recorded in the run snapshot, not republished here.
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
- `truncated_or_unterminated`: removed 60 characters of model prose (sha256 bca41ea13e9b); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 60 characters of model prose (sha256 9b12d221965c); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 48 characters of model prose (sha256 d3c9ce8f6063); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 63 characters of model prose (sha256 ae78cfe4a09c); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 70 characters of model prose (sha256 c5c866b1c1f5); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 68 characters of model prose (sha256 35a942cba21e); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 72 characters of model prose (sha256 f005f6d2b7be); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 56 characters of model prose (sha256 5e5c59426339); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 64 characters of model prose (sha256 c2b01d006dea); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 66 characters of model prose (sha256 dfe45bfc8965); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 67 characters of model prose (sha256 4d09db31129d); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 0d9b43302cff); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 43 characters of model prose (sha256 71356e778b13); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 52703bedc932); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 43 characters of model prose (sha256 d14a1b46fcd2); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 464fd08ee48e); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 46 characters of model prose (sha256 e066e1fb0adb); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 b972ee87e4c6); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 43 characters of model prose (sha256 1f20afc3842c); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 010cd485cf10); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 43 characters of model prose (sha256 a1d28b2466cd); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 4e7fa93e92cb); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 48 characters of model prose (sha256 12a09bf83017); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 24 characters of model prose (sha256 edc568712361); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 47 characters of model prose (sha256 888e1ca43d02); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 cae211803618); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 48 characters of model prose (sha256 2ac89a395c82); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 656afa540880); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 44 characters of model prose (sha256 37f2ff07595d); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 24 characters of model prose (sha256 3c61db33535b); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 46 characters of model prose (sha256 d56b13e0a9bc); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 592650f27bee); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 44 characters of model prose (sha256 9066db4f1e23); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 25 characters of model prose (sha256 27c2dbe6173a); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 44 characters of model prose (sha256 d671f6f91177); the removed text is recorded in the run snapshot, not republished here.
- `truncated_or_unterminated`: removed 34 characters of model prose (sha256 3300e4927d09); the removed text is recorded in the run snapshot, not republished here.

## Generation Records

| Stage | Substage | Ticker | Model | Provider | Prompt | Completion | Total | Cost (USD) | Cost source | Finish reason | Attempts |
| --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- | ---: |
| company_research | 4A | CHTR | upstage/solar-mini-4-5:free | nous | 33149 | 1606 | 34755 | 0.0 | free_path | stop | 2 |
| company_research | 4A | PANW | upstage/solar-mini-4-5:free | nous | 33048 | 1543 | 34591 | 0.0 | free_path | stop | 1 |
| etf_research | etf |  | upstage/solar-mini-4-5:free | nous | 5322 | 362 | 5684 | 0.0 | free_path | stop | 1 |
| macro_analysis | macro |  | upstage/solar-mini-4-5:free | nous | 11331 | 1314 | 12645 | 0.0 | free_path | stop | 1 |
| macro_analysis | multi_asset |  | upstage/solar-mini-4-5:free | nous | 6630 | 1086 | 7716 | 0.0 | free_path | stop | 1 |
| research_selection | triage |  | upstage/solar-mini-4-5:free | nous | 8483 | 490 | 8973 | 0.0 | free_path | stop | 1 |
| sector_research | sectors |  | upstage/solar-mini-4-5:free | nous | 15953 | 4678 | 20631 | 0.0 | free_path | stop | 2 |

Configured model path: `upstage/solar-mini-4-5:free` / provider `nous`; paid fallback disabled. Every row above is one recorded AI call; cost is verified zero by the fail-closed runtime contract.
