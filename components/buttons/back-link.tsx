import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const variant = "btn-back" as const;

/** Back link: the arrow slides left. */
export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={`btn-base ${variant}`}>
      <ArrowLeft size={16} aria-hidden="true" />
      <span>{children}</span>
    </Link>
  );
}
