import { describe, expect, it } from "vitest";

import { EMPTY_DEMO_FORM, validateDemoForm, type DemoFormInput } from "@/lib/form";

const validForm: DemoFormInput = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  role: "frontend",
  message: "Quiero probar el laboratorio.",
  accept: true,
};

describe("demo form validation", () => {
  it("reports every required field", () => {
    const errors = validateDemoForm(EMPTY_DEMO_FORM);
    expect(Object.keys(errors)).toEqual(["name", "email", "role", "message", "accept"]);
  });

  it("accepts a complete form", () => {
    expect(validateDemoForm(validForm)).toEqual({});
  });

  it("rejects malformed email and short messages", () => {
    const errors = validateDemoForm({
      ...validForm,
      email: "ada@",
      message: "corto",
    });
    expect(errors.email).toBeDefined();
    expect(errors.message).toBeDefined();
  });
});
