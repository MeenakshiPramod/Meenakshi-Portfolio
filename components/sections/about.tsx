import { Section } from "../section";
import { MaskedHeading } from "../masked-heading";
import { BracketLink } from "../buttons/bracket-link";
import { SpotlightCard } from "../spotlight-card";
import type { EducationFile, Site } from "@/lib/content/schema";

export function About({ site, education }: { site: Site; education: EducationFile }) {
  return (
    <Section id="about" channel="About" labelledBy="about-title">
      <MaskedHeading
        as="h2"
        id="about-title"
        className="display max-w-[18ch] text-[clamp(2.4rem,6vw,4.9rem)]"
      >
        {site.about.heading}
      </MaskedHeading>

      <div className="mt-12 grid gap-4 md:grid-cols-12 md:gap-5">
        <SpotlightCard className="p-7 md:col-span-7 md:p-10">
          <div className="prose-measure space-y-5 text-lg text-muted">
            {site.about.paragraphs.map((p, i) => (
              <p key={p} className={i === 0 ? "text-xl text-ink md:text-2xl md:leading-snug" : ""}>
                {p}
              </p>
            ))}
          </div>
        </SpotlightCard>

        <SpotlightCard className="p-7 md:col-span-5">
          <h3 className="mono text-faint">at a glance</h3>
          <dl className="mt-4 divide-y divide-line">
            {site.about.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[6rem_1fr] gap-x-4 py-3.5">
                <dt className="mono pt-1 text-faint">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </SpotlightCard>

        <SpotlightCard className="p-7 md:col-span-12 md:p-10">
          <h3 className="mono text-faint">certifications</h3>
          <ul className="mt-5 grid gap-x-12 gap-y-2 md:grid-cols-2">
            {education.certifications.map((c) => (
              <li key={c.id} className="border-t border-line py-4">
                <p>{c.title}</p>
                <p className="mono mt-1 text-faint">
                  {c.issuer} / {c.dateLabel}
                </p>
                <div className="mt-1 -ml-4">
                  <BracketLink href={c.url} label={`View credential: ${c.title}`}>
                    View credential
                  </BracketLink>
                </div>
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </div>
    </Section>
  );
}
