"use client";

import { m, useMotionValue, useSpring } from "framer-motion";
import type { ReactNode } from "react";
import { useMotionAllowed } from "@/lib/use-motion-allowed";

/**
 * Pulls its child a few pixels toward the pointer while the pointer is near, then lets go.
 * Pure decoration: the child stays a normal link or button and keyboard focus is unaffected.
 */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const allowed = useMotionAllowed();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  return (
    <m.div
      className="inline-block"
      style={allowed ? { x: sx, y: sy } : undefined}
      onPointerMove={(e) => {
        if (!allowed || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </m.div>
  );
}
