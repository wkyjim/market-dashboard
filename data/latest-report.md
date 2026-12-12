# AEGIS AI-First Market Intelligence

Research generated at: 12 December 2026, 08:42 UTC
Database freshness: equity 2026-12-11 (latest row retrieved 2026-12-12 13:09:45.622573+08:00)
Data cutoff: 2026-12-11 US cash close
Snapshot ID: aegis-hourly-20261212T084203Z

## Executive Summary

- **AI market view: The market is in a broad, late-cycle risk-off phase: the S&P 500 is down sharply over 20 days, breadth is weak and deteriorating, and technology is the weakest sector, while communication services and real estate are the relative laggards' outperformers. Credit spreads and the policy rate suggest a contained but not benign backdrop, with liquidity and credit stress not yet extreme.**
- The S&P 500 closed at 7,066.17 on 2026-12-11, down 6.93% over 20 days, with only 22.36% of constituents positive over that window.
- Breadth is weak: 40.24% above the 50-day and 49.08% above the 200-day, with the 50-day breadth down 23.82 points over 5 days and 29.50 points over 20 days.
- Information Technology is the weakest sector, down 10.19% over 20 days and 17.01% over 60 days, while Communication Services is the only sector up over 20 days (+3.18%).
- Credit spreads are elevated but not extreme: high-yield OAS at 3.76 and investment-grade OAS at 0.97 as of 2026-12-10.
- The effective federal funds rate was 4.14 as of 2026-12-10, and the 10Y-2Y spread was +0.14 on 2026-12-11.
- ETF flow data as of 2026-12-04 show neutral-to-outflow pressure in semiconductor ETFs, with SMH flagged for exceptional institutional selling.

## Data QC

- Status: **PASS_WITH_WARNINGS**
- Equity session: 0 completed session(s) behind inference date
- Macro session: 2026-12-11 (0 completed session(s) behind inference date)
- Equity provenance: 362 provisional / 12675 canonical
- Breadth lag: 0 session(s); ETF-flow lag: 5 session(s)
- Note: Equity session contains a mix of provisional yfinance and canonical Massive rows.
- External sources: 79 ok / 0 unavailable; retrieved 2026-12-12T08:43:14.208131+00:00

## Idea Discovery

- S&P 500 universe: 503; eligible: 499; transparent shortlist: 20
- Method: independent momentum/dislocation/PE/liquidity buckets; no composite score
- Evidence used: latest close, 20d and 60d price returns, 60d drawdown, trailing P/E, earnings yield, sector-relative P/E, dollar volume, GICS sector
- Not available as verified inputs: verified earnings-revision history for the full universe, FY+2 consensus, structured industry catalyst calendar
- Eligible but not shortlisted: 479 (outside the top independent momentum, dislocation, valuation and liquidity buckets)
- Included: PANW (top_20d_momentum); FTNT (top_20d_momentum); CHTR (top_20d_momentum); AXON (top_20d_momentum); AKAM (top_20d_momentum); FFIV (top_20d_momentum); BIIB (top_20d_momentum); CSCO (top_20d_momentum); SNDK (largest_20d_dislocation); AMD (largest_20d_dislocation); WSM (largest_20d_dislocation); LYB (largest_20d_dislocation); COIN (largest_20d_dislocation); NOW (largest_20d_dislocation); CRM (largest_20d_dislocation); ORCL (largest_20d_dislocation); NVDA (liquidity_leader); MU (liquidity_leader); AVGO (liquidity_leader); META (liquidity_leader)
- Excluded reasons: {"missing_recent_or_latest_price": 4}
- Valuation-quality rejected: [{"flags": ["forward_pe_outside_plausible_range", "implausible_earnings_yield", "forward_eps_vs_reported_jump"], "ticker": "CHTR"}, {"flags": ["forward_pe_outside_plausible_range", "implausible_earnings_yield"], "ticker": "SNDK"}, {"flags": ["forward_eps_missing", "forward_pe_unavailable"], "ticker": "COIN"}, {"flags": ["forward_eps_missing", "forward_pe_unavailable"], "ticker": "NOW"}, {"flags": ["forward_eps_missing", "forward_pe_unavailable"], "ticker": "CRM"}, {"flags": ["forward_eps_missing", "forward_pe_unavailable"], "ticker": "ORCL"}, {"flags": ["forward_eps_missing", "forward_pe_unavailable"], "ticker": "NVDA"}, {"flags": ["forward_eps_missing", "forward_pe_unavailable"], "ticker": "MU"}, {"flags": ["forward_eps_missing", "forward_pe_unavailable"], "ticker": "AVGO"}, {"flags": ["forward_eps_missing", "forward_pe_unavailable"], "ticker": "META"}]

## Market Snapshot

| Asset | Latest | Change | Observation |
| --- | --- | --- | --- |
| S&P 500 | 7,066.17 | -6.93% over 20 days | Broad index decline with weak 20-day participation; only 112 of 503 constituents positive over 20 days. |
| Information Technology (XLK) | 156.07 | -10.19% over 20 days; -17.01% over 60 days | Weakest sector by 20-day and 60-day returns; relative 20-day return is -3.34% versus the S&P 500. |
| Communication Services (XLC) | 110.98 | +3.18% over 20 days | Only sector positive over 20 days; relative 20-day return is +10.03% versus the S&P 500. |
| Real Estate (XLRE) | 43.57 | -1.78% over 20 days | Best relative 20-day performance among defensive sectors at +5.07% versus the S&P 500. |
| Energy (XLE) | 58.82 | -8.57% over 20 days | Weak sector with a relative 20-day return of -1.72% versus the S&P 500. |

## Macro, Fiscal, Rates, Liquidity and Credit

- Inflation: CPI was 337.476 (1982-1984=100) and core CPI 339.9 as of 2026-10-01; the latest external CPI observation is 337.196 as of 2026-11-01, indicating a stable but not disinflationary trend.
- Labor: unemployment was 4.1% as of 2026-10-01, while the latest external observation is 4.0% as of 2026-11-01; nonfarm payrolls were 159,209 as of 2026-11-01.
- Policy: the effective federal funds rate was 4.14 as of 2026-12-10, leaving room for further easing but with a still-restrictive real rate depending on inflation.
- Rates: the 10Y-2Y Treasury spread was +0.14 on 2026-12-11, a modestly positive curve rather than an inversion.
- Liquidity and credit: high-yield OAS was 3.76 and investment-grade OAS was 0.97 as of 2026-12-10, indicating elevated but manageable credit stress.
- Market volatility: the frozen 5-day forecast volatility is 0.2390, above the historical baseline of 0.2772 and the EWMA baseline of 0.2452, with a spike probability of 0.5215; the forecast is prospective and not yet realized.

## Multi-Asset

- Equities: the S&P 500 is down 6.93% over 20 days, with technology down 10.19% and communication services up 3.18%; breadth is negative and deteriorating.
- Rates: the 10Y-2Y spread is +0.14, and the effective federal funds rate is 4.14; the curve is modestly positive.
- Credit: high-yield OAS at 3.76 and investment-grade OAS at 0.97 suggest elevated but not extreme stress.
- FX and commodities: no direct FX or commodity price evidence is supplied in the database; the available macro data are limited to equity indices, CPI, unemployment, payrolls, Treasury spreads and OAS.

