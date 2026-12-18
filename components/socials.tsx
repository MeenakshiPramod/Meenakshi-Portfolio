import { Github, Linkedin, Mail } from "lucide-react";
import { OrbitLink } from "./buttons/orbit-link";

/** GitHub, LinkedIn and email as tilting circles. Used in the hero, contact section and footer. */
export function Socials({
  github,
  linkedin,
  email,
}: {
  github: string;
  linkedin: string;
  email: string;
}) {
  return (
    <ul className="flex items-center gap-3" aria-label="Social links">
      <li>
        <OrbitLink href={github} label="GitHub">
          <Github size={20} aria-hidden="true" />
        </OrbitLink>
      </li>
      <li>
        <OrbitLink href={linkedin} label="LinkedIn">
          <Linkedin size={20} aria-hidden="true" />
        </OrbitLink>
      </li>
      <li>
        <OrbitLink href={`mailto:${email}`} label="Email" external={false}>
          <Mail size={20} aria-hidden="true" />
        </OrbitLink>
      </li>
    </ul>
  );
}
