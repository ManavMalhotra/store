'use client';

import React, { useState } from 'react';
import { ShieldCheck, X, CreditCard, Lock, MessageCircle, Bell } from 'lucide-react';
import { CartItem, CurrencyCode } from '@/types';
import { formatCurrency, convertCurrency } from '@/lib/currency';
import { calculateRazorpayRouteSplit } from '@/lib/razorpay';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  storeCurrency: CurrencyCode;
  displayCurrency: CurrencyCode;
  storeAccountId?: string;
  onSuccess: (orderData: any) => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  storeCurrency,
  displayCurrency,
  storeAccountId,
  onSuccess,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [customerPincode, setCustomerPincode] = useState('');
  
  // Optional Customer Notification Preference (Defaults to true, can be unchecked)
  const [optInCustomerAlerts, setOptInCustomerAlerts] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const cartTotalInStoreCurrency = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const cartTotalInDisplayCurrency = convertCurrency(
    cartTotalInStoreCurrency,
    storeCurrency,
    displayCurrency
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    const routeSplit = calculateRazorpayRouteSplit({
      totalAmount: cartTotalInStoreCurrency,
      currency: storeCurrency,
      platformFee: 10,
      sellerAccountId: storeAccountId || 'acc_default_seller',
    });

    const hasDigital = cart.some(item => item.product.type === 'digital');

    setTimeout(() => {
      setIsProcessing(false);
      onSuccess({
        orderId: `order-rzp-${Math.floor(100000 + Math.random() * 900000)}`,
        totalAmount: cartTotalInStoreCurrency,
        splitDetails: routeSplit,
        optInCustomerAlerts,
        hasDigitalGoods: hasDigital,
        digitalDownloadUrl: hasDigital ? 'https://example.com/downloads/instant-digital-bundle.zip' : undefined,
      });
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-slate-900 text-base">Fast 1-Click Checkout</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 font-bold">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
            <span className="font-bold text-slate-700 block">Order Summary</span>
            <div className="flex justify-between text-slate-600 font-medium">
              <span>{cart.reduce((a, c) => a + c.quantity, 0)} item(s)</span>
              <span className="font-bold text-slate-900">
                {formatCurrency(cartTotalInDisplayCurrency, displayCurrency)}
              </span>
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Full Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Priya Sharma"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-900"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Mobile Number *</label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-900"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Email Address</label>
              <input
                type="email"
                placeholder="priya@example.com"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Delivery Address *</label>
            <textarea
              required
              rows={2}
              placeholder="Flat No., Street, Area details..."
              value={customerAddress}
              onChange={(e) => setCustomerAddress(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-900"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-slate-700 block mb-1">City *</label>
              <input
                type="text"
                required
                placeholder="Mumbai"
                value={customerCity}
                onChange={(e) => setCustomerCity(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-900"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Pincode *</label>
              <input
                type="text"
                required
                placeholder="400050"
                value={customerPincode}
                onChange={(e) => setCustomerPincode(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-900"
              />
            </div>
          </div>

          {/* Optional Customer Notification Preference Toggle */}
          <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <input
              type="checkbox"
              id="optInAlerts"
              checked={optInCustomerAlerts}
              onChange={(e) => setOptInCustomerAlerts(e.target.checked)}
              className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 cursor-pointer"
            />
            <label htmlFor="optInAlerts" className="text-slate-700 font-semibold cursor-pointer">
              Send me order tracking updates via WhatsApp / SMS (Optional)
            </label>
          </div>

          <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl text-blue-900 space-y-1">
            <div className="flex items-center space-x-1 font-bold">
              <CreditCard className="w-4 h-4 text-blue-600" />
              <span>Razorpay Route Embedded Widget</span>
            </div>
            <p className="text-[11px] text-blue-700">
              ₹10 platform fee is automatically split via Razorpay Route; balance transfers directly to store owner.
            </p>
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-3.5 rounded-2xl font-extrabold text-sm text-white transition-all shadow-md flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50"
          >
            {isProcessing ? (
              <span>Processing Payment...</span>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Pay {formatCurrency(cartTotalInDisplayCurrency, displayCurrency)} Now</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
