"use client";

import { useDashboardStore } from "@/store/dashboard-store";

export function useSelectedTile() {
  return useDashboardStore((state) => state.selectedTileId);
}
