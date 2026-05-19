import type { SettingField } from "@/types/settings";

export const baseSettingsFields: SettingField[] = [
  {
    key: "title",
    label: "Title",
    type: "text",
    placeholder: "Tile title",
  },
  {
    key: "subtitle",
    label: "Subtitle",
    type: "text",
    placeholder: "Optional subtitle",
  },
  {
    key: "size",
    label: "Tile size",
    type: "select",
    options: [
      { label: "Standard", value: "standard" },
      { label: "Wide", value: "wide" },
      { label: "Tall", value: "tall" },
    ],
  },
  {
    key: "theme",
    label: "Theme",
    type: "select",
    options: [
      { label: "Auto", value: "auto" },
      { label: "Midnight", value: "midnight" },
      { label: "Sunrise", value: "sunrise" },
      { label: "Forest", value: "forest" },
      { label: "Paper", value: "paper" },
    ],
  },
  {
    key: "fontFamily",
    label: "Font family",
    type: "select",
    options: [
      { label: "Sans", value: "sans" },
      { label: "Serif", value: "serif" },
      { label: "Mono", value: "mono" },
    ],
  },
  {
    key: "refreshInterval",
    label: "Refresh",
    type: "select",
    options: [
      { label: "1 min", value: "1m" },
      { label: "5 min", value: "5m" },
      { label: "15 min", value: "15m" },
      { label: "30 min", value: "30m" },
      { label: "1 hour", value: "1h" },
      { label: "Daily", value: "daily" },
    ],
  },
  {
    key: "animationStyle",
    label: "Animation",
    type: "select",
    options: [
      { label: "None", value: "none" },
      { label: "Gentle", value: "gentle" },
      { label: "Cinematic", value: "cinematic" },
    ],
  },
  {
    key: "agentEnabled",
    label: "Agent enabled",
    type: "switch",
  },
];
