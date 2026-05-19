import { getMockStock } from "@/lib/data/mock/stocks-mock";

export async function getStockData(ticker: string) {
  return getMockStock(ticker);
}
