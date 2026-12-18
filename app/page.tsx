import { About } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact-section";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { loadContent } from "@/lib/content";

export default function Home() {
  const content = loadContent();
  const askEnabled = process.env.FEATURE_ASK_ASSISTANT === "true";
  return (
    <main id="main" className="pt-0">
      <Hero
        site={content.site}
        tools={content.skills.skills.map((s) => ({ label: s.label, icon: s.icon }))}
      />
      <About site={content.site} education={content.education} />
      <Experience items={content.experience} />
      <SkillsSection content={content} />
      <ProjectsSection projects={content.projects} />
      <ContactSection site={content.site} askEnabled={askEnabled} />
    </main>
  );
}
