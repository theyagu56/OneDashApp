"use client";

import { SlidersHorizontal } from "lucide-react";
import type { DashboardTile } from "@/types/tile";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { TileSettingsForm } from "@/components/settings/tile-settings-form";

export function SettingsDrawer({
  tile,
  onUpdate,
  onOpenChange,
}: {
  tile?: DashboardTile;
  onUpdate: (patch: Partial<DashboardTile>) => void;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Sheet open={Boolean(tile)} onOpenChange={onOpenChange}>
      <SheetContent>
        <div className="mb-6">
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-2xl bg-white/8 p-3">
              <SlidersHorizontal className="size-5 text-accent" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted">Settings</p>
              <h3 className="text-2xl font-semibold">{tile?.title ?? "Tile settings"}</h3>
            </div>
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            Every property created by Factory or AI is exposed here for direct editing.
          </p>
        </div>
        <Separator />
        <div className="mt-5 overflow-y-auto pr-1">
          {tile ? (
            <TileSettingsForm tile={tile} onUpdate={onUpdate} />
          ) : (
            <div className="rounded-[24px] border border-dashed border-white/12 p-6 text-sm leading-6 text-muted-foreground">
              Select a tile to edit its settings, schedule, and visual system.
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
