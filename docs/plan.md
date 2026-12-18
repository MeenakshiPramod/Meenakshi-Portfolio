# Build plan

Short plan written before the build. It is kept as a record; `README.md` is the live reference.

## File tree

```
app/
  layout.tsx            fonts, theme script, metadata, JSON-LD, header/footer
  page.tsx              home: hero, about, experience, skills, projects, contact
  projects/[slug]/      case study pages (statically generated from content)
  resume/               print-friendly resume page
  styleguide/           dev-only button and token showcase (404 in production)
  api/contact/          Zod + honeypot + rate limit + Resend
  api/ask/              phase 2 assistant (404 unless FEATURE_ASK_ASSISTANT=true)
  sitemap.ts robots.ts opengraph-image.tsx icon.svg not-found.tsx
components/
  buttons/              one file per button, each with its own variant class
  sections/             hero, about, experience, skills, projects, contact
  ...                   request trace, architecture diagram, masked heading
content/                typed JSON, validated by Zod, the only place text lives
lib/                    content loader, schemas, rate limit, ask assistant, icons
tests/                  content schema, contact, rate limit, buttons, slop, facts
scripts/                copy linter, slop scan, icon generator, shots, a11y
docs/                   plan, design decisions, buttons, deploy
```

## Design tokens

- Concept: mission control. Dark first, light mode available.
- Palette (dark): ink `#0E1513`, panel `#141C19`, line `#2A3732`, text `#E8ECE6`,
  muted `#A3B0A8`, accent sodium amber `#F0A93B`, status green `#7FD1A0`.
- Palette (light): paper `#EDF0EC`, panel `#F8FAF7`, line `#C5CEC7`, text `#101715`,
  muted `#46534C`, accent text `#8F5A00`, accent fill `#F0A93B`.
- Type: Bricolage Grotesque (display, set condensed), Instrument Sans (text),
  JetBrains Mono (small labels).
- Grid: 12 columns, 1200px max width, 4px spacing base.

## Content model

`site`, `experience[]`, `projects[]` (with `caseStudy`), `skills[]` (each with
`usedIn[]` references to real jobs, projects or certifications), `values[]`
(transferable skills with evidence), `education[]`, `certifications[]`, `todos[]`.
Every missing fact is a `todo` with an id that must appear in `README.md`.

## Button list (each has its own variant)

| Button             | Variant class  | Behaviour                            |
| ------------------ | -------------- | ------------------------------------ |
| View work          | `btn-sweep`    | fill sweeps in from the left         |
| Download resume    | `btn-draw`     | underline draws, arrow nudges        |
| Send message       | `btn-key`      | presses in like a key, sent state    |
| Project links      | `btn-brackets` | corner brackets reveal               |
| Social icons       | `btn-orbit`    | circle tilts, label appears          |
| Theme toggle       | `btn-morph`    | sun and moon morph                   |
| Nav links          | `btn-dot`      | dot slides under the label           |
| Back to top        | `btn-ring`     | ring fills with scroll progress      |
| Get in touch (nav) | `btn-notch`    | notched corner squares off           |
| Menu (mobile)      | `btn-burger`   | bars fold into a cross               |
| Skill tiles        | `btn-tile`     | icon lifts, selected tile gets a tab |
| Copy email         | `btn-flip`     | label flips to Copied                |
| Print resume       | `btn-march`    | dashed border marches                |
| Case study link    | `btn-slab`     | label slides, rule extends           |
| Back link          | `btn-back`     | arrow slides left                    |
| Next project       | `btn-next`     | title shifts, arrow follows          |
| Skip link          | `btn-skip`     | drops in from the top on focus       |
| Ask assistant send | `btn-ping`     | ring ping while waiting (flag only)  |
