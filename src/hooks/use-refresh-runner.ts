"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { DashboardTile } from "@/types/tile";

const intervalMap: Record<string, number> = {
  "1m": 60_000,
  "5m": 300_000,
  "15m": 900_000,
  "30m": 1_800_000,
  "1h": 3_600_000,
};

export function useRefreshRunner(dashboardId: string, tiles: DashboardTile[]) {
  const queryClient = useQueryClient();

  useEffect(() => {
    const timers = tiles
      .map((tile) => {
        const interval = intervalMap[tile.config.refreshInterval];
        if (!interval) return undefined;

        return window.setInterval(() => {
          queryClient.invalidateQueries({ queryKey: ["dashboard", dashboardId] });
        }, interval);
      })
      .filter(Boolean) as number[];

    return () => timers.forEach((timer) => window.clearInterval(timer));
  }, [dashboardId, queryClient, tiles]);
}
