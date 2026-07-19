import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

export default function ContactUsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans px-6 py-12">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="inline-flex items-center text-xs font-bold text-slate-400 hover:text-white space-x-1">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="space-y-2 border-b border-slate-800 pb-6">
          <h1 className="text-2xl font-extrabold text-white">Contact & Merchant Support</h1>
          <p className="text-xs text-slate-400">24/7 Platform Assistance & Verification Desk</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-2">
            <Mail className="w-5 h-5 text-brand-400" />
            <h3 className="font-bold text-white">Email Support</h3>
            <p className="text-slate-400">support@yourapp.com</p>
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-2">
            <Phone className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-white">Merchant Helpline</h3>
            <p className="text-slate-400">+91 1800-123-4567</p>
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-2">
            <MapPin className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-white">Headquarters</h3>
            <p className="text-slate-400">Mumbai, Maharashtra, India</p>
          </div>
        </div>
      </div>
    </div>
  );
}
