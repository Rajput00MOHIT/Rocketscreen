import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import {
  getCmsPricingPlans,
  requireAdminApiSession,
  updateCmsPricingPlans,
} from '@/lib/cms';
import type { PricingPlan } from '@/components/marketing/Pricing/pricing-data';

export async function GET() {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const plans = await getCmsPricingPlans();
  return NextResponse.json({ plans });
}

export async function PUT(request: NextRequest) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const body = await request.json().catch(() => null);
  const plans = body?.plans as PricingPlan[] | undefined;

  if (!Array.isArray(plans) || plans.length === 0) {
    return NextResponse.json(
      { message: 'Plans array is required.' },
      { status: 400 }
    );
  }

  const updated = await updateCmsPricingPlans(plans);
  revalidatePath('/pricing');
  revalidatePath('/');

  return NextResponse.json({ plans: updated });
}
