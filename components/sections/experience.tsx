import { Icon } from "../icon";
import { MaskedHeading } from "../masked-heading";
import { Section } from "../section";
import { TimelineRail } from "../timeline-rail";
import { toolMap } from "@/lib/icons/tools";
import type { ExperienceItem } from "@/lib/content/schema";

export function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <Section id="experience" channel="experience" labelledBy="experience-title">
      <MaskedHeading
        as="h2"
        id="experience-title"
        className="display max-w-[16ch] text-[clamp(2.4rem,6vw,4.75rem)]"
      >
        Where I have shipped.
      </MaskedHeading>

      <div className="mt-14">
        <TimelineRail>
          <ol className="space-y-14 md:space-y-20">
            {items.map((job, index) => {
              const current = job.end === null;
              return (
                <li key={job.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute top-2 -left-[calc(1.5rem+4.5px)] h-2.5 w-2.5 rounded-full md:-left-[calc(2.5rem+4.5px)] ${
                      current ? "bg-accent-fill" : "bg-line-strong"
                    }`}
                  />
                  <article
                    aria-labelledby={`job-${job.id}`}
                    className={
                      index === 0
                        ? "border-t-2 border-accent bg-panel px-5 py-8 md:px-8 md:py-10"
                        : "border-t border-line pt-8"
                    }
                  >
                    <div className="flex flex-wrap items-start gap-x-5 gap-y-3">
                      <span
                        aria-hidden="true"
                        className="mono grid h-12 w-12 flex-none place-items-center border border-line-strong text-muted [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]"
                      >
                        {job.monogram}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 id={`job-${job.id}`} className="display text-3xl md:text-4xl">
                          {job.role}
                        </h3>
                        <p className="mt-1 text-muted">
                          {job.org} <span className="text-faint">/ {job.location}</span>
                        </p>
                      </div>
                      <p className="mono text-muted md:text-right">
                        <time dateTime={job.start}>{job.dateLabel}</time>
                        {current ? (
                          <span className="ml-3 border border-ok px-2 py-0.5 text-ok">current</span>
                        ) : null}
                      </p>
                    </div>

                    <p className="mt-6 max-w-[60ch] text-lg">{job.summary}</p>

                    <ul className="mt-5 max-w-[68ch] space-y-3 text-muted">
                      {job.bullets.map((b) => (
                        <li
                          key={b}
                          className="relative pl-5 before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-3 before:bg-accent"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools used">
                      {job.tools.map((t) => {
                        const tool = toolMap[t];
                        if (!tool) return null;
                        return (
                          <li
                            key={t}
                            className="mono flex items-center gap-2 border border-line px-2.5 py-1.5 text-muted"
                          >
                            <Icon name={tool.icon} size={15} />
                            {tool.label}
                          </li>
                        );
                      })}
                    </ul>
                  </article>
                </li>
              );
            })}
          </ol>
        </TimelineRail>
      </div>
    </Section>
  );
}
