import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Path-Only Multi-Tenant Middleware
 * Strictly resolves stores via clean path routes (e.g. /glam-jewels, /pixel-vault)
 * Reserved system paths (/dashboard, /admin, /api, /track, marketing pages) are passed directly
 */
export function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const pathname = url.pathname;

  // Reserved platform routes that should not be treated as store slugs
  const isReservedPath =
    pathname === '/' ||
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/track') ||
    pathname.startsWith('/about') ||
    pathname.startsWith('/contact') ||
    pathname.startsWith('/privacy') ||
    pathname.startsWith('/terms') ||
    pathname.startsWith('/refund-policy') ||
    pathname.startsWith('/shipping-policy') ||
    pathname.startsWith('/robots.txt') ||
    pathname.startsWith('/sitemap.xml');

  if (isReservedPath) {
    return NextResponse.next();
  }

  // Rewrite /:slug path directly to the storefront App Router handler /(storefront)/[slug]
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
