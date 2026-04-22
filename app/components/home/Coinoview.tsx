import Image from "next/image";
import { fetcher } from "@/lib/coingecko.action";
import { formatCurrency } from "@/lib/utils";

const CoinOverview = async () => {
  const coin = await fetcher<CoinDetailsData>("/coins/bitcoin", {
    dex_pair_format: "symbol",
  });

  return (
    <section className="bg-[#1C2020] p-6 rounded-3xl flex items-center gap-5 shadow-inner">
      {/* Coin icon with ring */}
      <div className="flex-shrink-0">
        <div className="border-[3px] border-gray-700/50 rounded-full p-2.5">
          <Image
            src={coin.image.large}
            alt={coin.name}
            width={40}
            height={40}
            className="rounded-full"
          />
        </div>
      </div>

      {/* Price info */}
      <div className="flex flex-col gap-0.5">
        <p className="text-sm text-gray-400 font-medium">
          {coin.name} / {coin.symbol.toUpperCase()}
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight">
          {formatCurrency(coin.market_data.current_price.usd)}
        </h1>
      </div>
    </section>
  );
};

export default CoinOverview;