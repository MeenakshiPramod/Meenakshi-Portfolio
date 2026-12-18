export const variant = "btn-skip" as const;

/** Skip link: drops in from the top edge when it receives keyboard focus. */
export function SkipLink({ href = "#main" }: { href?: string }) {
  return (
    <a href={href} className={`btn-base ${variant}`}>
      Skip to content
    </a>
  );
}
