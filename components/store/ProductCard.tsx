'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/types/product';
import { useCartStore } from '@/lib/stores/cart-store';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Rating from '@/components/ui/Rating';
import Button from '@/components/ui/Button';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      image: product.images[0] || '/placeholder.png',
      price: product.price,
      quantity: 1,
      color: product.colors[0],
    });
  };

  return (
    <Link href={`/products/${product.slug}`}>
      <Card variant="interactive" className="group flex h-full flex-col">
        {/* Image */}
        <div className="relative mb-4 aspect-square overflow-hidden rounded-lg bg-slate-50">
          <Image
            src={product.images[0] || '/placeholder.png'}
            alt={product.name}
            fill
            className="object-contain p-4 transition-transform group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {product.discountPercentage && (
            <Badge variant="sale" size="sm" className="absolute left-2 top-2">
              -{product.discountPercentage}%
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col">
          <div className="mb-1">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              {product.brand}
            </span>
          </div>
          <h3 className="mb-1 font-semibold text-slate-900 line-clamp-2">
            {product.name}
          </h3>

          <Rating rating={product.rating} showNumber={true} size="sm" />

          <div className="mt-auto flex items-center justify-between pt-3">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-indigo-600">
                ${product.price.toFixed(0)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-slate-400 line-through">
                  ${product.originalPrice.toFixed(0)}
                </span>
              )}
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={handleAddToCart}
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingCart className="mr-1 h-4 w-4" />
              Add
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default ProductCard;
