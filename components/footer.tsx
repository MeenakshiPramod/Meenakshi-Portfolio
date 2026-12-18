import Link from "next/link";
import type { Site } from "@/lib/content/schema";
import { DotLink } from "./buttons/dot-link";
import { Socials } from "./socials";

export function Footer({ site }: { site: Site }) {
  const links = site.nav.filter((n) => n.href !== "#contact");
  return (
    <footer className="no-print border-line border-t">
      <div className="wrap grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="display text-3xl">{site.name}</p>
          <p className="text-muted mt-2">
            {site.role}, {site.location}
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-4">
          <ul className="flex flex-wrap gap-x-8 gap-y-1">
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
      <div className="border-line border-t">
        <p className="wrap mono text-faint py-5">
          {new Date().getFullYear()} {site.name}. Built with Next.js.{" "}
          <Link href="/resume" className="underline underline-offset-4">
            Print-friendly resume
          </Link>
        </p>
      </div>
    </footer>
  );
}
