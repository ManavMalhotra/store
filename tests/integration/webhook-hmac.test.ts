import { describe, it, expect } from 'vitest';
import crypto from 'crypto';
import { verifyRazorpayWebhookSignature } from '../../src/lib/razorpay';

describe('Webhook Security HMAC Signature Verification', () => {
  const secret = 'webhook_secret_key_12345';
  const payload = JSON.stringify({
    event: 'payment.captured',
    payload: {
      payment: {
        entity: {
          id: 'pay_test_999',
          amount: 499900,
          status: 'captured',
        },
      },
    },
  });

  it('should verify a valid HMAC-SHA256 signature', () => {
    const validSignature = crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('hex');

    const isValid = verifyRazorpayWebhookSignature(payload, validSignature, secret);
    expect(isValid).toBe(true);
  });

  it('should reject a forged / invalid webhook signature', () => {
    const forgedSignature = 'invalid_fake_signature_hash';
    const isValid = verifyRazorpayWebhookSignature(payload, forgedSignature, secret);
    expect(isValid).toBe(false);
  });
});
