import { NextRequest, NextResponse } from 'next/server';
import { EMAIL_REGEX, forwardToBackend } from '@/lib/api/proxy';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const email = typeof body?.email === 'string' ? body.email.trim() : '';

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { message: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const proxied = await forwardToBackend('/auth/forgot-password', { email });
    if (proxied) return proxied;

    return NextResponse.json({
      ok: true,
      mode: 'sandbox',
      message: 'If an account exists for that email, a reset link has been sent.',
    });
  } catch {
    return NextResponse.json(
      { message: 'Unable to process password reset request.' },
      { status: 500 }
    );
  }
}
