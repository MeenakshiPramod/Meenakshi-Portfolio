"use client";

import {
  ArrowUpRight,
  Briefcase,
  Copy,
  CornerDownLeft,
  FileText,
  Folder,
  Mail,
  Search,
  SunMoon,
  User,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";

export type PaletteData = {
  email: string;
  github: string;
  linkedin: string;
  resumeFile: string;
  projects: { slug: string; title: string }[];
};

type Item = { id: string; label: string; group: string; Icon: LucideIcon; run: () => void };

const SECTIONS: { id: string; label: string; Icon: LucideIcon }[] = [
  { id: "about", label: "About", Icon: User },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "skills", label: "Skills", Icon: Wrench },
  { id: "projects", label: "Projects", Icon: Folder },
  { id: "contact", label: "Get in touch", Icon: Mail },
];

/**
 * Command palette (Ctrl or Cmd + K): jump to a section, a case study or a link.
 * A native <dialog> gives focus trapping, Escape and a backdrop; the input follows the
 * combobox pattern, so the list is driven from the keyboard while focus stays in the field.
 */
export function CommandPalette({
  open,
  onClose,
  data,
}: {
  open: boolean;
  onClose: () => void;
  data: PaletteData;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const items = useMemo<Item[]>(() => {
    const goSection = (id: string) => () => {
      if (pathname === "/") document.getElementById(id)?.scrollIntoView();
      else router.push(`/#${id}`);
    };
    const toggleTheme = () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* storage may be blocked */
      }
    };
    return [
      ...SECTIONS.map((s) => ({
        id: `s-${s.id}`,
        label: s.label,
        group: "Go to",
        Icon: s.Icon,
        run: goSection(s.id),
      })),
      ...data.projects.map((p) => ({
        id: `p-${p.slug}`,
        label: p.title,
        group: "Case study",
        Icon: Folder,
        run: () => router.push(`/projects/${p.slug}`),
      })),
      {
        id: "resume",
        label: "Resume (print-friendly)",
        group: "Page",
        Icon: FileText,
        run: () => router.push("/resume"),
      },
      {
        id: "resume-pdf",
        label: "Download resume (PDF)",
        group: "Page",
        Icon: FileText,
        run: () => window.open(data.resumeFile, "_blank", "noopener"),
      },
      {
        id: "github",
        label: "GitHub",
        group: "Link",
        Icon: ArrowUpRight,
        run: () => window.open(data.github, "_blank", "noopener"),
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        group: "Link",
        Icon: ArrowUpRight,
        run: () => window.open(data.linkedin, "_blank", "noopener"),
      },
      {
        id: "copy-email",
        label: "Copy email address",
        group: "Action",
        Icon: Copy,
        run: () => void navigator.clipboard?.writeText(data.email),
      },
      { id: "theme", label: "Switch theme", group: "Action", Icon: SunMoon, run: toggleTheme },
    ];
  }, [data, pathname, router]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => `${i.label} ${i.group}`.toLowerCase().includes(q)) : items;
  }, [items, query]);
  const current = Math.min(active, Math.max(shown.length - 1, 0));

  // Open and close the native dialog from the `open` prop.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      input.current?.focus();
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    document.getElementById(`${listId}-${current}`)?.scrollIntoView({ block: "nearest" });
  }, [current, listId]);

  function choose(item: Item | undefined) {
    if (!item) return;
    onClose();
    setQuery("");
    setActive(0);
    // Let the dialog close and focus return before moving the page.
    setTimeout(item.run, 40);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive(shown.length ? (current + 1) % shown.length : 0);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(shown.length ? (current - 1 + shown.length) % shown.length : 0);
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(shown[current]);
    }
  }

  return (
    <dialog
      ref={dialog}
      className="palette"
      aria-label="Search and jump"
      onClose={() => {
        setQuery("");
        setActive(0);
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <div className="flex items-center gap-3 border-b border-line px-5">
        <Search size={18} aria-hidden="true" className="flex-none text-faint" />
        <input
          ref={input}
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={shown.length ? `${listId}-${current}` : undefined}
          aria-label="Search sections, case studies and links"
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck={false}
          placeholder="Search or jump to…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          className="h-14 w-full bg-transparent text-base text-ink outline-none placeholder:text-faint"
        />
        <span aria-hidden="true" className="kbd flex-none">
          esc
        </span>
      </div>

      <ul
        id={listId}
        role="listbox"
        aria-label="Results"
        className="max-h-[360px] overflow-y-auto p-2"
      >
        {shown.length === 0 ? (
          <li role="presentation" className="px-4 py-8 text-center text-muted">
            Nothing matches “{query}”.
          </li>
        ) : (
          shown.map((item, i) => (
            <li
              key={item.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === current}
              className="palette-opt"
              onPointerMove={() => i !== current && setActive(i)}
              onClick={() => choose(item)}
            >
              <item.Icon size={17} aria-hidden="true" />
              <span className="flex-1">{item.label}</span>
              <span className="mono text-faint">{item.group}</span>
              {i === current ? (
                <CornerDownLeft size={14} aria-hidden="true" className="!text-faint" />
              ) : null}
            </li>
          ))
        )}
      </ul>
    </dialog>
  );
}
