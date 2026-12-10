/** Navigation and shared content lists. */

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: 'Sell Your Storage Facility', href: '/sell-your-storage-facility/' },
  { label: 'Portfolio', href: '/portfolio/' },
  { label: 'Situations', href: '/situations/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

/** Extra links shown in the footer and the mobile menu. */
export const secondaryNav: NavItem[] = [
  { label: 'FAQ', href: '/faq/' },
  { label: 'Privacy Policy', href: '/privacy-policy/' },
];

import type { IconName } from '../components/Icon.astro';

export type Situation = { title: string; blurb: string; href?: string; icon: IconName };

/** Seller situations shown on the homepage. `href` links to the dedicated page. */
export const situations: Situation[] = [
  { title: 'Ready to retire', icon: 'smile', href: '/situations/retiring-storage-owner/', blurb: 'Step away from a facility you built, on a timeline you choose.' },
  { title: 'Inherited a facility', icon: 'heart-handshake', href: '/situations/inherited-storage-facility/', blurb: 'Sell a storage business you never planned to run.' },
  { title: 'Low occupancy', icon: 'tag', href: '/situations/low-occupancy-storage-facility/', blurb: 'Empty units and slipping revenue? We buy underperforming facilities.' },
  { title: 'Deferred maintenance', icon: 'hammer', href: '/situations/storage-facility-needs-repairs/', blurb: 'Doors, roofs, paving, or gates that need work: we buy as-is.' },
  { title: 'Tired of managing it', icon: 'key-round', href: '/situations/tired-of-managing-storage/', blurb: 'Late payments, auctions, and calls at all hours. Hand it off.' },
  { title: 'Loan coming due', icon: 'file-warning', href: '/situations/storage-loan-maturing/', blurb: 'A balloon payment or maturity date ahead? Talk to us early.' },
  { title: 'Partners want out', icon: 'users', href: '/situations/storage-partnership-buyout/', blurb: 'One clear offer every owner can review together.' },
];
