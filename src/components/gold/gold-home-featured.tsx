'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { Product } from '@/data/catalog';
import { useStore } from '@/context/store-context';
import { GoldProductCard } from './gold-product-card';

export function GoldFeaturedSection({
  featuredProducts,
  saleProducts,
  quoteProducts,
}: {
  featuredProducts: Product[];
  saleProducts: Product[];
  quoteProducts: Product[];
}) {
  const [tab, setTab] = useState<'featured' | 'sale' | 'quote'>('featured');

  const activeList =
    tab === 'featured'
      ? featuredProducts
      : tab === 'sale'
      ? saleProducts
      : quoteProducts;

  return (
    <section className="py-10 sm:py-12" aria-labelledby="gold-featured-heading">
      <div className="gold-wrap">
        {/* Centered Lined Heading Matching Reference */}
        <div className="mb-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#e2e8f0]" aria-hidden="true" />
          <h2
            id="gold-featured-heading"
            className="gold-display text-center text-2xl font-extrabold tracking-wide text-[#0b1f3a] uppercase sm:text-3xl"
          >
            Featured Products
          </h2>
          <div className="h-px flex-1 bg-[#e2e8f0]" aria-hidden="true" />
        </div>

        {/* Clean Interactive Switcher Tabs */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-1" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'featured'}
              onClick={() => setTab('featured')}
              className={`rounded-md px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                tab === 'featured' ? 'bg-[#0b1f3a] text-[#f5b301]' : 'text-[#475569] hover:text-[#0b1f3a]'
              }`}
            >
              Featured Tools ({featuredProducts.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'sale'}
              onClick={() => setTab('sale')}
              className={`rounded-md px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                tab === 'sale' ? 'bg-[#f5b301] text-[#0b1f3a]' : 'text-[#475569] hover:text-[#0b1f3a]'
              }`}
            >
              On Sale Deals ({saleProducts.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'quote'}
              onClick={() => setTab('quote')}
              className={`rounded-md px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                tab === 'quote' ? 'bg-[#15803d] text-white' : 'text-[#475569] hover:text-[#0b1f3a]'
              }`}
            >
              Heavy / Quote-Only ({quoteProducts.length})
            </button>
          </div>

          <Link
            href={
              tab === 'sale'
                ? '/shop?availability=sale'
                : tab === 'quote'
                ? '/shop?availability=quote'
                : '/shop'
            }
            className="text-sm font-bold text-[#0b1f3a] hover:text-[#b47f00]"
          >
            View All Catalog →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {activeList.slice(0, tab === 'featured' ? 8 : 4).map((p) => (
            <GoldProductCard key={p.code} product={p} view="grid" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function GoldPickupTrigger() {
  const { openPickupDrawer } = useStore();
  return (
    <button
      type="button"
      onClick={() => openPickupDrawer()}
      className="abs-btn inline-flex h-11 items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20"
    >
      <MapPin className="h-4 w-4 text-[#f5b301]" aria-hidden="true" />
      <span>Counter Pickup Info</span>
    </button>
  );
}
