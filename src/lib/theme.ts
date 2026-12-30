export const THEME_STORAGE_KEY = "with-react-bootstrap:theme:v1";

export type ThemeMode = "system" | "light" | "dark";
export type ThemeDensity = "compact" | "comfortable";

export type ThemeSettings = {
  mode: ThemeMode;
  primary: string;
  radius: number;
  density: ThemeDensity;
};

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  mode: "system",
  primary: "#5B3DF5",
  radius: 16,
  density: "comfortable",
};

export function isHexColor(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
}

export function parseThemeSettings(raw: string | null): ThemeSettings {
  if (!raw) return { ...DEFAULT_THEME_SETTINGS };

  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") {
      return { ...DEFAULT_THEME_SETTINGS };
    }

    const candidate = value as Record<string, unknown>;
    return {
      mode: candidate.mode === "light" || candidate.mode === "dark" ? candidate.mode : "system",
      primary: isHexColor(candidate.primary)
        ? candidate.primary.toUpperCase()
        : DEFAULT_THEME_SETTINGS.primary,
      radius:
        typeof candidate.radius === "number" &&
        Number.isFinite(candidate.radius) &&
        candidate.radius >= 0 &&
        candidate.radius <= 24
          ? Math.round(candidate.radius)
          : DEFAULT_THEME_SETTINGS.radius,
      density: candidate.density === "compact" ? "compact" : "comfortable",
    };
  } catch {
    return { ...DEFAULT_THEME_SETTINGS };
  }
}

export function resolveThemeMode(settings: ThemeSettings, systemDark: boolean): "light" | "dark" {
  if (settings.mode === "system") return systemDark ? "dark" : "light";
  return settings.mode;
}

export function hexToRgb(hex: string): [number, number, number] {
  const normalized = hex.replace("#", "");
  return [
    Number.parseInt(normalized.slice(0, 2), 16),
    Number.parseInt(normalized.slice(2, 4), 16),
    Number.parseInt(normalized.slice(4, 6), 16),
  ];
}

export function getContrastColor(hex: string): "#FFFFFF" | "#171623" {
  const [red, green, blue] = hexToRgb(hex);
  const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
  return luminance > 0.62 ? "#171623" : "#FFFFFF";
}
