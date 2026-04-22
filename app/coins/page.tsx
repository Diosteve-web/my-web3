import Image from "next/image";
import Link from "next/link";
import { fetcher } from "@/lib/coingecko.action";
import { formatCurrency, formatPercentage, trendingClasses } from "@/lib/utils";
import Header from "@/app/components/Header";

export const metadata = { title: "All Coins — CryptoApp" };

const CoinsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) => {
  const { page: pageParam } = await searchParams;
  const page = Number(pageParam ?? 1);

  const coins = await fetcher<CoinMarketData[]>("/coins/markets", {
    vs_currency: "usd",
    order: "market_cap_desc",
    per_page: 50,
    page,
    price_change_percentage: "24h",
    sparkline: false,
    precision: "full",
  });

  return (
    <div className="min-h-screen text-white antialiased">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8 md:px-12 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">All Coins</h1>
          <p className="text-sm text-gray-400">Page {page}</p>
        </div>

        <div className="bg-[#1a2332] rounded-3xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5 text-gray-400 text-xs uppercase tracking-wider">
                  <th className="px-5 py-4 text-left w-8">#</th>
                  <th className="px-5 py-4 text-left">Name</th>
                  <th className="px-5 py-4 text-right">Price</th>
                  <th className="px-5 py-4 text-right">24h %</th>
                  <th className="px-5 py-4 text-right">Market Cap</th>
                  <th className="px-5 py-4 text-right">Volume 24h</th>
                </tr>
              </thead>
              <tbody>
                {coins.map((coin, i) => {
                  const change = coin.price_change_percentage_24h ?? 0;
                  const { textClass } = trendingClasses(change);
                  return (
                    <tr
                      key={coin.id}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="px-5 py-3 text-gray-500">
                        {(page - 1) * 50 + i + 1}
                      </td>
                      <td className="px-5 py-3">
                        <Link
                          href={`/coins/${coin.id}`}
                          className="flex items-center gap-3"
                        >
                          <Image
                            src={coin.image}
                            alt={coin.name}
                            width={32}
                            height={32}
                            className="rounded-full"
                            unoptimized
                          />
                          <div>
                            <p className="font-medium text-white">
                              {coin.name}
                            </p>
                            <p className="text-xs text-gray-400 uppercase">
                              {coin.symbol}
                            </p>
                          </div>
                        </Link>
                      </td>
                      <td className="px-5 py-3 text-right font-mono">
                        {formatCurrency(coin.current_price)}
                      </td>
                      <td className={`px-5 py-3 text-right font-semibold ${textClass}`}>
                        {change > 0 ? "▲" : "▼"}{" "}
                        {formatPercentage(Math.abs(change))}
                      </td>
                      <td className="px-5 py-3 text-right text-gray-300">
                        {formatCurrency(coin.market_cap, 0)}
                      </td>
                      <td className="px-5 py-3 text-right text-gray-300">
                        {formatCurrency(coin.total_volume, 0)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <Link
            href={`/coins?page=${Math.max(1, page - 1)}`}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              page <= 1
                ? "text-gray-600 pointer-events-none"
                : "bg-white/10 hover:bg-white/20 text-white"
            }`}
          >
            ← Previous
          </Link>
          <span className="text-sm text-gray-400">Page {page}</span>
          <Link
            href={`/coins?page=${page + 1}`}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            Next →
          </Link>
        </div>
      </main>
    </div>
  );
};

export default CoinsPage;