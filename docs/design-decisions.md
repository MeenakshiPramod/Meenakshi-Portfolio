# Design decisions

Concept: **mission control**. A calm, dark-first operations room where every status is readable and nothing blinks for no reason. Light mode is a paper-and-ink version of the same system.

## Skills used, and one that was missing

Order of precedence from the brief: the brief, then mengto `editorial-portfolio-chapters`, then taste-skill `design-taste-frontend`, then anthropic `frontend-design`.

| Skill                                 | Status        | What I took from it                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| mengto `editorial-portfolio-chapters` | Read          | Sections as distinct chapters, work before explanation, 12-column grid, hairline rules and almost no shadow, grotesk display face with a neutral text face, compact mono labels, project title and action always visible (never hover-only), oversized `clamp()` headings with a short mask reveal, 160-220 ms control feedback and 500-760 ms entrances, no scroll hijacking, no parallax, a decisive contact chapter, "remove invented claims". |
| mengto `masked-reveal`                | Read          | The masked heading reveal. Built with Framer Motion (`components/masked-heading.tsx`), not GSAP. It renders immediately under reduced motion.                                                                                                                                                                                                                                                                                                     |
| mengto `staggered-word-reveal`        | Read in part  | Stagger timing only. I did not add a second word-by-word effect, to stay inside the "one hero entrance, two scroll moments" limit.                                                                                                                                                                                                                                                                                                                |
| mengto `scroll-progress-timeline`     | Read in part  | The experience rail that fills as you scroll (`components/timeline-rail.tsx`), built with `useScroll`.                                                                                                                                                                                                                                                                                                                                            |
| taste-skill `design-taste-frontend`   | **Not found** | I searched the local skills folders, the synced skills, the plugin store and the skill search. Nothing with that name exists on this machine, so I could not read it. I did not guess its contents. Instead I wrote my own stand-in checks from the anti-slop rules in the brief (see below). If you have the skill, run it against the site and treat its findings as the authority.                                                             |
| anthropic `frontend-design`           | Read          | Commit to one clear aesthetic, avoid default font stacks, pair a distinctive display face with a refined text face, use motion for a few high-impact moments, give the page atmosphere with a real idea (here a faint column grid) rather than decoration.                                                                                                                                                                                        |

The local skill `accumate-anti-slop` is an AccuMate house-voice prose skill. It does not apply to a personal portfolio, so I did not use it.

## Stand-in checks (because the taste-skill was missing)

These run in `npm run gate` and in CI:

- `scripts/lint-copy.mjs` is the copy linter. It fails on banned filler ("Welcome to my portfolio", "passionate about", "cutting-edge", "leverage", "seamless" and similar), emoji, em dashes and exclamation marks in site copy and content.
- `scripts/check-slop.mjs` scans source for gradients, gradient text, glow blobs, glassmorphism, purple and blue-to-pink colours, skill percentage bars, three identical card columns and `<img>` stock photos.
- `scripts/contrast.mjs` computes WCAG contrast for every text and control pair in both themes.
- `scripts/a11y.mjs` runs axe-core in a real browser across pages, themes and widths.
- Vitest covers the content schema, the facts check against the resume, contact validation, rate limiting, unique button variants and the checks above.

## Palette and type

The palette is my own, chosen for this site and checked with `scripts/contrast.mjs`. It is not taken from the reference site.

- Dark: background `#0e1513`, panel `#141c19`, text `#e8ece6`, accent sodium amber `#f0a93b`, ok green `#7fd1a0`.
- Light: background `#edf0ec`, accent text `#8f5a00`, accent fill `#f0a93b`.
- Control borders use `--line-strong` (`#5b6b64` dark, `#78867e` light) to reach 3:1.
- One accent only. Green appears only as a status colour in the request trace.
- Display: Bricolage Grotesque (width axis). Text: Instrument Sans. Mono: JetBrains Mono for labels and status. All self-hosted through `next/font/local`.

## Motion budget

- One hero entrance. It is CSS keyframes (`.settle`), so the name is never hidden and LCP is not delayed.
- Two scroll moments: the masked heading reveal and the experience rail fill.
- The request-trace packet is a small looping indicator inside the hero, not a third scroll effect. The trace reads in full with no animation.
- Everything honours `prefers-reduced-motion` (`lib/use-motion-allowed.ts`, plus CSS media queries).

## Content rules

- Facts come only from the resume (`references/main (1).tex`, `references/MeenakshiPramod.pdf`). `tests/facts.test.ts` checks that every number on the site appears in the resume.
- Missing facts are TODOs. They are tracked in `content/todos.json` and in each project file, shown on the page only in dev, and listed in the README.
- No client names, logos, testimonials or invented stats.
- Skill hover detail shows where a skill was used (a real job, project or certification) through `usedIn`. No percentages.

## Reference site

`mitchellsparrow.com` was used for structure only: top nav, short bio, experience cards with date ranges, skills grid with hover detail, small projects list, contact section, social links. Colours, type, copy, logo and code are all original.
