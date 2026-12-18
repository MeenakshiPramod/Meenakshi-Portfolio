"use client";

import { AnimatePresence, m } from "framer-motion";
import { CircleAlert } from "lucide-react";
import { useRef, useState } from "react";
import { KeyButton, type KeyState } from "../buttons/key-button";
import type { ContactResponse } from "@/lib/contact-handler";
import type { FieldErrors } from "@/lib/contact-schema";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; email: string }
  | { kind: "error"; message: string; fieldErrors?: FieldErrors };

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const form = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
      company: String(data.get("company") ?? ""),
    };
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json()) as ContactResponse;
      if (body.ok) {
        setStatus({ kind: "sent", email: payload.email });
        form.current?.reset();
        return;
      }
      setStatus({ kind: "error", message: body.message, fieldErrors: body.fieldErrors });
      if (body.fieldErrors) {
        const first = (["name", "email", "message"] as const).find((k) => body.fieldErrors?.[k]);
        if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      }
    } catch {
      setStatus({
        kind: "error",
        message: `The message did not go through. Check your connection and try again, or email ${email}.`,
      });
    }
  }

  const errors = status.kind === "error" ? (status.fieldErrors ?? {}) : {};
  const keyState: KeyState =
    status.kind === "sending" ? "sending" : status.kind === "sent" ? "sent" : "idle";

  return (
    <form
      ref={form}
      onSubmit={onSubmit}
      noValidate
      className="space-y-5"
      aria-describedby="form-status"
    >
      <div>
        <label htmlFor="cf-name" className="mono mb-2 block text-muted">
          Your name
        </label>
        <input
          id="cf-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={80}
          className="field"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "cf-name-err" : undefined}
        />
        {errors.name ? (
          <p id="cf-name-err" className="mt-2 text-sm text-danger">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="cf-email" className="mono mb-2 block text-muted">
          Your email
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          className="field"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "cf-email-err" : undefined}
        />
        {errors.email ? (
          <p id="cf-email-err" className="mt-2 text-sm text-danger">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="cf-message" className="mono mb-2 block text-muted">
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={6}
          required
          maxLength={4000}
          className="field resize-y"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "cf-message-err" : undefined}
        />
        {errors.message ? (
          <p id="cf-message-err" className="mt-2 text-sm text-danger">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div className="sr-only-hp" aria-hidden="true">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
        <KeyButton state={keyState} />
        <div id="form-status" className="min-h-6 max-w-[40ch]" aria-live="polite">
          <AnimatePresence mode="wait">
            {status.kind === "sent" ? (
              <m.p
                key="sent"
                role="status"
                className="text-ok"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                Message sent. I will reply to {status.email}.
              </m.p>
            ) : status.kind === "error" ? (
              <m.p
                key="error"
                role="alert"
                className="flex items-start gap-2 text-danger"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <CircleAlert size={18} className="mt-0.5 flex-none" aria-hidden="true" />
                <span>{status.message}</span>
              </m.p>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}
