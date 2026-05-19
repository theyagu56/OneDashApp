import { z } from "zod";
import {
  Bot,
  CalendarDays,
  CheckSquare,
  Clock3,
  CloudSun,
  Flame,
  Newspaper,
  Route,
  TrendingUp,
  Wind,
} from "lucide-react";
import type { ComponentType } from "react";
import type { DashboardTile, TileType, WeatherTileConfig, StockTileConfig, GenericTileConfig } from "@/types/tile";
import type { SettingField } from "@/types/settings";
import { baseSettingsFields } from "@/lib/dashboard/settings-schema";
import { weatherSettings } from "@/components/tiles/weather/weather-settings";
import { stockSettings } from "@/components/tiles/stocks/stock-settings";
import { WeatherTile } from "@/components/tiles/weather/weather-tile";
import { StockTile } from "@/components/tiles/stocks/stock-tile";
import { CalendarTile } from "@/components/tiles/calendar/calendar-tile";
import { TasksTile } from "@/components/tiles/tasks/tasks-tile";
import { ClockTile } from "@/components/tiles/clock/clock-tile";
import { NewsTile } from "@/components/tiles/news/news-tile";
import { AirQualityTile } from "@/components/tiles/air-quality/air-quality-tile";
import { CommuteTile } from "@/components/tiles/commute/commute-tile";
import { HabitsTile } from "@/components/tiles/habits/habits-tile";
import { AISummaryTile } from "@/components/tiles/ai-summary/ai-summary-tile";

const scheduleSchema = z.object({
  frequency: z.enum(["manual", "daily", "weekly"]),
  time: z.string().optional(),
  dayOfWeek: z.number().optional(),
  enabled: z.boolean(),
});

const baseConfigSchema = z.object({
  title: z.string(),
  subtitle: z.string().optional(),
  size: z.enum(["standard", "wide", "tall"]),
  theme: z.enum(["auto", "midnight", "sunrise", "forest", "paper"]),
  fontFamily: z.enum(["sans", "serif", "mono"]),
  refreshInterval: z.enum(["1m", "5m", "15m", "30m", "1h", "daily"]),
  animationStyle: z.enum(["none", "gentle", "cinematic"]),
  backgroundStyle: z.enum(["gradient", "solid", "glass"]),
  borderRadius: z.enum(["soft", "rounded", "pill"]),
  padding: z.enum(["cozy", "comfortable", "airy"]),
  agentEnabled: z.boolean(),
  schedule: scheduleSchema,
});

type TileDefinition<T extends TileType> = {
  type: T;
  displayName: string;
  icon: ComponentType<{ className?: string }>;
  defaultConfig: T extends "weather"
    ? WeatherTileConfig
    : T extends "stock"
      ? StockTileConfig
      : GenericTileConfig;
  configSchema: z.ZodTypeAny;
  settings: SettingField[];
  renderer: ComponentType<{ tile: DashboardTile<T> }>;
  sampleData: () => unknown;
};

function genericConfig(title: string): GenericTileConfig {
  return {
    title,
    size: "standard",
    theme: "auto",
    fontFamily: "sans",
    refreshInterval: "15m",
    animationStyle: "gentle",
    backgroundStyle: "glass",
    borderRadius: "rounded",
    padding: "comfortable",
    agentEnabled: false,
    schedule: {
      frequency: "manual",
      enabled: false,
    },
  };
}

