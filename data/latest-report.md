# AEGIS AI-First Market Intelligence

Research generated at: 29 November 2026, 16:57 中國標準時間
Database freshness: equity 2026-11-27 (latest row retrieved 2026-11-29 13:07:03.676988+08:00)
Data cutoff: 2026-11-27 US cash close
Snapshot ID: aegis-staged-aegis-staged-20261129T085533Z

## 執行摘要

- **AI market view: 溫和成長、通膨仍高、政策偏緊但信用穩定**
- 成長與就業資料偏穩：非農增加、失業率下降，初請仍低。
- 通膨水準續升，核心通膨與PCE仍高，政策寬鬆空間受限。
- 聯邦基金利率3.88%，曲線正斜率0.25%，信用價差窄而穩定。
- 風險情緒中性偏弱：信用面支持，但BTC/ETH同步下跌。

## 資料品質檢查

- Status: **PASS_WITH_WARNINGS**
- Equity session: 0 completed session(s) behind inference date
- Macro session: 2026-11-28 (0 completed session(s) behind inference date)
- Equity provenance: 414 provisional / 12466 canonical
- Breadth lag: 0 session(s); ETF-flow lag: 0 session(s)
- Note: Equity session contains a mix of provisional yfinance and canonical Massive rows.
- External sources: 78 ok / 1 unavailable; retrieved 2026-11-29T08:55:33.923834+00:00

## 投資想法發掘

- Eligible US equities universe: 9509; eligible: 9053; transparent shortlist: 20
- Method: independent momentum/dislocation/PE/liquidity buckets; no composite score
- Evidence used: latest close, 20d and 60d price returns, 60d drawdown, trailing P/E, earnings yield, sector-relative P/E, dollar volume, GICS sector
- Not available as verified inputs: verified earnings-revision history for the full universe, FY+2 consensus, structured industry catalyst calendar
- Eligible but not shortlisted: 9033 (outside the top independent momentum, dislocation, valuation and liquidity buckets)
- Included: AAPL (liquidity_leader, sec_sourceable); A (sec_sourceable); ABBV (sec_sourceable); ABNB (sec_sourceable); ABT (sec_sourceable); ACGL (sec_sourceable); ACN (sec_sourceable); ADBE (sec_sourceable); ADI (sec_sourceable); ADM (sec_sourceable); ADP (sec_sourceable); ADSK (sec_sourceable); JOB (top_20d_momentum); RCT (top_20d_momentum); ITP (top_20d_momentum); SLQT (top_20d_momentum); SOS (top_20d_momentum); KALA (top_20d_momentum); CCTG (top_20d_momentum); LSTA (top_20d_momentum)
- Excluded reasons: {"insufficient_history": 14, "missing_latest_session": 442, "missing_recent_or_latest_price": 456}
- Valuation-quality rejected: []

## 市場快照

| Asset | Latest | Change | Observation |
| --- | --- | --- | --- |
| Health Care | 184.20 | +3.80% | 大型製藥與醫療服務權重高，防禦性較強；但缺乏已驗證盈利預測與修正資料，基本面判斷受限。 |
| Consumer Staples | 92.68 | +3.14% | WMT、COST、PG、KO等權重提供穩定性；但未見盈利預測或修正資料，不能假設基本面改善。 |
| Consumer Discretionary | 119.97 | +3.53% | 有板塊輪動新聞支持，但缺乏盈利與修正資料；基本面改善需由後續財報確認。 |
| Real Estate | 44.14 | +2.94% | WELL、PLD、EQIX等權重集中於數據中心、工業與醫療地產；缺乏盈利與修正資料，基本面判斷有限。 |
| Financials | 57.16 | +2.84% | BRK-B、JPM、V、MA等大型權重提供質量與多元收入來源；盈利與修正資料缺失限制深度判斷。 |
| Utilities | 43.73 | +1.67% | NEE、SO、DUK等權重偏穩定收益；電力需求與監管結果重要，但無盈利預測或修正資料可驗證。 |
| Materials | 52.15 | +5.52% | LIN、NEM、VMC、ECL等權重涵蓋化工、黃金與建材；缺乏盈利與修正資料，基本面可見度不足。 |
| Industrials | 165.56 | +2.60% | GE、CAT、RTX、GEV等權重受資本開支、國防與基礎建設影響；無盈利與修正資料，難以確認訂單轉化。 |
| Communication Services | 107.48 | +4.59% | META、Google、NFLX、TTWO等權重高，具平台與內容變現能力；但盈利預測與修正資料缺失。 |
| Information Technology | 160.15 | -0.34% | AAPL、NVDA、MSFT等權重高，長期成長主題仍在；但沒有盈利預測、修正或前瞻估值資料，不能假設調整後已便宜。 |
| Energy | 61.67 | +1.28% | XOM、CVX、COP等高權重一體化與上游公司具現金流潛力；但無盈利與修正資料，不能推論盈利上行。 |

## 總體經濟、財政、利率、流動性與信用

