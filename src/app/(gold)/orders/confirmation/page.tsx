import type { Metadata } from 'next';
import { Suspense } from 'react';
import { GoldOrderConfirmation } from '@/components/gold/gold-order-view';

export const metadata: Metadata = { title: 'Order received | Abdullah Bhai & Sons', robots: { index: false } };

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<section className="gold-wrap min-h-[50vh] py-16" aria-busy="true" />}>
      <GoldOrderConfirmation />
    </Suspense>
  );
}
