import { createHash } from "node:crypto";

export type RateLimitResult = { ok: true; remaining: number } | { ok: false; retryAfterMs: number };

type Options = { max: number; windowMs: number; now?: number };

/**
 * Sliding-window limiter held in memory. Good for a single server or a warm serverless
 * instance. Each cold instance starts empty, so treat it as a speed bump, not a guarantee.
 * Put a shared store (for example Upstash Redis) behind this interface if abuse appears.
 */
export class RateLimiter {
  private hits = new Map<string, number[]>();

  constructor(private readonly defaults: { max: number; windowMs: number }) {}

  check(key: string, opts: Partial<Options> = {}): RateLimitResult {
    const max = opts.max ?? this.defaults.max;
    const windowMs = opts.windowMs ?? this.defaults.windowMs;
    const now = opts.now ?? Date.now();
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < windowMs);

    if (recent.length >= max) {
      this.hits.set(key, recent);
      const oldest = recent[0] ?? now;
      return { ok: false, retryAfterMs: Math.max(0, windowMs - (now - oldest)) };
    }

    recent.push(now);
    this.hits.set(key, recent);
    this.sweep(now, windowMs);
    return { ok: true, remaining: max - recent.length };
  }

  reset() {
    this.hits.clear();
  }

  /** Drops idle keys so the map cannot grow without bound. */
  private sweep(now: number, windowMs: number) {
    if (this.hits.size < 500) return;
    for (const [key, times] of this.hits) {
      if (times.every((t) => now - t >= windowMs)) this.hits.delete(key);
    }
  }
}

/** Hashes the client address so raw IPs are never kept in memory or logs. */
export function clientKey(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || headers.get("x-real-ip") || "unknown";
  return createHash("sha256").update(ip).digest("hex").slice(0, 24);
}
