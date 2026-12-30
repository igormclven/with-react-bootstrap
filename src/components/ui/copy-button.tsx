"use client";

import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";

export function CopyButton({ value, label = "Copiar" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Button type="button" variant="outline-secondary" size="sm" onClick={copy} aria-live="polite">
      {copied ? "Copiado" : label}
    </Button>
  );
}
