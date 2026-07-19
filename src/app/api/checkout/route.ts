import { NextResponse } from 'next/server';
import { calculateRazorpayRouteSplit } from '@/lib/razorpay';
import { CurrencyCode } from '@/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, storeId, currency, customerDetails, idempotencyKey, razorpayAccountId } = body;

    if (!items || !items.length || !storeId) {
      return NextResponse.json({ error: 'Missing required checkout fields' }, { status: 400 });
    }

    // 1. Calculate total order amount on server (never trust client total)
    const totalAmount = items.reduce(
      (acc: number, item: any) => acc + (item.price || 0) * (item.quantity || 1),
      0
    );

    const platformFee = 10.0; // Flat ₹10 fee
    const sellerPayoutAmount = Math.max(0, totalAmount - platformFee);

    // 2. Compute Razorpay Route split transfer payload
    const routeSplit = calculateRazorpayRouteSplit({
      totalAmount,
      currency: (currency as CurrencyCode) || 'INR',
      platformFee,
      sellerAccountId: razorpayAccountId || 'acc_default_seller',
    });

    const razorpayOrderId = `order_rzp_${Date.now()}`;

    return NextResponse.json({
      success: true,
      orderId: `order-${Date.now()}`,
      razorpayOrderId,
      totalAmount,
      platformFee,
      sellerPayoutAmount,
      transfers: routeSplit.transfers,
    });
  } catch (error: any) {
    console.error('Checkout API error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
