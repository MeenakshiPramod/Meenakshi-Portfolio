"use client";

import type { ReactNode } from "react";
import { useMotionAllowed } from "@/lib/use-motion-allowed";

/** Tilts its content up to a few degrees toward the pointer, then eases back flat. */
export function Tilt({
  children,
  max = 4,
  className = "",
}: {
  children: ReactNode;
  max?: number;
  className?: string;
}) {
  const allowed = useMotionAllowed();
  return (
    <div
      className={`tilt ${className}`}
      style={{ perspective: "1000px" }}
      onPointerMove={(e) => {
        if (!allowed || e.pointerType !== "mouse") return;
        const el = e.currentTarget.firstElementChild as HTMLElement | null;
        if (!el) return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `rotateY(${px * max * 2}deg) rotateX(${-py * max * 2}deg)`;
      }}
      onPointerLeave={(e) => {
        const el = e.currentTarget.firstElementChild as HTMLElement | null;
        if (el) el.style.transform = "";
      }}
    >
      <div style={{ transition: "transform 300ms cubic-bezier(0.22,0.61,0.36,1)" }}>{children}</div>
    </div>
  );
}
