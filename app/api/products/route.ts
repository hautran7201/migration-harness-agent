import { NextRequest, NextResponse } from 'next/server';
import productsData from '@/data/products.json';
import { Product, SortOption } from '@/types/product';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const brand = searchParams.getAll('brand');
  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  const ram = searchParams.getAll('ram');
  const storage = searchParams.getAll('storage');
  const inStock = searchParams.get('inStock');
  const sort = searchParams.get('sort') as SortOption | null;
  const search = searchParams.get('search');
  const page = parseInt(searchParams.get('page') || '1', 10);
  const limit = parseInt(searchParams.get('limit') || '12', 10);

  let filtered = [...(productsData as Product[])];

  // Brand filter
  if (brand.length > 0) {
    filtered = filtered.filter((p) => brand.includes(p.brand));
  }

  // Price range filter
  if (minPrice) {
    filtered = filtered.filter((p) => p.price >= parseFloat(minPrice));
  }
  if (maxPrice) {
    filtered = filtered.filter((p) => p.price <= parseFloat(maxPrice));
  }

  // RAM filter
  if (ram.length > 0) {
    filtered = filtered.filter((p) =>
      ram.some((r) => p.specifications.ram.includes(r))
    );
  }

  // Storage filter
  if (storage.length > 0) {
    filtered = filtered.filter((p) =>
      storage.some((s) => p.specifications.storage.includes(s))
    );
  }

  // In stock filter
  if (inStock !== null && inStock !== undefined) {
    filtered = filtered.filter((p) => p.inStock === (inStock === 'true'));
  }

  // Search filter
  if (search) {
    const query = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );
  }

  // Sort
  if (sort) {
    switch (sort) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
    }
  }

  // Pagination
  const total = filtered.length;
  const totalPages = Math.ceil(total / limit);
  const startIndex = (page - 1) * limit;
  const paginatedProducts = filtered.slice(startIndex, startIndex + limit);

  return NextResponse.json({
    products: paginatedProducts,
    total,
    page,
    totalPages,
  });
}
