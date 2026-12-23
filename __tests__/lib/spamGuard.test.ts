import { checkSubmission, MIN_FILL_MS } from '@/lib/spamGuard';

describe('checkSubmission', () => {
  const now = 1_700_000_000_000;
  const base = {
    honeypot: '',
    startedAt: now - MIN_FILL_MS - 1000,
    email: 'someone@example.com',
  };

  it('accepts a normal human submission', () => {
    expect(checkSubmission(base, now)).toBe('ok');
  });

  it('rejects when the honeypot field is filled', () => {
    expect(checkSubmission({ ...base, honeypot: 'http://spam.example' }, now)).toBe('honeypot');
  });

  it('rejects when the form was filled too fast', () => {
    expect(checkSubmission({ ...base, startedAt: now - 500 }, now)).toBe('too_fast');
  });

  it('rejects when the start timestamp is missing', () => {
    expect(checkSubmission({ ...base, startedAt: undefined }, now)).toBe('too_fast');
  });

  it('tolerates a client clock that runs ahead of the server', () => {
    expect(checkSubmission({ ...base, startedAt: now + 60_000 }, now)).toBe('ok');
  });

  it('rejects a blocked sender domain', () => {
    expect(checkSubmission({ ...base, email: 'a@u-intern.com' }, now)).toBe('blocked_domain');
  });

  it('matches blocked domains case-insensitively and on subdomains', () => {
    expect(checkSubmission({ ...base, email: 'A@Mail.U-INTERN.COM' }, now)).toBe('blocked_domain');
  });

  it('does not block a domain that only ends with the same letters', () => {
    expect(checkSubmission({ ...base, email: 'a@notu-intern.com' }, now)).toBe('ok');
  });
});
