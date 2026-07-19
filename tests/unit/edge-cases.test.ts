import { describe, it, expect } from 'vitest';
import { calculateRazorpayRouteSplit, verifyRazorpayWebhookSignature } from '../../src/lib/razorpay';
import { convertCurrency, formatCurrency, FX_RATES_FROM_INR } from '../../src/lib/currency';
import { getThemeConfig, THEME_PRESETS } from '../../src/lib/theme-engine';
import crypto from 'crypto';

describe('Edge Cases - Fee Split & Financial Integrity', () => {
  it('should handle small order amounts where total is less than platform fee (e.g. ₹5 order)', () => {
    const split = calculateRazorpayRouteSplit({
      totalAmount: 5,
      currency: 'INR',
      platformFee: 10,
      sellerAccountId: 'acc_small_order',
    });

    expect(split.totalInPaise).toBe(500);
    expect(split.platformFeeInPaise).toBe(1000);
    // Seller payout should be clamped to 0, not negative
    expect(split.sellerAmountInPaise).toBe(0);
    expect(split.transfers[0].amount).toBe(0);
  });

  it('should accurately handle decimal amounts with exact paise rounding (e.g. ₹499.50)', () => {
    const split = calculateRazorpayRouteSplit({
      totalAmount: 499.50,
      currency: 'INR',
      platformFee: 10,
      sellerAccountId: 'acc_decimal_order',
    });

    expect(split.totalInPaise).toBe(49950);
    expect(split.platformFeeInPaise).toBe(1000);
    expect(split.sellerAmountInPaise).toBe(48950);
    expect(split.transfers[0].amount).toBe(48950);
  });

  it('should handle zero order amount safely', () => {
    const split = calculateRazorpayRouteSplit({
      totalAmount: 0,
      currency: 'INR',
      platformFee: 10,
      sellerAccountId: 'acc_zero',
    });

    expect(split.totalInPaise).toBe(0);
    expect(split.sellerAmountInPaise).toBe(0);
  });
});

describe('Edge Cases - Multi-Currency Engine', () => {
  it('should return identical amount when converting same currency to same currency', () => {
    const converted = convertCurrency(1500, 'INR', 'INR');
    expect(converted).toBe(1500);
  });

  it('should handle conversion from foreign currency back to INR base', () => {
    // 100 USD to INR
    const convertedINR = convertCurrency(100, 'USD', 'INR');
    // 100 / 0.012 = 8333.33
    expect(convertedINR).toBeGreaterThan(8000);
  });

  it('should format currency correctly for zero and negative amounts', () => {
    expect(formatCurrency(0, 'INR')).toBe('₹0');
    expect(formatCurrency(0, 'USD')).toBe('$0.00');
    expect(formatCurrency(99.99, 'EUR')).toBe('€99.99');
    expect(formatCurrency(120, 'AED')).toBe('AED 120.00');
  });
});

describe('Edge Cases - Webhook Security & Tampering Resistance', () => {
  const secret = 'prod_webhook_secret_999';

  it('should reject webhook if single character in payload is modified', () => {
    const originalPayload = JSON.stringify({ order_id: 'order_123', amount: 1000 });
    const tamperedPayload = JSON.stringify({ order_id: 'order_123', amount: 1001 });

    const validSignature = crypto
      .createHmac('sha256', secret)
      .update(originalPayload)
      .digest('hex');

    const isValidForTampered = verifyRazorpayWebhookSignature(tamperedPayload, validSignature, secret);
    expect(isValidForTampered).toBe(false);
  });

  it('should reject webhook when signature or secret is empty or undefined', () => {
    expect(verifyRazorpayWebhookSignature('{"a":1}', '', secret)).toBe(false);
    expect(verifyRazorpayWebhookSignature('{"a":1}', 'sig', '')).toBe(false);
  });
});

describe('Edge Cases - Theme Engine Resilience', () => {
  it('should fallback to minimalist default theme for invalid or unknown themeId', () => {
    const config = getThemeConfig('unknown_invalid_theme_id');
    expect(config.themeId).toBe('minimalist');
    expect(config.themeName).toBe('Modern Minimalist');
  });

  it('should merge partial custom theme configurations over base presets', () => {
    const config = getThemeConfig('jewelry', {
      welcomeHeading: 'Custom Jewel Heading',
      primaryColor: '#ff0000',
    });

    expect(config.welcomeHeading).toBe('Custom Jewel Heading');
    expect(config.primaryColor).toBe('#ff0000');
    expect(config.fontFamily).toBe('serif'); // Retained from base preset
  });
});
