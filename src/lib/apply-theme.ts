import { getContrastColor, hexToRgb, resolveThemeMode, type ThemeSettings } from "@/lib/theme";

export function applyThemeToDocument(settings: ThemeSettings, systemDark: boolean): void {
  const root = document.documentElement;
  const resolved = resolveThemeMode(settings, systemDark);
  const channels = hexToRgb(settings.primary);
  const radius = `${settings.radius}px`;

  root.dataset.bsTheme = resolved;
  root.dataset.themeMode = settings.mode;
  root.dataset.density = settings.density;
  root.style.colorScheme = resolved;
  root.style.setProperty("--bs-primary", settings.primary);
  root.style.setProperty("--bs-primary-rgb", channels.join(", "));
  root.style.setProperty("--bs-link-color", settings.primary);
  root.style.setProperty("--bs-link-hover-color", settings.primary);
  root.style.setProperty("--lab-primary-contrast", getContrastColor(settings.primary));
  root.style.setProperty("--bs-border-radius", radius);
  root.style.setProperty("--bs-border-radius-sm", `${Math.max(0, settings.radius - 4)}px`);
  root.style.setProperty("--bs-border-radius-lg", `${settings.radius + 8}px`);
  root.style.setProperty("--bs-border-radius-xl", `${settings.radius + 16}px`);
  root.style.setProperty("--bs-border-radius-xxl", `${settings.radius + 24}px`);
  root.style.setProperty("--lab-density-y", settings.density === "compact" ? "0.45rem" : "0.75rem");
  root.style.setProperty("--lab-density-x", settings.density === "compact" ? "0.75rem" : "1rem");
}
