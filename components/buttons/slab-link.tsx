import Link from "next/link";

export const variant = "btn-slab" as const;

/** "Read case study": the label slides and a rule extends. */
export function SlabLink({
  href,
  label,
  children,
}: {
  href: string;
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} aria-label={label} className={`btn-base ${variant}`}>
      <span className="btn-slab__label">{children}</span>
      <span className="btn-slab__rule" aria-hidden="true" />
    </Link>
  );
}
