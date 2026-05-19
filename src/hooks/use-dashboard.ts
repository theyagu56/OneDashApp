"use client";

import { useQuery } from "@tanstack/react-query";
import type { DashboardRecord, DashboardSummary } from "@/types/dashboard";

async function fetchJSON<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}

export function useDashboards(initialData?: DashboardSummary[]) {
  return useQuery({
    queryKey: ["dashboards"],
    queryFn: () => fetchJSON<DashboardSummary[]>("/api/dashboards"),
    initialData,
  });
}

export function useDashboard(id: string, initialData?: DashboardRecord) {
  return useQuery({
    queryKey: ["dashboard", id],
    queryFn: () => fetchJSON<DashboardRecord>(`/api/dashboards/${id}`),
    initialData,
  });
}
