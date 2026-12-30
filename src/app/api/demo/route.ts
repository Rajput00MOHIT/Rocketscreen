import { NextRequest, NextResponse } from 'next/server';
import { EMAIL_REGEX, forwardToBackend } from '@/lib/api/proxy';
import { addCmsLead } from '@/lib/cms';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const preferredTime =
      typeof body?.preferredTime === 'string' ? body.preferredTime.trim() : '';

    if (!name || !email || !EMAIL_REGEX.test(email) || !phone || !preferredTime) {
      return NextResponse.json(
        { message: 'Name, valid email, phone number, and preferred time are required.' },
        { status: 400 }
      );
    }

    await addCmsLead({
      type: 'demo',
      name,
      email,
      phone,
      preferredTime,
    });

    const proxied = await forwardToBackend('/demo', {
      name,
      email,
      phone,
      preferredTime,
    });
    if (proxied) return proxied;

    return NextResponse.json({
      ok: true,
      mode: 'sandbox',
      message: 'Demo request received.',
    });
  } catch {
    return NextResponse.json(
      { message: 'Unable to submit demo request.' },
      { status: 500 }
    );
  }
}
