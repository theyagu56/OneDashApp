import { Flame } from "lucide-react";

export function HabitsTile() {
  return (
    <div className="flex h-full flex-col rounded-[26px] border border-white/10 bg-white/4 p-5">
      <div className="mb-4 flex items-center gap-3">
        <Flame className="size-5 text-warning" />
        <div>
          <h3 className="text-xl font-semibold">Habits</h3>
          <p className="text-sm text-white/60">3-day streak</p>
        </div>
      </div>
      <div className="space-y-3">
        <div className="rounded-2xl border border-white/8 bg-white/4 px-3 py-2">Hydration</div>
        <div className="rounded-2xl border border-white/8 bg-white/4 px-3 py-2">Workout</div>
        <div className="rounded-2xl border border-white/8 bg-white/4 px-3 py-2">Read 20 minutes</div>
      </div>
    </div>
  );
}
