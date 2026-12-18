import { describe, expect, it } from "vitest";
import { RateLimiter, clientKey } from "@/lib/rate-limit";

describe("rate limiter", () => {
  it("allows up to max hits inside the window, then blocks", () => {
    const rl = new RateLimiter({ max: 2, windowMs: 1000 });
    expect(rl.check("a", { now: 0 })).toEqual({ ok: true, remaining: 1 });
    expect(rl.check("a", { now: 100 })).toEqual({ ok: true, remaining: 0 });
    const blocked = rl.check("a", { now: 200 });
    expect(blocked.ok).toBe(false);
    if (!blocked.ok) expect(blocked.retryAfterMs).toBe(800);
  });

  it("frees capacity once the window has passed", () => {
    const rl = new RateLimiter({ max: 1, windowMs: 1000 });
    rl.check("a", { now: 0 });
    expect(rl.check("a", { now: 500 }).ok).toBe(false);
    expect(rl.check("a", { now: 1001 }).ok).toBe(true);
  });

  it("keeps keys separate", () => {
    const rl = new RateLimiter({ max: 1, windowMs: 1000 });
    rl.check("a", { now: 0 });
    expect(rl.check("b", { now: 0 }).ok).toBe(true);
  });

  it("does not count blocked attempts against the window", () => {
    const rl = new RateLimiter({ max: 1, windowMs: 1000 });
    rl.check("a", { now: 0 });
    rl.check("a", { now: 400 });
    rl.check("a", { now: 800 });
    expect(rl.check("a", { now: 1001 }).ok).toBe(true);
  });

  it("hashes client addresses and uses the first forwarded address", () => {
    const h = new Headers({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" });
    const key = clientKey(h);
    expect(key).not.toContain("203");
    expect(key).toHaveLength(24);
    expect(clientKey(new Headers({ "x-forwarded-for": "203.0.113.7" }))).toBe(key);
    expect(clientKey(new Headers())).toHaveLength(24);
  });
});
