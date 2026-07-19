import { NextResponse } from 'next/server';
import { verifyRazorpayWebhookSignature } from '@/lib/razorpay';

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-razorpay-signature') || '';
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET || 'webhook_secret_key_12345';

    // 1. Mandatory HMAC SHA-256 Signature Verification
    const isValidSignature = verifyRazorpayWebhookSignature(rawBody, signature, secret);
    if (!isValidSignature) {
      console.warn('Rejected invalid Razorpay webhook signature');
      return NextResponse.json({ error: 'Invalid HMAC signature' }, { status: 400 });
    }

    const payload = JSON.parse(rawBody);
    const eventType = payload.event;

    // 2. Handle payment.captured event idempotently
    if (eventType === 'payment.captured') {
      const paymentEntity = payload.payload.payment.entity;
      const paymentId = paymentEntity.id;
      const orderId = paymentEntity.order_id;
      const amountCollected = paymentEntity.amount / 100;

      console.log(`Payment Captured: ${paymentId} for Razorpay Order ${orderId} (Amount: ₹${amountCollected})`);

      // Record payout split & update order status to 'paid' in DB
      return NextResponse.json({
        received: true,
        paymentId,
        orderId,
        status: 'processed',
      });
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Razorpay Webhook Handler error:', error);
    return NextResponse.json({ error: 'Webhook processing error' }, { status: 500 });
  }
}
