'use client';

import React from 'react';
import Link from 'next/link';
import {
  Store,
  LayoutDashboard,
  ShieldAlert,
  Sparkles,
  Smartphone,
  CreditCard,
  Palette,
  Truck,
  ArrowRight,
  ShieldCheck,
  FileText,
  RefreshCw,
  Mail,
  Building2
} from 'lucide-react';
import { SEED_STORES } from '@/lib/seed-data';

export default function PlatformLandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-brand-500 flex flex-col justify-between">
      <div>
        {/* Top Banner Notice */}
        <div className="bg-gradient-to-r from-brand-600 to-emerald-500 text-white text-xs font-extrabold py-2 px-4 text-center flex items-center justify-center space-x-2 shadow-sm">
          <Sparkles className="w-4 h-4" />
          <span>Built for Instagram Sellers & Non-Tech Small Business Owners • Mobile-First Priority</span>
        </div>

        {/* Header */}
        <header className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-500 to-emerald-400 flex items-center justify-center text-slate-950 font-extrabold text-xl shadow-lg">
              🛍️
            </div>
            <div>
              <h1 className="font-extrabold text-white text-xl tracking-tight leading-none">InstaStore Platform</h1>
              <p className="text-[11px] text-slate-400 font-medium">IG E-Commerce Made Simple</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-xs font-bold">
            <Link
              href="/dashboard"
              className="bg-brand-500 hover:bg-brand-600 text-slate-950 px-4 py-2 rounded-xl transition-all shadow-md flex items-center space-x-1"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Seller Dashboard</span>
            </Link>
            <Link
              href="/admin"
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl transition-all border border-slate-700 flex items-center space-x-1"
            >
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>SuperAdmin</span>
            </Link>
          </div>
        </header>

        {/* Hero Section */}
        <section className="max-w-4xl mx-auto px-6 pt-16 pb-12 text-center space-y-6">
          <div className="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 px-4 py-1.5 rounded-full text-xs font-bold text-slate-300">
            <Smartphone className="w-4 h-4 text-brand-400" />
            <span>100% Mobile Phone Native • iOS & Android Ready</span>
          </div>

          <h2 className="text-3xl md:text-6xl font-extrabold tracking-tight text-slate-100 leading-tight">
            Turn your <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">Instagram Page</span> into a High-Converting Storefront.
          </h2>

          <p className="text-sm md:text-lg text-slate-400 max-w-2xl mx-auto">
            No tech skills required. Set up your store in minutes with custom niche themes, multi-currency support, and automated <strong>₹10 flat platform fee</strong> per order via Razorpay Route.
          </p>

          {/* Surface Quick-Access Cards */}
          <div className="pt-8 grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
            {/* Surface 1: Customer Storefronts */}
            <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-4 hover:border-brand-500/50 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-400 flex items-center justify-center font-bold">
                <Store className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase text-brand-400 tracking-wider">Surface 1</span>
                <h3 className="font-extrabold text-lg text-white mt-0.5">Public Storefronts</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Multi-tenant dynamic store routes with niche themes, multi-currency display, cart drawer & fast checkout.
                </p>
              </div>
              <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
                <span className="text-[11px] font-bold text-slate-400 block">Explore Live Demo Stores:</span>
                {SEED_STORES.map(s => (
                  <Link
                    key={s.id}
                    href={`/${s.slug}`}
                    className="flex items-center justify-between p-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 font-bold transition-all"
                  >
                    <span>{s.name} ({s.niche})</span>
                    <ArrowRight className="w-3.5 h-3.5 text-brand-400 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Surface 2: Store Owner Dashboard */}
            <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-4 hover:border-emerald-500/50 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                <LayoutDashboard className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase text-emerald-400 tracking-wider">Surface 2</span>
                <h3 className="font-extrabold text-lg text-white mt-0.5">Store Owner Dashboard</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Mobile-first admin with bottom navigation tab bar, guided product wizard, order state machine, and theme customizer.
                </p>
              </div>
              <div className="pt-2 border-t border-slate-800">
                <Link
                  href="/dashboard"
                  className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-xs transition-all shadow-md flex items-center justify-center space-x-1"
                >
                  <span>Launch Mobile Admin</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Surface 3: SuperAdmin Panel */}
            <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-4 hover:border-rose-500/50 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center font-bold">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase text-rose-400 tracking-wider">Surface 3</span>
                <h3 className="font-extrabold text-lg text-white mt-0.5">SuperAdmin Control Panel</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Platform-wide oversight: store management, 24/7 seller support ticket desk, and ₹10 platform fee reconciliation.
                </p>
              </div>
              <div className="pt-2 border-t border-slate-800">
                <Link
                  href="/admin"
                  className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs transition-all shadow-md flex items-center justify-center space-x-1"
                >
                  <span>Launch SuperAdmin Panel</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Verification & Marketing Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-8 px-6 text-xs text-slate-400 mt-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-white text-sm">InstaStore Platform</span>
            <span>© 2026. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-slate-300 font-semibold">
            <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link>
            <Link href="/shipping-policy" className="hover:text-white transition-colors">Shipping Policy</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
