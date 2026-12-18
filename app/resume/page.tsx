import type { Metadata } from "next";
import { BackLink } from "@/components/buttons/back-link";
import { DrawLink } from "@/components/buttons/draw-link";
import { MarchButton } from "@/components/buttons/march-button";
import { loadContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resume",
  description: "Print-friendly resume of Meenakshi Pramod, AI engineer in Dubai.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  const { site, experience, projects, skills, education } = loadContent();
  const groups = skills.groups.map((g) => ({
    ...g,
    items: skills.skills.filter((s) => s.group === g.id).map((s) => s.label),
  }));

  return (
    <main id="main" className="pt-16 pb-24">
      <div className="wrap max-w-[920px] pt-10">
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <BackLink href="/">Back to portfolio</BackLink>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <DrawLink href={site.resumeFile} fileName="Meenakshi-Pramod-Resume.pdf">
              Download PDF
            </DrawLink>
            <MarchButton>Print this page</MarchButton>
          </div>
        </div>

        <div className="resume-sheet mt-8 border border-[#cccccc] px-6 py-8 md:px-12 md:py-12">
          <header className="text-center">
            <h1 className="display text-4xl md:text-5xl">{site.name}</h1>
            <p className="mt-2 text-[15px]">
              {site.location} | <a href={`mailto:${site.email}`}>{site.email}</a> |{" "}
              <a href={site.links.linkedin}>LinkedIn</a> | <a href={site.links.github}>GitHub</a>
            </p>
            <p className="mt-1 text-[15px]">{site.resumeTitle}</p>
          </header>

          <p className="mt-5 text-[15px] leading-relaxed">{site.resumeSummary}</p>

          <ResumeHeading>Experience</ResumeHeading>
          {experience.map((job) => (
            <article key={job.id} className="mt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-bold">
                  {job.role}, {job.org}
                </h3>
                <p className="text-[14px] font-bold">
                  {job.location}, {job.dateLabel}
                </p>
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-[14.5px] leading-snug">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}

          <ResumeHeading>Projects</ResumeHeading>
          {projects.map((p) => (
            <article key={p.slug} className="mt-3">
              <h3 className="font-bold">
                {p.title}: {p.subtitle}
                {p.status === "in-progress" ? (
                  <span className="font-normal"> (in progress)</span>
                ) : null}
              </h3>
              {p.role ? <p className="text-[14px] italic">{p.role}</p> : null}
              <ul className="mt-1 list-disc space-y-1 pl-5 text-[14.5px] leading-snug">
                {(p.caseStudy.built && p.caseStudy.built.length > 0
                  ? p.caseStudy.built
                  : [p.summary]
                ).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}

          <ResumeHeading>Skills</ResumeHeading>
          <dl className="mt-2 space-y-1 text-[14.5px] leading-snug">
            {groups.map((g) => (
              <div key={g.id}>
                <dt className="inline font-bold">{g.title}: </dt>
                <dd className="inline">{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>

          <ResumeHeading>Certifications</ResumeHeading>
          <ul className="mt-2 space-y-1 text-[14.5px]">
            {education.certifications.map((c) => (
              <li key={c.id} className="flex flex-wrap justify-between gap-x-4">
                <span>
                  <strong>{c.title}</strong>, {c.issuer}
                </span>
                <span className="font-bold">{c.dateLabel}</span>
              </li>
            ))}
          </ul>

          <ResumeHeading>Education</ResumeHeading>
          <ul className="mt-2 space-y-2 text-[14.5px]">
            {education.education.map((e) => (
              <li key={e.id}>
                <div className="flex flex-wrap justify-between gap-x-4">
                  <strong>{e.degree}</strong>
                  <span className="font-bold">
                    {e.dateLabel}
                    {e.status ? ` (${e.status})` : ""}
                  </span>
                </div>
                <p>{e.school}</p>
                {e.detail ? <p className="font-bold">{e.detail}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}

function ResumeHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-6 border-b border-[#111111] pb-0.5 text-[15px] font-bold">{children}</h2>
  );
}
