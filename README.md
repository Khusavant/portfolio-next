# Khusavant's engineering notebook

A personal Next.js portfolio built from Khusavant's public GitHub projects and existing portfolio content. Editorial paper-and-ink design, original architecture diagrams, and project-specific writing.

## Run

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Node.js 20.9+ is required by Next.js; Node.js 24 was used for this build.

```bash
npm run typecheck
npm test
npm run build
npm start
```

## Content

- `lib/projects.ts`: four case studies, documented roles, architecture stages, limitations, repository references.
- `lib/notes.ts`: three short project observations written for this portfolio. Review the personal voice before publishing.
- `app/page.tsx`: introduction, featured projects, about, contact.
- `app/resume/page.tsx`: printable student résumé based on verified information, not a copy of a user-supplied résumé. The browser's Print / Save PDF action exports it.
- `lib/guide.ts`: curated project answers and source links. No API keys are needed for this mode.

Public contact details were recovered from `Khusavant/Portfolio/data/knowledge.json`. GitHub profile confirmed the name Khusavant Choudhary. The supplied LeetCode link is included, but live LeetCode statistics were not fetched or invented. Education uses the user's stated third-year BTech CSE AI background; institution, grades, graduation date, employment history, and achievements are intentionally left out pending confirmation.

Neural Nexus is credited as a team capstone with Khusavant's documented full-stack / LLM / CRM role. No model accuracy, production scale, or independent performance results are claimed. `Demo-Project-on-DL` is presented as FridgeVision because the README and code identify it as a browser computer vision app, despite its conflicting repository description. Diagrams explain system structure; they are not fake product screenshots.

## Optional live LLM answers

Copy `.env.example` to `.env.local`. The site works without this file.

To enable Groq answers, configure **all three** server-side values:

- `GROQ_API_KEY`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

The model defaults to `openai/gpt-oss-120b` and can be changed with `GROQ_MODEL`. Check model availability in your Groq account. A Redis-backed global daily request cap (`AI_DAILY_LIMIT`, default 50, max 200) is required before external inference runs. Each answer has a 350-token output limit. If configuration is missing, budget is exhausted, or a provider fails, the source-linked curated guide continues working. The per-client 15-per-minute request limiter is in memory per server instance; it is not a globally durable per-client abuse control. The daily inference cap is global through Redis. For a high-traffic launch, add deployment-level rate controls. No question logging or database transcript storage is implemented.

LLM answers are labeled separately from curated answers. The LLM gets only the visitor's current question and public project context; it has no tool execution, browsing, or private-data access. Live Groq/Redis inference requires credentials and has not been exercised in this workspace. Basic prompt constraints reduce unsupported claims but cannot guarantee model accuracy. The curated mode was tested.

## Deploy

Production hosting is Appwrite Sites. See [DEPLOYMENT.md](DEPLOYMENT.md) for build settings, server-side secrets, domain setup, and launch checks.

1. Review the public-facing biography, notes, résumé, and project role descriptions.
2. Push the source to GitHub and connect it to a hosting provider that supports a Next.js Node.js server and API routes.
3. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain. It controls sitemap URLs and the metadata base; it defaults to localhost during development.
4. Add the optional AI values only if you want live LLM answers.
5. Deploy a preview and review it, then promote to production.
6. Add your domain in the hosting dashboard and use the exact DNS records that dashboard provides. The Student Pack registrar can remain separate from the host.

The production hosting provider and DNS connection are configured separately from this source repository.

## Design and accessibility

The main experience is server rendered. The guide, hero sketch, and architecture explorer are lightweight client components. Fonts are self hosted; DM Sans is distributed under the included SIL Open Font License in `public/fonts/OFL.txt`. The portfolio itself uses no tracking widgets or music. Its new live-preview embeds load third-party project scripts only after visitor activation; those external sites control their own content. The résumé has a print stylesheet. Keyboard focus, reduced motion, semantic headings, native modal focus behavior, narrow layouts, and guide loading/error/retry states are verified with Chromium and axe.

## Browser verification

With the site running, run `npm run test:browser` (or set `TEST_URL=http://localhost:3001` to test a production server on another port). Install a Playwright Chromium browser with `npx playwright install chromium` if it is not already present. The script checks page routes, mobile navigation, architecture interactions, source-linked guide answers, clipboard behavior, loading/error/retry states, reduced motion, API validation/rate limits, print layout, and axe accessibility. Captures and the report are written to `work/qa/`.

