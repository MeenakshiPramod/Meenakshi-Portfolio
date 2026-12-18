import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { contactSchema, cleanLine, fieldErrorsFrom } from "@/lib/contact-schema";
import { handleContact, limits } from "@/lib/contact-handler";

const valid = {
  name: "Sam Lee",
  email: "sam@example.com",
  message: "Hello Meenakshi, I would like to talk about an AI project.",
  company: "",
};

describe("contact validation", () => {
  it("accepts a valid message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("trims and cleans values", () => {
    const r = contactSchema.parse({ ...valid, name: "  Sam\r\nLee  " });
    expect(r.name).toBe("Sam Lee");
    expect(cleanLine("a\u0000b\n c")).toBe("a b c");
  });

  it.each([
    ["name", { name: "" }],
    ["name", { name: "x".repeat(81) }],
    ["email", { email: "not-an-email" }],
    ["email", { email: "" }],
    ["message", { message: "short" }],
    ["message", { message: "x".repeat(4001) }],
  ])("rejects a bad %s", (field, patch) => {
    const r = contactSchema.safeParse({ ...valid, ...patch });
    expect(r.success).toBe(false);
    if (!r.success) expect(fieldErrorsFrom(r.error)[field as "name"]).toBeTruthy();
  });

  it("returns readable messages", () => {
    const r = contactSchema.safeParse({ ...valid, email: "nope" });
    if (r.success) throw new Error("expected failure");
    expect(fieldErrorsFrom(r.error).email).toMatch(/valid email/i);
  });
});

function post(body: unknown, headers: Record<string, string> = {}) {
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      host: "localhost:3000",
      "x-forwarded-for": "203.0.113.7",
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("contact route", () => {
  const env = { ...process.env };
  beforeEach(() => {
    limits.perClient.reset();
    limits.global.reset();
    process.env.RESEND_API_KEY = "re_test";
    process.env.CONTACT_TO_EMAIL = "me@example.com";
    process.env.CONTACT_FROM_EMAIL = "Site <site@example.com>";
  });
  afterEach(() => {
    process.env = { ...env };
    vi.unstubAllGlobals();
  });

  it("sends through Resend and returns ok", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const res = await handleContact(post(valid));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe("https://api.resend.com/emails");
    expect((init as RequestInit).headers).toMatchObject({ authorization: "Bearer re_test" });
    const sent = JSON.parse((init as RequestInit).body as string);
    expect(sent.reply_to).toBe("sam@example.com");
    expect(sent.to).toEqual(["me@example.com"]);
  });

  it("silently accepts honeypot posts without sending anything", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const res = await handleContact(post({ ...valid, company: "Spam Inc" }));
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns field errors with status 422", async () => {
    const res = await handleContact(post({ ...valid, email: "bad" }));
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.fieldErrors.email).toBeTruthy();
  });

  it("rate limits after three messages from one client", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 200 })));
    for (let i = 0; i < 3; i++) expect((await handleContact(post(valid))).status).toBe(200);
    const res = await handleContact(post(valid));
    expect(res.status).toBe(429);
    expect(res.headers.get("retry-after")).toBeTruthy();
    // a different client is unaffected
    const other = await handleContact(post(valid, { "x-forwarded-for": "198.51.100.9" }));
    expect(other.status).toBe(200);
  });

  it("says so clearly when email is not configured", async () => {
    delete process.env.RESEND_API_KEY;
    const res = await handleContact(post(valid));
    expect(res.status).toBe(503);
    expect((await res.json()).code).toBe("not_configured");
  });

  it("reports a send failure when Resend errors", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 500 })));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await handleContact(post(valid));
    expect(res.status).toBe(502);
    expect((await res.json()).code).toBe("send_failed");
  });

  it("rejects cross-origin posts and malformed or oversized bodies", async () => {
    expect((await handleContact(post(valid, { origin: "https://evil.example" }))).status).toBe(403);
    expect((await handleContact(post("{not json"))).status).toBe(400);
    expect((await handleContact(post({ ...valid, message: "x".repeat(13_000) }))).status).toBe(413);
  });
});