## US Equities and 11 GICS Sectors

Macro source IDs: S001, S002, S003, S004, S005, S006, S007

| GICS sector | Evidence | AI research stance | Source IDs |
| --- | --- | --- | --- |
| Health Care | XLV closed at 179.46, down 3.19% over 5 days and 4.46% over 20 days, but up 6.31% over 60 days; relative 20-day return is +2.39% versus the S&P 500. Trailing P/E is 30.69 (S060). | Defensive relative strength over 20 and 60 days, though recent 5-day weakness. | S060 |
| Consumer Staples | XLP closed at 89.28, down 3.61% over 5 days and 1.95% over 20 days, up 6.93% over 60 days; relative 20-day return is +4.90%. Trailing P/E is 25.62 (S057). | Defensive relative strength, with the strongest 20-day relative return among the supplied sectors. | S057 |
| Consumer Discretionary | XLY closed at 115.27, down 3.90% over 5 days and 4.31% over 20 days, up 3.48% over 60 days; relative 20-day return is +2.54%. Trailing P/E is 24.10 (S059). | Modest relative resilience, but still negative over 20 days. | S059 |
| Real Estate | XLRE closed at 43.57, down 1.78% over 5 days and 20 days, up 1.47% over 60 days; relative 20-day return is +5.07%. Trailing P/E is 30.43 (S062). | Best relative 20-day performance among defensive sectors; relatively resilient. | S062 |
| Financials | XLF closed at 54.31, down 3.79% over 5 days and 6.70% over 20 days, down 2.81% over 60 days; relative 20-day return is +0.15%. Trailing P/E is 15.43 (S065). | Weak absolute performance with near-market relative 20-day behavior; lowest trailing P/E among the supplied sectors. | S065 |
| Utilities | XLU closed at 41.81, down 5.85% over 5 days and 4.57% over 20 days, up 0.29% over 60 days; relative 20-day return is +2.28%. Trailing P/E is 17.39 (S068). | Recent weakness but modest relative 20-day resilience. | S068 |
| Materials | XLB closed at 49.86, down 5.19% over 5 days and 4.74% over 20 days, down 1.68% over 60 days; relative 20-day return is +2.11%. Trailing P/E is 22.59 (S069). | Weak absolute and 60-day performance with modest relative 20-day support. | S069 |
| Industrials | XLI closed at 163.53, down 4.17% over 5 days and 3.49% over 20 days, down 3.24% over 60 days; relative 20-day return is +3.36%. Trailing P/E is 25.79 (S072). | Moderate relative resilience, but negative absolute returns across 5, 20 and 60 days. | S072 |
| Communication Services | XLC closed at 110.98, up 2.73% over 5 days and 3.18% over 20 days, down 1.22% over 60 days; relative 20-day return is +10.03%. Trailing P/E is 16.04 (S073). | Only sector positive over 20 days and the strongest relative 20-day performer. | S073 |
| Information Technology | XLK closed at 156.07, down 2.95% over 5 days, 10.19% over 20 days and 17.01% over 60 days; relative 20-day return is -3.34%. Trailing P/E is 24.01 (S075). | Weakest sector by 20-day and 60-day returns; clear relative laggard. | S075 |
| Energy | XLE closed at 58.82, down 6.50% over 5 days and 8.57% over 20 days, down 8.78% over 60 days; relative 20-day return is -1.72%. Trailing P/E is 12.97 (S077). | Weak absolute and relative 20-day performance; lowest trailing P/E among the supplied sectors. | S077 |

### Sector fundamentals, valuation and earnings

