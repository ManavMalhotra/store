-- IG-Seller E-Commerce Platform Database Schema
-- Multi-tenant PostgreSQL Schema with Row Level Security (RLS) Policies

-- Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Stores Table
CREATE TABLE IF NOT EXISTS stores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  currency TEXT DEFAULT 'INR', -- Default store currency (e.g. INR, USD, EUR, AED, GBP)
  niche TEXT NOT NULL, -- 'jewelry', 'digital', 'fashion', 'food', 'minimalist'
  theme_id TEXT NOT NULL DEFAULT 'minimalist',
  draft_theme_config JSONB DEFAULT '{}'::jsonb,
  published_theme_config JSONB DEFAULT '{}'::jsonb,
  razorpay_account_id TEXT,
  kyc_status TEXT DEFAULT 'verified', -- 'pending', 'verified', 'rejected'
  status TEXT DEFAULT 'active', -- 'active', 'suspended'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Customers Table
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  addresses JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Products Table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  type TEXT CHECK (type IN ('physical', 'digital')),
  title TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  images TEXT[] DEFAULT ARRAY[]::TEXT[],
  featured BOOLEAN DEFAULT false,
  digital_file_path TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES customers(id),
  customer_details JSONB NOT NULL, -- { name, phone, email, address }
  status TEXT DEFAULT 'pending', -- 'pending', 'paid', 'packed', 'shipped', 'delivered', 'cancelled'
  items JSONB NOT NULL,
  total_amount NUMERIC(10,2) NOT NULL,
  currency TEXT DEFAULT 'INR',
  platform_fee NUMERIC(10,2) DEFAULT 10.00,
  seller_payout_amount NUMERIC(10,2) NOT NULL,
  idempotency_key TEXT UNIQUE,
  razorpay_order_id TEXT UNIQUE,
  razorpay_payment_id TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Order Events Audit Ledger
CREATE TABLE IF NOT EXISTS order_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  from_status TEXT,
  to_status TEXT NOT NULL,
  actor TEXT NOT NULL, -- 'system', 'seller', 'customer', 'razorpay_webhook'
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Payouts & Transfer Reconciliation Table
CREATE TABLE IF NOT EXISTS payouts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  amount NUMERIC(10,2) NOT NULL,
  platform_fee NUMERIC(10,2) NOT NULL DEFAULT 10.00,
  razorpay_transfer_id TEXT UNIQUE,
  status TEXT NOT NULL, -- 'processed', 'failed', 'reversed'
  error_message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Support Tickets Table
CREATE TABLE IF NOT EXISTS support_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  store_id UUID REFERENCES stores(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  subject TEXT NOT NULL,
  category TEXT DEFAULT 'general', -- 'bug', 'payout', 'shipping', 'general'
  status TEXT DEFAULT 'open', -- 'open', 'in_progress', 'resolved'
  priority TEXT DEFAULT 'medium',
  messages JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Performance Indexes
CREATE INDEX IF NOT EXISTS idx_stores_slug ON stores(slug);
CREATE INDEX IF NOT EXISTS idx_products_store ON products(store_id);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(store_id, featured);
CREATE INDEX IF NOT EXISTS idx_orders_store ON orders(store_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(store_id, status);
CREATE INDEX IF NOT EXISTS idx_payouts_store ON payouts(store_id);

-- Enable RLS on all merchant tables
ALTER TABLE stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE payouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Public read for active store & product storefront pages
CREATE POLICY stores_public_read ON stores FOR SELECT USING (status = 'active');
CREATE POLICY products_public_read ON products FOR SELECT USING (true);

-- RLS Policy: Store Owners can manage only their owned stores
CREATE POLICY stores_owner_all ON stores FOR ALL USING (owner_id = auth.uid());
CREATE POLICY products_owner_all ON products FOR ALL USING (
  store_id IN (SELECT id FROM stores WHERE owner_id = auth.uid())
);
CREATE POLICY orders_owner_all ON orders FOR ALL USING (
  store_id IN (SELECT id FROM stores WHERE owner_id = auth.uid())
);
CREATE POLICY payouts_owner_read ON payouts FOR SELECT USING (
  store_id IN (SELECT id FROM stores WHERE owner_id = auth.uid())
);
CREATE POLICY support_owner_all ON support_tickets FOR ALL USING (
  user_id = auth.uid()
);
