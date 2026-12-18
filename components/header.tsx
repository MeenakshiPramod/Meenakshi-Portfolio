"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BurgerButton } from "./buttons/burger-button";
import { DotLink } from "./buttons/dot-link";
import { MorphToggle } from "./buttons/morph-toggle";
import { NotchLink } from "./buttons/notch-link";

type NavItem = { label: string; href: string };

const SECTION_IDS = ["about", "experience", "skills", "projects", "contact"];

export function Header({
  nav,
  name,
  initials,
}: {
  nav: NavItem[];
  name: string;
  initials: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [spied, setActive] = useState("");
  const active = pathname === "/" ? spied : "";
  const burger = useRef<HTMLDivElement>(null);

  const links = nav.filter((n) => n.href !== "#contact");
  const cta = nav.find((n) => n.href === "#contact");

  // Scroll-spy: the section crossing the middle of the viewport is "current".
  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  // Escape closes the mobile menu and returns focus to its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burger.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-line bg-bg">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="mono grid h-9 w-9 place-items-center border border-accent text-accent"
          >
            {initials}
          </span>
          <span className="display sr-only text-xl sm:not-sr-only sm:block">{name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((n) => (
            <DotLink key={n.href} href={`/${n.href}`} active={active === n.href.slice(1)}>
              {n.label}
            </DotLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <MorphToggle />
          {cta ? (
            <div className="hidden md:block">
              <NotchLink href={`/${cta.href}`}>{cta.label}</NotchLink>
            </div>
          ) : null}
          <div className="md:hidden" ref={burger}>
            <BurgerButton
              expanded={open}
              controls="mobile-nav"
              onClick={() => setOpen((o) => !o)}
            />
          </div>
        </div>
      </div>

      <div id="mobile-nav" hidden={!open} className="border-t border-line bg-bg md:hidden">
        <nav aria-label="Primary mobile" className="wrap flex flex-col items-start gap-1 py-5">
          {links.map((n) => (
            <DotLink
              key={n.href}
              href={`/${n.href}`}
              active={active === n.href.slice(1)}
              onClick={close}
            >
              <span className="display text-3xl">{n.label}</span>
            </DotLink>
          ))}
          {cta ? (
            <div className="mt-4">
              <NotchLink href={`/${cta.href}`} onClick={close}>
                {cta.label}
              </NotchLink>
            </div>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
