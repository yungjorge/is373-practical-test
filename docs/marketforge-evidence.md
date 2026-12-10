# MarketForge AI: public evidence notes

Verified December 10, 2026. This is a sanitized portfolio evidence summary, not a
copy of the private project record or an additional assignment report.

- [Public portfolio case study](https://jorge-sanchez-portfolio-one.vercel.app/work/marketforge-ai)
- [Hosted application — login required](https://marketforge-159-223-171-193.sslip.io/)
- [MarketForgeAI storefront](https://www.etsy.com/shop/MarketForgeAI)

## What was checked

| Evidence | Observation | Limit |
| --- | --- | --- |
| Private source and current development PR | Frontend, backend, job worker, source retrieval, integration code, and project records inspected through authorized local checkout and authenticated GitHub access | Private source and operational exports are not published here |
| Current PR checks | Application and documentation checks returned success through authenticated GitHub API inspection | CI is development evidence, not proof of successful commerce or fulfillment |
| Live hosted dashboard | Auth0 session reached the real artwork library, creative brief, stored personalization variants, and quality review | Application access requires login; public screenshots are cropped |
| Etsy buyer pages | All three listing titles, supplier imagery, personalization instructions, and displayed USD prices inspected in the browser | Availability and prices can change; no sale or demand is established |
| Supplier mockups | Approved product mockups from the actual collection used unchanged | Mockups are not inspected physical samples |
| Contribution history | Jorge's engineering work and Peter's test/documentation contributions inspected | No independent production approval or sole authorship claimed |

The GitHub connector did not expose the private repository. Authorized native Git
and authenticated GitHub API access supplied the missing source and CI evidence.
Direct automated webpage fetches were unavailable for the application and Etsy;
the actual pages were inspected through the browser instead.

## Architecture and implementation

The frontend uses Next.js, React, TypeScript, and Auth0 SPA sign-in. FastAPI
validates JWTs and shop membership. Python, Pydantic, SQLAlchemy, and Alembic
support the API and relational model. PostgreSQL stores canonical products,
sources, versions, chunks, review records, and jobs. pgvector provides cosine
retrieval with compatible embedding-model filters; provenance is retained.

LangGraph executes authorization, agent work, and recording stages. Workers use
SQL leases/checkpoints and recorded external results; Redis supplies wake-up
signals and the scheduler queues work. Redis is not the canonical job ledger.
Uncertain paid side effects require reconciliation rather than blind retries.

OpenAI supplies original artwork, briefs, vision review, and embeddings.
Deterministic personalization preserves artwork and places exact text inside
bounded zones. Printify supplies product configurations and real mockups. The
three public listings use Printify's native Etsy sales channel; direct
MarketForge Etsy OAuth is unconnected. A graph database was deferred in favor of
ordinary relational relationships and vector retrieval.

Docker Compose runs the system on DigitalOcean Ubuntu behind Traefik HTTPS.
GitHub Actions checks, workers, scheduling, and encrypted backups exist. Full
alerting and recovery validation remain unfinished. No credentials, account IDs,
private database details, operational budgets, or raw provider exports are
included in this public summary.

## Live listings

Prices observed on December 10, 2026, in USD:

| Product | Price | Public buyer page |
| --- | --- | --- |
| Christmas Cabin Shirt | $29.95 | [Etsy listing](https://www.etsy.com/listing/4637047338) |
| Christmas Market Tote | $27.95 | [Etsy listing](https://www.etsy.com/listing/4637047478) |
| Winter Village Mug | $29.95 | [Etsy listing](https://www.etsy.com/listing/4637047604) |

Buyers supply heading and name instructions. Example names in the screenshots
are demonstration text, not customer records. Etsy does not provide an
interactive personalized preview. Real orders still require personalized file
preparation, inspection, and production approval.

## Public image provenance

All files are under `public/projects/marketforge/`:

- `asset-library.jpg`: actual hosted artwork library, cropped to product artwork.
- `creative-brief.jpg`: actual hosted brief, cropped to creative requirements.
- `workflow-stages.jpg`: actual saved run, including its unfinished review state.
- `source-research.jpg`: actual permitted editorial source and its stated limits.
- `personalization-variants.jpg`: actual stored previews with example names.
- `quality-review.jpg`: actual AI review table, cropped to scores and reasons.
- `etsy-storefront.jpg`: actual three-product storefront gallery and prices.
- `christmas-cabin-shirt.jpg`, `christmas-market-tote.jpg`, and
  `winter-village-mug.jpg`: approved actual Printify supplier mockups, unchanged.

Screenshots were captured December 10, 2026. Account identifiers, operational
budgets, administrative release controls, and customer information are excluded.
The architecture diagram is an original explanatory SVG, not a dashboard image.
AI quality scores are review aids, not certification of originality, demand,
or physical print quality.

## Attribution

MarketForge is an NJIT IS373 group project by Jorge Sanchez and Peter Balasis.
Jorge drove product direction, business requirements, architecture, database and
retrieval design, AI-assisted implementation, integrations, infrastructure,
GitHub workflows, testing, and delivery. This does not claim independent manual
authorship of every line.

Repository history records Peter's synthetic product fixtures, listing-evaluation
runner, local demo QA notes, and peer-review documentation. These contributions
are distinct from owner-led hosted release and provider checks. Automated tests,
AI critique, owner approval, supplier readback, and buyer-page inspection are
separate evidence types; they do not substitute for a verified physical sample
or an independently delivered real customer order.

## Remaining limits

Automatic discovery of proven bestsellers and authorized Etsy research ingestion
are unfinished. Permitted source retrieval can inform creative briefs but does
not prove market demand. Direct Etsy OAuth, autonomous publication, and automatic
paid fulfillment are not live capabilities. Synthetic file handoff is development
evidence; real customer delivery, physical samples, sales and demand, complete
alerting, and operational recovery validation remain unverified.

## Portfolio delivery verification — December 10, 2026

- [Draft portfolio PR #1](https://github.com/yungjorge/is373-practical-test/pull/1),
  branch `feat/marketforge-portfolio-case-study`. The draft is not merged.
- Vercel deployment `dpl_6dWFxnuLJAD9bqUAxC6eWcZKN8ZL` reached Ready and was
  aliased to the existing public portfolio.
  [Deployment details](https://vercel.com/yungjorges-projects/jorge-sanchez-portfolio/6dWFxnuLJAD9bqUAxC6eWcZKN8ZL).
- `docker compose exec -T web npm run check`: ESLint and TypeScript passed.
- `docker compose exec -T web npm run format:check`: passed.
- `docker build --target builder -t is373-marketforge-portfolio-check .`: passed,
  including the new static case-study route.
- In an isolated container, `npm run test:e2e -- --workers=1`: **14 passed** in
  3.2 minutes. Coverage includes route/image loading, the new case study,
  existing projects/About/contact, theme persistence, course controls, and skip
  navigation. All five themes passed responsive overflow checks at 1440, 768,
  390, and 320 pixels and axe checks including the new case study.
- The initial run had one test locator mismatch and three 30-second timeouts.
  The locator was aligned with the actual accessible link name; route/theme
  sweeps received explicit time budgets. The complete corrected suite passed.
  An existing non-blocking React inline-script warning appeared during theme
  navigation; no production browser error was observed.
- A separate fresh, unauthenticated Playwright Chromium context verified the
  public homepage-to-case-study path, ten loaded images, eight workflow stages,
  three products, section anchors, public GitHub evidence, desktop/mobile layouts,
  zero case-study axe violations, no page errors, and health HTTP 200. GitHub
  briefly returned 429 to one container request; normal-network inspection and
  subsequent browser checks returned 200.
- [Desktop screenshot](evidence/marketforge-production-desktop.jpg) and
  [mobile screenshot](evidence/marketforge-production-mobile.jpg).
- Relative Markdown file targets in changed documentation and `git diff --check`
  passed. The original local Docker service remained healthy at port 3005.
- [Individual record update](https://github.com/yungjorge/is373-individual-record/commit/8f7d1d5)
  appends dated progress after successful publication. Original Plan-stage text,
  Stoic Companion, and career/retrieval research were preserved.

Manual screen-reader testing, other browser engines, and the planned independent
new-reader usability study were not performed. The MarketForge operational
milestones above remain outstanding; portfolio publication does not complete them.
