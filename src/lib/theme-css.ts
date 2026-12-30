import { hexToRgb, type ThemeSettings } from "@/lib/theme";

export function getThemeCssSnippet(settings: ThemeSettings): string {
  const [red, green, blue] = hexToRgb(settings.primary);
  return `:root {\n  --bs-primary: ${settings.primary};\n  --bs-primary-rgb: ${red}, ${green}, ${blue};\n  --bs-border-radius: ${settings.radius}px;\n  --lab-density-y: ${settings.density === "compact" ? "0.45rem" : "0.75rem"};\n  --lab-density-x: ${settings.density === "compact" ? "0.75rem" : "1rem"};\n}`;
}
