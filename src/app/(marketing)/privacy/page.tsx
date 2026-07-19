import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans px-6 py-12">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="inline-flex items-center text-xs font-bold text-slate-400 hover:text-white space-x-1">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="space-y-2 border-b border-slate-800 pb-6">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-brand-400" />
            <h1 className="text-2xl font-extrabold text-white">Privacy Policy</h1>
          </div>
          <p className="text-xs text-slate-400">Last updated: July 19, 2026</p>
        </div>

        <div className="space-y-4 text-xs leading-relaxed text-slate-300">
          <section className="space-y-2">
            <h2 className="text-sm font-extrabold text-white">1. Information We Collect</h2>
            <p>
              We collect information you provide directly to us when creating a merchant store or completing a customer order. This includes your name, phone number, email address, shipping address, and store configuration details.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-extrabold text-white">2. Use of Information</h2>
            <p>
              We use collected information to facilitate merchant store setup, process customer orders, route automated platform fees via Razorpay Route, arrange shipment delivery through Delhivery, and provide 24/7 support.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-extrabold text-white">3. Data Security & Isolation</h2>
            <p>
              Merchant data is isolated using PostgreSQL Row Level Security (RLS) policies. Client checkout payloads are encrypted using AES transformation in transit.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-extrabold text-white">4. Contact Us</h2>
            <p>
              If you have questions regarding this Privacy Policy, please contact our support desk at <strong>support@yourapp.com</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
