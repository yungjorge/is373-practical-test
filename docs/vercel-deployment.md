# Portfolio deployment on Vercel

[Back to README](../README.md)

Current portfolio: https://jorge-sanchez-portfolio-one.vercel.app

The portfolio now uses the Vercel project `jorge-sanchez-portfolio` in
`yungjorges-projects`. The old nip.io addresses are no longer the portfolio entry
points. Historical DigitalOcean assignment evidence remains in the repository.

The Vercel project uses the Next.js framework preset, Node.js 24.x, `npm ci`, and
`npm run check && npm run build`. `next.config.ts` disables standalone output
when `VERCEL` is set so Vercel can package the app; Docker retains standalone output.
The local `.vercel/project.json` links this checkout to the project and is ignored
by Git. No environment secrets are required by the current portfolio.

From a Node.js 24 environment in the project directory:

```sh
npm run check
npx vercel@latest deploy --prod
```

Sign in with `npx vercel@latest login` if needed. On a fresh checkout, first run
`npx vercel@latest link` and select the existing project. Do not create a second
project. If running the Windows CLI from a WSL UNC directory, stage the source
in a local Windows directory before deploying; the initial deployment used a
clean copy of tracked source and the same local project link.

Deployments currently use the CLI. The historical GitHub Actions workflow still
targets the old DigitalOcean course stack; it does not publish to Vercel.
No old server resources were deleted as part of this migration.

## MarketForge publication — December 10, 2026

The existing Vercel project published feature-branch snapshot `e08418a` as
production deployment `dpl_6dWFxnuLJAD9bqUAxC6eWcZKN8ZL`. The public alias
remains https://jorge-sanchez-portfolio-one.vercel.app. The new route is
`/work/marketforge-ai`; no MarketForge server or other application was changed.
The [draft PR](https://github.com/yungjorge/is373-practical-test/pull/1) stays open
for review; deployment used the existing CLI workflow rather than a main merge.

ESLint, TypeScript, formatting, Docker build, and all 14 local browser tests passed.
A fresh unauthenticated production browser confirmed the case study, all ten
images, desktop/mobile layouts, public evidence, zero case-study axe violations,
no page errors, and health HTTP 200. See [detailed evidence](marketforge-evidence.md#portfolio-delivery-verification--december-10-2026)
for screenshots, actual checks, initial test corrections, and remaining limits.
Later commits on this branch add documentation and screenshots only.

## Verification on December 9, 2026

### Reviewed portfolio published to production

The student explicitly requested production publication after local review of the
live-project showcase and resume/current-role updates. Deployment
`dpl_EHW4EeQwWN6ZNW6Fj1tmD54JJpXz` reached Ready and was promoted to the current
portfolio URL above. [Deployment details](https://vercel.com/yungjorges-projects/jorge-sanchez-portfolio/EHW4EeQwWN6ZNW6Fj1tmD54JJpXz).

The staged application files were hash-checked against the reviewed local
checkout. Vercel passed ESLint, TypeScript, and its production build. The 13 local
browser tests had passed before publication; they were not repeated in production.
Unauthenticated HTTPS requests to `/`, `/work`, `/about`, `/api/health`, and all
five project screenshots returned 200. Live HTML includes the Stoic feature,
updated S:US/Workflow Core content and credentials, and the expected mail/telephone
destinations. Health returned `{"status":"ok"}`. No Git commit or push was made.

### Initial Vercel migration

- Vercel production deployment `dpl_7P9sGPgPPR9ZGoTe2BUitgRSqCAD` reached Ready.
- ESLint, TypeScript, and the production build passed in Vercel.
- The same checks and a standalone production build passed in a local Windows
  staging directory using Node.js 24. Docker itself was not rebuilt.
- Unauthenticated HTTPS requests to `/`, `/work`, `/about`, `/studio`, `/learn`,
  and `/api/health` returned 200. Health returned `{"status":"ok"}`.
- Browser inspection confirmed homepage rendering and Work/About navigation.
- Local Markdown links and `git diff --check` passed. The full browser regression
  suite was not rerun. The existing QA-test label and pending contact details
  remain part of the portfolio content.
