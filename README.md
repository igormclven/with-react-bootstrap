# React Bootstrap Lab · with-react-bootstrap

Ejemplo modernizado de [`with-react-bootstrap`](https://github.com/igormclven/with-react-bootstrap)
para **Next.js 16 App Router**, **React 19**, **Bootstrap 5.3** y
**React Bootstrap 3 beta**. Mantiene el espíritu del ejemplo original y lo amplía
con un laboratorio visual autocontenido en español.

## Stack

- Node.js `26.15.1` y npm `12.2.3`
- Next.js `16.5.3` con App Router y SSR
- React y React DOM `19.3.1`
- TypeScript `7.1.2` estricto
- Bootstrap `5.3.9` y React Bootstrap `3.0.0-beta.7`
- Vitest, Testing Library, Oxlint, Oxfmt y Playwright

React Bootstrap 3 todavía está en beta. La versión queda fijada de forma exacta
y el ejemplo evita las API eliminadas en la migración.

## Rutas

| Ruta           | Contenido                                                        |
| -------------- | ---------------------------------------------------------------- |
| `/`            | Portada, vista previa y formulario con validación local.         |
| `/componentes` | Galería de 12 componentes interactivos.                          |
| `/playground`  | Modo claro/oscuro/sistema, color, radio, densidad y snippet CSS. |
| `/guia`        | Arquitectura, instalación, SSR, theming, migración y límites.    |

Estados incluidos: `loading.tsx`, `error.tsx`, `not-found.tsx` e `icon.svg`.

## Empezar

```bash
nvm use
npm ci
npm run dev
```

Abre <http://localhost:3000>.

Para servir el build de producción:

```bash
npm run build
npm run start
```

No se necesitan variables de entorno, base de datos, autenticación ni servicios
externos.

## Scripts

| Script                 | Descripción                                            |
| ---------------------- | ------------------------------------------------------ |
| `npm run dev`          | Servidor de desarrollo.                                |
| `npm run build`        | Compila el build de producción.                        |
| `npm run start`        | Sirve el build de producción.                          |
| `npm run typecheck`    | Genera tipos de rutas y ejecuta `tsc --noEmit`.        |
| `npm run lint`         | Oxlint con TypeScript, React, Next.js y accesibilidad. |
| `npm run format`       | Aplica Oxfmt.                                          |
| `npm run format:check` | Comprueba el formato sin escribir.                     |
| `npm test`             | Pruebas unitarias y de componentes con Vitest.         |
| `npm run test:watch`   | Vitest en modo observador.                             |
| `npm run test:e2e`     | Playwright contra un build de producción en Chromium.  |
| `npm run audit`        | Auditoría de dependencias con nivel moderado.          |
| `npm run check`        | Formato, lint, tipos, pruebas y build.                 |

## Arquitectura

```text
src/
  app/                 Rutas App Router, layout, estados y metadatos
  components/
    site-shell.tsx     Navbar responsive, navegación y footer
    theme-provider.tsx Preferencias, modo sistema y persistencia
    home/              Formulario de demostración
    lab/               Galería de componentes y playground
    ui/                Cabeceras, bloques de código y utilidades visuales
  lib/                 Tema, storage, validación, hooks y utilidades puras
  styles/globals.css   Bootstrap, tokens y estilos del laboratorio
```

### SSR y cliente

El layout y las páginas son Server Components. Solo navegación, tema, formulario,
galería y playground usan `"use client"`. Bootstrap CSS se importa una sola vez en
el layout raíz; React Bootstrap no incluye su propio CSS.

### Tema sin parpadeo

La clave `with-react-bootstrap:theme:v1` guarda:

```ts
type ThemeSettings = {
  mode: "system" | "light" | "dark";
  primary: string;
  radius: number;
  density: "compact" | "comfortable";
};
```

Un script inline en `<head>` lee y valida la preferencia antes del primer paint.
Aplica `data-bs-theme`, `color-scheme`, `--bs-primary`, `--bs-primary-rgb`, radios
y densidad sobre `<html>`. Después de la hidratación, `ThemeProvider` sincroniza
el estado y suscribe los cambios de `prefers-color-scheme`.

Si el JSON está corrupto se usan los defaults. Si el navegador bloquea
`localStorage`, la demo sigue funcionando en memoria y muestra un aviso.

### Formulario

El formulario valida nombre, email, perfil, mensaje y consentimiento. Los errores
son inline y accesibles, y el foco se mueve al primer campo inválido. El envío
**no realiza peticiones** y no almacena datos personales.

### Componentes incluidos

Buttons, Badges, Alerts, Accordion, Tabs, Modal, Offcanvas, Dropdown, Toasts,
Form controls, Table con Pagination y Progress/Spinner.

### Particularidades de React Bootstrap 3 beta

- No se usan las props `text` eliminadas de `Badge` y `Card`.
- `ProgressBar` usa `min`, `max`, `now` y `label`.
- `Offcanvas` se renderiza inline, sin portal al `body`.
- La versión y sus dependencias transitivas quedan registradas en el lockfile.

## Migración desde el ejemplo original

| Antes                     | Ahora                                  |
| ------------------------- | -------------------------------------- |
| Pages Router y JavaScript | App Router y TypeScript estricto       |
| React 17                  | React 19.3.1                           |
| Bootstrap 4.4.1           | Bootstrap 5.3.9 con variables CSS      |
| React Bootstrap 1.0.1     | React Bootstrap 3.0.0-beta.7           |
| Una página de tarjetas    | Cuatro rutas y doce demos interactivas |
| Sin lockfile ni pruebas   | Lockfile, Vitest y Playwright          |

## Pruebas

```bash
npm run check
npx playwright install chromium
npm run test:e2e
```

La suite cubre:

- Validación y persistencia del tema, JSON corrupto y storage bloqueado.
- Conversión de color, contraste y snippet CSS.
- Validación del formulario y estados de éxito/error.
- Interacciones de Modal, Offcanvas, tabs, accordion, dropdown y toast.
- SSR, navegación, persistencia, tema previo a hidratación, responsive y 404.

## Alcance

Demo autocontenida y básica: sin backend, autenticación, base de datos, CI ni
cambios de despliegue. El repositorio conserva su integración existente con
Vercel; un push futuro podría generar un despliegue automático.

## Créditos

- [React Bootstrap](https://react-bootstrap.netlify.app/) y su documentación.
- [Bootstrap](https://getbootstrap.com/) y Bootstrap 5.3.
- [Next.js](https://nextjs.org/) y el ejemplo original `with-react-bootstrap`.
