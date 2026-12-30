import { describe, expect, it } from "vitest";

import {
  DEFAULT_THEME_SETTINGS,
  getContrastColor,
  hexToRgb,
  parseThemeSettings,
  resolveThemeMode,
} from "@/lib/theme";

describe("theme settings", () => {
  it("uses defaults when storage is empty or malformed", () => {
    expect(parseThemeSettings(null)).toEqual(DEFAULT_THEME_SETTINGS);
    expect(parseThemeSettings("not-json")).toEqual(DEFAULT_THEME_SETTINGS);
    expect(parseThemeSettings("null")).toEqual(DEFAULT_THEME_SETTINGS);
  });

  it("parses and normalizes a valid preference", () => {
    expect(
      parseThemeSettings(
        JSON.stringify({
          mode: "dark",
          primary: "#12abef",
          radius: 20.4,
          density: "compact",
        }),
      ),
    ).toEqual({
      mode: "dark",
      primary: "#12ABEF",
      radius: 20,
      density: "compact",
    });
  });

  it("replaces invalid fields with safe defaults", () => {
    expect(
      parseThemeSettings(
        JSON.stringify({
          mode: "sepia",
          primary: "red",
          radius: 90,
          density: "wide",
        }),
      ),
    ).toEqual(DEFAULT_THEME_SETTINGS);
  });

  it("resolves system mode from the browser preference", () => {
    expect(resolveThemeMode({ ...DEFAULT_THEME_SETTINGS, mode: "system" }, true)).toBe("dark");
    expect(resolveThemeMode({ ...DEFAULT_THEME_SETTINGS, mode: "system" }, false)).toBe("light");
    expect(resolveThemeMode({ ...DEFAULT_THEME_SETTINGS, mode: "light" }, true)).toBe("light");
  });
});

describe("color helpers", () => {
  it("converts hexadecimal colors to RGB channels", () => {
    expect(hexToRgb("#5B3DF5")).toEqual([91, 61, 245]);
  });

  it("chooses readable contrast for light and dark colors", () => {
    expect(getContrastColor("#FFFFFF")).toBe("#171623");
    expect(getContrastColor("#171623")).toBe("#FFFFFF");
  });
});
