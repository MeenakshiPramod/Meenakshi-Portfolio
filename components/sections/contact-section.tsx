import { MapPin } from "lucide-react";
import type { Site } from "@/lib/content/schema";
import { FlipCopy } from "../buttons/flip-copy";
import { MaskedHeading } from "../masked-heading";
import { Section } from "../section";
import { Socials } from "../socials";
import { SpotlightCard } from "../spotlight-card";
import { ContactForm } from "./contact-form";
import { AskAssistant } from "../ask-assistant";

export function ContactSection({ site, askEnabled }: { site: Site; askEnabled: boolean }) {
  return (
    <Section id="contact" channel="Contact" labelledBy="contact-title">
      <SpotlightCard className="p-7 md:p-14">
        <MaskedHeading
          as="h2"
          id="contact-title"
          className="display max-w-[16ch] text-[clamp(2.6rem,6.4vw,5.4rem)]"
        >
          {site.contact.heading}
        </MaskedHeading>

        <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-5">
            <p className="max-w-[44ch] text-muted">{site.contact.body}</p>

            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                <a
                  href={`mailto:${site.email}`}
                  className="display text-[1.35rem] whitespace-nowrap underline decoration-[var(--accent)] underline-offset-[6px] sm:text-2xl"
                >
                  {site.email}
                </a>
                <FlipCopy value={site.email} label="Copy my email address" />
              </div>
              <p className="flex items-center gap-2 text-muted">
                <MapPin size={16} className="text-accent" aria-hidden="true" />
                {site.location}
              </p>
            </div>

            <div className="mt-8">
              <Socials
                github={site.links.github}
                linkedin={site.links.linkedin}
                email={site.email}
              />
            </div>

            {askEnabled ? (
              <div className="mt-12 border-t border-line pt-8">
                <AskAssistant />
              </div>
            ) : null}
          </div>

          <div className="md:col-span-7">
            <ContactForm email={site.email} />
          </div>
        </div>
      </SpotlightCard>
    </Section>
  );
}
