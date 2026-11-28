# AEGIS AI-First Market Intelligence

Research generated at: 29 November 2026, 06:18 中國標準時間
Database freshness: equity 2026-11-27 (latest row retrieved 2026-11-28 13:06:53.471248+08:00)
Data cutoff: 2026-11-27 US cash close
Snapshot ID: aegis-staged-aegis-staged-20261128T221620Z

## 執行摘要

- **AI market view: 風險偏好修復、利率仍限制性**
- 風險資產明顯反彈，全球股指普漲且VIX大幅回落，短期偏向risk-on。
- 美國就業資料仍韌性，失業率降至4.1%、非農增加，支持非衰退基準情境。
- CPI水準續升且政策利率3.88%，寬鬆空間受限，長端債券仍承壓。
- 信用價差可控，但加密資產下跌、SKEW上升與美元偏強顯示流動性與避險訊號分化。
- 主要不確定性來自通膨黏性、利率路徑與資料口徑差異。

## 資料品質檢查

- Status: **PASS_WITH_WARNINGS**
- Equity session: 0 completed session(s) behind inference date
- Macro session: 2026-11-27 (0 completed session(s) behind inference date)
- Equity provenance: 405 provisional / 12466 canonical
- Breadth lag: 0 session(s); ETF-flow lag: 0 session(s)
- Note: Equity session contains a mix of provisional yfinance and canonical Massive rows.
- External sources: 78 ok / 1 unavailable; retrieved 2026-11-28T22:16:20.683896+00:00

## 投資想法發掘

- Eligible US equities universe: 9509; eligible: 9047; transparent shortlist: 20
- Method: independent momentum/dislocation/PE/liquidity buckets; no composite score
- Evidence used: latest close, 20d and 60d price returns, 60d drawdown, trailing P/E, earnings yield, sector-relative P/E, dollar volume, GICS sector
- Not available as verified inputs: verified earnings-revision history for the full universe, FY+2 consensus, structured industry catalyst calendar
- Eligible but not shortlisted: 9027 (outside the top independent momentum, dislocation, valuation and liquidity buckets)
- Included: AAPL (liquidity_leader, sec_sourceable); A (sec_sourceable); ABBV (sec_sourceable); ABNB (sec_sourceable); ABT (sec_sourceable); ACGL (sec_sourceable); ACN (sec_sourceable); ADBE (sec_sourceable); ADI (sec_sourceable); ADM (sec_sourceable); ADP (sec_sourceable); ADSK (sec_sourceable); RCT (top_20d_momentum); SLQT (top_20d_momentum); SOS (top_20d_momentum); CCTG (top_20d_momentum); LSTA (top_20d_momentum); ARAI (top_20d_momentum); RBNE (top_20d_momentum); PMCB (top_20d_momentum)
- Excluded reasons: {"insufficient_history": 14, "missing_latest_session": 448, "missing_recent_or_latest_price": 462}
- Valuation-quality rejected: []

## 市場快照

| Asset | Latest | Change | Observation |
| --- | --- | --- | --- |
| Health Care | None | None | ETF集中於LLY、JNJ、ABBV等大型製藥與醫療龍頭，盈利可見度相對穩定；惟資料未提供盈利增速或管線催化，展望只能評為中性偏穩。 |
| Consumer Staples | None | None | WMT、COST、PG、KO等權重高，需求與定價能力較穩；惟缺乏同店銷售、利潤率與消費量資料，不能假設基本面全面改善。 |
| Consumer Discretionary | None | None | XLY高度集中於AMZN與TSLA，合計約40%，表現易受兩大龍頭影響；資料未提供零售銷售或盈利增速，基本面判斷需保守。 |
| Real Estate | None | None | 持有WELL、PLD、EQIX、AMT等，涵蓋醫療、物流、資料中心與通訊基礎設施，結構性需求存在；但缺乏租金、入住率與FFO資料。 |
| Financials | None | None | XLF權重集中於BRK-B、JPM、V、MA等大型金融與支付龍頭，資本與多元收入較強；但資料未提供銀行撥備、信貸成長或交易收入，基本面只能中性偏正面。 |
| Utilities | None | None | NEE、SO、DUK、CEG等權重高，具備受監管現金流與電力需求支撐；CEG亦帶有核能與AI電力需求主題，但資料未提供盈利或資本支出細節。 |
| Materials | None | None | XLB持有LIN、NEM、VMC、ECL、FCX、NUE等，涵蓋化學、黃金、金屬與建材；缺乏商品價格、庫存與利潤率資料，基本面偏中性。 |
| Industrials | None | None | XLI持有GE、CAT、RTX、GEV、UNP、DE等，受惠基礎建設、國防與電氣化主題；但缺乏訂單、積壓訂單與利潤率資料，不能僅凭主題上調。 |
| Communication Services | None | None | XLC由META、GOOGL/GOOG合計約42%主導，具備廣告、平台與AI變現敘事；但資料未提供收入增速、利潤率或資本支出回報，需避免把動能等同基本面改善。 |
| Information Technology | None | None | XLK集中於AAPL、NVDA、MSFT、AVGO、AMD等AI與半導體龍頭，長期創新主題強；但資料未提供盈利增速、庫存或資本支出回報，短期弱勢不能單純視為買點。 |
| Energy | None | None | XLE高度集中於XOM與CVX，合計約42%，並含COP、MPC、PSX、VLO等上游與煉化；缺乏油價與煉化價差資料，盈利展望偏中性。 |

