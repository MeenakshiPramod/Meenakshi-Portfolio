import Link from "next/link";

export const variant = "btn-dot" as const;

/** Nav link: a dot slides in under the label, and stays on the current section. */
export function DotLink({
  href,
  active = false,
  onClick,
  children,
}: {
  href: string;
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={`btn-base ${variant}`}
    >
      {children}
    </Link>
  );
}
