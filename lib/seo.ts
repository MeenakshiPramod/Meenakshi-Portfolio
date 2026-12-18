import type { Site } from "./content/schema";

/** schema.org Person for search engines. Only facts that are on the resume. */
export function personJsonLd(site: Site, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url,
    jobTitle: site.role,
    description: site.seo.description,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
    worksFor: { "@type": "Organization", name: "AccuMate.ai" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Cochin University of Science and Technology" },
    ],
    knowsAbout: [
      "Generative AI",
      "Large language models",
      "Retrieval-augmented generation",
      "AI agents",
      "FIDO2 and WebAuthn",
      "Access control",
      "Edge AI",
    ],
    sameAs: [site.links.linkedin, site.links.github],
  };
}
