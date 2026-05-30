export interface Product {
  id: string;
  name: string;
  brand: string;
  slug: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  description: string;
  images: string[];
  specifications: {
    display: string;
    processor: string;
    ram: string;
    storage: string;
    camera: string;
    battery: string;
    os: string;
    weight: string;
  };
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  colors: string[];
  featured: boolean;
  categoryId: string;
  createdAt: string;
}

export interface ProductFilters {
  brand: string[];
  priceRange: [number, number] | null;
  ram: string[];
  storage: string[];
  inStock: boolean | null;
  sortBy: 'price-asc' | 'price-desc' | 'rating' | 'newest';
  search: string;
}

export type SortOption = 'price-asc' | 'price-desc' | 'rating' | 'newest';
