export type SettingOption = {
  label: string;
  value: string;
};

export type SettingField =
  | {
      key: string;
      label: string;
      type: "text" | "color" | "number";
      placeholder?: string;
    }
  | {
      key: string;
      label: string;
      type: "select";
      options: SettingOption[];
    }
  | {
      key: string;
      label: string;
      type: "switch";
    };
