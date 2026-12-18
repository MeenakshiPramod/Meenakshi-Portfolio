"use client";

import { Search } from "lucide-react";
import { useSyncExternalStore } from "react";

export const variant = "btn-cmd" as const;

const noop = () => () => {};
const isMac = () => /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);

/** Search trigger: field-shaped, with a keyboard hint whose key presses on hover. */
export function CmdButton({ onOpen }: { onOpen: () => void }) {
  const mac = useSyncExternalStore(noop, isMac, () => false);
  return (
    <button
      type="button"
      className={`btn-base ${variant}`}
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-keyshortcuts="Control+K Meta+K"
    >
      <Search size={16} aria-hidden="true" />
      <span>Search</span>
      <span aria-hidden="true" className="kbd">
        {mac ? "⌘K" : "Ctrl K"}
      </span>
    </button>
  );
}
