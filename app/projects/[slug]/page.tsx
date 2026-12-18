import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchDiagram } from "@/components/arch-diagram";
import { BackLink } from "@/components/buttons/back-link";
import { BracketLink } from "@/components/buttons/bracket-link";
import { NextLink } from "@/components/buttons/next-link";
import { Icon } from "@/components/icon";
import { MaskedHeading } from "@/components/masked-heading";
import { SpotlightCard } from "@/components/spotlight-card";
import { TodoNote } from "@/components/todo-note";
import { getProject, loadContent, showTodos } from "@/lib/content";
import type { CaseSection, Project } from "@/lib/content/schema";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return loadContent().projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.title}: case study`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.title}: case study`, description: p.summary, type: "article" },
  };
}

function hasSection(p: Project, s: CaseSection): boolean {
  const c = p.caseStudy;
  const v = c[s];
  return Array.isArray(v) ? v.length > 0 : Boolean(v);
}

function todoFor(p: Project, s: CaseSection) {
  return p.todos.find((t) => t.section === s);
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <SpotlightCard className="grid gap-6 p-7 md:grid-cols-12 md:gap-x-8 md:p-10">
        <h2 id={id} className="display text-3xl md:col-span-3 md:text-4xl">
          {title}
        </h2>
        <div className="md:col-span-9">{children}</div>
      </SpotlightCard>
    </section>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const content = loadContent();
  const p = content.projects.find((x) => x.slug === slug);
  if (!p) notFound();

  const inProgress = p.status === "in-progress";
  const c = p.caseStudy;
  const index = content.projects.findIndex((x) => x.slug === slug);
  const next = content.projects[(index + 1) % content.projects.length]!;
  const missing = (
    ["problem", "built", "architecture", "decisions", "results", "improve"] as CaseSection[]
  ).filter((s) => !hasSection(p, s));

  // Renders a section if it has content, a TODO note in development, or nothing in production.
  const section = (s: CaseSection, title: string, body: React.ReactNode) => {
    if (hasSection(p, s))
      return (
        <Block id={`cs-${s}`} title={title}>
          {body}
        </Block>
      );
    const todo = todoFor(p, s);
    if (showTodos() && todo) {
      return (
        <Block id={`cs-${s}`} title={title}>
          <TodoNote id={todo.id} />
        </Block>
      );
    }
    return null;
  };

  return (
    <main id="main" className="pt-24">
      <article className="wrap pt-8 pb-20 md:pt-12">
        <BackLink href="/#projects">All projects</BackLink>

        <header className="mt-10 grid gap-8 md:grid-cols-12 md:gap-x-6">
          <div className="md:col-span-9">
            <MaskedHeading
              as="h1"
              className="display text-[clamp(3rem,8.4vw,7.2rem)] leading-[0.95]"
            >
              {p.title}
            </MaskedHeading>
            <p className="display mt-5 text-2xl text-[var(--muted)] md:text-3xl">{p.subtitle}</p>
          </div>
          <div className="md:col-span-3 md:pt-4">
            {inProgress ? (
              <p className="mono inline-flex items-center gap-2 rounded-full border border-accent/60 px-3 py-1 text-accent">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-fill" />
                in progress
              </p>
            ) : null}
            {p.role ? <p className="mono mt-3 text-muted">{p.role}</p> : null}
          </div>
        </header>

        <div className="mt-10 grid gap-8 md:grid-cols-12 md:gap-x-6">
          <p className="max-w-[52ch] text-lg md:col-span-6">{p.summary}</p>
          <div className="md:col-span-6 md:col-start-8">
            <div className="flex flex-wrap items-center gap-2">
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
            {p.todos.some((t) => t.section === "links") ? (
              <TodoNote id={p.todos.find((t) => t.section === "links")!.id} />
            ) : null}
            {p.stack.length > 0 ? (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools used">
                {p.stack.map((s) => (
                  <li key={s.label} className="chip">
                    <Icon name={s.icon} size={15} />
                    {s.label}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        {inProgress && missing.length > 0 && !showTodos() ? (
          <p className="card mt-14 max-w-[58ch] p-7 text-lg text-[var(--muted)] md:p-10">
            This project is in progress. I will write the full case study when it ships, with the
            problem, the architecture, the decisions and the results.
          </p>
        ) : (
          <div className="mt-14 space-y-5">
            {section(
              "problem",
              "Problem",
              <div className="max-w-[62ch] space-y-4 text-lg">
                {c.problem?.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>,
            )}
            {section(
              "built",
              "What I built",
              <ul className="max-w-[66ch] space-y-4 text-lg">
                {c.built?.map((t) => (
                  <li
                    key={t}
                    className="relative pl-6 before:absolute before:top-[0.72em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent-fill"
                  >
                    {t}
                  </li>
                ))}
              </ul>,
            )}
            {section(
              "architecture",
              "Architecture",
              c.architecture ? <ArchDiagram arch={c.architecture} title={p.title} /> : null,
            )}
            {section(
              "decisions",
              "Decisions and trade-offs",
              <ol className="divide-y divide-line">
                {c.decisions?.map((d) => (
                  <li key={d.title} className="py-8 first:pt-0 last:pb-0">
                    <h3 className="display text-2xl md:text-3xl">{d.title}</h3>
                    <p className="mt-3 max-w-[62ch] text-lg">{d.body}</p>
                    <p className="mt-3 max-w-[62ch] text-muted">
                      <span className="mono text-faint">trade-off </span>
                      {d.tradeoff}
                    </p>
                  </li>
                ))}
              </ol>,
            )}
            {section(
              "results",
              "Results",
              <dl className="grid gap-4 sm:grid-cols-2">
                {c.results?.map((r) => (
                  <div key={r.value} className="rounded-2xl border border-line bg-bg/60 p-6">
                    <dt className="display text-3xl md:text-5xl">{r.value}</dt>
                    <dd className="mt-2 text-muted">{r.label}</dd>
                  </div>
                ))}
              </dl>,
            )}
            {section(
              "improve",
              "What I would improve",
              <ul className="max-w-[62ch] space-y-3 text-lg text-muted">
                {c.improve?.map((t) => (
                  <li
                    key={t}
                    className="relative pl-6 before:absolute before:top-[0.72em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent-fill"
                  >
                    {t}
                  </li>
                ))}
              </ul>,
            )}
            {p.todos
              .filter((t) => t.section === "other")
              .map((t) => (
                <div key={t.id} className="pt-6">
                  <TodoNote id={t.id} />
                </div>
              ))}
          </div>
        )}

        <div className="mt-8">
          <NextLink href={`/projects/${next.slug}`} title={next.title} kicker="Next project" />
        </div>
      </article>
    </main>
  );
}
