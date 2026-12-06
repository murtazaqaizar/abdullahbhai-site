'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Bookmark, MapPin, MessageCircle, Minus, Plus, ShieldCheck, ShoppingCart, Truck } from 'lucide-react';
import { BUSINESS, formatPkr, waLink } from '@/data/business';
import { Product } from '@/data/catalog';
import { useStore } from '@/context/store-context';
import { ProProductCard } from './pro-product-card';

export function ProPdpBuyBox({ product: p, deptName }: { product: Product; deptName: string }) {
  const {
    addToCart,
    toggleShortlist,
    isShortlisted,
    openPickupDrawer,
    recordRecentProduct,
    stickyBarVisible,
    setStickyBarVisible,
  } = useStore();

  const [qty, setQty] = useState(1);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const saved = isShortlisted(p.code);

  useEffect(() => {
    const id = requestAnimationFrame(() => recordRecentProduct(p.code));
    return () => cancelAnimationFrame(id);
  }, [p.code, recordRecentProduct]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const syncVisibility = () => {
      const top = el.getBoundingClientRect().top;
      setStickyBarVisible(top < 110);
    };
    const observer = new IntersectionObserver(syncVisibility, { threshold: [0, 1] });
    observer.observe(el);
    window.addEventListener('scroll', syncVisibility, { passive: true });
    window.addEventListener('resize', syncVisibility, { passive: true });
    const rafId = requestAnimationFrame(syncVisibility);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', syncVisibility);
      window.removeEventListener('resize', syncVisibility);
      setStickyBarVisible(false);
    };
  }, [setStickyBarVisible]);

  const stockBadge =
    p.stockStatus === 'in_stock'
      ? { label: 'In Stock — Ready to Dispatch', cls: 'bg-[#f0fdf4] text-[#15803d] border border-[#bbf7d0]' }
      : p.stockStatus === 'low_stock'
      ? { label: 'Low Stock at Counter', cls: 'bg-[#fef3c7] text-[#92400e] border border-[#fde68a]' }
      : { label: 'Currently Out of Stock', cls: 'bg-[#f1f5f9] text-[#475569] border border-[#cbd5e1]' };

  const waOrderMsg =
    p.mode === 'quote'
      ? `Assalam o Alaikum, I would like a bulk / trade quote for ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code}, Desired Qty: ${qty}).`
      : p.mode === 'oos'
      ? `Assalam o Alaikum, when will ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code}) be back in stock, or what alternative do you suggest?`
      : `Assalam o Alaikum, I would like to order ${qty}x ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code}) — Demo price ${formatPkr((p.pricePkr ?? 0) * qty)}.`;

  return (
    <>
      <div className="flex flex-col gap-5 rounded-xl border border-[#e2e7ed] bg-white p-6 sm:p-7">
        {/* Top Meta & Stock Status */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f1f5f9] pb-4 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/pro/brands/${p.brand.toLowerCase()}`}
              className="rounded bg-[#16202a] px-2.5 py-1 font-bold text-white hover:bg-[#d91419]"
            >
              {p.brand}
            </Link>
            <span className="font-[family-name:var(--font-mono)] font-medium text-[#607080]">
              Model: {p.model} · SKU: {p.code}
            </span>
          </div>
          <span className={`rounded-md px-2.5 py-1 font-semibold ${stockBadge.cls}`}>
            {stockBadge.label}
          </span>
        </div>

        {/* Product Title & Summary */}
        <div>
          <Link
            href={`/pro/departments/${p.departmentSlug}`}
            className="text-xs font-semibold tracking-wider text-[#d91419] uppercase hover:underline"
          >
            {deptName}
          </Link>
          <h1 className="mt-1.5 text-2xl font-bold leading-snug tracking-tight text-[#16202a] sm:text-3xl">
            {p.name}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#425263] sm:text-base">{p.summary}</p>
        </div>

        {/* Highlight Specs */}
        <div className="flex flex-wrap gap-2">
          {p.specs.map((s) => (
            <span
              key={s}
              className="rounded-md border border-[#e2e7ed] bg-[#f8fafc] px-3 py-1 text-xs font-medium text-[#16202a]"
            >
              {s}
            </span>
          ))}
        </div>

        {/* Dual-Mode Price Block */}
        <div className="border-y border-[#f1f5f9] py-4">
          {p.mode === 'quote' ? (
            <div className="rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] p-4">
              <div className="text-sm font-bold text-[#15803d]">Heavy Equipment / Bulk Quote Item</div>
              <p className="mt-1 text-xs leading-relaxed text-[#425263]">
                This item is quoted directly by our Serai Road desk so you receive current contractor pricing and freight options.
              </p>
            </div>
          ) : p.mode === 'oos' ? (
            <div>
              <div className="tabular text-3xl font-bold text-[#607080]">
                {formatPkr(p.pricePkr ?? 0)}
              </div>
              <div className="mt-1 text-xs text-[#607080]">
                Last demo price reference · Ask WhatsApp desk for next shipment or matching alternative.
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="tabular text-3xl font-bold text-[#16202a]">
                  {formatPkr(p.pricePkr ?? 0)}
                </span>
                {p.compareAtPkr ? (
                  <span className="tabular text-base text-[#607080] line-through">
                    {formatPkr(p.compareAtPkr)}
                  </span>
                ) : null}
                {p.mode === 'sale' && p.savePct ? (
                  <span className="rounded bg-[#d91419] px-2.5 py-0.5 text-xs font-bold text-white">
                    Save {p.savePct}%
                  </span>
                ) : null}
              </div>
              <div className="mt-1 text-xs text-[#607080]">
                Demo prototype price · No online card gateway required
              </div>
            </div>
          )}
        </div>

        {/* Quantity + Comfort-Scale Actions */}
        {p.mode === 'retail' || p.mode === 'sale' ? (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex h-11 items-center overflow-hidden rounded-md border border-[#cbd5e1] bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-full w-10 items-center justify-center bg-[#f8fafc] hover:bg-[#f1f5f9]"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="tabular min-w-[38px] text-center text-sm font-bold text-[#16202a]">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="inline-flex h-full w-10 items-center justify-center bg-[#f8fafc] hover:bg-[#f1f5f9]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(p.code, qty)}
                className="abs-btn inline-flex h-11 min-w-[180px] flex-1 items-center justify-center gap-2 rounded-md bg-[#d91419] px-5 text-sm font-bold text-white hover:bg-[#b00e12]"
              >
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                <span>Add to Cart</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={waLink(waOrderMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="abs-btn inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#15803d] px-4 text-sm font-bold text-white hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => toggleShortlist(p.code)}
                aria-pressed={saved}
                className={`abs-btn inline-flex h-11 items-center justify-center gap-2 rounded-md border px-4 text-sm font-semibold ${
                  saved
                    ? 'border-[#d91419] bg-[#d91419] text-white'
                    : 'border-[#cbd5e1] bg-[#f8fafc] text-[#16202a] hover:border-[#16202a]'
                }`}
              >
                <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
                <span>{saved ? 'Saved in Shortlist' : 'Save to Shortlist'}</span>
              </button>
            </div>
          </div>
        ) : p.mode === 'quote' ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 items-center overflow-hidden rounded-md border border-[#cbd5e1] bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quote quantity"
                  className="inline-flex h-full w-10 items-center justify-center bg-[#f8fafc]"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="tabular min-w-[38px] text-center text-sm font-bold text-[#16202a]">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quote quantity"
                  className="inline-flex h-full w-10 items-center justify-center bg-[#f8fafc]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <span className="text-sm font-medium text-[#425263]">Units requested for quotation</span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={waLink(waOrderMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="abs-btn inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#15803d] px-4 text-sm font-bold text-white hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Request Bulk Quote</span>
              </a>

              <button
                type="button"
                onClick={() => toggleShortlist(p.code)}
                aria-pressed={saved}
                className={`abs-btn inline-flex h-11 items-center justify-center gap-2 rounded-md border px-4 text-sm font-semibold ${
                  saved
                    ? 'border-[#d91419] bg-[#d91419] text-white'
                    : 'border-[#cbd5e1] bg-[#f8fafc] text-[#16202a] hover:border-[#16202a]'
                }`}
              >
                <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
                <span>{saved ? 'Saved in Shortlist' : 'Add to Shortlist'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={waLink(waOrderMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="abs-btn inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#15803d] px-4 text-sm font-bold text-white hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Ask Restock on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => toggleShortlist(p.code)}
              aria-pressed={saved}
              className={`abs-btn inline-flex h-11 items-center justify-center gap-2 rounded-md border px-4 text-sm font-semibold ${
                saved
                  ? 'border-[#d91419] bg-[#d91419] text-white'
                  : 'border-[#cbd5e1] bg-[#f8fafc] text-[#16202a] hover:border-[#16202a]'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
              <span>{saved ? 'Saved in Shortlist' : 'Save to Shortlist'}</span>
            </button>
          </div>
        )}

        <div ref={sentinelRef} className="h-px w-full" aria-hidden="true" />

        {/* Store Pickup & Payment Guarantees */}
        <div className="grid grid-cols-1 gap-3 rounded-lg border border-[#e2e7ed] bg-[#f8fafc] p-4 sm:grid-cols-2">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" aria-hidden="true" />
            <div>
              <div className="text-xs font-bold text-[#16202a]">Serai Road Shop Pickup</div>
              <div className="text-xs text-[#607080]">Shop #37-38, Bank Arcade</div>
              <button
                type="button"
                onClick={() => openPickupDrawer(p.code)}
                className="mt-1 text-xs font-bold text-[#d91419] underline underline-offset-2"
              >
                View Pickup Info →
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 text-xs text-[#425263]">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 shrink-0 text-[#d91419]" aria-hidden="true" />
              <span>Free delivery {formatPkr(BUSINESS.freeShippingThresholdPkr)}+</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#15803d]" aria-hidden="true" />
              <span>COD · Bank IBFT · Counter Cash</span>
            </div>
          </div>
        </div>
      </div>

      {/* Zero-Overlap Sticky Bottom Bar */}
      <div
        id="pro-pdp-sticky-bar"
        aria-hidden={!stickyBarVisible}
        className={`fixed right-0 bottom-0 left-0 z-[60] border-t border-[#d5dce4] bg-white/95 backdrop-blur-sm shadow-[0_-8px_24px_rgba(22,32,42,0.12)] transition-[transform,opacity] duration-200 [transition-timing-function:var(--ease-out)] ${
          stickyBarVisible
            ? 'visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible translate-y-full opacity-0'
        }`}
      >
        <div className="pro-wrap flex h-16 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={p.img}
              alt={p.alt}
              className="hidden h-11 w-11 shrink-0 rounded border border-[#d5dce4] object-cover sm:block"
            />
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-[#16202a]">{p.name}</div>
              <div className="truncate text-xs text-[#607080]">
                {p.brand} · {p.model} · {p.mode === 'quote' ? 'Bulk Quote' : formatPkr(p.pricePkr ?? 0)}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            {p.mode === 'retail' || p.mode === 'sale' ? (
              <>
                <div className="hidden items-center overflow-hidden rounded-md border border-[#cbd5e1] sm:inline-flex">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease sticky quantity"
                    className="inline-flex h-10 w-9 items-center justify-center bg-[#f8fafc]"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="tabular min-w-[30px] text-center text-sm font-bold">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase sticky quantity"
                    className="inline-flex h-10 w-9 items-center justify-center bg-[#f8fafc]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(p.code, qty)}
                  className="abs-btn inline-flex h-10 items-center gap-2 rounded-md bg-[#d91419] px-5 text-sm font-bold text-white hover:bg-[#b00e12]"
                >
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  <span>Add to Cart</span>
                </button>
              </>
            ) : (
              <a
                href={waLink(waOrderMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="abs-btn inline-flex h-10 items-center gap-2 rounded-md bg-[#15803d] px-5 text-sm font-bold text-white hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{p.mode === 'quote' ? 'Request Quote' : 'Ask on WhatsApp'}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export function ProRecentlyViewed({ currentCode }: { currentCode: string }) {
  const { recentProducts } = useStore();
  const others = recentProducts.filter((p) => p.code !== currentCode).slice(0, 4);

  if (others.length === 0) return null;

  return (
    <section className="border-t border-[#e2e7ed] bg-[#f6f7f9] py-8">
      <div className="pro-wrap">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="text-xl font-bold text-[#16202a]">Recently Viewed Tools</h2>
          <span className="text-xs text-[#607080]">Your browsing session</span>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((p) => (
            <ProProductCard key={p.code} product={p} view="grid" />
          ))}
        </div>
      </div>
    </section>
  );
}
