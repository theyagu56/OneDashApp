"use client";

import { create } from "zustand";
import type { AIProviderId } from "@/types/ai";

type DashboardUIState = {
  selectedTileId?: string;
  provider: AIProviderId;
  setSelectedTileId: (tileId?: string) => void;
  setProvider: (provider: AIProviderId) => void;
};

export const useDashboardStore = create<DashboardUIState>((set) => ({
  selectedTileId: undefined,
  provider: "mock",
  setSelectedTileId: (selectedTileId) => set({ selectedTileId }),
  setProvider: (provider) => set({ provider }),
}));
