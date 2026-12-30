import Link from "next/link";
import { Container } from "react-bootstrap";

export default function NotFound() {
  return (
    <Container className="page state-page">
      <p className="eyebrow">404</p>
      <h1 className="page-title">Esta ruta no existe</h1>
      <p className="page-lead">
        Puede que el enlace haya cambiado. Vuelve al inicio para seguir explorando el laboratorio.
      </p>
      <Link href="/" className="btn btn-primary mt-4">
        Volver al inicio
      </Link>
    </Container>
  );
}
