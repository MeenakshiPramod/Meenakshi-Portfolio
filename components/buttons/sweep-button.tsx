import Link from "next/link";
import { ArrowDown } from "lucide-react";

export const variant = "btn-sweep" as const;

/** "View work": a citron pill; a pale band sweeps across it and the arrow drops. */
export function SweepButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={`btn-base ${variant}`}>
      <span>{children}</span>
      <span className="btn-sweep__disc">
        <ArrowDown size={16} aria-hidden="true" />
      </span>
    </Link>
  );
}
