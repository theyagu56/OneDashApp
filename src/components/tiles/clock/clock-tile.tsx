import { Clock3 } from "lucide-react";

export function ClockTile() {
  return (
    <div className="flex h-full flex-col rounded-[26px] border border-white/10 bg-white/4 p-5">
      <div className="mb-auto flex items-center gap-3">
        <Clock3 className="size-5 text-accent" />
        <div>
          <h3 className="text-xl font-semibold">Clock</h3>
          <p className="text-sm text-white/60">Chicago</p>
        </div>
      </div>
      <div className="text-5xl font-semibold tracking-tight">09:42</div>
      <p className="mt-2 text-sm text-white/60">Tuesday, May 19</p>
    </div>
  );
}
