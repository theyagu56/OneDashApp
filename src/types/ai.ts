import type { TileLayout, TileType } from "@/types/tile";

export type IntentType =
  | "create_tile"
  | "update_tile"
  | "delete_tile"
  | "duplicate_tile"
  | "rearrange_tile"
  | "explain_tile";

export type TileIntent = {
  intentType: IntentType;
  targetTileId?: string;
  tileType?: TileType;
  title?: string;
  config?: Record<string, unknown>;
  layout?: Partial<TileLayout>;
  explanation?: string;
};

export type AIProviderId = "mock" | "openai" | "gemini";
