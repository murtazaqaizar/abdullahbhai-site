import type { Metadata } from 'next';
import { GoldCheckout } from '@/components/gold/gold-checkout';

export const metadata: Metadata = { title: 'Checkout | Abdullah Bhai & Sons', robots: { index: false } };

export default function CheckoutPage() {
  return <GoldCheckout />;
}
