"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const variant = "btn-flip" as const;

/** Copy email: the label flips over to "Copied". */
export function FlipCopy({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the address is still shown as a mailto link next to this button */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`btn-base ${variant}`}
      data-copied={copied}
      aria-label={label}
    >
      <span className="btn-flip__face btn-flip__face--front" aria-hidden="true">
        <Copy size={16} /> Copy
      </span>
      <span className="btn-flip__face btn-flip__face--back" aria-hidden="true">
        <Check size={16} /> Copied
      </span>
      <span className="sr-only" role="status">
        {copied ? "Email address copied" : ""}
      </span>
    </button>
  );
}
