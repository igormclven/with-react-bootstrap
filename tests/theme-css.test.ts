import { describe, expect, it } from "vitest";

import { getThemeCssSnippet } from "@/lib/theme-css";

describe("theme CSS snippet", () => {
  it("includes the active tokens", () => {
    const snippet = getThemeCssSnippet({
      mode: "dark",
      primary: "#5B3DF5",
      radius: 12,
      density: "compact",
    });

    expect(snippet).toContain("--bs-primary: #5B3DF5");
    expect(snippet).toContain("--bs-primary-rgb: 91, 61, 245");
    expect(snippet).toContain("--bs-border-radius: 12px");
    expect(snippet).toContain("--lab-density-y: 0.45rem");
  });
});
