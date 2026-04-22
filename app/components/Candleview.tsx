"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  createChart,
  IChartApi,
  ISeriesApi,
  CandlestickSeries,
  AreaSeries,
} from "lightweight-charts";
import { PERIOD_BUTTONS, PERIOD_CONFIG, getChartConfig, getCandlestickConfig } from "@/constant";
import { convertOHLCData } from "@/lib/utils";

interface CandleviewProps {
  coinId: string;
  initialData: OHLCData[];
  onPriceUpdate?: (price: number) => void;
}

type ChartMode = "candlestick" | "area";

const Candleview = ({ coinId, initialData, onPriceUpdate }: CandleviewProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const areaRef = useRef<ISeriesApi<"Area"> | null>(null);

  const [period, setPeriod] = useState<Period>("daily");
  const [mode, setMode] = useState<ChartMode>("candlestick");
  const [loading, setLoading] = useState(false);

  // Build chart once on mount
  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, getChartConfig(360, true));
    chartRef.current = chart;

    const candle = chart.addSeries(CandlestickSeries, getCandlestickConfig());
    candleRef.current = candle;

    const area = chart.addSeries(AreaSeries, {
      lineColor: "#2962FF",
      topColor: "rgba(41,98,255,0.3)",
      bottomColor: "rgba(41,98,255,0.02)",
      lineWidth: 2,
    });
    areaRef.current = area;
    area.applyOptions({ visible: false });

    // Set initial data if available
    if (initialData.length > 0) {
      const converted = convertOHLCData(initialData);
      candle.setData(converted);
      area.setData(converted.map((d) => ({ time: d.time, value: d.close })));
      // Report latest price
      const last = converted[converted.length - 1];
      if (last && onPriceUpdate) onPriceUpdate(last.close);
      chart.timeScale().fitContent();
    }

    // Responsive resize
    const observer = new ResizeObserver(() => {
      if (containerRef.current) {
        chart.applyOptions({ width: containerRef.current.clientWidth });
      }
    });
    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      chart.remove();
    };
  }, []); // only once on mount

  // Fetch new OHLC data when coinId or period changes
  const fetchData = useCallback(async () => {
    if (!candleRef.current || !areaRef.current) return;
    setLoading(true);
    try {
      const { days } = PERIOD_CONFIG[period];
      const params = new URLSearchParams({
        vs_currency: "usd",
        days: String(days),
        precision: "full",
      });

      const res = await fetch(
        `https://api.coingecko.com/api/v3/coins/${coinId}/ohlc?${params}`,
        {
          headers: {
            "x-cg-demo-api-key": process.env.NEXT_PUBLIC_COINGECKO_API ?? "",
          },
        }
      );

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const raw: OHLCData[] = await res.json();
      const converted = convertOHLCData(raw);

      candleRef.current.setData(converted);
      areaRef.current.setData(
        converted.map((d) => ({ time: d.time, value: d.close }))
      );
      chartRef.current?.timeScale().fitContent();

      // Report latest price to parent
      const last = converted[converted.length - 1];
      if (last && onPriceUpdate) onPriceUpdate(last.close);
    } catch (e) {
      console.error("Chart fetch error:", e);
    } finally {
      setLoading(false);
    }
  }, [coinId, period]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Toggle candlestick / area
  const toggleMode = (newMode: ChartMode) => {
    setMode(newMode);
    candleRef.current?.applyOptions({ visible: newMode === "candlestick" });
    areaRef.current?.applyOptions({ visible: newMode === "area" });
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Mode toggle */}
        <div className="flex items-center gap-1 bg-[#1a2332] rounded-lg p-1">
          {(["candlestick", "area"] as ChartMode[]).map((m) => (
            <button
              key={m}
              onClick={() => toggleMode(m)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors capitalize ${
                mode === m
                  ? "bg-white/10 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Period buttons */}
        <div className="flex items-center gap-1">
          <span className="text-xs text-gray-500 mr-1">Period:</span>
          {PERIOD_BUTTONS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setPeriod(value)}
              disabled={loading}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                period === value
                  ? "bg-green-500/20 text-green-400 border border-green-500/30"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart container */}
      <div className="relative rounded-xl overflow-hidden">
        {loading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#0b1116]/70 rounded-xl">
            <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          </div>
        )}
        <div ref={containerRef} className="w-full" style={{ minHeight: 360 }} />
      </div>
    </div>
  );
};

export default Candleview;