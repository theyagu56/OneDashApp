"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { DashboardTile, TileType } from "@/types/tile";

type TilePayload = {
  dashboardId: string;
  type: TileType;
  title?: string;
  config?: Record<string, unknown>;
  layout?: Record<string, unknown>;
};

export function useTileActions(dashboardId: string) {
  const queryClient = useQueryClient();
  const invalidate = async () => {
    await queryClient.invalidateQueries({ queryKey: ["dashboard", dashboardId] });
    await queryClient.invalidateQueries({ queryKey: ["dashboards"] });
  };

  const createMutation = useMutation({
    mutationFn: async (payload: TilePayload) => {
      const response = await fetch("/api/tiles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error("Failed to create tile");
      }
      return (await response.json()) as DashboardTile;
    },
    onSuccess: async () => {
      toast.success("Tile added to dashboard");
      await invalidate();
    },
    onError: () => toast.error("Unable to add tile"),
  });

  const updateMutation = useMutation({
    mutationFn: async ({
      tileId,
      patch,
    }: {
      tileId: string;
      patch: Partial<DashboardTile>;
    }) => {
      const response = await fetch(`/api/tiles/${tileId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!response.ok) {
        throw new Error("Failed to update tile");
      }
      return response.json();
    },
    onSuccess: async () => {
      toast.success("Tile updated");
      await invalidate();
    },
    onError: () => toast.error("Unable to update tile"),
  });

  const deleteMutation = useMutation({
    mutationFn: async (tileId: string) => {
      const response = await fetch(`/api/tiles/${tileId}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete tile");
      }
    },
    onSuccess: async () => {
      toast.success("Tile removed");
      await invalidate();
    },
    onError: () => toast.error("Unable to remove tile"),
  });

  return {
    createTile: createMutation.mutateAsync,
    updateTile: updateMutation.mutateAsync,
    deleteTile: deleteMutation.mutateAsync,
    isMutating:
      createMutation.isPending || updateMutation.isPending || deleteMutation.isPending,
  };
}
