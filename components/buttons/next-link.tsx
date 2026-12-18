import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const variant = "btn-next" as const;

/** Next project: the title shifts right and the arrow disc fills. */
export function NextLink({
  href,
  title,
  kicker,
}: {
  href: string;
  title: string;
  kicker: string;
}) {
  return (
    <Link href={href} className={`btn-base ${variant}`}>
      <span className="btn-next__title block">
        <span className="mono block text-faint">{kicker}</span>
        <span className="display block text-4xl md:text-6xl">{title}</span>
      </span>
      <span className="btn-next__disc" aria-hidden="true">
        <ArrowRight size={22} />
      </span>
    </Link>
  );
}
