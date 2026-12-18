import type { ReactNode } from "react";

/** A page section: an eyebrow chip, then the content across the full width of the wrap. */
export function Section({
  id,
  channel,
  labelledBy,
  children,
}: {
  id: string;
  channel: string;
  labelledBy: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className="section">
      <div className="wrap">
        <p className="eyebrow">{channel}</p>
        <div className="mt-7">{children}</div>
      </div>
    </section>
  );
}
