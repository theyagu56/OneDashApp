"use client";

import { CloudSun, MoonStar, Sunrise, TimerReset } from "lucide-react";
import { motion } from "framer-motion";
import { getMockWeather } from "@/lib/data/mock/weather-mock";
import { Badge } from "@/components/ui/badge";
import type { DashboardTile, WeatherTileConfig } from "@/types/tile";
import { cn } from "@/lib/utils/cn";
import { WeatherAnimationLayer } from "./weather-animations";

export function WeatherTile({ tile }: { tile: DashboardTile<"weather"> }) {
  const config = tile.config as WeatherTileConfig;
  const weather = getMockWeather(config.city);
  const serif = config.fontFamily === "serif";
  const icon =
    config.mode === "tomorrow" ? Sunrise : config.mode === "evening" ? MoonStar : CloudSun;

  const Icon = icon;

  return (
    <div
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/12 bg-gradient-to-br from-sky-300/18 via-indigo-400/12 to-slate-950/70 p-5",
        serif && "font-serif",
      )}
    >
      {config.animatedBackground ? <WeatherAnimationLayer /> : null}
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <Badge className="mb-3">{config.mode}</Badge>
          <p className="text-sm text-white/70">{weather.city}</p>
          <h3 className="text-2xl font-semibold">{config.title}</h3>
          <p className="mt-1 text-sm text-white/70">{weather.condition}</p>
        </div>
        <motion.div
          initial={{ scale: 0.92, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="rounded-full border border-white/12 bg-white/10 p-3"
        >
          <Icon className="size-6 text-sky-100" />
        </motion.div>
      </div>
      <div className="relative z-10 mt-auto flex items-end justify-between">
        <div>
          <div className="flex items-end gap-2">
            <span className="text-5xl font-semibold tracking-tight">
              {config.mode === "tomorrow" ? weather.tomorrow.high : weather.temperature}
            </span>
            <span className="pb-2 text-xl text-white/60">°F</span>
          </div>
          {config.showHighLow ? (
            <p className="mt-2 text-sm text-white/72">
              High {weather.high}° / Low {weather.low}°
            </p>
          ) : null}
        </div>
        <div className="space-y-2 rounded-[22px] border border-white/10 bg-slate-950/24 px-4 py-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/55">
            <TimerReset className="size-3.5" />
            Live pulse
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            {weather.hourly.map((hour) => (
              <div key={hour.time} className="space-y-1">
                <p className="text-[11px] text-white/50">{hour.time}</p>
                <p className="text-sm font-medium">{hour.temperature}°</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
