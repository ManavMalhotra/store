import React from 'react';
import Link from 'next/link';
import { ArrowLeft, FileText } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans px-6 py-12">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="inline-flex items-center text-xs font-bold text-slate-400 hover:text-white space-x-1">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="space-y-2 border-b border-slate-800 pb-6">
          <div className="flex items-center space-x-2">
            <FileText className="w-6 h-6 text-brand-400" />
            <h1 className="text-2xl font-extrabold text-white">Terms of Service</h1>
          </div>
          <p className="text-xs text-slate-400">Last updated: July 19, 2026</p>
        </div>

        <div className="space-y-4 text-xs leading-relaxed text-slate-300">
          <section className="space-y-2">
            <h2 className="text-sm font-extrabold text-white">1. Platform Services</h2>
            <p>
              InstaStore provides e-commerce hosting, mobile dashboard administration, and automated payment split processing for small business owners and creators.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-extrabold text-white">2. Platform Fees & Settlements</h2>
            <p>
              A flat <strong>₹10 platform fee</strong> is automatically deducted per successful transaction via Razorpay Route. Remaining net funds transfer directly to the merchant’s verified account.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-extrabold text-white">3. Merchant Responsibilities</h2>
            <p>
              Merchants are responsible for accurate product listings, order fulfillment, and complying with local commerce regulations.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
