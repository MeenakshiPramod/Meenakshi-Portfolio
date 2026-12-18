# Meenakshi Pramod: portfolio

Personal portfolio for Meenakshi Pramod, AI Engineer in Dubai. Concept: **obsidian and citron**, a dark-first, product-grade interface with a light mode and one citron accent. The hero carries a live request trace (retrieve, reason, guardrail, human approval) that reads fully without animation. Extras: a Ctrl or Cmd + K command palette, a pointer-reactive hero, a tool marquee, spotlight cards and a sticky-stack experience section.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Framer Motion. All content is typed JSON in `/content`, validated with Zod. No CMS.

## Run it

Needs Node 20.9 or later.

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000. In development the page shows small TODO notes where a fact is missing, and `/styleguide` previews every button.

```powershell
npm run build
npm start
```

| Script                                    | What it does                                                                                                                                                                                   |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                             | Dev server                                                                                                                                                                                     |
| `npm run build` / `npm start`             | Production build and server                                                                                                                                                                    |
| `npm run lint`                            | ESLint                                                                                                                                                                                         |
| `npm run format` / `npm run format:check` | Prettier                                                                                                                                                                                       |
| `npm run typecheck`                       | `tsc --noEmit`                                                                                                                                                                                 |
| `npm run lint:copy`                       | Copy linter: banned filler, emoji, em dashes, exclamation marks                                                                                                                                |
| `npm run check:slop`                      | Anti-slop scan: gradients, glass, purple, skill bars, three identical cards, stock images                                                                                                      |
| `npm test`                                | Vitest: content schema, facts vs resume, contact validation, rate limit, unique buttons, slop checks, contrast                                                                                 |
| `npm run gate`                            | Everything above, then a production build                                                                                                                                                      |
| `npm run shots`                           | Screenshots at 390px and 1440px into `shots/` (needs a running server and Chrome)                                                                                                              |
| `npm run smoke`                           | Browser smoke test: theme toggle, skills inspector, contact form states, mobile menu, keyboard (needs a running server and Chrome; run it once per 10 minutes, the contact rate limit applies) |
| `npm run a11y`                            | axe-core across pages, themes and widths (needs a running server)                                                                                                                              |

## Environment variables

Copy `.env.example` to `.env.local`. Never commit real values.

