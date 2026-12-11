# Decisions and progress (Greenstone Ventures)

## Progress
- [x] Project created from the iBuy585 build (2026-12-10).
- [x] Pages: Home (with offer form), Sell Your Storage Facility, Portfolio (6 facilities), 7 situation pages, About, FAQ, Contact, Privacy, Thanks. Old URLs redirect (5 pass).
- [x] Pushed to GitHub; preview live at https://greenstoneassets.danbme.workers.dev (2026-12-10): 15 pages 200, 5 old URLs OK, noindex.
- [x] DNS moved from Hostinger to Cloudflare 2026-12-11 (registry NS dion/julissa.ns.cloudflare.com; registrar GoDaddy). Copied: 5 Google MX, SPF, DMARC, google._domainkey DKIM; A/AAAA/www left DNS-only to Hostinger until launch.
- [x] LAUNCHED 2026-12-11 on https://greenstoneassets.com (Worker custom domains + www→root rule). Live check: 15 pages and 5 old URLs OK, indexable, Google MX intact.
- [x] Lead email: Dan onboarded Email Sending and verified storagewithdan@gmail.com (2026-12-11); send_email binding + vars in wrangler.jsonc.
- [x] Sitemap submitted in Search Console (Domain property greenstoneassets.com), 2026-12-11. Lead email confirmed working: Dan received test 2 at storagewithdan@gmail.com (2026-12-11).
- [ ] Cancel Hostinger after a few days.

## Decided
| Date | Decision |
|---|---|
| 2026-12-04 | Leave Hostinger. No investor fundraising on the site (no Invest page, returns, prefs, equity/debt options). /invest → /about/. |
| 2026-12-10 | Storage only: no industrial or multifamily (410 Atlantic, 740 Driving Park, apartment and industrial stats removed). |
| 2026-12-10 | Inquiries go to storagewithdan@gmail.com. Chris approves his bio. Dan: 400+ deals. Keep portfolio numbers (property-level only; investor payouts removed). Remove the five-star strip. |
| 2026-12-10 | Offer form: address first, then name + phone (+ optional email, consent); promise "offer in 1 week or less". Main SEO page: /sell-your-storage-facility/. |
| 2026-12-10 | Situation pages for storage owners (retiring, inherited, low occupancy, deferred maintenance, tired of managing, loan maturing, partners want out). Business guidance only; no state-law claims. |
| 2026-12-10 | Colors from the logo: deep green + stone neutrals. |
| 2026-12-10 | Confirmed by Dan: 2018 deal = Geneva Mini Storage (Geneva, NY); Caledonia Mini Storage is in Caledonia, NY; "tenants stay in place" and "no broker commission when you sell to us" OK; (585) 364-2161 accepts texts (Text buttons on). |

## Lead email setup (Cloudflare Email Service docs, checked 2026-12-11)
- Use **Email Sending** (beta, Free plan OK). Dan onboarded the apex `greenstoneassets.com` for sending (records on `cf-bounce.greenstoneassets.com`); apex Google MX untouched. Sender: leads@greenstoneassets.com. 2026-12-11: first test with sender @mail.greenstoneassets.com (not onboarded) never arrived; switched sender + structured send().
- Do **not** enable Email Routing on the apex: it requires removing the Google Workspace MX (error 2008 otherwise).
- Free plan sends only to verified destination addresses: add and verify storagewithdan@gmail.com (Email → Destination addresses).
- Then add to wrangler.jsonc: `"send_email": [{ "name": "SEND_EMAIL", "destination_address": "storagewithdan@gmail.com" }]` and vars `LEAD_EMAIL_FROM` = leads@greenstoneassets.com, `LEAD_EMAIL_TO` = storagewithdan@gmail.com.
Until then, leads are saved in D1 (status "pending") and the cron sends them once email works. /api/status/ shows `emailReady` and counts.

## Open (confirm in the content sign-off)
- Stats: 1,000+ storage units, 22+ years combined experience (from the old site); 6 facilities, 3 states (from the portfolio).
- Capstone photo: from the 2025 sale listing (Radius+, SVN | Wilson Commercial Group), used at Dan's instruction (2026-12-11: "you can use the capstone photo").
- Consent wording on the form (calls and texts from Greenstone Ventures LLC).
- Analytics: create a GA4 property if wanted.
