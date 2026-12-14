import { NextRequest, NextResponse } from 'next/server';
import { EMAIL_REGEX, forwardToBackend } from '@/lib/api/proxy';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const firstName =
      typeof body?.firstName === 'string' ? body.firstName.trim() : '';
    const lastName =
      typeof body?.lastName === 'string' ? body.lastName.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const password = typeof body?.password === 'string' ? body.password : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const createNewOrg = Boolean(body?.createNewOrg);
    const acceptTerms = Boolean(body?.acceptTerms);
    const receiveUpdates = Boolean(body?.receiveUpdates);

    if (!firstName || !lastName) {
      return NextResponse.json(
        { message: 'First name and last name are required.' },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { message: 'Please provide a valid company email address.' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { message: 'Password must be at least 8 characters.' },
        { status: 400 }
      );
    }

    if (!acceptTerms) {
      return NextResponse.json(
        { message: 'You must accept the Terms and Conditions and Privacy Policy.' },
        { status: 400 }
      );
    }

    const proxied = await forwardToBackend('/auth/signup', {
      firstName,
      lastName,
      phone,
      email,
      password,
      createNewOrg,
      acceptTerms,
      receiveUpdates,
    });
    if (proxied) return proxied;

    return NextResponse.json({
      ok: true,
      mode: 'sandbox',
      user: { firstName, lastName, email, createNewOrg },
      redirectUrl: process.env.NEXT_PUBLIC_APP_DASHBOARD_URL || '/app',
    });
  } catch {
    return NextResponse.json(
      { message: 'Unable to process sign-up request.' },
      { status: 500 }
    );
  }
}
