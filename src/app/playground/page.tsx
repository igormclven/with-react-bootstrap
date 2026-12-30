import type { Metadata } from "next";
import { Container } from "react-bootstrap";

import { ThemePlayground } from "@/components/lab/theme-playground";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Playground de temas",
  description: "Personaliza color, radio, densidad y modo claro/oscuro con Bootstrap 5.3.",
};

export default function PlaygroundPage() {
  return (
    <Container className="page">
      <PageHeader
        eyebrow="Playground"
        title="Diseña el tema en tiempo real"
        description="Los ajustes se guardan en localStorage y se aplican antes del primer paint para evitar parpadeos."
      />
      <ThemePlayground />
    </Container>
  );
}
