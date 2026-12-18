import { DrawLink } from "../buttons/draw-link";
import { SweepButton } from "../buttons/sweep-button";
import { LocalTime } from "../local-time";
import { Magnetic } from "../magnetic";
import { Marquee, type MarqueeItem } from "../marquee";
import { PointerField } from "../pointer-field";
import { RequestTrace } from "../request-trace";
import { Socials } from "../socials";
import type { Site } from "@/lib/content/schema";

export function Hero({ site, tools }: { site: Site; tools: MarqueeItem[] }) {
  const words = site.name.split(" ");
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24"
    >
      <PointerField />
      <div className="wrap relative z-10">
        <p className="eyebrow settle" style={{ "--i": 0 } as React.CSSProperties}>
          <span>{site.location}</span>
          <span aria-hidden="true" className="text-faint">
            /
          </span>
          <span>
            <LocalTime timeZone={site.timezone} /> local time
          </span>
        </p>

        <h1
          id="hero-title"
          className="display mt-7 text-[clamp(3.4rem,10.4vw,9rem)] leading-[0.92] tracking-[-0.045em]"
        >
          {words.map((w, i) => (
            <span key={w}>
              <span className="word">
                <span style={{ "--w": i } as React.CSSProperties}>{w}</span>
              </span>
              {i < words.length - 1 ? " " : null}
            </span>
          ))}
        </h1>

        <div className="mt-9 grid gap-9 md:mt-12 md:grid-cols-12 md:gap-x-8">
          <p
            className="settle display text-[clamp(1.7rem,3.5vw,2.9rem)] leading-[1.06] tracking-[-0.03em] md:col-span-7"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            {site.headline}
          </p>
          <div className="settle md:col-span-5" style={{ "--i": 4 } as React.CSSProperties}>
            <p className="max-w-[46ch] text-muted">{site.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Magnetic>
                <SweepButton href="/#projects">View work</SweepButton>
              </Magnetic>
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

        <div className="settle mt-14 md:mt-20" style={{ "--i": 6 } as React.CSSProperties}>
          <RequestTrace />
        </div>
      </div>

      <div className="relative z-10 mt-14 md:mt-20">
        <div className="mb-5 flex justify-center">
          <p className="eyebrow">Tools I work with</p>
        </div>
        <Marquee items={tools} label="Tools I work with" />
      </div>
    </section>
  );
}