## 總體經濟、財政、利率、流動性與信用

- 觀察：美國實質GDP水準2026Q3為24,611.077十億美元；非農就業由9月159,044千人升至10月159,293千人，失業率由4.2%降至4.1%；初請203,000、續請1,763,000。評估：就業與產出資料未顯示明確衰退，但缺少GDP增速與消費細項，僅能判定溫和韌性。
- 觀察：CPI指數由9月336.298升至10月337.476；核心CPI、核心PCE與PCE指數最新可得分別為338.896、130.902、132.257。評估：物價水準仍上行，通膨壓力未消失；資料未提供同比或環比增速，無法判定明確降溫。
- 觀察：聯邦基金有效利率最新為3.88%。評估：政策利率仍處限制性水準；在通膨指數續升、失業率下降的組合下，短期快速寬鬆依據不足。
- 觀察：10Y-2Y利差為+0.25；IEF -0.43%、TLT -1.18%、SHY -0.02%。評估：曲線正斜率但長端債券承壓，市場定價偏向「政策利率不快速下行＋期限溢價/長端收益率上行風險」。
- 觀察：美國高收益OAS最新3.77%，投資級OAS 0.99%；HYG +0.12%、JNK +0.16%，LQD -0.28%。評估：信用價差仍屬可控且高收益現貨偏穩，但投資級債券價格下跌反映利率壓力大於信用惡化。
- 觀察：全球主要股指普遍上漲，美元指數+0.25%，EURUSD -0.33%、GBPUSD -0.07%、JPY 159.515；BTC -1.04%、ETH -1.58%。評估：風險資產流動性改善集中於股票，加密資產未同步；美元偏強顯示流動性條件仍非全面寬鬆。

## 多資產分析

- 股票反彈與信用價差可控支持短期risk-on，但聯邦基金利率仍高、CPI上行，限制寬鬆預期。
- 長端債券弱勢與曲線正斜率並存，對久期資產及高估值科技板塊構成壓力。
- 美元偏強、加密資產下跌與SKEW上升，顯示流動性改善集中於股票而非全面風險資產。
- 能源與材料板塊落後，且缺乏商品價格證據，跨資產確認不足。

## 美股與 11 個 GICS 產業

Macro source IDs: S001, S002, S003, S004, S005, S006, S007

| GICS sector | Evidence | AI research stance | Source IDs |
| --- | --- | --- | --- |
| Health Care |  | ETF集中於LLY、JNJ、ABBV等大型製藥與醫療龍頭，盈利可見度相對穩定；惟資料未提供盈利增速或管線催化，展望只能評為中性偏穩。 | S001, S002, S003, S004, S005, S006, S007, S055, S057 |
| Consumer Staples |  | WMT、COST、PG、KO等權重高，需求與定價能力較穩；惟缺乏同店銷售、利潤率與消費量資料，不能假設基本面全面改善。 | S001, S002, S003, S004, S005, S006, S007, S056, S061 |
| Consumer Discretionary |  | XLY高度集中於AMZN與TSLA，合計約40%，表現易受兩大龍頭影響；資料未提供零售銷售或盈利增速，基本面判斷需保守。 | S001, S002, S003, S004, S005, S006, S007, S058, S060 |
| Real Estate |  | 持有WELL、PLD、EQIX、AMT等，涵蓋醫療、物流、資料中心與通訊基礎設施，結構性需求存在；但缺乏租金、入住率與FFO資料。 | S001, S002, S003, S004, S005, S006, S007, S062, S063 |
| Financials |  | XLF權重集中於BRK-B、JPM、V、MA等大型金融與支付龍頭，資本與多元收入較強；但資料未提供銀行撥備、信貸成長或交易收入，基本面只能中性偏正面。 | S001, S002, S003, S004, S005, S006, S007, S065, S067 |
| Utilities |  | NEE、SO、DUK、CEG等權重高，具備受監管現金流與電力需求支撐；CEG亦帶有核能與AI電力需求主題，但資料未提供盈利或資本支出細節。 | S001, S002, S003, S004, S005, S006, S007, S064, S066 |
| Materials |  | XLB持有LIN、NEM、VMC、ECL、FCX、NUE等，涵蓋化學、黃金、金屬與建材；缺乏商品價格、庫存與利潤率資料，基本面偏中性。 | S001, S002, S003, S004, S005, S006, S007, S068, S070 |
| Industrials |  | XLI持有GE、CAT、RTX、GEV、UNP、DE等，受惠基礎建設、國防與電氣化主題；但缺乏訂單、積壓訂單與利潤率資料，不能僅凭主題上調。 | S001, S002, S003, S004, S005, S006, S007, S069, S071 |
| Communication Services |  | XLC由META、GOOGL/GOOG合計約42%主導，具備廣告、平台與AI變現敘事；但資料未提供收入增速、利潤率或資本支出回報，需避免把動能等同基本面改善。 | S001, S002, S003, S004, S005, S006, S007, S073, S074 |
| Information Technology |  | XLK集中於AAPL、NVDA、MSFT、AVGO、AMD等AI與半導體龍頭，長期創新主題強；但資料未提供盈利增速、庫存或資本支出回報，短期弱勢不能單純視為買點。 | S001, S002, S003, S004, S005, S006, S007, S072, S075 |
| Energy |  | XLE高度集中於XOM與CVX，合計約42%，並含COP、MPC、PSX、VLO等上游與煉化；缺乏油價與煉化價差資料，盈利展望偏中性。 | S001, S002, S003, S004, S005, S006, S007, S076, S077 |

