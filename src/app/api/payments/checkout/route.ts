import { NextRequest, NextResponse } from 'next/server';

const PRICE_ENV_MAP = {
  standard: {
    monthly: () => process.env.STRIPE_PRICE_STANDARD_MONTHLY,
    yearly: () => process.env.STRIPE_PRICE_STANDARD_YEARLY,
  },
  professional: {
    monthly: () => process.env.STRIPE_PRICE_PROFESSIONAL_MONTHLY,
    yearly: () => process.env.STRIPE_PRICE_PROFESSIONAL_YEARLY,
  },
} as const;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const planId = body?.planId as 'standard' | 'professional' | undefined;
    const billingCycle = body?.billingCycle as 'monthly' | 'yearly' | undefined;
    const quantity = Math.max(1, Number(body?.screens) || 1);

    if (
      !planId ||
      !(planId in PRICE_ENV_MAP) ||
      (billingCycle !== 'monthly' && billingCycle !== 'yearly')
    ) {
      return NextResponse.json(
        { message: 'Invalid planId or billingCycle.' },
        { status: 400 }
      );
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    const priceId = PRICE_ENV_MAP[planId][billingCycle]();
    const appUrl =
      process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, '') ||
      request.nextUrl.origin;

    // If Stripe is not yet configured by the client, return a clean fallback to /free-trial
    if (!stripeKey || !priceId) {
      return NextResponse.json({
        configured: false,
        fallbackUrl: `/free-trial?plan=${planId}&billing=${billingCycle}`,
      });
    }

    const params = new URLSearchParams({
      mode: 'subscription',
      success_url: `${appUrl}/free-trial?checkout=success&plan=${planId}`,
      cancel_url: `${appUrl}/pricing?checkout=cancelled`,
      'line_items[0][price]': priceId,
      'line_items[0][quantity]': String(quantity),
      'subscription_data[trial_period_days]': '14',
    });

    const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${stripeKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    const session = await stripeRes.json().catch(() => null);
    if (!stripeRes.ok || !session?.url) {
      return NextResponse.json(
        { message: session?.error?.message || 'Unable to create Stripe checkout session.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ configured: true, url: session.url });
  } catch {
    return NextResponse.json(
      { message: 'Unable to initialize payment checkout.' },
      { status: 500 }
    );
  }
}
