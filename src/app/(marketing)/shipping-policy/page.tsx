import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Truck } from 'lucide-react';

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans px-6 py-12">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="inline-flex items-center text-xs font-bold text-slate-400 hover:text-white space-x-1">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="space-y-2 border-b border-slate-800 pb-6">
          <div className="flex items-center space-x-2">
            <Truck className="w-6 h-6 text-brand-400" />
            <h1 className="text-2xl font-extrabold text-white">Shipping & Delivery Policy</h1>
          </div>
          <p className="text-xs text-slate-400">Delhivery Logistics Integration</p>
        </div>

        <div className="space-y-4 text-xs leading-relaxed text-slate-300">
          <section className="space-y-2">
            <h2 className="text-sm font-extrabold text-white">1. Order Processing Time</h2>
            <p>
              Orders are dispatched within 24 to 48 hours of payment confirmation. Merchants generate Delhivery AWB shipping labels directly from their mobile dashboard.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-extrabold text-white">2. Delivery Timelines</h2>
            <p>
              Standard transit times range from 2 to 5 business days across India depending on delivery pincodes. Live tracking URLs are provided to customers upon shipment.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