- 觀察：實質GDP水準24611.077十億美元（2026-07）；非農就業由9月159044千人升至10月159293千人，失業率由4.2%降至4.1%；初請203000、續請1697000。判斷：成長與就業仍具韌性，但未見加速證據。
- 觀察：CPI由9月336.298升至10月337.476；核心CPI 338.896、核心PCE 130.902、PCE 132.257。判斷：物價水準仍上行，通膨壓力未完全消退，且缺少同比口徑。
- 觀察：聯邦基金有效利率3.88%（11/24及11/26一致）。判斷：政策利率仍處限制性水準；資料不足以判斷下次會議方向。
- 觀察：10Y-2Y利差0.25%（11/27），曲線正斜率；政策利率3.88%。判斷：利率曲線未倒掛，但缺少各期限收益率，無法判斷利率中樞下行幅度。
- 觀察：高收益OAS 3.72%（11/24）／3.77%（11/26），投資級OAS 0.98%／0.99%。判斷：信用價差仍窄且穩定，信用條件未見明顯壓力。
- 觀察：BTC 59321.4219、ETH 1645.991，11/28均下跌約0.91%；信用價差穩定。判斷：傳統信用流動性尚穩，但加密風險資產同步走弱，顯示風險偏好邊際降溫。

## 多資產分析

- 限制性利率與仍高物價限制估值擴張，股票更偏向板塊與廣度修復而非全面風險偏好回升。
- 信用價差窄且穩定，與加密資產走弱形成分歧，顯示壓力集中在高波動/久期敏感資產而非傳統信用。
- 曲線正斜率但缺少完整收益率，債券資金流偏流入只支持避險配置增加，不能解讀為明確降息交易。
- 能源、黃金與商品缺乏完整價格證據，跨資產配置結論應以股票、信用、利率與加密資金流為主。

## 美股與 11 個 GICS 產業

Macro source IDs: S001, S002, S003, S004, S005, S006, S007

| GICS sector | Evidence | AI research stance | Source IDs |
| --- | --- | --- | --- |
| Health Care |  | 大型製藥與醫療服務權重高，防禦性較強；但缺乏已驗證盈利預測與修正資料，基本面判斷受限。 | S053, S055, S001, S002, S003, S004, S005, S006, S007 |
| Consumer Staples |  | WMT、COST、PG、KO等權重提供穩定性；但未見盈利預測或修正資料，不能假設基本面改善。 | S058, S064, S001, S002, S003, S004, S005, S006, S007 |
| Consumer Discretionary |  | 有板塊輪動新聞支持，但缺乏盈利與修正資料；基本面改善需由後續財報確認。 | S059, S062, S001, S002, S003, S004, S005, S006, S007 |
| Real Estate |  | WELL、PLD、EQIX等權重集中於數據中心、工業與醫療地產；缺乏盈利與修正資料，基本面判斷有限。 | S060, S065, S001, S002, S003, S004, S005, S006, S007 |
| Financials |  | BRK-B、JPM、V、MA等大型權重提供質量與多元收入來源；盈利與修正資料缺失限制深度判斷。 | S061, S066, S001, S002, S003, S004, S005, S006, S007 |
| Utilities |  | NEE、SO、DUK等權重偏穩定收益；電力需求與監管結果重要，但無盈利預測或修正資料可驗證。 | S063, S067, S001, S002, S003, S004, S005, S006, S007 |
| Materials |  | LIN、NEM、VMC、ECL等權重涵蓋化工、黃金與建材；缺乏盈利與修正資料，基本面可見度不足。 | S068, S073, S001, S002, S003, S004, S005, S006, S007 |
| Industrials |  | GE、CAT、RTX、GEV等權重受資本開支、國防與基礎建設影響；無盈利與修正資料，難以確認訂單轉化。 | S069, S070, S001, S002, S003, S004, S005, S006, S007 |
| Communication Services |  | META、Google、NFLX、TTWO等權重高，具平台與內容變現能力；但盈利預測與修正資料缺失。 | S071, S072, S001, S002, S003, S004, S005, S006, S007 |
| Information Technology |  | AAPL、NVDA、MSFT等權重高，長期成長主題仍在；但沒有盈利預測、修正或前瞻估值資料，不能假設調整後已便宜。 | S076, S077, S001, S002, S003, S004, S005, S006, S007 |
| Energy |  | XOM、CVX、COP等高權重一體化與上游公司具現金流潛力；但無盈利與修正資料，不能推論盈利上行。 | S074, S075, S001, S002, S003, S004, S005, S006, S007 |

### 產業基本面、估值與獲利

