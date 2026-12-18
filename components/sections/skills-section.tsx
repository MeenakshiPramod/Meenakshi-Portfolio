import Link from "next/link";
import { MaskedHeading } from "../masked-heading";
import { Section } from "../section";
import { SkillsGrid, type SkillView } from "./skills";
import { TodoNote } from "../todo-note";
import { resolveRef, type Content } from "@/lib/content";

export function SkillsSection({ content }: { content: Content }) {
  const skills: SkillView[] = content.skills.skills.map((s) => ({
    id: s.id,
    label: s.label,
    group: s.group,
    icon: s.icon,
    usedIn: s.usedIn.map((r) => {
      const res = resolveRef(r, content);
      return { title: res.title, href: res.href, note: r.note, kind: r.kind };
    }),
  }));
  const missing = content.skills.skills.some((s) => s.usedIn.length === 0);

  return (
    <Section id="skills" channel="skills" labelledBy="skills-title">
      <MaskedHeading
        as="h2"
        id="skills-title"
        className="display max-w-[20ch] text-[clamp(2.4rem,6vw,4.75rem)]"
      >
        What I work with, and where I used it.
      </MaskedHeading>
      <p className="mt-6 max-w-[56ch] text-muted">
        Hover, focus or tap a skill to see the job or project where I used it. Nothing here is rated
        out of ten.
      </p>

      <div className="mt-12">
        <SkillsGrid groups={content.skills.groups} skills={skills} />
        {missing ? <TodoNote id="java-c-usage" /> : null}
      </div>

      <div className="mt-6 border-t border-line pt-14">
        <h3 className="display text-3xl md:text-4xl">How I work</h3>
        <p className="mt-3 max-w-[56ch] text-muted">
          The skills that travel between projects, each with the work that shows it.
        </p>
        <ul className="mt-10 grid gap-x-10 gap-y-0 md:grid-cols-2">
          {content.values.map((v) => (
            <li key={v.id} className="border-t border-line py-6">
              <h4 className="display text-xl md:text-2xl">{v.title}</h4>
              <p className="mt-2 max-w-[48ch] text-muted">{v.body}</p>
              <ul className="mt-3 space-y-1.5">
                {v.evidence.map((e) => {
                  const res = resolveRef(e, content);
                  return (
                    <li key={`${e.kind}-${e.id}`} className="mono text-faint">
                      {res.href ? (
                        res.href.startsWith("http") ? (
                          <a
                            href={res.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted underline decoration-[var(--accent)] underline-offset-4"
                          >
                            {e.note}
                          </a>
                        ) : (
                          <Link
                            href={res.href}
                            className="text-muted underline decoration-[var(--accent)] underline-offset-4"
                          >
                            {e.note}
                          </Link>
                        )
                      ) : (
                        e.note
                      )}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
