'use client';

import React from 'react';
import { X } from 'lucide-react';
import { useProductStore } from '@/lib/stores/product-store';
import { BRANDS, RAM_OPTIONS, STORAGE_OPTIONS, PRICE_RANGES } from '@/lib/constants';
import Button from '@/components/ui/Button';

interface ProductFiltersProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({ isOpen, onClose }) => {
  const { activeFilters, setFilters, resetFilters } = useProductStore();

  const toggleBrand = (brand: string) => {
    const newBrands = activeFilters.brand.includes(brand)
      ? activeFilters.brand.filter((b) => b !== brand)
      : [...activeFilters.brand, brand];
    setFilters({ brand: newBrands });
  };

  const toggleRam = (ram: string) => {
    const newRam = activeFilters.ram.includes(ram)
      ? activeFilters.ram.filter((r) => r !== ram)
      : [...activeFilters.ram, ram];
    setFilters({ ram: newRam });
  };

  const toggleStorage = (storage: string) => {
    const newStorage = activeFilters.storage.includes(storage)
      ? activeFilters.storage.filter((s) => s !== storage)
      : [...activeFilters.storage, storage];
    setFilters({ storage: newStorage });
  };

  const setPriceRange = (min: number, max: number) => {
    const current = activeFilters.priceRange;
    const isSelected = current && current[0] === min && current[1] === max;
    setFilters({ priceRange: isSelected ? null : [min, max] });
  };

  const filterContent = (
    <div className="space-y-6">
      {/* Brands */}
      <div>
        <h3 className="mb-3 font-semibold text-slate-900">Brand</h3>
        <div className="space-y-2">
          {BRANDS.map((brand) => (
            <label key={brand} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={activeFilters.brand.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
              />
              <span className="text-sm text-slate-700">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="mb-3 font-semibold text-slate-900">Price Range</h3>
        <div className="space-y-2">
          {PRICE_RANGES.map((range) => {
            const isSelected =
              activeFilters.priceRange?.[0] === range.min &&
              activeFilters.priceRange?.[1] === range.max;
            return (
              <label key={range.label} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => setPriceRange(range.min, range.max)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
                />
                <span className="text-sm text-slate-700">{range.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* RAM */}
      <div>
        <h3 className="mb-3 font-semibold text-slate-900">RAM</h3>
        <div className="space-y-2">
          {RAM_OPTIONS.map((ram) => (
            <label key={ram} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={activeFilters.ram.includes(ram)}
                onChange={() => toggleRam(ram)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
              />
              <span className="text-sm text-slate-700">{ram}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Storage */}
      <div>
        <h3 className="mb-3 font-semibold text-slate-900">Storage</h3>
        <div className="space-y-2">
          {STORAGE_OPTIONS.map((storage) => (
            <label key={storage} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={activeFilters.storage.includes(storage)}
                onChange={() => toggleStorage(storage)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
              />
              <span className="text-sm text-slate-700">{storage}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Reset */}
      <Button
        variant="outline"
        size="sm"
        className="w-full"
        onClick={resetFilters}
      >
        Reset Filters
      </Button>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:block w-64 shrink-0">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Filters</h2>
          {filterContent}
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={onClose} />
          <div className="absolute inset-y-0 left-0 w-80 max-w-full bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-4">
              <h2 className="text-lg font-bold text-slate-900">Filters</h2>
              <button onClick={onClose} aria-label="Close filters">
                <X className="h-5 w-5 text-slate-600" />
              </button>
            </div>
            <div className="overflow-y-auto p-4" style={{ maxHeight: 'calc(100vh - 64px)' }}>
              {filterContent}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductFilters;
