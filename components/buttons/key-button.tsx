"use client";

import { AnimatePresence, m } from "framer-motion";
import { Check, Send } from "lucide-react";

export const variant = "btn-key" as const;

export type KeyState = "idle" | "sending" | "sent";

/** "Send message": presses in like a physical key and stays down once sent. */
export function KeyButton({ state }: { state: KeyState }) {
  return (
    <button
      type="submit"
      className={`btn-base ${variant}`}
      data-state={state}
      disabled={state !== "idle"}
      aria-live="polite"
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={state}
          className="inline-flex items-center gap-2.5"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
        >
          {state === "sent" ? (
            <>
              <Check size={18} aria-hidden="true" /> Sent
            </>
          ) : state === "sending" ? (
            "Sending"
          ) : (
            <>
              Send message <Send size={17} aria-hidden="true" />
            </>
          )}
        </m.span>
      </AnimatePresence>
    </button>
  );
}
