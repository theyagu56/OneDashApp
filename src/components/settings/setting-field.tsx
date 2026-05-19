"use client";

import type { SettingField as SettingFieldType } from "@/types/settings";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

export function SettingField({
  field,
  value,
  onChange,
}: {
  field: SettingFieldType;
  value: unknown;
  onChange: (value: unknown) => void;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{field.label}</label>
      {field.type === "switch" ? (
        <div className="flex justify-end rounded-2xl border border-white/8 bg-white/4 px-3 py-2.5">
          <Switch checked={Boolean(value)} onCheckedChange={onChange} />
        </div>
      ) : null}
      {field.type === "text" ? (
        <Input
          value={String(value ?? "")}
          placeholder={field.placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : null}
      {field.type === "color" ? (
        <Input type="color" value={String(value ?? "#6eb7ff")} onChange={(event) => onChange(event.target.value)} />
      ) : null}
      {field.type === "number" ? (
        <Input type="number" value={String(value ?? 0)} onChange={(event) => onChange(Number(event.target.value))} />
      ) : null}
      {field.type === "select" ? (
        <Select value={String(value ?? "")} onValueChange={onChange}>
          <SelectTrigger>
            <SelectValue placeholder={field.label} />
          </SelectTrigger>
          <SelectContent>
            {field.options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : null}
    </div>
  );
}
