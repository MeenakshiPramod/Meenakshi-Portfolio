import type { Content } from "@/lib/content";

export type Chunk = {
  id: string;
  /** Human-readable section name used in citations. */
  section: string;
  /** In-site link to the section. */
  href: string;
  text: string;
};

/** Builds the only text the assistant may answer from: the site's own content files. */
export function buildCorpus(content: Content): Chunk[] {
  const { site, experience, projects, skills, education } = content;
  const chunks: Chunk[] = [];

  chunks.push({
    id: "about",
    section: "About",
    href: "/#about",
    text: `${site.name}, ${site.role}, ${site.location}. ${site.headline} ${site.about.paragraphs.join(" ")} ${site.about.facts
      .map((f) => `${f.label}: ${f.value}`)
      .join(". ")}`,
  });

  for (const e of experience) {
    chunks.push({
      id: `experience-${e.id}`,
      section: `Experience: ${e.org}`,
      href: "/#experience",
      text: `${e.role} at ${e.org}, ${e.location}, ${e.dateLabel}. ${e.summary} ${e.bullets.join(" ")}`,
    });
  }

  for (const p of projects) {
    const c = p.caseStudy;
    const parts = [
      `${p.title}: ${p.subtitle}. Status: ${p.status}.`,
      p.role ?? "",
      p.summary,
      ...(c.problem ?? []),
      ...(c.built ?? []),
      ...(c.decisions ?? []).map((d) => `${d.title}. ${d.body} Trade-off: ${d.tradeoff}`),
      ...(c.results ?? []).map((r) => `${r.value}: ${r.label}`),
      p.stack.map((s) => s.label).join(", "),
    ];
    chunks.push({
      id: `project-${p.slug}`,
      section: `Project: ${p.title}`,
      href: `/projects/${p.slug}`,
      text: parts.filter(Boolean).join(" "),
    });
  }

  for (const g of skills.groups) {
    const items = skills.skills.filter((s) => s.group === g.id);
    chunks.push({
      id: `skills-${g.id}`,
      section: `Skills: ${g.title}`,
      href: "/#skills",
      text: `${g.title}. ${g.blurb} ${items
        .map(
          (s) =>
            `${s.label}${s.usedIn.length ? ` (used in: ${s.usedIn.map((u) => u.note).join(" ")})` : ""}`,
        )
        .join("; ")}`,
    });
  }

  chunks.push({
    id: "education",
    section: "Education and certifications",
    href: "/#about",
    text: `${education.education
      .map(
        (e) =>
          `${e.degree}, ${e.school}, ${e.dateLabel}${e.status ? ` (${e.status})` : ""}. ${e.detail ?? ""}`,
      )
      .join(" ")} ${education.certifications
      .map((c) => `${c.title}, ${c.issuer}, ${c.dateLabel}.`)
      .join(" ")}`,
  });

  chunks.push({
    id: "contact",
    section: "Contact",
    href: "/#contact",
    text: `Email: ${site.email}. LinkedIn: ${site.links.linkedin}. GitHub: ${site.links.github}. Based in ${site.location}.`,
  });

  return chunks;
}
