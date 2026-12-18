"use client";

import { m, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

/**
 * Scroll moment 2 of 2: a thin rail beside the experience list fills as it scrolls past.
 * The list itself is server-rendered and fully visible; only the rail animates.
 */
export function TimelineRail({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <div ref={ref} className="relative pl-6 md:pl-10">
      <span aria-hidden="true" className="bg-line absolute top-0 bottom-0 left-0 w-px" />
      <m.span
        aria-hidden="true"
        className="bg-accent absolute top-0 bottom-0 left-0 w-0.5 origin-top"
        style={{ scaleY }}
      />
      {children}
    </div>
  );
}
