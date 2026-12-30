import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Card, Container, ListGroup, Table } from "react-bootstrap";

import { CodeBlock } from "@/components/ui/code-block";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Guía",
  description:
    "Arquitectura, instalación, SSR, theming y migración del laboratorio React Bootstrap.",
};

const installCode = `nvm use
npm ci
npm run dev`;

const layoutCode = `import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}`;

const themeCode = `const settings = parseThemeSettings(raw);
const resolved = resolveThemeMode(settings, systemDark);

document.documentElement.dataset.bsTheme = resolved;
document.documentElement.style.setProperty("--bs-primary", settings.primary);
document.documentElement.style.setProperty(
  "--bs-primary-rgb",
  hexToRgb(settings.primary).join(", "),
);`;

export default function GuidePage() {
  return (
    <Container className="page">
      <PageHeader
        eyebrow="Guía"
        title="Cómo está construido el laboratorio"
        description="Una base pequeña y explícita para entender App Router, React Bootstrap 3 beta y el sistema de temas."
      />

      <section className="section" aria-labelledby="architecture-title">
        <p className="eyebrow">Arquitectura</p>
        <h2 className="section-heading" id="architecture-title">
          Servidor por defecto, cliente cuando toca
        </h2>
        <p className="section-copy">
          Las páginas y el layout se renderizan en el servidor. Solo las islas con estado o APIs del
          navegador usan `"use client"`.
        </p>
        <div className="guide-grid mt-4">
          <Card className="guide-card">
            <div className="card-body">
              <Badge bg="primary" className="mb-3">
                01
              </Badge>
              <h2 className="card-title">App Router</h2>
              <p className="card-text">
                Rutas en `src/app`, metadatos por página y estados de carga, error y 404.
              </p>
            </div>
          </Card>
          <Card className="guide-card">
            <div className="card-body">
              <Badge bg="primary" className="mb-3">
                02
              </Badge>
              <h2 className="card-title">Islas cliente</h2>
              <p className="card-text">
                Formulario, galería, navegación y playground aíslan el estado sin convertir toda la
                aplicación en un bundle cliente.
              </p>
            </div>
          </Card>
          <Card className="guide-card">
            <div className="card-body">
              <Badge bg="primary" className="mb-3">
                03
              </Badge>
              <h2 className="card-title">Temas persistidos</h2>
              <p className="card-text">
                Script previo a hidratación, validación estricta y fallback en memoria si
                localStorage no está disponible.
              </p>
            </div>
          </Card>
        </div>
      </section>

      <section className="section guide-split" aria-labelledby="install-title">
        <div>
          <p className="eyebrow">Instalación</p>
          <h2 className="section-heading" id="install-title">
            Lista en tres comandos
          </h2>
          <p className="section-copy">
            Node.js 26.15.1 y npm 12.2.3 están fijados para reproducir el entorno. No hay variables
            de entorno ni servicios que configurar.
          </p>
          <ListGroup className="guide-list">
            <div className="list-group-item">Next.js 16.5.3 con App Router</div>
            <div className="list-group-item">React y React DOM 19.3.1</div>
            <div className="list-group-item">Bootstrap 5.3.9 y React Bootstrap 3.0.0-beta.7</div>
            <div className="list-group-item">TypeScript 7.1.2 en modo estricto</div>
          </ListGroup>
        </div>
        <CodeBlock title="Terminal" code={installCode} />
      </section>

      <section className="section guide-split" aria-labelledby="ssr-title">
        <div>
          <p className="eyebrow">SSR y estilos</p>
          <h2 className="section-heading" id="ssr-title">
            Bootstrap se importa una sola vez
          </h2>
          <p className="section-copy">
            React Bootstrap no incluye su propio CSS. El layout raíz importa Bootstrap 5.3 antes de
            los estilos del laboratorio.
          </p>
          <p className="section-copy">
            El script inline evita el flash del tema: aplica `data-bs-theme` y las variables antes
            de que el navegador pinte el contenido.
          </p>
        </div>
        <CodeBlock title="src/app/layout.tsx" code={layoutCode} />
      </section>

      <section className="section guide-split" aria-labelledby="theme-title">
        <div>
          <p className="eyebrow">Theming</p>
          <h2 className="section-heading" id="theme-title">
            Variables CSS, no estilos duplicados
          </h2>
          <p className="section-copy">
            El color primario, su canal RGB, los radios y la densidad se propagan mediante variables
            personalizadas sobre `html`.
          </p>
          <p className="section-copy">
            La clave `with-react-bootstrap:theme:v1` guarda solo preferencias de interfaz. El
            formulario no envía ni almacena datos personales.
          </p>
        </div>
        <CodeBlock title="Aplicación del tema" code={themeCode} />
      </section>

      <section className="section" aria-labelledby="migration-title">
        <p className="eyebrow">Migración</p>
        <h2 className="section-heading" id="migration-title">
          Del ejemplo de 2022 al laboratorio actual
        </h2>
        <Table responsive striped className="migration-table mt-4">
          <thead>
            <tr>
              <th>Antes</th>
              <th>Ahora</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>pages/</code> y JavaScript
              </td>
              <td>
                <code>src/app/</code> y TypeScript estricto
              </td>
            </tr>
            <tr>
              <td>React 17</td>
              <td>React 19.3.1</td>
            </tr>
            <tr>
              <td>Bootstrap 4.4.1</td>
              <td>Bootstrap 5.3.9 con variables CSS</td>
            </tr>
            <tr>
              <td>React Bootstrap 1.0.1</td>
              <td>React Bootstrap 3.0.0-beta.7</td>
            </tr>
            <tr>
              <td>Una página de tarjetas</td>
              <td>Cuatro rutas y doce demos interactivos</td>
            </tr>
            <tr>
              <td>Sin lockfile ni pruebas</td>
              <td>Lockfile, Vitest, Testing Library y Playwright</td>
            </tr>
          </tbody>
        </Table>
      </section>

      <section className="section" aria-labelledby="beta-title">
        <p className="eyebrow">Compatibilidad beta</p>
        <h2 className="section-heading" id="beta-title">
          Decisiones explícitas para React Bootstrap 3
        </h2>
        <div className="guide-grid mt-4">
          <Card className="guide-card">
            <div className="card-body">
              <h2 className="card-title">API eliminada</h2>
              <p className="card-text">
                No se usan las props `text` de `Badge` o `Card`. El contenido va como children.
              </p>
            </div>
          </Card>
          <Card className="guide-card">
            <div className="card-body">
              <h2 className="card-title">ProgressBar</h2>
              <p className="card-text">
                Se usan `min`, `max`, `now` y `label`, siguiendo la API de la beta.
              </p>
            </div>
          </Card>
          <Card className="guide-card">
            <div className="card-body">
              <h2 className="card-title">Offcanvas inline</h2>
              <p className="card-text">
                La beta renderiza Offcanvas en el DOM, sin portal al body. El componente se coloca
                cerca de la raíz para evitar recortes.
              </p>
            </div>
          </Card>
        </div>
      </section>

      <section className="section" aria-labelledby="scope-title">
        <p className="eyebrow">Alcance</p>
        <h2 className="section-heading" id="scope-title">
          Qué hace y qué no hace esta demo
        </h2>
        <div className="guide-grid mt-4">
          <Card className="guide-card">
            <div className="card-body">
              <h2 className="card-title">Incluido</h2>
              <p className="card-text">
                SSR, metadatos, componentes interactivos, temas persistentes, accesibilidad,
                responsive y pruebas automatizadas.
              </p>
            </div>
          </Card>
          <Card className="guide-card">
            <div className="card-body">
              <h2 className="card-title">No incluido</h2>
              <p className="card-text">
                Backend, autenticación, base de datos, analítica, CI o despliegue automático.
              </p>
            </div>
          </Card>
          <Card className="guide-card">
            <div className="card-body">
              <h2 className="card-title">Siguiente paso</h2>
              <p className="card-text">
                Abre el playground, cambia el tema y recarga para comprobar la persistencia o vuelve
                a la portada.
              </p>
              <Link href="/playground" className="feature-link">
                Ir al playground →
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </Container>
  );
}
