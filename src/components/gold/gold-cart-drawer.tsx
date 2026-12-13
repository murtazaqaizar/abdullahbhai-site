'use client';

import Link from 'next/link';
import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { BUSINESS, formatPkr, waLink } from '@/data/business';
import { useStore } from '@/context/store-context';

export function GoldCartDrawer() {
  const {
    activeDrawer,
    closeDrawer,
    cartItems,
    cartSubtotalPkr,
    cartNote,
    setCartNote,
    setCartQty,
    removeFromCart,
  } = useStore();

  const isOpen = activeDrawer === 'cart';
  const ratio = Math.min(1, cartSubtotalPkr / BUSINESS.freeShippingThresholdPkr);
  const freeUnlocked = cartSubtotalPkr >= BUSINESS.freeShippingThresholdPkr;

  const waMessage = (() => {
    if (cartItems.length === 0) {
      return 'Assalam o Alaikum, I want to inquire about ordering tools from Abdullah Bhai & Sons.';
    }
    const lines = cartItems.map(
      ({ product: p, qty }) =>
        `- ${qty}x ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code}) — ${formatPkr((p.pricePkr ?? 0) * qty)}`
    );
    return [
      'Assalam o Alaikum, I would like to place an order from Abdullah Bhai & Sons:',
      ...lines,
      `Subtotal (demo prices): ${formatPkr(cartSubtotalPkr)}`,
      cartNote.trim() ? `Order Note: ${cartNote.trim()}` : '',
      'Please confirm live Serai Road stock & COD / IBFT total.',
    ]
      .filter(Boolean)
      .join('\n');
  })();

  return (
    <div
      className={`fixed inset-0 z-[80] ${isOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'}`}
      aria-hidden={!isOpen}
    >
      <div
        onClick={closeDrawer}
        className={`abs-backdrop fixed inset-0 bg-[#0b1f3a]/55 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
        aria-labelledby="gold-cart-drawer-heading"
        className={`abs-drawer fixed top-0 right-0 bottom-0 flex w-[min(450px,100vw)] flex-col border-l border-[#e2e8f0] bg-white text-[#0b1f3a] shadow-2xl ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#0b1f3a] px-5 py-4 text-white">
          <div>
            <h2 id="gold-cart-drawer-heading" className="text-base font-bold">
              Your Shopping Cart
            </h2>
            <p className="text-xs text-[#cbd5e1]">
              COD · Bank IBFT · Bank Arcade Pickup
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close Cart Drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-5 py-4">
          <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-3">
            <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold">
              <span className={freeUnlocked ? 'text-[#15803d]' : 'text-[#0b1f3a]'}>
                {freeUnlocked
                  ? 'Free Shipping across Pakistan unlocked'
                  : `Add ${formatPkr(BUSINESS.freeShippingThresholdPkr - cartSubtotalPkr)} for Free Shipping`}
              </span>
              <span className="tabular font-bold text-[#0b1f3a]">{Math.round(ratio * 100)}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#e2e8f0]">
              <div
                className={`h-full origin-left transition-transform duration-300 [transition-timing-function:var(--ease-out)] ${
                  freeUnlocked ? 'bg-[#15803d]' : 'bg-[#f5b301]'
                }`}
                style={{ transform: `scaleX(${ratio.toFixed(3)})` }}
              />
            </div>
          </div>

          {cartItems.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#cbd5e1] px-4 py-10 text-center text-sm text-[#64748b]">
              Your cart is empty. Add tools from Featured Products or any catalog page.
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-[#f1f5f9]">
              {cartItems.map(({ product: p, qty }) => (
                <div key={p.code} className="grid grid-cols-[56px_1fr] gap-3 py-3 first:pt-0">
                  <Link href={`/products/${p.slug}`} onClick={closeDrawer} className="block">
                    <img
                      src={p.img}
                      alt={p.alt}
                      className="h-14 w-14 rounded-md border border-[#e2e8f0] object-cover"
                    />
                  </Link>
                  <div className="min-w-0">
                    <Link
                      href={`/products/${p.slug}`}
                      onClick={closeDrawer}
                      className="block truncate text-sm font-bold text-[#0b1f3a] hover:underline hover:decoration-[#f5b301] hover:decoration-2 hover:underline-offset-4"
                    >
                      {p.name}
                    </Link>
                    <div className="tabular mt-0.5 text-xs text-[#64748b]">
                      {p.brand} · {p.model} · {formatPkr(p.pricePkr ?? 0)}
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center overflow-hidden rounded-md border border-[#cbd5e1]">
                        <button
                          type="button"
                          onClick={() => setCartQty(p.code, qty - 1)}
                          aria-label={`Decrease ${p.name} quantity`}
                          className="inline-flex h-8 w-8 items-center justify-center bg-[#f8fafc] hover:bg-[#f1f5f9]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="tabular min-w-[28px] text-center text-xs font-bold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setCartQty(p.code, qty + 1)}
                          aria-label={`Increase ${p.name} quantity`}
                          className="inline-flex h-8 w-8 items-center justify-center bg-[#f8fafc] hover:bg-[#f1f5f9]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(p.code)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#dc2626] hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div>
            <label htmlFor="gold-cart-note-input" className="mb-1.5 block text-xs font-bold text-[#0b1f3a]">
              Note for the shop (optional)
            </label>
            <textarea
              id="gold-cart-note-input"
              rows={2}
              value={cartNote}
              onChange={(e) => setCartNote(e.target.value)}
              placeholder="Same-day Karachi delivery, or Bank Arcade shop pickup"
              className="w-full rounded-md border border-[#cbd5e1] p-2.5 text-base text-[#0b1f3a] sm:text-xs"
            />
          </div>
        </div>

        <div className="border-t border-[#e2e8f0] bg-[#f8fafc] px-5 py-4">
          <div className="mb-3 flex items-baseline justify-between">
            <span className="text-sm font-semibold text-[#475569]">Subtotal (demo prices)</span>
            <span className="tabular text-xl font-extrabold text-[#0b1f3a]">
              {formatPkr(cartSubtotalPkr)}
            </span>
          </div>
          <div className="flex flex-col gap-2">
            {cartItems.length > 0 ? (
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="abs-btn inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#f5b301] px-4 text-sm font-extrabold text-[#0b1f3a] hover:bg-[#e0a200]"
              >
                Checkout
              </Link>
            ) : null}
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="abs-btn inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#0b1f3a] bg-white px-3 text-sm font-bold text-[#0b1f3a] hover:bg-[#f1f5f9]"
              >
                View cart
              </Link>
              <a
                href={waLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={cartItems.length === 0}
                className="abs-btn inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#15803d] px-3 text-sm font-bold text-white hover:bg-[#166534] aria-disabled:pointer-events-none aria-disabled:opacity-40"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
