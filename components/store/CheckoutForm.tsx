'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCartStore } from '@/lib/stores/cart-store';
import { useAuthStore } from '@/lib/stores/auth-store';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import CartSummary from '@/components/store/CartSummary';

const shippingSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone is required'),
  street: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  postalCode: z.string().min(5, 'Postal code is required'),
  country: z.string().min(2, 'Country is required'),
});

const paymentSchema = z.object({
  cardNumber: z.string().min(16, 'Card number must be 16 digits').max(19),
  expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/([0-9]{2})$/, 'Use MM/YY format'),
  cvv: z.string().min(3, 'CVV is required').max(4),
  cardName: z.string().min(2, 'Name on card is required'),
});

type ShippingData = z.infer<typeof shippingSchema>;
type PaymentData = z.infer<typeof paymentSchema>;

const CheckoutForm: React.FC = () => {
  const router = useRouter();
  const { items, getSubtotal, clearCart } = useCartStore();
  const { isAuthenticated, user } = useAuthStore();
  const [step, setStep] = useState(0);
  const [isPlacing, setIsPlacing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shippingForm = useForm<ShippingData>({
    resolver: zodResolver(shippingSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      street: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'United States',
    },
  });

  const paymentForm = useForm<PaymentData>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardName: user?.name || '',
    },
  });

  const handlePlaceOrder = async () => {
    setIsPlacing(true);
    const shippingData = shippingForm.getValues();
    const paymentData = paymentForm.getValues();

    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    clearCart();
    setIsPlacing(false);
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <svg className="h-8 w-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Order Placed Successfully!</h2>
        <p className="mt-2 text-slate-600">Thank you for your purchase.</p>
        <Button className="mt-6" onClick={() => router.push('/orders')}>
          View Orders
        </Button>
        <Button variant="outline" className="mt-4 ml-4" onClick={() => router.push('/')}>
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {/* Form Section */}
      <div className="lg:col-span-2 space-y-8">
        {/* Step 1: Shipping */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
              {step > 0 ? '✓' : '1'}
            </span>
            <h2 className="text-xl font-bold text-slate-900">Shipping Information</h2>
          </div>

          {step === 0 ? (
            <form onSubmit={shippingForm.handleSubmit(() => setStep(1))} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="Full Name" {...shippingForm.register('name')} error={shippingForm.formState.errors.name?.message} />
                <Input label="Email" type="email" {...shippingForm.register('email')} error={shippingForm.formState.errors.email?.message} />
              </div>
              <Input label="Phone" {...shippingForm.register('phone')} error={shippingForm.formState.errors.phone?.message} />
              <Input label="Street Address" {...shippingForm.register('street')} error={shippingForm.formState.errors.street?.message} />
              <div className="grid gap-4 md:grid-cols-3">
                <Input label="City" {...shippingForm.register('city')} error={shippingForm.formState.errors.city?.message} />
                <Input label="State" {...shippingForm.register('state')} error={shippingForm.formState.errors.state?.message} />
                <Input label="Postal Code" {...shippingForm.register('postalCode')} error={shippingForm.formState.errors.postalCode?.message} />
              </div>
              <Input label="Country" {...shippingForm.register('country')} error={shippingForm.formState.errors.country?.message} />
              <div className="flex justify-end">
                <Button type="submit">Continue to Payment</Button>
              </div>
            </form>
          ) : (
            <div className="text-sm text-slate-600">
              <p><strong>{shippingForm.getValues('name')}</strong></p>
              <p>{shippingForm.getValues('street')}</p>
              <p>{shippingForm.getValues('city')}, {shippingForm.getValues('state')} {shippingForm.getValues('postalCode')}</p>
              <button onClick={() => setStep(0)} className="mt-2 text-indigo-600 hover:underline">Edit</button>
            </div>
          )}
        </Card>

        {/* Step 2: Payment */}
        {step >= 1 && (
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                {step > 1 ? '✓' : '2'}
              </span>
              <h2 className="text-xl font-bold text-slate-900">Payment Method</h2>
            </div>

            {step === 1 ? (
              <form onSubmit={paymentForm.handleSubmit(() => setStep(2))} className="space-y-4">
                <Input label="Name on Card" {...paymentForm.register('cardName')} error={paymentForm.formState.errors.cardName?.message} />
                <Input label="Card Number" placeholder="4242 4242 4242 4242" {...paymentForm.register('cardNumber')} error={paymentForm.formState.errors.cardNumber?.message} />
                <div className="grid gap-4 md:grid-cols-2">
                  <Input label="Expiry Date (MM/YY)" placeholder="MM/YY" {...paymentForm.register('expiryDate')} error={paymentForm.formState.errors.expiryDate?.message} />
                  <Input label="CVV" type="password" {...paymentForm.register('cvv')} error={paymentForm.formState.errors.cvv?.message} />
                </div>
                <p className="text-xs text-slate-400">This is a mock form. No real payment will be processed.</p>
                <div className="flex justify-between">
                  <Button variant="ghost" onClick={() => setStep(0)}>Back</Button>
                  <Button type="submit">Review Order</Button>
                </div>
              </form>
            ) : (
              <div className="text-sm text-slate-600">
                <p>Card ending in {paymentForm.getValues('cardNumber').slice(-4)}</p>
                <p>Expires {paymentForm.getValues('expiryDate')}</p>
                <button onClick={() => setStep(1)} className="mt-2 text-indigo-600 hover:underline">Edit</button>
              </div>
            )}
          </Card>
        )}

        {/* Step 3: Review */}
        {step === 2 && (
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">3</span>
              <h2 className="text-xl font-bold text-slate-900">Review & Place Order</h2>
            </div>

            <div className="space-y-4 mb-6">
              <h3 className="font-semibold text-slate-900">Items</h3>
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.name} x {item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between">
              <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={handlePlaceOrder} isLoading={isPlacing}>
                Place Order - ${(getSubtotal() + Math.round(getSubtotal() * 0.08 * 100) / 100 + (getSubtotal() >= 50 ? 0 : 5.99)).toFixed(2)}
              </Button>
            </div>
          </Card>
        )}
      </div>

      {/* Order Summary Sidebar */}
      <div>
        <CartSummary showCheckoutButton={false} />
        <div className="mt-4 text-sm text-slate-500">
          {!isAuthenticated && (
            <p className="text-center">
              Already have an account? <a href="/login" className="text-indigo-600 hover:underline">Login</a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;
