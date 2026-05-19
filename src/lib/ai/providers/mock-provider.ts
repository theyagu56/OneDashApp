import type { TileIntent } from "@/types/ai";
import type { DashboardTile } from "@/types/tile";

function extractRefresh(prompt: string) {
  if (prompt.includes("every minute") || prompt.includes("1 minute")) return "1m";
  if (prompt.includes("5 minutes")) return "5m";
  if (prompt.includes("15 minutes")) return "15m";
  if (prompt.includes("30 minutes")) return "30m";
  if (prompt.includes("1 hour")) return "1h";
  if (prompt.includes("8 am")) return "daily";
  return undefined;
}

export async function generateMockIntent(prompt: string, selectedTile?: DashboardTile): Promise<TileIntent> {
  const input = prompt.toLowerCase();

  if (selectedTile && (input.includes("change") || input.includes("update"))) {
    return {
      intentType: "update_tile",
      targetTileId: selectedTile.id,
      title: selectedTile.title,
      config: {
        ...(input.includes("tomorrow") ? { mode: "tomorrow" } : {}),
        ...(input.includes("serif") ? { fontFamily: "serif" } : {}),
        ...(extractRefresh(input) ? { refreshInterval: extractRefresh(input) } : {}),
      },
      explanation: `Updated ${selectedTile.title} using the structured tile settings model.`,
    };
  }

  if (input.includes("weather")) {
    return {
      intentType: "create_tile",
      tileType: "weather",
      title: "Weather",
      config: {
        city: input.includes("plano") ? "Plano" : "Chicago",
        mode: input.includes("tomorrow") ? "tomorrow" : "current",
        animatedBackground: input.includes("animate"),
        refreshInterval: extractRefresh(input) ?? "5m",
        fontFamily: input.includes("serif") ? "serif" : "sans",
      },
      explanation: "Created a structured weather tile intent from your prompt.",
    };
  }

  if (input.includes("stock") || input.includes("microsoft") || input.includes("msft")) {
    return {
      intentType: "create_tile",
      tileType: "stock",
      title: "Microsoft",
      config: {
        ticker: input.includes("nvidia") ? "NVDA" : "MSFT",
        positiveColor: "#2ad58b",
        negativeColor: "#ff6d7a",
        showMiniChart: true,
        refreshInterval: extractRefresh(input) ?? "1m",
      },
      explanation: "Created a stock tile intent with positive and negative market states.",
    };
  }

  if (input.includes("calendar")) {
    return {
      intentType: "create_tile",
      tileType: "calendar",
      title: "Calendar",
      explanation: "Created a calendar tile with mock agenda mode.",
    };
  }

  if (input.includes("summary")) {
    return {
      intentType: "create_tile",
      tileType: "ai_summary",
      title: "Daily AI Summary",
      config: {
        refreshInterval: "daily",
        schedule: {
          frequency: "daily",
          time: "08:00",
          enabled: true,
        },
      },
      explanation: "Created a scheduled daily AI summary tile.",
    };
  }

  return {
    intentType: "explain_tile",
    explanation: "The mock provider could not match a tile action, so no changes were made.",
  };
}
