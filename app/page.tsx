import { Suspense } from "react";
import Header from "@/app/components/Header";
import CoinOverview from "@/app/components/home/Coinoview";
import TrendingCoins from "@/app/components/home/trending";
import Categories from "@/app/components/home/Categorties"

const CoinOverviewSkeleton = () => (
  <div className="bg-[#1C2020] p-6 rounded-3xl h-64 animate-pulse" />
);

const TrendingCoinsSkeleton = () => (
  <div className="space-y-3">
    {Array.from({ length: 10 }).map((_, i) => (
      <div key={i} className="h-12 bg-[#1a2332] rounded-lg animate-pulse" />
    ))}
  </div>
);

const CategoriesSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="h-28 bg-[#1a2332] rounded-2xl animate-pulse" />
    ))}
  </div>
);

export default function Page() {
  return (
    <div className="min-h-screen text-white antialiased">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8 md:px-12 space-y-10">

        {/* Top row: chart + trending */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Suspense fallback={<CoinOverviewSkeleton />}>
              <CoinOverview />
            </Suspense>
          </div>

          <div className="bg-[#1a2332] rounded-3xl p-5">
            <h2 className="text-lg font-semibold mb-4">🔥 Trending Coins</h2>
            <Suspense fallback={<TrendingCoinsSkeleton />}>
              <TrendingCoins />
            </Suspense>
          </div>
        </div>

        {/* Categories */}
        <Suspense fallback={<CategoriesSkeleton />}>
          <Categories />
        </Suspense>

      </main>
    </div>
  );
}