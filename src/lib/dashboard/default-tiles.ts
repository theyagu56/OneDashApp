import type { DashboardRecord } from "@/types/dashboard";
import { createTile } from "@/lib/dashboard/create-tile";
import { updateTile } from "@/lib/dashboard/update-tile";

export function getSampleDashboards(): DashboardRecord[] {
  const personalWeather = updateTile(createTile("personal", "weather"), {
    title: "Plano Weather",
    config: {
      title: "Plano Weather",
      city: "Plano",
      mode: "current",
      refreshInterval: "5m",
      animationStyle: "cinematic",
    },
    layout: { x: 0, y: 0, w: 5, h: 5 },
  });

  const personalStock = updateTile(createTile("personal", "stock"), {
    title: "Microsoft",
    config: {
      title: "Microsoft",
      ticker: "MSFT",
      refreshInterval: "1m",
      showMiniChart: true,
    },
    layout: { x: 5, y: 0, w: 4, h: 5 },
  });

  const personalSummary = updateTile(createTile("personal", "ai_summary"), {
    layout: { x: 9, y: 0, w: 3, h: 5 },
  });

  const workCalendar = updateTile(createTile("work", "calendar"), {
    layout: { x: 0, y: 0, w: 4, h: 5 },
  });

  const workTasks = updateTile(createTile("work", "tasks"), {
    layout: { x: 4, y: 0, w: 4, h: 5 },
  });

  const workStock = updateTile(createTile("work", "stock"), {
    title: "NVIDIA",
    config: {
      title: "NVIDIA",
      ticker: "NVDA",
      refreshInterval: "5m",
    },
    layout: { x: 8, y: 0, w: 4, h: 5 },
  });

  return [
    {
      id: "personal",
      name: "Personal Dashboard",
      description: "Weather, market pulse, and AI briefings.",
      accent: "#6eb7ff",
      provider: "mock",
      updatedAt: new Date().toISOString(),
      tiles: [personalWeather, personalStock, personalSummary],
    },
    {
      id: "work",
      name: "Work Dashboard",
      description: "Meetings, priorities, and market context.",
      accent: "#83f7c2",
      provider: "mock",
      updatedAt: new Date().toISOString(),
      tiles: [workCalendar, workTasks, workStock],
    },
  ];
}

export function getSampleDashboard(id: string) {
  return getSampleDashboards().find((dashboard) => dashboard.id === id) ?? getSampleDashboards()[0];
}
