/**
 * /llms.txt: a plain-text summary of the business and key pages for AI assistants and AI search tools
 * (format: https://llmstxt.org). Generated from the same data as the site, so it never goes out of date.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { company, offer, serviceArea, stats, listText } from '../data/company';

export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const situations = (await getCollection('situations')).sort((a, b) => a.data.order - b.data.order);
  const properties = (await getCollection('properties')).sort((a, b) => a.data.order - b.data.order);

  const lines = [
    `# ${company.legalName}`,
    '',
    `> ${company.legalName} buys and operates self-storage facilities ${serviceArea.summary}. Founded by ${listText(company.partners.map((p) => p.name))}, who partnered in ${company.partnershipYear}. Storage facility owners can send the address and get a written offer ${offer.offerTiming}.`,
    '',
    'Key facts:',
    ...offer.points.map((p) => `- ${p}`),
    ...stats.map((s) => `- ${s.value} ${s.label.toLowerCase()}`),
    `- Phone: ${company.phone.display} · Email: ${company.email}`,
    '',
    '## Main pages',
    `- [Sell your self-storage facility](${url('/sell-your-storage-facility/')}): Request a written offer ${offer.offerTiming}`,
    `- [Portfolio](${url('/portfolio/')}): Storage facilities we own and operate`,
    `- [About](${url('/about/')}): The founders and how we work`,
    `- [FAQ](${url('/faq/')}): Questions storage owners ask`,
    `- [Contact](${url('/contact/')}): Phone, email, and offer request`,
    '',
    '## Owner situations',
    ...situations.map((s) => `- [${s.data.label}](${url(`/situations/${s.id}/`)}): ${s.data.description}`),
    '',
    '## Portfolio',
    ...properties.map((p) => `- ${p.data.name}, ${p.data.location} (${p.data.size}, acquired ${p.data.acquired})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
