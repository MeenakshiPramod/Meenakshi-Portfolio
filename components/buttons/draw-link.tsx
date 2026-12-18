import { Download } from "lucide-react";

export const variant = "btn-draw" as const;

/** "Download resume": an underline draws across and the arrow nudges down. */
export function DrawLink({
  href,
  children,
  fileName,
}: {
  href: string;
  children: React.ReactNode;
  fileName?: string;
}) {
  return (
    <a href={href} download={fileName ?? true} className={`btn-base ${variant}`}>
      <span>{children}</span>
      <Download size={18} aria-hidden="true" />
    </a>
  );
}
