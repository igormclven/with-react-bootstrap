import type { Metadata } from "next";
import { Container } from "react-bootstrap";

import { ComponentGallery } from "@/components/lab/component-gallery";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Componentes",
  description: "Galería interactiva de React Bootstrap 3 beta con Next.js 16 y React 19.",
};

export default function ComponentsPage() {
  return (
    <Container className="page">
      <PageHeader
        eyebrow="Galería"
        title="Componentes que puedes tocar"
        description="Doce demos reales con estado, teclado y comportamiento responsive. No son capturas: cada control funciona."
      />
      <ComponentGallery />
    </Container>
  );
}
