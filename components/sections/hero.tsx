import { MapPin } from "lucide-react";
import type { Site } from "@/lib/content/schema";
import { DrawLink } from "../buttons/draw-link";
import { SweepButton } from "../buttons/sweep-button";
import { GridGuides } from "../grid-guides";
import { LocalTime } from "../local-time";
import { RequestTrace } from "../request-trace";
import { Socials } from "../socials";

export function Hero({ site }: { site: Site }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-24 pb-16 md:pt-28 md:pb-24"
    >
      <GridGuides />
      <div className="wrap relative z-10">
        <p
          className="mono settle flex items-center gap-3 text-muted"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <MapPin size={15} aria-hidden="true" className="text-accent" />
          <span>{site.location}</span>
          <span aria-hidden="true" className="text-faint">
            /
          </span>
          <span>
            <LocalTime timeZone={site.timezone} /> local time
          </span>
        </p>

        <h1 id="hero-title" className="display mt-4 text-[clamp(3.75rem,11.5vw,8.75rem)] md:mt-5">
          {site.name}
        </h1>

        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-12 md:gap-x-6">
          <p
            className="settle display text-[clamp(1.9rem,4.4vw,3.4rem)] leading-[1.05] [font-stretch:88%] md:col-span-7"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            {site.headline}
          </p>
          <div className="settle md:col-span-5" style={{ "--i": 2 } as React.CSSProperties}>
            <p className="max-w-[46ch] text-muted">{site.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
              <SweepButton href="/#projects">View work</SweepButton>
              <DrawLink href={site.resumeFile} fileName="Meenakshi-Pramod-Resume.pdf">
                Download resume
              </DrawLink>
            </div>
            <div className="mt-8">
              <Socials
                github={site.links.github}
                linkedin={site.links.linkedin}
                email={site.email}
              />
            </div>
          </div>
        </div>

        <div className="settle mt-10 md:mt-12" style={{ "--i": 4 } as React.CSSProperties}>
          <RequestTrace />
        </div>
      </div>
    </section>
  );
}
