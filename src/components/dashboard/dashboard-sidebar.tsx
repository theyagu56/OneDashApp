"use client";

import Link from "next/link";
import { LayoutDashboard, Sparkles } from "lucide-react";
import type { DashboardSummary } from "@/types/dashboard";
import { cn } from "@/lib/utils/cn";

export function DashboardSidebar({
  dashboards,
  activeId,
}: {
  dashboards: DashboardSummary[];
  activeId: string;
}) {
  return (
    <aside className="glass-panel hidden w-[280px] flex-col rounded-[30px] p-5 lg:flex">
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-3">
          <div className="rounded-2xl bg-accent/20 p-3 text-accent">
            <Sparkles className="size-5" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted">ONEDASHAPP</p>
            <h1 className="text-xl font-semibold">AI Tile Dashboard</h1>
          </div>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">
          Create dashboards from structured tiles, Factory controls, or natural-language AI prompts.
        </p>
      </div>
      <div className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted">
        <LayoutDashboard className="size-4" />
        Dashboards
      </div>
      <div className="space-y-2">
        {dashboards.map((dashboard) => (
          <Link
            href={`/dashboard/${dashboard.id}`}
            key={dashboard.id}
            className={cn(
              "block rounded-[24px] border px-4 py-3 transition-all",
              activeId === dashboard.id
                ? "border-accent/55 bg-accent/12"
                : "border-white/8 bg-white/4 hover:bg-white/6",
            )}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{dashboard.name}</p>
                <p className="text-sm text-muted-foreground">{dashboard.description}</p>
              </div>
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: dashboard.accent }}
              />
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-auto rounded-[26px] border border-white/8 bg-white/4 p-4">
        <p className="text-sm font-medium">Factory-first workflow</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Add a polished tile in one click, then fine-tune every AI-created property from settings.
        </p>
      </div>
    </aside>
  );
}
