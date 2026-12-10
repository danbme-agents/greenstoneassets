/** Shared page content used on the homepage and core pages. Facts come from company.ts. */
import { offer, serviceArea, listText } from './company';

export type Faq = { q: string; a: string };

/** The three-step process. `tag` is the short badge shown above each step title. */
export const steps = [
  {
    tag: 'Takes 30 seconds',
    title: 'Send us the address',
    body: 'Enter the facility address, then your name and phone number. It’s confidential and there’s no obligation.',
  },
  {
    tag: `Offer ${offer.offerTiming}`,
    title: 'We review the facility',
    body: 'We look at the location, unit mix, occupancy, rents, expenses, and condition, and may ask for a few details or a site visit.',
  },
  {
    tag: 'Your timeline',
    title: 'Get a written offer',
    body: 'We walk you through the numbers. If it works for you, we agree on a closing date that fits your plans.',
  },
];

export const faqs: Faq[] = [
  {
    q: 'How fast will I get an offer?',
    a: `You’ll get a written offer ${offer.offerTiming} after we have the facility’s address and the basic details we ask for.`,
  },
  {
    q: 'What information do you need from me?',
    a: 'Just the address, your name, and your phone number to start. To finalize an offer we usually ask about the unit mix, current occupancy and rents, and recent income and expenses.',
  },
  {
    q: 'How do you decide what to offer?',
    a: 'We look at the location, the local storage market, unit mix, occupancy, rents, operating expenses, and the condition of the property, and we explain how we arrived at our number.',
  },
  {
    q: 'Do you buy facilities that need work or are underperforming?',
    a: 'Yes. Low occupancy, below-market rents, and deferred maintenance such as doors, roofs, gates, or paving are exactly the kinds of facilities we look for.',
  },
  {
    q: 'Do I pay a broker commission?',
    a: 'Not when you sell directly to us. If you already work with a broker, we’re happy to work with them too.',
  },
  {
    q: 'Is my inquiry confidential?',
    a: 'Yes. Only our two partners see your information, there’s no public listing, and we never share or sell your information.',
  },
  {
    q: 'What kinds of storage facilities do you buy?',
    a: 'Self-storage facilities of many sizes, from small rural facilities to larger ones, including drive-up and climate-controlled units, facilities with room to expand, and ones that need work.',
  },
  {
    q: 'Where do you buy?',
    a: `We buy ${serviceArea.summary}. Our current portfolio includes properties in ${listText(serviceArea.portfolioStates)}.`,
  },
  {
    q: 'Am I obligated to accept your offer?',
    a: 'No. Requesting an offer is free, and you’re never obligated to accept it.',
  },
];
