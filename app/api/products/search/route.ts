import { NextRequest, NextResponse } from 'next/server';
import productsData from '@/data/products.json';
import { Product } from '@/types/product';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') || '';
  const query = q.toLowerCase();

  if (!query) {
    return NextResponse.json([]);
  }

  const results = (productsData as Product[]).filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
  ).slice(0, 8);

  return NextResponse.json(results);
}
