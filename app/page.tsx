import { Suspense } from "react";
import Header from "@/app/components/Header";
import CoinOverview from "@/app/components/home/Coinoview";
import TrendingCoins from "@/app/components/home/trending";

const CoinOverviewSkeleton = () => (
  <div className="bg-[#1C2020] p-6 rounded-3xl h-24 animate-pulse" />
);

const TrendingCoinsSkeleton = () => (
  <div className="space-y-3">
    {Array.from({ length: 10 }).map((_, i) => (
      <div key={i} className="h-12 bg-[#1C2020] rounded-lg animate-pulse" />
    ))}
  </div>
);

const Page = () => {
  return (
    <div className="min-h-screen bg-[#0E1111] text-white antialiased">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8 md:px-12 space-y-8">

        {/* Top row — coin overview + trending side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left: coin overview takes 2/3 */}
          <div className="lg:col-span-2 space-y-6">
            <Suspense fallback={<CoinOverviewSkeleton />}>
              <CoinOverview />
            </Suspense>
          </div>

          {/* Right: trending coins takes 1/3 */}
          <div className="bg-[#1C2020] rounded-3xl p-6">
            <h2 className="text-lg font-semibold mb-4">🔥 Trending Coins</h2>
            <Suspense fallback={<TrendingCoinsSkeleton />}>
              <TrendingCoins />
            </Suspense>
          </div>

        </div>

        {/* Categories */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Categories</h2>
          <div className="text-gray-500 text-sm italic">Coming soon...</div>
        </section>

      </main>
    </div>
  );
};

export default Page;