| Sector | 5D rel SPY | 20D rel SPY | 60D rel SPY | Revenue growth median / aggregate / weighted | Earnings growth median / aggregate | Op margin median / aggregate | P/E TTM median (n) | P/E vs 1Y | Breadth >20D | Coverage | Measurement |
| --- | ---: | ---: | ---: | --- | --- | --- | ---: | ---: | ---: | --- | --- |
| Health Care | +2.06% | +5.42% | +11.31% | 7.72% / 7.82% / 7.82% | 10.8% / -8.32% | 14.17% / 5.44% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 56.7% (60) | 100.0% fin / 93.3% PE | CLASSIFIED_RESEARCH_UNIVERSE |
| Consumer Staples | +1.40% | +10.43% | +13.17% | 5.08% / 6.63% / 6.63% | 11.84% / 7.76% | 13.69% / 8.61% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 81.2% (32) | 93.9% fin / 84.8% PE | CLASSIFIED_RESEARCH_UNIVERSE |
| Consumer Discretionary | +1.79% | +8.57% | +9.26% | 6.34% / 7.87% / 7.87% | 6.87% / 28.76% | 15.92% / 11.29% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 63.8% (47) | 100.0% fin / 95.7% PE | CLASSIFIED_RESEARCH_UNIVERSE |
| Real Estate | +1.20% | +7.84% | +5.75% | 7.24% / 12.86% / 12.86% | 18.07% / 28.83% | 24.35% / 27.68% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 66.7% (30) | 100.0% fin / 96.7% PE | CLASSIFIED_RESEARCH_UNIVERSE |
| Financials | +1.10% | +5.72% | +3.94% | 8.39% / 6.67% / 6.67% | 15.42% / 13.72% | 24.13% / 21.4% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 57.3% (75) | 100.0% fin / 86.8% PE | CLASSIFIED_RESEARCH_UNIVERSE |
| Utilities | -0.07% | +6.70% | +7.29% | 8.33% / 10.94% / 10.94% | 10.87% / 17.9% | 23.04% / 22.21% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 67.7% (31) | 100.0% fin / 100.0% PE | CLASSIFIED_RESEARCH_UNIVERSE |
| Materials | +3.78% | +4.61% | +3.30% | 8.04% / 9.11% / 9.11% | 4.34% / 8.6% | 11.33% / 13.58% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 54.2% (24) | 100.0% fin / 87.5% PE | CLASSIFIED_RESEARCH_UNIVERSE |
| Industrials | +0.86% | +2.64% | +0.63% | 7.96% / 10.47% / 10.47% | 11.3% / 4.96% | 17.34% / 14.43% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 55.4% (83) | 97.6% fin / 96.4% PE | CLASSIFIED_RESEARCH_UNIVERSE |
| Communication Services | +2.85% | +11.53% | +0.42% | 9.01% / 15.27% / 15.27% | -4.79% / 50.41% | 19.97% / 26.91% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 63.6% (22) | 100.0% fin / 81.8% PE | CLASSIFIED_RESEARCH_UNIVERSE |
| Information Technology | -2.08% | -9.82% | -7.96% | 17.8% / 30.81% / 30.81% | 38.36% / 65.94% | 21.76% / 33.99% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 17.1% (76) | 100.0% fin / 93.4% PE | CLASSIFIED_RESEARCH_UNIVERSE |
| Energy | -0.46% | -4.92% | -0.46% | 20.75% / 22.19% / 22.19% | 41.09% / 100.62% | 22.51% / 15.81% | DATA_UNAVAILABLE | DATA_UNAVAILABLE | 0.0% (21) | 95.2% fin / 90.5% PE | CLASSIFIED_RESEARCH_UNIVERSE |

Universe definitions: full historical US ticker set 15350; latest priced tickers 12880; classified research issuers 503; screening eligible universe 9053. The 503-name classified research universe is not the entire US equity universe.
Point-in-time note: metrics use the active classified research universe where SEC/price coverage exists. Coverage counts are shown in the table; missing fields are not estimated. Sector performance is measured through the sector ETF proxy, not full constituent returns. Market-cap values are populated for only 414 latest priced rows, so no market-cap-weighted sector aggregate is claimed. TTM periods are issuer-specific and are not calendar-aligned; prior-year comparisons use the nearest TTM observation at least 300 days earlier. SEC facts are deduplicated by CIK, metric and period. P/E values are withheld because the split-adjusted EPS lineage is not verified; the table only shows candidate P/E coverage. Sources: sec_financials.financial_metrics, public.us_equities, public.us_equities_indicators; sector relative performance uses sector ETF proxies.

## 成長與價值

- DATA_UNAVAILABLE: insufficient verified P/E and 60D return observations for a growth/value comparison.

## ETF 資金流與市場廣度

