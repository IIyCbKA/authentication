import type { Theme } from "@/shared/theme/types";

export const TITLE = "Appearance";
export const DESCRIPTION = "Choose a theme, or match your device settings.";
export const THEME_OPTIONS: { value: Theme; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];
