# greenstoneassets.com — guide for Claude sessions

Website for Greenstone Ventures LLC (partners Chris Cieslak and Dan Brault), which buys and operates self-storage facilities.
Built from the iBuy585 / Orlando Sell Now template (github.com/danbme-agents/ibuy585); keep shared fixes in sync when practical.
Replacing a Hostinger Website Builder site. Primary goal: storage facility owners submit their facility for an offer; SEO for "sell my self storage facility".

## Read first
- `docs/assessment.md` — approved plan (also in Claude Docs: "Greenstone Website Rebuild Plan").
- `docs/decisions.md` — decisions made and still open. Update it when a decision changes.
- `docs/content-rules.md` — claim and content rules. **Never invent facts, reviews, or legal claims.**
- **Storage only**: no industrial or multifamily content (Dan, 2026-12-10). **No investor fundraising**: no returns, prefs, or "invest with us" (Dan, 2026-12-04).

## Stack
- Astro 7 (static output) + TypeScript + Tailwind CSS 4 (`src/styles/global.css` holds design tokens).
- Cloudflare Workers: static files from `dist/`, plus `worker/index.ts` for `/api/*` only.
- Company facts live in `src/data/company.ts`; portfolio in `src/content/properties/`; owner situations in `src/content/situations/`.
- Leads: `/api/lead` → D1 backup → email to storagewithdan@gmail.com via Cloudflare Email Sending (`send_email` binding, sender leads@greenstoneassets.com; see docs/decisions.md). Never enable Email Routing on the apex: it would replace the Google Workspace MX.

## Commands
- `npm run dev` — Astro dev server (no `/api` routes).
- `cp .dev.vars.example .dev.vars && npm run preview` — full site + Worker locally on :8787 (leads are logged, not sent).
- `npm run verify` — type check, unit tests, build, content quality gate. Must pass before every commit.

## Rules
- Trailing slashes on all pages. Old Hostinger URLs (no slash) 301 to the slash versions: `public/_redirects` + `scripts/old-urls.txt`. Run `npm run preview` then `npm run test:old-urls` after any URL change.
- `/thanks/` is `noindex` and excluded from the sitemap.
- No new dependencies without a clear reason. No client-side frameworks; small vanilla scripts only.
- Secrets go in Cloudflare (`wrangler secret put`), never in Git or chat.
- Do not deploy to production or change DNS without Dan's explicit approval.

## Current status
See "Progress" in `docs/decisions.md`.