- Breadth: {"date": "2026-11-27", "advance_decline_ratio": 4.34, "new_highs": 0, "new_lows": 0}
- ETF flow TLT: 20D z=0.4733164876149296, 60D z=-0.0019424160837421432, state=neutral, price=flat, structure=Structural accumulation
- ETF flow SOXX: 20D z=2.37150804580917, 60D z=2.3673957241005374, state=inflow, price=down, structure=Strong confirmation; Exceptional institutional buying
- ETF flow SMH: 20D z=0.5404114276956691, 60D z=1.3944916077630274, state=neutral, price=down, structure=Structural accumulation
- ETF flow SHY: 20D z=-1.4778325574945075, 60D z=-0.12865188543350295, state=neutral, price=flat, structure=Medium-term deterioration
- ETF flow SGOV: 20D z=-0.45124490659496785, 60D z=-1.181315881542169, state=inflow, price=flat, structure=Medium-term recovery; Strong sponsorship
- ETF flow QUAL: 20D z=3.3451700769461294, 60D z=2.9391684982203303, state=inflow, price=down, structure=Strong confirmation; Exceptional institutional buying
- ETF flow LQD: 20D z=0.8064102764578628, 60D z=0.5658574038409405, state=neutral, price=flat, structure=Structural accumulation
- ETF flow IWM: 20D z=1.2203118959616757, 60D z=1.5965645671317887, state=inflow, price=down, structure=Strong confirmation
- ETF flow IWF: 20D z=1.1582876266680593, 60D z=1.0642567893429395, state=inflow, price=down, structure=Strong confirmation
- ETF flow IWD: 20D z=0.2933767848904273, 60D z=-0.6321152257568191, state=inflow, price=down, structure=Medium-term recovery

## 股票投資想法

Single-stock research uses reported EPS, forward P/E and company fundamentals. All ideas are research judgments, not validated return predictions.

No qualifying stock ideas this run.

## ETF 投資想法

ETF research uses holdings, portfolio valuation and exposure. Single-stock EPS × P/E valuation is not applied to ETFs.

### Relative ETF positioning — no numeric expected return

The following ETFs have portfolio evidence, but verified dividend yield, portfolio earnings growth, valuation change and expense-ratio inputs are insufficient for a numeric expected-return forecast.

- **XLP:** 在溫和成長、通膨仍高且風險情緒中性偏避險的環境下，XLP以必需消費品為核心，持股集中於WMT、COST、PG、KO等日常消費與民生必需品公司，較符合防禦配置需求；信用價差仍窄且穩定，未顯示明顯信用壓力，亦支持偏向現金流穩定性較高的類股。 (source IDs: S058, S064; coverage: 63.275969499999995%)
- **XLV:** XLV涵蓋LLY、JNJ、ABBV、MRK、UNH等大型醫療保健公司，具備防禦屬性，適合在通膨仍高、成長未加速且市場情緒偏避險的環境中作為穩健類股配置；惟持股集中度較高，且缺乏估值與動能資料佐證，信心中等。 (source IDs: S053, S055; coverage: 61.4215108%)

No qualifying ETF ideas with numeric expected returns this run.
- XLP: ETF_VALUATION_METHOD_UNAVAILABLE — Numeric return assumptions were withheld; no defensible ETF valuation method was supplied.
- XLV: ETF_VALUATION_METHOD_UNAVAILABLE — Numeric return assumptions were withheld; no defensible ETF valuation method was supplied.
## 量化風險層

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

## 情境分析

- **Scenarios withheld:** Fundamental market scenarios require explicit economic assumptions (growth, inflation, rates, earnings and probability basis). No validated assumption set was supplied; risk-only volatility is not converted into directional return forecasts.
- No directional S&P 500 scenario is published without explicit economic assumptions.

## 投資組合立場

- 限制性利率與仍高物價限制估值擴張，股票更偏向板塊與廣度修復而非全面風險偏好回升。
- 信用價差窄且穩定，與加密資產走弱形成分歧，顯示壓力集中在高波動/久期敏感資產而非傳統信用。
- 曲線正斜率但缺少完整收益率，債券資金流偏流入只支持避險配置增加，不能解讀為明確降息交易。

## 催化劑

| Date | Event | Why it matters |
| --- | --- | --- |
|  | 後續CPI/PCE與核心通膨更新，將影響政策利率預期 | macro catalyst |
|  | 就業數據與初請/續請變化，將檢驗成長韌性 | macro catalyst |
|  | 聯邦基金利率與FOMC路徑訊號 | macro catalyst |
|  | 10Y-2Y曲線與信用價差變化 | macro catalyst |

## 主要風險

- 通膨水準持續上升可能延長高利率環境
- 資料缺少同比通膨、收益率曲線完整期限與股權風險指標，判斷受限
- 加密資產下跌可能反映流動性或風險偏好惡化
- 股票資料含 provisional yfinance 列，資料品質有警告

## 外部來源帳冊

