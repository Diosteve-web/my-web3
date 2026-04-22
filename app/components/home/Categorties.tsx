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
    <section className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
          Market Categories
        </h2>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {top.map((cat, index) => {
          const isUp = cat.market_cap_change_24h > 0;
          const { textClass } = trendingClasses(cat.market_cap_change_24h);
          const accentColor = isUp
            ? "rgba(46,190,123,0.15)"
            : "rgba(255,104,95,0.15)";
          const borderColor = isUp
            ? "rgba(46,190,123,0.3)"
            : "rgba(255,104,95,0.3)";

          return (
            <Link
              key={cat.name}
              href={`/categories/${encodeURIComponent(cat.name)}`}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0d1520] p-5 flex flex-col gap-4 transition-all duration-300 hover:border-white/15 hover:-translate-y-0.5 hover:shadow-2xl"
              style={{
                animationDelay: `${index * 40}ms`,
              }}
            >
              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
                style={{
                  background: `radial-gradient(ellipse at 50% 0%, ${accentColor}, transparent 70%)`,
                }}
              />

              {/* Top row: coins + change badge */}
              <div className="flex items-center justify-between relative z-10">
                {/* Stacked coin images */}
                <div className="flex items-center">
                  {cat.top_3_coins?.slice(0, 3).map((img, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#0d1520] ring-1 ring-white/5 group-hover:ring-white/10 transition-all"
                      style={{ marginLeft: i > 0 ? "-10px" : "0", zIndex: 3 - i }}
                    >
                      <Image
                        src={img}
                        alt="coin"
                        width={32}
                        height={32}
                        unoptimized
                      />
                    </div>
                  ))}
                </div>

                {/* Change badge */}
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full ${textClass}`}
                  style={{
                    background: accentColor,
                    border: `1px solid ${borderColor}`,
                  }}
                >
                  {isUp ? "▲" : "▼"} {formatPercentage(Math.abs(cat.market_cap_change_24h))}
                </span>
              </div>

              {/* Category name */}
              <div className="relative z-10">
                <p className="text-sm font-semibold text-white truncate leading-tight">
                  {cat.name}
                </p>
              </div>

              {/* Market cap */}
              <div className="relative z-10 pt-3 border-t border-white/5">
                <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">
                  Market Cap
                </p>
                <p className="text-base font-bold text-white font-mono">
                  {formatCurrency(cat.market_cap, 0)}
                </p>
              </div>

              {/* Bottom shine line on hover */}
              <div
                className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(90deg, transparent, ${isUp ? "#2ebe7b" : "#ff685f"}, transparent)`,
                }}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default Categories;