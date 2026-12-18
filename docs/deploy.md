# Deploying

The site is a standard Next.js app (App Router). The home page, case studies and resume are static. Only `/api/contact` and `/api/ask` run on the server. Node 20.9 or later.

## Environment variables

Set these in the host's dashboard. See `.env.example` for the full list.

| Variable                                                        | Needed for                                                                             |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                          | Canonical URLs, sitemap, Open Graph, JSON-LD. Set to the real domain, with `https://`. |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`      | The contact form.                                                                      |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`                                  | Optional analytics.                                                                    |
| `FEATURE_ASK_ASSISTANT`, `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL` | Optional phase 2 assistant.                                                            |

`NEXT_PUBLIC_*` values are baked in at build time. Rebuild after changing them.

## Vercel

1. Import the repository. The framework is detected as Next.js. No build settings to change.
2. Add the environment variables for Production (and Preview if you want).
3. Deploy. Add the custom domain, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

## Netlify

1. Import the repository. `netlify.toml` sets the build command and the Next.js plugin.
2. Add the environment variables under Site configuration, Environment variables.
3. Deploy. Add the custom domain, then set `NEXT_PUBLIC_SITE_URL` and redeploy.

## Docker

The `Dockerfile` builds the standalone output into a small non-root image.

```powershell
docker build -t portfolio --build-arg NEXT_PUBLIC_SITE_URL=https://example.com .
docker run -p 3000:3000 --env-file .env.local portfolio
```

Pass `NEXT_PUBLIC_*` values as build args (they are compiled in) and the secrets as runtime env.

## Before going live

- Replace `public/Meenakshi-Pramod-Resume.pdf`. The current file is a copy of the resume and includes a phone number.
- Work through the TODO list in the README.
- Check `/sitemap.xml`, `/robots.txt` and the Open Graph image at `/opengraph-image` on the live domain.
- Send yourself a test message through the contact form.
