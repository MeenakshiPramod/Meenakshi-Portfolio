import { contactSchema, cleanLine, fieldErrorsFrom, type FieldErrors } from "./contact-schema";
import { RateLimiter, clientKey } from "./rate-limit";

export type ContactResponse =
  | { ok: true }
  | {
      ok: false;
      code:
        | "bad_request"
        | "invalid"
        | "rate_limited"
        | "not_configured"
        | "send_failed"
        | "forbidden"
        | "too_large";
      message: string;
      fieldErrors?: FieldErrors;
      retryAfterSeconds?: number;
    };

export const limits = {
  perClient: new RateLimiter({ max: 3, windowMs: 10 * 60_000 }),
  global: new RateLimiter({ max: 40, windowMs: 60 * 60_000 }),
};

const MAX_BODY_BYTES = 12_000;

function json(body: ContactResponse, status: number, headers?: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store", ...headers },
  });
}

/** Only accept posts that come from this site's own pages. */
function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non-browser clients; still rate limited and validated
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

export async function handleContact(req: Request): Promise<Response> {
  if (!sameOrigin(req)) {
    return json(
      { ok: false, code: "forbidden", message: "This request did not come from the site." },
      403,
    );
  }

  // Rate limit first, so spam never reaches parsing or the email provider.
  const key = clientKey(req.headers);
  const mine = limits.perClient.check(key);
  const all = limits.global.check("all");
  if (!mine.ok || !all.ok) {
    const ms = !mine.ok ? mine.retryAfterMs : !all.ok ? all.retryAfterMs : 0;
    const seconds = Math.max(1, Math.ceil(ms / 1000));
    return json(
      {
        ok: false,
        code: "rate_limited",
        message:
          "Too many messages from this connection. Wait a few minutes, or email me directly.",
        retryAfterSeconds: seconds,
      },
      429,
      { "retry-after": String(seconds) },
    );
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json(
      { ok: false, code: "too_large", message: "That message is too long to send." },
      413,
    );
  }

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return json(
      { ok: false, code: "bad_request", message: "The form data could not be read." },
      400,
    );
  }

  // Honeypot: bots fill the hidden field. Reply with success so they learn nothing.
  if (
    typeof data === "object" &&
    data !== null &&
    typeof (data as Record<string, unknown>).company === "string" &&
    ((data as Record<string, unknown>).company as string).trim() !== ""
  ) {
    return json({ ok: true }, 200);
  }

  const parsed = contactSchema.safeParse(data);
  if (!parsed.success) {
    return json(
      {
        ok: false,
        code: "invalid",
        message: "Check the highlighted fields and try again.",
        fieldErrors: fieldErrorsFrom(parsed.error),
      },
      422,
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return json(
      {
        ok: false,
        code: "not_configured",
        message: "The contact form is not set up yet. Please email me directly instead.",
      },
      503,
    );
  }

  const { name, email, message } = parsed.data;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: cleanLine(`Portfolio message from ${name}`).slice(0, 120),
        text: `New message from the portfolio contact form\n\nName: ${name}\nEmail: ${email}\n\n${message}\n`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`[contact] Resend responded with status ${res.status}`);
      return json(
        {
          ok: false,
          code: "send_failed",
          message: "Your message could not be sent. Please email me directly instead.",
        },
        502,
      );
    }
  } catch {
    console.error("[contact] Resend request failed");
    return json(
      {
        ok: false,
        code: "send_failed",
        message: "Your message could not be sent. Please email me directly instead.",
      },
      502,
    );
  }

  return json({ ok: true }, 200);
}
