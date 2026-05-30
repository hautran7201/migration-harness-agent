import { create } from 'zustand';
import { Product, ProductFilters, SortOption } from '@/types/product';

interface ProductStore {
  products: Product[];
  filteredProducts: Product[];
  activeFilters: ProductFilters;
  isLoading: boolean;
  fetchProducts: () => Promise<void>;
  setFilters: (filters: Partial<ProductFilters>) => void;
  resetFilters: () => void;
  setSortBy: (sort: SortOption) => void;
  setSearch: (query: string) => void;
  applyFilters: () => void;
}

const defaultFilters: ProductFilters = {
  brand: [],
  priceRange: null,
  ram: [],
  storage: [],
  inStock: null,
  sortBy: 'newest',
  search: '',
};

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  filteredProducts: [],
  activeFilters: defaultFilters,
  isLoading: false,

  fetchProducts: async () => {
    set({ isLoading: true });
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      set({ products: data.products, filteredProducts: data.products, isLoading: false });
      get().applyFilters();
    } catch (error) {
      set({ isLoading: false });
    }
  },

  setFilters: (filters) => {
    set({ activeFilters: { ...get().activeFilters, ...filters } });
    get().applyFilters();
  },

  resetFilters: () => {
    set({ activeFilters: defaultFilters });
    get().applyFilters();
  },

  setSortBy: (sort) => {
    set({ activeFilters: { ...get().activeFilters, sortBy: sort } });
    get().applyFilters();
  },

  setSearch: (query) => {
    set({ activeFilters: { ...get().activeFilters, search: query } });
    get().applyFilters();
  },

  applyFilters: () => {
    const { products, activeFilters } = get();
    let filtered = [...products];

    // Search filter
    if (activeFilters.search) {
      const query = activeFilters.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // Brand filter
    if (activeFilters.brand.length > 0) {
      filtered = filtered.filter((p) => activeFilters.brand.includes(p.brand));
    }

    // Price range filter
    if (activeFilters.priceRange) {
      const [min, max] = activeFilters.priceRange;
      filtered = filtered.filter((p) => p.price >= min && p.price <= max);
    }

    // RAM filter
    if (activeFilters.ram.length > 0) {
      filtered = filtered.filter((p) =>
        activeFilters.ram.some((ram) => p.specifications.ram.includes(ram))
      );
    }

    // Storage filter
    if (activeFilters.storage.length > 0) {
      filtered = filtered.filter((p) =>
        activeFilters.storage.some((storage) => p.specifications.storage.includes(storage))
      );
    }

    // In stock filter
    if (activeFilters.inStock !== null) {
      filtered = filtered.filter((p) => p.inStock === activeFilters.inStock);
    }

    // Sort
    switch (activeFilters.sortBy) {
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
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    set({ filteredProducts: filtered });
  },
}));
