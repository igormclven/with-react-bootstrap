"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Alert, Button, Container, Nav, Navbar } from "react-bootstrap";

import { useTheme } from "@/components/theme-provider";

const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/componentes", label: "Componentes" },
  { href: "/playground", label: "Playground" },
  { href: "/guia", label: "Guía" },
];

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { resolvedMode, updateSettings, storageWarning } = useTheme();
  const nextMode = resolvedMode === "dark" ? "light" : "dark";

  return (
    <div className="app-shell">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Navbar expand="lg" className="site-header">
        <Container className="shell-container">
          <Navbar.Brand as={Link} href="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              R
            </span>
            <span>React Bootstrap Lab</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-navigation" />
          <Navbar.Collapse id="main-navigation">
            <Nav className="ms-auto align-items-lg-center gap-lg-1">
              {navigation.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Nav.Link
                    key={item.href}
                    as={Link}
                    href={item.href}
                    active={active}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Nav.Link>
                );
              })}
              <Button
                variant="outline-secondary"
                size="sm"
                className="theme-toggle"
                onClick={() => updateSettings({ mode: nextMode })}
                aria-label={`Activar modo ${nextMode}`}
              >
                <span aria-hidden="true">{resolvedMode === "dark" ? "☀" : "☾"}</span>
                <span className="visually-hidden">Cambiar tema</span>
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main id="contenido" className="main-content">
        {storageWarning ? (
          <Container className="shell-container storage-warning">
            <Alert variant="warning" className="mb-0">
              El navegador bloqueó el almacenamiento local. La demo sigue funcionando, pero los
              ajustes no se conservarán al recargar.
            </Alert>
          </Container>
        ) : null}
        {children}
      </main>

      <footer className="site-footer">
        <Container className="shell-container footer-inner">
          <span>Next.js 16 · React 19 · Bootstrap 5.3</span>
          <span>Demo autocontenida · Sin backend</span>
        </Container>
      </footer>
    </div>
  );
}
