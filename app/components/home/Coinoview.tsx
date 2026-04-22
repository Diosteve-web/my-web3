import ChartSectionClient from "@/app/components/home/ChartSectionClient"

async function getInitialChartData(): Promise<OHLCData[]> {
  try {
    const res = await fetch(
      `https://api.coingecko.com/api/v3/coins/bitcoin/ohlc?vs_currency=usd&days=7`,
      {
        headers: {
          "x-cg-demo-api-key": process.env.COINGECKO_API ?? "",
        },
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export default async function CoinOverview() {
  const data = await getInitialChartData();

  return (
    <ChartSectionClient
      defaultCoinId="bitcoin"
      defaultCoinName="Bitcoin"
      defaultCoinSymbol="btc"
      defaultCoinImage="https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png"
      defaultPrice={0}
      initialData={data}
    />
  );
}