| Variable                               | Purpose                                                                                                    |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                 | The real public URL. Used for canonical links, sitemap, Open Graph and JSON-LD.                            |
| `RESEND_API_KEY`                       | Resend API key for the contact form.                                                                       |
| `CONTACT_TO_EMAIL`                     | Where contact messages are delivered.                                                                      |
| `CONTACT_FROM_EMAIL`                   | Verified sender, for example `Portfolio <contact@your-domain.com>`.                                        |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`         | Set to your domain to switch on Plausible analytics. Off when empty.                                       |
| `FEATURE_ASK_ASSISTANT`                | `true` turns on the phase 2 assistant. Off by default. The UI reads it at build time, the API at run time. |
| `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL` | Key and optional model override for the assistant.                                                         |
| `NEXT_PUBLIC_SHOW_TODOS`               | `true` shows TODO notes in a production build.                                                             |

Without the Resend variables the contact form shows a clear "not configured" message and sends nothing.

## Edit the content

Everything on the site comes from `/content`. Change a file, and the page, the case studies, the resume page, the JSON-LD and the assistant corpus all follow.

| File                      | What it holds                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------------- |
| `content/site.json`       | Name, headline, intro, About text, contact details, links, SEO, nav, resume file path                   |
| `content/experience.json` | Jobs, with dates, summary and bullets                                                                   |
| `content/skills.json`     | Skill groups and skills. `usedIn` points to a job, project or certification and drives the hover detail |
| `content/values.json`     | Transferable skills, each with evidence                                                                 |
| `content/education.json`  | Degrees and certifications                                                                              |
| `content/projects/*.json` | One file per project and its case study                                                                 |
| `content/todos.json`      | Open TODOs, shown in development                                                                        |

The schema is in `lib/content/schema.ts`. If a file breaks the schema, `npm test` and the build say which field.

**Facts rule.** Every fact comes from the resume. Do not add an employer, number, quote or link that is not on it. `tests/facts.test.ts` checks the numbers against the resume when the `references/` folder is present.

**Resume file.** Replace `public/Meenakshi-Pramod-Resume.pdf` with the version you want to publish. The print-friendly page at `/resume` is built from the same content.

## Pages

- `/` hero, About, Experience, Skills, Projects, Contact, footer.
- `/projects/[slug]` a case study per project: problem, what I built, architecture diagram, decisions and trade-offs, results (resume numbers only), what I would improve.
- `/resume` print-friendly resume and download button.
- `/styleguide` development only. Returns 404 in production.

## TODO list

Things only you can supply or decide. Each id is a note in the code or content. In development they also show on the page.

Site-wide (`content/todos.json`):

1. `site-url`: set `NEXT_PUBLIC_SITE_URL` to the real domain.
2. `resend-env`: create a Resend account, verify a sending domain, set the three contact variables.
3. `resume-pdf`: replace `public/Meenakshi-Pramod-Resume.pdf`. The current copy contains your phone number.
4. `phone-omitted`: your phone number is deliberately not shown. Add it to `content/site.json` only if you want it public.
5. `logos`: experience entries use monogram tiles. Add official logos only if you have the right to use them.
6. `portrait`: no photo is used. Add one to `public/` and a field in About if you want it.
7. `java-c-usage`: Java and C are on your resume with no project or job attached. Add where you used them (`usedIn` in `content/skills.json`).
8. `employer-check`: confirm that the AccuMate.ai bullets are fine to publish. No client names are used anywhere.
9. `job-title`: your resume subtitle says "AI Engineer & Solution Architect", the site says "AI Engineer". Decide.
10. `demo-links`: CodeMind AI and DEFENDER have no live demo on the resume. Add a URL if one exists.
11. `analytics`: analytics is off. Set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` to enable.
12. `assistant-phase2`: the assistant is built but off. Review its answers before enabling it.

Finance Operations Copilot (in progress, `content/projects/finance-ops-copilot.json`):

- `fin-links`: GitHub and demo URLs.
- `fin-stack`: tools used.
- `fin-problem`: the problem, without client names.
- `fin-built`: what exists so far.
- `fin-architecture`: nodes and edges for the diagram.
- `fin-decisions`: two or three real decisions and trade-offs.
- `fin-results`: only real numbers.
- `fin-improve`: what you would improve next.

Case-study reviews. I wrote these from the resume's bullets. Read each one and correct anything that is not how you would say it:

- `review-codemind-ai`
- `review-aristotle`
- `review-defender`

## Quality checks

Run on the production build at the time of writing:

- Lighthouse (mobile and desktop, home, a case study and the resume page): 98 to 100 in Performance, and 100 in Accessibility, Best Practices and SEO. Home mobile: LCP 1.2 s, CLS 0.
- axe-core across all pages, both themes, mobile and desktop widths: no violations.
- Contrast: every text and control pair passes AA in both themes (`scripts/contrast.mjs`).

Not covered: a manual screen-reader pass, and real-device testing. Do both before you share the link widely.

## Notes

- **Missing taste-skill.** The brief asked for the taste-skill `design-taste-frontend`. It does not exist on this machine, so I could not use it. I wrote stand-in checks instead. Details are in `docs/design-decisions.md`.
- **Local folders.** `references/` (your resume and the reference screenshots) and a stray `~/` folder (cloned skill repos) are in the project folder and are git-ignored. Do not publish them. You can delete `~/` once you no longer need the skills.
- **Rate limit.** The contact form limiter is in memory, so on serverless hosting it is per instance. See `docs/security.md`.
- **CSP.** Scripts allow `'unsafe-inline'` because the site is static. Trade-off explained in `docs/security.md`.
- **Docker.** The `Dockerfile` is written for the standalone build. It has not been built here because Docker is not installed on this machine.

More: `docs/design-decisions.md`, `docs/buttons.md`, `docs/security.md`, `docs/deploy.md`, `docs/plan.md`.

## Next 5 improvements

1. Finish the Finance Operations Copilot case study as the project ships (all `fin-*` TODOs). It is the most current work and the thinnest page.
2. Add a live demo or short screen recording for CodeMind AI and DEFENDER. A visitor can then see them work, not only read about them.
3. Move the rate limiter to a shared store (Upstash Redis) so the contact and assistant limits hold across serverless instances.
4. Add a portrait and a short "how I work" block to About, with real photos only.
5. Turn on the "Ask about my work" assistant after a review pass. Add a small test set of questions it must answer and questions it must refuse.
