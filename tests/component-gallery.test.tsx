import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ComponentGallery } from "@/components/lab/component-gallery";

describe("ComponentGallery", () => {
  it("opens and closes the modal with the keyboard", async () => {
    const user = userEvent.setup();
    render(<ComponentGallery />);

    await user.click(screen.getByRole("button", { name: "Abrir modal" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Confirmar demostración")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  it("opens and closes the inline offcanvas", async () => {
    const user = userEvent.setup();
    render(<ComponentGallery />);

    await user.click(screen.getByRole("button", { name: "Abrir panel lateral" }));
    expect(await screen.findByText("Detalles del lab")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Cerrar panel" }));
    await waitFor(() => {
      expect(screen.getByText("Detalles del lab").closest(".offcanvas")).not.toHaveClass("show");
    });
  });
});
