'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { Product } from '@/data/catalog';
import { useStore } from '@/context/store-context';
import { ProProductCard } from './pro-product-card';

export function ProTabbedShelf({
  saleProducts,
  quoteProducts,
}: {
  saleProducts: Product[];
  quoteProducts: Product[];
}) {
  const [tab, setTab] = useState<'sale' | 'quote'>('sale');
  const activeList = tab === 'sale' ? saleProducts : quoteProducts;

  return (
    <section className="py-8" aria-labelledby="pro-tabbed-shelf-heading">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="pro-tabbed-shelf-heading" className="text-xl font-bold tracking-tight text-[#16202a] sm:text-2xl">
            {tab === 'sale' ? 'Clearance Deals & Markdowns' : 'Heavy Machinery & Bulk Quotes'}
          </h2>
          <p className="mt-1 text-sm text-[#607080]">
            {tab === 'sale'
              ? 'Workshop tools currently on counter markdown for Cash on Delivery and IBFT.'
              : 'Commercial machines and contractors orders priced fast via WhatsApp.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg border border-[#d5dce4] bg-white p-1" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'sale'}
              onClick={() => setTab('sale')}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                tab === 'sale' ? 'bg-[#d91419] text-white' : 'text-[#425263] hover:text-[#16202a]'
              }`}
            >
              On Sale Deals ({saleProducts.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'quote'}
              onClick={() => setTab('quote')}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                tab === 'quote' ? 'bg-[#15803d] text-white' : 'text-[#425263] hover:text-[#16202a]'
              }`}
            >
              Heavy / Quote-Only ({quoteProducts.length})
            </button>
          </div>

          <Link
            href={tab === 'sale' ? '/pro/shop?availability=sale' : '/pro/shop?availability=quote'}
            className="text-sm font-semibold text-[#d91419] hover:underline"
          >
            View All →
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {activeList.slice(0, 4).map((p) => (
          <ProProductCard key={p.code} product={p} view="grid" />
        ))}
      </div>
    </section>
  );
}

export function ProPickupBarButton() {
  const { openPickupDrawer } = useStore();
  return (
    <button
      type="button"
      onClick={() => openPickupDrawer()}
      className="abs-btn inline-flex h-11 items-center gap-2 rounded-md border border-[#cbd5e1] bg-white px-5 text-sm font-semibold text-[#16202a] hover:border-[#16202a]"
    >
      <MapPin className="h-4 w-4 text-[#15803d]" aria-hidden="true" />
      <span>Check Pickup Instructions</span>
    </button>
  );
}
