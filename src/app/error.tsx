"use client";

import { Button, Container } from "react-bootstrap";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <Container className="page state-page">
      <p className="eyebrow">Error</p>
      <h1 className="page-title">Algo se ha roto</h1>
      <p className="page-lead">
        La página no pudo renderizarse. Puedes volver a intentarlo sin perder los ajustes guardados
        en el navegador.
      </p>
      <Button className="mt-4" variant="primary" onClick={reset}>
        Reintentar
      </Button>
    </Container>
  );
}
