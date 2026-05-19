import { Newspaper } from "lucide-react";

export function NewsTile() {
  return (
    <div className="flex h-full flex-col rounded-[26px] border border-white/10 bg-white/4 p-5">
      <div className="mb-4 flex items-center gap-3">
        <Newspaper className="size-5 text-accent" />
        <div>
          <h3 className="text-xl font-semibold">News</h3>
          <p className="text-sm text-white/60">Technology</p>
        </div>
      </div>
      <div className="space-y-3 text-sm">
        <div className="rounded-2xl border border-white/8 bg-white/4 px-3 py-2">AI model launches accelerate enterprise adoption.</div>
        <div className="rounded-2xl border border-white/8 bg-white/4 px-3 py-2">Markets watch productivity tools and cloud margins.</div>
      </div>
    </div>
  );
}
