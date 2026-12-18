"use client";

import { m, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState } from "react";

export const variant = "btn-ring" as const;

const R = 25;
const C = 2 * Math.PI * R;

/** Back to top: a small ring that fills with scroll progress. */
export function RingButton() {
  const { scrollYProgress, scrollY } = useScroll();
  const offset = useTransform(scrollYProgress, (v) => C * (1 - v));
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 600));

  return (
    <button
      type="button"
      className={`btn-base ${variant} no-print`}
      data-visible={visible}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg className="btn-ring__svg" viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="28" cy="28" r={R} fill="none" stroke="var(--line-strong)" strokeWidth="2" />
        <m.circle
          cx="28"
          cy="28"
          r={R}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={C}
          style={{ strokeDashoffset: offset }}
        />
      </svg>
      <ArrowUp className="btn-ring__arrow" size={20} aria-hidden="true" />
    </button>
  );
}
