import { Icon } from "../icon";
import { BracketLink } from "../buttons/bracket-link";
import { SlabLink } from "../buttons/slab-link";
import { MaskedHeading } from "../masked-heading";
import { Section } from "../section";
import { TodoNote } from "../todo-note";
import type { Project } from "@/lib/content/schema";

export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <Section id="projects" channel="projects" labelledBy="projects-title">
      <MaskedHeading
        as="h2"
        id="projects-title"
        className="display max-w-[14ch] text-[clamp(2.4rem,6vw,4.75rem)]"
      >
        Projects with a case study each.
      </MaskedHeading>

      <ul className="mt-14">
        {projects.map((p) => {
          const inProgress = p.status === "in-progress";
          return (
            <li key={p.slug} className="border-t border-line py-9 last:border-b md:py-11">
              <article
                aria-labelledby={`proj-${p.slug}`}
                className="grid gap-6 md:grid-cols-12 md:gap-x-6"
              >
                <div className="md:col-span-5">
                  <h3 id={`proj-${p.slug}`} className="display text-4xl md:text-5xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-muted">{p.subtitle}</p>
                  {inProgress ? (
                    <p className="mono mt-4 inline-block border border-accent px-2.5 py-1 text-accent">
                      in progress
                    </p>
                  ) : p.role ? (
                    <p className="mono mt-4 max-w-[34ch] text-faint">{p.role}</p>
                  ) : null}
                </div>

                <div className="md:col-span-4">
                  <p className="max-w-[44ch]">{p.summary}</p>
                  {p.stack.length > 0 ? (
                    <ul
                      className="mt-5 flex flex-wrap gap-x-4 gap-y-2"
                      aria-label={`${p.title} tools`}
                    >
                      {p.stack.map((s) => (
                        <li key={s.label} className="mono flex items-center gap-1.5 text-muted">
                          <Icon name={s.icon} size={15} />
                          {s.label}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {p.todos.some((t) => t.section === "stack") ? (
                    <TodoNote id={p.todos.find((t) => t.section === "stack")!.id} />
                  ) : null}
                </div>

                <div className="flex flex-col items-start gap-1 md:col-span-3 md:items-end">
                  {p.links.github ? (
                    <BracketLink href={p.links.github} label={`${p.title} on GitHub`}>
                      GitHub
                    </BracketLink>
                  ) : null}
                  {p.links.demo ? (
                    <BracketLink href={p.links.demo} label={`${p.title} live demo`}>
                      Live demo
                    </BracketLink>
                  ) : null}
                  {inProgress ? <TodoNote id="fin-links" /> : null}
                  <div className="mt-3">
                    <SlabLink href={`/projects/${p.slug}`} label={`Read case study: ${p.title}`}>
                      Read case study
                    </SlabLink>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
