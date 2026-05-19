import { Route } from "lucide-react";

export function CommuteTile() {
  return (
    <div className="flex h-full flex-col rounded-[26px] border border-white/10 bg-white/4 p-5">
      <div className="mb-4 flex items-center gap-3">
        <Route className="size-5 text-accent" />
        <div>
          <h3 className="text-xl font-semibold">Commute</h3>
          <p className="text-sm text-white/60">Mock route</p>
        </div>
      </div>
      <div className="mt-auto text-4xl font-semibold">22 min</div>
      <p className="mt-2 text-sm text-white/60">Home to office via car</p>
    </div>
  );
}
