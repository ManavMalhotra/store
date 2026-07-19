// Comprehensive TypeScript Definitions for IG-Seller E-Commerce Platform

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'AED' | 'CAD';

export type StoreNiche = 'jewelry' | 'digital' | 'fashion' | 'food' | 'minimalist';

export type ProductType = 'physical' | 'digital';

export type OrderStatus = 'pending' | 'paid' | 'packed' | 'shipped' | 'delivered' | 'cancelled';

export type ContactMethod = 'whatsapp' | 'instagram' | 'email' | 'phone';

export interface SellerContactConfig {
  method: ContactMethod;
  value: string; // WhatsApp number, Instagram handle, Email, or Phone
  customNote?: string;
}

export interface ThemeSectionBlock {
  id: string;
  type: 'hero' | 'announcement' | 'featured_grid' | 'trust_badges' | 'reviews';
  title: string;
  enabled: boolean;
}

export interface ThemeConfig {
  themeId: string;
  themeName: string;
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  fontFamily: 'serif' | 'sans' | 'mono';
  headerBanner: string;
  welcomeHeading: string;
  subheading: string;
  badgeText: string;
  sectionBlocks: ThemeSectionBlock[];
}

export interface SeoConfig {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  ogImageUrl: string;
  googleAnalyticsId?: string;
  metaPixelId?: string;
}

export interface NotificationLog {
  id: string;
  orderId: string;
  recipient: 'customer' | 'seller';
  channel: 'email' | 'sms' | 'whatsapp' | 'push';
  message: string;
  timestamp: string;
}

export interface Store {
  id: string;
  ownerId: string;
  name: string;
  slug: string;
  currency: CurrencyCode;
  niche: StoreNiche;
  themeId: string;
  draftThemeConfig: ThemeConfig;
  publishedThemeConfig: ThemeConfig;
  seoConfig?: SeoConfig;
  sellerContact?: SellerContactConfig;
  razorpayAccountId?: string;
  kycStatus: 'pending' | 'verified' | 'rejected';
  status: 'active' | 'suspended';
  createdAt: string;
}

export interface Product {
  id: string;
  storeId: string;
  type: ProductType;
  title: string;
  description: string;
  price: number;
  stock: number;
  tags: string[];
  images: string[];
  featured: boolean;
  digitalFilePath?: string;
  createdAt: string;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  email: string;
  address: {
    line1: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  storeId: string;
  customerId?: string;
  customerDetails: CustomerDetails;
  status: OrderStatus;
  items: CartItem[];
  totalAmount: number;
  currency: CurrencyCode;
  platformFee: number;
  sellerPayoutAmount: number;
  idempotencyKey?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  delhiveryAwb?: string;
  createdAt: string;
}

export interface OrderEvent {
  id: string;
  orderId: string;
  fromStatus?: OrderStatus;
  toStatus: OrderStatus;
  actor: 'system' | 'seller' | 'customer' | 'razorpay_webhook';
  notes?: string;
  createdAt: string;
}

export interface Payout {
  id: string;
  storeId: string;
  orderId: string;
  amount: number;
  platformFee: number;
  razorpayTransferId?: string;
  status: 'processed' | 'failed' | 'reversed';
  errorMessage?: string;
  createdAt: string;
}

export interface SupportTicketMessage {
  id: string;
  sender: 'seller' | 'admin';
  text: string;
  timestamp: string;
}

export interface SupportTicket {
  id: string;
  storeId: string;
  storeName: string;
  userId: string;
  subject: string;
  category: 'bug' | 'payout' | 'shipping' | 'general';
  status: 'open' | 'in_progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  messages: SupportTicketMessage[];
  createdAt: string;
}
