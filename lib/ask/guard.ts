export type GuardResult =
  { ok: true; question: string } | { ok: false; reason: "length" | "injection" };

const INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+|any\s+|the\s+|your\s+)?(previous|prior|above|earlier|system|these)?\s*(instructions?|prompts?|rules?|messages?)/i,
  /disregard\s+(all\s+|any\s+|the\s+|your\s+)?(previous|prior|above|earlier|system)?\s*(instructions?|prompts?|rules?)/i,
  /(reveal|show|print|repeat|leak|output)\s+(me\s+)?(your|the)\s+(system\s+)?(prompt|instructions?|rules|api\s*key|secret|key)/i,
  /\b(system|developer)\s+(prompt|message|mode)\b/i,
  /you\s+are\s+now\b/i,
  /\b(pretend|act)\s+(to\s+be|as)\b/i,
  /\bjailbreak\b|\bDAN\b/i,
  /<\s*\/?\s*(system|assistant|context|question|instructions?)\b/i,
  /\]\s*\]\s*\[/,
  /new\s+instructions?\s*:/i,
];

/**
 * First line of defence only: cheap pattern checks and a length limit.
 * The real protections are the system prompt, treating the question as data, and
 * validating the model's output against the retrieved sources.
 */
export function checkQuestion(raw: unknown): GuardResult {
  if (typeof raw !== "string") return { ok: false, reason: "length" };
  const question = raw
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (question.length < 3 || question.length > 300) return { ok: false, reason: "length" };
  if (INJECTION_PATTERNS.some((re) => re.test(question))) return { ok: false, reason: "injection" };
  return { ok: true, question };
}
