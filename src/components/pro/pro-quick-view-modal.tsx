'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Bookmark, CheckCircle2, MapPin, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { BUSINESS, formatPkr, getDepartmentBySlug, waLink } from '@/data/business';
import { useStore } from '@/context/store-context';

export function ProQuickViewModal() {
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
        className={`abs-backdrop fixed inset-0 bg-[#16202a]/55 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />

      {p ? (
        <div
          key={p.code}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pro-quickview-heading"
          className={`abs-modal-dialog relative z-10 grid max-h-[90vh] w-full max-w-[820px] grid-cols-1 overflow-y-auto rounded-lg border border-[#d5dce4] bg-white text-[#16202a] shadow-2xl md:grid-cols-2 ${
            isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          <button
            type="button"
            onClick={closeQuickView}
            aria-label="Close Quick Inspect"
            className="absolute top-3 right-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded border border-[#d5dce4] bg-white text-[#16202a]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex flex-col justify-between border-b border-[#d5dce4] bg-[#f7f9fb] p-5 md:border-r md:border-b-0">
            <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-xs font-semibold">
              <span className="rounded bg-[#1d4ed8] px-2 py-0.5 text-white">{p.brand}</span>
              <span className="text-[#425263]">{p.model}</span>
            </div>
            <img src={p.img} alt={p.alt} className="my-3 aspect-square w-full rounded border border-[#d5dce4] bg-white object-cover" />
            <div className="font-[family-name:var(--font-mono)] text-xs text-[#607080]">
              SKU {p.code} · {dept?.name}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3.5 p-5">
            <div>
              <div className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#1d4ed8]">
                {dept?.shortName}
              </div>
              <h2 id="pro-quickview-heading" className="mt-1 text-xl font-bold text-[#16202a]">
                {p.name}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#425263]">{p.summary}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.specs.map((spec) => (
                  <span
                    key={spec}
                    className="rounded border border-[#d5dce4] bg-[#f7f9fb] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#425263]"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              <div className="mt-4 border-y border-[#d5dce4] py-3">
                {p.mode === 'quote' ? (
                  <div className="text-sm font-bold text-[#16202a]">
                    Bulk / Trade Quote Only · Inquiries via WhatsApp
                  </div>
                ) : (
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="tabular font-[family-name:var(--font-mono)] text-2xl font-bold text-[#16202a]">
                        {formatPkr(p.pricePkr ?? 0)}
                      </span>
                      {p.compareAtPkr ? (
                        <span className="tabular font-[family-name:var(--font-mono)] text-xs text-[#607080] line-through">
                          {formatPkr(p.compareAtPkr)}
                        </span>
                      ) : null}
                    </div>
                    <span className="rounded bg-[#eef1f5] px-2 py-0.5 text-[11px] font-semibold text-[#425263]">
                      Demo Price
                    </span>
                  </div>
                )}
              </div>

              <ul className="mt-3 flex flex-col gap-1 text-[11px] text-[#425263]">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#146c38]" aria-hidden="true" />
                  <span>Shop Counter Pickup at {BUSINESS.address}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#146c38]" aria-hidden="true" />
                  <span>Zero Payment Gateway — COD, Bank IBFT &amp; WhatsApp Order</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              {p.mode === 'retail' || p.mode === 'sale' ? (
                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center overflow-hidden rounded border border-[#b8c4d0]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quick view quantity"
                      className="inline-flex h-9 w-8 items-center justify-center bg-[#f7f9fb]"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="tabular min-w-[28px] text-center font-[family-name:var(--font-mono)] text-xs font-semibold">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quick view quantity"
                      className="inline-flex h-9 w-8 items-center justify-center bg-[#f7f9fb]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(p.code, qty)}
                    className="abs-btn inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded bg-[#d91419] px-3 text-xs font-semibold text-white hover:bg-[#b00e12]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              ) : null}

              <div className="grid grid-cols-[1fr_auto] gap-2">
                <a
                  href={waLink(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="abs-btn inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded bg-[#15803d] px-3 text-xs font-semibold text-white hover:bg-[#166534]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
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
                  className={`abs-btn inline-flex h-[38px] w-[38px] items-center justify-center rounded border ${
                    saved
                      ? 'border-[#1d4ed8] bg-[#1d4ed8] text-white'
                      : 'border-[#b8c4d0] bg-white text-[#16202a]'
                  }`}
                >
                  <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => openPickupDrawer(p.code)}
                className="inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded border border-[#d5dce4] bg-[#f7f9fb] px-3 text-xs font-semibold text-[#16202a]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#146c38]" aria-hidden="true" />
                <span>View Serai Road Pickup Info</span>
              </button>

              <Link
                href={`/pro/products/${p.slug}`}
                onClick={closeQuickView}
                className="inline-flex items-center justify-center gap-1 pt-0.5 text-xs font-semibold text-[#1d4ed8] hover:underline"
              >
                <span>Open 3-Col Spec Sheet &amp; Reviews</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
