"use client";

import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Children, useRef, useSyncExternalStore, type ReactNode } from "react";
import { useMotionAllowed } from "@/lib/use-motion-allowed";

const query = "(min-width: 768px)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const wide = () => window.matchMedia(query).matches;

function StackItem({
  index,
  total,
  progress,
  active,
  children,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  active: boolean;
  children: ReactNode;
}) {
  // Each card shrinks a little as the cards after it slide over it.
  const scale = useTransform(progress, [index / total, 1], [1, 1 - 0.045 * (total - 1 - index)]);
  return (
    <li className="stack-card" style={{ "--n": index } as React.CSSProperties}>
      <m.div style={active ? { scale, transformOrigin: "top center" } : undefined}>
        {children}
      </m.div>
    </li>
  );
}

/**
 * Scroll moment: on wide screens each card pins under the header and the next one slides over it.
 * Everything is in normal flow, so on small screens or with reduced motion it is a plain list.
 */
export function StackList({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const allowed = useMotionAllowed();
  const isWide = useSyncExternalStore(subscribe, wide, () => false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 30%", "end 75%"] });
  const items = Children.toArray(children);

  return (
    <ol ref={ref} className="space-y-6 md:space-y-10">
      {items.map((c, i) => (
        <StackItem
          key={i}
          index={i}
          total={items.length}
          progress={scrollYProgress}
          active={allowed && isWide}
        >
          {c}
        </StackItem>
      ))}
    </ol>
  );
}
