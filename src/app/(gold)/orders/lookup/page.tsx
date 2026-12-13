import type { Metadata } from 'next';
import { GoldOrderLookup } from '@/components/gold/gold-order-view';

export const metadata: Metadata = {
  title: 'Track an order | Abdullah Bhai & Sons',
  description: 'Check the status of your Abdullah Bhai & Sons order with your order number and phone.',
};

export default function OrderLookupPage() {
  return <GoldOrderLookup />;
}
