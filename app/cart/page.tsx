'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/lib/stores/cart-store';
import CartItemComponent from '@/components/store/CartItem';
import CartSummary from '@/components/store/CartSummary';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Button from '@/components/ui/Button';

const CartPage: React.FC = () => {
  const { items } = useCartStore();

  return (
    <div className="container mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Cart' }]} />

      <h1 className="mt-4 text-2xl font-bold text-slate-900">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
            <ShoppingBag className="h-10 w-10 text-slate-400" />
          </div>
          <h2 className="text-xl font-semibold text-slate-900">Your cart is empty</h2>
          <p className="mt-2 text-slate-600">Looks like you haven't added anything yet.</p>
          <Link href="/products">
            <Button variant="primary" className="mt-6">
              Continue Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <p className="text-sm text-slate-600">{items.length} item(s)</p>
                <Link
                  href="/products"
                  className="text-sm text-indigo-600 hover:text-indigo-700"
                >
                  Continue Shopping
                </Link>
              </div>
              {items.map((item) => (
                <CartItemComponent key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Summary */}
          <div>
            <CartSummary />
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
