import {
  DEFAULT_THEME_SETTINGS,
  THEME_STORAGE_KEY,
  parseThemeSettings,
  type ThemeSettings,
} from "@/lib/theme";

export function loadThemeSettings(): ThemeSettings {
  try {
    return parseThemeSettings(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return { ...DEFAULT_THEME_SETTINGS };
  }
}

export function saveThemeSettings(settings: ThemeSettings): boolean {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}
