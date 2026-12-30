"use client";

import { useState } from "react";
import {
  Button,
  Dropdown,
  Pagination,
  ProgressBar,
  Table,
  Toast,
  ToastContainer,
} from "react-bootstrap";

import { GalleryCard } from "@/components/lab/gallery-card";

const rows = [
  { name: "Router", status: "Listo", category: "Navegación" },
  { name: "Tema", status: "Listo", category: "UI" },
  { name: "Formulario", status: "Listo", category: "Datos" },
  { name: "Modal", status: "Beta", category: "Feedback" },
  { name: "Offcanvas", status: "Beta", category: "Navegación" },
  { name: "Toast", status: "Listo", category: "Feedback" },
];

export function FeedbackDemos() {
  const [selected, setSelected] = useState("Producción");
  const [toastVisible, setToastVisible] = useState(false);
  const [page, setPage] = useState(1);
  const [progress, setProgress] = useState(35);
  const pageRows = rows.slice((page - 1) * 3, page * 3);

  return (
    <>
      <GalleryCard
        number="09"
        title="Dropdown"
        description="Selección contextual con evento y valor controlado."
      >
        <Dropdown onSelect={(eventKey) => setSelected(String(eventKey))}>
          <Dropdown.Toggle id="gallery-dropdown" variant="outline-primary">
            Entorno: {selected}
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item eventKey="Producción">Producción</Dropdown.Item>
            <Dropdown.Item eventKey="Preview">Preview</Dropdown.Item>
            <Dropdown.Item eventKey="Local">Local</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </GalleryCard>

      <GalleryCard
        number="10"
        title="Toasts"
        description="Notificaciones no bloqueantes con cierre manual."
      >
        <Button variant="primary" onClick={() => setToastVisible(true)}>
          Mostrar notificación
        </Button>
        <ToastContainer className="toast-demo-container" position="bottom-end">
          <Toast
            show={toastVisible}
            onClose={() => setToastVisible(false)}
            aria-live="polite"
            aria-atomic="true"
          >
            <Toast.Header closeButton>
              <strong className="me-auto">React Bootstrap Lab</strong>
              <small>Ahora</small>
            </Toast.Header>
            <Toast.Body>La demo funciona completamente en el navegador.</Toast.Body>
          </Toast>
        </ToastContainer>
      </GalleryCard>

      <GalleryCard
        number="11"
        title="Table + Pagination"
        description="Datos locales, paginación y estados semánticos."
      >
        <Table striped hover responsive size="sm" className="gallery-table">
          <thead>
            <tr>
              <th>Componente</th>
              <th>Categoría</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row) => (
              <tr key={row.name}>
                <td>{row.name}</td>
                <td>{row.category}</td>
                <td>
                  <span className={`status-dot ${row.status === "Beta" ? "is-beta" : ""}`} />
                  {row.status}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
        <Pagination size="sm" className="mb-0" aria-label="Paginación de la tabla">
          <Pagination.Item active={page === 1} onClick={() => setPage(1)}>
            1
          </Pagination.Item>
          <Pagination.Item active={page === 2} onClick={() => setPage(2)}>
            2
          </Pagination.Item>
        </Pagination>
      </GalleryCard>

      <GalleryCard
        number="12"
        title="Progress + Spinner"
        description="Progreso controlado y estados de carga accesibles."
      >
        <ProgressBar
          now={progress}
          max={100}
          min={0}
          label={`${progress}%`}
          aria-label="Progreso de la demostración"
        />
        <div className="progress-demo-actions">
          <Button
            size="sm"
            variant="outline-secondary"
            onClick={() => setProgress((value) => Math.max(0, value - 10))}
          >
            -10%
          </Button>
          <Button
            size="sm"
            variant="primary"
            onClick={() => setProgress((value) => Math.min(100, value + 10))}
          >
            +10%
          </Button>
        </div>
      </GalleryCard>
    </>
  );
}
