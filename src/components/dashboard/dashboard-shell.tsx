"use client";

import { useEffect } from "react";
import type { DashboardRecord, DashboardSummary } from "@/types/dashboard";
import { useDashboardStore } from "@/store/dashboard-store";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { DashboardToolbar } from "@/components/dashboard/dashboard-toolbar";
import { DashboardCanvas, type GridLayoutItem } from "@/components/dashboard/dashboard-canvas";
import { SettingsDrawer } from "@/components/settings/settings-drawer";
import { FactoryMenu } from "@/components/factory/factory-menu";
import { AIChatPanel } from "@/components/chat/ai-chat-panel";
import { useTileActions } from "@/hooks/use-tile-actions";
import { useRefreshRunner } from "@/hooks/use-refresh-runner";
import { tileRegistry } from "@/lib/dashboard/tile-registry";
import { useProvider } from "@/hooks/use-provider";
import type { TileIntent } from "@/types/ai";

export function DashboardShell({
  dashboard,
  dashboards,
}: {
  dashboard: DashboardRecord;
  dashboards: DashboardSummary[];
}) {
  const selectedTileId = useDashboardStore((state) => state.selectedTileId);
  const setSelectedTileId = useDashboardStore((state) => state.setSelectedTileId);
  const { createTile, updateTile, deleteTile } = useTileActions(dashboard.id);
  const { provider, setProvider } = useProvider();

  useEffect(() => {
    setProvider(dashboard.provider);
  }, [dashboard.provider, setProvider]);

  useRefreshRunner(dashboard.id, dashboard.tiles);

  const selectedTile = dashboard.tiles.find((tile) => tile.id === selectedTileId);

  const handleIntent = async (intent: TileIntent) => {
    if (intent.intentType === "create_tile" && intent.tileType) {
      const definition = tileRegistry[intent.tileType];
      await createTile({
        dashboardId: dashboard.id,
        type: intent.tileType,
        title: intent.title ?? definition.defaultConfig.title,
        config: {
          ...definition.defaultConfig,
          ...intent.config,
          title: intent.title ?? definition.defaultConfig.title,
        },
      });
      return;
    }

    if (intent.intentType === "update_tile" && (intent.targetTileId ?? selectedTile?.id)) {
      const targetId = intent.targetTileId ?? selectedTile?.id;
      const targetTile = dashboard.tiles.find((tile) => tile.id === targetId);
      if (!targetId || !targetTile) return;
      await updateTile({
        tileId: targetId,
        patch: {
          title: intent.title ?? targetTile.title,
          config: {
            ...targetTile.config,
            ...(intent.config ?? {}),
          },
          layout: {
            ...targetTile.layout,
            ...(intent.layout ?? {}),
          },
        },
      });
    }
  };

  return (
    <>
      <div className="mx-auto flex min-h-screen max-w-[1720px] gap-5 px-4 py-4 xl:px-5">
        <DashboardSidebar dashboards={dashboards} activeId={dashboard.id} />
        <main className="flex min-w-0 flex-1 flex-col gap-5">
          <DashboardToolbar dashboard={dashboard} />
          <div className="grid flex-1 gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
            <DashboardCanvas
              tiles={dashboard.tiles}
              onLayoutChange={async (layouts: GridLayoutItem[]) => {
                await Promise.all(
                  layouts.map(async (layout) => {
                    const tile = dashboard.tiles.find((item) => item.id === layout.i);
                    if (!tile) return;
                    await updateTile({
                      tileId: tile.id,
                      patch: {
                        layout: {
                          i: layout.i,
                          x: layout.x,
                          y: layout.y,
                          w: layout.w,
                          h: layout.h,
                        },
                      },
                    });
                  }),
                );
              }}
              onDeleteTile={async (tileId) => {
                if (selectedTileId === tileId) {
                  setSelectedTileId(undefined);
                }
                await deleteTile(tileId);
              }}
            />
            <AIChatPanel
              dashboardId={dashboard.id}
              provider={provider}
              selectedTile={selectedTile}
              tiles={dashboard.tiles}
              onIntent={handleIntent}
            />
          </div>
        </main>
      </div>
      <FactoryMenu
        onAdd={async (type) => {
          const definition = tileRegistry[type];
          await createTile({
            dashboardId: dashboard.id,
            type,
            title: definition.defaultConfig.title,
            config: definition.defaultConfig,
          });
        }}
      />
      <SettingsDrawer
        tile={selectedTile}
        onUpdate={async (patch) => {
          if (!selectedTile) return;
          await updateTile({ tileId: selectedTile.id, patch });
        }}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedTileId(undefined);
          }
        }}
      />
    </>
  );
}
