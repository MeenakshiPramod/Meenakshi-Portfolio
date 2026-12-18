import { Icon } from "../icon";
import { MaskedHeading } from "../masked-heading";
import { Section } from "../section";
import { SpotlightCard } from "../spotlight-card";
import { StackList } from "../stack-list";
import { toolMap } from "@/lib/icons/tools";
import type { ExperienceItem } from "@/lib/content/schema";

export function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <Section id="experience" channel="Experience" labelledBy="experience-title">
      <MaskedHeading
        as="h2"
        id="experience-title"
        className="display max-w-[16ch] text-[clamp(2.4rem,6vw,4.9rem)]"
      >
        Where I have shipped.
      </MaskedHeading>

      <div className="mt-14">
        <StackList>
          {items.map((job, index) => {
            const current = job.end === null;
            return (
              <SpotlightCard
                key={job.id}
                as="article"
                aria-labelledby={`job-${job.id}`}
                className="bg-panel p-7 md:p-10"
              >
                <div className="flex flex-wrap items-start gap-x-5 gap-y-4">
                  <span
                    aria-hidden="true"
                    className="mono grid h-14 w-14 flex-none place-items-center rounded-2xl border border-line-strong bg-panel-2 text-ink"
                  >
                    {job.monogram}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 id={`job-${job.id}`} className="display text-3xl md:text-[2.6rem]">
                      {job.role}
                    </h3>
                    <p className="mt-1.5 text-muted">
                      {job.org} <span className="text-faint">/ {job.location}</span>
                    </p>
                  </div>
                  <p className="mono flex items-center gap-3 text-muted md:text-right">
                    <time dateTime={job.start}>{job.dateLabel}</time>
                    {current ? (
                      <span className="inline-flex items-center gap-2 rounded-full border border-ok/50 px-3 py-1 text-ok">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ok" />
                        current
                      </span>
                    ) : null}
                    <span aria-hidden="true" className="text-faint">
                      {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                    </span>
                  </p>
                </div>

                <p className="mt-7 max-w-[60ch] text-lg text-ink md:text-xl">{job.summary}</p>

                <ul className="mt-6 max-w-[70ch] space-y-3 text-muted">
                  {job.bullets.map((b) => (
                    <li
                      key={b}
                      className="relative pl-6 before:absolute before:top-[0.72em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent-fill"
                    >
                      {b}
                    </li>
                  ))}
                </ul>

                <ul className="mt-7 flex flex-wrap gap-2" aria-label="Tools used">
                  {job.tools.map((t) => {
                    const tool = toolMap[t];
                    if (!tool) return null;
                    return (
                      <li key={t} className="chip">
                        <Icon name={tool.icon} size={15} />
                        {tool.label}
                      </li>
                    );
                  })}
                </ul>
              </SpotlightCard>
            );
          })}
        </StackList>
      </div>
    </Section>
  );
}
