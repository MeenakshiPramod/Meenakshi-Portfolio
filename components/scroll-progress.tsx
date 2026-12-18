"use client";

import { m, useScroll, useSpring } from "framer-motion";
import { useMotionAllowed } from "@/lib/use-motion-allowed";

/** A 2px citron line along the top edge that fills as the page scrolls. */
export function ScrollProgress() {
  const allowed = useMotionAllowed();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  if (!allowed) return null;
  return <m.div aria-hidden="true" className="scroll-line no-print" style={{ scaleX }} />;
}
