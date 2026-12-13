'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin, ShoppingCart } from 'lucide-react';
import { formatPkr } from '@/data/business';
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
            className="text-sm font-bold text-[#0b1f3a] hover:underline hover:decoration-[#f5b301] hover:decoration-2 hover:underline-offset-4"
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

/** Hero plate: one real flagship product with its price and a direct Add to cart (ported from Pro's hero, without the slider). */
export function GoldHeroProduct({ product: p }: { product: Product }) {
  const { addToCart } = useStore();
  const buyable = p.mode === 'retail' || p.mode === 'sale';
  return (
    <div className="w-full max-w-[340px] overflow-hidden rounded-2xl bg-white text-[#0b1f3a] shadow-[0_24px_48px_rgba(0,0,0,0.35)]">
      <Link href={`/products/${p.slug}`} className="block aspect-[4/3] overflow-hidden bg-[#f8fafc]">
        <img src={p.img} alt={p.alt} className="gold-card-img h-full w-full object-cover" />
      </Link>
      <div className="p-5">
        <div className="flex items-center justify-between text-xs">
          <span className="rounded bg-[#0b1f3a] px-2 py-0.5 font-bold text-[#f5b301]">{p.brand}</span>
          <span className="font-[family-name:var(--font-mono)] text-[#475569]">{p.model}</span>
        </div>
        <Link href={`/products/${p.slug}`} className="mt-2 block text-base leading-snug font-extrabold hover:underline hover:decoration-[#f5b301] hover:decoration-2 hover:underline-offset-4">
          {p.name}
        </Link>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="tabular text-2xl font-extrabold">{p.pricePkr ? formatPkr(p.pricePkr) : 'Price on request'}</span>
          {p.compareAtPkr ? (
            <span className="tabular text-sm text-[#64748b] line-through">{formatPkr(p.compareAtPkr)}</span>
          ) : null}
        </div>
        {buyable ? (
          <button
            type="button"
            onClick={() => addToCart(p.code, 1)}
            className="abs-btn mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#f5b301] text-sm font-extrabold hover:bg-[#e0a200]"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            <span>Add to cart</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
