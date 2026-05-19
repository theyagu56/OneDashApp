import { Wind } from "lucide-react";

export function AirQualityTile() {
  return (
    <div className="flex h-full flex-col rounded-[26px] border border-white/10 bg-white/4 p-5">
      <div className="mb-auto flex items-center gap-3">
        <Wind className="size-5 text-accent" />
        <div>
          <h3 className="text-xl font-semibold">Air Quality</h3>
          <p className="text-sm text-white/60">Good in Plano</p>
        </div>
      </div>
      <div className="text-5xl font-semibold text-success">41</div>
      <p className="mt-2 text-sm text-white/60">AQI</p>
    </div>
  );
}
