import type { DashboardTile } from "@/types/tile";

export type DashboardSummary = {
  id: string;
  name: string;
  description?: string;
  accent: string;
  provider: "mock" | "openai" | "gemini";
  updatedAt: string;
};

export type DashboardRecord = DashboardSummary & {
  tiles: DashboardTile[];
};
