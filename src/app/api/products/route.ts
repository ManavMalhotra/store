import { NextResponse } from 'next/server';
import { SEED_PRODUCTS } from '@/lib/seed-data';
import { getCachedData, setCachedData } from '@/lib/cache';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const storeId = searchParams.get('storeId') || 'store-1';
  const cacheKey = `products_${storeId}`;

  // 1. Return from Edge Memory Cache if available (Sub-5ms response time)
  const cachedProducts = getCachedData(cacheKey);
  if (cachedProducts) {
    return NextResponse.json(cachedProducts, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
        'X-Cache-Status': 'HIT',
      },
    });
  }

  // 2. Fetch products and cache
  const products = SEED_PRODUCTS.filter(p => p.storeId === storeId);
  setCachedData(cacheKey, products, 300); // 5 min cache

  return NextResponse.json(products, {
    headers: {
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      'X-Cache-Status': 'MISS',
    },
  });
}
