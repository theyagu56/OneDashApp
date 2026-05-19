"use client";

import { useDashboardStore } from "@/store/dashboard-store";

export function useProvider() {
  const provider = useDashboardStore((state) => state.provider);
  const setProvider = useDashboardStore((state) => state.setProvider);

  return { provider, setProvider };
}
