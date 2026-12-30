import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ThemeProvider, useTheme } from "@/components/theme-provider";
import { THEME_STORAGE_KEY } from "@/lib/theme";

function ThemeProbe() {
  const { settings, resolvedMode, storageWarning, updateSettings, resetSettings } = useTheme();

  return (
    <div>
      <output data-testid="mode">{resolvedMode}</output>
      <output data-testid="primary">{settings.primary}</output>
      {storageWarning ? <p data-testid="warning">storage blocked</p> : null}
      <button type="button" onClick={() => updateSettings({ mode: "light" })}>
        Modo claro
      </button>
      <button type="button" onClick={resetSettings}>
        Restaurar
      </button>
    </div>
  );
}

describe("ThemeProvider", () => {
  it("hydrates a saved theme and persists changes", async () => {
    localStorage.setItem(
      THEME_STORAGE_KEY,
      JSON.stringify({
        mode: "dark",
        primary: "#123456",
        radius: 10,
        density: "compact",
      }),
    );
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );

    await waitFor(() => {
      expect(document.documentElement.dataset.bsTheme).toBe("dark");
    });
    expect(screen.getByTestId("primary")).toHaveTextContent("#123456");

    await user.click(screen.getByRole("button", { name: "Modo claro" }));
    await waitFor(() => {
      expect(document.documentElement.dataset.bsTheme).toBe("light");
    });
    expect(JSON.parse(localStorage.getItem(THEME_STORAGE_KEY) ?? "{}").mode).toBe("light");
  });

  it("keeps working when localStorage is blocked", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );

    expect(await screen.findByTestId("warning")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Modo claro" }));
    expect(screen.getByTestId("mode")).toHaveTextContent("light");
  });

  it("restores defaults", async () => {
    localStorage.setItem(
      THEME_STORAGE_KEY,
      JSON.stringify({ mode: "dark", primary: "#000000", radius: 0, density: "compact" }),
    );
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Restaurar" }));
    expect(screen.getByTestId("primary")).toHaveTextContent("#5B3DF5");
    fireEvent(window, new Event("storage"));
  });
});
