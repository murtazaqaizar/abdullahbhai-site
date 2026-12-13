import { cache } from 'react';
import type { Product } from '@/data/catalog';

/**
 * Talks to the inventory software (abs-inventory-connected) on the server only.
 * The key in STOREFRONT_API_KEY never reaches the browser.
 */
export function inventoryFetch(path: string, init?: RequestInit) {
  const base = process.env.INVENTORY_API_URL;
  const key = process.env.STOREFRONT_API_KEY;
  if (!base || !key) throw new Error('INVENTORY_API_URL and STOREFRONT_API_KEY must be set in .env');
  return fetch(new URL(path, base), {
    ...init,
    cache: 'no-store',
    headers: { 'content-type': 'application/json', 'x-storefront-key': key, ...init?.headers },
  });
}

/** Everything live on the website, as the inventory software has it right now. One call per request. */
export const getCatalog = cache(async (): Promise<Product[]> => {
  const res = await inventoryFetch('/api/storefront/catalog');
  if (!res.ok) throw new Error(`Inventory catalogue unavailable (HTTP ${res.status}).`);
  const data = (await res.json()) as { products: Product[] };
  return data.products;
});
