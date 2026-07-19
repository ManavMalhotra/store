'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  ShoppingBag,
  Sparkles,
  CheckCircle2,
  Globe,
  Zap,
  MessageCircle,
  Instagram,
  Mail,
  Phone,
  Truck,
  ExternalLink,
  User,
  ShieldCheck
} from 'lucide-react';
import { SEED_STORES, SEED_PRODUCTS } from '@/lib/seed-data';
import { Product, CartItem, CurrencyCode } from '@/types';
import { formatCurrency, convertCurrency } from '@/lib/currency';
import { getThemeConfig } from '@/lib/theme-engine';
import { generateStoreJsonLd } from '@/lib/jsonld';
import GoogleAuthModal from '@/components/auth/GoogleAuthModal';

const CartDrawer = dynamic(() => import('@/components/storefront/CartDrawer'), { ssr: false });
const CheckoutModal = dynamic(() => import('@/components/storefront/CheckoutModal'), { ssr: false });

export default function PublicStorefrontPage() {
  const params = useParams();
  const slug = (params?.slug as string) || 'glam-jewels';

  const store = SEED_STORES.find(s => s.slug === slug) || SEED_STORES[0];
  const products = SEED_PRODUCTS.filter(p => p.storeId === store.id);
  const theme = getThemeConfig(store.themeId, store.publishedThemeConfig);

  const [displayCurrency, setDisplayCurrency] = useState<CurrencyCode>(store.currency);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Google Auth Customer State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [customerUser, setCustomerUser] = useState<{ name: string; email: string; avatarUrl: string } | null>(null);

  const [completedOrder, setCompletedOrder] = useState<{
    orderId: string;
    totalAmount: number;
    splitDetails: any;
    hasDigitalGoods: boolean;
    digitalDownloadUrl?: string;
  } | null>(null);

  const jsonLdData = generateStoreJsonLd(store, products);

  const contactConfig = store.sellerContact || {
    method: 'whatsapp',
    value: '+91 98765 43210',
    customNote: 'Chat with seller on WhatsApp',
  };

  const getContactLink = () => {
    switch (contactConfig.method) {
      case 'whatsapp':
        return `https://wa.me/${contactConfig.value.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(store.name)},%20I%20have%20a%20question%20about%20your%20products`;
      case 'instagram':
        return `https://instagram.com/${contactConfig.value.replace('@', '')}`;
      case 'email':
        return `mailto:${contactConfig.value}`;
      case 'phone':
        return `tel:${contactConfig.value}`;
      default:
        return '#';
    }
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-900 pb-20"
      style={{ fontFamily: theme.fontFamily === 'serif' ? 'Georgia, serif' : 'Inter, sans-serif' }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      {/* Announcement Bar */}
      <div
        className="text-white text-xs font-semibold py-2 px-4 text-center flex items-center justify-center space-x-2"
        style={{ backgroundColor: theme.primaryColor }}
      >
        <span>{theme.badgeText}</span>
      </div>

      {/* Store Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center text-white font-bold shadow-md"
            style={{ backgroundColor: theme.primaryColor }}
          >
            {store.name.charAt(0)}
          </div>
          <div>
            <h1 className="font-extrabold text-slate-900 text-lg leading-tight">{store.name}</h1>
            <p className="text-xs text-slate-500 font-medium">Official IG Store</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Customer Google Login Badge */}
          {customerUser ? (
            <div className="flex items-center space-x-1 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl px-2.5 py-1 text-xs font-bold">
              <img src={customerUser.avatarUrl} alt={customerUser.name} className="w-4 h-4 rounded-full" />
              <span className="hidden sm:inline">{customerUser.name.split(' ')[0]}</span>
            </div>
          ) : (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center space-x-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-2.5 py-1.5 rounded-xl border border-slate-200"
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Google Login</span>
            </button>
          )}

          {/* Currency Selector */}
          <div className="flex items-center space-x-1 bg-slate-100 border border-slate-200 rounded-xl px-2 py-1">
            <Globe className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={displayCurrency}
              onChange={(e) => setDisplayCurrency(e.target.value as CurrencyCode)}
              className="text-xs bg-transparent font-bold text-slate-700 focus:outline-none cursor-pointer"
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="AED">AED</option>
              <option value="CAD">CAD (CA$)</option>
            </select>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition-all shadow-sm flex items-center space-x-1.5"
          >
            <ShoppingBag className="w-4 h-4" />
            {cart.length > 0 && (
              <span className="bg-brand-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {cart.reduce((a, c) => a + c.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-12 px-6">
        <div className="absolute inset-0 opacity-30">
          <img src={theme.headerBanner} alt={store.name} className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-2xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 mr-1 text-amber-300" />
            {store.niche.toUpperCase()} STORE
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">{theme.welcomeHeading}</h2>
          <p className="text-xs md:text-sm text-slate-200">{theme.subheading}</p>

          <div className="pt-2 flex items-center justify-center space-x-3 text-xs">
            <Link
              href="/track/order-9001"
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-3.5 py-1.5 rounded-xl border border-white/20 flex items-center space-x-1.5"
            >
              <Truck className="w-3.5 h-3.5 text-purple-300" />
              <span>Track Existing Order</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Product Catalog Grid */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-lg text-slate-900">Featured Products ({products.length})</h3>
          <span className="text-xs text-slate-500 font-medium">100% Authentic Guarantee</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map(product => {
            const convertedPrice = convertCurrency(product.price, store.currency, displayCurrency);
            return (
              <div
                key={product.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="relative">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-48 object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-extrabold text-base text-slate-900">{product.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1">{product.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 block font-medium">Price</span>
                      <span className="font-extrabold text-lg text-slate-900">
                        {formatCurrency(convertedPrice, displayCurrency)}
                      </span>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="px-4 py-2.5 rounded-2xl font-bold text-xs text-white transition-all shadow-sm flex items-center space-x-1"
                      style={{ backgroundColor: theme.primaryColor }}
                    >
                      <ShoppingBag className="w-3.5 h-3.5 mr-1" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Floating Seller Contact Button */}
      <a
        href={getContactLink()}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-40 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-3 rounded-full shadow-2xl flex items-center space-x-2 border-2 border-white transition-all transform hover:scale-105"
      >
        {contactConfig.method === 'whatsapp' && <MessageCircle className="w-4 h-4 text-white" />}
        {contactConfig.method === 'instagram' && <Instagram className="w-4 h-4 text-white" />}
        {contactConfig.method === 'email' && <Mail className="w-4 h-4 text-white" />}
        {contactConfig.method === 'phone' && <Phone className="w-4 h-4 text-white" />}
        <span>Chat with Seller</span>
      </a>

      {/* Google Auth Modal for Customers */}
      <GoogleAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        role="customer"
        onSuccessSimulated={(user) => setCustomerUser(user)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        storeCurrency={store.currency}
        displayCurrency={displayCurrency}
        onUpdateQuantity={updateCartQuantity}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        primaryColor={theme.primaryColor}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        storeCurrency={store.currency}
        displayCurrency={displayCurrency}
        storeAccountId={store.razorpayAccountId}
        onSuccess={(orderData) => {
          setCompletedOrder(orderData);
          setCart([]);
          setIsCheckoutOpen(false);
        }}
      />
    </div>
  );
}
