import { NextRequest, NextResponse } from 'next/server';
import ordersData from '@/data/orders.json';
import { Order } from '@/types/order';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  if (!userId) {
    return NextResponse.json(
      { error: 'userId is required' },
      { status: 400 }
    );
  }

  const userOrders = (ordersData as Order[])
    .filter((o) => o.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return NextResponse.json(userOrders);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { userId, items, shippingAddress, paymentMethod } = body;

  if (!items || !shippingAddress || !paymentMethod) {
    return NextResponse.json(
      { success: false, error: 'Missing required fields' },
      { status: 400 }
    );
  }

  const subtotal = items.reduce(
    (sum: number, item: { price: number; quantity: number }) =>
      sum + item.price * item.quantity,
    0
  );
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const total = subtotal + tax + shipping;

  const newOrder: Order = {
    id: `ORD-${Date.now()}`,
    userId: userId || 'guest',
    items,
    shippingAddress,
    paymentMethod,
    subtotal,
    tax,
    shipping,
    total,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(
      Date.now() + 5 * 24 * 60 * 60 * 1000
    ).toISOString(),
  };

  // Note: In a real app, we'd persist this
  return NextResponse.json({ success: true, order: newOrder });
}
