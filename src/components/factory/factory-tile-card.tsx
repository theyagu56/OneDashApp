import type { TileType } from "@/types/tile";
import { tileRegistry } from "@/lib/dashboard/tile-registry";
import { Button } from "@/components/ui/button";

export function FactoryTileCard({
  type,
  onAdd,
}: {
  type: TileType;
  onAdd: () => void;
}) {
  const item = tileRegistry[type];
  const Icon = item.icon;

  return (
    <div className="rounded-[28px] border border-white/8 bg-white/4 p-5">
      <div className="mb-4 flex items-start justify-between">
        <div className="rounded-2xl bg-white/8 p-3">
          <Icon className="size-5 text-accent" />
        </div>
        <Button variant="outline" size="sm" onClick={onAdd}>
          Add
        </Button>
      </div>
      <h3 className="text-lg font-semibold">{item.displayName}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Starts with sensible defaults and remains fully editable in the settings panel.
      </p>
    </div>
  );
}
