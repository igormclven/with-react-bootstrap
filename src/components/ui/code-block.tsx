import type { ReactNode } from "react";

import { CopyButton } from "@/components/ui/copy-button";

type CodeBlockProps = {
  code: string;
  title?: string;
  children?: ReactNode;
};

export function CodeBlock({ code, title = "Código", children }: CodeBlockProps) {
  return (
    <div className="code-block">
      <div className="code-block-header">
        <span>{title}</span>
        <CopyButton value={code} />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
      {children}
    </div>
  );
}