| ID | Type | Ticker | Published | Status | URL | Claims |
| --- | --- | --- | --- | --- | --- | --- |
| S001 | macro | macro | 2026-11-26 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFF&cosd=2026-01-01 | Effective federal funds rate (DFF) latest observation 2026-11-26: 3.88 |
| S002 | macro | macro | 2026-11-26 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLH0A0HYM2&cosd=2026-01-01 | US high-yield OAS (BAMLH0A0HYM2) latest observation 2026-11-26: 3.77 |
| S003 | macro | macro | 2026-11-26 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLC0A0CM&cosd=2026-01-01 | US investment-grade OAS (BAMLC0A0CM) latest observation 2026-11-26: 0.99 |
| S004 | macro | macro | 2026-10-01 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCSL&cosd=2026-01-01 | US CPI (CPIAUCSL) latest observation 2026-10-01: 337.476 |
| S005 | macro | macro | 2026-10-01 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE&cosd=2026-01-01 | US unemployment rate (UNRATE) latest observation 2026-10-01: 4.1 |
| S006 | macro | macro | 2026-10-01 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=PAYEMS&cosd=2026-01-01 | US nonfarm payrolls (PAYEMS) latest observation 2026-10-01: 159293 |
| S007 | macro | macro | 2026-11-27 | ok | https://fred.stlouisfed.org/graph/fredgraph.csv?id=T10Y2Y&cosd=2026-01-01 | 10Y-2Y Treasury spread (T10Y2Y) latest observation 2026-11-27: 0.25 |
| S008 | filing | AAPL | 2026-11-09 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000320193&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-09 (accession 0001140361-26-042798); 10-K filed 2026-11-03 (accession 0000320193-26-000026); 8-K filed 2026-11-02 (accession 0000320193-26-000024) |
| S009 | filing | A | 2026-11-23 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001090872&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-23 (accession 0001090872-26-000082); 8-K filed 2026-11-20 (accession 0001193125-26-470278); 8-K filed 2026-09-08 (accession 0001193125-26-384426) |
| S010 | news | A | Fri, 27 Nov 2026 22:45:21 GMT | ok | https://news.google.com/rss/search?q=A+Agilent+Technologies+stock&hl=en-US&gl=US&ceid=US:en | Here’s How Much You Would Have Made Owning Agilent Technologies Stock In The Last 10 Years - Benzinga — Benzinga (Fri, 27 Nov 2026 22:45:21 GMT); Agilent Technologies Stock Jumps on Higher Demand for Its Lab Devices - Barron's — Barron's (Tue, 24 Nov 2026 10:56:00 GMT); Agilent (A) Stock Looks Rich Even After Strong Demand Update - Yahoo Finance — Yahoo Finance (Tue, 24 Nov 2026 19:07:33 GMT) |
| S011 | filing | ABBV | 2026-11-03 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001551152&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-03 (accession 0001551152-26-000037); 8-K filed 2026-11-02 (accession 0001104659-26-121322); 8-K filed 2026-10-30 (accession 0001551152-26-000033) |
| S012 | news | AAPL | Fri, 27 Nov 2026 15:46:05 GMT | ok | https://news.google.com/rss/search?q=AAPL+Apple+Inc.+stock&hl=en-US&gl=US&ceid=US:en | Apple Takes Bigger Bite Of US Smartphone Market - Apple (NASDAQ:AAPL) - Benzinga — Benzinga (Fri, 27 Nov 2026 15:46:05 GMT); Apple Inc. (AAPL) Delivered Strong Results: Why Investors Are Watching Its Next Move Closely - Yahoo Finance — Yahoo Finance (Tue, 24 Nov 2026 16:56:45 GMT); Apple's (NASDAQ: AAPL) Growing Weight In Vanguard's (NYSEMKT: VUG) $221B Growth ETF Raises Valuation Concerns Heading Into 2027 - Foreign Policy Journal — Foreign Policy Journal (Sat, 28 Nov 2026 20:40:00 GMT) |
| S013 | filing | AAPL | 2026-11-03 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000320193.json | Diluted EPS 8.98 for period ending 2026-09-26 (filed 2026-11-03) |
| S014 | news | ABBV | Sat, 28 Nov 2026 04:09:00 GMT | ok | https://news.google.com/rss/search?q=ABBV+AbbVie+stock&hl=en-US&gl=US&ceid=US:en | AbbVie (ABBV) Stock Could Trade Below Fair Value As Its 193% Run Continues - Yahoo Finance — Yahoo Finance (Sat, 28 Nov 2026 04:09:00 GMT); Where Will AbbVie Stock Be in 5 Years? Its 2 Immunology Blockbusters Are Still Growing 20%-Plus per Year - The Motley Fool — The Motley Fool (Fri, 27 Nov 2026 18:17:01 GMT); AbbVie: Strong Core Growth, Long-Term Plan Tracks Well Into 2027 - Seeking Alpha — Seeking Alpha (Sat, 28 Nov 2026 10:09:36 GMT) |
| S015 | stock | AAPL | 2026-11-29 | ok | https://finance.yahoo.com/quote/AAPL | Trailing P/E: 39.61768; Forward P/E: 33.91177; Forward EPS: 10.57273; Price: 358.54; Market price: 358.54; Market cap: 5210368901120; Sector: Technology; Trailing Eps: 9.05; Revenue Growth: 0.117; Earnings Growth: 0.141; Gross Margin: 0.48786; Operating Margin: 0.33009997; Profit Margin: 0.27604; Return On Equity: 1.42257; Total Revenue: 478833999872; Market Cap: 5210368901120; Consensus EPS FY+1: 10.59913; growth: 0.124 |
| S016 | stock | A | 2026-11-29 | ok | https://finance.yahoo.com/quote/A | Trailing P/E: 34.625; Forward P/E: 23.848663; Forward EPS: 7.54969; Price: 180.05; Market price: 180.05; Market cap: 50746986496; Sector: Healthcare; Trailing Eps: 5.2; Revenue Growth: 0.096; Earnings Growth: 0.042; Gross Margin: 0.54562; Operating Margin: 0.2258; Profit Margin: 0.19295; Return On Equity: 0.20031999; Total Revenue: 7551000064; Market Cap: 50746986496; Consensus EPS FY+1: 7.54969; growth: 0.1238 |
| S017 | filing | ABNB | 2026-11-05 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001559720&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-05 (accession 0001559720-26-000032); 8-K filed 2026-11-05 (accession 0001193125-26-449727); 10-Q filed 2026-08-06 (accession 0001559720-26-000027) |
| S018 | stock | ABBV | 2026-11-29 | ok | https://finance.yahoo.com/quote/ABBV | Trailing P/E: 50.151203; Forward P/E: 17.997564; Forward EPS: 16.21775; Price: 291.88; Market price: 291.88; Market cap: 515931832320; Sector: Healthcare; Trailing Eps: 5.82; Revenue Growth: 0.103; Earnings Growth: 22.821; Gross Margin: 0.73724; Operating Margin: 0.36635; Profit Margin: 0.15666; Total Revenue: 66013999104; Market Cap: 515931832320; Consensus EPS FY+1: 16.21775; growth: 0.1597 |
| S019 | filing | ABT | 2026-11-16 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000001800&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-16 (accession 0001104659-26-127273); 10-Q filed 2026-11-04 (accession 0001628280-26-070154); 8-K filed 2026-10-21 (accession 0001104659-26-117587) |
| S020 | filing | A | 2026-09-01 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001090872.json | Diluted EPS 3.55 for period ending 2026-07-31 (filed 2026-09-01) |
| S021 | filing | ABBV | 2026-11-03 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001551152.json | Diluted EPS 4.79 for period ending 2026-09-30 (filed 2026-11-03) |
| S022 | news | ABNB | Sat, 28 Nov 2026 18:40:02 GMT | ok | https://news.google.com/rss/search?q=ABNB+Airbnb+stock&hl=en-US&gl=US&ceid=US:en | Airbnb vs. Chewy: Which Consumer Stock Is a Better Buy for 2027? - The Motley Fool — The Motley Fool (Sat, 28 Nov 2026 18:40:02 GMT); Airbnb (NASDAQ:ABNB) Clears Minervini’s Trend Template With High Growth Momentum - ChartMill — ChartMill (Thu, 26 Nov 2026 09:10:41 GMT); Airbnb (ABNB) Stock Could Be 47% Undervalued Following Hotel Growth Push - Yahoo Finance — Yahoo Finance (Sat, 21 Nov 2026 12:14:12 GMT) |
| S023 | stock | ABNB | 2026-11-29 | ok | https://finance.yahoo.com/quote/ABNB | Trailing P/E: 32.281082; Forward P/E: 28.1738; Forward EPS: 6.3591; Price: 179.16; Market price: 179.16; Market cap: 106912333824; Sector: Consumer Cyclical; Trailing Eps: 5.55; Revenue Growth: 0.189; Earnings Growth: 0.427; Gross Margin: 0.83119005; Operating Margin: 0.22493; Profit Margin: 0.23017; Return On Equity: 0.35788; Total Revenue: 13932999680; Market Cap: 106912333824; Consensus EPS FY+1: 6.39231; growth: 0.1454 |
| S024 | stock | ABT | 2026-11-29 | ok | https://finance.yahoo.com/quote/ABT | Trailing P/E: 40.324627; Forward P/E: 18.22336; Forward EPS: 5.9303; Price: 108.07; Market price: 108.07; Market cap: 187170930688; Sector: Healthcare; Trailing Eps: 2.68; Revenue Growth: 0.145; Earnings Growth: -0.436; Gross Margin: 0.57171; Operating Margin: 0.15648; Profit Margin: 0.09747; Return On Equity: 0.09137999; Total Revenue: 48228999168; Market Cap: 187170930688; Consensus EPS FY+1: 5.9303; growth: 0.0748 |
| S025 | filing | ABNB | 2026-11-29 | unavailable | https://data.sec.gov/api/xbrl/companyfacts/CIK0001559720.json |  |
| S026 | news | ABT | Wed, 25 Nov 2026 13:00:02 GMT | ok | https://news.google.com/rss/search?q=ABT+Abbott+Laboratories+stock&hl=en-US&gl=US&ceid=US:en | Here is What to Know Beyond Why Abbott Laboratories (ABT) is a Trending Stock - Yahoo Finance — Yahoo Finance (Wed, 25 Nov 2026 13:00:02 GMT); Abbott Laboratories Stock (ABT) Moved Up by 3.48% on Nov 25: Drivers Behind the Movement - TradingKey — TradingKey (Wed, 25 Nov 2026 18:15:27 GMT); History Says Abbott Stock Could More Than Double by 2036. Here’s Why I Just Added It to My Portfolio. - The Motley Fool — The Motley Fool (Sat, 10 Oct 2026 07:00:00 GMT) |
| S027 | filing | ACGL | 2026-11-05 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000947484&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-05 (accession 0000947484-26-000159); 10-Q filed 2026-11-04 (accession 0000947484-26-000152); 8-K filed 2026-10-30 (accession 0000947484-26-000140) |
| S028 | filing | ABT | 2026-11-04 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000001800.json | Diluted EPS 1.67 for period ending 2026-09-30 (filed 2026-11-04) |
| S029 | filing | ACN | 2026-10-16 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001467373&type=10-Q&dateb=&owner=include&count=10 | 10-K filed 2026-10-16 (accession 0001467373-26-000049); 8-K filed 2026-10-14 (accession 0001467373-26-000042); 8-K filed 2026-10-01 (accession 0001467373-26-000037) |
| S030 | filing | ADBE | 2026-09-22 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000796343&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-09-22 (accession 0000796343-26-000156); 8-K filed 2026-09-10 (accession 0000796343-26-000147); 8-K filed 2026-09-08 (accession 0000796343-26-000144) |
| S031 | news | ACGL | Tue, 24 Nov 2026 15:58:39 GMT | ok | https://news.google.com/rss/search?q=ACGL+Arch+Capital+Group+stock&hl=en-US&gl=US&ceid=US:en | Arch Capital Group (ACGL) Maintains Margin Strength Despite Softer Top-Line Growth - Yahoo Finance — Yahoo Finance (Tue, 24 Nov 2026 15:58:39 GMT); $100 Invested In Arch Capital Group 20 Years Ago Would Be Worth This Much Today - Benzinga — Benzinga (Wed, 25 Nov 2026 14:30:17 GMT); Why Is Arch Capital (ACGL) Up 7.6% Since Last Earnings Report? - Yahoo Finance — Yahoo Finance (Thu, 26 Nov 2026 15:30:06 GMT) |
| S032 | stock | ACN | 2026-11-29 | ok | https://finance.yahoo.com/quote/ACN | Trailing P/E: 17.730204; Forward P/E: 15.196319; Forward EPS: 15.91438; Price: 241.84; Market price: 241.84; Market cap: 142863941632; Sector: Technology; Trailing Eps: 13.64; Revenue Growth: 0.062; Earnings Growth: 0.464; Gross Margin: 0.3205; Operating Margin: 0.16419001; Profit Margin: 0.11279; Return On Equity: 0.26025; Total Revenue: 74183442432; Market Cap: 142863941632; Consensus EPS FY+1: 15.91438; growth: 0.0844 |
| S033 | stock | ACGL | 2026-11-29 | ok | https://finance.yahoo.com/quote/ACGL | Trailing P/E: 9.021259; Forward P/E: 11.055586; Forward EPS: 9.97957; Price: 110.33; Market price: 110.33; Market cap: 35915210752; Sector: Financial Services; Trailing Eps: 12.23; Revenue Growth: -0.089; Earnings Growth: -0.157; Gross Margin: 0.3764; Operating Margin: 0.27096; Profit Margin: 0.23309; Return On Equity: 0.18741; Total Revenue: 18777999360; Market Cap: 35915210752; Consensus EPS FY+1: 9.97957; growth: -0.024500001 |
| S034 | filing | ACGL | 2026-11-04 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000947484.json | Diluted EPS 8.89 for period ending 2026-09-30 (filed 2026-11-04) |
| S035 | filing | ADI | 2026-11-24 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000006281&type=10-Q&dateb=&owner=include&count=10 | 10-K filed 2026-11-24 (accession 0000006281-26-000089); 8-K filed 2026-11-24 (accession 0000006281-26-000087); 8-K filed 2026-09-17 (accession 0001193125-26-394361) |
| S036 | news | ACN | Sat, 28 Nov 2026 07:09:54 GMT | ok | https://news.google.com/rss/search?q=ACN+Accenture+stock&hl=en-US&gl=US&ceid=US:en | 5 Green Days In A Row: Accenture Stock Is Up 11% - Trefis — Trefis (Sat, 28 Nov 2026 07:09:54 GMT); Accenture PLC (ACN) is Attracting Investor Attention: Here is What You Should Know - Yahoo Finance — Yahoo Finance (Thu, 26 Nov 2026 13:00:03 GMT); Accenture vs. Intuit: Which Technology Stock Is a Better Buy for 2027? - The Motley Fool — The Motley Fool (Sat, 28 Nov 2026 00:46:00 GMT) |
| S037 | news | ADBE | Wed, 25 Nov 2026 13:00:05 GMT | ok | https://news.google.com/rss/search?q=ADBE+Adobe+Inc.+stock&hl=en-US&gl=US&ceid=US:en | Here is What to Know Beyond Why Adobe Inc. (ADBE) is a Trending Stock - Yahoo Finance — Yahoo Finance (Wed, 25 Nov 2026 13:00:05 GMT); Why Is Adobe Stock Trading Higher on Tuesday? - Benzinga — Benzinga (Tue, 24 Nov 2026 17:54:20 GMT); Adobe: The AI Threat Is Real, But So Is The Bargain - Seeking Alpha — Seeking Alpha (Sat, 28 Nov 2026 06:12:03 GMT) |
| S038 | filing | ACN | 2026-10-16 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001467373.json | Diluted EPS 13.56 for period ending 2026-08-31 (filed 2026-10-16) |
| S039 | stock | ADBE | 2026-11-29 | ok | https://finance.yahoo.com/quote/ADBE | Trailing P/E: 13.000554; Forward P/E: 8.566732; Forward EPS: 27.40718; Price: 234.79; Market price: 234.79; Market cap: 91380269056; Sector: Technology; Trailing Eps: 18.06; Revenue Growth: 0.129; Earnings Growth: 0.105; Gross Margin: 0.89252996; Operating Margin: 0.36323002; Profit Margin: 0.28048; Return On Equity: 0.61902; Total Revenue: 25969999872; Market Cap: 91380269056; Consensus EPS FY+1: 27.40718; growth: 0.1201 |
| S040 | filing | ADBE | 2026-09-22 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000796343.json | Diluted EPS 13.47 for period ending 2026-08-28 (filed 2026-09-22) |

