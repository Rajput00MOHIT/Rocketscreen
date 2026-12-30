import { NextResponse } from 'next/server';
import { getCmsDashboardStats, requireAdminApiSession } from '@/lib/cms';

export async function GET() {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const stats = await getCmsDashboardStats();
  return NextResponse.json(stats);
}
