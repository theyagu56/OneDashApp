export function getMockStock(ticker: string) {
  const normalized = ticker.toUpperCase();
  const seed = normalized.charCodeAt(0) + normalized.length * 10;
  const dayOpen = 100 + (seed % 70);
  const current = Number((dayOpen + ((seed % 12) - 4.2)).toFixed(2));
  const change = Number((current - dayOpen).toFixed(2));
  const percentChange = Number(((change / dayOpen) * 100).toFixed(2));

  return {
    ticker: normalized,
    current,
    dayOpen,
    change,
    percentChange,
    series: [98, 102, 101, 105, 109, current].map((value, index) => ({
      x: index,
      y: value,
    })),
  };
}
