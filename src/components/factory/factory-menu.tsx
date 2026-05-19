"use client";

import { tileTypes, type TileType } from "@/types/tile";
import { useUIStore } from "@/store/ui-store";
import { AppDialog, AppDialogContent } from "@/components/ui/dialog";
import { FactoryTileCard } from "@/components/factory/factory-tile-card";

export function FactoryMenu({
  onAdd,
}: {
  onAdd: (type: TileType) => void;
}) {
  const factoryOpen = useUIStore((state) => state.factoryOpen);
  const closeFactory = useUIStore((state) => state.closeFactory);

  return (
    <AppDialog open={factoryOpen} onOpenChange={(open) => (!open ? closeFactory() : null)}>
      <AppDialogContent>
        <div className="mb-6">
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted">Factory</p>
          <h3 className="mt-2 text-3xl font-semibold">Prebuilt tile controls</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Choose a tile, drop it into the canvas, and continue refining it through settings or AI chat.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tileTypes.map((type) => (
            <FactoryTileCard
              key={type}
              type={type}
              onAdd={() => {
                onAdd(type);
                closeFactory();
              }}
            />
          ))}
        </div>
      </AppDialogContent>
    </AppDialog>
  );
}
