export function formatRefreshLabel(value: string) {
  const labels: Record<string, string> = {
    "1m": "Every 1 min",
    "5m": "Every 5 min",
    "15m": "Every 15 min",
    "30m": "Every 30 min",
    "1h": "Every 1 hour",
    daily: "Daily",
  };

  return labels[value] ?? value;
}

export function nowIso() {
  return new Date().toISOString();
}
