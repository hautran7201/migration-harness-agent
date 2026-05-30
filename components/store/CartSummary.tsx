'use client';

import React from 'react';
import { useCartStore } from '@/lib/stores/cart-store';
import Button from '@/components/ui/Button';

interface CartSummaryProps {
  onCheckout?: () => void;
  showCheckoutButton?: boolean;
}

const CartSummary: React.FC<CartSummaryProps> = ({
  onCheckout,
  showCheckoutButton = true,
}) => {
  const items = useCartStore((state) => state.items);
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const total = subtotal + tax + shipping;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
      <div className="mt-4 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Subtotal</span>
          <span className="font-medium text-slate-900">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Estimated Tax</span>
          <span className="font-medium text-slate-900">${tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Shipping</span>
          <span className="font-medium text-slate-900">
            {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
          </span>
        </div>
        {shipping > 0 && (
          <p className="text-xs text-slate-500">Free shipping on orders over $50</p>
        )}
        <div className="border-t border-slate-200 pt-3">
          <div className="flex justify-between">
            <span className="font-semibold text-slate-900">Total</span>
            <span className="text-xl font-bold text-indigo-600">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
      {showCheckoutButton && (
        <Button
          variant="primary"
          size="lg"
          className="mt-6 w-full"
          onClick={onCheckout}
          disabled={items.length === 0}
        >
          Proceed to Checkout
        </Button>
      )}
    </div>
  );
};

export default CartSummary;
