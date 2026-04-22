"use client";

import { useState } from "react";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
import ChartSearch from "./ChartSearch";
import Candleview from "@/app/components/Candleview" // ✅ correct import

interface ChartSectionClientProps {
  defaultCoinId: string;
  defaultCoinName: string;
  defaultCoinImage: string;
  defaultCoinSymbol: string;
  defaultPrice: number;
  initialData: OHLCData[];
}

const ChartSectionClient = ({
  defaultCoinId,
  defaultCoinName,
  defaultCoinImage,
  defaultCoinSymbol,
  defaultPrice,
  initialData,
}: ChartSectionClientProps) => {
  const [coinId, setCoinId] = useState(defaultCoinId);
  const [coinName, setCoinName] = useState(defaultCoinName);
  const [coinImage, setCoinImage] = useState(defaultCoinImage);
  const [coinSymbol, setCoinSymbol] = useState(defaultCoinSymbol);
  const [price, setPrice] = useState(defaultPrice);

  const handleSelectCoin = (
    id: string,
    name: string,
    image: string,
    symbol: string
  ) => {
    setCoinId(id);
    setCoinName(name);
    setCoinImage(image);
    setCoinSymbol(symbol);
    setPrice(0); // reset price until chart loads
  };

  return (
    <div className="bg-[#0b1116] rounded-3xl p-5 flex flex-col gap-4">
      {/* Header: coin info + search bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="border-2 border-white/10 rounded-full p-1.5">
            <Image
              src={coinImage}
              alt={coinName}
              width={36}
              height={36}
              className="rounded-full"
              unoptimized
            />
          </div>
          <div>
            <p className="text-xs text-gray-400">
              {coinName} / {coinSymbol.toUpperCase()}
            </p>
            <p className="text-2xl font-bold">
              {price > 0 ? formatCurrency(price) : "Loading..."}
            </p>
          </div>
        </div>

        <ChartSearch onSelectCoin={handleSelectCoin} />
      </div>

      {/* key={coinId} forces chart to fully remount when coin changes */}
      <Candleview
        key={coinId}
        coinId={coinId}
        initialData={initialData}
        onPriceUpdate={setPrice}
      />
    </div>
  );
};

export default ChartSectionClient;