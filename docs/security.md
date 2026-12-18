# Security notes

## Secrets

No secrets are in the repository. `.env.example` lists every variable with empty values. Real values go in `.env.local` (ignored by git) or in the host's environment settings.

## Headers and CSP

Set in `next.config.ts` for every route: Content-Security-Policy, Strict-Transport-Security (production only), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, microphone, geolocation and FLoC off) and `Cross-Origin-Opener-Policy: same-origin`.

**CSP trade-off.** `script-src` is `'self' 'unsafe-inline'`. Next.js emits small inline scripts for hydration, and so does the theme script that stops a flash of the wrong theme. A nonce-based CSP would need every page to render per request, which would turn this static site into a dynamic one and cost performance. The page has no user-generated HTML and no third-party scripts (Plausible is added only when its env var is set, and its domain is added to the policy at that point), so the risk is small. If you add pages that render untrusted content, move to nonces.

## Contact form (`/api/contact`)

- Same-origin check on the request.
- Body capped at 12 KB.
- Server-side Zod validation. Field errors come back as 422 and are shown next to the fields.
- Honeypot field named `company`. A filled honeypot returns a silent 200 and sends nothing.
- Rate limits: 3 messages per client per 10 minutes and 40 per hour in total. The client key is a SHA-256 hash of the address, so addresses are not stored.
- Delivery through Resend with `fetch`. If the env vars are missing the route answers 503 `not_configured` and the form shows a clear message.

**Caveat.** The rate limiter keeps its counters in memory. On a serverless host each instance has its own counters, so the limit is per instance, not global. It stops casual abuse. For a hard guarantee, put the counters in a shared store (Upstash Redis or similar) behind the same `RateLimiter` interface in `lib/rate-limit.ts`.

## "Ask about my work" assistant (phase 2, off by default)

- Needs `FEATURE_ASK_ASSISTANT=true` and `ANTHROPIC_API_KEY`. The UI flag is read at build time, the API route reads it at runtime, so rebuild after changing it.
- Answers only from a corpus built from the `/content` files. If retrieval finds nothing relevant, no model call is made and the answer is a refusal.
- The system prompt treats the visitor's text as data. An input guard rejects common injection patterns. The model must reply in JSON, and every citation must be one of the source ids it was given, otherwise the answer is replaced by a refusal.
- Rate limited like the contact form. Nothing is stored or logged.
- Review its answers yourself before switching it on for visitors.
