import type { Site } from "@/lib/content/schema";
import { DotLink } from "./buttons/dot-link";
import { Socials } from "./socials";

export function Footer({ site }: { site: Site }) {
  const links = site.nav.filter((n) => n.href !== "#contact");
  return (
    <footer className="no-print mt-8">
      <div className="wrap">
        <div className="card grid gap-10 p-8 md:grid-cols-12 md:p-12">
          <div className="md:col-span-5">
            <p className="display text-4xl md:text-5xl">{site.name}</p>
            <p className="mt-3 text-muted">
              {site.role}, {site.location}
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-4">
            <ul className="-ml-4 flex flex-wrap gap-x-1 gap-y-1">
              {links.map((n) => (
                <li key={n.href}>
                  <DotLink href={`/${n.href}`}>{n.label}</DotLink>
                </li>
              ))}
              <li>
                <DotLink href="/resume">Resume</DotLink>
              </li>
            </ul>
          </nav>
          <div className="md:col-span-3 md:justify-self-end">
            <Socials github={site.links.github} linkedin={site.links.linkedin} email={site.email} />
          </div>
        </div>
        <p className="mono py-8 text-faint">
          {new Date().getFullYear()} {site.name}. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
