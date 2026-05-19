export const tileTypes = [
  "weather",
  "stock",
  "calendar",
  "tasks",
  "clock",
  "news",
  "air_quality",
  "commute",
  "habits",
  "ai_summary",
] as const;

export type TileType = (typeof tileTypes)[number];

export type TileSize = "standard" | "wide" | "tall";
export type TileTheme = "auto" | "midnight" | "sunrise" | "forest" | "paper";
export type FontFamily = "sans" | "serif" | "mono";
export type AnimationStyle = "none" | "gentle" | "cinematic";

export type TileLayout = {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
};

export type TileSchedule = {
  frequency: "manual" | "daily" | "weekly";
  time?: string;
  dayOfWeek?: number;
  enabled: boolean;
};

export type BaseTileConfig = {
  title: string;
  subtitle?: string;
  size: TileSize;
  theme: TileTheme;
  fontFamily: FontFamily;
  refreshInterval: "1m" | "5m" | "15m" | "30m" | "1h" | "daily";
  animationStyle: AnimationStyle;
  backgroundStyle: "gradient" | "solid" | "glass";
  borderRadius: "soft" | "rounded" | "pill";
  padding: "cozy" | "comfortable" | "airy";
  agentEnabled: boolean;
  schedule: TileSchedule;
};

export type WeatherTileConfig = BaseTileConfig & {
  city: string;
  mode: "current" | "hourly" | "tomorrow" | "evening";
  animatedBackground: boolean;
  showHighLow: boolean;
};

export type StockTileConfig = BaseTileConfig & {
  ticker: string;
  comparisonBasis: "day_open" | "previous_close";
  showMiniChart: boolean;
  positiveColor: string;
  negativeColor: string;
  labelStyle: "compact" | "detailed";
};

export type GenericTileConfig = BaseTileConfig & Record<string, unknown>;

export type TileConfigMap = {
  weather: WeatherTileConfig;
  stock: StockTileConfig;
  calendar: GenericTileConfig;
  tasks: GenericTileConfig;
  clock: GenericTileConfig;
  news: GenericTileConfig;
  air_quality: GenericTileConfig;
  commute: GenericTileConfig;
  habits: GenericTileConfig;
  ai_summary: GenericTileConfig;
};

export type DashboardTile<T extends TileType = TileType> = {
  id: string;
  dashboardId: string;
  type: T;
  title: string;
  description?: string;
  config: TileConfigMap[T];
  layout: TileLayout;
  createdAt: string;
  updatedAt: string;
};
