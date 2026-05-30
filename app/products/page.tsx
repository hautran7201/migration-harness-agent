'use client';

import React, { useEffect, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { useProductStore } from '@/lib/stores/product-store';
import { SORT_OPTIONS } from '@/lib/constants';
import ProductGrid from '@/components/store/ProductGrid';
import ProductFilters from '@/components/store/ProductFilters';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Button from '@/components/ui/Button';

const ProductsPage: React.FC = () => {
  const {
    filteredProducts,
    activeFilters,
    isLoading,
    fetchProducts,
    setSortBy,
  } = useProductStore();

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 12;

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / perPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeFilters]);

  return (
    <div className="container mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Products' }]} />

      <div className="mt-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Phones & Devices</h1>
        <div className="flex items-center gap-4">
          {/* Sort */}
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-sm text-slate-600">Sort by:</span>
            <select
              value={activeFilters.sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof activeFilters.sortBy)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Mobile filter toggle */}
          <Button
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => setIsFilterOpen(true)}
          >
            <SlidersHorizontal className="mr-1 h-4 w-4" />
            Filters
          </Button>
        </div>
      </div>

      <div className="mt-6 flex gap-8">
        {/* Filters sidebar */}
        <ProductFilters
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
        />

        {/* Product area */}
        <div className="flex-1">
          <div className="mb-4 text-sm text-slate-500">
            Showing {paginatedProducts.length} of {filteredProducts.length} products
          </div>

          <ProductGrid
            products={paginatedProducts}
            isLoading={isLoading}
          />

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`rounded-lg border px-3 py-1.5 text-sm ${
                    currentPage === page
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
