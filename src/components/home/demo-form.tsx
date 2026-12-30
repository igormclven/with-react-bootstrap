"use client";

import { useState, type FormEvent } from "react";
import { Alert, Button, Form } from "react-bootstrap";

import {
  EMPTY_DEMO_FORM,
  validateDemoForm,
  type DemoFormErrors,
  type DemoFormInput,
} from "@/lib/form";

export function DemoForm() {
  const [values, setValues] = useState<DemoFormInput>(EMPTY_DEMO_FORM);
  const [errors, setErrors] = useState<DemoFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = <Key extends keyof DemoFormInput>(key: Key, value: DemoFormInput[Key]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setSubmitted(false);
  };

  const focusFirstError = (nextErrors: DemoFormErrors) => {
    const first = Object.keys(nextErrors)[0];
    if (!first) return;
    window.requestAnimationFrame(() => {
      document.getElementById(`demo-${first}`)?.focus();
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateDemoForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      focusFirstError(nextErrors);
      return;
    }

    setSubmitted(true);
  };

  const reset = () => {
    setValues(EMPTY_DEMO_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <Form className="form-card" onSubmit={onSubmit} noValidate>
      <div className="form-intro">
        <h2>Prueba el formulario</h2>
        <p>Validación local, errores accesibles y estado de éxito.</p>
      </div>

      {submitted ? (
        <Alert variant="success" aria-live="polite">
          ¡Todo listo! La demo validó los datos, pero no envió ninguna petición.
        </Alert>
      ) : null}

      <Form.Group className="mb-3" controlId="demo-name">
        <Form.Label>Nombre</Form.Label>
        <Form.Control
          type="text"
          value={values.name}
          onChange={(event) => update("name", event.target.value)}
          isInvalid={Boolean(errors.name)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "demo-name-error" : undefined}
          autoComplete="name"
          placeholder="Ada Lovelace"
        />
        <Form.Control.Feedback type="invalid" id="demo-name-error">
          {errors.name}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="demo-email">
        <Form.Label>Email</Form.Label>
        <Form.Control
          type="email"
          value={values.email}
          onChange={(event) => update("email", event.target.value)}
          isInvalid={Boolean(errors.email)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "demo-email-error" : undefined}
          autoComplete="email"
          placeholder="ada@example.com"
        />
        <Form.Control.Feedback type="invalid" id="demo-email-error">
          {errors.email}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="demo-role">
        <Form.Label>Perfil</Form.Label>
        <Form.Select
          value={values.role}
          onChange={(event) => update("role", event.target.value as DemoFormInput["role"])}
          isInvalid={Boolean(errors.role)}
          aria-invalid={Boolean(errors.role)}
          aria-describedby={errors.role ? "demo-role-error" : undefined}
        >
          <option value="">Selecciona una opción</option>
          <option value="diseno">Diseño</option>
          <option value="frontend">Frontend</option>
          <option value="producto">Producto</option>
          <option value="otro">Otro</option>
        </Form.Select>
        <Form.Control.Feedback type="invalid" id="demo-role-error">
          {errors.role}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="demo-message">
        <Form.Label>Mensaje</Form.Label>
        <Form.Control
          as="textarea"
          rows={4}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          isInvalid={Boolean(errors.message)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "demo-message-error" : undefined}
          placeholder="Cuéntanos qué quieres probar…"
        />
        <Form.Control.Feedback type="invalid" id="demo-message-error">
          {errors.message}
        </Form.Control.Feedback>
        <Form.Text muted>{values.message.trim().length}/500 caracteres</Form.Text>
      </Form.Group>

      <Form.Group className="mb-3" controlId="demo-accept">
        <Form.Check
          type="checkbox"
          checked={values.accept}
          onChange={(event) => update("accept", event.target.checked)}
          isInvalid={Boolean(errors.accept)}
          aria-invalid={Boolean(errors.accept)}
          aria-describedby={errors.accept ? "demo-accept-error" : undefined}
          label="Entiendo que esta demo no envía ni almacena mis datos."
        />
        <Form.Control.Feedback type="invalid" id="demo-accept-error">
          {errors.accept}
        </Form.Control.Feedback>
      </Form.Group>

      <div className="form-actions">
        <Button type="submit" variant="primary">
          Validar formulario
        </Button>
        <Button type="button" variant="outline-secondary" onClick={reset}>
          Limpiar
        </Button>
      </div>
    </Form>
  );
}
