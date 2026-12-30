"use client";

import { useState } from "react";
import { Accordion, Button, Modal, Offcanvas, Tab, Tabs } from "react-bootstrap";

import { GalleryCard } from "@/components/lab/gallery-card";

export function NavigationDemos() {
  const [modalOpen, setModalOpen] = useState(false);
  const [offcanvasOpen, setOffcanvasOpen] = useState(false);

  return (
    <>
      <GalleryCard
        number="05"
        title="Accordion"
        description="Secciones desplegables con una sola respuesta abierta."
      >
        <Accordion defaultActiveKey="0">
          <Accordion.Item eventKey="0">
            <Accordion.Header>¿Qué versión de Bootstrap usa?</Accordion.Header>
            <Accordion.Body>
              Bootstrap 5.3.9, con variables CSS y modo oscuro nativo.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="1">
            <Accordion.Header>¿Se necesita una hoja de estilos propia?</Accordion.Header>
            <Accordion.Body>
              No para los componentes. Solo añadimos tokens y estilos del lab.
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </GalleryCard>

      <GalleryCard
        number="06"
        title="Tabs"
        description="Navegación local entre paneles con estado sincronizado."
      >
        <Tabs defaultActiveKey="componentes" id="gallery-tabs" className="mb-3">
          <Tab eventKey="componentes" title="Componentes">
            <p className="mb-0 text-secondary">
              Compone botones, formularios y feedback con una API consistente.
            </p>
          </Tab>
          <Tab eventKey="tema" title="Tema">
            <p className="mb-0 text-secondary">
              Las variables CSS se propagan a todos los componentes.
            </p>
          </Tab>
          <Tab eventKey="ssr" title="SSR">
            <p className="mb-0 text-secondary">
              El servidor entrega HTML útil antes de hidratar React.
            </p>
          </Tab>
        </Tabs>
      </GalleryCard>

      <GalleryCard
        number="07"
        title="Modal"
        description="Diálogo con foco atrapado, cierre por Escape y fondo."
      >
        <Button variant="primary" onClick={() => setModalOpen(true)}>
          Abrir modal
        </Button>
        <Modal show={modalOpen} onHide={() => setModalOpen(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Confirmar demostración</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Este modal no realiza ninguna acción remota. Solo demuestra el comportamiento y la
            accesibilidad del componente.
          </Modal.Body>
          <Modal.Footer>
            <Button variant="outline-secondary" onClick={() => setModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="primary" onClick={() => setModalOpen(false)}>
              Entendido
            </Button>
          </Modal.Footer>
        </Modal>
      </GalleryCard>

      <GalleryCard
        number="08"
        title="Offcanvas"
        description="Panel lateral inline, alineado con el comportamiento de la beta."
      >
        <Button variant="outline-primary" onClick={() => setOffcanvasOpen(true)}>
          Abrir panel lateral
        </Button>
        <Offcanvas show={offcanvasOpen} onHide={() => setOffcanvasOpen(false)} placement="end">
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>Detalles del lab</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <p>
              React Bootstrap 3 beta renderiza este Offcanvas inline en el DOM, sin portal al cuerpo
              del documento.
            </p>
            <Button variant="primary" onClick={() => setOffcanvasOpen(false)}>
              Cerrar panel
            </Button>
          </Offcanvas.Body>
        </Offcanvas>
      </GalleryCard>
    </>
  );
}
