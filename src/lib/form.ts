export type DemoRole = "diseno" | "frontend" | "producto" | "otro";

export type DemoFormValues = {
  name: string;
  email: string;
  role: DemoRole;
  message: string;
  accept: boolean;
};

export type DemoFormInput = Omit<DemoFormValues, "role"> & {
  role: DemoRole | "";
};

export type DemoFormErrors = Partial<Record<keyof DemoFormValues, string>>;

export const EMPTY_DEMO_FORM: DemoFormInput = {
  name: "",
  email: "",
  role: "",
  message: "",
  accept: false,
};

export function validateDemoForm(values: DemoFormInput): DemoFormErrors {
  const errors: DemoFormErrors = {};
  const name = values.name.trim();
  const message = values.message.trim();

  if (name.length < 2 || name.length > 80) {
    errors.name = "Escribe un nombre de entre 2 y 80 caracteres.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Escribe un email válido.";
  }

  if (!["diseno", "frontend", "producto", "otro"].includes(values.role)) {
    errors.role = "Selecciona un perfil.";
  }

  if (message.length < 10 || message.length > 500) {
    errors.message = "Escribe un mensaje de entre 10 y 500 caracteres.";
  }

  if (!values.accept) {
    errors.accept = "Necesitamos tu consentimiento para continuar.";
  }

  return errors;
}
