"use client";

import type React from "react";
import GridLayout from "react-grid-layout";
import { tileRegistry } from "@/lib/dashboard/tile-registry";
import type { DashboardTile } from "@/types/tile";
import { TileFrame } from "@/components/dashboard/tile-frame";
import { useDashboardStore } from "@/store/dashboard-store";
import type { GridLayoutItem } from "@/components/dashboard/dashboard-canvas";

const AnyGridLayout = GridLayout as unknown as React.ComponentType<Record<string, unknown>>;

export function TileGrid({
  tiles,
  onLayoutChange,
  onDeleteTile,
}: {
  tiles: DashboardTile[];
  onLayoutChange: (layouts: GridLayoutItem[]) => void;
  onDeleteTile: (tileId: string) => void;
}) {
  const selectedTileId = useDashboardStore((state) => state.selectedTileId);
  const setSelectedTileId = useDashboardStore((state) => state.setSelectedTileId);

  return (
    <AnyGridLayout
      className="grid-layout"
      cols={12}
      rowHeight={42}
      width={1140}
      margin={[18, 18]}
      containerPadding={[0, 0]}
      draggableHandle=".group"
      onLayoutChange={(layouts: unknown) =>
        onLayoutChange(layouts as unknown as GridLayoutItem[])
      }
    >
      {tiles.map((tile) => {
        const TileRenderer = tileRegistry[tile.type].renderer;
        return (
          <div key={tile.id} data-grid={tile.layout}>
            <TileFrame
              tile={tile}
              selected={selectedTileId === tile.id}
              onSelect={() => setSelectedTileId(tile.id)}
              onDelete={() => onDeleteTile(tile.id)}
            >
              <TileRenderer tile={tile as never} />
            </TileFrame>
          </div>
        );
      })}
    </AnyGridLayout>
  );
}
