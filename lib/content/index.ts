import fs from "node:fs";
import path from "node:path";
import {
  educationFileSchema,
  experienceSchema,
  projectSchema,
  siteSchema,
  skillsFileSchema,
  todosSchema,
  valuesSchema,
  type EducationFile,
  type EvidenceRef,
  type ExperienceItem,
  type Project,
  type Site,
  type Todo,
  type Value,
  type SkillsFile,
} from "./schema";

const CONTENT_DIR = path.join(process.cwd(), "content");

function readJson(...parts: string[]): unknown {
  const file = path.join(CONTENT_DIR, ...parts);
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

export type Content = {
  site: Site;
  experience: ExperienceItem[];
  skills: SkillsFile;
  values: Value[];
  education: EducationFile;
  projects: Project[];
  todos: Todo[];
};

let cache: Content | null = null;

/** Loads and validates every content file. Throws a readable error on bad content. */
export function loadContent(): Content {
  if (cache && process.env.NODE_ENV === "production") return cache;

  const projectDir = path.join(CONTENT_DIR, "projects");
  const projects = fs
    .readdirSync(projectDir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => projectSchema.parse(readJson("projects", f)))
    .sort((a, b) => a.order - b.order);

  const content: Content = {
    site: siteSchema.parse(readJson("site.json")),
    experience: experienceSchema.parse(readJson("experience.json")),
    skills: skillsFileSchema.parse(readJson("skills.json")),
    values: valuesSchema.parse(readJson("values.json")),
    education: educationFileSchema.parse(readJson("education.json")),
    projects,
    todos: todosSchema.parse(readJson("todos.json")),
  };
  cache = content;
  return content;
}

export function getProject(slug: string): Project | undefined {
  return loadContent().projects.find((p) => p.slug === slug);
}

export type ResolvedRef = EvidenceRef & { title: string; href: string | null };

/** Turns an evidence reference into a display title and an in-page link. */
export function resolveRef(ref: EvidenceRef, content: Content = loadContent()): ResolvedRef {
  switch (ref.kind) {
    case "experience": {
      const e = content.experience.find((x) => x.id === ref.id);
      return { ...ref, title: e ? `${e.role}, ${e.org}` : ref.id, href: e ? "/#experience" : null };
    }
    case "project": {
      const p = content.projects.find((x) => x.slug === ref.id);
      return { ...ref, title: p ? p.title : ref.id, href: p ? `/projects/${p.slug}` : null };
    }
    case "certification": {
      const c = content.education.certifications.find((x) => x.id === ref.id);
      return { ...ref, title: c ? `${c.title}, ${c.issuer}` : ref.id, href: c ? c.url : null };
    }
  }
}

export function allTodos(content: Content = loadContent()): Todo[] {
  const projectTodos = content.projects.flatMap((p) =>
    p.todos.map((t) => ({ id: t.id, area: `Project: ${p.title}`, note: t.note })),
  );
  return [...content.todos, ...projectTodos];
}

/** Todos are shown on the page in development, or when SHOW_TODOS is set. */
export function showTodos(): boolean {
  return process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_TODOS === "true";
}
