'use client';

import React, { useState } from 'react';
import {
  ShieldAlert,
  Store as StoreIcon,
  CheckCircle2,
  XCircle,
  FileCheck,
  RefreshCw,
  Search,
  MessageSquare,
  TrendingUp,
  CreditCard,
  AlertTriangle,
  Send,
  User
} from 'lucide-react';
import { SEED_STORES, SEED_ORDERS, SEED_SUPPORT_TICKETS } from '@/lib/seed-data';
import { Store, Order, SupportTicket } from '@/types';
import { formatCurrency } from '@/lib/currency';
import GoogleAuthModal from '@/components/auth/GoogleAuthModal';

export default function SuperAdminPanel() {
  const [activeTab, setActiveTab] = useState<'overview' | 'kyc' | 'tickets' | 'transfers'>('overview');
  const [stores, setStores] = useState<Store[]>(SEED_STORES);
  const [tickets, setTickets] = useState<SupportTicket[]>(SEED_SUPPORT_TICKETS);
  const [orders] = useState<Order[]>(SEED_ORDERS);

  // Admin Google Auth State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [adminUser, setAdminUser] = useState<{ name: string; email: string; avatarUrl: string } | null>({
    name: 'SuperAdmin Desk',
    email: 'admin@yourapp.com',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80',
  });

  const handleKycAction = (storeId: string, status: 'verified' | 'rejected') => {
    setStores(prev =>
      prev.map(s => (s.id === storeId ? { ...s, kycStatus: status } : s))
    );
  };

  const handleTicketStatusChange = (ticketId: string, status: SupportTicket['status']) => {
    setTickets(prev =>
      prev.map(t => (t.id === ticketId ? { ...t, status } : t))
    );
  };

  const totalPlatformVolume = orders.reduce((acc, o) => acc + o.totalAmount, 0);
  const totalPlatformRevenue = orders.length * 10;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-12">
      {/* Top Header */}
      <header className="border-b border-slate-800 bg-slate-900 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <ShieldAlert className="w-6 h-6 text-brand-400" />
          <h1 className="font-extrabold text-lg text-white">Platform SuperAdmin Operations Desk</h1>
        </div>

        <div className="flex items-center space-x-3">
          {adminUser ? (
            <div className="flex items-center space-x-2 bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-200">
              <img src={adminUser.avatarUrl} alt={adminUser.name} className="w-4 h-4 rounded-full" />
              <span>{adminUser.name}</span>
            </div>
          ) : (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="bg-brand-600 hover:bg-brand-700 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center space-x-1"
            >
              <User className="w-3.5 h-3.5" />
              <span>Admin Google SSO</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-6 pt-6 space-y-6">
        {/* Navigation Tabs */}
        <div className="flex space-x-2 border-b border-slate-800 pb-3">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'overview' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:bg-slate-900'
            }`}
          >
            Platform Overview
          </button>
          <button
            onClick={() => setActiveTab('kyc')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'kyc' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:bg-slate-900'
            }`}
          >
            Merchant KYC Approval ({stores.filter(s => s.kycStatus === 'pending').length})
          </button>
          <button
            onClick={() => setActiveTab('tickets')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'tickets' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:bg-slate-900'
            }`}
          >
            Support Desk ({tickets.filter(t => t.status !== 'resolved').length})
          </button>
        </div>

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">Total Platform GMV</span>
              <div className="text-2xl font-extrabold text-white">{formatCurrency(totalPlatformVolume, 'INR')}</div>
            </div>

            <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">Platform Revenue (₹10/order)</span>
              <div className="text-2xl font-extrabold text-emerald-400">₹{totalPlatformRevenue}</div>
            </div>

            <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">Active Merchant Stores</span>
              <div className="text-2xl font-extrabold text-white">{stores.length}</div>
            </div>
          </div>
        )}

        {/* KYC APPROVAL */}
        {activeTab === 'kyc' && (
          <div className="space-y-3">
            {stores.map(store => (
              <div key={store.id} className="bg-slate-900 p-5 rounded-3xl border border-slate-800 flex justify-between items-center text-xs">
                <div>
                  <h3 className="font-extrabold text-base text-white">{store.name}</h3>
                  <p className="text-slate-400">Slug: {store.slug} | Razorpay Acc: {store.razorpayAccountId || 'Pending'}</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleKycAction(store.id, 'verified')}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-xl font-bold"
                  >
                    Approve KYC
                  </button>
                  <button
                    onClick={() => handleKycAction(store.id, 'rejected')}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-xl font-bold"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Admin Google Auth Modal */}
      <GoogleAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        role="admin"
        onSuccessSimulated={(user) => setAdminUser(user)}
      />
    </div>
  );
}
