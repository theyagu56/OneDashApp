"use client";

import { create } from "zustand";

type UIState = {
  factoryOpen: boolean;
  settingsOpen: boolean;
  chatOpen: boolean;
  openFactory: () => void;
  closeFactory: () => void;
  openSettings: () => void;
  closeSettings: () => void;
  toggleChat: () => void;
};

export const useUIStore = create<UIState>((set) => ({
  factoryOpen: false,
  settingsOpen: true,
  chatOpen: true,
  openFactory: () => set({ factoryOpen: true }),
  closeFactory: () => set({ factoryOpen: false }),
  openSettings: () => set({ settingsOpen: true }),
  closeSettings: () => set({ settingsOpen: false }),
  toggleChat: () => set((state) => ({ chatOpen: !state.chatOpen })),
}));
