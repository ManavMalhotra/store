'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Palette,
  BarChart3,
  MessageSquare,
  Plus,
  CheckCircle2,
  Clock,
  Sparkles,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  CreditCard,
  Send,
  Truck,
  Globe,
  Check,
  Search,
  MessageCircle,
  Instagram,
  Mail,
  Phone,
  User,
  ShieldCheck
} from 'lucide-react';
import { SEED_STORES, SEED_PRODUCTS, SEED_ORDERS, SEED_SUPPORT_TICKETS } from '@/lib/seed-data';
import { Store, Product, Order, SupportTicket, ProductType, CurrencyCode, SeoConfig, ThemeConfig, SellerContactConfig, ContactMethod } from '@/types';
import { formatCurrency } from '@/lib/currency';
import ShopifyStyleCustomizer from '@/components/dashboard/ShopifyStyleCustomizer';
import { triggerOrderNotifications } from '@/lib/notifications';
import GoogleAuthModal from '@/components/auth/GoogleAuthModal';

export default function StoreOwnerDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'catalog' | 'orders' | 'themes' | 'analytics' | 'seo' | 'contact' | 'support'>('overview');
  
  const [currentStore, setCurrentStore] = useState<Store>(SEED_STORES[0]);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS.filter(p => p.storeId === currentStore.id));
  const [orders, setOrders] = useState<Order[]>(SEED_ORDERS.filter(o => o.storeId === currentStore.id));
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(SEED_SUPPORT_TICKETS.filter(t => t.storeId === currentStore.id));

  // Store Owner Google Auth State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [sellerUser, setSellerUser] = useState<{ name: string; email: string; avatarUrl: string } | null>({
    name: 'Glam Jewels Owner',
    email: 'seller@glamjewels.com',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80',
  });

  // SEO State
  const [seoForm, setSeoForm] = useState<SeoConfig>(
    currentStore.seoConfig || {
      metaTitle: `${currentStore.name} | Official Instagram Store`,
      metaDescription: `Shop exclusive items directly from ${currentStore.name}.`,
      keywords: `${currentStore.niche}, instagram store, shop online`,
      ogImageUrl: currentStore.publishedThemeConfig.headerBanner,
    }
  );

  // Seller Contact Mode State
  const [contactForm, setContactForm] = useState<SellerContactConfig>(
    currentStore.sellerContact || {
      method: 'whatsapp',
      value: '+91 98765 43210',
      customNote: 'Chat with us on WhatsApp for instant order inquiries!',
    }
  );
  const [contactSaveMessage, setContactSaveMessage] = useState('');

  const handleUpdateOrderStatus = (orderId: string, nextStatus: Order['status']) => {
    setOrders(prev =>
      prev.map(o => {
        if (o.id === orderId) {
          const updated = { ...o, status: nextStatus };
          triggerOrderNotifications(updated, nextStatus as any);
          return updated;
        }
        return o;
      })
    );
  };

  const handleSaveContactSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStore(prev => ({
      ...prev,
      sellerContact: contactForm,
    }));
    setContactSaveMessage('✅ Customer Contact Mode updated successfully!');
    setTimeout(() => setContactSaveMessage(''), 4000);
  };

  const totalSales = orders.reduce((acc, o) => acc + o.totalAmount, 0);
  const totalOrders = orders.length;
  const totalPlatformFees = orders.length * 10;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-24 md:pb-8">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 py-3 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-emerald-400 flex items-center justify-center text-white font-bold shadow-sm">
            {currentStore.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-bold text-slate-900 text-base leading-tight">{currentStore.name}</h1>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-emerald-100 text-emerald-800">
                Active
              </span>
            </div>
            <p className="text-xs text-slate-500 flex items-center space-x-1">
              <span>{currentStore.slug}.yourapp.com</span>
              <span className="text-slate-300">•</span>
              <span className="font-medium text-brand-600">{currentStore.currency}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Store Owner Google Login Badge */}
          {sellerUser ? (
            <div className="flex items-center space-x-1.5 bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-1 text-xs font-bold text-slate-800">
              <img src={sellerUser.avatarUrl} alt={sellerUser.name} className="w-4 h-4 rounded-full" />
              <span className="hidden sm:inline">{sellerUser.name}</span>
            </div>
          ) : (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center space-x-1 text-xs bg-brand-600 hover:bg-brand-700 text-white font-bold px-3 py-1.5 rounded-xl transition-colors shadow-sm"
            >
              <User className="w-3.5 h-3.5" />
              <span>Google Seller Auth</span>
            </button>
          )}

          <a
            href={`/${currentStore.slug}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-1 text-xs bg-brand-50 hover:bg-brand-100 text-brand-700 font-semibold px-3 py-1.5 rounded-lg transition-colors border border-brand-200"
          >
            <span>View Store</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 pt-4">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-xs font-medium text-slate-500 block mb-1">Total Sales</span>
                <div className="text-xl font-bold text-slate-900">
                  {formatCurrency(totalSales, currentStore.currency)}
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-xs font-medium text-slate-500 block mb-1">Total Orders</span>
                <div className="text-xl font-bold text-slate-900">{totalOrders}</div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-xs font-medium text-slate-500 block mb-1">Products</span>
                <div className="text-xl font-bold text-slate-900">{products.length}</div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-xs font-medium text-slate-500 block mb-1">Platform Fee</span>
                <div className="text-xl font-bold text-slate-900">₹{totalPlatformFees}</div>
              </div>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <h2 className="font-bold text-lg text-slate-900">Orders ({orders.length})</h2>
            <div className="space-y-3">
              {orders.map(order => (
                <div key={order.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="font-bold text-sm text-slate-900">{order.id}</span>
                    <span className="font-bold text-brand-700 text-sm">
                      {formatCurrency(order.totalAmount, order.currency)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <Link
                      href={`/track/${order.id}`}
                      target="_blank"
                      className="text-brand-600 font-bold hover:underline flex items-center space-x-1"
                    >
                      <span>Track Order</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>

                    <div className="flex space-x-2">
                      {order.status === 'paid' && (
                        <button
                          onClick={() => handleUpdateOrderStatus(order.id, 'packed')}
                          className="bg-brand-600 text-white px-3 py-1 rounded-lg font-bold"
                        >
                          Mark Packed
                        </button>
                      )}
                      {order.status === 'packed' && (
                        <button
                          onClick={() => handleUpdateOrderStatus(order.id, 'shipped')}
                          className="bg-purple-600 text-white px-3 py-1 rounded-lg font-bold flex items-center space-x-1"
                        >
                          <Truck className="w-3.5 h-3.5" />
                          <span>Ship (Delhivery)</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CUSTOMER CONTACT MODE TAB */}
        {activeTab === 'contact' && (
          <div className="space-y-4">
            <div>
              <h2 className="font-bold text-lg text-slate-900">Customer Contact Channel Setup</h2>
              <p className="text-xs text-slate-500">Configure how buyers can reach you directly from your storefront</p>
            </div>

            {contactSaveMessage && (
              <div className="bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs p-3 rounded-xl font-semibold flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{contactSaveMessage}</span>
              </div>
            )}

            <form onSubmit={handleSaveContactSettings} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-2">Preferred Customer Support Method</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setContactForm({ ...contactForm, method: 'whatsapp' })}
                    className={`p-3 rounded-xl border text-center font-bold flex items-center justify-center space-x-1.5 ${
                      contactForm.method === 'whatsapp' ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span>WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setContactForm({ ...contactForm, method: 'instagram' })}
                    className={`p-3 rounded-xl border text-center font-bold flex items-center justify-center space-x-1.5 ${
                      contactForm.method === 'instagram' ? 'border-pink-600 bg-pink-50 text-pink-800' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <Instagram className="w-4 h-4 text-pink-600" />
                    <span>Instagram DM</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setContactForm({ ...contactForm, method: 'email' })}
                    className={`p-3 rounded-xl border text-center font-bold flex items-center justify-center space-x-1.5 ${
                      contactForm.method === 'email' ? 'border-blue-600 bg-blue-50 text-blue-800' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <Mail className="w-4 h-4 text-blue-600" />
                    <span>Email Direct</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setContactForm({ ...contactForm, method: 'phone' })}
                    className={`p-3 rounded-xl border text-center font-bold flex items-center justify-center space-x-1.5 ${
                      contactForm.method === 'phone' ? 'border-amber-600 bg-amber-50 text-amber-800' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <Phone className="w-4 h-4 text-amber-600" />
                    <span>Phone Call</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {contactForm.method === 'whatsapp' && 'WhatsApp Phone Number (with Country Code)'}
                  {contactForm.method === 'instagram' && 'Instagram Handle (@username)'}
                  {contactForm.method === 'email' && 'Support Email Address'}
                  {contactForm.method === 'phone' && 'Phone Number'}
                </label>
                <input
                  type="text"
                  required
                  value={contactForm.value}
                  onChange={(e) => setContactForm({ ...contactForm, value: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Custom Buyer Note</label>
                <input
                  type="text"
                  value={contactForm.customNote || ''}
                  onChange={(e) => setContactForm({ ...contactForm, customNote: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-2.5 rounded-xl transition-all shadow-sm"
              >
                Save Contact Channel Settings
              </button>
            </form>
          </div>
        )}

        {/* THEMES TAB */}
        {activeTab === 'themes' && (
          <ShopifyStyleCustomizer
            initialTheme={currentStore.draftThemeConfig}
            onPublish={(theme) => setCurrentStore({ ...currentStore, draftThemeConfig: theme, publishedThemeConfig: theme })}
          />
        )}
      </main>

      {/* Google Auth Modal for Store Owner */}
      <GoogleAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        role="seller"
        onSuccessSimulated={(user) => setSellerUser(user)}
      />

      {/* Mobile Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 px-2 py-2 flex items-center justify-around shadow-lg md:max-w-md md:mx-auto md:bottom-4 md:rounded-full md:border">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex flex-col items-center space-y-1 p-2 rounded-xl text-xs font-semibold ${
            activeTab === 'overview' ? 'text-brand-600 bg-brand-50' : 'text-slate-500'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Home</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`flex flex-col items-center space-y-1 p-2 rounded-xl text-xs font-semibold ${
            activeTab === 'orders' ? 'text-brand-600 bg-brand-50' : 'text-slate-500'
          }`}
        >
          <ShoppingBag className="w-5 h-5" />
          <span>Orders</span>
        </button>

        <button
          onClick={() => setActiveTab('contact')}
          className={`flex flex-col items-center space-y-1 p-2 rounded-xl text-xs font-semibold ${
            activeTab === 'contact' ? 'text-brand-600 bg-brand-50' : 'text-slate-500'
          }`}
        >
          <MessageCircle className="w-5 h-5" />
          <span>Contact</span>
        </button>

        <button
          onClick={() => setActiveTab('themes')}
          className={`flex flex-col items-center space-y-1 p-2 rounded-xl text-xs font-semibold ${
            activeTab === 'themes' ? 'text-brand-600 bg-brand-50' : 'text-slate-500'
          }`}
        >
          <Palette className="w-5 h-5" />
          <span>Themes</span>
        </button>
      </nav>
    </div>
  );
}