### 產業基本面、估值與獲利



## 成長與價值


## ETF 資金流與市場廣度


## 股票投資想法

Single-stock research uses reported EPS, forward P/E and company fundamentals. All ideas are research judgments, not validated return predictions.

No qualifying stock ideas this run.

## ETF 投資想法

ETF research uses holdings, portfolio valuation and exposure. Single-stock EPS × P/E valuation is not applied to ETFs.

| Ticker | Fund | Research view | Price | Top holdings | Portfolio valuation | Sector exposure | Review |
| --- | --- | --- | --- | --- | --- | --- | --- |
| XLP | Consumer Staples sector ETF | NEW |  | WMT 11.14%, COST 9.09%, PG 7.60%, KO 7.37%, PM 6.59%, MO 4.70%, CL 4.42%, MDLZ 4.25%, PEP 4.11%, TGT 4.00% | Top 10 holdings; numeric weight coverage 63.28% | Consumer Staples | NEW |
| XLV | Health Care sector ETF | NEW |  | LLY 16.88%, JNJ 9.80%, ABBV 7.76%, MRK 5.49%, UNH 5.44%, TMO 3.84%, AMGN 3.75%, GILD 3.15%, ABT 2.74%, PFE 2.59% | Top 10 holdings; numeric weight coverage 61.42% | Health Care | NEW |
| XLF | Financials sector ETF | NEW |  | BRK-B 12.68%, JPM 11.24%, V 8.84%, MA 6.47%, BAC 4.08%, GS 3.27%, WFC 3.16%, MS 2.76%, C 2.58%, AXP 2.11% | Top 10 holdings; numeric weight coverage 57.19% | Financials | NEW |
### XLP — Consumer Staples sector ETF

- **Type:** ETF
- **Research view:** NEW (stance: NEUTRAL)
- **Why preferred / alternatives:** 在風險偏好反彈但利率仍具限制性的環境下，XLP以WMT、COST、PG、KO等必需消費龍頭為核心，較偏向防禦與現金流穩定性；相較XLY由AMZN、TSLA高度集中，XLP更能降低對高估值成長與利率敏感度的暴露。 Alternatives considered: .
- **Thesis:** 在風險偏好反彈但利率仍具限制性的環境下，XLP以WMT、COST、PG、KO等必需消費龍頭為核心，較偏向防禦與現金流穩定性；相較XLY由AMZN、TSLA高度集中，XLP更能降低對高估值成長與利率敏感度的暴露。
- **Source IDs:** S056, S061
- **Catalysts:** 
- **Risks:** 
- **Valuation method:** 
- **Valuation status:** ; forward-EPS source: ; period flags: 
- **Valuation assumptions:** {'base_return_pct': 5.5, 'bull_return_pct': 10.5, 'bear_return_pct': -4.5}
- **Top holdings:** WMT 11.14%, COST 9.09%, PG 7.60%, KO 7.37%, PM 6.59%, MO 4.70%, CL 4.42%, MDLZ 4.25%, PEP 4.11%, TGT 4.00%
- **Portfolio valuation:** Top 10 holdings; numeric weight coverage 63.28%
- **Sector exposure:** Consumer Staples
- **Underlying drivers:** 在風險偏好反彈但利率仍具限制性的環境下，XLP以WMT、COST、PG、KO等必需消費龍頭為核心，較偏向防禦與現金流穩定性；相較XLY由AMZN、TSLA高度集中，XLP更能降低對高估值成長與利率敏感度的暴露。
- **Bull / Base / Bear:** N/A / N/A / N/A
- **Bull / Base / Bear returns:** N/A% / N/A% / N/A%
- **Scenario probabilities:** not separately assigned; see scenario table.

### XLV — Health Care sector ETF

