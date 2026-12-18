import type { ReactNode } from "react";

/** A page section: channel name in the margin column, content on the 12-column grid. */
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
      <div className="wrap grid gap-x-6 gap-y-8 md:grid-cols-12">
        <div className="md:col-span-2">
          <p className="channel md:sticky md:top-24">{channel}</p>
        </div>
        <div className="md:col-span-10">{children}</div>
      </div>
    </section>
  );
}