Point-in-time sector fundamentals beyond trailing P/E are not supplied in the database; the only sector-level fundamental evidence available is the trailing P/E for each ETF (S057, S059, S060, S062, S065, S068,

## Low-P/E vs High-P/E Performance


## ETF Flows and Breadth


## Stock Ideas

Single-stock research uses reported EPS, forward P/E and company fundamentals. All ideas are research judgments, not validated return predictions.

| Ticker | Security | Research view | Price | EPS | Forward P/E | Base target | Review |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PANW | Palo Alto Networks | NEW | 439.82 | 4.92393 | 89.32296 | N/A | NEW |
| FTNT | Fortinet | NEW | 173.11 | 3.90142 | 44.37102 | N/A | NEW |
| AKAM | Akamai Technologies | NEW | 109.33 | 6.91956 | 15.8001375 | 103.79 | NEW |
| FFIV | F5, Inc. | NEW | 398.95 | 20.07787 | 19.870136 | 361.4 | NEW |
| BIIB | Biogen | NEW | 301.84 | 16.24017 | 18.586012 | 292.32 | NEW |

## ETF Ideas

ETF research uses holdings, portfolio valuation and exposure. Single-stock EPS × P/E valuation is not applied to ETFs.

No qualifying ETF ideas with numeric expected returns this run.
### PANW — Palo Alto Networks

- **Type:** Stock
- **Research view:** NEW (stance: BUY)
- **Why preferred / alternatives:** PANW is preferable to the other shortlisted momentum names such as FTNT, AKAM and FFIV because it combines the strongest 20-day momentum with a relatively contained 60-day drawdown and a high gross margin, although its forward valuation is the most stretched in the group. Alternatives considered: FTNT, AKAM, FFIV.
- **Thesis:** Palo Alto Networks is the strongest momentum candidate in the shortlist, with a 20-day return of about 36.3% and a 60-day return of about 17.3%, while its 60-day drawdown is limited to about 6.6%. The company reports a 68.96% gross margin and 39.2% revenue growth, and its 8-K filing on 2026-12-10 provides a recent disclosure catalyst. The main caveat is that the forward P/E is very high at about 89.3x, so the case rests on continued cybersecurity demand and execution rather than cheap valuation.
- **Source IDs:** S009, S011, S015, S019
- **Catalysts:** 8-K filed 2026-12-10, cybersecurity demand and AI-related security spending, continued momentum in the 20-day trading window
- **Risks:** Very high forward P/E of about 89.3x, Forward EPS fiscal-period mapping is unverified, Cybersecurity spending can slow if enterprise budgets tighten
- **Valuation method:** Forward EPS × AI forward P/E multiple
- **Valuation status:** incomplete; forward-EPS source: source.forwardEps; period flags: forward_eps_fiscal_period_unverified
- **Valuation assumptions:** Target withheld. Qualitative research retained. Flags: implausible_base_return.
- **EPS:** 4.92393 — period: Yahoo +1y consensus (fiscal-year mapping unverified; not labeled FY2027)
- **Forward P/E:** 89.32296
- **FY+1 growth assumption:** 34.82%; consensus available: True; revisions available: False; FY+2: not available from retrieved source
- **Valuation horizon / peer / justification:** 12M from valuation date; fiscal-year mapping unverified / Compare with high-growth enterprise software peers such as Fortinet (FTNT) and Akamai (AKAM) on growth, gross margin and operating leverage; PANW's 34.82% forward EPS growth and 68.96% gross margin support a premium multiple, while its 4.95% operating margin and 2.44% ROE argue against the highest multiple. / Use the retrieved FY+1 consensus growth of 34.82% for PANW. The company's 68.96% gross margin and 15.15% forward revenue growth indicate strong product economics, but its 4.95% operating margin, 3.65% profit margin and 2.44% ROE show limited current profitability and capital efficiency. A 20.0x base multiple reflects growth and gross margin versus named software peers, with 24.0x for bull case and 16.0x for bear case; the multiple is not set merely to reproduce the current 89.32x forward P/E.
- **Company fundamentals:** Gross margin 68.96%; revenue growth 39.2%; operating margin 4.95%; profit margin 3.65%; return on equity 2.44%; forward EPS 4.92393; forward P/E 89.32; trailing P/E 771.61; reported diluted EPS 0.57 for the period ended 2026-10-31.
- **Bull / Base / Bear:** N/A / N/A / N/A
- **Bull / Base / Bear returns:** N/A% / N/A% / N/A%
- **Scenario probabilities:** not separately assigned; see scenario table.

### FTNT — Fortinet

- **Type:** Stock
- **Research view:** NEW (stance: BUY)
- **Why preferred / alternatives:** FTNT is preferable to AKAM and FFIV because it offers stronger 20-day momentum and much higher operating and profit margins, while its forward P/E remains below PANW's. Alternatives considered: PANW, AKAM, FFIV.
- **Thesis:** Fortinet shows strong 20-day momentum of about 33.6% and a 60-day return of about 0.3%, with a 60-day drawdown of about 11.1%. Its operating margin is 32.91%, profit margin is 28.96%, return on equity is 1.53, and revenue growth is 20.5%. The 10-Q filed 2026-10-30 and the 2026-12-12 news item provide recent catalysts. The forward P/E is about 44.4x, which is high but less extreme than PANW's.
- **Source IDs:** S008, S012, S013, S021
- **Catalysts:** 10-Q filed 2026-10-30, news coverage on 2026-12-12, continued network-security demand
- **Risks:** Forward P/E of about 44.4x, 60-day drawdown of about 11.1%, Forward EPS fiscal-period mapping is unverified
- **Valuation method:** Forward EPS × AI forward P/E multiple
- **Valuation status:** incomplete; forward-EPS source: source.forwardEps; period flags: forward_eps_fiscal_period_unverified
- **Valuation assumptions:** Target withheld. Qualitative research retained. Flags: implausible_base_return.
- **EPS:** 3.90142 — period: Yahoo +1y consensus (fiscal-year mapping unverified; not labeled FY2027)
- **Forward P/E:** 44.37102
- **FY+1 growth assumption:** 9.46%; consensus available: True; revisions available: False; FY+2: not available from retrieved source
- **Valuation horizon / peer / justification:** 12M from valuation date; fiscal-year mapping unverified / Compare with Palo Alto Networks (PANW) and Akamai (AKAM) for growth, gross margin and operating margin; FTNT's 9.46% forward EPS growth, 79.75% gross margin and 32.91% operating margin support a solid but not premium multiple relative to higher-growth software peers. / Use the retrieved FY+1 consensus growth of 9.46% for FTNT. The company's 79.75% gross margin and 32.91% operating margin indicate strong profitability and scale, while 11.71% forward revenue growth and 9.46% EPS growth suggest more moderate expansion. A 20.0x base multiple is justified against named peers with similar or lower growth and stronger margins, with 24.0x for bull case and 16.0x for bear case; the multiple is not set merely to reproduce the current 44.37x forward P/E.
- **Company fundamentals:** Gross margin 79.75%; revenue growth 20.5%; operating margin 32.91%; profit margin 28.96%; return on equity 1.53; forward EPS 3.90142; forward P/E 44.37; trailing P/E 54.27; reported diluted EPS 2.39 for the period ended 2026-09-30.
- **Bull / Base / Bear:** N/A / N/A / N/A
- **Bull / Base / Bear returns:** N/A% / N/A% / N/A%
- **Scenario probabilities:** not separately assigned; see scenario table.

### AKAM — Akamai Technologies

- **Type:** Stock
- **Research view:** NEW (stance: BUY)
- **Why preferred / alternatives:** AKAM is preferable to FFIV and PANW because it offers the lowest forward P/E in the shortlist and a contained 60-day drawdown, even though its momentum is slightly weaker than PANW's and its earnings growth is negative. Alternatives considered: PANW, FFIV, FTNT.
- **Thesis:** Akamai has positive 20-day momentum of about 26.3% and a 60-day return of about 2.1%, with a 60-day drawdown of about 7.7%. It trades at a forward P/E of about 15.8x, the lowest forward valuation among the shortlisted software names, and reports 56.39% gross margin, 10.49% operating margin and 8.84% profit margin. Revenue growth is 6.4%, while earnings growth is negative at 20.6%, so the valuation case depends on margin stability and demand rather than near-term earnings acceleration.
- **Source IDs:** S018, S025, S026, S031
- **Catalysts:** 8-K filed 2026-11-12, continued CDN and cloud-security demand, positive 20-day price momentum
- **Risks:** Earnings growth is negative at 20.6%, Forward EPS fiscal-period mapping is unverified, Revenue growth is modest at 6.4%
- **Valuation method:** Forward EPS × AI forward P/E multiple
- **Valuation status:** verified; forward-EPS source: source.forwardEps; period flags: forward_eps_fiscal_period_unverified
- **Valuation assumptions:** Forward EPS 6.9196 (source.forwardEps) x AI multiple assumption 15.00; source IDs S018, S025, S026, S031
- **EPS:** 6.91956 — period: Yahoo +1y consensus (fiscal-year mapping unverified; not labeled FY2027)
- **Forward P/E:** 15.8001375
- **FY+1 growth assumption:** 5.72%; consensus available: True; revisions available: False; FY+2: not available from retrieved source
- **Valuation horizon / peer / justification:** 12M from valuation date; fiscal-year mapping unverified / Compare with Fortinet (FTNT) and Palo Alto Networks (PANW) on growth, gross margin and operating margin; AKAM's 5.72% forward EPS growth and 56.39% gross margin support a moderate multiple, while its 10.49% operating margin and 7.85% ROE limit upside relative to higher-growth peers. / Use the retrieved FY+1 consensus growth of 5.72% for AKAM. The company's 56.39% gross margin and 10.49% operating margin show viable economics, but 6.40% revenue growth, 8.84% profit margin and 7.85% ROE indicate slower expansion and moderate returns. A 15.0x base multiple reflects this growth and margin profile versus named peers, with 18.0x for bull case and 12.0x for bear case; the multiple is not set merely to reproduce the current 15.80x forward P/E.
- **Company fundamentals:** Gross margin 56.39%; revenue growth 6.4%; operating margin 10.49%; profit margin 8.84%; return on equity 7.85%; forward EPS 6.91956; forward P/E 15.80; trailing P/E 15.80; reported diluted EPS 2.00 for the period ended 2026-09-30.
- **Bull / Base / Bear:** 124.55 / 103.79 / 83.03
- **Bull / Base / Bear returns:** 13.92% / -5.07% / -24.06%
- **Scenario probabilities:** not separately assigned; see scenario table.

### FFIV — F5, Inc.

- **Type:** Stock
- **Research view:** NEW (stance: BUY)
- **Why preferred / alternatives:** FFIV is preferable to AKAM because it offers stronger revenue and earnings momentum and much higher gross and operating margins, while its forward P/E is still moderate at about 19.9x. Alternatives considered: AKAM, PANW, FTNT.
- **Thesis:** F5 shows 20-day momentum of about 25.6% and a 60-day return of about 8.2%, but its 60-day drawdown is about 16.9%, the deepest among the shortlisted software names. It reports 81.88% gross margin, 24.15% operating margin and 21.14% profit margin, with revenue growth of 13.3% and earnings growth of negative 1.0%. The 8-K filed 2026-12-04 is a recent catalyst. Its forward P/E is about 19.9x, a reasonable valuation relative to the group.
- **Source IDs:** S024, S029, S030, S035
- **Catalysts:** 8-K filed 2026-12-04, application-delivery and security demand, continued 20-day momentum
- **Risks:** 60-day drawdown of about 16.9%, Earnings growth is negative at 1.0%, Forward EPS fiscal-period mapping is unverified
- **Valuation method:** Forward EPS × AI forward P/E multiple
- **Valuation status:** verified; forward-EPS source: source.forwardEps; period flags: forward_eps_fiscal_period_unverified
- **Valuation assumptions:** Forward EPS 20.0779 (source.forwardEps) x AI multiple assumption 18.00; source IDs S024, S029, S030, S035
- **EPS:** 20.07787 — period: Yahoo +1y consensus (fiscal-year mapping unverified; not labeled FY2027)
- **Forward P/E:** 19.870136
- **FY+1 growth assumption:** 9.82%; consensus available: True; revisions available: False; FY+2: not available from retrieved source
- **Valuation horizon / peer / justification:** 12M from valuation date; fiscal-year mapping unverified / Compare with Fortinet (FTNT) and Akamai (AKAM) for growth, gross margin and operating margin; FFIV's 9.82% forward EPS growth, 81.88% gross margin and 24.15% operating margin support a solid multiple, while its 7.71% forward revenue growth and 9 analysts limit confidence. / Use the retrieved FY+1 consensus growth of 9.82% for FFIV. The company's 81.88% gross margin and 24.15% operating margin indicate strong profitability, but 7.71% forward revenue growth, 21.14% profit margin and 19.01% ROE suggest more moderate expansion. A 18.0x base multiple reflects this growth and margin profile versus named peers, with 22.0x for bull case and 14.0x for bear case; the multiple is not set merely to reproduce the current 19.87x forward P/E.
- **Company fundamentals:** Gross margin 81.88%; revenue growth 13.3%; operating margin 24.15%; profit margin 21.14%; return on equity 19.01%; forward EPS 20.07787; forward P/E 19.87; trailing P/E 19.87; reported diluted EPS 12.52 for the period ended 2026-09-30.
- **Bull / Base / Bear:** 441.71 / 361.4 / 281.09
- **Bull / Base / Bear returns:** 10.72% / -9.41% / -29.54%
- **Scenario probabilities:** not separately assigned; see scenario table.

### BIIB — Biogen

- **Type:** Stock
- **Research view:** NEW (stance: BUY)
- **Why preferred / alternatives:** BIIB is preferable to the other shortlisted health care exposure, XLV, because it offers direct company-specific momentum and a lower forward P/E, while XLV is a diversified sector ETF whose performance depends on the entire health care complex. Alternatives considered: XLV.
- **Thesis:** Biogen has positive 20-day momentum of about 20.5% and a strong 60-day return of about 37.8%, with a contained 60-day drawdown of about 2.1%. It reports 75.77% gross margin, 23.50% operating margin and 3.38% profit margin, with revenue growth of 10.6% and forward EPS of 16.24017. Its forward P/E is about 18.6x, a reasonable valuation for a large-cap health care name. The main caveat is the low reported profit margin of 3.38% and the need to monitor pipeline and pricing developments.
- **Source IDs:** S027, S033, S038, S043
- **Catalysts:** positive 20-day and 60-day price momentum, continued revenue growth of 10.6%, reasonable forward P/E of about 18.6x
- **Risks:** Reported profit margin is low at 3.38%, Forward EPS fiscal-period mapping is unverified, Health care pipeline and pricing risks
- **Valuation method:** Forward EPS × AI forward P/E multiple
- **Valuation status:** verified; forward-EPS source: source.forwardEps; period flags: forward_eps_fiscal_period_unverified
- **Valuation assumptions:** Forward EPS 16.2402 (source.forwardEps) x AI multiple assumption 18.00; source IDs S027, S033, S038, S043
- **EPS:** 16.24017 — period: Yahoo +1y consensus (fiscal-year mapping unverified; not labeled FY2027)
- **Forward P/E:** 18.586012
- **FY+1 growth assumption:** 29.64%; consensus available: True; revisions available: False; FY+2: not available from retrieved source
- **Valuation horizon / peer / justification:** 12M from valuation date; fiscal-year mapping unverified / Compare with large-cap pharmaceutical and life-science peers on growth, gross margin and operating margin; BIIB's 29.64% forward EPS growth and 75.77% gross margin support a premium multiple, while its 2.13% forward revenue growth, 23.50% operating margin and 1.87% ROE argue for discipline. / Use the retrieved FY+1 consensus growth of 29.64% for BIIB. The company's 75.77% gross margin and 23.50% operating margin indicate strong drug economics, but 2.13% forward revenue growth, 3.38% profit margin and 1.87% ROE show limited current scale and returns. A 18.0x base multiple reflects growth and gross margin versus
- **Company fundamentals:** Gross margin 75.77%; revenue growth 10.6%; operating margin 23.50%; profit margin 3.38%; return on equity 1.87%; forward EPS 16.24017; forward P/E 18.59; trailing P/E 18.59; reported diluted EPS 2.66 for the period ended 2026-09-30.
- **Bull / Base / Bear:** 357.28 / 292.32 / 227.36
- **Bull / Base / Bear returns:** 18.37% / -3.15% / -24.68%
- **Scenario probabilities:** not separately assigned; see scenario table.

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

- no realized outcome row for this frozen forecast

## Scenarios

### Short Term (5 trading sessions)

| Scenario | Probability | S&P 500 range | Assumptions |
| --- | --- | --- | --- |
| Bull | 25% | +1.80% | Elevated 5-day forecast vol (0.239) sits below the 0.277 historical baseline but above the 0.185 threshold, and with no directional signal, a calm close-to-close path plus stable credit spreads and breadth improving into the 2026-12-14 to 2026-12-18 window would support a modest positive move. |
| Base | 50% | +0.00% | Vol near the 0.245 EWMA baseline with a 0.52 spike probability and no directional bias implies a choppy, range-bound session set; flat returns are the central case absent a catalyst in rates, breadth or credit. |
| Bear | 25% | -1.60% | The 0.52 spike probability and vol above the 0.185 threshold raise the odds of a volatility-driven drawdown; a widening of credit spreads or deteriorating breadth would push the 5-day return negative. |

### Long Term (12 months)

| Scenario | Probability | S&P 500 range | Assumptions |
| --- | --- | --- | --- |
| Bull | 30% | +8.00% | Sustained disinflation with falling real rates, improving market breadth and earnings growth reaccelerating would support a strong multi-year return; the current elevated vol and spike probability would normalize as credit conditions stabilize. |
| Base | 40% | +3.00% | A gradual drift toward the historical vol baseline with modest earnings growth and stable credit spreads yields a low-single-digit annualized return; no directional signal argues against an outsized outcome. |
| Bear | 30% | -5.00% | A volatility spike that persists above the 0.277 historical baseline, accompanied by credit widening and weakening breadth, would drive a negative multi-year return; the 0.52 spike probability flags meaningful tail risk. |

## Positioning


## Catalysts

| Date | Event | Why it matters |
| --- | --- | --- |

## Key Risks


## External Source Ledger

| ID | Type | Ticker | Published | Status | URL | Claims |
| --- | --- | --- | --- | --- | --- | --- |
| S001 | macro | macro | 2026-12-10 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFF&cosd=2026-01-01 | Effective federal funds rate (DFF) latest observation 2026-12-10: 4.14 |
| S002 | macro | macro | 2026-12-10 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLH0A0HYM2&cosd=2026-01-01 | US high-yield OAS (BAMLH0A0HYM2) latest observation 2026-12-10: 3.76 |
| S003 | macro | macro | 2026-12-10 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLC0A0CM&cosd=2026-01-01 | US investment-grade OAS (BAMLC0A0CM) latest observation 2026-12-10: 0.97 |
| S004 | macro | macro | 2026-11-01 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCSL&cosd=2026-01-01 | US CPI (CPIAUCSL) latest observation 2026-11-01: 337.196 |
| S005 | macro | macro | 2026-11-01 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE&cosd=2026-01-01 | US unemployment rate (UNRATE) latest observation 2026-11-01: 4.0 |
| S006 | macro | macro | 2026-11-01 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=PAYEMS&cosd=2026-01-01 | US nonfarm payrolls (PAYEMS) latest observation 2026-11-01: 159209 |
| S007 | macro | macro | 2026-12-11 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=T10Y2Y&cosd=2026-01-01 | 10Y-2Y Treasury spread (T10Y2Y) latest observation 2026-12-11: 0.14 |
| S008 | filing | FTNT | 2026-10-30 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001262039&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-10-30 (accession 0001262039-26-000027); 8-K filed 2026-10-28 (accession 0001262039-26-000024); 10-Q filed 2026-07-30 (accession 0001262039-26-000021) |
| S009 | filing | PANW | 2026-12-10 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001327567&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-12-10 (accession 0001193125-26-492721); 10-Q filed 2026-11-19 (accession 0001327567-26-000033); 8-K filed 2026-11-18 (accession 0001327567-26-000030) |
| S010 | filing | CHTR | 2026-11-06 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001091667&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-06 (accession 0001091667-26-000073); 8-K filed 2026-11-06 (accession 0001091667-26-000072); 8-K filed 2026-10-27 (accession 0001091667-26-000064) |
| S011 | news | PANW | Fri, 11 Dec 2026 08:29:43 GMT | ok | https://news.google.com/rss/search?q=PANW+Palo+Alto+Networks+stock&hl=en-US&gl=US&ceid=US:en | ‘Never Seen A Threat Environment Like This Before’: Palo Alto CEO Warns As Cybersecurity Stocks Rally On Rising Attacks, AI Fears - Yahoo Finance — Yahoo Finance (Fri, 11 Dec 2026 08:29:43 GMT); 'Big Short' Investor Michael Burry Is Betting Against the Year's Hottest Cybersecurity Stocks. Should You Sell? - The Motley Fool — The Motley Fool (Tue, 08 Dec 2026 22:58:50 GMT); Truist ups price targets on Palo Alto, Check Point, Cloudflare, Fortinet (PANW:NASDAQ) - Seeking Alpha — Seeking Alpha (Thu, |
| S012 | news | FTNT | Sat, 12 Dec 2026 01:26:00 GMT | ok | https://news.google.com/rss/search?q=FTNT+Fortinet+stock&hl=en-US&gl=US&ceid=US:en | Why Fortinet Stock Bumped Higher Today - Yahoo Finance — Yahoo Finance (Sat, 12 Dec 2026 01:26:00 GMT); Why Fortinet Stock Bumped Higher Today - The Motley Fool — The Motley Fool (Sat, 12 Dec 2026 01:06:00 GMT); Fortinet, Inc. (FTNT) Stock Price and Data - Business Insider — Business Insider (Wed, 09 Dec 2026 00:44:04 GMT) |
| S013 | filing | FTNT | 2026-10-30 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001262039.json | Diluted EPS 2.39 for period ending 2026-09-30 (filed 2026-10-30) |
| S014 | filing | AXON | 2026-11-25 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001069183&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-25 (accession 0001628280-26-075976); 8-K filed 2026-11-18 (accession 0001628280-26-074663); 10-Q filed 2026-11-06 (accession 0001628280-26-071242) |
| S015 | filing | PANW | 2026-11-19 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001327567.json | Diluted EPS 0.57 for period ending 2026-10-31 (filed 2026-11-19) |
| S016 | filing | CHTR | 2026-11-06 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001091667.json | Diluted EPS 0.38 for period ending 2026-09-30 (filed 2026-11-06) |
| S017 | news | CHTR | Wed, 09 Dec 2026 05:36:00 GMT | ok | https://news.google.com/rss/search?q=CHTR+Charter+Communications+stock&hl=en-US&gl=US&ceid=US:en | Charter Communications (CHTR) Joins Telco Rally as Merger Buzz Heats Up - Yahoo Finance — Yahoo Finance (Wed, 09 Dec 2026 05:36:00 GMT); Charter Communications Sees Exploding Free Cash Flow Ahead (NASDAQ:CHTR) - Seeking Alpha — Seeking Alpha (Thu, 10 Dec 2026 15:38:41 GMT); Why Did Charter Stock Move? - Trefis — Trefis (Wed, 09 Dec 2026 17:34:48 GMT) |
| S018 | filing | AKAM | 2026-11-12 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001086222&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-12 (accession 0001193125-26-458699); 8-K filed 2026-11-10 (accession 0001193125-26-455539); 8-K filed 2026-11-09 (accession 0001193125-26-452631) |
| S019 | stock | PANW | 2026-12-12 | ok | https://finance.yahoo.com/quote/PANW | Trailing P/E: 771.6141; Forward P/E: 89.32296; Forward EPS: 4.92393; Price: 439.82; Market price: 439.82; Market cap: 361092218880; Sector: Technology; Trailing Eps: 0.57; Revenue Growth: 0.392; Earnings Growth: 0.213; Gross Margin: 0.68958; Operating Margin: 0.04947; Profit Margin: 0.03654; Return On Equity: 0.02438; Total Revenue: 12451000320; Market Cap: 361092218880; Consensus EPS FY+1: 2.15896; growth: 0.3482 |
| S020 | filing | AXON | 2026-11-06 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001069183.json | Diluted EPS 3.08 for period ending 2026-09-30 (filed 2026-11-06) |
| S021 | stock | FTNT | 2026-12-12 | ok | https://finance.yahoo.com/quote/FTNT | Trailing P/E: 54.266457; Forward P/E: 44.37102; Forward EPS: 3.90142; Price: 173.11; Market price: 173.11; Market cap: 127185608704; Sector: Technology; Trailing Eps: 3.19; Revenue Growth: 0.205; Earnings Growth: 0.387; Gross Margin: 0.7975; Operating Margin: 0.32911; Profit Margin: 0.28959998; Return On Equity: 1.53077; Total Revenue: 7880900096; Market Cap: 127185608704; Consensus EPS FY+1: 3.90142; growth: 0.0946 |
| S022 | stock | CHTR | 2026-12-12 | ok | https://finance.yahoo.com/quote/CHTR | Trailing P/E: 14.819562; Forward P/E: 3.8548212; Forward EPS: 45.59485; Price: 175.76; Market price: 175.76; Market cap: 31470100480; Sector: Communication Services; Trailing Eps: 11.86; Revenue Growth: 0.091; Gross Margin: 0.55084; Operating Margin: 0.23389; Profit Margin: 0.02498; Return On Equity: 0.07019; Total Revenue: 55645999104; Market Cap: 31470100480; Consensus EPS FY+1: 47.2133; growth: 1.6283001 |
| S023 | news | AXON | Fri, 11 Dec 2026 14:23:00 GMT | ok | https://news.google.com/rss/search?q=AXON+Axon+Enterprise+stock&hl=en-US&gl=US&ceid=US:en | Axon Enterprise vs. Synopsys: Which Stock Is a Better Buy for 2027? - Nasdaq — Nasdaq (Fri, 11 Dec 2026 14:23:00 GMT); What Is Axon Enterprise (AXON) Signaling With Five Texas TASER 10 Rollouts? - Yahoo Finance — Yahoo Finance (Sat, 12 Dec 2026 04:18:00 GMT); Axon Enterprise Inc. stock outperforms competitors on strong trading day - MarketWatch — MarketWatch (Fri, 11 Dec 2026 21:57:00 GMT) |
| S024 | filing | FFIV | 2026-12-04 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001048695&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-12-04 (accession 0001048695-26-000080); 10-K filed 2026-11-17 (accession 0001048695-26-000077); 8-K filed 2026-10-27 (accession 0001048695-26-000074) |
| S025 | filing | AKAM | 2026-11-06 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001086222.json | Diluted EPS 2 for period ending 2026-09-30 (filed 2026-11-06) |
| S026 | news | AKAM | Thu, 10 Dec 2026 12:43:31 GMT | ok | https://news.google.com/rss/search?q=AKAM+Akamai+Technologies+stock&hl=en-US&gl=US&ceid=US:en | Akamai Technologies Inc (AKAM) Stock Price and Data - Business Insider — Business Insider (Thu, 10 Dec 2026 12:43:31 GMT); Akamai Technologies (AKAM) Wins New AI Deployments, Is It Fully Priced? - Yahoo Finance — Yahoo Finance (Mon, 07 Dec 2026 15:09:12 GMT); Why Is Akamai Technologies Stock Soaring Monday? - Benzinga — Benzinga (Mon, 07 Dec 2026 11:19:31 GMT) |
| S027 | filing | BIIB | 2026-10-28 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000875045&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-10-28 (accession 0000875045-26-000096); 8-K filed 2026-10-28 (accession 0000875045-26-000094); 10-Q filed 2026-07-29 (accession 0000875045-26-000075) |
| S028 | stock | AXON | 2026-12-12 | ok | https://finance.yahoo.com/quote/AXON | Trailing P/E: 126.71383; Forward P/E: 42.235905; Forward EPS: 9.33045; Price: 394.08; Market price: 394.08; Market cap: 32091002880; Sector: Industrials; Trailing Eps: 3.11; Revenue Growth: 0.279; Gross Margin: 0.57255; Operating Margin: 0.01538; Profit Margin: 0.07565; Return On Equity: 0.07613; Total Revenue: 3417011968; Market Cap: 32091002880; Consensus EPS FY+1: 9.33045; growth: 0.3152 |
| S029 | news | FFIV | Wed, 09 Dec 2026 08:00:00 GMT | ok | https://news.google.com/rss/search?q=FFIV+F5%2C+Inc.+stock&hl=en-US&gl=US&ceid=US:en | F5 Networks Stock Price Forecast. Should You Buy FFIV? - StockInvest.us — StockInvest.us (Wed, 09 Dec 2026 08:00:00 GMT); FFIV: F5 Inc Latest Stock Price, Analysis, News and Trading Ideas - Stocktwits — Stocktwits (Mon, 30 Nov 2026 08:00:00 GMT); Why F5 (FFIV) Stock Is Up Today - Quiver Quantitative — Quiver Quantitative (Fri, 11 Dec 2026 18:33:00 GMT) |
| S030 | stock | FFIV | 2026-12-12 | ok | https://finance.yahoo.com/quote/FFIV | Trailing P/E: 31.865015; Forward P/E: 19.870136; Forward EPS: 20.07787; Price: 398.95; Market price: 398.95; Market cap: 22714652672; Sector: Technology; Trailing Eps: 12.52; Revenue Growth: 0.133; Earnings Growth: -0.01; Gross Margin: 0.81877; Operating Margin: 0.24153; Profit Margin: 0.21136; Return On Equity: 0.19011; Total Revenue: 3416668928; Market Cap: 22714652672; Consensus EPS FY+1: 19.31967; growth: 0.09819999 |
| S031 | stock | AKAM | 2026-12-12 | ok | https://finance.yahoo.com/quote/AKAM | Trailing P/E: 42.54086; Forward P/E: 15.8001375; Forward EPS: 6.91956; Price: 109.33; Market price: 109.33; Market cap: 15768574976; Sector: Technology; Trailing Eps: 2.57; Revenue Growth: 0.064; Earnings Growth: -0.206; Gross Margin: 0.56393003; Operating Margin: 0.104899995; Profit Margin: 0.088360004; Return On Equity: 0.07852; Total Revenue: 4390164992; Market Cap: 15768574976; Consensus EPS FY+1: 6.91956; growth: 0.0572 |
| S032 | filing | CSCO | 2026-11-17 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000858877&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-17 (accession 0000858877-26-000185); 8-K filed 2026-11-12 (accession 0000858877-26-000170); 8-K filed 2026-10-09 (accession 0000858877-26-000156) |
| S033 | news | BIIB | Fri, 11 Dec 2026 04:49:04 GMT | ok | https://news.google.com/rss/search?q=BIIB+Biogen+stock&hl=en-US&gl=US&ceid=US:en | Biogen Inc. (BIIB) Stock Price, News, Quote & History - Yahoo! Finance Canada — Yahoo! Finance Canada (Fri, 11 Dec 2026 04:49:04 GMT); Biogen (BIIB) Surges 5.3%: Is This an Indication of Further Gains? - Eastern Progress — Eastern Progress (Fri, 11 Dec 2026 16:07:44 GMT); Biogen Inc. Common Stock (BIIB) Stock Price and Data - Business Insider — Business Insider (Wed, 09 Dec 2026 13:28:16 GMT) |
| S034 | filing | SNDK | 2026-11-19 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0002023554&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-19 (accession 0001628280-26-075127); 8-K filed 2026-11-18 (accession 0001628280-26-074848); 10-Q filed 2026-10-30 (accession 0001628280-26-068601) |
| S035 | filing | FFIV | 2026-11-17 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001048695.json | Diluted EPS 12.52 for period ending 2026-09-30 (filed 2026-11-17) |
| S036 | news | CSCO | Fri, 11 Dec 2026 10:48:19 GMT | ok | https://news.google.com/rss/search?q=CSCO+Cisco+stock&hl=en-US&gl=US&ceid=US:en | Where Could Cisco Stock Be A Year From Now? - Trefis — Trefis (Fri, 11 Dec 2026 10:48:19 GMT); Is Cisco Systems (CSCO) Fully Priced After Its AI Push? - Yahoo Finance — Yahoo Finance (Wed, 09 Dec 2026 01:34:00 GMT); Cisco Layoffs: What to Know About CSCO Stock Amid a Fresh Wave of Job Cuts - Barchart.com — Barchart.com (Wed, 02 Dec 2026 08:00:00 GMT) |
| S037 | stock | CSCO | 2026-12-12 | ok | https://finance.yahoo.com/quote/CSCO | Trailing P/E: 29.542713; Forward P/E: 19.4368; Forward EPS: 6.04935; Price: 117.58; Market price: 117.58; Market cap: 463553069056; Sector: Technology; Trailing Eps: 3.98; Revenue Growth: 0.244; Earnings Growth: 0.583; Gross Margin: 0.64074; Operating Margin: 0.27172002; Profit Margin: 0.22341; Return On Equity: 0.3038; Total Revenue: 66958999552; Market Cap: 463553069056; Consensus EPS FY+1: 6.04935; growth: 0.10479999 |
| S038 | filing | BIIB | 2026-10-28 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000875045.json | Diluted EPS 2.66 for period ending 2026-09-30 (filed 2026-10-28) |
| S039 | filing | AMD | 2026-12-08 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000002488&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-12-08 (accession 0000002488-26-000223); 8-K filed 2026-11-20 (accession 0000002488-26-000218); 10-Q filed 2026-11-04 (accession 0000002488-26-000191) |
| S040 | filing | SNDK | 2026-10-30 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0002023554.json | Diluted EPS 52.6 for period ending 2026-10-02 (filed 2026-10-30) |

## Sources

- macro macro: https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFF&cosd=2026-01-01 (2026-12-10)
- macro macro: https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLH0A0HYM2&cosd=2026-01-01 (2026-12-10)
- macro macro: https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLC0A0CM&cosd=2026-01-01 (2026-12-10)
- macro macro: https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCSL&cosd=2026-01-01 (2026-11-01)
- macro macro: https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE&cosd=2026-01-01 (2026-11-01)
- macro macro: https://fred.stlouisfed.org/graph/fredgraph.csv?id=PAYEMS&cosd=2026-01-01 (2026-11-01)
- macro macro: https://fred.stlouisfed.org/graph/fredgraph.csv?id=T10Y2Y&cosd=2026-01-01 (2026-12-11)
- filing FTNT: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001262039&type=10-Q&dateb=&owner=include&count=10 (2026-10-30)
- filing PANW: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001327567&type=10-Q&dateb=&owner=include&count=10 (2026-12-10)
- filing CHTR: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001091667&type=10-Q&dateb=&owner=include&count=10 (2026-11-06)
- news PANW: https://news.google.com/rss/search?q=PANW+Palo+Alto+Networks+stock&hl=en-US&gl=US&ceid=US:en (Fri, 11 Dec 2026 08:29:43 GMT)
- news FTNT: https://news.google.com/rss/search?q=FTNT+Fortinet+stock&hl=en-US&gl=US&ceid=US:en (Sat, 12 Dec 2026 01:26:00 GMT)
- filing FTNT: https://data.sec.gov/api/xbrl/companyfacts/CIK0001262039.json (2026-10-30)
- filing AXON: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001069183&type=10-Q&dateb=&owner=include&count=10 (2026-11-25)
- filing PANW: https://data.sec.gov/api/xbrl/companyfacts/CIK0001327567.json (2026-11-19)
- filing CHTR: https://data.sec.gov/api/xbrl/companyfacts/CIK0001091667.json (2026-11-06)
- news CHTR: https://news.google.com/rss/search?q=CHTR+Charter+Communications+stock&hl=en-US&gl=US&ceid=US:en (Wed, 09 Dec 2026 05:36:00 GMT)
- filing AKAM: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001086222&type=10-Q&dateb=&owner=include&count=10 (2026-11-12)
- stock PANW: https://finance.yahoo.com/quote/PANW (2026-12-12)
- filing AXON: https://data.sec.gov/api/xbrl/companyfacts/CIK0001069183.json (2026-11-06)
- stock FTNT: https://finance.yahoo.com/quote/FTNT (2026-12-12)
- stock CHTR: https://finance.yahoo.com/quote/CHTR (2026-12-12)
- news AXON: https://news.google.com/rss/search?q=AXON+Axon+Enterprise+stock&hl=en-US&gl=US&ceid=US:en (Fri, 11 Dec 2026 14:23:00 GMT)
- filing FFIV: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001048695&type=10-Q&dateb=&owner=include&count=10 (2026-12-04)
- filing AKAM: https://data.sec.gov/api/xbrl/companyfacts/CIK0001086222.json (2026-11-06)
- news AKAM: https://news.google.com/rss/search?q=AKAM+Akamai+Technologies+stock&hl=en-US&gl=US&ceid=US:en (Thu, 10 Dec 2026 12:43:31 GMT)
- filing BIIB: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000875045&type=10-Q&dateb=&owner=include&count=10 (2026-10-28)
- stock AXON: https://finance.yahoo.com/quote/AXON (2026-12-12)
- news FFIV: https://news.google.com/rss/search?q=FFIV+F5%2C+Inc.+stock&hl=en-US&gl=US&ceid=US:en (Wed, 09 Dec 2026 08:00:00 GMT)
- stock FFIV: https://finance.yahoo.com/quote/FFIV (2026-12-12)
- stock AKAM: https://finance.yahoo.com/quote/AKAM (2026-12-12)
- filing CSCO: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000858877&type=10-Q&dateb=&owner=include&count=10 (2026-11-17)
- news BIIB: https://news.google.com/rss/search?q=BIIB+Biogen+stock&hl=en-US&gl=US&ceid=US:en (Fri, 11 Dec 2026 04:49:04 GMT)
- filing SNDK: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0002023554&type=10-Q&dateb=&owner=include&count=10 (2026-11-19)
- filing FFIV: https://data.sec.gov/api/xbrl/companyfacts/CIK0001048695.json (2026-11-17)
- news CSCO: https://news.google.com/rss/search?q=CSCO+Cisco+stock&hl=en-US&gl=US&ceid=US:en (Fri, 11 Dec 2026 10:48:19 GMT)
- stock CSCO: https://finance.yahoo.com/quote/CSCO (2026-12-12)
- filing BIIB: https://data.sec.gov/api/xbrl/companyfacts/CIK0000875045.json (2026-10-28)
- filing AMD: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000002488&type=10-Q&dateb=&owner=include&count=10 (2026-12-08)
- filing SNDK: https://data.sec.gov/api/xbrl/companyfacts/CIK0002023554.json (2026-10-30)
- filing CSCO: https://data.sec.gov/api/xbrl/companyfacts/CIK0000858877.json (2026-11-17)
- stock SNDK: https://finance.yahoo.com/quote/SNDK (2026-12-12)
- stock BIIB: https://finance.yahoo.com/quote/BIIB (2026-12-12)
- news SNDK: https://news.google.com/rss/search?q=SNDK+Sandisk+stock&hl=en-US&gl=US&ceid=US:en (Fri, 11 Dec 2026 01:50:00 GMT)
- stock AMD: https://finance.yahoo.com/quote/AMD (2026-12-12)
- filing WSM: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000719955&type=10-Q&dateb=&owner=include&count=10 (2026-11-24)
- news AMD: https://news.google.com/rss/search?q=AMD+Advanced+Micro+Devices+stock&hl=en-US&gl=US&ceid=US:en (Fri, 11 Dec 2026 20:20:19 GMT)
- filing LYB: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001489393&type=10-Q&dateb=&owner=include&count=10 (2026-11-20)
- news WSM: https://news.google.com/rss/search?q=WSM+Williams-Sonoma%2C+Inc.+stock&hl=en-US&gl=US&ceid=US:en (Mon, 07 Dec 2026 13:47:00 GMT)
- stock WSM: https://finance.yahoo.com/quote/WSM (2026-12-12)
- filing AMD: https://data.sec.gov/api/xbrl/companyfacts/CIK0000002488.json (2026-11-04)
- news LYB: https://news.google.com/rss/search?q=LYB+LyondellBasell+stock&hl=en-US&gl=US&ceid=US:en (Fri, 11 Dec 2026 21:29:29 GMT)
- filing WSM: https://data.sec.gov/api/xbrl/companyfacts/CIK0000719955.json (2026-11-24)
- news XLV: https://news.google.com/rss/search?q=XLV+Health+Care+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en (Mon, 07 Dec 2026 19:08:21 GMT)
- news XLP: https://news.google.com/rss/search?q=XLP+Consumer+Staples+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en (Wed, 25 Nov 2026 08:00:00 GMT)
- filing LYB: https://data.sec.gov/api/xbrl/companyfacts/CIK0001489393.json (2026-10-30)
- etf XLP: https://finance.yahoo.com/quote/XLP (2026-12-12)
- stock LYB: https://finance.yahoo.com/quote/LYB (2026-12-12)
- etf XLY: https://finance.yahoo.com/quote/XLY (2026-12-12)
- etf XLV: https://finance.yahoo.com/quote/XLV (2026-12-12)
- news XLY: https://news.google.com/rss/search?q=XLY+Consumer+Discretionary+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en (Thu, 10 Dec 2026 01:11:29 GMT)
- etf XLRE: https://finance.yahoo.com/quote/XLRE (2026-12-12)
- news XLF: https://news.google.com/rss/search?q=XLF+Financials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en (Wed, 25 Nov 2026 08:00:00 GMT)
- news XLRE: https://news.google.com/rss/search?q=XLRE+Real+Estate+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en (Sat, 05 Dec 2026 17:00:08 GMT)
- etf XLF: https://finance.yahoo.com/quote/XLF (2026-12-12)
- news XLU: https://news.google.com/rss/search?q=XLU+Utilities+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en (Tue, 08 Dec 2026 03:29:37 GMT)
- news XLB: https://news.google.com/rss/search?q=XLB+Materials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en (Thu, 10 Dec 2026 14:45:29 GMT)
- etf XLU: https://finance.yahoo.com/quote/XLU (2026-12-12)
- etf XLB: https://finance.yahoo.com/quote/XLB (2026-12-12)
- news XLI: https://news.google.com/rss/search?q=XLI+Industrials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en (Thu, 10 Dec 2026 23:28:00 GMT)
- news XLC: https://news.google.com/rss/search?q=XLC+Communication+Services+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en (Tue, 08 Dec 2026 19:27:31 GMT)
- etf XLI: https://finance.yahoo.com/quote/XLI (2026-12-12)
- etf XLC: https://finance.yahoo.com/quote/XLC (2026-12-12)
- news XLK: https://news.google.com/rss/search?q=XLK+Information+Technology+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en (Wed, 09 Dec 2026 14:05:00 GMT)
- etf XLK: https://finance.yahoo.com/quote/XLK (2026-12-12)
- news XLE: https://news.google.com/rss/search?q=XLE+Energy+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en (Fri, 11 Dec 2026 20:34:11 GMT)
- etf XLE: https://finance.yahoo.com/quote/XLE (2026-12-12)
- news ACWI: https://news.google.com/rss/search?q=ACWI+ACWI+stock&hl=en-US&gl=US&ceid=US:en (Tue, 26 May 2026 11:17:52 GMT)
- etf ACWI: https://finance.yahoo.com/quote/ACWI (2026-12-12)

## AI Provenance

- Provider / model: hermes-local-proxy / upstage/solar-mini4:free
- Market research: attempts=1 tokens=9977 (prompt=6977, completion=3000) runtime=5.05s
- Fundamental research: generated this run at 2026-12-12T08:42:03.400847+00:00
- Evidence source dates: {'as_of': '2026-12-11', 'latest_equity_date': '2026-12-11', 'latest_macro_date': '2026-12-11', 'flows_date': '2026-12-04'}
- Evidence fingerprint: 604f11dbac26fb911592bfd2ad6c4f65bba3b438679a82d631d63a9c8bda090e
- Source citations are retrieved external records in the ledger above; market values remain from the verified database snapshot.


## Disclosures

- This is research and market intelligence, not investment advice.
- AI conclusions are research judgments, not validated return predictions.
- The frozen risk layer is risk-only and is not used for directional views or allocations.
- Legacy scores are not active inputs or outputs.
