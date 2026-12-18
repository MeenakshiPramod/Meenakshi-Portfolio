"use client";

import { ArrowUp } from "lucide-react";

export const variant = "btn-ping" as const;

/** Ask assistant send (phase 2): a ring pings while an answer is pending. */
export function PingButton({ pending, disabled }: { pending: boolean; disabled?: boolean }) {
  return (
    <button
      type="submit"
      className={`btn-base ${variant}`}
      data-state={pending ? "pending" : "idle"}
      disabled={disabled || pending}
    >
      {pending ? "Asking" : "Ask"} <ArrowUp size={16} aria-hidden="true" />
    </button>
  );
}
