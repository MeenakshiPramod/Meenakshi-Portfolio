import Link from "next/link";
import { MaskedHeading } from "../masked-heading";
import { Section } from "../section";
import { SkillsGrid, type SkillView } from "./skills";
import { SpotlightCard } from "../spotlight-card";
import { TodoNote } from "../todo-note";
import { resolveRef, type Content } from "@/lib/content";

const linkClass = "text-muted underline decoration-[var(--accent)] underline-offset-4";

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
    <Section id="skills" channel="Skills" labelledBy="skills-title">
      <MaskedHeading
        as="h2"
        id="skills-title"
        className="display max-w-[20ch] text-[clamp(2.4rem,6vw,4.9rem)]"
      >
        What I work with, and where I used it.
      </MaskedHeading>
      <p className="mt-6 max-w-[56ch] text-muted">
        Pick a group, then a skill, to see the job or project where I used it. Nothing here is rated
        out of ten.
      </p>

      <div className="mt-12">
        <SkillsGrid groups={content.skills.groups} skills={skills} />
        {missing ? <TodoNote id="java-c-usage" /> : null}
      </div>

      <div className="mt-24">
        <h3 className="display text-3xl md:text-5xl">How I work</h3>
        <p className="mt-3 max-w-[56ch] text-muted">
          The skills that travel between projects, each with the work that shows it.
        </p>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
          {content.values.map((v, i) => (
            <li key={v.id} className={i === 0 || i === 5 ? "md:col-span-2" : ""}>
              <SpotlightCard className="h-full p-7 md:p-8">
                <h4 className="display text-2xl md:text-3xl">{v.title}</h4>
                <p className="mt-3 max-w-[52ch] text-muted">{v.body}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-4">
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
                              className={linkClass}
                            >
                              {e.note}
                            </a>
                          ) : (
                            <Link href={res.href} className={linkClass}>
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
              </SpotlightCard>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
