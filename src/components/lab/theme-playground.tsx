"use client";

import { Alert, Badge, Button, ButtonGroup, Card, Form, ProgressBar } from "react-bootstrap";

import { CodeBlock } from "@/components/ui/code-block";
import { useTheme } from "@/components/theme-provider";
import { getThemeCssSnippet } from "@/lib/theme-css";
import type { ThemeMode } from "@/lib/theme";

const modes: { value: ThemeMode; label: string }[] = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Oscuro" },
  { value: "system", label: "Sistema" },
];

export function ThemePlayground() {
  const { settings, resolvedMode, updateSettings, resetSettings } = useTheme();

  return (
    <div className="playground-grid">
      <Card className="playground-panel">
        <Card.Body>
          <div className="playground-heading">
            <div>
              <p className="eyebrow">Controles</p>
              <h2 className="section-heading">Ajusta el sistema visual</h2>
            </div>
            <Badge bg="secondary">Tema {resolvedMode}</Badge>
          </div>

          <Form.Group className="playground-control" controlId="theme-mode">
            <Form.Label>Modo de color</Form.Label>
            <ButtonGroup aria-label="Modo de color" className="w-100">
              {modes.map((mode) => (
                <Button
                  key={mode.value}
                  type="button"
                  variant={settings.mode === mode.value ? "primary" : "outline-secondary"}
                  aria-pressed={settings.mode === mode.value}
                  onClick={() => updateSettings({ mode: mode.value })}
                >
                  {mode.label}
                </Button>
              ))}
            </ButtonGroup>
            <Form.Text muted>
              El modo sistema sigue `prefers-color-scheme` en tiempo real.
            </Form.Text>
          </Form.Group>

          <Form.Group className="playground-control" controlId="theme-primary">
            <Form.Label>Color primario</Form.Label>
            <div className="color-control">
              <Form.Control
                type="color"
                value={settings.primary}
                onChange={(event) => updateSettings({ primary: event.target.value.toUpperCase() })}
                aria-label="Color primario"
              />
              <code>{settings.primary}</code>
            </div>
          </Form.Group>

          <Form.Group className="playground-control" controlId="theme-radius">
            <Form.Label>Radio de borde: {settings.radius}px</Form.Label>
            <Form.Range
              min={0}
              max={24}
              value={settings.radius}
              onChange={(event) => updateSettings({ radius: Number(event.target.value) })}
            />
          </Form.Group>

          <Form.Group className="playground-control" controlId="theme-density">
            <Form.Label>Densidad</Form.Label>
            <Form.Select
              value={settings.density}
              onChange={(event) =>
                updateSettings({
                  density: event.target.value === "compact" ? "compact" : "comfortable",
                })
              }
            >
              <option value="comfortable">Cómoda</option>
              <option value="compact">Compacta</option>
            </Form.Select>
          </Form.Group>

          <Button variant="outline-secondary" onClick={resetSettings}>
            Restaurar defaults
          </Button>
        </Card.Body>
      </Card>

      <div className="playground-preview-column">
        <Card className="playground-panel preview-card">
          <Card.Body>
            <div className="preview-card-header">
              <div>
                <p className="eyebrow">Vista previa</p>
                <h2 className="section-heading">Todo cambia a la vez</h2>
              </div>
              <Badge bg="success">SSR + CSS vars</Badge>
            </div>
            <p className="section-copy">
              Botones, enlaces, alerts, inputs y bordes comparten los mismos tokens. El color de
              texto del botón se ajusta al contraste.
            </p>
            <div className="preview-card-actions">
              <Button variant="primary">Acción primaria</Button>
              <Button variant="outline-secondary">Secundario</Button>
              <Button variant="link">Enlace</Button>
            </div>
            <Alert variant="info" className="mt-4 mb-4">
              Este Alert usa el tema activo y el radio configurado.
            </Alert>
            <Form.Group controlId="preview-email" className="mb-3">
              <Form.Label>Email de ejemplo</Form.Label>
              <Form.Control type="email" placeholder="nombre@example.com" />
            </Form.Group>
            <ProgressBar now={64} label="64%" aria-label="Progreso de vista previa" />
          </Card.Body>
        </Card>

        <CodeBlock title="CSS generado" code={getThemeCssSnippet(settings)} />
      </div>
    </div>
  );
}
