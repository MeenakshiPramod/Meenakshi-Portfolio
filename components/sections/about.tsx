import { Section } from "../section";
import { MaskedHeading } from "../masked-heading";
import { BracketLink } from "../buttons/bracket-link";
import type { EducationFile, Site } from "@/lib/content/schema";

export function About({ site, education }: { site: Site; education: EducationFile }) {
  return (
    <Section id="about" channel="about" labelledBy="about-title">
      <MaskedHeading
        as="h2"
        id="about-title"
        className="display max-w-[18ch] text-[clamp(2.4rem,6vw,4.75rem)]"
      >
        {site.about.heading}
      </MaskedHeading>

      <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-x-6">
        <div className="prose-measure space-y-5 md:col-span-6">
          {site.about.paragraphs.map((p) => (
            <p key={p} className="text-muted">
              {p}
            </p>
          ))}
        </div>

        <dl className="divide-y divide-line border-y border-line md:col-span-6 md:col-start-8">
          {site.about.facts.map((f) => (
            <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-x-4 py-4">
              <dt className="mono pt-1 text-faint">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-16 grid gap-10 md:grid-cols-12 md:gap-x-6">
        <h3 className="display text-2xl md:col-span-3">Certifications</h3>
        <ul className="divide-y divide-line border-y border-line md:col-span-9">
          {education.certifications.map((c) => (
            <li
              key={c.id}
              className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3"
            >
              <span>
                {c.title} <span className="text-muted">({c.issuer})</span>
              </span>
              <span className="flex items-center gap-4">
                <span className="mono text-faint">{c.dateLabel}</span>
                <BracketLink href={c.url} label={`View credential: ${c.title}`}>
                  View credential
                </BracketLink>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
