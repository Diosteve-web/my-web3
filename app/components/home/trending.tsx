import Image from "next/image";
import Link from "next/link";
import { fetcher } from "@/lib/coingecko.action";
import { formatCurrency, formatPercentage, trendingClasses } from "@/lib/utils";
import DataTable from "@/app/components/DataTable";

const TrendingCoins = async () => {
  const data = await fetcher<{ coins: TrendingCoin[] }>(
    "/search/trending",
    undefined,
    300
  );

  const coins = data.coins.slice(0, 10); // ✅ increased from 6 to 10

  const columns: DataTableColumn<TrendingCoin>[] = [
    {
      header: "Name",
      cellClassName: "name-cell",
      cell: (coin) => {
        const item = coin.item;
        return (
          <Link href={`/coins/${item.id}`} className="flex items-center gap-3">
            <Image
              src={item.large}
              alt={item.name}
              width={40}
              height={40}
              className="rounded-full"
            />
            <div className="flex flex-col">
              <p className="font-medium text-white">{item.name}</p>
              <p className="text-xs text-gray-400 uppercase">{item.symbol}</p>
            </div>
          </Link>
        );
      },
    },
    {
      header: "Rank",
      cell: (coin) => (
        <span className="text-gray-400 text-sm">
          #{coin.item.market_cap_rank}
        </span>
      ),
    },
    {
      header: "24h Change",
      cell: (coin) => {
        const change = coin.item.data.price_change_percentage_24h?.usd ?? 0;
        const { textClass } = trendingClasses(change);
        return (
          <span className={`${textClass} font-semibold`}>
            {change > 0 ? "▲" : "▼"} {formatPercentage(Math.abs(change))}
          </span>
        );
      },
    },
    {
      header: "Price",
      cell: (coin) => (
        <span className="font-mono text-white">
          {formatCurrency(coin.item.data.price)}
        </span>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={coins}
      rowKey={(row) => row.item.id}
      tableClassName="trending-coins-table w-full"
      headerCellClassName="text-gray-400 text-xs uppercase tracking-wider pb-3"
      bodyRowClassName="border-b border-white/5 hover:bg-white/5 transition-colors"
      bodyCellClassName="py-3 px-2"
    />
  );
};

export default TrendingCoins;