- **Type:** ETF
- **Research view:** NEW (stance: NEUTRAL)
- **Why preferred / alternatives:** XLV持有LLY、JNJ、ABBV、MRK、UNH等醫療保健大型股，具備防禦屬性與產業分散性；在就業與產出僅顯示溫和韌性、且市場仍有尾端避險與利率敏感壓力的背景下，可作為反彈環境中的穩健配置。 Alternatives considered: .
- **Thesis:** XLV持有LLY、JNJ、ABBV、MRK、UNH等醫療保健大型股，具備防禦屬性與產業分散性；在就業與產出僅顯示溫和韌性、且市場仍有尾端避險與利率敏感壓力的背景下，可作為反彈環境中的穩健配置。
- **Source IDs:** S055, S057
- **Catalysts:** 
- **Risks:** 
- **Valuation method:** 
- **Valuation status:** ; forward-EPS source: ; period flags: 
- **Valuation assumptions:** {'base_return_pct': 6.5, 'bull_return_pct': 13.0, 'bear_return_pct': -5.5}
- **Top holdings:** LLY 16.88%, JNJ 9.80%, ABBV 7.76%, MRK 5.49%, UNH 5.44%, TMO 3.84%, AMGN 3.75%, GILD 3.15%, ABT 2.74%, PFE 2.59%
- **Portfolio valuation:** Top 10 holdings; numeric weight coverage 61.42%
- **Sector exposure:** Health Care
- **Underlying drivers:** XLV持有LLY、JNJ、ABBV、MRK、UNH等醫療保健大型股，具備防禦屬性與產業分散性；在就業與產出僅顯示溫和韌性、且市場仍有尾端避險與利率敏感壓力的背景下，可作為反彈環境中的穩健配置。
- **Bull / Base / Bear:** N/A / N/A / N/A
- **Bull / Base / Bear returns:** N/A% / N/A% / N/A%
- **Scenario probabilities:** not separately assigned; see scenario table.

### XLF — Financials sector ETF

- **Type:** ETF
- **Research view:** NEW (stance: NEUTRAL)
- **Why preferred / alternatives:** XLF以BRK-B、JPM、V、MA等金融與支付龍頭為主，在風險情緒risk-on、信用價差可控且高收益資產偏穩的條件下，金融類較有機會受惠於經濟韌性與市場風險偏好修復；但投資級債券價格下跌反映利率壓力仍大，故信心度中等。 Alternatives considered: .
- **Thesis:** XLF以BRK-B、JPM、V、MA等金融與支付龍頭為主，在風險情緒risk-on、信用價差可控且高收益資產偏穩的條件下，金融類較有機會受惠於經濟韌性與市場風險偏好修復；但投資級債券價格下跌反映利率壓力仍大，故信心度中等。
- **Source IDs:** S065, S067
- **Catalysts:** 
- **Risks:** 
- **Valuation method:** 
- **Valuation status:** ; forward-EPS source: ; period flags: 
- **Valuation assumptions:** {'base_return_pct': 7.0, 'bull_return_pct': 15.0, 'bear_return_pct': -9.0}
- **Top holdings:** BRK-B 12.68%, JPM 11.24%, V 8.84%, MA 6.47%, BAC 4.08%, GS 3.27%, WFC 3.16%, MS 2.76%, C 2.58%, AXP 2.11%
- **Portfolio valuation:** Top 10 holdings; numeric weight coverage 57.19%
- **Sector exposure:** Financials
- **Underlying drivers:** XLF以BRK-B、JPM、V、MA等金融與支付龍頭為主，在風險情緒risk-on、信用價差可控且高收益資產偏穩的條件下，金融類較有機會受惠於經濟韌性與市場風險偏好修復；但投資級債券價格下跌反映利率壓力仍大，故信心度中等。
- **Bull / Base / Bear:** N/A / N/A / N/A
- **Bull / Base / Bear returns:** N/A% / N/A% / N/A%
- **Scenario probabilities:** not separately assigned; see scenario table.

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

## 情境分析

### 短期 (5 trading sessions)

| Scenario | Probability | S&P 500 range | Assumptions |
| --- | --- | --- | --- |
| Downside | 25% | -22.14% to -11.07% |  |
| Base | 55% | -11.07% to +11.07% |  |
| Upside | 20% | +11.07% to +22.14% |  |

### 長期 (12 months)

| Scenario | Probability | S&P 500 range | Assumptions |
| --- | --- | --- | --- |
| Downside | 20% | -44.28% to -22.14% |  |
| Base | 60% | -22.14% to +22.14% |  |
| Upside | 20% | +22.14% to +44.28% |  |

## 投資組合立場

- Research posture is assembled deterministically from validated stage artifacts.

## 催化劑

