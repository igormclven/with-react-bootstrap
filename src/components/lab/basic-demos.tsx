"use client";

import { useState } from "react";
import { Alert, Badge, Button, Form, Spinner } from "react-bootstrap";

import { GalleryCard } from "@/components/lab/gallery-card";

export function BasicDemos() {
  const [clicks, setClicks] = useState(0);
  const [alertVisible, setAlertVisible] = useState(true);
  const [checked, setChecked] = useState(true);
  const [range, setRange] = useState(45);

  return (
    <>
      <GalleryCard
        number="01"
        title="Buttons"
        description="Variantes, tamaños y estados deshabilitados sobre las clases de Bootstrap."
      >
        <div className="button-demo-grid">
          <Button variant="primary" onClick={() => setClicks((value) => value + 1)}>
            Primario · {clicks}
          </Button>
          <Button variant="outline-secondary">Secundario</Button>
          <Button variant="success">Éxito</Button>
          <Button variant="danger" disabled>
            Deshabilitado
          </Button>
        </div>
      </GalleryCard>

      <GalleryCard
        number="02"
        title="Badges"
        description="Etiquetas semánticas para estados, categorías y contadores."
      >
        <div className="badge-demo-list">
          <Badge bg="primary">Nuevo</Badge>
          <Badge bg="success">Estable</Badge>
          <Badge bg="warning" className="text-dark">
            Beta
          </Badge>
          <Badge bg="danger">Error</Badge>
          <Badge bg="secondary" pill>
            12 componentes
          </Badge>
        </div>
      </GalleryCard>

      <GalleryCard
        number="03"
        title="Alerts"
        description="Mensajes contextuales con cierre accesible y `aria-live`."
      >
        {alertVisible ? (
          <Alert variant="info" onClose={() => setAlertVisible(false)} dismissible>
            <Alert.Heading>Renderizado del servidor</Alert.Heading>
            <p className="mb-0">Este contenido ya existe en el HTML inicial.</p>
          </Alert>
        ) : (
          <Button variant="outline-info" onClick={() => setAlertVisible(true)}>
            Mostrar alerta
          </Button>
        )}
      </GalleryCard>

      <GalleryCard
        number="04"
        title="Form controls"
        description="Checks, switches y rangos con estado controlado en React."
      >
        <Form>
          <Form.Check
            type="switch"
            id="gallery-switch"
            label="Animaciones activadas"
            checked={checked}
            onChange={(event) => setChecked(event.target.checked)}
          />
          <Form.Group controlId="gallery-range" className="mt-3">
            <Form.Label>Intensidad: {range}%</Form.Label>
            <Form.Range value={range} onChange={(event) => setRange(Number(event.target.value))} />
          </Form.Group>
          <div className="mt-2">
            <Spinner animation="border" size="sm" className="me-2" />
            <span className="text-secondary">Cargando datos locales…</span>
          </div>
        </Form>
      </GalleryCard>
    </>
  );
}
