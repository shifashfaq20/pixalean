import { NextResponse } from 'next/server';

// Contact form endpoint. Delivery (first match wins):
//   1. Resend email API  -> RESEND_API_KEY + CONTACT_FROM_EMAIL (+ CONTACT_TO_EMAIL)
//   2. Any webhook       -> CONTACT_WEBHOOK_URL (receives the enquiry as JSON)
//   3. Development only  -> logged to the server console
// In production with nothing configured it returns 503, and the form offers
// a pre-filled email instead.

export const runtime = 'nodejs';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  // honeypot: real people never fill this in
  if (clip(body.website, 200)) return NextResponse.json({ ok: true });

  const services = Array.isArray(body.services)
    ? body.services.filter((s): s is string => typeof s === 'string').slice(0, 8).map((s) => s.slice(0, 60))
    : [];
  const enquiry = {
    name: clip(body.name, 120),
    email: clip(body.email, 200),
    company: clip(body.company, 160),
    services,
    message: clip(body.message, 5000),
    receivedAt: new Date().toISOString(),
  };

  const errors: string[] = [];
  if (enquiry.name.length < 2) errors.push('name');
  if (!EMAIL.test(enquiry.email)) errors.push('email');
  if (enquiry.message.length < 20) errors.push('message');
  if (errors.length) return NextResponse.json({ ok: false, error: `Check these fields: ${errors.join(', ')}.` }, { status: 422 });

  const lines: string[] = [`Name: ${enquiry.name}`, `Email: ${enquiry.email}`];
  if (enquiry.company) lines.push(`Company: ${enquiry.company}`);
  if (enquiry.services.length) lines.push(`Services: ${enquiry.services.join(', ')}`);
  lines.push('', enquiry.message);
  const text = lines.join('\n');

  try {
    const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, CONTACT_WEBHOOK_URL } = process.env;
    if (RESEND_API_KEY && CONTACT_FROM_EMAIL) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: CONTACT_FROM_EMAIL,
          to: [CONTACT_TO_EMAIL || 'pixalean@gmail.com'],
          reply_to: enquiry.email,
          subject: `Project enquiry from ${enquiry.name}`,
          text,
        }),
      });
      if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    } else if (CONTACT_WEBHOOK_URL) {
      const res = await fetch(CONTACT_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(enquiry) });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } else if (process.env.NODE_ENV !== 'production') {
      console.info('[contact] New enquiry (no delivery configured):\n' + text);
    } else {
      return NextResponse.json({ ok: false, error: 'Email delivery is not configured yet.' }, { status: 503 });
    }
  } catch (err) {
    console.error('[contact] delivery failed', err);
    return NextResponse.json({ ok: false, error: 'Delivery failed.' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
