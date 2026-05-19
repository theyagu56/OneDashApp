import type { SettingField } from "@/types/settings";

export const weatherSettings: SettingField[] = [
  { key: "city", label: "City", type: "text", placeholder: "Plano" },
  {
    key: "mode",
    label: "Mode",
    type: "select",
    options: [
      { label: "Current", value: "current" },
      { label: "Hourly", value: "hourly" },
      { label: "Tomorrow", value: "tomorrow" },
      { label: "Evening", value: "evening" },
    ],
  },
  { key: "animatedBackground", label: "Animated background", type: "switch" },
  { key: "showHighLow", label: "Show high/low", type: "switch" },
];
