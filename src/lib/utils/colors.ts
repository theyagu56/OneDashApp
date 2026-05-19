export function getThemeGradient(theme: string) {
  const gradients: Record<string, string> = {
    auto: "from-slate-800/95 via-slate-900/90 to-slate-950/95",
    midnight: "from-slate-900 via-slate-950 to-black",
    sunrise: "from-amber-300/30 via-orange-500/20 to-rose-500/25",
    forest: "from-emerald-500/20 via-teal-500/15 to-slate-950",
    paper: "from-stone-100 via-zinc-50 to-white",
  };

  return gradients[theme] ?? gradients.auto;
}
