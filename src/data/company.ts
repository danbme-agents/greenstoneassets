/**
 * COMPANY FACTS REGISTRY — the single source of truth for every business claim on the site.
 *
 * Rules (see docs/content-rules.md):
 *  - Only Dan Brault (or Chris Cieslak) may approve changes to this file.
 *  - Pages must import facts from here instead of typing numbers/claims by hand.
 *  - Never add a claim that cannot be backed up (no "guaranteed", "highest price", awards, rankings).
 *  - The site does not solicit investors (Dan, 2026-12-04): no returns, prefs, or "invest with us".
 */

export const company = {
  brand: 'Greenstone Ventures',
  legalName: 'Greenstone Ventures LLC',
  domain: 'greenstoneassets.com',
  url: 'https://greenstoneassets.com',
  /** Region wording used by shared components. */
  region: 'U.S.',
  regionLong: 'markets across the U.S.',
  stateName: 'New York',
  founder: {
    name: 'Dan Brault',
    title: 'Co-founder',
    url: '/about/',
    shortBio:
      'Dan began his real estate career in 2016 and has completed 400+ residential transactions. He partnered with Chris Cieslak in 2023 to focus on self-storage.',
  },
  partners: [
    {
      name: 'Chris Cieslak',
      role: 'Co-founder',
      points: [
        'Rochester, NY native with over a decade of hands-on real estate experience',
        'Finance degree from Babson College',
        'Started his career in commercial banking at Genesee Regional Bank, gaining property valuation and financial structuring experience',
        'Bought and held 1–10 unit properties and flipped houses',
        'Completed 300+ residential transactions, including flips, buy-and-holds, wholesaling, new builds, and property conversions',
        'Skilled in value identification, renovation management, and operational efficiency',
      ],
    },
    {
      name: 'Dan Brault',
      role: 'Co-founder',
      points: [
        'Began his real estate career in 2016',
        'Business Management & Marketing degree from Binghamton University',
        'Completed 400+ residential transactions: flips, buy-and-holds, wholesaling, new builds, and property conversions',
        'Focused on property acquisitions and operational efficiency',
        'Partnered with Chris in 2023 to build an acquisitions and management platform for self-storage',
        'Has coached 250+ students in real estate investing',
      ],
    },
  ],
  /** Year Dan and Chris partnered (from the old site). */
  partnershipYear: 2023,
  phone: {
    display: '(585) 364-2161',
    href: 'tel:+15853642161',
    /** Number accepts texts (confirmed by Dan 2026-12-10). null = calls only. */
    smsHref: 'sms:+15853642161' as string | null,
    e164: '+15853642161',
  },
  /** Inquiries go here (Dan, 2026-12-10). */
  email: 'storagewithdan@gmail.com' as string,
  social: {} as Record<string, string>,
} as const;

/** Track record from the old site (Dan's published figures). Confirm in the content sign-off. */
/** Storage only (Dan, 2026-12-10: no industrial or multifamily on the site). */
export const stats = [
  { value: '1,000+', label: 'Self-storage units acquired and managed' },
  { value: '6', label: 'Storage facilities in our portfolio' },
  { value: '3', label: 'States: New York, South Carolina, North Carolina' },
  { value: '22+', label: 'Years of combined real estate experience' },
] as const;

/** Analytics: none yet. Add a GA4 ID here once Dan creates the property. Tags load only on production hosts. */
export const analytics = {
  productionHosts: ['greenstoneassets.com', 'www.greenstoneassets.com'],
  ga4Ids: [] as string[],
  googleAdsId: '' as string,
  metaPixelIds: [] as string[],
  adsLeadConversionLabel: '' as string,
  adsCallTrackingLabel: '' as string,
  adsCallConversionLabel: '' as string,
};

/** What sellers get. Keep phrasing as approved by Dan. */
export const offer = {
  /** Dan, 2026-12-10: "they'll get an offer in 1 week or less". */
  offerTiming: 'in 1 week or less',
  points: [
    'Written offer in 1 week or less',
    'No broker commission when you sell to us',
    'We buy as-is, including deferred maintenance',
    'Tenants stay in place',
    'Confidential: no public listing',
    'No obligation to accept',
  ],
} as const;

export const serviceArea = {
  /** Where the old site says they buy. */
  summary: 'across the U.S.',
  /** States where the portfolio has properties (from the portfolio). */
  portfolioStates: ['New York', 'South Carolina', 'North Carolina'],
  /** Storage only (Dan, 2026-12-10). */
  assetTypes: ['Self-storage facilities'],
} as const;

/** "A, B, and C" */
export const listText = (items: readonly string[]) =>
  items.length <= 2 ? items.join(' and ') : `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
