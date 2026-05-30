'use client';

import React from 'react';
import { ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useCartStore } from '@/lib/stores/cart-store';
import CheckoutForm from '@/components/store/CheckoutForm';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Button from '@/components/ui/Button';

const CheckoutPage: React.FC = () => {
  const { items } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Breadcrumb items={[{ label: 'Checkout' }]} />
        <div className="flex flex-col items-center justify-center py-16">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
            <ShoppingBag className="h-10 w-10 text-slate-400" />
          </div>
          <h2 className="text-xl font-semibold text-slate-900">Your cart is empty</h2>
          <p className="mt-2 text-slate-600">Add some items before checking out.</p>
          <Link href="/products">
            <Button variant="primary" className="mt-6">
              Browse Products
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Checkout' }]} />
      <h1 className="mt-4 mb-8 text-2xl font-bold text-slate-900">Checkout</h1>
      <CheckoutForm />
    </div>
  );
};

export default CheckoutPage;
