import { z } from "zod";

/** Reference to real evidence: a job, a project or a certification. */
export const evidenceRefSchema = z.object({
  kind: z.enum(["experience", "project", "certification"]),
  id: z.string().min(1),
  note: z.string().min(8),
});

/** "si:python" is a brand icon, "lucide:Database" is a line icon. */
export const iconKeySchema = z.string().regex(/^(si|lucide):[A-Za-z0-9]+$/);

const httpsUrl = z
  .string()
  .url()
  .refine((u) => u.startsWith("https://"), "must be https");

export const siteSchema = z.object({
  name: z.string(),
  initials: z.string().max(3),
  role: z.string(),
  headline: z.string(),
  intro: z.string(),
  resumeTitle: z.string(),
  resumeSummary: z.string(),
  location: z.string(),
  timezone: z.string(),
  email: z.string().email(),
  links: z.object({ linkedin: httpsUrl, github: httpsUrl }),
  resumeFile: z.string().startsWith("/"),
  seo: z.object({
    title: z.string().max(70),
    description: z.string().min(50).max(170),
  }),
  nav: z.array(z.object({ label: z.string(), href: z.string().startsWith("#") })).min(3),
  about: z.object({
    heading: z.string(),
    paragraphs: z.array(z.string()).min(1),
    facts: z.array(z.object({ label: z.string(), value: z.string() })).min(1),
  }),
  contact: z.object({ heading: z.string(), body: z.string() }),
});

export const experienceItemSchema = z.object({
  id: z.string(),
  role: z.string(),
  org: z.string(),
  monogram: z.string().min(1).max(3),
  location: z.string(),
  start: z.string().regex(/^\d{4}-\d{2}$/),
  end: z
    .string()
    .regex(/^\d{4}-\d{2}$/)
    .nullable(),
  dateLabel: z.string(),
  summary: z.string(),
  bullets: z.array(z.string()).min(1),
  tools: z.array(z.string()),
});
export const experienceSchema = z.array(experienceItemSchema).min(1);

export const skillGroupSchema = z.object({
  id: z.string(),
  title: z.string(),
  blurb: z.string(),
});

export const skillSchema = z.object({
  id: z.string(),
  label: z.string(),
  group: z.string(),
  icon: iconKeySchema,
  usedIn: z.array(evidenceRefSchema),
});

export const skillsFileSchema = z.object({
  groups: z.array(skillGroupSchema).min(1),
  skills: z.array(skillSchema).min(1),
});

export const valueSchema = z.object({
  id: z.string(),
  title: z.string(),
  body: z.string(),
  evidence: z.array(evidenceRefSchema).min(1),
});
export const valuesSchema = z.array(valueSchema).min(1);

export const educationFileSchema = z.object({
  education: z.array(
    z.object({
      id: z.string(),
      degree: z.string(),
      school: z.string(),
      dateLabel: z.string(),
      status: z.string().nullable(),
      detail: z.string().nullable(),
    }),
  ),
  certifications: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      issuer: z.string(),
      dateLabel: z.string(),
      url: httpsUrl,
    }),
  ),
});

export const todoSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  area: z.string(),
  note: z.string().min(10),
});
export const todosSchema = z.array(todoSchema);

export const projectTodoSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  section: z.enum([
    "links",
    "stack",
    "problem",
    "built",
    "architecture",
    "decisions",
    "results",
    "improve",
    "other",
  ]),
  note: z.string().min(10),
});

export const architectureSchema = z.object({
  caption: z.string(),
  nodes: z
    .array(
      z.object({
        id: z.string(),
        label: z.string(),
        sub: z.string(),
        col: z.number().int().min(0),
        row: z.number().min(0),
      }),
    )
    .min(2),
  edges: z.array(z.object({ from: z.string(), to: z.string(), label: z.string().optional() })),
});

export const caseStudySchema = z.object({
  problem: z.array(z.string()).optional(),
  built: z.array(z.string()).optional(),
  architecture: architectureSchema.optional(),
  decisions: z
    .array(z.object({ title: z.string(), body: z.string(), tradeoff: z.string() }))
    .optional(),
  results: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
  improve: z.array(z.string()).optional(),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  order: z.number().int(),
  title: z.string(),
  subtitle: z.string(),
  status: z.enum(["shipped", "in-progress"]),
  role: z.string().optional(),
  summary: z.string(),
  links: z.object({ github: httpsUrl.optional(), demo: httpsUrl.optional() }),
  stack: z.array(z.object({ label: z.string(), icon: iconKeySchema })),
  caseStudy: caseStudySchema,
  todos: z.array(projectTodoSchema),
});

export type SkillsFile = z.infer<typeof skillsFileSchema>;
export type Site = z.infer<typeof siteSchema>;
export type ExperienceItem = z.infer<typeof experienceItemSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type Value = z.infer<typeof valueSchema>;
export type Project = z.infer<typeof projectSchema>;
export type EvidenceRef = z.infer<typeof evidenceRefSchema>;
export type Architecture = z.infer<typeof architectureSchema>;
export type Todo = z.infer<typeof todoSchema>;
export type ProjectTodo = z.infer<typeof projectTodoSchema>;
export type EducationFile = z.infer<typeof educationFileSchema>;

/** Case study sections every project must either fill or mark as a todo. */
export const CASE_SECTIONS = [
  "problem",
  "built",
  "architecture",
  "decisions",
  "results",
  "improve",
] as const;
export type CaseSection = (typeof CASE_SECTIONS)[number];