| Date | Event | Why it matters |
| --- | --- | --- |
|  | 聯邦基金利率3.88%與10Y-2Y利差+0.25，主導利率與曲線定價 | macro catalyst |
|  | CPI由336.298升至337.476，通膨資料影響寬鬆預期 | macro catalyst |
|  | 失業率降至4.1%、非農升至159,293千人，支持軟著陸預期 | macro catalyst |
|  | 全球股市同步大漲與VIX回落，推動短期風險偏好修復 | macro catalyst |
|  | HY OAS 3.77%、IG OAS 0.99%，信用價差未見明顯壓力 | macro catalyst |

## 主要風險

- 通膨指數仍上行，可能延遲降息或推升長端利率
- TLT與IEF下跌，顯示久期風險仍高
- VIX雖回落但仍23.81，SKEW升至145.9，尾部風險定價未消失
- 美元走強、加密資產下跌，可能預示流動性分化
- 資料混合：部分經濟欄位與外部來源日期/數值不一致，且股票資料含provisional yfinance列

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
| S008 | filing | A | 2026-11-23 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001090872&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-23 (accession 0001090872-26-000082); 8-K filed 2026-11-20 (accession 0001193125-26-470278); 8-K filed 2026-09-08 (accession 0001193125-26-384426) |
| S009 | filing | ABBV | 2026-11-03 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001551152&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-03 (accession 0001551152-26-000037); 8-K filed 2026-11-02 (accession 0001104659-26-121322); 8-K filed 2026-10-30 (accession 0001551152-26-000033) |
| S010 | filing | AAPL | 2026-11-09 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000320193&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-09 (accession 0001140361-26-042798); 10-K filed 2026-11-03 (accession 0000320193-26-000026); 8-K filed 2026-11-02 (accession 0000320193-26-000024) |
| S011 | news | A | Fri, 27 Nov 2026 22:45:21 GMT | ok | https://news.google.com/rss/search?q=A+Agilent+Technologies+stock&hl=en-US&gl=US&ceid=US:en | Here’s How Much You Would Have Made Owning Agilent Technologies Stock In The Last 10 Years - Benzinga — Benzinga (Fri, 27 Nov 2026 22:45:21 GMT); Agilent Technologies Stock Price Forecast. Should You Buy A? - StockInvest.us — StockInvest.us (Tue, 24 Nov 2026 08:00:00 GMT); Agilent Technologies Stock Jumps on Higher Demand for Its Lab Devices - Barron's — Barron's (Tue, 24 Nov 2026 10:56:00 GMT) |
| S012 | news | AAPL | Wed, 25 Nov 2026 07:35:03 GMT | ok | https://news.google.com/rss/search?q=AAPL+Apple+Inc.+stock&hl=en-US&gl=US&ceid=US:en | Apple Overview - CME Group — CME Group (Wed, 25 Nov 2026 07:35:03 GMT); Apple Takes Bigger Bite Of US Smartphone Market - Apple (NASDAQ:AAPL) - Benzinga — Benzinga (Fri, 27 Nov 2026 15:46:05 GMT); Apple Inc. (AAPL) Delivered Strong Results: Why Investors Are Watching Its Next Move Closely - Yahoo Finance — Yahoo Finance (Tue, 24 Nov 2026 16:56:45 GMT) |
| S013 | stock | A | 2026-11-28 | ok | https://finance.yahoo.com/quote/A | Trailing P/E: 34.625; Forward P/E: 23.848663; Forward EPS: 7.54969; Price: 180.05; Market price: 180.05; Market cap: 50746986496; Sector: Healthcare; Trailing Eps: 5.2; Revenue Growth: 0.096; Earnings Growth: 0.042; Gross Margin: 0.54562; Operating Margin: 0.2258; Profit Margin: 0.19295; Return On Equity: 0.20031999; Total Revenue: 7551000064; Market Cap: 50746986496; Consensus EPS FY+1: 7.54969; growth: 0.1238 |
| S014 | filing | ABNB | 2026-11-05 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001559720&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-05 (accession 0001559720-26-000032); 8-K filed 2026-11-05 (accession 0001193125-26-449727); 10-Q filed 2026-08-06 (accession 0001559720-26-000027) |
| S015 | news | ABBV | Sat, 28 Nov 2026 04:09:00 GMT | ok | https://news.google.com/rss/search?q=ABBV+AbbVie+stock&hl=en-US&gl=US&ceid=US:en | AbbVie (ABBV) Stock Could Trade Below Fair Value As Its 193% Run Continues - Yahoo Finance — Yahoo Finance (Sat, 28 Nov 2026 04:09:00 GMT); AbbVie: Strong Core Growth, Long-Term Plan Tracks Well Into 2027 - Seeking Alpha — Seeking Alpha (Sat, 28 Nov 2026 10:09:36 GMT); Where Will AbbVie Stock Be in 5 Years? Its 2 Immunology Blockbusters Are Still Growing 20%-Plus per Year - The Motley Fool — The Motley Fool (Fri, 27 Nov 2026 18:17:01 GMT) |
| S016 | stock | ABBV | 2026-11-28 | ok | https://finance.yahoo.com/quote/ABBV | Trailing P/E: 50.151203; Forward P/E: 17.997564; Forward EPS: 16.21775; Price: 291.88; Market price: 291.88; Market cap: 515931832320; Sector: Healthcare; Trailing Eps: 5.82; Revenue Growth: 0.103; Earnings Growth: 22.821; Gross Margin: 0.73724; Operating Margin: 0.36635; Profit Margin: 0.15666; Total Revenue: 66013999104; Market Cap: 515931832320; Consensus EPS FY+1: 16.21775; growth: 0.1597 |
| S017 | stock | AAPL | 2026-11-28 | ok | https://finance.yahoo.com/quote/AAPL | Trailing P/E: 39.61768; Forward P/E: 33.91177; Forward EPS: 10.57273; Price: 358.54; Market price: 358.54; Market cap: 5210368901120; Sector: Technology; Trailing Eps: 9.05; Revenue Growth: 0.117; Earnings Growth: 0.141; Gross Margin: 0.48786; Operating Margin: 0.33009997; Profit Margin: 0.27604; Return On Equity: 1.42257; Total Revenue: 478833999872; Market Cap: 5210368901120; Consensus EPS FY+1: 10.59913; growth: 0.124 |
| S018 | filing | ABBV | 2026-11-03 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001551152.json | Diluted EPS 4.79 for period ending 2026-09-30 (filed 2026-11-03) |
| S019 | filing | AAPL | 2026-11-03 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000320193.json | Diluted EPS 8.98 for period ending 2026-09-26 (filed 2026-11-03) |
| S020 | filing | A | 2026-09-01 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001090872.json | Diluted EPS 3.55 for period ending 2026-07-31 (filed 2026-09-01) |
| S021 | filing | ABNB | 2026-11-28 | unavailable | https://data.sec.gov/api/xbrl/companyfacts/CIK0001559720.json |  |
| S022 | filing | ABT | 2026-11-16 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000001800&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-16 (accession 0001104659-26-127273); 10-Q filed 2026-11-04 (accession 0001628280-26-070154); 8-K filed 2026-10-21 (accession 0001104659-26-117587) |
| S023 | stock | ABNB | 2026-11-28 | ok | https://finance.yahoo.com/quote/ABNB | Trailing P/E: 32.281082; Forward P/E: 28.1738; Forward EPS: 6.3591; Price: 179.16; Market price: 179.16; Market cap: 106912333824; Sector: Consumer Cyclical; Trailing Eps: 5.55; Revenue Growth: 0.189; Earnings Growth: 0.427; Gross Margin: 0.83119005; Operating Margin: 0.22493; Profit Margin: 0.23017; Return On Equity: 0.35788; Total Revenue: 13932999680; Market Cap: 106912333824; Consensus EPS FY+1: 6.39231; growth: 0.1454 |
| S024 | filing | ACGL | 2026-11-05 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000947484&type=10-Q&dateb=&owner=include&count=10 | 8-K filed 2026-11-05 (accession 0000947484-26-000159); 10-Q filed 2026-11-04 (accession 0000947484-26-000152); 8-K filed 2026-10-30 (accession 0000947484-26-000140) |
| S025 | news | ABT | Wed, 25 Nov 2026 13:00:02 GMT | ok | https://news.google.com/rss/search?q=ABT+Abbott+Laboratories+stock&hl=en-US&gl=US&ceid=US:en | Here is What to Know Beyond Why Abbott Laboratories (ABT) is a Trending Stock - Yahoo Finance — Yahoo Finance (Wed, 25 Nov 2026 13:00:02 GMT); Abbott Laboratories vs. Intuitive Surgical: Which Healthcare Stock Is a Better Buy for 2027? - The Motley Fool — The Motley Fool (Tue, 24 Nov 2026 18:00:02 GMT); Abbott Laboratories Stock (ABT) Moved Up by 3.48% on Nov 25: Drivers Behind the Movement - TradingKey — TradingKey (Wed, 25 Nov 2026 18:15:27 GMT) |
| S026 | news | ABNB | Sat, 28 Nov 2026 18:40:02 GMT | ok | https://news.google.com/rss/search?q=ABNB+Airbnb+stock&hl=en-US&gl=US&ceid=US:en | Airbnb vs. Chewy: Which Consumer Stock Is a Better Buy for 2027? - The Motley Fool — The Motley Fool (Sat, 28 Nov 2026 18:40:02 GMT); Airbnb (NASDAQ:ABNB) Clears Minervini’s Trend Template With High Growth Momentum - ChartMill — ChartMill (Thu, 26 Nov 2026 09:10:41 GMT); Airbnb (ABNB) Stock Could Be 47% Undervalued Following Hotel Growth Push - Yahoo Finance — Yahoo Finance (Sat, 21 Nov 2026 12:14:12 GMT) |
| S027 | stock | ABT | 2026-11-28 | ok | https://finance.yahoo.com/quote/ABT | Trailing P/E: 40.324627; Forward P/E: 18.22336; Forward EPS: 5.9303; Price: 108.07; Market price: 108.07; Market cap: 187170930688; Sector: Healthcare; Trailing Eps: 2.68; Revenue Growth: 0.145; Earnings Growth: -0.436; Gross Margin: 0.57171; Operating Margin: 0.15648; Profit Margin: 0.09747; Return On Equity: 0.09137999; Total Revenue: 48228999168; Market Cap: 187170930688; Consensus EPS FY+1: 5.9303; growth: 0.0748 |
| S028 | filing | ACN | 2026-10-16 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001467373&type=10-Q&dateb=&owner=include&count=10 | 10-K filed 2026-10-16 (accession 0001467373-26-000049); 8-K filed 2026-10-14 (accession 0001467373-26-000042); 8-K filed 2026-10-01 (accession 0001467373-26-000037) |
| S029 | news | ACGL | Wed, 25 Nov 2026 15:14:49 GMT | ok | https://news.google.com/rss/search?q=ACGL+Arch+Capital+Group+stock&hl=en-US&gl=US&ceid=US:en | Arch Capital Group Ltd. (ACGL) Stock Price, News, Quote & History - Yahoo! Finance Canada — Yahoo! Finance Canada (Wed, 25 Nov 2026 15:14:49 GMT); Arch Capital Group (ACGL) Maintains Margin Strength Despite Softer Top-Line Growth - Yahoo Finance — Yahoo Finance (Tue, 24 Nov 2026 15:58:39 GMT); Bamco Inc. NY Sells 1,568,667 Shares of Arch Capital Group Ltd. $ACGL - MarketBeat — MarketBeat (Sat, 28 Nov 2026 08:33:57 GMT) |
| S030 | stock | ACGL | 2026-11-28 | ok | https://finance.yahoo.com/quote/ACGL | Trailing P/E: 9.021259; Forward P/E: 11.055586; Forward EPS: 9.97957; Price: 110.33; Market price: 110.33; Market cap: 35915210752; Sector: Financial Services; Trailing Eps: 12.23; Revenue Growth: -0.089; Earnings Growth: -0.157; Gross Margin: 0.3764; Operating Margin: 0.27096; Profit Margin: 0.23309; Return On Equity: 0.18741; Total Revenue: 18777999360; Market Cap: 35915210752; Consensus EPS FY+1: 9.97957; growth: -0.024500001 |
| S031 | filing | ABT | 2026-11-04 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000001800.json | Diluted EPS 1.67 for period ending 2026-09-30 (filed 2026-11-04) |
| S032 | filing | ADBE | 2026-09-22 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000796343&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-09-22 (accession 0000796343-26-000156); 8-K filed 2026-09-10 (accession 0000796343-26-000147); 8-K filed 2026-09-08 (accession 0000796343-26-000144) |
| S033 | filing | ACGL | 2026-11-04 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0000947484.json | Diluted EPS 8.89 for period ending 2026-09-30 (filed 2026-11-04) |
| S034 | news | ACN | Sat, 28 Nov 2026 07:09:54 GMT | ok | https://news.google.com/rss/search?q=ACN+Accenture+stock&hl=en-US&gl=US&ceid=US:en | 5 Green Days In A Row: Accenture Stock Is Up 11% - Trefis — Trefis (Sat, 28 Nov 2026 07:09:54 GMT); Accenture vs. Intuit: Which Technology Stock Is a Better Buy for 2027? - The Motley Fool — The Motley Fool (Sat, 28 Nov 2026 00:46:00 GMT); Is Wall Street Bullish or Bearish on Accenture Stock? - Yahoo Finance — Yahoo Finance (Thu, 12 Nov 2026 08:00:00 GMT) |
| S035 | stock | ACN | 2026-11-28 | ok | https://finance.yahoo.com/quote/ACN | Trailing P/E: 17.730204; Forward P/E: 15.196319; Forward EPS: 15.91438; Price: 241.84; Market price: 241.84; Market cap: 142863941632; Sector: Technology; Trailing Eps: 13.64; Revenue Growth: 0.062; Earnings Growth: 0.464; Gross Margin: 0.3205; Operating Margin: 0.16419001; Profit Margin: 0.11279; Return On Equity: 0.26025; Total Revenue: 74183442432; Market Cap: 142863941632; Consensus EPS FY+1: 15.91438; growth: 0.0844 |
| S036 | filing | ACN | 2026-10-16 | ok | https://data.sec.gov/api/xbrl/companyfacts/CIK0001467373.json | Diluted EPS 13.56 for period ending 2026-08-31 (filed 2026-10-16) |
| S037 | filing | ADI | 2026-11-24 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000006281&type=10-Q&dateb=&owner=include&count=10 | 10-K filed 2026-11-24 (accession 0000006281-26-000089); 8-K filed 2026-11-24 (accession 0000006281-26-000087); 8-K filed 2026-09-17 (accession 0001193125-26-394361) |
| S038 | news | ADBE | Sat, 28 Nov 2026 06:12:03 GMT | ok | https://news.google.com/rss/search?q=ADBE+Adobe+Inc.+stock&hl=en-US&gl=US&ceid=US:en | Adobe: The AI Threat Is Real, But So Is The Bargain - Seeking Alpha — Seeking Alpha (Sat, 28 Nov 2026 06:12:03 GMT); Adobe Systems (ADBE) Stock Moves -2.00%: What You Should Know - Yahoo Finance — Yahoo Finance (Thu, 19 Nov 2026 08:00:00 GMT); Why Is Adobe Stock Trading Higher on Tuesday? - Benzinga — Benzinga (Tue, 24 Nov 2026 17:54:20 GMT) |
| S039 | stock | ADBE | 2026-11-28 | ok | https://finance.yahoo.com/quote/ADBE | Trailing P/E: 13.000554; Forward P/E: 8.566732; Forward EPS: 27.40718; Price: 234.79; Market price: 234.79; Market cap: 91380269056; Sector: Technology; Trailing Eps: 18.06; Revenue Growth: 0.129; Earnings Growth: 0.105; Gross Margin: 0.89252996; Operating Margin: 0.36323002; Profit Margin: 0.28048; Return On Equity: 0.61902; Total Revenue: 25969999872; Market Cap: 91380269056; Consensus EPS FY+1: 27.40718; growth: 0.1201 |
| S040 | filing | ADM | 2026-11-03 | ok | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000007084&type=10-Q&dateb=&owner=include&count=10 | 10-Q filed 2026-11-03 (accession 0000007084-26-000057); 8-K filed 2026-11-03 (accession 0000007084-26-000054); 8-K filed 2026-08-12 (accession 0001193125-26-345800) |

