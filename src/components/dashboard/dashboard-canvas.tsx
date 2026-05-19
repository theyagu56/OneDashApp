"use client";

import type { DashboardTile } from "@/types/tile";
import { TileGrid } from "@/components/dashboard/tile-grid";

export type GridLayoutItem = {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

export function DashboardCanvas({
  tiles,
  onLayoutChange,
  onDeleteTile,
}: {
  tiles: DashboardTile[];
  onLayoutChange: (layouts: GridLayoutItem[]) => void;
  onDeleteTile: (tileId: string) => void;
}) {
  return (
    <section className="glass-panel min-h-[720px] rounded-[34px] p-4">
      <TileGrid tiles={tiles} onLayoutChange={onLayoutChange} onDeleteTile={onDeleteTile} />
    </section>
  );
}
