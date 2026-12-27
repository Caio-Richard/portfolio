"use client";

import { useEffect, useRef, useState } from "react";
import { content } from "@/data/content";
import type { Locale } from "@/data/i18n";

interface CopyButtonProps {
  text: string;
  label: string;
  locale: Locale;
}

export function CopyButton({ text, label, locale }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // O texto também está visível na página, para copiar à mão.
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button type="button" className="button" onClick={copy} aria-live="polite">
      {/* O texto original segura a largura do botão enquanto aparece "Copiado". */}
      <span style={{ visibility: copied ? "hidden" : undefined }}>{label}</span>
      {copied ? <span className="button-done">{content.copied[locale]} ✓</span> : null}
    </button>
  );
}
