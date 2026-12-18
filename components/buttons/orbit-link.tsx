import type { ReactNode } from "react";

export const variant = "btn-orbit" as const;

/** Social icon: a circle that tilts and shows its label. */
export function OrbitLink({
  href,
  label,
  external = true,
  children,
}: {
  href: string;
  label: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className={`btn-base ${variant}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      <span className="btn-orbit__label" aria-hidden="true">
        {label}
      </span>
    </a>
  );
}
