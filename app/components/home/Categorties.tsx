import Image from "next/image";
import Link from "next/link";
import { fetcher } from "@/lib/coingecko.action";
import { formatCurrency, formatPercentage, trendingClasses } from "@/lib/utils";

const Categories = async () => {
  const categories = await fetcher<Category[]>(
    "/coins/categories",
    { order: "market_cap_desc" },
    300
  );

  const top = categories.slice(0, 12);

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">📂 Categories</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {top.map((cat) => {
          const { textClass } = trendingClasses(cat.market_cap_change_24h);
          return (
            <Link
              key={cat.name}
              href={`/categories/${encodeURIComponent(cat.name)}`}
              className="bg-[#1a2332] hover:bg-[#1e2a3d] transition-colors rounded-2xl p-4 flex flex-col gap-3 border border-white/5"
            >
              {/* Top 3 coin images */}
              <div className="flex items-center gap-1">
                {cat.top_3_coins?.slice(0, 3).map((img, i) => (
                  <div
                    key={i}
                    className="w-7 h-7 rounded-full overflow-hidden border-2 border-[#0b1116]"
                    style={{ marginLeft: i > 0 ? "-8px" : "0" }}
                  >
                    <Image
                      src={img}
                      alt="coin"
                      width={28}
                      height={28}
                      unoptimized
                    />
                  </div>
                ))}
              </div>

              {/* Category name */}
              <p className="text-sm font-semibold text-white truncate">
                {cat.name}
              </p>

              {/* Market cap */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400">Market Cap</p>
                  <p className="text-sm font-mono text-white">
                    {formatCurrency(cat.market_cap, 0)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">24h Change</p>
                  <p className={`text-sm font-semibold ${textClass}`}>
                    {cat.market_cap_change_24h > 0 ? "▲" : "▼"}{" "}
                    {formatPercentage(Math.abs(cat.market_cap_change_24h))}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default Categories;