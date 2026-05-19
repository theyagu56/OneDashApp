import { Sparkles } from "lucide-react";

export function AISummaryTile() {
  return (
    <div className="flex h-full flex-col rounded-[26px] border border-white/10 bg-gradient-to-br from-white/8 via-white/5 to-accent/10 p-5">
      <div className="mb-4 flex items-center gap-3">
        <Sparkles className="size-5 text-accent" />
        <div>
          <h3 className="text-xl font-semibold">AI Summary</h3>
          <p className="text-sm text-white/60">Daily brief at 8:00 AM</p>
        </div>
      </div>
      <p className="text-sm leading-7 text-white/72">
        Today looks steady: mild weather, two priority meetings before noon, and MSFT is trading up in the mock market feed.
      </p>
    </div>
  );
}
