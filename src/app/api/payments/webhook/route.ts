import { NextRequest, NextResponse } from 'next/server';

/**
 * Stripe Webhook endpoint template.
 * Verify the `stripe-signature` header against `STRIPE_WEBHOOK_SECRET`
 * using the Stripe SDK when enabling production billing webhooks.
 */
export async function POST(request: NextRequest) {
  const signature = request.headers.get('stripe-signature');
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    return NextResponse.json(
      { received: false, message: 'STRIPE_WEBHOOK_SECRET is not configured.' },
      { status: 501 }
    );
  }

  if (!signature) {
    return NextResponse.json(
      { received: false, message: 'Missing stripe-signature header.' },
      { status: 400 }
    );
  }

  const rawBody = await request.text();
  if (!rawBody) {
    return NextResponse.json({ received: false }, { status: 400 });
  }

  return NextResponse.json({ received: true });
}
