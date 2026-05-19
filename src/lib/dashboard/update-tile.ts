import type { DashboardTile } from "@/types/tile";

export function updateTile<T extends DashboardTile>(
  tile: T,
  patch: Omit<Partial<T>, "config" | "layout"> & {
    config?: Partial<T["config"]>;
    layout?: Partial<T["layout"]>;
  },
): T {
  return {
    ...tile,
    ...patch,
    config: {
      ...tile.config,
      ...(patch.config ?? {}),
    },
    layout: {
      ...tile.layout,
      ...(patch.layout ?? {}),
    },
    updatedAt: new Date().toISOString(),
  };
}
