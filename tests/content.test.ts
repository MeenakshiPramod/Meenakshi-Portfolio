import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { allTodos, loadContent, resolveRef } from "@/lib/content";
import { CASE_SECTIONS, type CaseSection } from "@/lib/content/schema";
import { brandIcons } from "@/lib/icons/brand.generated";
import { lineIcons } from "@/lib/icons/line";
import { toolMap } from "@/lib/icons/tools";

const content = loadContent();

describe("content schema", () => {
  it("loads and validates every content file", () => {
    expect(content.site.name).toBe("Meenakshi Pramod");
    expect(content.projects.length).toBe(4);
  });

  it("has unique ids and slugs", () => {
    const ids = [
      ...content.experience.map((e) => e.id),
      ...content.projects.map((p) => p.slug),
      ...content.skills.skills.map((s) => s.id),
      ...content.values.map((v) => v.id),
    ];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("puts the projects in the requested order, with Finance Operations Copilot marked in progress", () => {
    expect(content.projects.map((p) => p.title)).toEqual([
      "Finance Operations Copilot",
      "CodeMind AI",
      "Aristotle",
      "DEFENDER",
    ]);
    expect(content.projects[0]?.status).toBe("in-progress");
  });

  it("only references skill groups, jobs, projects and certifications that exist", () => {
    const groups = new Set(content.skills.groups.map((g) => g.id));
    for (const s of content.skills.skills) {
      expect(groups.has(s.group), `skill ${s.id} group`).toBe(true);
      for (const ref of s.usedIn) {
        expect(resolveRef(ref, content).href, `${s.id} -> ${ref.kind}:${ref.id}`).not.toBeNull();
      }
    }
    for (const v of content.values) {
      for (const ref of v.evidence) {
        expect(resolveRef(ref, content).href, `${v.id} -> ${ref.id}`).not.toBeNull();
      }
    }
  });

  it("resolves every icon key to a real icon", () => {
    const keys = [
      ...content.skills.skills.map((s) => s.icon),
      ...content.projects.flatMap((p) => p.stack.map((s) => s.icon)),
      ...Object.values(toolMap).map((t) => t.icon),
    ];
    for (const key of keys) {
      const [set, name] = key.split(":");
      if (set === "si") expect(brandIcons[name!], key).toBeDefined();
      else expect(lineIcons[name!], key).toBeDefined();
    }
    for (const e of content.experience) {
      for (const t of e.tools) expect(toolMap[t], `tool ${t}`).toBeDefined();
    }
  });

  it("gives every architecture edge two real nodes", () => {
    for (const p of content.projects) {
      const arch = p.caseStudy.architecture;
      if (!arch) continue;
      const ids = new Set(arch.nodes.map((n) => n.id));
      for (const e of arch.edges) {
        expect(ids.has(e.from), `${p.slug}: ${e.from}`).toBe(true);
        expect(ids.has(e.to), `${p.slug}: ${e.to}`).toBe(true);
      }
    }
  });

  it("gives every case study section either content or a TODO", () => {
    for (const p of content.projects) {
      for (const s of CASE_SECTIONS as readonly CaseSection[]) {
        const v = p.caseStudy[s];
        const filled = Array.isArray(v) ? v.length > 0 : Boolean(v);
        const todo = p.todos.some((t) => t.section === s);
        expect(filled || todo, `${p.slug} / ${s} has neither content nor a TODO`).toBe(true);
      }
    }
  });

  it("does not claim a finished case study for the in-progress project", () => {
    const fin = content.projects.find((p) => p.slug === "finance-ops-copilot")!;
    expect(fin.caseStudy.results ?? []).toHaveLength(0);
    expect(fin.links.github).toBeUndefined();
    expect(fin.links.demo).toBeUndefined();
  });

  it("lists every TODO id in README.md", () => {
    const readmePath = path.join(process.cwd(), "README.md");
    expect(fs.existsSync(readmePath), "README.md must exist").toBe(true);
    const readme = fs.readFileSync(readmePath, "utf8");
    for (const t of allTodos(content)) {
      expect(readme.includes(`\`${t.id}\``), `README.md is missing TODO \`${t.id}\``).toBe(true);
    }
  });
});
