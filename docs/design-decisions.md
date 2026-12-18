# Design decisions

Concept: **obsidian and citron**. A dark-first, product-grade interface: warm near-black surfaces, bone-coloured type, one citron accent, rounded surfaces and pill controls. Light mode is bone paper and ink. The hero still carries the "request trace" (retrieve, reason, guardrail, human approval), now as a live console.

This is the second design. The first was an angular "mission control" look in dark green and amber. It was replaced because it read as static and plain. The anti-slop rules did not change; the motion budget and the surface language did (see below).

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

- Dark: background `#08090a`, panel `#0f1213`, raised `#171b1c`, text bone `#f1ede4`, accent citron `#d8f35a`, ok mint `#67e8a5`.
- Light: background bone `#f2efe7`, panel `#fbfaf5`, text ink `#0e1109`. Accent fills stay citron; accent text becomes deep olive `#4a5d00` to keep 4.5:1.
- Control borders use `--line-strong` (`#5b676a` dark, `#7b7f72` light) to reach 3:1.
- One accent only. Mint appears only as a status colour (live dot, "current", trace results).
- Display: Bricolage Grotesque at full width, tight tracking, for a smoother and more premium headline than the old condensed setting. Text: Instrument Sans. Mono: JetBrains Mono for labels and status. All self-hosted through `next/font/local`.
- Shape language: 20px card radius, pill controls, 1px hairlines, no heavy shadows.

## Motion and surfaces (redesign)

The redesign asked for a more dynamic, SaaS-like feel. The earlier limit of one hero entrance and two scroll moments was lifted, and these were added. Each one is decoration over content that is fully readable without it.

- **Hero:** the name rises word by word through a mask (CSS, so LCP is not delayed). A dot field brightens around the pointer. The primary button is pulled toward the pointer. The request trace loops while on screen and fills a log as each stage reports.
- **Nav:** a floating frosted bar (the one place backdrop blur is used) with a pill that slides under the current section. A thin progress line runs along the top edge.
- **Command palette:** Ctrl or Cmd + K opens a search-and-jump dialog (sections, case studies, resume, links, copy email, theme). A native `<dialog>` with combobox keyboard handling.
- **Tool marquee:** a slow, pausable strip of the tools from `content/skills.json`. Real icons only.
- **Spotlight cards:** a soft light and a 1px ring follow the pointer inside cards.
- **Experience:** sticky stack. Each job pins under the header and the next slides over it (wide screens only; a plain list on small screens).
- **Skills:** group tabs with arrow-key navigation, and an inspector that shows where each skill was used.
- **Projects:** cards with a tilt preview panel that shows each project's real result figures from the resume (no screenshots are invented). The in-progress project says so.
- **Case studies:** sections as spotlight cards, results as metric tiles.

What stayed banned: purple or blue-to-pink gradients, gradient text, glow blobs and aurora backgrounds, glass card walls, emoji icons, stock photos, fake logos, testimonials or stats, skill percentages, filler copy.

Narrow exceptions in `scripts/check-slop.mjs`, all confined to `app/premium.css`: radial gradients (pointer spotlights, the dot field), linear gradients used only inside a mask (edge fades, the 1px ring cut-out), and one backdrop blur (the nav). The 16 to 24px card radius rule was removed because the new surface language needs it.

Everything honours `prefers-reduced-motion` (`lib/use-motion-allowed.ts` plus CSS media queries): the marquee becomes a static wrapped list, the dot field and tilt stop following, the sticky stack becomes a plain list, and the trace stays on its finished state.

## Content rules

- Facts come only from the resume (`references/main (1).tex`, `references/MeenakshiPramod.pdf`). `tests/facts.test.ts` checks that every number on the site appears in the resume.
- Missing facts are TODOs. They are tracked in `content/todos.json` and in each project file, shown on the page only in dev, and listed in the README.
- No client names, logos, testimonials or invented stats.
- Skill hover detail shows where a skill was used (a real job, project or certification) through `usedIn`. No percentages.

## Reference site

`mitchellsparrow.com` was used for structure only: top nav, short bio, experience cards with date ranges, skills grid with hover detail, small projects list, contact section, social links. Colours, type, copy, logo and code are all original.
