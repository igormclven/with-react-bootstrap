"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { applyThemeToDocument } from "@/lib/apply-theme";
import { DEFAULT_THEME_SETTINGS, resolveThemeMode, type ThemeSettings } from "@/lib/theme";
import { loadThemeSettings, saveThemeSettings } from "@/lib/theme-storage";
import { useHydrated } from "@/lib/use-hydrated";
import { useSystemColorScheme } from "@/lib/use-system-color-scheme";

type ThemeContextValue = {
  settings: ThemeSettings;
  resolvedMode: "light" | "dark";
  hydrated: boolean;
  storageWarning: boolean;
  updateSettings: (patch: Partial<ThemeSettings>) => void;
  resetSettings: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function detectStorageWarning(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const key = "with-react-bootstrap:storage-test";
    window.localStorage.setItem(key, "1");
    window.localStorage.removeItem(key);
    return false;
  } catch {
    return true;
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<ThemeSettings>(() => loadThemeSettings());
  const [storageWarning, setStorageWarning] = useState(detectStorageWarning);
  const hydrated = useHydrated();
  const systemDark = useSystemColorScheme();
  const activeSettings = hydrated ? settings : DEFAULT_THEME_SETTINGS;
  const resolvedMode = useMemo(
    () => resolveThemeMode(activeSettings, systemDark),
    [activeSettings, systemDark],
  );

  useEffect(() => {
    if (!hydrated) return;
    applyThemeToDocument(settings, systemDark);
  }, [hydrated, settings, systemDark]);

  const updateSettings = useCallback(
    (patch: Partial<ThemeSettings>) => {
      const next = { ...settings, ...patch };
      setSettings(next);
      setStorageWarning(!saveThemeSettings(next));
    },
    [settings],
  );

  const resetSettings = useCallback(() => {
    const next = { ...DEFAULT_THEME_SETTINGS };
    setSettings(next);
    setStorageWarning(!saveThemeSettings(next));
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        settings: activeSettings,
        resolvedMode,
        hydrated,
        storageWarning: hydrated && storageWarning,
        updateSettings,
        resetSettings,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
