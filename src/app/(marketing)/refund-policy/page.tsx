import React from 'react';
import Link from 'next/link';
import { ArrowLeft, RefreshCw } from 'lucide-react';

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans px-6 py-12">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="inline-flex items-center text-xs font-bold text-slate-400 hover:text-white space-x-1">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="space-y-2 border-b border-slate-800 pb-6">
          <div className="flex items-center space-x-2">
            <RefreshCw className="w-6 h-6 text-brand-400" />
            <h1 className="text-2xl font-extrabold text-white">Refund & Cancellation Policy</h1>
          </div>
          <p className="text-xs text-slate-400">Standard Merchant Policy Guidelines</p>
        </div>

        <div className="space-y-4 text-xs leading-relaxed text-slate-300">
          <section className="space-y-2">
            <h2 className="text-sm font-extrabold text-white">1. Physical Products</h2>
            <p>
              Customers may request cancellations prior to order dispatch (`packed` state). Once shipped via Delhivery, return and replacement requests are subject to individual merchant store return guidelines.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-extrabold text-white">2. Digital Downloads</h2>
            <p>
              Due to the instant nature of digital goods delivery, digital product sales are final once signed download URLs are generated, unless the file is corrupted or defective.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-extrabold text-white">3. Refund Processing Time</h2>
            <p>
              Approved refunds are processed back to the customer’s original payment method via Razorpay within 5 to 7 business days.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
