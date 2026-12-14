import { NextRequest, NextResponse } from 'next/server';
import { EMAIL_REGEX, forwardToBackend } from '@/lib/api/proxy';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const password = typeof body?.password === 'string' ? body.password : '';
    const rememberMe = Boolean(body?.rememberMe);

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { message: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!password) {
      return NextResponse.json(
        { message: 'Password is required.' },
        { status: 400 }
      );
    }

    const proxied = await forwardToBackend('/auth/login', {
      email,
      password,
      rememberMe,
    });
    if (proxied) return proxied;

    return NextResponse.json({
      ok: true,
      mode: 'sandbox',
      user: { email },
      redirectUrl: process.env.NEXT_PUBLIC_APP_DASHBOARD_URL || '/app',
    });
  } catch {
    return NextResponse.json(
      { message: 'Unable to process login request.' },
      { status: 500 }
    );
  }
}
