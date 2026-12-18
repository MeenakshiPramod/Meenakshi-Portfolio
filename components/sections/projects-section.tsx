import { Icon } from "../icon";
import { BracketLink } from "../buttons/bracket-link";
import { SlabLink } from "../buttons/slab-link";
import { MaskedHeading } from "../masked-heading";
import { Section } from "../section";
import { SpotlightCard } from "../spotlight-card";
import { Tilt } from "../tilt";
import { TodoNote } from "../todo-note";
import type { Project } from "@/lib/content/schema";

export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <Section id="projects" channel="Projects" labelledBy="projects-title">
      <MaskedHeading
        as="h2"
        id="projects-title"
        className="display max-w-[14ch] text-[clamp(2.4rem,6vw,4.9rem)]"
      >
        Projects with a case study each.
      </MaskedHeading>

      <ul className="mt-14 space-y-5 md:space-y-6">
        {projects.map((p, index) => {
          const inProgress = p.status === "in-progress";
          const results = p.caseStudy.results ?? [];
          return (
            <li key={p.slug}>
              <SpotlightCard
                as="article"
                aria-labelledby={`proj-${p.slug}`}
                className="grid gap-8 p-7 md:grid-cols-12 md:gap-x-10 md:p-10"
              >
                <div className="md:col-span-7">
                  <p className="mono flex items-center gap-3 text-faint">
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    {inProgress ? (
                      <span className="inline-flex items-center gap-2 rounded-full border border-accent/60 px-3 py-1 text-accent">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-accent-fill"
                        />
                        in progress
                      </span>
                    ) : p.role ? (
                      <span>{p.role}</span>
                    ) : null}
                  </p>
                  <h3
                    id={`proj-${p.slug}`}
                    className="display mt-5 text-4xl md:text-[3.4rem] md:leading-[1]"
                  >
                    {p.title}
                  </h3>
                  <p className="mt-2 text-lg text-muted">{p.subtitle}</p>
                  <p className="mt-5 max-w-[52ch]">{p.summary}</p>

                  {p.stack.length > 0 ? (
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${p.title} tools`}>
                      {p.stack.map((s) => (
                        <li key={s.label} className="chip">
                          <Icon name={s.icon} size={15} />
                          {s.label}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {p.todos.some((t) => t.section === "stack") ? (
                    <TodoNote id={p.todos.find((t) => t.section === "stack")!.id} />
                  ) : null}

                  <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <SlabLink href={`/projects/${p.slug}`} label={`Read case study: ${p.title}`}>
                      Read case study
                    </SlabLink>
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
                  </div>
                  {inProgress ? <TodoNote id="fin-links" /> : null}
                </div>

                <div className="md:col-span-5">
                  <Tilt className="h-full">
                    <div className="flex h-full min-h-[240px] flex-col overflow-hidden rounded-2xl border border-line bg-bg/60">
                      <p className="mono flex items-center gap-2.5 border-b border-line px-5 py-3 text-faint">
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 rounded-full ${inProgress ? "bg-accent-fill" : "bg-ok"}`}
                        />
                        {inProgress ? "status" : "results"}
                      </p>
                      {results.length > 0 ? (
                        <dl className="flex flex-1 flex-col justify-center divide-y divide-line">
                          {results.map((r) => (
                            <div key={r.value} className="px-5 py-5">
                              <dt className="display text-3xl md:text-4xl">{r.value}</dt>
                              <dd className="mt-1.5 text-base text-muted">{r.label}</dd>
                            </div>
                          ))}
                        </dl>
                      ) : (
                        <div className="flex flex-1 flex-col justify-center px-5 py-6">
                          <p className="display text-3xl md:text-4xl">Being built now</p>
                          <p className="mt-2 text-base text-muted">
                            The case study grows as the project ships.
                          </p>
                        </div>
                      )}
                    </div>
                  </Tilt>
                </div>
              </SpotlightCard>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
