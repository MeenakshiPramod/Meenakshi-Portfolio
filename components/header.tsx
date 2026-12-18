"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BurgerButton } from "./buttons/burger-button";
import { CmdButton } from "./buttons/cmd-button";
import { DotLink } from "./buttons/dot-link";
import { MorphToggle } from "./buttons/morph-toggle";
import { NotchLink } from "./buttons/notch-link";
import { CommandPalette, type PaletteData } from "./command-palette";

type NavItem = { label: string; href: string };

// "top" is the hero: while it is in view no nav link is current.
const SECTION_IDS = ["top", "about", "experience", "skills", "projects", "contact"];

export function Header({
  nav,
  name,
  initials,
  palette,
}: {
  nav: NavItem[];
  name: string;
  initials: string;
  palette: PaletteData;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [spied, setActive] = useState("");
  const active = pathname === "/" ? spied : "";
  const burger = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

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

  // Slide the pill under the active link. Writes straight to the element, so nothing re-renders.
  useLayoutEffect(() => {
    const place = () => {
      const p = pill.current;
      const n = navRef.current;
      if (!p || !n) return;
      const el = n.querySelector<HTMLElement>('[aria-current="true"]');
      if (!el) {
        p.style.opacity = "0";
        return;
      }
      p.style.opacity = "1";
      p.style.width = `${el.offsetWidth}px`;
      p.style.transform = `translateX(${el.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  // Ctrl or Cmd + K opens the palette.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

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
    <header className="no-print fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <div className="frost mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-3 rounded-full pr-2 pl-2.5">
        <Link href="/" className="flex items-center gap-3 rounded-full">
          <span
            aria-hidden="true"
            className="mono grid h-10 w-10 place-items-center rounded-full bg-accent-fill font-semibold text-on-accent"
          >
            {initials}
          </span>
          <span className="display sr-only text-lg sm:not-sr-only sm:block">{name}</span>
        </Link>

        <nav
          ref={navRef}
          aria-label="Primary"
          className="has-pill relative hidden items-center md:flex"
        >
          <span ref={pill} className="nav-pill" aria-hidden="true" style={{ opacity: 0 }} />
          {links.map((n) => (
            <DotLink key={n.href} href={`/${n.href}`} active={active === n.href.slice(1)}>
              {n.label}
            </DotLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <CmdButton onOpen={() => setPaletteOpen(true)} />
          </div>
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

      <div
        id="mobile-nav"
        hidden={!open}
        className="frost mx-auto mt-2 max-w-[1120px] rounded-3xl md:hidden"
      >
        <nav aria-label="Primary mobile" className="flex flex-col items-start gap-1 px-5 py-5">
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

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} data={palette} />
    </header>
  );
}