## 來源

- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFF&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLH0A0HYM2&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLC0A0CM&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCSL&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=PAYEMS&cosd=2026-01-01 ()
- : https://fred.stlouisfed.org/graph/fredgraph.csv?id=T10Y2Y&cosd=2026-01-01 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001090872&type=10-Q&dateb=&owner=include&count=10 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001551152&type=10-Q&dateb=&owner=include&count=10 ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000320193&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=A+Agilent+Technologies+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=AAPL+Apple+Inc.+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/A ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001559720&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=ABBV+AbbVie+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ABBV ()
- : https://finance.yahoo.com/quote/AAPL ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001551152.json ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000320193.json ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001090872.json ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000001800&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/ABNB ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000947484&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=ABT+Abbott+Laboratories+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=ABNB+Airbnb+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ABT ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001467373&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=ACGL+Arch+Capital+Group+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ACGL ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000001800.json ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000796343&type=10-Q&dateb=&owner=include&count=10 ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000947484.json ()
- : https://news.google.com/rss/search?q=ACN+Accenture+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ACN ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0001467373.json ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000006281&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=ADBE+Adobe+Inc.+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ADBE ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000007084&type=10-Q&dateb=&owner=include&count=10 ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000796343.json ()
- : https://news.google.com/rss/search?q=ADM+Archer+Daniels+Midland+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ADM ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000008670&type=10-Q&dateb=&owner=include&count=10 ()
- : https://finance.yahoo.com/quote/ADI ()
- : https://news.google.com/rss/search?q=ADI+Analog+Devices+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000006281.json ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000007084.json ()
- : https://finance.yahoo.com/quote/ADP ()
- : https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000769397&type=10-Q&dateb=&owner=include&count=10 ()
- : https://news.google.com/rss/search?q=ADP+Automatic+Data+Processing+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/ADSK ()
- : https://news.google.com/rss/search?q=ADSK+Autodesk+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000008670.json ()
- : https://finance.yahoo.com/quote/XLV ()
- : https://finance.yahoo.com/quote/XLP ()
- : https://news.google.com/rss/search?q=XLV+Health+Care+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLY ()
- : https://data.sec.gov/api/xbrl/companyfacts/CIK0000769397.json ()
- : https://news.google.com/rss/search?q=XLY+Consumer+Discretionary+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLP+Consumer+Staples+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLRE+Real+Estate+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLRE ()
- : https://news.google.com/rss/search?q=XLU+Utilities+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLF ()
- : https://finance.yahoo.com/quote/XLU ()
- : https://news.google.com/rss/search?q=XLF+Financials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLB+Materials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLI ()
- : https://finance.yahoo.com/quote/XLB ()
- : https://news.google.com/rss/search?q=XLI+Industrials+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://news.google.com/rss/search?q=XLK+Information+Technology+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLC ()
- : https://news.google.com/rss/search?q=XLC+Communication+Services+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
- : https://finance.yahoo.com/quote/XLK ()
- : https://finance.yahoo.com/quote/XLE ()
- : https://news.google.com/rss/search?q=XLE+Energy+sector+ETF+stock&hl=en-US&gl=US&ceid=US:en ()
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
