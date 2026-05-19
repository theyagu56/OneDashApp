"use client";

import { Bot, Factory, PlayCircle, Save, Wand2 } from "lucide-react";
import type { DashboardRecord } from "@/types/dashboard";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useProvider } from "@/hooks/use-provider";
import { useUIStore } from "@/store/ui-store";
import { toast } from "sonner";

export function DashboardToolbar({
  dashboard,
}: {
  dashboard: DashboardRecord;
}) {
  const { provider, setProvider } = useProvider();
  const openFactory = useUIStore((state) => state.openFactory);

  return (
    <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-[28px] px-5 py-4">
      <div>
        <p className="text-[11px] uppercase tracking-[0.24em] text-muted">Dashboard</p>
        <h2 className="text-2xl font-semibold">{dashboard.name}</h2>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-[170px]">
          <Select value={provider} onValueChange={(value) => setProvider(value as typeof provider)}>
            <SelectTrigger>
              <SelectValue placeholder="AI Provider" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mock">Mock Provider</SelectItem>
              <SelectItem value="openai">OpenAI</SelectItem>
              <SelectItem value="gemini">Gemini</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button variant="secondary" onClick={() => toast.success("Dashboard state is persisted through tile actions.")}>
          <Save className="size-4" />
          Save
        </Button>
        <Button variant="secondary" onClick={openFactory}>
          <Factory className="size-4" />
          Factory
        </Button>
        <Button variant="secondary" onClick={openFactory}>
          <Wand2 className="size-4" />
          Add Tile
        </Button>
        <Button variant="secondary" onClick={() => toast.info("Agent execution scaffolding is wired for future background jobs.")}>
          <PlayCircle className="size-4" />
          Run Agents
        </Button>
        <Button variant="secondary" onClick={() => toast.info("Tile schedules are modeled and editable in settings.")}>
          <Bot className="size-4" />
          Schedule
        </Button>
      </div>
    </div>
  );
}
