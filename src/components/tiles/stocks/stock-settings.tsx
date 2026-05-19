import type { SettingField } from "@/types/settings";

export const stockSettings: SettingField[] = [
  { key: "ticker", label: "Ticker", type: "text", placeholder: "MSFT" },
  {
    key: "comparisonBasis",
    label: "Comparison",
    type: "select",
    options: [
      { label: "Day open", value: "day_open" },
      { label: "Previous close", value: "previous_close" },
    ],
  },
  { key: "showMiniChart", label: "Mini chart", type: "switch" },
  { key: "positiveColor", label: "Positive color", type: "color" },
  { key: "negativeColor", label: "Negative color", type: "color" },
];
