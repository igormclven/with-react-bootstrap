import { afterEach, describe, expect, it, vi } from "vitest";

import { THEME_STORAGE_KEY } from "@/lib/theme";
import { loadThemeSettings, saveThemeSettings } from "@/lib/theme-storage";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("theme storage", () => {
  it("round-trips preferences", () => {
    const settings = {
      mode: "dark" as const,
      primary: "#123456",
      radius: 8,
      density: "compact" as const,
    };

    expect(saveThemeSettings(settings)).toBe(true);
    expect(loadThemeSettings()).toEqual(settings);
  });

  it("falls back to defaults when storage cannot be read", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });

    expect(loadThemeSettings().mode).toBe("system");
  });

  it("reports when storage cannot be written", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });

    expect(
      saveThemeSettings({
        mode: "light",
        primary: "#5B3DF5",
        radius: 16,
        density: "comfortable",
      }),
    ).toBe(false);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
  });
});
