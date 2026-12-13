'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Bookmark, CheckCircle2, MapPin, MessageCircle, Minus, Plus, ShoppingCart, X } from 'lucide-react';
import { BUSINESS, formatPkr, getDepartmentBySlug, waLink } from '@/data/business';
import { useStore } from '@/context/store-context';

export function GoldQuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    toggleShortlist,
    isShortlisted,
    openPickupDrawer,
  } = useStore();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && quickViewProduct) closeQuickView();
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [quickViewProduct, closeQuickView]);

  const isOpen = Boolean(quickViewProduct);
  const p = quickViewProduct;
  const saved = p ? isShortlisted(p.code) : false;
  const dept = p ? getDepartmentBySlug(p.departmentSlug) : null;

  const waMsg = p
    ? p.mode === 'quote'
      ? `Assalam o Alaikum, I need a bulk quote for ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code}, Qty: ${qty}).`
      : p.mode === 'oos'
      ? `Assalam o Alaikum, please share restock timeline or alternatives for ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code}).`
      : `Assalam o Alaikum, I would like to order ${qty}x ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code}) — Demo price ${formatPkr((p.pricePkr ?? 0) * qty)}.`
    : '';

  return (
    <div
      className={`fixed inset-0 z-[90] flex items-center justify-center p-4 ${
        isOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
      }`}
      aria-hidden={!isOpen}
    >
      <div
        onClick={closeQuickView}
        className={`abs-backdrop fixed inset-0 bg-[#0b1f3a]/60 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />

      {p ? (
        <div
          key={p.code}
          role="dialog"
          aria-modal="true"
          aria-labelledby="gold-quickview-heading"
          className={`abs-modal-dialog relative z-10 grid max-h-[90vh] w-full max-w-[840px] grid-cols-1 overflow-y-auto rounded-2xl border border-[#e2e8f0] bg-white text-[#0b1f3a] shadow-2xl md:grid-cols-2 ${
            isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          <button
            type="button"
            onClick={closeQuickView}
            aria-label="Close Quick Inspect"
            className="absolute top-3.5 right-3.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white text-[#0b1f3a] hover:bg-[#f8fafc]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex flex-col justify-between border-b border-[#e2e8f0] bg-[#f8fafc] p-6 md:border-r md:border-b-0">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="rounded bg-[#0b1f3a] px-2.5 py-1 text-[#f5b301]">{p.brand}</span>
              <span className="font-[family-name:var(--font-mono)] text-[#475569]">{p.model}</span>
            </div>
            <img src={p.img} alt={p.alt} className="my-4 aspect-square w-full rounded-xl border border-[#e2e8f0] bg-white object-cover" />
            <div className="text-xs text-[#64748b]">
              SKU {p.code} · {dept?.name}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 p-6">
            <div>
              <div className="text-xs font-bold tracking-wider text-[#8a6100] uppercase">
                {dept?.shortName}
              </div>
              <h2 id="gold-quickview-heading" className="mt-1 text-xl font-extrabold text-[#0b1f3a]">
                {p.name}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">{p.summary}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.specs.map((spec) => (
                  <span
                    key={spec}
                    className="rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 text-xs font-medium text-[#0b1f3a]"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              <div className="mt-4 border-y border-[#e2e8f0] py-3.5">
                {p.mode === 'quote' ? (
                  <div className="text-sm font-bold text-[#15803d]">
                    Bulk / Trade Quote Only · Inquiries via WhatsApp
                  </div>
                ) : (
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="tabular text-2xl font-extrabold text-[#0b1f3a]">
                        {formatPkr(p.pricePkr ?? 0)}
                      </span>
                      {p.compareAtPkr ? (
                        <span className="tabular text-xs text-[#64748b] line-through">
                          {formatPkr(p.compareAtPkr)}
                        </span>
                      ) : null}
                    </div>
                    <span className="rounded bg-[#f1f5f9] px-2 py-0.5 text-[11px] font-semibold text-[#475569]">
                      Demo Price
                    </span>
                  </div>
                )}
              </div>

              <ul className="mt-3.5 flex flex-col gap-1.5 text-xs text-[#475569]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#15803d]" aria-hidden="true" />
                  <span>Shop Counter Pickup at {BUSINESS.address}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#15803d]" aria-hidden="true" />
                  <span>Zero Payment Gateway — COD, Bank IBFT &amp; WhatsApp Order</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              {p.mode === 'retail' || p.mode === 'sale' ? (
                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center overflow-hidden rounded-md border border-[#cbd5e1]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quick view quantity"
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
                      aria-label="Increase quick view quantity"
                      className="inline-flex h-10 w-9 items-center justify-center bg-[#f8fafc]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(p.code, qty)}
                    className="abs-btn inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md bg-[#f5b301] px-4 text-sm font-bold text-[#0b1f3a] hover:bg-[#e0a200]"
                  >
                    <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              ) : null}

              <div className="grid grid-cols-[1fr_auto] gap-2">
                <a
                  href={waLink(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="abs-btn inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#15803d] px-4 text-xs font-bold text-white hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {p.mode === 'quote'
                      ? 'Request Bulk Quote'
                      : p.mode === 'oos'
                      ? 'Inquire Restock'
                      : 'Order on WhatsApp'}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => toggleShortlist(p.code)}
                  aria-label={saved ? 'Remove from Shortlist' : 'Add to Shortlist'}
                  className={`abs-btn inline-flex h-10 w-10 items-center justify-center rounded-md border ${
                    saved
                      ? 'border-[#0b1f3a] bg-[#0b1f3a] text-[#f5b301]'
                      : 'border-[#cbd5e1] bg-white text-[#0b1f3a]'
                  }`}
                >
                  <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => openPickupDrawer(p.code)}
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-3 text-xs font-semibold text-[#0b1f3a] hover:border-[#0b1f3a]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#15803d]" aria-hidden="true" />
                <span>View Serai Road Pickup Info</span>
              </button>

              <Link
                href={`/products/${p.slug}`}
                onClick={closeQuickView}
                className="inline-flex items-center justify-center gap-1.5 pt-1 text-xs font-bold text-[#0b1f3a] hover:underline hover:decoration-[#f5b301] hover:decoration-2 hover:underline-offset-4"
              >
                <span>Open Full Specifications &amp; Reviews</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
