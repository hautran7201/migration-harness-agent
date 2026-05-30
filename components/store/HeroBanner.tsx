'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Product } from '@/types/product';

interface HeroBannerProps {
  featuredProduct?: Product;
}

const HeroBanner: React.FC<HeroBannerProps> = ({ featuredProduct }) => {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-slate-900">
      <div className="relative z-10 px-8 py-12 md:py-20 lg:px-16">
        <div className="max-w-xl">
          <span className="inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white backdrop-blur-sm">
            {featuredProduct?.brand || 'Featured'}
          </span>
          <h1 className="mt-4 text-3xl font-bold text-white md:text-5xl">
            {featuredProduct?.name || 'Discover Your Next Phone'}
          </h1>
          <p className="mt-4 text-lg text-indigo-100">
            {featuredProduct
              ? featuredProduct.description.slice(0, 120) + '...'
              : 'Explore the latest smartphones from top brands with unbeatable deals and offers.'}
          </p>
          <div className="mt-6 flex items-center gap-4">
            {featuredProduct && (
              <span className="text-3xl font-bold text-white">
                ${featuredProduct.price.toFixed(0)}
                {featuredProduct.originalPrice && (
                  <span className="ml-2 text-lg text-indigo-300 line-through">
                    ${featuredProduct.originalPrice.toFixed(0)}
                  </span>
                )}
              </span>
            )}
          </div>
          <div className="mt-8 flex gap-4">
            <Link href="/products">
              <Button size="lg" className="bg-white text-indigo-700 hover:bg-indigo-50">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            {featuredProduct && (
              <Link href={`/products/${featuredProduct.slug}`}>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                  Learn More
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>
    </div>
  );
};

export default HeroBanner;
