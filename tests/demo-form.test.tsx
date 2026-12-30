import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { DemoForm } from "@/components/home/demo-form";

describe("DemoForm", () => {
  it("shows accessible errors and focuses the first invalid field", async () => {
    const user = userEvent.setup();
    render(<DemoForm />);

    await user.click(screen.getByRole("button", { name: "Validar formulario" }));

    expect(await screen.findByText(/Escribe un nombre/)).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Nombre")).toHaveFocus();
  });

  it("accepts valid data without making a network request", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<DemoForm />);

    await user.type(screen.getByLabelText("Nombre"), "Ada Lovelace");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.selectOptions(screen.getByLabelText("Perfil"), "frontend");
    await user.type(screen.getByLabelText("Mensaje"), "Quiero probar el laboratorio.");
    await user.click(screen.getByLabelText(/Entiendo que esta demo/));
    await user.click(screen.getByRole("button", { name: "Validar formulario" }));

    expect(await screen.findByText(/¡Todo listo!/)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
