import type { DashboardTile } from "@/types/tile";

export function getRefreshableTiles(tiles: DashboardTile[]) {
  return tiles.filter((tile) => tile.config.refreshInterval !== "daily");
}
