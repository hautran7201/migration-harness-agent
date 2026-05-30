'use client';

import React from 'react';
import Image from 'next/image';
import { Order, OrderStatus } from '@/types/order';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import { STATUS_COLORS } from '@/lib/constants';

const statusLabels: Record<OrderStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

interface OrderSummaryProps {
  order: Order;
  showDetails?: boolean;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ order, showDetails = false }) => {
  const statusIndex = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'].indexOf(order.status);

  return (
    <Card className="mb-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 mb-4">
        <div>
          <p className="text-sm text-slate-500">Order #{order.id}</p>
          <p className="text-xs text-slate-400">
            Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
        <Badge variant={order.status === 'cancelled' ? 'error' : order.status === 'delivered' ? 'success' : 'default'}>
          {statusLabels[order.status]}
        </Badge>
      </div>

      {/* Items */}
      <div className="space-y-3">
        {order.items.map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-50">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-contain p-1"
                sizes="64px"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">{item.name}</p>
              {item.color && <p className="text-xs text-slate-500">Color: {item.color}</p>}
              <p className="text-sm text-slate-600">Qty: {item.quantity}</p>
            </div>
            <p className="text-sm font-medium text-slate-900">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      {/* Status Tracker */}
      {showDetails && order.status !== 'cancelled' && (
        <div className="mt-6">
          <div className="flex items-center justify-between">
            {['confirmed', 'processing', 'shipped', 'delivered'].map((status, index) => (
              <React.Fragment key={status}>
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                      index <= statusIndex
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-200 text-slate-400'
                    }`}
                  >
                    {index < statusIndex ? '✓' : index + 1}
                  </div>
                  <span className="mt-1 text-xs text-slate-500 capitalize">{status}</span>
                </div>
                {index < 3 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 ${
                      index < statusIndex ? 'bg-indigo-600' : 'bg-slate-200'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Summary line */}
      {!showDetails && (
        <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
          <p className="text-sm text-slate-500">{order.items.length} item(s)</p>
          <p className="font-bold text-slate-900">${order.total.toFixed(2)}</p>
        </div>
      )}
    </Card>
  );
};

export default OrderSummary;