## Live deployments and interactive labs (v2)

The original notebook theme and selected work remain intact. New areas:

- Home `#live`: real screenshots and opt-in, sandboxed iframes for five published deployments. No third-party website loads in an iframe until the visitor chooses to interact. Wide/mobile controls adjust the iframe viewport. Source and new-tab links remain available. `lib/deployments.ts` is the allowlist; there is no user-supplied iframe URL or proxy.
- `/lab`: three separate demonstrations, with related case-study links.
- `/lab/interface`: scroll-linked composition, real backdrop-blur controls, interactive workspace states, motion toggle, and reduced-motion support. The immersive styling is confined to this separate page.
- `/lab/backend`: real GET/POST requests to `/api/lab/tasks`, bounded reads, action validation, same-origin write checks, an HTTP-only session cookie, session limits, rate limiting, and an actual request/response inspector. State is temporary in-process memory, not a production database. It expires after 30 minutes and can reset on restart or between server instances. No real project data is changed.
- `/lab/ai`: calls the same `/api/ask` endpoint as the guide. Shows its actual provider/mode, source matching, server time, the public system-prompt template, and JSON output. Source matching is keyword-based; no embeddings or vector-search claims are made. Only matched project context is appended for external inference. The trace is execution metadata, not chain-of-thought.
- A conceptual illustrated student alter ego appears in About and the lab. The floating Notebook Khush guide has section navigation, a reading-progress ring, keyboard focus management, Escape dismissal, and an assistant shortcut. It is not based on a photograph and should not be treated as an accurate likeness.

Deployment review: Neural Nexus, FridgeVision, SplitWaise, the React shop, and WeatherApp returned successful public pages. The CRM's frontend loaded, but its data API was unreachable during the rendered-page review; that limit is disclosed. Its sample dashboard values are not used as verified project results. The import/export deployment blocks embedding with `X-Frame-Options: DENY`, so it opens separately. RoomSplit's listed Vercel deployment returned 404 and was not advertised as live. Third-party deployment health can change. The portfolio does not promise backend availability for those sites or control their scripts/accessibility.

`npm run test:lab` verifies the new demos. To check your own deployment independently of the externally hosted React shop, use `SKIP_EXTERNAL_PREVIEW=1 TEST_URL=https://khusavant-portfolio.appwrite.network npm run test:lab`. This explicitly records the skipped external dependency in the report; the default run still requires the embedded shop to load. Reports include the tested base URL and timestamp. It includes an actual embedded React shop interaction (local cart state, no purchase), backend session isolation, validation and origin rejection, AI mode disclosure, mascot navigation, reduced motion, and responsive accessibility. AI provider/budget success and failure paths are separately tested using mocks; no live Groq/Redis credentials are configured.

## Separate silent demo video

`public/media/interface-walkthrough.mp4` is an approximately 33-second real screen recording of `/lab/interface`, with no audio track. It is shown only on the separate interface page, with controls and no autoplay. `public/media/interface-walkthrough.vtt` provides descriptive captions. The recording source is preserved in `work/qa-v2/recordings/` in this workspace; the reproducible capture/edit script is `scripts/record-interface.mjs`. With the site running, Playwright Chromium and FFmpeg installed, run `npm run demo:record` (optional `TEST_URL` selects another port). The script captures real browser interactions and transcodes to H.264 with FFmpeg. No generated video, voiceover, or music is used.

## Interface field notes update

The interface lab now uses the portfolio’s paper, ink, sage, and clay palette. Six scroll chapters cover structure, motion, material, interaction, AI integration, and review. A roughly nine-viewport desktop scroll range and chapter shortcuts give visitors time to read without intercepting wheel or touch input. Glass appears during the material stage. A requestAnimationFrame loop eases visual progress, and reduced-motion or motion-off modes remove the long pinned range. Skills are tied to this portfolio and documented projects; the actual model call remains in the AI lab.

The interface lab uses GSAP ScrollTrigger for a scrubbed multi-stage timeline. Laptop scroll distance is longer than touch, touch scrub is tighter, and animation transforms run outside React. The reference is https://gsap.com/scroll/; original portfolio colors, content, and components are retained.
