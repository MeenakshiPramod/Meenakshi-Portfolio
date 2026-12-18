import { brandIcons } from "@/lib/icons/brand.generated";
import { lineIcons } from "@/lib/icons/line";

/**
 * Renders "si:slug" as a brand icon (simple-icons, one colour) or "lucide:Name" as a line icon.
 * Brand marks follow currentColor so they sit in the page palette.
 */
export function Icon({
  name,
  size = 20,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const [set, key = ""] = name.split(":");
  if (set === "si") {
    const icon = brandIcons[key];
    if (!icon) return null;
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        role="img"
        aria-hidden="true"
        className={className}
      >
        <path d={icon.path} />
      </svg>
    );
  }
  const Line = lineIcons[key];
  if (!Line) return null;
  return <Line size={size} strokeWidth={1.6} aria-hidden="true" className={className} />;
}
