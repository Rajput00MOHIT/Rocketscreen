import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export const CMS_COOKIE_NAME = 'rs_cms_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSessionSecret(): string {
  return (
    process.env.CMS_SESSION_SECRET ||
    process.env.AUTH_SECRET ||
    'rocketscreens-dev-cms-secret-change-in-production'
  );
}

export function getAdminCredentials(): { email: string; password: string } {
  return {
    email: (process.env.CMS_ADMIN_EMAIL || 'admin@rocketscreens.com').toLowerCase(),
    password: process.env.CMS_ADMIN_PASSWORD || 'RocketScreens@2026',
  };
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const expected = getAdminCredentials();
  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail !== expected.email) {
    return false;
  }

  const a = Buffer.from(password);
  const b = Buffer.from(expected.password);
  if (a.length !== b.length) {
    return false;
  }
  return crypto.timingSafeEqual(a, b);
}

export interface AdminSessionPayload {
  email: string;
  role: 'admin';
  exp: number;
}

export function createAdminSessionToken(email: string): string {
  const payload: AdminSessionPayload = {
    email,
    role: 'admin',
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(
  token: string | undefined | null
): AdminSessionPayload | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encoded, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');

  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as AdminSessionPayload;
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    if (payload.role !== 'admin' || !payload.email) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(CMS_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export async function requireAdminApiSession(): Promise<
  | { session: AdminSessionPayload; errorResponse?: never }
  | { session?: never; errorResponse: NextResponse }
> {
  const session = await getAdminSession();
  if (!session) {
    return {
      errorResponse: NextResponse.json(
        { message: 'Unauthorized. Please sign in to the CMS.' },
        { status: 401 }
      ),
    };
  }
  return { session };
}
