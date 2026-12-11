/**
 * Lead delivery: every valid lead is saved to the D1 backup table first, then emailed to the team
 * (Cloudflare Email Sending "send_email" binding, structured send()). If email isn't set up yet or fails, the lead stays
 * "pending" and the cron trigger (wrangler.jsonc, every 15 minutes) retries it, so a lead is never lost.
 *
 * Look at the backup in the Cloudflare dashboard: Storage & Databases → D1 → greenstoneassets-leads
 * → Console:  SELECT received_at, status, payload FROM leads ORDER BY received_at DESC LIMIT 20;
 */
import type { LeadInput } from './validate.ts';

export interface LeadsEnv {
  LEADS_DB?: D1Database;
  /** Email Routing binding; its allowed destination is set in wrangler.jsonc. */
  SEND_EMAIL?: SendEmail;
  /** Sender address on the domain onboarded to Cloudflare Email Sending, e.g. leads@greenstoneassets.com. */
  LEAD_EMAIL_FROM?: string;
  /** Where leads are sent (must be a verified destination address on the Free plan). */
  LEAD_EMAIL_TO?: string;
}

const MAX_ATTEMPTS = 48;

let schemaReady = false;
async function ensureSchema(db: D1Database) {
  if (schemaReady) return;
  await db.exec(
    'CREATE TABLE IF NOT EXISTS leads (id TEXT PRIMARY KEY, received_at TEXT NOT NULL, payload TEXT NOT NULL, status TEXT NOT NULL, attempts INTEGER NOT NULL DEFAULT 0, last_error TEXT, resimpli_id TEXT, updated_at TEXT NOT NULL)',
  );
  await db.exec('CREATE INDEX IF NOT EXISTS leads_status ON leads (status, received_at)');
  schemaReady = true;
}

type StoredLead = LeadInput & { receivedAt: string };

/** Plain-text email body. Pure, so it can be unit-tested. */
export function leadEmailText(lead: StoredLead): string {
  return [
    'New storage facility offer request from greenstoneassets.com',
    '',
    `Facility address: ${lead.address}`,
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Email: ${lead.email || '(not given)'}`,
    `Form page: ${lead.pageUrl || '/'}`,
    `Received: ${lead.receivedAt}`,
    'Calls/SMS consent checkbox: checked',
    '',
    'Promised to the seller: a written offer in 1 week or less.',
  ].join('\n');
}

/** Email subject for a lead (no line breaks, limited length). */
export const leadEmailSubject = (lead: StoredLead) => `New storage lead: ${lead.address}`.replace(/[\r\n]+/g, ' ').slice(0, 150);

type SendResult = { ok: true } | { ok: false; error: string };

async function sendLeadEmail(env: LeadsEnv, lead: StoredLead, id: string): Promise<SendResult> {
  if (!env.SEND_EMAIL || !env.LEAD_EMAIL_FROM || !env.LEAD_EMAIL_TO) return { ok: false, error: 'email_not_configured' };
  try {
    const result = await env.SEND_EMAIL.send({
      from: { name: 'Greenstone Website', email: env.LEAD_EMAIL_FROM },
      to: env.LEAD_EMAIL_TO,
      ...(lead.email ? { replyTo: lead.email } : {}),
      subject: leadEmailSubject(lead),
      text: leadEmailText(lead),
    });
    console.log('Lead email sent', id, result?.messageId);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err).slice(0, 300) };
  }
}

export type DeliveryOutcome = 'sent' | 'queued' | 'failed';

/** Returns "sent" (emailed), "queued" (saved, will retry) or "failed" (not saved and not sent). */
export async function deliverLead(env: LeadsEnv, input: LeadInput): Promise<DeliveryOutcome> {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const lead: StoredLead = { ...input, receivedAt: now };

  let saved = false;
  if (env.LEADS_DB) {
    try {
      await ensureSchema(env.LEADS_DB);
      await env.LEADS_DB.prepare('INSERT INTO leads (id, received_at, payload, status, updated_at) VALUES (?, ?, ?, ?, ?)')
        .bind(id, now, JSON.stringify(lead), 'pending', now)
        .run();
      saved = true;
    } catch (err) {
      console.error('Lead backup write failed', String(err));
    }
  }

  const result = await sendLeadEmail(env, lead, id);
  if (saved) await record(env.LEADS_DB!, id, result.ok ? 'sent' : 'pending', result);
  if (result.ok) return 'sent';
  console.error('Lead email not sent', id, result.error);
  return saved ? 'queued' : 'failed';
}

async function record(db: D1Database, id: string, status: string, result: SendResult) {
  try {
    await db
      .prepare('UPDATE leads SET status = ?, attempts = attempts + 1, last_error = ?, updated_at = ? WHERE id = ?')
      .bind(status, result.ok ? null : result.error, new Date().toISOString(), id)
      .run();
  } catch (err) {
    console.error('Lead backup update failed', id, String(err));
  }
}

/** Cron: retry pending leads (once email is configured), give up after MAX_ATTEMPTS, purge old sent rows. */
export async function retryPendingLeads(env: LeadsEnv): Promise<void> {
  if (!env.LEADS_DB || !env.SEND_EMAIL) return;
  const db = env.LEADS_DB;
  await ensureSchema(db);
  const { results } = await db
    .prepare("SELECT id, payload, attempts FROM leads WHERE status = 'pending' ORDER BY received_at LIMIT 20")
    .all<{ id: string; payload: string; attempts: number }>();
  for (const row of results) {
    const result = await sendLeadEmail(env, JSON.parse(row.payload), row.id);
    const status = result.ok ? 'sent' : row.attempts + 1 >= MAX_ATTEMPTS ? 'failed' : 'pending';
    await record(db, row.id, status, result);
    if (status === 'failed') console.error('Lead email permanently failed; check D1', row.id, !result.ok && result.error);
  }
  await db.prepare("DELETE FROM leads WHERE status = 'sent' AND received_at < ?").bind(new Date(Date.now() - 365 * 864e5).toISOString()).run();
}
