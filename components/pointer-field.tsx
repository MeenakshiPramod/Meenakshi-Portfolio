"use client";

import { useEffect, useRef } from "react";
import { useMotionAllowed } from "@/lib/use-motion-allowed";

/**
 * Hero background: a field of dots that brighten around the pointer (see .dotfield).
 * Without a pointer or with reduced motion it rests as a quiet static pattern.
 */
export function PointerField() {
  const ref = useRef<HTMLDivElement>(null);
  const allowed = useMotionAllowed();

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host || !allowed) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = host.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    host.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", onMove);
    };
  }, [allowed]);

  return <div ref={ref} className="dotfield" aria-hidden="true" />;
}
