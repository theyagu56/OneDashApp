import type { DashboardRecord, DashboardSummary } from "@/types/dashboard";
import type { DashboardTile } from "@/types/tile";
import { getSampleDashboard, getSampleDashboards } from "@/lib/dashboard/default-tiles";
import { prisma } from "@/lib/db/prisma";

function mapDashboardRecord(record: {
  id: string;
  name: string;
  description: string | null;
  accent: string;
  provider: string;
  updatedAt: Date;
  tiles: {
    id: string;
    dashboardId: string;
    type: string;
    title: string;
    description: string | null;
    config: unknown;
    layout: unknown;
    createdAt: Date;
    updatedAt: Date;
  }[];
}): DashboardRecord {
  return {
    id: record.id,
    name: record.name,
    description: record.description ?? undefined,
    accent: record.accent,
    provider: (record.provider as DashboardSummary["provider"]) ?? "mock",
    updatedAt: record.updatedAt.toISOString(),
    tiles: record.tiles.map(
      (tile) =>
        ({
          id: tile.id,
          dashboardId: tile.dashboardId,
          type: tile.type,
          title: tile.title,
          description: tile.description ?? undefined,
          config: tile.config,
          layout: tile.layout,
          createdAt: tile.createdAt.toISOString(),
          updatedAt: tile.updatedAt.toISOString(),
        }) as DashboardTile,
    ),
  };
}

export async function listDashboards(): Promise<DashboardSummary[]> {
  try {
    const dashboards = await prisma.dashboard.findMany({
      orderBy: { updatedAt: "desc" },
    });

    if (!dashboards.length) {
      return getSampleDashboards().map((dashboard) => ({
        id: dashboard.id,
        name: dashboard.name,
        description: dashboard.description,
        accent: dashboard.accent,
        provider: dashboard.provider,
        updatedAt: dashboard.updatedAt,
      }));
    }

    return dashboards.map((dashboard) => ({
      id: dashboard.id,
      name: dashboard.name,
      description: dashboard.description ?? undefined,
      accent: dashboard.accent,
      provider: dashboard.provider as DashboardSummary["provider"],
      updatedAt: dashboard.updatedAt.toISOString(),
    }));
  } catch {
    return getSampleDashboards().map((dashboard) => ({
      id: dashboard.id,
      name: dashboard.name,
      description: dashboard.description,
      accent: dashboard.accent,
      provider: dashboard.provider,
      updatedAt: dashboard.updatedAt,
    }));
  }
}

export async function getDashboard(id: string): Promise<DashboardRecord> {
  try {
    const dashboard = await prisma.dashboard.findUnique({
      where: { id },
      include: {
        tiles: {
          orderBy: { createdAt: "asc" },
        },
      },
    });

    if (!dashboard) {
      return getSampleDashboard(id);
    }

    return mapDashboardRecord(dashboard);
  } catch {
    return getSampleDashboard(id);
  }
}
