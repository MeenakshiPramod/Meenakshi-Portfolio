"use client";

import { Printer } from "lucide-react";

export const variant = "btn-march" as const;

/** Print resume: a dashed frame that marches on hover. */
export function MarchButton({ children }: { children: React.ReactNode }) {
  return (
    <button type="button" className={`btn-base ${variant}`} onClick={() => window.print()}>
      <svg className="btn-march__frame" aria-hidden="true">
        <rect x="0.75" y="0.75" rx="3" />
      </svg>
      <Printer size={17} aria-hidden="true" />
      <span>{children}</span>
    </button>
  );
}
