/* AEGIS Markets Phase 2D — interactive chart data shaping and rendering.
 *
 * Classic (non-module) script: it attaches a single `AegisMarketChart` namespace
 * to globalThis so it loads before the `investor.js` ES module on GitHub Pages
 * without a build step, and it can also be required from Node tests.
 *
 * Pure helpers (movingAverage, shapeHistory, shapeStaticPoints, tooltipRows,
 * legendRows, buildHistoryUrl, timeKey) do no DOM work. createMarketChart is the
 * only browser-side entry point and expects vendored TradingView
 * lightweight-charts (Apache-2.0, assets/vendor/lightweight-charts.standalone.production.js).
 */
(function (global) {
  "use strict";

  var HISTORY_SCHEMA = "aegis-universe-markets-history-v1";
  var MA_PERIODS = Object.freeze([20, 50, 100, 200]);
  var HISTORY_WINDOWS = Object.freeze(["1y", "2y", "3y", "5y", "max"]);
  var MA_COLORS = Object.freeze({ 20: "#f59e0b", 50: "#a78bfa", 100: "#f472b6", 200: "#34d399" });
  var EQUITY_TICKER_PATTERN = /^[A-Z][A-Z0-9.-]{0,11}$/;
  var DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

  function toNumber(value) {
    if (typeof value === "number") return Number.isFinite(value) ? value : null;
    if (typeof value === "string" && value.trim() !== "") {
      var parsed = Number(value);
      return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
  }

  function isIsoDate(value) {
    return typeof value === "string" && DATE_PATTERN.test(value) && Number.isFinite(Date.parse(value + "T00:00:00Z"));
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function decimalsFor(values) {
    var max = 0;
    for (var i = 0; i < values.length; i += 1) {
      var value = values[i];
      if (!Number.isFinite(value)) continue;
      max = Math.max(max, Math.abs(value));
    }
    return max < 10 ? 4 : 2;
  }

  function formatValue(value, decimals) {
    if (!Number.isFinite(value)) return "n/a";
    var digits = decimals == null ? (Math.abs(value) < 10 ? 4 : 2) : decimals;
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(value);
  }

  function formatVolume(value) {
    if (!Number.isFinite(value)) return "n/a";
    return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 }).format(value);
  }

  /* Simple moving average. Only emits a value when the full `period` window
   * exists and every value in the window is finite — partial windows stay null
   * so a short history can never silently draw a "wrong" MA. */
  function movingAverage(values, period) {
    var window = Number(period);
    var list = Array.isArray(values) ? values : [];
    var out = new Array(list.length).fill(null);
    if (!Number.isInteger(window) || window < 1) return out;
    var sum = 0;
    var valid = 0;
    for (var i = 0; i < list.length; i += 1) {
      var value = list[i];
      var finite = typeof value === "number" && Number.isFinite(value);
      if (finite) { sum += value; valid += 1; }
      if (i >= window) {
        var drop = list[i - window];
        if (typeof drop === "number" && Number.isFinite(drop)) { sum -= drop; valid -= 1; }
      }
      if (i >= window - 1 && valid === window) out[i] = sum / window;
    }
    return out;
  }

  function finalizeShaped(meta, kind, dates, closes, extra) {
    var candles = extra && extra.candles ? extra.candles : [];
    var line = extra && extra.line ? extra.line : [];
    var volumes = extra && extra.volumes ? extra.volumes : dates.map(function () { return null; });
    var ma = {};
    var maAvailable = {};
    var maSufficient = {};
    for (var i = 0; i < MA_PERIODS.length; i += 1) {
      var period = MA_PERIODS[i];
      ma[period] = movingAverage(closes, period);
      var usable = ma[period].filter(function (value) { return value !== null; });
      maSufficient[period] = closes.length >= period;
      maAvailable[period] = usable.length > 0;
    }
    return {
      kind: kind,
      symbol: meta.symbol || "",
      name: meta.name || meta.symbol || "",
      group: meta.group || "",
      unit: meta.unit || "",
      window: meta.window || "max",
      windowStart: meta.windowStart == null ? null : meta.windowStart,
      truncated: Boolean(meta.truncated),
      notes: Array.isArray(meta.notes) ? meta.notes.slice() : [],
      provenance: meta.provenance || "",
      source: meta.source && typeof meta.source === "object" ? meta.source : null,
      range: { start: dates[0], end: dates[dates.length - 1], count: dates.length },
      dates: dates,
      closes: closes,
      candles: candles,
      line: line,
      volumes: volumes,
      hasVolume: volumes.some(function (value) { return Number.isFinite(value) && value > 0; }),
      ma: ma,
      maAvailable: maAvailable,
      maSufficient: maSufficient
    };
  }

  /* Shape a gateway `aegis-universe-markets-history-v1` payload. OHLCV rows
   * (open/high/low/close all numeric) become candlesticks + volume bars; a
   * close-only or `kind: "line"` payload becomes a line series. Rows with no
   * usable numeric value are dropped, never zero-filled. */
  function shapeHistory(payload) {
    if (!payload || payload.schema !== HISTORY_SCHEMA || !Array.isArray(payload.points)) {
      throw new Error("Unsupported history payload");
    }
    var byDate = new Map();
    for (var i = 0; i < payload.points.length; i += 1) {
      var point = payload.points[i];
      if (!point || !isIsoDate(point.date)) continue;
      byDate.set(point.date, point); // a later duplicate row supersedes an earlier one
    }
    var dates = Array.from(byDate.keys()).sort();
    var meta = {
      symbol: payload.symbol, name: payload.name, group: payload.group, unit: payload.unit,
      window: payload.window, windowStart: payload.windowStart, truncated: payload.truncated,
      notes: payload.notes, provenance: payload.provenance, source: payload.source
    };
    var requested = payload.kind === "ohlcv" ? "ohlcv" : "line";
    if (requested === "ohlcv") {
      var candles = [];
      for (var c = 0; c < dates.length; c += 1) {
        var row = byDate.get(dates[c]);
        var open = toNumber(row.open), high = toNumber(row.high), low = toNumber(row.low), close = toNumber(row.close);
        if (open === null || high === null || low === null || close === null) continue;
        candles.push({
          time: dates[c], open: open, high: high, low: low, close: close,
          volume: toNumber(row.volume)
        });
      }
      if (candles.length) {
        return finalizeShaped(meta, "ohlcv", candles.map(function (bar) { return bar.time; }),
          candles.map(function (bar) { return bar.close; }),
          {
            candles: candles.map(function (bar) {
              return { time: bar.time, open: bar.open, high: bar.high, low: bar.low, close: bar.close };
            }),
            volumes: candles.map(function (bar) { return bar.volume; })
          });
      }
    }
    var line = [];
    for (var l = 0; l < dates.length; l += 1) {
      var item = byDate.get(dates[l]);
      var value = toNumber(item.value != null ? item.value : item.close);
      if (value === null) continue;
      line.push({ time: dates[l], value: value });
    }
    if (!line.length) throw new Error("No usable observations in history payload");
    return finalizeShaped(meta, "line", line.map(function (entry) { return entry.time; }),
      line.map(function (entry) { return entry.value; }), { line: line });
  }

  /* Shape the published static snapshot's `[[date, value], ...]` close history
   * into the same line structure used for gateway responses. */
  function shapeStaticPoints(meta, points) {
    var byDate = new Map();
    for (var i = 0; i < (Array.isArray(points) ? points.length : 0); i += 1) {
      var pair = points[i];
      if (!Array.isArray(pair) || pair.length < 2 || !isIsoDate(pair[0])) continue;
      var value = toNumber(pair[1]);
      if (value === null) continue;
      byDate.set(pair[0], value);
    }
    var dates = Array.from(byDate.keys()).sort();
    if (!dates.length) throw new Error("No usable static observations");
    var line = dates.map(function (date) { return { time: date, value: byDate.get(date) }; });
    return finalizeShaped(meta || {}, "line", dates, line.map(function (entry) { return entry.value; }), { line: line });
  }

  function normalizePeriods(activePeriods) {
    var list = Array.isArray(activePeriods) ? activePeriods : Array.from(activePeriods || []);
    return MA_PERIODS.filter(function (period) { return list.map(Number).indexOf(period) !== -1; });
  }

  /* Tooltip content: Date, O/H/L/C, Vol and the active MAs for OHLCV; Date,
   * value and the active MAs for line series. A missing MA at that bar is the
   * literal string "n/a". */
  function tooltipRows(shaped, index, activePeriods) {
    if (!shaped || !Array.isArray(shaped.dates) || index < 0 || index >= shaped.dates.length) return [];
    var rows = [["Date", shaped.dates[index]]];
    if (shaped.kind === "ohlcv") {
      var bar = shaped.candles[index];
      if (bar) {
        rows.push(["Open", formatValue(bar.open)]);
        rows.push(["High", formatValue(bar.high)]);
        rows.push(["Low", formatValue(bar.low)]);
        rows.push(["Close", formatValue(bar.close)]);
      }
      var volume = shaped.volumes[index];
      rows.push(["Volume", Number.isFinite(volume) ? formatVolume(volume) : "n/a"]);
    } else {
      rows.push(["Value", formatValue(shaped.closes[index])]);
    }
    var periods = normalizePeriods(activePeriods);
    for (var i = 0; i < periods.length; i += 1) {
      var period = periods[i];
      var value = shaped.ma[period] ? shaped.ma[period][index] : null;
      rows.push(["MA" + period, value === null || value === undefined ? "n/a" : formatValue(value)]);
    }
    return rows;
  }

  /* The legend shows the hovered bar (or the latest bar) in one line and always
   * names every active MA, marking insufficient lookback as n/a. */
  function legendText(shaped, index, activePeriods) {
    if (!shaped || !Array.isArray(shaped.dates) || index < 0 || index >= shaped.dates.length) return "";
    var parts = [shaped.dates[index]];
    if (shaped.kind === "ohlcv") {
      var bar = shaped.candles[index];
      if (bar) {
        parts.push("O " + formatValue(bar.open));
        parts.push("H " + formatValue(bar.high));
        parts.push("L " + formatValue(bar.low));
        parts.push("C " + formatValue(bar.close));
      }
      parts.push("V " + (Number.isFinite(shaped.volumes[index]) ? formatVolume(shaped.volumes[index]) : "n/a"));
    } else {
      parts.push("Value " + formatValue(shaped.closes[index]));
    }
    var periods = normalizePeriods(activePeriods);
    for (var i = 0; i < periods.length; i += 1) {
      var period = periods[i];
      var value = shaped.ma[period] ? shaped.ma[period][index] : null;
      parts.push("MA" + period + " " + (value === null || value === undefined ? "n/a" : formatValue(value)));
    }
    return parts.join(" · ");
  }

  /* Request enough lookback for MA200 by default (`max`). */
  function buildHistoryUrl(base, symbol, window) {
    var origin = String(base || "").replace(/\/+$/, "");
    if (!origin) throw new Error("History gateway base URL is not configured");
    var clean = String(symbol || "").trim();
    if (!clean) throw new Error("Symbol is required");
    var requested = window == null || window === "" ? "max" : String(window);
    if (HISTORY_WINDOWS.indexOf(requested) === -1) throw new Error("Unsupported history window: " + requested);
    return origin + "?symbol=" + encodeURIComponent(clean) + "&window=" + encodeURIComponent(requested);
  }

  /* Company equity history uses the gateway's `/equities-history` route which
   * takes a strict uppercase ticker instead of a markets-history symbol. */
  function buildEquityHistoryUrl(base, ticker, window) {
    var origin = String(base || "").replace(/\/+$/, "");
    if (!origin) throw new Error("Equity history gateway base URL is not configured");
    var clean = String(ticker || "").trim();
    if (!EQUITY_TICKER_PATTERN.test(clean)) throw new Error("A valid uppercase ticker is required");
    var requested = window == null || window === "" ? "max" : String(window);
    if (HISTORY_WINDOWS.indexOf(requested) === -1) throw new Error("Unsupported history window: " + requested);
    return origin + "?ticker=" + encodeURIComponent(clean) + "&window=" + encodeURIComponent(requested);
  }

  function gatewaySourceLabel(header) {
    if (header === "cache") return "Gateway cache";
    if (header === "stale-cache") return "Gateway stale cache";
    return "Live gateway";
  }

  /* Gateway-first history fetch with an explicit static fallback builder.
   * `loadStatic` is async and returns a shaped object or throws; when both
   * paths fail the original gateway error is rethrown with a stable code. */
  async function fetchMarketHistory(options) {
    var fetchImpl = options.fetchImpl || global.fetch;
    var url = buildHistoryUrl(options.gatewayBase, options.symbol, options.window);
    var timeoutMs = options.timeoutMs == null ? 8000 : options.timeoutMs;
    var signal = typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(timeoutMs) : undefined;
    var gatewayError = null;
    try {
      var response = await fetchImpl(url, { cache: "no-store", signal: signal });
      if (!response.ok) {
        var code = "";
        try { code = (await response.json()).error || ""; } catch (_) { code = ""; }
        gatewayError = new Error(code || ("HTTP " + response.status));
        gatewayError.status = response.status;
        gatewayError.code = code;
      } else {
        var body = await response.json();
        var header = typeof response.headers?.get === "function" ? response.headers.get("x-markets-source") : null;
        return {
          shaped: shapeHistory(body),
          sourceLabel: gatewaySourceLabel(header),
          origin: "gateway",
          fallbackReason: ""
        };
      }
    } catch (error) {
      gatewayError = gatewayError || error;
    }
    if (typeof options.loadStatic === "function") {
      try {
        var shaped = await options.loadStatic();
        return {
          shaped: shaped,
          sourceLabel: "Static snapshot",
          origin: "static",
          fallbackReason: gatewayError && gatewayError.message ? gatewayError.message : "gateway unavailable"
        };
      } catch (staticError) {
        // fall through to the gateway error
      }
    }
    throw gatewayError || new Error("market_history_unavailable");
  }

  /* Company history fetch: same gateway headers/shaping as markets history,
   * with no static snapshot fallback (company bars are never published in the
   * static snapshot, so failures surface honestly instead of fabricating). */
  async function fetchEquityHistory(options) {
    var fetchImpl = options.fetchImpl || global.fetch;
    var url = buildEquityHistoryUrl(options.gatewayBase, options.ticker, options.window);
    var timeoutMs = options.timeoutMs == null ? 8000 : options.timeoutMs;
    var signal = typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(timeoutMs) : undefined;
    var response = await fetchImpl(url, { cache: "no-store", signal: signal });
    if (!response.ok) {
      var code = "";
      try { code = (await response.json()).error || ""; } catch (_) { code = ""; }
      var error = new Error(code || ("HTTP " + response.status));
      error.status = response.status;
      error.code = code;
      throw error;
    }
    var body = await response.json();
    var header = typeof response.headers?.get === "function" ? response.headers.get("x-markets-source") : null;
    return {
      shaped: shapeHistory(body),
      sourceLabel: gatewaySourceLabel(header),
      origin: "gateway"
    };
  }

  /* Normalises lightweight-charts time values (ISO string, BusinessDay object
   * or UTCTimestamp seconds) to a YYYY-MM-DD key. */
  function timeKey(time) {
    if (time == null) return "";
    if (typeof time === "string") return time.slice(0, 10);
    if (typeof time === "object") {
      if ("year" in time && "month" in time && "day" in time) {
        return String(time.year) + "-" + String(time.month).padStart(2, "0") + "-" + String(time.day).padStart(2, "0");
      }
      return "";
    }
    if (typeof time === "number" && Number.isFinite(time)) {
      return new Date(time * 1000).toISOString().slice(0, 10);
    }
    return "";
  }

  /* Browser-side chart controller. Requires the vendored lightweight-charts
   * global. Keeps one chart instance so toggling MAs does not reset zoom/pan. */
  function createMarketChart(plot, options) {
    options = options || {};
    var lib = options.library || global.LightweightCharts;
    if (!lib || typeof lib.createChart !== "function") throw new Error("lightweight-charts is not loaded");
    var shaped = options.shaped;
    if (!shaped || !shaped.dates || !shaped.dates.length) throw new Error("market chart data is missing");
    var activePeriods = normalizePeriods(options.activePeriods);
    var legend = options.legend || null;
    var precision = decimalsFor(shaped.closes);
    var minMove = precision === 4 ? 0.0001 : 0.01;
    var dark = {
      background: "#0b1220",
      text: "#9fb0c5",
      grid: "rgba(148,163,184,0.12)",
      border: "rgba(148,163,184,0.22)",
      up: "#22c55e",
      down: "#ef4444",
      line: "#38bdf8"
    };
    if (options.theme) Object.assign(dark, options.theme);

    var chart = lib.createChart(plot, {
      autoSize: true,
      layout: { background: { type: "solid", color: "transparent" }, textColor: dark.text, fontSize: 11 },
      grid: { vertLines: { color: dark.grid }, horzLines: { color: dark.grid } },
      rightPriceScale: { borderColor: dark.border, scaleMargins: { top: 0.08, bottom: shaped.hasVolume && shaped.kind === "ohlcv" ? 0.26 : 0.06 } },
      timeScale: { borderColor: dark.border, rightOffset: 4, fixLeftEdge: true, fixRightEdge: false },
      crosshair: { mode: lib.CrosshairMode ? lib.CrosshairMode.Normal : 0 },
      handleScroll: { mouseWheel: true, pressedMouseMove: true, horzTouchDrag: true, vertTouchDrag: false },
      handleScale: { mouseWheel: true, pinch: true, axisPressedMouseMove: true },
      localization: { priceFormatter: function (value) { return formatValue(value, precision); } }
    });

    var priceSeries;
    var volumeSeries = null;
    if (shaped.kind === "ohlcv") {
      priceSeries = chart.addCandlestickSeries({
        upColor: dark.up, downColor: dark.down, wickUpColor: dark.up, wickDownColor: dark.down,
        borderVisible: false, priceLineVisible: false,
        priceFormat: { type: "price", precision: precision, minMove: minMove }
      });
      priceSeries.setData(shaped.candles.map(function (bar) {
        return { time: bar.time, open: bar.open, high: bar.high, low: bar.low, close: bar.close };
      }));
      if (shaped.hasVolume) {
        volumeSeries = chart.addHistogramSeries({
          priceScaleId: "volume", priceFormat: { type: "volume" }, priceLineVisible: false,
          lastValueVisible: false, crosshairMarkerVisible: false
        });
        chart.priceScale("volume").applyOptions({ scaleMargins: { top: 0.82, bottom: 0 } });
        volumeSeries.setData(shaped.dates.map(function (date, index) {
          var value = shaped.volumes[index];
          if (!Number.isFinite(value) || value <= 0) return null;
          var bar = shaped.candles[index];
          var up = bar ? bar.close >= bar.open : true;
          return { time: date, value: value, color: up ? "rgba(34,197,94,0.45)" : "rgba(239,68,68,0.45)" };
        }).filter(Boolean));
      }
    } else {
      priceSeries = chart.addLineSeries({
        color: dark.line, lineWidth: 2, priceLineVisible: false, lastValueVisible: true,
        priceFormat: { type: "price", precision: precision, minMove: minMove }
      });
      priceSeries.setData(shaped.line.map(function (entry) { return { time: entry.time, value: entry.value }; }));
    }

    var maSeries = new Map();
    function ensureMaSeries(period) {
      if (maSeries.has(period)) return maSeries.get(period);
      var series = chart.addLineSeries({
        color: MA_COLORS[period] || "#94a3b8", lineWidth: 1, priceLineVisible: false,
        lastValueVisible: false, crosshairMarkerVisible: false, crosshairMarkerRadius: 0
      });
      var values = shaped.ma[period] || [];
      series.setData(shaped.dates.map(function (date, index) {
        var value = values[index];
        return value === null || value === undefined ? null : { time: date, value: value };
      }).filter(Boolean));
      maSeries.set(period, series);
      return series;
    }

    function setActiveMAs(periods) {
      activePeriods = normalizePeriods(periods);
      MA_PERIODS.forEach(function (period) {
        var active = activePeriods.indexOf(period) !== -1 && shaped.maAvailable[period];
        if (active) {
          ensureMaSeries(period).applyOptions({ visible: true });
        } else if (maSeries.has(period)) {
          maSeries.get(period).applyOptions({ visible: false });
        }
      });
      renderSummary(lastIndex);
    }

    var tooltip = options.tooltip || null;
    if (tooltip && tooltip.parentNode !== plot) plot.appendChild(tooltip);
    tooltip = tooltip || plot.querySelector("[data-chart-tooltip]") || null;
    if (!tooltip) {
      tooltip = plot.ownerDocument.createElement("div");
      tooltip.className = "market-chart-tooltip";
      tooltip.setAttribute("data-chart-tooltip", "");
      tooltip.hidden = true;
      plot.appendChild(tooltip);
    }

    var indexByDate = new Map(shaped.dates.map(function (date, index) { return [date, index]; }));
    var lastIndex = shaped.dates.length - 1;
    var hoveredIndex = null;

    function renderSummary(index) {
      if (!legend) return;
      legend.textContent = legendText(shaped, index, activePeriods);
    }

    function renderTooltip(index, point) {
      if (!tooltip) return;
      var rows = tooltipRows(shaped, index, activePeriods);
      tooltip.innerHTML = rows.map(function (row) {
        return '<div class="market-chart-tooltip-row"><span>' + escapeHtml(row[0]) + "</span><strong>" + escapeHtml(row[1]) + "</strong></div>";
      }).join("");
      tooltip.hidden = rows.length === 0;
      if (rows.length && point) {
        var width = plot.clientWidth || 320;
        var left = point.x + 16;
        if (left + 190 > width) left = Math.max(4, point.x - 200);
        tooltip.style.left = left + "px";
        tooltip.style.top = Math.max(4, point.y) + "px";
      }
    }

    chart.subscribeCrosshairMove(function (param) {
      var index = param && param.time ? indexByDate.get(timeKey(param.time)) : undefined;
      if (index === undefined) {
        hoveredIndex = null;
        if (tooltip) tooltip.hidden = true;
        renderSummary(lastIndex);
        return;
      }
      hoveredIndex = index;
      renderTooltip(index, param.point);
      renderSummary(index);
    });

    setActiveMAs(activePeriods);
    chart.timeScale().fitContent();
    renderSummary(lastIndex);

    return {
      chart: chart,
      setActiveMAs: function (periods) {
        setActiveMAs(periods);
        if (tooltip && hoveredIndex !== null) renderTooltip(hoveredIndex, null);
      },
      destroy: function () {
        chart.remove();
        if (tooltip && tooltip.parentNode) tooltip.parentNode.removeChild(tooltip);
      }
    };
  }

  var api = {
    HISTORY_SCHEMA: HISTORY_SCHEMA,
    HISTORY_WINDOWS: HISTORY_WINDOWS,
    MA_PERIODS: MA_PERIODS,
    MA_COLORS: MA_COLORS,
    movingAverage: movingAverage,
    shapeHistory: shapeHistory,
    shapeStaticPoints: shapeStaticPoints,
    tooltipRows: tooltipRows,
    legendText: legendText,
    buildHistoryUrl: buildHistoryUrl,
    buildEquityHistoryUrl: buildEquityHistoryUrl,
    fetchMarketHistory: fetchMarketHistory,
    fetchEquityHistory: fetchEquityHistory,
    timeKey: timeKey,
    formatValue: formatValue,
    formatVolume: formatVolume,
    createMarketChart: createMarketChart
  };

  if (typeof module === "object" && module.exports) module.exports = api;
  global.AegisMarketChart = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
