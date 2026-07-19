import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Building2, Sparkles } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans px-6 py-12">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="inline-flex items-center text-xs font-bold text-slate-400 hover:text-white space-x-1">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="space-y-2 border-b border-slate-800 pb-6">
          <div className="flex items-center space-x-2">
            <Building2 className="w-6 h-6 text-brand-400" />
            <h1 className="text-2xl font-extrabold text-white">About InstaStore</h1>
          </div>
          <p className="text-xs text-slate-400">Democratizing E-Commerce for Instagram Creators</p>
        </div>

        <div className="space-y-4 text-xs leading-relaxed text-slate-300">
          <p>
            InstaStore is built specifically to empower Instagram sellers, small business owners, and non-tech creators to set up professional e-commerce storefronts in minutes directly from their mobile phones.
          </p>

          <p>
            With native mobile dashboard navigation, dynamic niche themes, multi-currency support, and transparent <strong>₹10 flat platform fee splits</strong> via Razorpay Route, we remove technical complexity so creators can focus on growing their business.
          </p>
        </div>
      </div>
    </div>
  );
}
