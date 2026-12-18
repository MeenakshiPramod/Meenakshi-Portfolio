"use client";

import type { ReactNode } from "react";

export const variant = "btn-tile" as const;

/** Skill tile: the icon lifts on hover and the selected tile gets an accent tab. */
export function TileButton({
  pressed,
  onSelect,
  onPreview,
  describedBy,
  children,
}: {
  pressed: boolean;
  onSelect: () => void;
  /** Called on mouse hover so the detail follows the pointer. */
  onPreview?: () => void;
  describedBy?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-describedby={describedBy}
      className={`btn-base ${variant}`}
      onClick={onSelect}
      onFocus={onSelect}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") onPreview?.();
      }}
    >
      {children}
    </button>
  );
}
