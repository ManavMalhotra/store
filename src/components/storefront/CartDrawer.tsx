'use client';

import React from 'react';
import { ShoppingBag, X, ArrowRight } from 'lucide-react';
import { CartItem, CurrencyCode } from '@/types';
import { formatCurrency, convertCurrency } from '@/lib/currency';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  storeCurrency: CurrencyCode;
  displayCurrency: CurrencyCode;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onProceedToCheckout: () => void;
  primaryColor: string;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  storeCurrency,
  displayCurrency,
  onUpdateQuantity,
  onProceedToCheckout,
  primaryColor,
}: CartDrawerProps) {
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

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end">
      <div className="bg-white w-full max-w-md h-full p-5 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-200">
        <div>
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-slate-900" />
              <h3 className="font-extrabold text-slate-900 text-base">Your Shopping Cart</h3>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 font-bold">
              <X className="w-5 h-5" />
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-2">
              <ShoppingBag className="w-12 h-12 mx-auto text-slate-300" />
              <p className="text-sm font-medium">Your cart is currently empty.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 py-4 max-h-[60vh] overflow-y-auto space-y-3">
              {cart.map(item => {
                const priceInDisplay = convertCurrency(
                  item.product.price,
                  storeCurrency,
                  displayCurrency
                );
                return (
                  <div key={item.product.id} className="pt-3 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        className="w-14 h-14 rounded-xl object-cover border border-slate-100"
                        loading="lazy"
                      />
                      <div>
                        <h4 className="font-bold text-xs text-slate-900">{item.product.title}</h4>
                        <span className="text-xs font-bold text-slate-600">
                          {formatCurrency(priceInDisplay, displayCurrency)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 border border-slate-200 rounded-lg p-1">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="w-6 h-6 flex items-center justify-center font-bold text-slate-600 hover:bg-slate-100 rounded"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold text-slate-900 w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="w-6 h-6 flex items-center justify-center font-bold text-slate-600 hover:bg-slate-100 rounded"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-slate-100 pt-4 space-y-3">
            <div className="flex justify-between items-center text-sm font-extrabold text-slate-900">
              <span>Total Amount</span>
              <span>{formatCurrency(cartTotalInDisplayCurrency, displayCurrency)}</span>
            </div>

            <button
              onClick={onProceedToCheckout}
              className="w-full py-3 rounded-2xl font-extrabold text-sm text-white transition-all shadow-md flex items-center justify-center space-x-2"
              style={{ backgroundColor: primaryColor }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
