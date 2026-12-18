import { z } from "zod";

/** Strips control characters and collapses whitespace so nothing can inject headers or noise. */
export function cleanLine(value: string): string {
  return value
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export const contactSchema = z.object({
  name: z
    .string({ error: "Enter your name." })
    .transform(cleanLine)
    .pipe(z.string().min(2, "Enter your name.").max(80, "Keep your name under 80 characters.")),
  email: z
    .string({ error: "Enter your email address." })
    .transform((v) => v.trim())
    .pipe(
      z
        .string()
        .max(254, "That email address is too long.")
        .email("Enter a valid email address, like name@example.com."),
    ),
  message: z
    .string({ error: "Write a message." })
    .transform((v) => v.replace(/\r\n/g, "\n").trim())
    .pipe(
      z
        .string()
        .min(20, "Write at least 20 characters so I know how to help.")
        .max(4000, "Keep your message under 4000 characters."),
    ),
  /** Honeypot. Real visitors never see or fill this field. */
  company: z.string().max(200).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

/** Flattens a Zod error into one message per field. */
export function fieldErrorsFrom(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if ((key === "name" || key === "email" || key === "message") && !out[key]) {
      out[key] = issue.message;
    }
  }
  return out;
}
