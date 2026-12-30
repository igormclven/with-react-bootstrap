import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ThemePlayground } from "@/components/lab/theme-playground";
import { ThemeProvider } from "@/components/theme-provider";
import { THEME_STORAGE_KEY } from "@/lib/theme";

describe("ThemePlayground", () => {
  it("updates the document theme and stored preferences", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemePlayground />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Oscuro" }));
    await waitFor(() => {
      expect(document.documentElement.dataset.bsTheme).toBe("dark");
    });
    expect(JSON.parse(localStorage.getItem(THEME_STORAGE_KEY) ?? "{}").mode).toBe("dark");
  });

  it("restores the default configuration", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemePlayground />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Claro" }));
    await user.click(screen.getByRole("button", { name: "Restaurar defaults" }));

    expect(screen.getByRole("button", { name: "Sistema" })).toHaveAttribute("aria-pressed", "true");
    expect(JSON.parse(localStorage.getItem(THEME_STORAGE_KEY) ?? "{}").mode).toBe("system");
  });
});
