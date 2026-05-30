'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package } from 'lucide-react';
import { Order } from '@/types/order';
import { useAuthStore } from '@/lib/stores/auth-store';
import OrderSummary from '@/components/store/OrderSummary';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Button from '@/components/ui/Button';
import Skeleton from '@/components/ui/Skeleton';

const OrdersPage: React.FC = () => {
  const { user, isAuthenticated } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) {
        setIsLoading(false);
        return;
      }
      try {
        const res = await fetch(`/api/orders?userId=${user.id}`);
        const data = await res.json();
        setOrders(data);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
          <Package className="h-10 w-10 text-slate-400" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Login to View Orders</h1>
        <p className="mt-2 text-slate-600">You need to be logged in to see your order history.</p>
        <Link href="/login">
          <Button variant="primary" className="mt-6">
            Login
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Orders' }]} />
      <h1 className="mt-4 text-2xl font-bold text-slate-900">My Orders</h1>

      {isLoading ? (
        <div className="mt-6 space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-lg border border-slate-200 p-4">
              <Skeleton variant="text" className="w-1/4 mb-2" />
              <Skeleton variant="text" className="w-1/2" />
              <Skeleton variant="text" className="w-1/3 mt-2" />
            </div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
            <Package className="h-10 w-10 text-slate-400" />
          </div>
          <h2 className="text-xl font-semibold text-slate-900">No orders yet</h2>
          <p className="mt-2 text-slate-600">You haven't placed any orders.</p>
          <Link href="/products">
            <Button variant="primary" className="mt-6">
              Start Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <div className="mt-6">
          {orders.map((order) => (
            <OrderSummary key={order.id} order={order} showDetails />
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
