import type { Metadata } from 'next';
import './globals.css';
import DevToolsGuard from '@/components/security/DevToolsGuard';

export const metadata: Metadata = {
  title: 'IG-Seller E-Com Platform | Mobile-First Instagram Stores',
  description: 'Setup your e-commerce store in minutes with dynamic niche themes, multi-currency support, and flat ₹10/order platform fee.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <DevToolsGuard />
        {children}
      </body>
    </html>
  );
}
