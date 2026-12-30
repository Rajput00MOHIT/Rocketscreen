import { NextRequest, NextResponse } from 'next/server';
import {
  CMS_COOKIE_NAME,
  createAdminSessionToken,
  getAdminSession,
  verifyAdminCredentials,
} from '@/lib/cms';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({
    authenticated: true,
    email: session.email,
    role: session.role,
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!email || !password || !verifyAdminCredentials(email, password)) {
    return NextResponse.json(
      { message: 'Invalid admin email or password.' },
      { status: 401 }
    );
  }

  const token = createAdminSessionToken(email.toLowerCase());
  const response = NextResponse.json({
    ok: true,
    email: email.toLowerCase(),
  });

  response.cookies.set(CMS_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(CMS_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return response;
}