## 來源

- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFF&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLH0A0HYM2&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLC0A0CM&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCSL&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=PAYEMS&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=T10Y2Y&cosd=2026-01-01 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000320193&type=10-Q&dateb=&owner=include&count=10 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001090872&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=A+Agilent+Technologies+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001551152&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=AAPL+Apple+Inc.+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000320193.json ()
- : https://news.google.com/rss/search?q=ABBV+AbbVie+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/AAPL ()
- : https://finance.yahoo.com/quote/A ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001559720&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/ABBV ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000001800&type=10-Q&dateb=&owner=include&count=10 ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001090872.json ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001551152.json ()
- : https://news.google.com/rss/search?q=ABNB+Airbnb+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ABNB ()
- : https://finance.yahoo.com/quote/ABT ()
- : https://news.google.com/rss/search?q=ABT+Abbott+Laboratories+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000947484&type=10-Q&dateb=&owner=include&count=10 ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000001800.json ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001467373&type=10-Q&dateb=&owner=include&count=10 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000796343&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=ACGL+Arch+Capital+Group+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ACN ()
- : https://finance.yahoo.com/quote/ACGL ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000947484.json ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000006281&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=ACN+Accenture+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=ADBE+Adobe+Inc.+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001467373.json ()
- : https://finance.yahoo.com/quote/ADBE ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000796343.json ()
- : https://finance.yahoo.com/quote/ADI ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000007084&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=ADI+Analog+Devices+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ADP ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000008670&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=ADM+Archer+Daniels+Midland+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ADM ()
- : https://news.google.com/rss/search?q=ADP+Automatic+Data+Processing+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000769397&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/ADSK ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000006281.json ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000007084.json ()
- : https://news.google.com/rss/search?q=XLV+Health+Care+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000008670.json ()
- : https://finance.yahoo.com/quote/XLV ()
- : https://news.google.com/rss/search?q=ADSK+Autodesk+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000769397.json ()
- : https://finance.yahoo.com/quote/XLP ()
- : https://news.google.com/rss/search?q=XLY+Consumer+Discretionary+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLRE ()
- : https://finance.yahoo.com/quote/XLF ()
- : https://finance.yahoo.com/quote/XLY ()
- : https://finance.yahoo.com/quote/XLU ()
- : https://news.google.com/rss/search?q=XLP+Consumer+Staples+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLRE+Real+Estate+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLF+Financials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLU+Utilities+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLB ()
- : https://finance.yahoo.com/quote/XLI ()
- : https://news.google.com/rss/search?q=XLI+Industrials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLC ()
- : https://news.google.com/rss/search?q=XLC+Communication+Services+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLB+Materials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLE+Energy+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLE ()
- : https://news.google.com/rss/search?q=XLK+Information+Technology+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLK ()
- : https://finance.yahoo.com/quote/ACWI ()
- : https://news.google.com/rss/search?q=ACWI+ACWI+stock&hl=en-US&gl=US&ceid=US:en ()

## AI 來源與模型

- Provider / model: unknown / tencent/hy4-flash:free
- Market research: attempts=None tokens=None (prompt=None, completion=None) runtime=Nones
- Fundamental research: generated this run at this run
- Evidence source dates: {}
- Evidence fingerprint: 
- Source citations are retrieved external records in the ledger above; market values remain from the verified database snapshot.


## 揭露事項

- This is research and market intelligence, not investment advice.
- AI conclusions are research judgments, not validated return predictions.
- The frozen risk layer is risk-only and is not used for directional views or allocations.
- Legacy scores are not active inputs or outputs.
