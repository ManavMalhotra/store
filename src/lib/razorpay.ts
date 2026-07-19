import crypto from 'crypto';
import { CurrencyCode } from '@/types';

export interface RazorpaySplitConfig {
  totalAmount: number;
  currency: CurrencyCode;
  platformFee: number; // ₹10 flat fee
  sellerAccountId: string;
}

/**
 * Computes Razorpay Route split amounts (in smallest currency unit, e.g. paise / cents)
 */
export function calculateRazorpayRouteSplit(config: RazorpaySplitConfig) {
  const { totalAmount, platformFee, sellerAccountId } = config;
  const sellerAmount = Math.max(0, totalAmount - platformFee);

  // Conversion to paise (1 INR = 100 paise)
  const totalInPaise = Math.round(totalAmount * 100);
  const platformFeeInPaise = Math.round(platformFee * 100);
  const sellerAmountInPaise = Math.round(sellerAmount * 100);

  return {
    totalInPaise,
    platformFeeInPaise,
    sellerAmountInPaise,
    transfers: [
      {
        account: sellerAccountId,
        amount: sellerAmountInPaise,
        currency: config.currency,
        on_hold: 0, // Auto-release payout
      },
    ],
  };
}

/**
 * HMAC-SHA256 Webhook Signature Verification
 * Crucial security measure: Prevents forged payment.captured webhooks
 */
export function verifyRazorpayWebhookSignature(
  rawBody: string,
  signature: string,
  secret: string
): boolean {
  if (!signature || !secret) return false;
  try {
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(rawBody)
      .digest('hex');
    const sigBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expectedSignature);
    if (sigBuffer.length !== expectedBuffer.length) {
      return false;
    }
    return crypto.timingSafeEqual(sigBuffer, expectedBuffer);
  } catch (err) {
    console.error('Webhook signature validation error:', err);
    return false;
  }
}
