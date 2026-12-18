"use client";

import { m, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Tag = "h1" | "h2" | "h3";

/**
 * Words rise through an overflow mask once, when the heading scrolls into view.
 * Server markup is fully visible, so the text reads without JavaScript or with reduced motion.
 */
export function MaskedHeading({
  as: Tag = "h2",
  children,
  className = "",
  id,
}: {
  as?: Tag;
  children: string;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) setArmed(true);
  }, []);

  const shown = !armed || inView;
  const words = children.split(" ");

  return (
    <Tag ref={ref} id={id} className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.14em] align-top -mb-[0.14em]">
            <m.span
              className="inline-block"
              initial={false}
              animate={{ y: shown ? "0%" : "115%" }}
              transition={
                shown && armed
                  ? { duration: 0.75, delay: i * 0.045, ease: [0.22, 0.61, 0.36, 1] }
                  : { duration: 0 }
              }
            >
              {word}
            </m.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
