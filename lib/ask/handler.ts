import { loadContent } from "@/lib/content";
import { RateLimiter, clientKey } from "@/lib/rate-limit";
import { answerQuestion } from "./answer";
import { buildCorpus } from "./corpus";

export const askLimits = {
  perClient: new RateLimiter({ max: 6, windowMs: 10 * 60_000 }),
  global: new RateLimiter({ max: 120, windowMs: 60 * 60_000 }),
};

function json(body: unknown, status: number, headers?: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store", ...headers },
  });
}

/**
 * Phase 2 assistant endpoint. Off unless FEATURE_ASK_ASSISTANT=true.
 * Stores nothing: questions are never logged or persisted. The API key is read from the environment.
 */
export async function handleAsk(req: Request, fetchImpl?: typeof fetch): Promise<Response> {
  if (process.env.FEATURE_ASK_ASSISTANT !== "true") {
    return json({ message: "Not found." }, 404);
  }

  const origin = req.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.get("host")) return json({ message: "Forbidden." }, 403);
    } catch {
      return json({ message: "Forbidden." }, 403);
    }
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return json({ message: "The assistant is not configured." }, 503);

  const mine = askLimits.perClient.check(clientKey(req.headers));
  const all = askLimits.global.check("all");
  if (!mine.ok || !all.ok) {
    const ms = !mine.ok ? mine.retryAfterMs : !all.ok ? all.retryAfterMs : 0;
    const seconds = Math.max(1, Math.ceil(ms / 1000));
    return json(
      { message: "Too many questions. Please try again in a few minutes." },
      429,
      { "retry-after": String(seconds) },
    );
  }

  const raw = await req.text();
  if (raw.length > 2000) return json({ message: "That question is too long." }, 413);

  let question: unknown;
  try {
    question = (JSON.parse(raw) as { question?: unknown }).question;
  } catch {
    return json({ message: "The question could not be read." }, 400);
  }

  try {
    const result = await answerQuestion(question, buildCorpus(loadContent()), {
      apiKey,
      model: process.env.ANTHROPIC_MODEL,
      fetchImpl,
    });
    return json(result, 200);
  } catch {
    return json({ message: "The assistant is unavailable right now." }, 502);
  }
}
