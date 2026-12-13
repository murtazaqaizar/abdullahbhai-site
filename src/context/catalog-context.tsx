'use client';

import { createContext, useContext } from 'react';
import type { Product } from '@/data/catalog';

const CatalogContext = createContext<Product[] | null>(null);

/** The live catalogue, fetched once on the server in the root layout. */
export function CatalogProvider({ products, children }: { products: Product[]; children: React.ReactNode }) {
  return <CatalogContext.Provider value={products}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): Product[] {
  const value = useContext(CatalogContext);
  if (!value) throw new Error('useCatalog must be used inside CatalogProvider');
  return value;
}
