import { expect, test } from "@playwright/test";

const themeKey = "with-react-bootstrap:theme:v1";

test("renders SSR content and navigates between public routes", async ({ page, request }) => {
  const response = await request.get("/");
  expect(response.status()).toBe(200);
  expect(await response.text()).toContain("Un laboratorio para");

  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Un laboratorio para/ })).toBeVisible();

  await page.getByRole("link", { name: "Componentes", exact: true }).click();
  await expect(page).toHaveURL(/\/componentes$/);
  await expect(page.getByRole("heading", { name: "Componentes que puedes tocar" })).toBeVisible();

  await page.getByRole("link", { name: "Guía", exact: true }).click();
  await expect(page).toHaveURL(/\/guia$/);
  await expect(
    page.getByRole("heading", { name: "Cómo está construido el laboratorio" }),
  ).toBeVisible();
});

test("validates the form and succeeds without network requests", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Validar formulario" }).click();
  await expect(page.getByText(/Escribe un nombre/)).toBeVisible();
  await expect(page.getByLabel("Nombre")).toHaveAttribute("aria-invalid", "true");

  await page.getByLabel("Nombre").fill("Ada Lovelace");
  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("Perfil").selectOption("frontend");
  await page.getByLabel("Mensaje").fill("Quiero probar el laboratorio.");
  await page.getByLabel(/Entiendo que esta demo/).check();
  const networkRequests: string[] = [];
  page.on("request", (request) => {
    if (["fetch", "xhr"].includes(request.resourceType()) && !request.url().includes("_rsc=")) {
      networkRequests.push(request.url());
    }
  });
  await page.getByRole("button", { name: "Validar formulario" }).click();

  await expect(page.getByText(/¡Todo listo!/)).toBeVisible();
  expect(networkRequests).toEqual([]);
});

test("opens and closes gallery overlays", async ({ page }) => {
  await page.goto("/componentes");

  await page.getByRole("button", { name: "Abrir modal" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByText("Confirmar demostración")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();

  await page.getByRole("button", { name: "Abrir panel lateral" }).click();
  await expect(page.getByText("Detalles del lab")).toBeVisible();
  await page.getByRole("button", { name: "Cerrar panel" }).click();
  await expect(page.locator(".offcanvas.show")).toHaveCount(0);
});

test("persists theme settings and follows system changes", async ({ page }) => {
  await page.goto("/playground");
  await page.getByRole("button", { name: "Oscuro" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-bs-theme", "dark");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-bs-theme", "dark");

  await page.emulateMedia({ colorScheme: "dark" });
  await page.getByRole("button", { name: "Sistema" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-bs-theme", "dark");

  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-bs-theme", "light");
});

test("applies a saved dark theme before JavaScript bundles hydrate", async ({ page }) => {
  await page.addInitScript(
    ({ key }) => {
      localStorage.setItem(
        key,
        JSON.stringify({
          mode: "dark",
          primary: "#FFFFFF",
          radius: 16,
          density: "comfortable",
        }),
      );
    },
    { key: themeKey },
  );
  await page.route("**/_next/static/**/*.js", (route) => route.abort());

  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.locator("html")).toHaveAttribute("data-bs-theme", "dark");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(13, 12, 20)");
  await expect(page.locator(".btn-primary").first()).toHaveCSS("color", "rgb(23, 22, 35)");
});

test("lets a saved light theme override a dark system before hydration", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.addInitScript(
    ({ key }) => {
      localStorage.setItem(
        key,
        JSON.stringify({
          mode: "light",
          primary: "#5B3DF5",
          radius: 16,
          density: "comfortable",
        }),
      );
    },
    { key: themeKey },
  );
  await page.route("**/_next/static/**/*.js", (route) => route.abort());

  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.locator("html")).toHaveAttribute("data-bs-theme", "light");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(247, 247, 252)");
});

test("is responsive and exposes mobile navigation", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasOverflow).toBe(false);

  await page.getByRole("button", { name: "Toggle navigation" }).click();
  await page.getByRole("link", { name: "Componentes", exact: true }).click();
  await expect(page).toHaveURL(/\/componentes$/);
});

test("returns a branded 404 page", async ({ page }) => {
  const response = await page.goto("/ruta-inexistente");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Esta ruta no existe" })).toBeVisible();
});

test("has no console or hydration errors across routes", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  for (const route of ["/", "/componentes", "/playground", "/guia"]) {
    await page.goto(route);
    await expect(page.locator("main")).toBeVisible();
  }

  expect(errors).toEqual([]);
});
