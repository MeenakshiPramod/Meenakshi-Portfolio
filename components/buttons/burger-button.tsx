"use client";

export const variant = "btn-burger" as const;

/** Mobile menu button: three bars fold into a cross. */
export function BurgerButton({
  expanded,
  controls,
  onClick,
}: {
  expanded: boolean;
  controls: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`btn-base ${variant}`}
      aria-expanded={expanded}
      aria-controls={controls}
      aria-label={expanded ? "Close menu" : "Open menu"}
      onClick={onClick}
    >
      <span className="btn-burger__bars" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
    </button>
  );
}
