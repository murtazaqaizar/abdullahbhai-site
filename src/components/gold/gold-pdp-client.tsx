'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Bookmark, MapPin, MessageCircle, Minus, Plus, ShieldCheck, ShoppingCart, Truck } from 'lucide-react';
import { BUSINESS, formatPkr, waLink } from '@/data/business';
import { Product } from '@/data/catalog';
import { useStore } from '@/context/store-context';
import { GoldProductCard } from './gold-product-card';

export function GoldPdpBuyBox({ product: p, deptName }: { product: Product; deptName: string }) {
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
      <div className="flex flex-col gap-5 rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-sm sm:p-7">
        {/* Brand, Model & Stock Status */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f1f5f9] pb-4 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/brands/${p.brand.toLowerCase()}`}
              className="rounded bg-[#0b1f3a] px-2.5 py-1 font-extrabold text-[#f5b301] hover:bg-[#152d4e]"
            >
              {p.brand}
            </Link>
            <span className="font-[family-name:var(--font-mono)] font-medium text-[#64748b]">
              Model: {p.model} · SKU: {p.code}
            </span>
          </div>
          <span className={`rounded-md px-2.5 py-1 font-bold ${stockBadge.cls}`}>
            {stockBadge.label}
          </span>
        </div>

        {/* Product Title & Summary */}
        <div>
          <Link
            href={`/departments/${p.departmentSlug}`}
            className="text-xs font-extrabold tracking-wider text-[#8a6100] uppercase hover:underline"
          >
            {deptName}
          </Link>
          <h1 className="gold-display mt-1 text-3xl font-extrabold tracking-wide text-[#0b1f3a] uppercase sm:text-4xl">
            {p.name}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">{p.summary}</p>
        </div>

        {/* Highlight Specs */}
        <div className="flex flex-wrap gap-2">
          {p.specs.map((s) => (
            <span
              key={s}
              className="rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1 text-xs font-semibold text-[#0b1f3a]"
            >
              {s}
            </span>
          ))}
        </div>

        {/* Dual-Mode Price Block */}
        <div className="border-y border-[#f1f5f9] py-4">
          {p.mode === 'quote' ? (
            <div className="rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] p-4">
              <div className="text-sm font-extrabold text-[#15803d]">Heavy Equipment / Bulk Quote Item</div>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                Quoted directly by our Bank Arcade, Serai Road desk so you receive current commercial pricing and freight rates.
              </p>
            </div>
          ) : p.mode === 'oos' ? (
            <div>
              <div className="tabular text-3xl font-extrabold text-[#64748b]">
                {formatPkr(p.pricePkr ?? 0)}
              </div>
              <div className="mt-1 text-xs text-[#64748b]">
                Last demo price reference · Ask WhatsApp desk for next shipment or matching alternative.
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="tabular text-3xl font-extrabold text-[#0b1f3a]">
                  {formatPkr(p.pricePkr ?? 0)}
                </span>
                {p.compareAtPkr ? (
                  <span className="tabular text-base text-[#64748b] line-through">
                    {formatPkr(p.compareAtPkr)}
                  </span>
                ) : null}
                {p.mode === 'sale' && p.savePct ? (
                  <span className="rounded bg-[#d91419] px-2.5 py-0.5 text-xs font-bold text-white">
                    Save {p.savePct}%
                  </span>
                ) : null}
              </div>
              <div className="mt-1 text-xs text-[#64748b]">
                Demo prototype price · Zero online card gateway fees
              </div>
            </div>
          )}
        </div>

        {/* Quantity + Dual-Mode CTAs */}
        {p.mode === 'retail' || p.mode === 'sale' ? (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex h-11 items-center overflow-hidden rounded-lg border border-[#cbd5e1] bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-full w-10 items-center justify-center bg-[#f8fafc] hover:bg-[#f1f5f9]"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="tabular min-w-[38px] text-center text-sm font-bold text-[#0b1f3a]">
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
                className="abs-btn inline-flex h-11 min-w-[180px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#f5b301] px-5 text-sm font-extrabold text-[#0b1f3a] hover:bg-[#e0a200]"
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
                className="abs-btn inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#15803d] px-4 text-sm font-bold text-white hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => toggleShortlist(p.code)}
                aria-pressed={saved}
                className={`abs-btn inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-bold ${
                  saved
                    ? 'border-[#0b1f3a] bg-[#0b1f3a] text-[#f5b301]'
                    : 'border-[#cbd5e1] bg-[#f8fafc] text-[#0b1f3a] hover:border-[#0b1f3a]'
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
              <div className="inline-flex h-11 items-center overflow-hidden rounded-lg border border-[#cbd5e1] bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quote quantity"
                  className="inline-flex h-full w-10 items-center justify-center bg-[#f8fafc]"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="tabular min-w-[38px] text-center text-sm font-bold text-[#0b1f3a]">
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
              <span className="text-sm font-medium text-[#475569]">Units requested for quotation</span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={waLink(waOrderMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="abs-btn inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#15803d] px-4 text-sm font-bold text-white hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Request Bulk Quote</span>
              </a>

              <button
                type="button"
                onClick={() => toggleShortlist(p.code)}
                aria-pressed={saved}
                className={`abs-btn inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-bold ${
                  saved
                    ? 'border-[#0b1f3a] bg-[#0b1f3a] text-[#f5b301]'
                    : 'border-[#cbd5e1] bg-[#f8fafc] text-[#0b1f3a] hover:border-[#0b1f3a]'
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
              className="abs-btn inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#15803d] px-4 text-sm font-bold text-white hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Ask Restock on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => toggleShortlist(p.code)}
              aria-pressed={saved}
              className={`abs-btn inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-bold ${
                saved
                  ? 'border-[#0b1f3a] bg-[#0b1f3a] text-[#f5b301]'
                  : 'border-[#cbd5e1] bg-[#f8fafc] text-[#0b1f3a] hover:border-[#0b1f3a]'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
              <span>{saved ? 'Saved in Shortlist' : 'Save to Shortlist'}</span>
            </button>
          </div>
        )}

        <div ref={sentinelRef} className="h-px w-full" aria-hidden="true" />

        {/* Store Pickup & Payment Guarantees */}
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 sm:grid-cols-2">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b47f00]" aria-hidden="true" />
            <div>
              <div className="text-xs font-extrabold text-[#0b1f3a]">Serai Road Shop Pickup</div>
              <div className="text-xs text-[#64748b]">Shop #37-38, Bank Arcade</div>
              <button
                type="button"
                onClick={() => openPickupDrawer(p.code)}
                className="mt-1 text-xs font-extrabold text-[#0b1f3a] underline underline-offset-2 hover:underline hover:decoration-[#f5b301] hover:decoration-2 hover:underline-offset-4"
              >
                View Pickup Info →
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 text-xs text-[#475569]">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 shrink-0 text-[#0b1f3a]" aria-hidden="true" />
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
        id="gold-pdp-sticky-bar"
        aria-hidden={!stickyBarVisible}
        className={`fixed right-0 bottom-0 left-0 z-[60] border-t border-[#e2e8f0] bg-white/95 backdrop-blur-sm shadow-[0_-8px_24px_rgba(11,31,58,0.12)] transition-[transform,opacity] duration-200 [transition-timing-function:var(--ease-out)] ${
          stickyBarVisible
            ? 'visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible translate-y-full opacity-0'
        }`}
      >
        <div className="gold-wrap flex h-16 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={p.img}
              alt={p.alt}
              className="hidden h-11 w-11 shrink-0 rounded border border-[#e2e8f0] object-cover sm:block"
            />
            <div className="min-w-0">
              <div className="truncate text-sm font-extrabold text-[#0b1f3a]">{p.name}</div>
              <div className="truncate text-xs text-[#64748b]">
                {p.brand} · {p.model} · {p.mode === 'quote' ? 'Bulk Quote' : formatPkr(p.pricePkr ?? 0)}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            {p.mode === 'retail' || p.mode === 'sale' ? (
              <>
                <div className="hidden items-center overflow-hidden rounded-lg border border-[#cbd5e1] sm:inline-flex">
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
                  className="abs-btn inline-flex h-10 items-center gap-2 rounded-lg bg-[#f5b301] px-5 text-sm font-extrabold text-[#0b1f3a] hover:bg-[#e0a200]"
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
                className="abs-btn inline-flex h-10 items-center gap-2 rounded-lg bg-[#15803d] px-5 text-sm font-bold text-white hover:bg-[#166534]"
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

export function GoldRecentlyViewed({ currentCode }: { currentCode: string }) {
  const { recentProducts } = useStore();
  const others = recentProducts.filter((p) => p.code !== currentCode).slice(0, 4);

  if (others.length === 0) return null;

  return (
    <section className="border-t border-[#e2e8f0] bg-[#f8fafc] py-10">
      <div className="gold-wrap">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="gold-display text-2xl font-extrabold text-[#0b1f3a] uppercase">Recently Viewed Tools</h2>
          <span className="text-xs text-[#64748b]">Your browsing session</span>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((p) => (
            <GoldProductCard key={p.code} product={p} view="grid" />
          ))}
        </div>
      </div>
    </section>
  );
}
