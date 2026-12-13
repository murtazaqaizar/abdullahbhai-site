import type { Metadata } from 'next';
import { GoldCartPage } from '@/components/gold/gold-cart-page';

export const metadata: Metadata = { title: 'Your cart | Abdullah Bhai & Sons' };

export default function CartPage() {
  return <GoldCartPage />;
}
