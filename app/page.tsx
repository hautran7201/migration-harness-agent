'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Product } from '@/types/product';
import HeroBanner from '@/components/store/HeroBanner';
import ProductGrid from '@/components/store/ProductGrid';
import Skeleton from '@/components/ui/Skeleton';

const HomePage: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [latestProducts, setLatestProducts] = useState<Product[]>([]);
  const [topRated, setTopRated] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        const products: Product[] = data.products;

        setFeaturedProducts(products.filter((p) => p.featured).slice(0, 8));
        setLatestProducts(
          [...products]
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 8)
        );
        setTopRated(
          [...products].sort((a, b) => b.rating - a.rating).slice(0, 8)
        );
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="container mx-auto px-4 pt-6 pb-8">
        <HeroBanner featuredProduct={featuredProducts[1]} />
      </section>

      {/* Latest Phones */}
      <section className="container mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Latest Phones</h2>
          <Link
            href="/products?sort=newest"
            className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            View All <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} variant="card" className="rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {latestProducts.map((product) => (
              <div key={product.id} className="min-w-[250px] snap-start">
                <Link href={`/products/${product.slug}`}>
                  <div className="rounded-lg border border-slate-200 bg-white p-4 hover:shadow-lg transition-shadow">
                    <div className="relative mb-3 aspect-square overflow-hidden rounded-lg bg-slate-50">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-contain p-4"
                      />
                    </div>
                    <p className="text-xs font-medium text-slate-500 uppercase">{product.brand}</p>
                    <h3 className="font-semibold text-slate-900 truncate">{product.name}</h3>
                    <p className="mt-1 text-lg font-bold text-indigo-600">${product.price.toFixed(0)}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Top Rated */}
      <section className="container mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Top Rated</h2>
          <Link
            href="/products?sort=rating"
            className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            View All <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} variant="card" className="rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {topRated.map((product) => (
              <div key={product.id} className="min-w-[250px] snap-start">
                <Link href={`/products/${product.slug}`}>
                  <div className="rounded-lg border border-slate-200 bg-white p-4 hover:shadow-lg transition-shadow">
                    <div className="relative mb-3 aspect-square overflow-hidden rounded-lg bg-slate-50">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-contain p-4"
                      />
                    </div>
                    <p className="text-xs font-medium text-slate-500 uppercase">{product.brand}</p>
                    <h3 className="font-semibold text-slate-900 truncate">{product.name}</h3>
                    <div className="mt-1 flex items-center gap-1">
                      <span className="text-amber-400">★</span>
                      <span className="text-sm text-slate-600">{product.rating.toFixed(1)}</span>
                    </div>
                    <p className="text-lg font-bold text-indigo-600">${product.price.toFixed(0)}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Featured Grid */}
      <section className="container mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Featured Products</h2>
        </div>
        <ProductGrid
          products={featuredProducts}
          isLoading={isLoading}
        />
      </section>

      {/* Brands Strip */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">Shop by Brand</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {['Apple', 'Samsung', 'Google', 'Xiaomi', 'OPPO', 'OnePlus'].map((brand) => (
            <Link
              key={brand}
              href={`/products?brand=${brand}`}
              className="rounded-lg border border-slate-200 bg-white px-8 py-4 text-lg font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-all"
            >
              {brand}
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 pb-12">
        <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-12 text-center text-white">
          <h2 className="text-3xl font-bold">Can't Find What You're Looking For?</h2>
          <p className="mt-4 text-lg text-indigo-100">
            Browse our full catalog of smartphones and accessories.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center rounded-lg bg-white px-8 py-3 font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors"
          >
            View All Products <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
