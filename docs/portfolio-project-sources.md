# Live portfolio projects

[Back to README](../README.md)

The student requested these five projects in this order on December 9, 2026.
Descriptions reflect inspected source, deployment metadata, and public interfaces;
they do not imply usage, revenue, client impact, or independently audited results.

| Project | Live destination | Evidence for description and stack |
| --- | --- | --- |
| Stoic Companion | https://stoic-companion-jet.vercel.app/ | [README](https://github.com/yungjorge/stoic-companion/blob/main/README.md), [frontend dependencies](https://github.com/yungjorge/stoic-companion/blob/main/frontend/package.json), [backend dependencies](https://github.com/yungjorge/stoic-companion/blob/main/backend/requirements.txt), [retrieval evaluation](https://github.com/yungjorge/stoic-companion/blob/main/docs/RETRIEVAL_EVALUATION.md), public interface |
| USA Doors & Windows | https://www.usadoorsandwindows.com/ | Vercel `usadoors` project: Vite preset and GitHub link to `yungjorge/clifton-craftsmanship`; deployed JavaScript confirms React; public services, gallery, and estimate navigation |
| ResumeButler | https://www.resumebutler.io/ | Vercel `resumebutler` project and linked GitHub repository; matching local `resume-optimizer` checkout's package manifest and remote; student-supplied role in discovery brief; public tailoring workflow |
| CRT Pomodoro | https://crt-pomodoro.vercel.app/ | [Dependencies](https://github.com/yungjorge/crt-pomodoro/blob/master/package.json), [implementation](https://github.com/yungjorge/crt-pomodoro/blob/master/app/page.tsx), public timer |
| Infinite Affinity Board | https://infinite-affinity-board.vercel.app/ | [README](https://github.com/yungjorge/infinite-affinity-board/blob/master/README.md), [dependencies](https://github.com/yungjorge/infinite-affinity-board/blob/master/package.json), public canvas |

The GitHub connector exposed the Stoic, CRT, and affinity repositories. It did not
expose the USA Doors or ResumeButler source repositories, so no public source-code
links are displayed for those two projects. Only confirmed technology is listed.

The supplied CRT deployment URL redirected to a Vercel login. The production alias
above was found in the account's project listing and verified publicly accessible.

## Preview assets and limits

`public/projects/*.jpg` contains real browser screenshots captured on December 9,
2026. Preview links and the text action links both open the relevant live project.
The affinity screenshot contains three demonstration notes created in the browser
for this portfolio; it is labeled as a sample board. Other previews show the public
entry screen. Screenshots are local assets, not embedded third-party pages.

Stoic initially displays offline fallback copy while loading. After initialization,
the interface says "Grounded in original texts". Its public `/api/v1/health`
reported `demo_mode: true`, OpenAI embedding and generation providers, and
`chat_model: gpt-4.1-mini`. Guest demo mode does not imply template inference.
The portfolio reflects the initialized state and provider status. The repository
documents source validation and its separate local retrieval evaluation. No fresh
inference or retrieval benchmark was run for this portfolio, and no paid AI calls
were made.

ResumeButler's public interface was inspected without uploading a resume, invoking
AI processing, purchasing credits, or asserting its marketing performance claims.
The earlier Stripe sandbox statement was owner-supplied historical context; this
portfolio update does not establish current payment mode.

This iteration was reviewed locally first. The student subsequently requested
production publication on December 9, 2026; the showcase and resume updates are
now on Vercel. See [deployment verification](vercel-deployment.md).

## Local review

Open [the local homepage](http://localhost:3005) or
[Work](http://localhost:3005/work). Port 3000 is occupied by another project, so
this portfolio uses the existing Compose port override:

```sh
APP_PORT=3005 docker compose up --build -d
docker compose ps
curl --fail http://localhost:3005/api/health
```

Run from the repository in Ubuntu/WSL. Keep the existing Docker service running
for local review. These commands do not deploy to Vercel.

[Desktop homepage screenshot](evidence/portfolio-showcase-local-home.jpg)

Lint, TypeScript, formatting, the production Docker builder, and all 12 browser
tests passed. Responsive overflow and automated accessibility checks covered all
five themes. See the [student handoff](my-discovery-brief.md) for the verification
scope and limitations. Production publication followed explicit student approval.
