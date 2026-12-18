import Link from "next/link";
import { ArrowDown } from "lucide-react";

export const variant = "btn-sweep" as const;

/** "View work": outlined, with a fill that sweeps in from the left. */
export function SweepButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={`btn-base ${variant}`}>
      <span>{children}</span>
      <ArrowDown size={18} aria-hidden="true" />
    </Link>
  );
}
