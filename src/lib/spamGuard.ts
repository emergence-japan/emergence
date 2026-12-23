// Lightweight anti-spam checks for the contact form.

// Deliberately obscure name so browsers/password managers do not autofill it.
export const HONEYPOT_FIELD = 'hp_ref_code';

// Humans need at least a few seconds to fill the form.
export const MIN_FILL_MS = 3000;

// Senders that repeatedly submitted sales pitches, plus form-sales automation vendors.
// Submissions from these domains are accepted silently but never forwarded.
export const BLOCKED_EMAIL_DOMAINS: readonly string[] = [
  'u-intern.com',
  'frontier-gr.jp',
  'saleslist-x.com',
  'crex-sales.com',
  'iobi.co.jp',
  'iobi.jp',
  'retribes.co.jp',
  'cartahd.com',
  'blanc.to',
  'bell-dai.jp',
  'tagiru.co.jp',
  'cwbma.com',
  'btobservice.com',
  'it-career.or.jp',
  'renrakudesk.com',
  'pro-fukugyo.com',
  'salescode.com',
  'suguapo.com',
  'sarchel.jp',
  'fivepointz.net',
  'process-craft-ai.com',
];

export type SpamVerdict = 'ok' | 'honeypot' | 'too_fast' | 'blocked_domain';

export interface SubmissionSignals {
  honeypot?: string;
  startedAt?: number;
  email: string;
}

const isBlockedDomain = (email: string): boolean => {
  const domain = email.split('@').pop()?.toLowerCase() ?? '';
  return BLOCKED_EMAIL_DOMAINS.some((d) => domain === d || domain.endsWith(`.${d}`));
};

export const checkSubmission = (signals: SubmissionSignals, now: number = Date.now()): SpamVerdict => {
  if (signals.honeypot && signals.honeypot.trim() !== '') return 'honeypot';

  const { startedAt } = signals;
  if (startedAt === undefined) return 'too_fast';
  // A start time in the future means the visitor's clock is ahead; do not punish that.
  const elapsed = now - startedAt;
  if (elapsed >= 0 && elapsed < MIN_FILL_MS) return 'too_fast';

  if (isBlockedDomain(signals.email)) return 'blocked_domain';

  return 'ok';
};
