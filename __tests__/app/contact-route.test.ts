/**
 * @jest-environment node
 */
import { POST } from '@/app/api/contact/route';
import { HONEYPOT_FIELD } from '@/lib/spamGuard';

const ENDPOINT = 'https://gas.example/exec';
const SECRET = 'test-secret';

const validBody = () => ({
  inquiryType: 'ai_solution',
  name: '浜田 陽介',
  company: '',
  email: 'customer@example.com',
  phone: '',
  message: 'AI導入について相談したいです。よろしくお願いします。',
  [HONEYPOT_FIELD]: '',
  startedAt: Date.now() - 10_000,
});

const makeRequest = (body: unknown) =>
  new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

describe('POST /api/contact', () => {
  const fetchMock = jest.fn();

  beforeEach(() => {
    process.env.CONTACT_GAS_ENDPOINT = ENDPOINT;
    process.env.CONTACT_GAS_SECRET = SECRET;
    fetchMock.mockReset();
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({ result: 'success' }) });
    global.fetch = fetchMock as unknown as typeof fetch;
    jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('forwards a valid submission to GAS with the secret and only known fields', async () => {
    const res = await POST(makeRequest({ ...validBody(), extra: 'x' }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: 'success' });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(ENDPOINT);
    const sent = JSON.parse(init.body);
    expect(sent.secret).toBe(SECRET);
    expect(sent.email).toBe('customer@example.com');
    expect(sent).not.toHaveProperty('extra');
    expect(sent).not.toHaveProperty(HONEYPOT_FIELD);
    expect(sent).not.toHaveProperty('startedAt');
  });

  it('returns 400 for invalid JSON', async () => {
    const res = await POST(makeRequest('not json'));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns 400 when validation fails (e.g. empty message)', async () => {
    const res = await POST(makeRequest({ ...validBody(), message: '' }));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each([
    ['honeypot filled', { [HONEYPOT_FIELD]: 'http://spam.example' }],
    ['submitted too fast', { startedAt: Date.now() }],
    ['blocked domain', { email: 'a@saleslist-x.com' }],
  ])('silently drops spam (%s) without calling GAS', async (_label, override) => {
    const res = await POST(makeRequest({ ...validBody(), ...override }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: 'success' });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns 500 when the GAS endpoint is not configured', async () => {
    delete process.env.CONTACT_GAS_ENDPOINT;
    const res = await POST(makeRequest(validBody()));
    expect(res.status).toBe(500);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns 400 when the message is too long', async () => {
    const res = await POST(makeRequest({ ...validBody(), message: 'あ'.repeat(5001) }));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns 500 when GAS responds with an HTTP error', async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 502, json: async () => ({}) });
    const res = await POST(makeRequest(validBody()));
    expect(res.status).toBe(500);
  });

  it('returns 500 when GAS reports an error', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({ result: 'error', error: 'boom' }) });
    const res = await POST(makeRequest(validBody()));
    expect(res.status).toBe(500);
  });
});
