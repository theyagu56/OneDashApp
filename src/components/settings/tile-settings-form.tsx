"use client";

import { tileRegistry } from "@/lib/dashboard/tile-registry";
import { SettingField } from "@/components/settings/setting-field";
import type { DashboardTile } from "@/types/tile";

export function TileSettingsForm({
  tile,
  onUpdate,
}: {
  tile: DashboardTile;
  onUpdate: (patch: Partial<DashboardTile>) => void;
}) {
  const fields = tileRegistry[tile.type].settings;
  const config = tile.config as Record<string, unknown>;
  return (
    <div className="space-y-5">
      {fields.map((field) => (
        <SettingField
          key={field.key}
          field={field}
          value={field.key === "title" ? tile.title : config[field.key]}
          onChange={(value) => {
            if (field.key === "title") {
              onUpdate({
                title: String(value),
                config: { ...config, title: String(value) } as DashboardTile["config"],
              });
              return;
            }

            onUpdate({
              config: {
                ...config,
                [field.key]: value,
              } as DashboardTile["config"],
            });
          }}
        />
      ))}
    </div>
  );
}
