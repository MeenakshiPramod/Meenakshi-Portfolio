import { ArrowUpRight } from "lucide-react";

export const variant = "btn-brackets" as const;

/** Project and credential links: four corner brackets close in on hover or focus. */
export function BracketLink({
  href,
  children,
  label,
}: {
  href: string;
  children: React.ReactNode;
  /** Accessible name when the visible text needs context. */
  label?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label ? `${label} (opens in a new tab)` : undefined}
      className={`btn-base ${variant}`}
    >
      <i aria-hidden="true" className="btn-brackets__c btn-brackets__c--tl" />
      <i aria-hidden="true" className="btn-brackets__c btn-brackets__c--tr" />
      <i aria-hidden="true" className="btn-brackets__c btn-brackets__c--bl" />
      <i aria-hidden="true" className="btn-brackets__c btn-brackets__c--br" />
      <span>{children}</span>
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}
