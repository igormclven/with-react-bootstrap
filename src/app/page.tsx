import Link from "next/link";
import { Badge, Button, Card, Col, Container, ProgressBar, Row } from "react-bootstrap";

import { DemoForm } from "@/components/home/demo-form";
import { CodeBlock } from "@/components/ui/code-block";
import { SectionHeading } from "@/components/ui/section-heading";

const highlights = [
  {
    icon: "◈",
    title: "Componentes reales",
    copy: "Doce demos interactivos con la API de React Bootstrap 3 beta.",
    href: "/componentes",
    link: "Explorar la galería",
  },
  {
    icon: "◐",
    title: "Temas sin parpadeo",
    copy: "Claro, oscuro y sistema con color, radio y densidad persistentes.",
    href: "/playground",
    link: "Abrir el playground",
  },
  {
    icon: "↗",
    title: "SSR desde el primer render",
    copy: "App Router, metadatos, islas cliente y una base TypeScript estricta.",
    href: "/guia",
    link: "Leer la guía",
  },
];

const stats = [
  { value: "12", label: "demos de componentes" },
  { value: "4", label: "rutas públicas" },
  { value: "0", label: "servicios externos" },
];

export default function HomePage() {
  return (
    <Container className="page">
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <Badge bg="primary" className="mb-3">
            Next.js 16 · React 19 · Bootstrap 5.3
          </Badge>
          <h1 id="hero-title" className="hero-title">
            Un laboratorio para <span>React Bootstrap.</span>
          </h1>
          <p className="hero-copy">
            Componentes accesibles, temas personalizables y SSR en una demo práctica, tipada y lista
            para explorar.
          </p>
          <div className="hero-actions">
            <Link href="/componentes" className="btn btn-primary btn-lg">
              Ver componentes
            </Link>
            <Link href="/playground" className="btn btn-outline-secondary btn-lg">
              Personalizar tema
            </Link>
          </div>
          <div className="hero-meta">
            <Badge bg="light" className="text-dark">
              TypeScript estricto
            </Badge>
            <Badge bg="light" className="text-dark">
              Sin backend
            </Badge>
            <Badge bg="light" className="text-dark">
              Responsive
            </Badge>
          </div>
        </div>

        <div className="hero-preview" aria-label="Vista previa del laboratorio">
          <div className="preview-window">
            <div className="preview-bar" aria-hidden="true">
              <span className="preview-dot" />
              <span className="preview-dot" />
              <span className="preview-dot" />
              <span>react-bootstrap-lab</span>
            </div>
            <div className="preview-body">
              <p className="preview-kicker mb-0">Vista previa</p>
              <p className="preview-title">Tu tema, tus reglas.</p>
              <p className="preview-copy mb-0">
                Cambia el color primario y observa cómo Bootstrap 5.3 actualiza botones, enlaces y
                estados.
              </p>
              <div className="preview-controls">
                <Button variant="primary" size="sm">
                  Acción primaria
                </Button>
                <Button variant="outline-secondary" size="sm">
                  Secundario
                </Button>
                <Badge bg="success">SSR listo</Badge>
              </div>
              <ProgressBar now={72} label="72%" className="mt-4" aria-label="Progreso de ejemplo" />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Cifras del ejemplo">
        <div className="stat-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="features-title">
        <SectionHeading
          eyebrow="Explora"
          title="Todo conectado en un solo ejemplo"
          description="La portada es solo el comienzo: cada enlace abre una parte funcional del laboratorio."
        />
        <div className="feature-grid mt-4" id="features-title">
          {highlights.map((item) => (
            <Card className="feature-card" key={item.title}>
              <span className="feature-icon" aria-hidden="true">
                {item.icon}
              </span>
              <h3 className="feature-title">{item.title}</h3>
              <p className="feature-copy">{item.copy}</p>
              <Link className="feature-link" href={item.href}>
                {item.link} →
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="form-title">
        <Row className="g-4 align-items-start">
          <Col lg={5}>
            <p className="eyebrow">Formularios</p>
            <h2 id="form-title" className="section-heading">
              Validación clara, sin fingir un backend
            </h2>
            <p className="section-copy">
              Controles de React Bootstrap con errores inline, foco accesible y un estado de éxito
              explícitamente local.
            </p>
            <CodeBlock
              title="React Bootstrap + TypeScript"
              code={`<Form.Group controlId="demo-email">\n  <Form.Label>Email</Form.Label>\n  <Form.Control type="email" isInvalid={Boolean(errors.email)} />\n</Form.Group>`}
            />
          </Col>
          <Col lg={7}>
            <DemoForm />
          </Col>
        </Row>
      </section>
    </Container>
  );
}
