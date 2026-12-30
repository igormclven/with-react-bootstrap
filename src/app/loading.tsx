import { Container, Spinner } from "react-bootstrap";

export default function Loading() {
  return (
    <Container className="page state-page">
      <Spinner animation="border" variant="primary" />
      <p className="mt-3 mb-0 text-secondary" aria-live="polite">
        Cargando el laboratorio…
      </p>
    </Container>
  );
}
