import { describe, it, expect } from 'vitest';
import { calculateRazorpayRouteSplit } from '../../src/lib/razorpay';
import { convertCurrency, formatCurrency } from '../../src/lib/currency';

describe('Razorpay Route Fee Split Logic', () => {
  it('should split ₹10 flat platform fee correctly for INR orders', () => {
    const split = calculateRazorpayRouteSplit({
      totalAmount: 4999,
      currency: 'INR',
      platformFee: 10,
      sellerAccountId: 'acc_test_seller',
    });

    expect(split.totalInPaise).toBe(499900);
    expect(split.platformFeeInPaise).toBe(1000);
    expect(split.sellerAmountInPaise).toBe(498900);
    expect(split.transfers[0].amount).toBe(498900);
  });

  it('should correctly convert currency values', () => {
    const inrValue = 1000;
    const usdValue = convertCurrency(inrValue, 'INR', 'USD');
    expect(usdValue).toBe(12.0); // 1000 * 0.012

    const formatted = formatCurrency(1499, 'INR');
    expect(formatted).toBe('₹1,499');
  });
});
