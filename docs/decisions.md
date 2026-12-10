# Decisions and progress (Greenstone Ventures)

## Progress
- [x] Project created from the iBuy585 build (2026-12-10).
- [x] Pages: Home (with offer form), Sell Your Storage Facility, Portfolio (6 facilities), 7 situation pages, About, FAQ, Contact, Privacy, Thanks. Old URLs redirect (5 pass).
- [ ] GitHub push, Cloudflare Worker + preview, content sign-off, lead email setup, launch.

## Decided
| Date | Decision |
|---|---|
| 2026-12-04 | Leave Hostinger. No investor fundraising on the site (no Invest page, returns, prefs, equity/debt options). /invest → /about/. |
| 2026-12-10 | Storage only: no industrial or multifamily (410 Atlantic, 740 Driving Park, apartment and industrial stats removed). |
| 2026-12-10 | Inquiries go to storagewithdan@gmail.com. Chris approves his bio. Dan: 400+ deals. Keep portfolio numbers (property-level only; investor payouts removed). Remove the five-star strip. |
| 2026-12-10 | Offer form: address first, then name + phone (+ optional email, consent); promise "offer in 1 week or less". Main SEO page: /sell-your-storage-facility/. |
| 2026-12-10 | Situation pages for storage owners (retiring, inherited, low occupancy, deferred maintenance, tired of managing, loan maturing, partners want out). Business guidance only; no state-law claims. |
| 2026-12-10 | Colors from the logo: deep green + stone neutrals. |

## Lead email setup (at launch, needs the domain on Cloudflare)
1. Cloudflare → greenstoneassets.com → Email → Email Routing: enable it for a **subdomain** (e.g. `mail.greenstoneassets.com`) so the main domain's Google Workspace MX records are untouched.
2. Add storagewithdan@gmail.com as a destination address and click the verification link Cloudflare emails.
3. Add to wrangler.jsonc: `"send_email": [{ "name": "SEND_EMAIL", "destination_address": "storagewithdan@gmail.com" }]` and vars `LEAD_EMAIL_FROM` (e.g. leads@mail.greenstoneassets.com), `LEAD_EMAIL_TO`.
Until then, leads are saved in D1 (status "pending") and the cron sends them once email works. /api/status/ shows `emailReady` and counts.

## Open (confirm in the content sign-off)
- Stats: 1,000+ storage units, 22+ years combined experience (from the old site); 6 facilities, 3 states (from the portfolio).
- Portfolio: the unnamed 2018 deal is listed as Geneva Mini Storage (Geneva, NY); Caledonia, NY location inferred from the name. Capstone photo is low resolution.
- Offer points: "Tenants stay in place", "We buy as-is", "No broker commission when you sell to us".
- Consent wording on the form (calls and texts from Greenstone Ventures LLC).
- Phone (585) 364-2161: texts? (Text buttons hidden until confirmed.)
- Analytics: create a GA4 property if wanted.
