import { NextRequest, NextResponse } from 'next/server';

const ALLOWED_PROVIDERS = new Set(['google', 'microsoft']);

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ provider: string }> }
) {
  const { provider } = await context.params;

  if (!ALLOWED_PROVIDERS.has(provider)) {
    return NextResponse.json(
      { message: 'Unsupported SSO provider.' },
      { status: 400 }
    );
  }

  const code = request.nextUrl.searchParams.get('code');
  const error = request.nextUrl.searchParams.get('error');

  if (error || !code) {
    return NextResponse.redirect(
      new URL(`/login?sso_error=${encodeURIComponent(error || 'missing_code')}`, request.url)
    );
  }

  const backendUrl = process.env.BACKEND_API_URL?.replace(/\/$/, '');
  if (backendUrl) {
    return NextResponse.redirect(
      `${backendUrl}/auth/callback/${provider}?code=${encodeURIComponent(code)}`
    );
  }

  return NextResponse.redirect(new URL('/login?sso=pending_backend', request.url));
}
