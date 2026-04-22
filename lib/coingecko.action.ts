"use server";
import qs from "query-string";

export async function fetcher<T>(
  endpoint: string,
  params?: QueryParams,
  revalidate = 60
): Promise<T> {
  const BASE_URL = process.env.BASE_COINGECKO;
  const API_KEY = process.env.COINGECKO_API;

  if (!BASE_URL) throw new Error("Could not get the BASE_COINGECKO url");
  if (!API_KEY) throw new Error("Could not get COINGECKO_API key");

  const url = qs.stringifyUrl(
    { url: `${BASE_URL}${endpoint}`, query: params },
    { skipEmptyString: true, skipNull: true }
  );

  // ✅ add abort controller for timeout
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000); // 15 seconds

  try {
    const response = await fetch(url, {
      headers: {
        "x-cg-demo-api-key": API_KEY,
        "Content-Type": "application/json",
      } as Record<string, string>,
      next: { revalidate },
      signal: controller.signal,
    });

    if (!response.ok) {
      const errorBody: CoinGeckoErrorBody = await response.json().catch(() => ({}));
      throw new Error(`API ERROR: ${response.status}: ${errorBody.error || response.statusText}`);
    }

    return response.json();
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("CoinGecko API request timed out — check your internet connection");
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

export async function getPools(
  id: string,
  network?: string | null,
  contractAddress?: string | null
): Promise<PoolData> {
  const fallback: PoolData = { id: "", address: "", name: "", network: "" };

  if (network && contractAddress) {
    const poolData = await fetcher<{ data: PoolData[] }>(
      `/onchain/networks/${network}/tokens/${contractAddress}/pools`
    );
    return poolData.data?.[0] ?? fallback;
  }

  try {
    const poolData = await fetcher<{ data: PoolData[] }>(
      "/onchain/search/pools",
      { query: id }
    );
    return poolData.data?.[0] ?? fallback;
  } catch {
    return fallback;
  }
}