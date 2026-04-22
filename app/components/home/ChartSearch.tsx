"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

interface CoinSearchResult {
  id: string;
  name: string;
  symbol: string;
  thumb: string;
  market_cap_rank: number | null;
}

interface ChartSearchProps {
  onSelectCoin: (
    coinId: string,
    coinName: string,
    coinImage: string,
    coinSymbol: string
  ) => void;
}

const ChartSearch = ({ onSelectCoin }: ChartSearchProps) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CoinSearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchCoins = async (q: string) => {
    if (!q.trim()) {
      setResults([]);
      setIsOpen(false);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(q)}`,
        {
          headers: {
            "x-cg-demo-api-key": process.env.NEXT_PUBLIC_COINGECKO_API ?? "",
          },
        }
      );
      const data = await res.json();
      setResults(data.coins?.slice(0, 8) ?? []);
      setIsOpen(true);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => searchCoins(val), 400);
  };

  const handleSelect = (coin: CoinSearchResult) => {
    onSelectCoin(coin.id, coin.name, coin.thumb, coin.symbol);
    setQuery("");
    setResults([]);
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-sm">
      <div className="flex items-center gap-2 bg-[#1a2332] border border-white/10 rounded-xl px-4 py-2.5">
        <svg
          className="w-4 h-4 text-gray-400 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={query}
          onChange={handleInput}
          placeholder="Search coin... (BTC, ETH, SOL)"
          className="bg-transparent text-sm text-white placeholder-gray-500 outline-none w-full"
        />
        {loading && (
          <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin shrink-0" />
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-[#1a2332] border border-white/10 rounded-xl overflow-hidden z-50 shadow-2xl">
          {results.map((coin) => (
            <button
              key={coin.id}
              onClick={() => handleSelect(coin)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left"
            >
              <Image
                src={coin.thumb}
                alt={coin.name}
                width={28}
                height={28}
                className="rounded-full"
                unoptimized
              />
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-medium text-white truncate">
                  {coin.name}
                </span>
                <span className="text-xs text-gray-400 uppercase">
                  {coin.symbol}
                </span>
              </div>
              {coin.market_cap_rank && (
                <span className="ml-auto text-xs text-gray-500">
                  #{coin.market_cap_rank}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChartSearch;