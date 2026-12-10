# Deployment (Vercel)

> **Never** deploy to, link or alias the anniversary project at `https://nadara-12-years.vercel.app/`. Use a **new** Vercel project (suggested name: `nadara-clinic`).
>
> Production is allowed only after the owner authorizes it and the clinic approves the content (see `LAUNCH_CHECKLIST.md`).

The site is fully static except for the locale redirect proxy. It needs no secrets, no database and no server-side environment variables.

## Option A: Git integration (recommended)

1. In Vercel, go to **Add New → Project → Import** and choose the GitHub repo `eyadsofian/nadara`.
2. Framework: Next.js. Build command: `npm run build`. Install command: `npm ci`. Leave the other settings at their defaults.
3. Under **Settings → Environment Variables**, set the following for the **Preview** environment:
   - `NEXT_PUBLIC_SITE_STAGE` = `preview`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` = the clinic's WhatsApp number, digits only (for example `2010xxxxxxxx`)
   - `NEXT_PUBLIC_SITE_URL` is optional for previews. Without it, canonical URLs use `http://localhost:3000`, which is harmless while the site is `noindex`.
4. Under **Settings → Git**, set the production branch to a branch that does not exist yet (for example `release`). Pushes and pull requests then create **preview** deployments only.

Each pushed branch or pull request gets a preview URL.

## Option B: CLI preview from a checkout

```bash
npm i -g vercel
```

```bash
vercel login
```

```bash
vercel link --yes --project nadara-clinic
```

Check that `.vercel/project.json` names the new `nadara-clinic` project and not the anniversary project.

```bash
vercel deploy --build-env NEXT_PUBLIC_SITE_STAGE=preview --env NEXT_PUBLIC_SITE_STAGE=preview
```

`vercel deploy` without `--prod` creates a preview deployment and prints its URL. In CI, add `--token "$VERCEL_TOKEN"` with a token stored as a CI secret, never in the repository.

## Production (only after approval)

In the project's **Production** environment, set:

- `NEXT_PUBLIC_SITE_STAGE` = `production`
- `NEXT_PUBLIC_SITE_URL` = `https://<final-domain>`
- optionally `NEXT_PUBLIC_GA_ID`

Then attach the clinic's domain and promote a verified preview (`vercel promote <preview-url>`), or merge to the production branch.

## What the build serves

- 48 static pages: 2 locales × 15 routes plus the service and branch detail pages, `robots.txt`, `sitemap.xml` and icons.
- Security headers from `next.config.ts`:
  - CSP (`frame-ancestors 'none'`, `object-src 'none'`, `form-action 'self'`);
  - HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP.
- `.vercelignore` keeps `source-assets/` (the 32 MB of original posters), `docs/` and `tests/` out of the upload.
