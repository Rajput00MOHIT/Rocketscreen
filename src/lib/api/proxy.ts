import { NextResponse } from 'next/server';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Forwards a validated JSON payload to BACKEND_API_URL when configured.
 * Returns null if BACKEND_API_URL is not set so callers can return a
 * clean local/sandbox success response.
 */
export async function forwardToBackend(
  path: string,
  payload: Record<string, unknown>
): Promise<NextResponse | null> {
  const baseUrl = process.env.BACKEND_API_URL?.replace(/\/$/, '');
  if (!baseUrl) return null;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (process.env.BACKEND_API_KEY) {
    headers.Authorization = `Bearer ${process.env.BACKEND_API_KEY}`;
  }

  const upstream = await fetch(`${baseUrl}${path}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });

  const data = await upstream.json().catch(() => ({}));
  return NextResponse.json(data, { status: upstream.status });
}
