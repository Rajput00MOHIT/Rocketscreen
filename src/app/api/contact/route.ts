import { NextRequest, NextResponse } from 'next/server';
import { EMAIL_REGEX, forwardToBackend } from '@/lib/api/proxy';
import { addCmsLead } from '@/lib/cms';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const firstName =
      typeof body?.firstName === 'string' ? body.firstName.trim() : '';
    const lastName =
      typeof body?.lastName === 'string' ? body.lastName.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const company = typeof body?.company === 'string' ? body.company.trim() : '';
    const preferredTime =
      typeof body?.preferredTime === 'string' ? body.preferredTime.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!firstName || !lastName || !email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { message: 'First name, last name, and a valid work email are required.' },
        { status: 400 }
      );
    }

    await addCmsLead({
      type: 'contact',
      name: `${firstName} ${lastName}`.trim(),
      email,
      phone,
      company,
      preferredTime,
      message,
    });

    const proxied = await forwardToBackend('/contact', {
      firstName,
      lastName,
      email,
      phone,
      company,
      preferredTime,
      message,
    });
    if (proxied) return proxied;

    return NextResponse.json({
      ok: true,
      mode: 'sandbox',
      message: 'Contact inquiry received.',
    });
  } catch {
    return NextResponse.json(
      { message: 'Unable to submit contact inquiry.' },
      { status: 500 }
    );
  }
}
