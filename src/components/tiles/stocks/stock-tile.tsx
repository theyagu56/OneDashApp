"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, ChartColumnIncreasing } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getMockStock } from "@/lib/data/mock/stocks-mock";
import type { DashboardTile, StockTileConfig } from "@/types/tile";

export function StockTile({ tile }: { tile: DashboardTile<"stock"> }) {
  const config = tile.config as StockTileConfig;
  const stock = getMockStock(config.ticker);
  const positive = stock.change >= 0;
  const color = positive ? config.positiveColor : config.negativeColor;
  const Icon = positive ? ArrowUpRight : ArrowDownRight;

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/10 bg-slate-950/88 p-5">
      <div
        className="absolute inset-x-0 bottom-0 h-24 opacity-80"
        style={{
          background: `linear-gradient(180deg, transparent, ${color}33)`,
        }}
      />
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <Badge className="mb-3">{config.ticker}</Badge>
          <h3 className="text-2xl font-semibold">{config.title}</h3>
          <p className="mt-1 text-sm text-white/60">Compared to day open</p>
        </div>
        <div
          className="rounded-full border px-3 py-1 text-xs font-semibold"
          style={{ borderColor: `${color}55`, color }}
        >
          {positive ? "UP" : "DOWN"} TODAY
        </div>
      </div>
      <div className="relative z-10 mt-auto space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-5xl font-semibold tracking-tight">${stock.current}</div>
            <div className="mt-2 flex items-center gap-2 text-sm" style={{ color }}>
              <Icon className="size-4" />
              <span>
                {positive ? "+" : ""}
                {stock.change} ({positive ? "+" : ""}
                {stock.percentChange}%)
              </span>
            </div>
          </div>
          <div className="rounded-[22px] border border-white/8 bg-white/4 p-3">
            <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/45">
              <ChartColumnIncreasing className="size-3.5" />
              Momentum
            </div>
            <div className="flex h-14 items-end gap-1.5">
              {stock.series.map((point) => (
                <motion.div
                  key={point.x}
                  className="w-4 rounded-full"
                  initial={{ height: 10, opacity: 0.6 }}
                  animate={{ height: Math.max(18, point.y - 80), opacity: 1 }}
                  transition={{ duration: 0.5, delay: point.x * 0.05 }}
                  style={{ backgroundColor: `${color}cc` }}
                />
              ))}
            </div>
          </div>
        </div>
        {config.showMiniChart ? (
          <div className="rounded-[22px] border border-white/8 bg-white/3 px-4 py-3 text-xs text-white/55">
            Mini chart is enabled and ready for a live market adapter.
          </div>
        ) : null}
      </div>
    </div>
  );
}
