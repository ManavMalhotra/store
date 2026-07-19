import { CurrencyCode } from '@/types';

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
  AED: 'AED ',
  CAD: 'CA$',
};

// FX Rates relative to 1 INR (cached read-only rates)
export const FX_RATES_FROM_INR: Record<CurrencyCode, number> = {
  INR: 1.0,
  USD: 0.012,   // 1 INR ~ 0.012 USD
  EUR: 0.011,   // 1 INR ~ 0.011 EUR
  GBP: 0.0094,  // 1 INR ~ 0.0094 GBP
  AED: 0.044,   // 1 INR ~ 0.044 AED
  CAD: 0.016,   // 1 INR ~ 0.016 CAD
};

/**
 * Converts an amount from base currency to target display currency
 */
export function convertCurrency(
  amount: number,
  fromCurrency: CurrencyCode,
  toCurrency: CurrencyCode
): number {
  if (fromCurrency === toCurrency) return amount;
  const rateFrom = FX_RATES_FROM_INR[fromCurrency] || 1.0;
  const rateTo = FX_RATES_FROM_INR[toCurrency] || 1.0;
  const amountInINR = amount / rateFrom;
  const converted = amountInINR * rateTo;
  return Math.round(converted * 100) / 100;
}

/**
 * Formats currency amount with symbol
 */
export function formatCurrency(
  amount: number,
  currency: CurrencyCode = 'INR'
): string {
  const symbol = CURRENCY_SYMBOLS[currency] || '₹';
  const formattedNumber = amount.toLocaleString('en-US', {
    minimumFractionDigits: currency === 'INR' ? 0 : 2,
    maximumFractionDigits: 2,
  });

  return `${symbol}${formattedNumber}`;
}
