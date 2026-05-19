import { v4 as uuid } from "uuid";
import type { DashboardTile, TileLayout, TileType } from "@/types/tile";
import { tileRegistry } from "@/lib/dashboard/tile-registry";
import { nowIso } from "@/lib/utils/time";

export function createTile(dashboardId: string, type: TileType, index = 0): DashboardTile {
  const definition = tileRegistry[type];
  const id = uuid();
  const sizeMap: Record<string, Pick<TileLayout, "w" | "h">> = {
    standard: { w: 4, h: 4 },
    wide: { w: 6, h: 4 },
    tall: { w: 4, h: 6 },
  };
  const size = sizeMap[definition.defaultConfig.size] ?? sizeMap.standard;

  return {
    id,
    dashboardId,
    type,
    title: definition.defaultConfig.title,
    config: definition.defaultConfig,
    layout: {
      i: id,
      x: (index * 4) % 12,
      y: 99,
      w: size.w,
      h: size.h,
      minW: 3,
      minH: 3,
    },
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
}
