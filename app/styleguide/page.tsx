import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Github, Linkedin } from "lucide-react";
import { BackLink } from "@/components/buttons/back-link";
import { BracketLink } from "@/components/buttons/bracket-link";
import { DotLink } from "@/components/buttons/dot-link";
import { DrawLink } from "@/components/buttons/draw-link";
import { FlipCopy } from "@/components/buttons/flip-copy";
import { MarchButton } from "@/components/buttons/march-button";
import { MorphToggle } from "@/components/buttons/morph-toggle";
import { NextLink } from "@/components/buttons/next-link";
import { NotchLink } from "@/components/buttons/notch-link";
import { OrbitLink } from "@/components/buttons/orbit-link";
import { buttonRegistry } from "@/components/buttons/registry";
import { SlabLink } from "@/components/buttons/slab-link";
import { SweepButton } from "@/components/buttons/sweep-button";
import {
  KeyDemo,
  PingDemo,
  TileDemo,
  BurgerDemo,
  SegDemo,
  CmdDemo,
} from "@/components/styleguide-demos";
import { Icon } from "@/components/icon";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const SWATCHES = [
  ["bg", "Background"],
  ["panel", "Panel"],
  ["panel-2", "Panel raised"],
  ["line", "Hairline"],
  ["text", "Text"],
  ["muted", "Muted text"],
  ["faint", "Faint text"],
  ["accent", "Accent (text, lines)"],
  ["accent-fill", "Accent fill"],
  ["ok", "Status ok"],
  ["danger", "Error"],
] as const;

export default function StyleguidePage() {
  // Development only: the page does not exist in production builds.
  if (process.env.NODE_ENV === "production") notFound();

  const demos: Record<string, React.ReactNode> = {
    sweep: <SweepButton href="#">View work</SweepButton>,
    draw: <DrawLink href="#">Download resume</DrawLink>,
    key: <KeyDemo />,
    brackets: <BracketLink href="#">GitHub</BracketLink>,
    orbit: (
      <div className="flex gap-3">
        <OrbitLink href="#" label="GitHub" external={false}>
          <Github size={20} aria-hidden="true" />
        </OrbitLink>
        <OrbitLink href="#" label="LinkedIn" external={false}>
          <Linkedin size={20} aria-hidden="true" />
        </OrbitLink>
      </div>
    ),
    morph: <MorphToggle />,
    dot: <DotLink href="#">Experience</DotLink>,
    ring: <span className="mono text-muted">Fixed bottom right: scroll this page to see it.</span>,
    notch: <NotchLink href="#">Get in touch</NotchLink>,
    burger: <BurgerDemo />,
    tile: <TileDemo />,
    flip: <FlipCopy value="name@example.com" label="Copy example email" />,
    march: <MarchButton>Print resume</MarchButton>,
    slab: <SlabLink href="#">Read case study</SlabLink>,
    back: <BackLink href="#">All projects</BackLink>,
    next: <NextLink href="#" title="CodeMind AI" kicker="Next project" />,
    skip: <span className="mono text-muted">Press Tab on any page: it drops in from the top.</span>,
    ping: <PingDemo />,
    seg: <SegDemo />,
    cmd: <CmdDemo />,
  };

  return (
    <main id="main" className="pt-16">
      <div className="wrap py-14">
        <h1 className="display text-6xl md:text-8xl">Styleguide</h1>
        <p className="mt-4 max-w-[60ch] text-muted">
          Development only. Every button on the site has its own variant. Use the keyboard on each
          one to check the visible focus ring.
        </p>

        <section aria-labelledby="sg-buttons" className="mt-16">
          <h2 id="sg-buttons" className="display text-4xl">
            Buttons ({buttonRegistry.length})
          </h2>
          <ul className="mt-8">
            {buttonRegistry.map((b) => (
              <li
                key={b.id}
                className="grid items-center gap-4 border-t border-line py-8 md:grid-cols-12 md:gap-x-6"
              >
                <div className="md:col-span-4">
                  <h3 className="display text-2xl">{b.name}</h3>
                  <p className="mono mt-1 text-faint">.{b.variant}</p>
                  <p className="mt-1 text-base text-muted">{b.usedFor}</p>
                </div>
                <p className="text-muted md:col-span-3">{b.motion}</p>
                <div className="md:col-span-5">{demos[b.id]}</div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sg-colour" className="mt-20">
          <h2 id="sg-colour" className="display text-4xl">
            Colour tokens
          </h2>
          <p className="mt-2 text-muted">
            Switch theme with the toggle in the header to check both sets.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {SWATCHES.map(([token, name]) => (
              <li key={token}>
                <span
                  className="block h-16 border border-line-strong"
                  style={{ background: `var(--${token})` }}
                />
                <p className="mt-2">{name}</p>
                <p className="mono text-faint">--{token}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sg-type" className="mt-20">
          <h2 id="sg-type" className="display text-4xl">
            Type
          </h2>
          <p className="display mt-6 text-7xl">Bricolage Grotesque, condensed</p>
          <p className="mt-4 max-w-[60ch] text-lg">
            Instrument Sans for text. It stays under 80 characters a line so it reads comfortably.
          </p>
          <p className="mono mt-4 text-muted">JetBrains Mono for small labels and status lines.</p>
        </section>

        <section aria-labelledby="sg-icons" className="mt-20">
          <h2 id="sg-icons" className="display text-4xl">
            Icons
          </h2>
          <ul className="mt-6 flex flex-wrap gap-6 text-muted">
            {[
              "si:python",
              "si:nextdotjs",
              "si:langchain",
              "lucide:Fingerprint",
              "lucide:Cloud",
            ].map((i) => (
              <li key={i} className="mono flex items-center gap-2">
                <Icon name={i} size={22} /> {i}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
