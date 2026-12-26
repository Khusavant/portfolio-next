# Production deployment on Appwrite Sites

Source repository: https://github.com/Khusavant/portfolio-next
Production domain: https://khusavant.me

## Build settings

- Git branch: `main`
- Framework: Next.js (server-side rendering, not a static export)
- Root directory: `/`
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `.next`
- Runtime: Node.js 24 or another supported Node.js runtime meeting Next.js requirements

## Environment variables

Set these in the site's environment settings before building:

| Variable | Value or purpose | Secret |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://khusavant.me` | No |
| `GROQ_MODEL` | `llama-3.3-70b-versatile` (confirm availability in your Groq account) | No |
| `AI_DAILY_LIMIT` | `50` | No |
| `GROQ_API_KEY` | Your Groq API key | Yes |
| `UPSTASH_REDIS_REST_URL` | Your Redis REST endpoint | Yes |
| `UPSTASH_REDIS_REST_TOKEN` | Your Redis REST token | Yes |

Keep credentials server-side in the hosting dashboard; never commit them. Redeploy after variable changes. The AI route enables external inference only when all three credentials are set. It uses Redis to enforce a shared daily allowance and falls back to explicitly labeled curated answers on failure.

The backend task sandbox intentionally stores temporary demonstration data in server memory. It is not a durable personal task database. Test create, toggle, reset, and a separate browser session after deployment. The runtime's handling of session state must be verified on the deployed service.

## Custom domain

Add `khusavant.me` to the site's Domains settings using the active deployment rule. Use the exact records Appwrite provides. Namecheap remains the registrar. Inspect existing records before changing DNS; preserve any email or verification records. If delegating nameservers, recreate required records in Appwrite DNS first. Configure `www.khusavant.me` as an additional domain or redirect only after choosing its rule explicitly.

## Launch verification

- HTTPS succeeds for `khusavant.me`.
- Home, case studies, resume, and all lab pages load.
- The sitemap and metadata use `https://khusavant.me`.
- The backend lab can create, toggle, and reset a task.
- An AI question about a documented project returns `mode: "llm"`, provider `Groq`, source links, and a non-empty answer. Curated mode alone does not verify external inference.
- Unsupported questions and inference failures continue to show a labeled fallback.

The Education offer has usage limits and an expiry date. Confirm the exact terms in your Appwrite organization billing page; do not enable paid overages or upgrades for a free deployment.
