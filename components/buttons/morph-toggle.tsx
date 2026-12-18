"use client";

import { useSyncExternalStore } from "react";

export const variant = "btn-morph" as const;

type Theme = "dark" | "light";

function readTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

/** The theme lives on the <html> element, so the button follows that attribute. */
function subscribe(cb: () => void) {
  const observer = new MutationObserver(cb);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** Theme toggle: the sun's disc slides into a crescent and the rays fold away. */
export function MorphToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, (): Theme => "dark");

  function toggle() {
    const next: Theme = readTheme() === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage may be blocked; the theme still applies for this visit */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`btn-base ${variant}`}
      aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <defs>
          <mask id="morph-mask">
            <rect width="24" height="24" fill="white" />
            <circle className="btn-morph__cut" cx="17" cy="7" r="6" fill="black" />
          </mask>
        </defs>
        <circle
          className="btn-morph__disc"
          cx="12"
          cy="12"
          r="5.5"
          fill="currentColor"
          mask="url(#morph-mask)"
        />
        <g
          className="btn-morph__rays"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5" />
        </g>
      </svg>
    </button>
  );
}
