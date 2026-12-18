import Link from "next/link";
import { Mail } from "lucide-react";

export const variant = "btn-notch" as const;

/** "Get in touch" in the nav: a filled tag with a notched corner that squares off on hover. */
export function NotchLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} onClick={onClick} className={`btn-base ${variant}`}>
      <Mail size={17} aria-hidden="true" />
      <span>{children}</span>
    </Link>
  );
}
