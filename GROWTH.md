# First Class Cleaners — 1K → 10K growth playbook

**10K** here means scaling **qualified demand** (organic visits, quote requests, booked cleans)—not vanity hits. The site is now structured to support that.

## What we built in code

- **7 indexable landing pages** (3 cities × locations + 4 service intents) with unique titles, meta descriptions, internal links, and FAQs on location pages.
- **Sitemap** includes all URLs for Google Search Console.
- **Shared chrome** (`SiteShell`): header/footer/mobile bar on every page so leads can quote from anywhere.
- **Header links** use `/#section` so navigation works from `/locations/*` and `/services/*`.
- **Review widget** loads client-side only to protect homepage performance (Core Web Vitals).
- **Optional GA4**: set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in `.env.local` (see `src/components/Analytics.tsx`).

## Operational levers (highest ROI)

1. **Google Business Profile** — Post weekly, use service areas (Franklin, Highlands, Cashiers), add photos after cleans, enable messaging, track calls.
2. **Reviews** — After every great job, request a review with a direct link; your Reputation Hub widget supports trust on-site.
3. **Search Console** — Submit sitemap `https://www.firstclasscleanersnc.com/sitemap.xml`, monitor queries, fix coverage issues.
4. **Content cadence** — Add 1–2 blog/guides per month (e.g. “Airbnb turnover checklist”, “Deep clean before Highlands season”). Link them from the homepage and footer.
5. **Paid & local** — Light Google Local Services / Search for high-margin STR keywords while organic compounds; retarget quote starters.
6. **Partners** — PMs, realtors, STR co-hosts: referral links to `/services/vacation-rental-cleaning` or city pages.

## Metrics to watch

- Organic clicks (Search Console)
- Quote form submissions + chat conversations (CRM / GHL)
- Call tracking number vs main line (optional)
- Conversion rate: session → quote request (GA4 event you can add on submit)

## Next technical wins

- Add `generateMetadata` + OG images per landing page using a branded template.
- Fire a GA4 `generate_lead` event in `QuoteForm` on successful `/api/quote`.
- Programmatic FAQs from CMS if you outgrow static copy.
