"use client";

import { Grip, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import { getThemeGradient } from "@/lib/utils/colors";
import type { DashboardTile } from "@/types/tile";

export function TileFrame({
  tile,
  selected,
  onSelect,
  onDelete,
  children,
}: {
  tile: DashboardTile;
  selected: boolean;
  onSelect: () => void;
  onDelete: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "group relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br shadow-[0_20px_60px_rgba(2,6,12,0.35)]",
        getThemeGradient(tile.config.theme),
        selected && "ring-2 ring-accent/55",
      )}
      onClick={onSelect}
    >
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-3 opacity-0 transition-opacity group-hover:opacity-100">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/55 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-white/65">
          <Grip className="size-3.5" />
          Drag
        </div>
        <Button
          size="icon"
          variant="ghost"
          className="size-8 rounded-full bg-slate-950/55 text-white/70 hover:bg-slate-950/75"
          onClick={(event) => {
            event.stopPropagation();
            onDelete();
          }}
        >
          <Trash2 className="size-4" />
        </Button>
      </div>
      {children}
    </div>
  );
}
