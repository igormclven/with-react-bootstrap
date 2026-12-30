import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { SiteShell } from "@/components/site-shell";
import { ThemeProvider } from "@/components/theme-provider";
import { themeBootstrapScript } from "@/lib/theme-script";

import "bootstrap/dist/css/bootstrap.min.css";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "React Bootstrap Lab · Next.js 16 + Bootstrap 5.3",
    template: "%s · React Bootstrap Lab",
  },
  description:
    "Laboratorio autocontenido de React Bootstrap con Next.js 16, React 19, SSR, componentes interactivos y temas personalizables.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7FC" },
    { media: "(prefers-color-scheme: dark)", color: "#0D0C14" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
      </head>
      <body>
        <ThemeProvider>
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
