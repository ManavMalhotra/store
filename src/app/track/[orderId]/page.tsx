'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageCircle,
  Instagram,
  Mail,
  Phone,
  ArrowLeft,
  Search,
  ShieldCheck
} from 'lucide-react';
import { SEED_ORDERS, SEED_STORES } from '@/lib/seed-data';
import { Order, Store, ContactMethod } from '@/types';
import { formatCurrency } from '@/lib/currency';

export default function CustomerOrderTrackingPage() {
  const params = useParams();
  const orderIdParam = (params?.orderId as string) || 'order-9001';
  const [searchQuery, setSearchQuery] = useState(orderIdParam);

  const order = SEED_ORDERS.find(o => o.id.toLowerCase() === searchQuery.toLowerCase() || o.id === orderIdParam) || SEED_ORDERS[0];
  const store = SEED_STORES.find(s => s.id === order.storeId) || SEED_STORES[0];

  const contactConfig = store.sellerContact || {
    method: 'whatsapp',
    value: '+91 98765 43210',
    customNote: 'Chat with us on WhatsApp for fast order updates!',
  };

  const getContactLink = () => {
    switch (contactConfig.method) {
      case 'whatsapp':
        return `https://wa.me/${contactConfig.value.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(store.name)},%20I%20have%20a%20question%20about%20Order%20${order.id}`;
      case 'instagram':
        return `https://instagram.com/${contactConfig.value.replace('@', '')}`;
      case 'email':
        return `mailto:${contactConfig.value}?subject=Order%20${order.id}%20Inquiry`;
      case 'phone':
        return `tel:${contactConfig.value}`;
      default:
        return '#';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans px-4 py-8">
      <div className="max-w-xl mx-auto space-y-6">
        <Link href={`/${store.slug}`} className="inline-flex items-center text-xs font-bold text-slate-400 hover:text-white space-x-1">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Storefront ({store.name})</span>
        </Link>

        {/* Header & Order Search */}
        <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Package className="w-5 h-5 text-brand-400" />
              <h1 className="font-extrabold text-base text-white">Live Customer Order Tracking</h1>
            </div>
            <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-500/30">
              Verified Order
            </span>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
            <input
              type="text"
              placeholder="Search by Order ID (e.g. order-9001)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        {/* Order Details & Timeline Card */}
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex justify-between items-start border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs text-slate-400 block font-medium">Order Reference</span>
              <h2 className="font-extrabold text-lg text-white">{order.id}</h2>
              <p className="text-xs text-slate-400 mt-0.5">Placed at {store.name}</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block font-medium">Total Amount</span>
              <span className="font-extrabold text-brand-400 text-lg">
                {formatCurrency(order.totalAmount, order.currency)}
              </span>
            </div>
          </div>

          {/* Visual Order Timeline */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-xs text-slate-300 uppercase tracking-wider">Fulfillment Status Timeline</h3>
            <div className="space-y-3 relative pl-6 border-l-2 border-slate-800 text-xs">
              {/* Step 1: Paid */}
              <div className="relative">
                <div className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-slate-950" />
                </div>
                <div className="font-bold text-white">Payment Confirmed & Razorpay Auto-Split</div>
                <p className="text-[11px] text-slate-400 mt-0.5">₹10 platform fee split processed. Receipt sent to {order.customerDetails.email || order.customerDetails.phone}.</p>
              </div>

              {/* Step 2: Packed */}
              <div className="relative">
                <div className={`absolute -left-[31px] top-0.5 w-4 h-4 rounded-full border-2 border-slate-900 flex items-center justify-center ${
                  order.status === 'packed' || order.status === 'shipped' || order.status === 'delivered'
                    ? 'bg-emerald-500' : 'bg-slate-800'
                }`}>
                  <Package className="w-2.5 h-2.5 text-slate-950" />
                </div>
                <div className={`font-bold ${
                  order.status === 'packed' || order.status === 'shipped' || order.status === 'delivered' ? 'text-white' : 'text-slate-500'
                }`}>
                  Order Packed & Quality Inspected
                </div>
              </div>

              {/* Step 3: Shipped via Delhivery */}
              <div className="relative">
                <div className={`absolute -left-[31px] top-0.5 w-4 h-4 rounded-full border-2 border-slate-900 flex items-center justify-center ${
                  order.status === 'shipped' || order.status === 'delivered' ? 'bg-purple-500' : 'bg-slate-800'
                }`}>
                  <Truck className="w-2.5 h-2.5 text-slate-950" />
                </div>
                <div className={`font-bold ${
                  order.status === 'shipped' || order.status === 'delivered' ? 'text-white' : 'text-slate-500'
                }`}>
                  Dispatched via Delhivery Surface
                </div>
                {(order.status === 'shipped' || order.status === 'delivered') && (
                  <a
                    href="https://track.delhivery.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-[11px] text-purple-400 font-bold hover:underline mt-1"
                  >
                    <span>Track AWB: DEL987654321</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              {/* Step 4: Delivered */}
              <div className="relative">
                <div className={`absolute -left-[31px] top-0.5 w-4 h-4 rounded-full border-2 border-slate-900 flex items-center justify-center ${
                  order.status === 'delivered' ? 'bg-emerald-500' : 'bg-slate-800'
                }`}>
                  <CheckCircle2 className="w-2.5 h-2.5 text-slate-950" />
                </div>
                <div className={`font-bold ${order.status === 'delivered' ? 'text-white' : 'text-slate-500'}`}>
                  Delivered to Destination
                </div>
              </div>
            </div>
          </div>

          {/* Seller Support Direct Channel */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
            <div className="flex items-center space-x-2 text-slate-300 font-bold">
              {contactConfig.method === 'whatsapp' && <MessageCircle className="w-4 h-4 text-emerald-400" />}
              {contactConfig.method === 'instagram' && <Instagram className="w-4 h-4 text-pink-400" />}
              {contactConfig.method === 'email' && <Mail className="w-4 h-4 text-blue-400" />}
              {contactConfig.method === 'phone' && <Phone className="w-4 h-4 text-amber-400" />}
              <span>Need Help? Contact Store Owner Directly</span>
            </div>
            <p className="text-slate-400">{contactConfig.customNote}</p>
            <a
              href={getContactLink()}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-2.5 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 text-xs"
            >
              <span>Contact Seller via {contactConfig.method.toUpperCase()}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
