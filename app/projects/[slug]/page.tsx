import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchDiagram } from "@/components/arch-diagram";
import { BackLink } from "@/components/buttons/back-link";
import { BracketLink } from "@/components/buttons/bracket-link";
import { NextLink } from "@/components/buttons/next-link";
import { Icon } from "@/components/icon";
import { MaskedHeading } from "@/components/masked-heading";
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
    <section
      aria-labelledby={id}
      className="grid gap-6 border-t border-line py-12 md:grid-cols-12 md:gap-x-6 md:py-16"
    >
      <h2 id={id} className="display text-3xl md:col-span-3 md:text-4xl">
        {title}
      </h2>
      <div className="md:col-span-9">{children}</div>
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
    <main id="main" className="pt-16">
      <article className="wrap pt-10 pb-20 md:pt-14">
        <BackLink href="/#projects">All projects</BackLink>

        <header className="mt-10 grid gap-8 md:grid-cols-12 md:gap-x-6">
          <div className="md:col-span-9">
            <MaskedHeading as="h1" className="display text-[clamp(3rem,9vw,7.5rem)]">
              {p.title}
            </MaskedHeading>
            <p className="display mt-4 text-2xl text-[var(--muted)] [font-stretch:90%] md:text-3xl">
              {p.subtitle}
            </p>
          </div>
          <div className="md:col-span-3 md:pt-4">
            {inProgress ? (
              <p className="mono inline-block border border-accent px-2.5 py-1 text-accent">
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
              <ul
                className="mono mt-5 flex flex-wrap gap-x-5 gap-y-2 text-muted"
                aria-label="Tools used"
              >
                {p.stack.map((s) => (
                  <li key={s.label} className="flex items-center gap-1.5">
                    <Icon name={s.icon} size={15} />
                    {s.label}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        {inProgress && missing.length > 0 && !showTodos() ? (
          <p className="mt-16 max-w-[58ch] border-t border-line pt-8 text-lg text-[var(--muted)]">
            This project is in progress. I will write the full case study when it ships, with the
            problem, the architecture, the decisions and the results.
          </p>
        ) : (
          <div className="mt-16">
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
                    className="relative pl-6 before:absolute before:top-[0.85em] before:left-0 before:h-px before:w-3.5 before:bg-accent"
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
              <ol className="space-y-10">
                {c.decisions?.map((d) => (
                  <li key={d.title}>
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
              <ul className="max-w-[62ch] space-y-4 text-lg">
                {c.results?.map((r) => (
                  <li key={r.value}>
                    <strong className="display text-2xl md:text-3xl">{r.value}</strong>
                    <span className="block text-muted">{r.label}</span>
                  </li>
                ))}
              </ul>,
            )}
            {section(
              "improve",
              "What I would improve",
              <ul className="max-w-[62ch] space-y-3 text-lg text-muted">
                {c.improve?.map((t) => (
                  <li
                    key={t}
                    className="relative pl-6 before:absolute before:top-[0.85em] before:left-0 before:h-px before:w-3.5 before:bg-accent"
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
