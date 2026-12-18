"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { PingButton } from "./buttons/ping-button";

type Answer = {
  answer: string;
  citations: { id: string; section: string; href: string }[];
  refused: boolean;
};

/** Phase 2. Rendered only when FEATURE_ASK_ASSISTANT=true on the server. Stores nothing. */
export function AskAssistant() {
  const id = useId();
  const [question, setQuestion] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<Answer | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (question.trim().length < 3) return;
    setPending(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const body = await res.json();
      if (!res.ok) setError(body.message ?? "The assistant is unavailable right now.");
      else setResult(body as Answer);
    } catch {
      setError("The assistant is unavailable right now.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <h3 className="display text-2xl">Ask about my work</h3>
      <p className="text-muted mt-2 max-w-[44ch]">
        Answers come only from the content on this site, and cite the section they came from.
        Nothing you type is stored.
      </p>
      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <label htmlFor={id} className="mono text-muted block">
          Your question
        </label>
        <input
          id={id}
          className="field"
          value={question}
          maxLength={300}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <PingButton pending={pending} disabled={question.trim().length < 3} />
      </form>
      <div aria-live="polite" className="mt-4">
        {error ? <p className="text-danger">{error}</p> : null}
        {result ? (
          <div>
            <p className={result.refused ? "text-muted" : ""}>{result.answer}</p>
            {result.citations.length > 0 ? (
              <ul className="mono text-faint mt-3 flex flex-wrap gap-x-4">
                {result.citations.map((c) => (
                  <li key={c.id}>
                    <Link href={c.href} className="underline underline-offset-4">
                      {c.section}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
