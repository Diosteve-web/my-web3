import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { fetcher } from "@/lib/coingecko.action";
import { formatCurrency, formatPercentage, trendingClasses } from "@/lib/utils";
import Header from "@/app/components/Header";
import ChartSectionClient from "@/app/components/home/ChartSectionClient";

interface Props {
  params: Promise<{ id: string }>;
}

async function getCoinData(id: string) {
  const [coin, ohlc] = await Promise.all([
    fetcher<CoinDetailsData>(`/coins/${id}`, {
      localization: false,
      tickers: false,
      community_data: false,
      developer_data: false,
    }),
    fetcher<OHLCData[]>(`/coins/${id}/ohlc`, {
      vs_currency: "usd",
      days: 7,
      precision: "full",
    }).catch(() => [] as OHLCData[]),
  ]);
  return { coin, ohlc };
}

const CoinDetailPage = async ({ params }: Props) => {
  const { id } = await params;
  const { coin, ohlc } = await getCoinData(id);

  const change24h =
    coin.market_data.price_change_percentage_24h_in_currency?.usd ?? 0;
  const { textClass } = trendingClasses(change24h);

  return (
    <div className="min-h-screen text-white antialiased">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8 md:px-12 space-y-8">

        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          ← Back to Home
        </Link>

        {/* Coin header */}
        <div className="flex flex-wrap items-center gap-4">
          <Image
            src={coin.image.large}
            alt={coin.name}
            width={56}
            height={56}
            className="rounded-full"
            unoptimized
          />
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold">{coin.name}</h1>
              <span className="text-gray-400 text-lg uppercase">
                {coin.symbol}
              </span>
              {coin.market_cap_rank && (
                <span className="bg-white/10 text-gray-300 text-xs px-2 py-1 rounded-full">
                  #{coin.market_cap_rank}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 mt-1">
              <p className="text-2xl font-bold">
                {formatCurrency(coin.market_data.current_price.usd)}
              </p>
              <span className={`text-sm font-semibold ${textClass}`}>
                {change24h > 0 ? "▲" : "▼"}{" "}
                {formatPercentage(Math.abs(change24h))} (24h)
              </span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <ChartSectionClient
          defaultCoinId={id}
          defaultCoinName={coin.name}
          defaultCoinSymbol={coin.symbol}
          defaultCoinImage={coin.image.large}
          defaultPrice={coin.market_data.current_price.usd}
          initialData={ohlc}
        />

        {/* Market stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              label: "Market Cap",
              value: formatCurrency(coin.market_data.market_cap.usd, 0),
            },
            {
              label: "24h Volume",
              value: formatCurrency(coin.market_data.total_volume.usd, 0),
            },
            {
              label: "30d Change",
              value: formatPercentage(
                coin.market_data.price_change_percentage_30d_in_currency?.usd
              ),
              colored: true,
              raw: coin.market_data.price_change_percentage_30d_in_currency?.usd,
            },
            {
              label: "24h Change $",
              value: formatCurrency(
                coin.market_data.price_change_24h_in_currency?.usd
              ),
              colored: true,
              raw: coin.market_data.price_change_24h_in_currency?.usd,
            },
          ].map(({ label, value, colored, raw }) => {
            const cls = colored && raw != null ? trendingClasses(raw).textClass : "text-white";
            return (
              <div
                key={label}
                className="bg-[#1a2332] rounded-2xl p-4 border border-white/5"
              >
                <p className="text-xs text-gray-400 mb-1">{label}</p>
                <p className={`text-lg font-bold ${cls}`}>{value}</p>
              </div>
            );
          })}
        </div>

        {/* Description */}
        {coin.description?.en && (
          <div className="bg-[#1a2332] rounded-2xl p-6 border border-white/5 space-y-3">
            <h2 className="text-lg font-semibold">About {coin.name}</h2>
            <p
              className="text-sm text-gray-400 leading-relaxed line-clamp-6"
              dangerouslySetInnerHTML={{
                __html: coin.description.en.split(". ").slice(0, 6).join(". "),
              }}
            />
          </div>
        )}

        {/* Links */}
        {coin.links?.homepage?.[0] && (
          <div className="flex flex-wrap gap-3">
            <a
              href={coin.links.homepage[0]}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors"
            >
              🌐 Website
            </a>
            {coin.links.subreddit_url && (
              <a
                href={coin.links.subreddit_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors"
              >
                Reddit
              </a>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default CoinDetailPage;