export const tileRegistry: Record<TileType, TileDefinition<TileType>> = {
  weather: {
    type: "weather",
    displayName: "Weather Tile",
    icon: CloudSun,
    defaultConfig: {
      ...genericConfig("Plano Weather"),
      city: "Plano",
      mode: "current",
      animatedBackground: true,
      showHighLow: true,
    },
    configSchema: baseConfigSchema.extend({
      city: z.string(),
      mode: z.enum(["current", "hourly", "tomorrow", "evening"]),
      animatedBackground: z.boolean(),
      showHighLow: z.boolean(),
    }),
    settings: [...baseSettingsFields, ...weatherSettings],
    renderer: WeatherTile as ComponentType<{ tile: DashboardTile<TileType> }>,
    sampleData: () => ({ city: "Plano", temperature: 78 }),
  },
  stock: {
    type: "stock",
    displayName: "Stock Tile",
    icon: TrendingUp,
    defaultConfig: {
      ...genericConfig("Microsoft"),
      ticker: "MSFT",
      comparisonBasis: "day_open",
      showMiniChart: true,
      positiveColor: "#2ad58b",
      negativeColor: "#ff6d7a",
      labelStyle: "detailed",
    },
    configSchema: baseConfigSchema.extend({
      ticker: z.string(),
      comparisonBasis: z.enum(["day_open", "previous_close"]),
      showMiniChart: z.boolean(),
      positiveColor: z.string(),
      negativeColor: z.string(),
      labelStyle: z.enum(["compact", "detailed"]),
    }),
    settings: [...baseSettingsFields, ...stockSettings],
    renderer: StockTile as ComponentType<{ tile: DashboardTile<TileType> }>,
    sampleData: () => ({ ticker: "MSFT", current: 138.2 }),
  },
  calendar: {
    type: "calendar",
    displayName: "Calendar Tile",
    icon: CalendarDays,
    defaultConfig: genericConfig("Calendar"),
    configSchema: baseConfigSchema,
    settings: baseSettingsFields,
    renderer: CalendarTile as ComponentType<{ tile: DashboardTile<TileType> }>,
    sampleData: () => ({ events: 5 }),
  },
  tasks: {
    type: "tasks",
    displayName: "Tasks Tile",
    icon: CheckSquare,
    defaultConfig: genericConfig("Tasks"),
    configSchema: baseConfigSchema,
    settings: baseSettingsFields,
    renderer: TasksTile as ComponentType<{ tile: DashboardTile<TileType> }>,
    sampleData: () => ({ tasks: 3 }),
  },
  clock: {
    type: "clock",
    displayName: "Clock Tile",
    icon: Clock3,
    defaultConfig: genericConfig("Clock"),
    configSchema: baseConfigSchema,
    settings: baseSettingsFields,
    renderer: ClockTile as ComponentType<{ tile: DashboardTile<TileType> }>,
    sampleData: () => ({ timezone: "America/Chicago" }),
  },
  news: {
    type: "news",
    displayName: "News Tile",
    icon: Newspaper,
    defaultConfig: genericConfig("News"),
    configSchema: baseConfigSchema,
    settings: baseSettingsFields,
    renderer: NewsTile as ComponentType<{ tile: DashboardTile<TileType> }>,
    sampleData: () => ({ topic: "technology" }),
  },
  air_quality: {
    type: "air_quality",
    displayName: "Air Quality Tile",
    icon: Wind,
    defaultConfig: genericConfig("Air Quality"),
    configSchema: baseConfigSchema,
    settings: baseSettingsFields,
    renderer: AirQualityTile as ComponentType<{ tile: DashboardTile<TileType> }>,
    sampleData: () => ({ aqi: 41 }),
  },
  commute: {
    type: "commute",
    displayName: "Commute Tile",
    icon: Route,
    defaultConfig: genericConfig("Commute"),
    configSchema: baseConfigSchema,
    settings: baseSettingsFields,
    renderer: CommuteTile as ComponentType<{ tile: DashboardTile<TileType> }>,
    sampleData: () => ({ minutes: 22 }),
  },
  habits: {
    type: "habits",
    displayName: "Habits Tile",
    icon: Flame,
    defaultConfig: genericConfig("Habits"),
    configSchema: baseConfigSchema,
    settings: baseSettingsFields,
    renderer: HabitsTile as ComponentType<{ tile: DashboardTile<TileType> }>,
    sampleData: () => ({ streak: 3 }),
  },
  ai_summary: {
    type: "ai_summary",
    displayName: "AI Summary Tile",
    icon: Bot,
    defaultConfig: {
      ...genericConfig("Daily AI Summary"),
      refreshInterval: "daily",
      schedule: {
        frequency: "daily",
        time: "08:00",
        enabled: true,
      },
    },
    configSchema: baseConfigSchema,
    settings: baseSettingsFields,
    renderer: AISummaryTile as ComponentType<{ tile: DashboardTile<TileType> }>,
    sampleData: () => ({ summary: "Sample summary" }),
  },
};
