"use client";

import type { KeyboardEventHandler, ReactNode } from "react";

export const variant = "btn-seg" as const;

/** Section tab: a segmented control; the selected segment lifts into a citron pill. */
export function SegTab({
  id,
  controls,
  selected,
  onSelect,
  onKeyDown,
  count,
  children,
}: {
  id: string;
  controls: string;
  selected: boolean;
  onSelect: () => void;
  onKeyDown?: KeyboardEventHandler<HTMLButtonElement>;
  count?: number;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      id={id}
      aria-controls={controls}
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      className={`btn-base ${variant}`}
      onClick={onSelect}
      onKeyDown={onKeyDown}
    >
      {children}
      {count !== undefined ? <span className="btn-seg__count">{count}</span> : null}
    </button>
  );
}
