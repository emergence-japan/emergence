import { NextResponse } from 'next/server';
import { z } from 'zod';
import { contactSchema } from '@/lib/schema';
import { checkSubmission, HONEYPOT_FIELD } from '@/lib/spamGuard';

const GAS_TIMEOUT_MS = 10_000;

const requestSchema = contactSchema.extend({
  inquiryType: z.string().min(1).max(50),
  name: z.string().min(1).max(100),
  company: z.string().max(200).optional(),
  email: z.string().email().max(254),
  phone: z.string().max(30).optional(),
  message: z.string().min(10).max(5000),
  [HONEYPOT_FIELD]: z.string().optional(),
  startedAt: z.number().optional(),
});

const success = () => NextResponse.json({ status: 'success' });
const failure = (error: string, status: number) => NextResponse.json({ status: 'error', error }, { status });

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return failure('Invalid JSON', 400);
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return failure('Invalid input', 400);
  }

  const { [HONEYPOT_FIELD]: honeypot, startedAt, ...fields } = parsed.data;

  const verdict = checkSubmission({ honeypot, startedAt, email: fields.email });
  if (verdict !== 'ok') {
    // Pretend success so bots and form-sales tools get no signal.
    console.warn('Contact submission dropped:', verdict);
    return success();
  }

  const endpoint = process.env.CONTACT_GAS_ENDPOINT;
  const secret = process.env.CONTACT_GAS_SECRET;
  if (!endpoint || !secret) {
    console.error('CONTACT_GAS_ENDPOINT or CONTACT_GAS_SECRET is not configured');
    return failure('Server is not configured', 500);
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: JSON.stringify({ ...fields, secret }),
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(GAS_TIMEOUT_MS),
    });
    if (!response.ok) {
      console.error('GAS HTTP error:', response.status);
      return failure('Failed to submit', 500);
    }
    const result = await response.json();

    if (result.result === 'success') {
      return success();
    }
    console.error('GAS error:', result.error);
    return failure('Failed to submit', 500);
  } catch (error) {
    console.error('API Route error:', error);
    return failure('Internal Server Error', 500);
  }
}
