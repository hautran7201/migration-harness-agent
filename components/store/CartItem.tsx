'use client';

import React from 'react';
import Image from 'next/image';
import { Trash2, Minus, Plus } from 'lucide-react';
import { CartItem as CartItemType } from '@/types/order';
import { useCartStore } from '@/lib/stores/cart-store';
import Button from '@/components/ui/Button';

interface CartItemProps {
  item: CartItemType;
}

const CartItemComponent: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex items-center gap-4 border-b border-slate-200 py-4">
      {/* Image */}
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-50">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-contain p-2"
          sizes="96px"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-slate-900 truncate">{item.name}</h3>
        {item.color && (
          <p className="mt-1 text-sm text-slate-500">Color: {item.color}</p>
        )}
        <p className="mt-1 text-sm font-semibold text-indigo-600">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="rounded-lg border border-slate-300 p-1.5 hover:bg-slate-50"
          aria-label="Decrease quantity"
        >
          <Minus className="h-3 w-3" />
        </button>
        <span className="w-8 text-center font-medium">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="rounded-lg border border-slate-300 p-1.5 hover:bg-slate-50"
          aria-label="Increase quantity"
        >
          <Plus className="h-3 w-3" />
        </button>
      </div>

      {/* Price */}
      <div className="hidden sm:block w-24 text-right">
        <p className="font-semibold text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
        <p className="text-xs text-slate-500">${item.price.toFixed(2)} each</p>
      </div>

      {/* Remove */}
      <button
        onClick={() => removeItem(item.id)}
        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"
        aria-label={`Remove ${item.name} from cart`}
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
};

export default CartItemComponent;
