'use client';

import Link from 'next/link';
import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { BUSINESS, formatPkr, waLink } from '@/data/business';
import { useStore } from '@/context/store-context';

export function ProCartDrawer() {
  const {
    activeDrawer,
    closeDrawer,
    cartItems,
    cartSubtotalPkr,
    cartNote,
    setCartNote,
    setCartQty,
    removeFromCart,
    clearCart,
    showToast,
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
      'Assalam o Alaikum, I would like to place a counter/delivery cart order from Abdullah Bhai & Sons:',
      ...lines,
      `Estimated Demo Subtotal: ${formatPkr(cartSubtotalPkr)}`,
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
        className={`abs-backdrop fixed inset-0 bg-[#16202a]/50 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
        aria-labelledby="pro-cart-drawer-heading"
        className={`abs-drawer fixed top-0 right-0 bottom-0 flex w-[min(450px,100vw)] flex-col border-l border-[#d5dce4] bg-white text-[#16202a] shadow-2xl ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#d5dce4] px-4 py-3.5">
          <div>
            <h2 id="pro-cart-drawer-heading" className="text-base font-bold">
              Counter Cart
            </h2>
            <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#607080]">
              COD · Bank IBFT · Serai Rd Pickup
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close Cart Drawer"
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#d5dce4] bg-[#f7f9fb]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-3.5">
          <div className="rounded border border-[#d5dce4] bg-[#f7f9fb] px-3 py-2.5">
            <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-semibold">
              <span className={freeUnlocked ? 'text-[#146c38]' : 'text-[#16202a]'}>
                {freeUnlocked
                  ? 'Free Shipping across Pakistan unlocked'
                  : `Add ${formatPkr(BUSINESS.freeShippingThresholdPkr - cartSubtotalPkr)} for Free Shipping`}
              </span>
              <span className="tabular font-[family-name:var(--font-mono)] text-[#1d4ed8]">
                {Math.round(ratio * 100)}%
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-[#d5dce4]">
              <div
                className={`h-full origin-left transition-transform duration-300 [transition-timing-function:var(--ease-out)] ${
                  freeUnlocked ? 'bg-[#146c38]' : 'bg-[#1d4ed8]'
                }`}
                style={{ transform: `scaleX(${ratio.toFixed(3)})` }}
              />
            </div>
          </div>

          {cartItems.length === 0 ? (
            <div className="rounded border border-dashed border-[#b8c4d0] px-4 py-8 text-center text-xs text-[#607080]">
              Cart empty. Add items directly from the Quick SKU Order widget, Live Matrix, or any tool page.
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-[#eef1f5]">
              {cartItems.map(({ product: p, qty }) => (
                <div key={p.code} className="grid grid-cols-[52px_1fr] gap-2.5 py-2.5 first:pt-0">
                  <Link href={`/pro/products/${p.slug}`} onClick={closeDrawer} className="block">
                    <img
                      src={p.img}
                      alt={p.alt}
                      className="h-13 w-13 rounded border border-[#d5dce4] object-cover"
                    />
                  </Link>
                  <div className="min-w-0">
                    <Link
                      href={`/pro/products/${p.slug}`}
                      onClick={closeDrawer}
                      className="block truncate text-xs font-semibold text-[#16202a] hover:text-[#1d4ed8]"
                    >
                      {p.name}
                    </Link>
                    <div className="tabular mt-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#607080]">
                      {p.brand} · {p.model} · {formatPkr(p.pricePkr ?? 0)}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center overflow-hidden rounded border border-[#b8c4d0]">
                        <button
                          type="button"
                          onClick={() => setCartQty(p.code, qty - 1)}
                          aria-label={`Decrease ${p.name} quantity`}
                          className="inline-flex h-7 w-7 items-center justify-center bg-[#f7f9fb] hover:bg-[#eef1f5]"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="tabular min-w-[26px] text-center font-[family-name:var(--font-mono)] text-xs font-semibold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setCartQty(p.code, qty + 1)}
                          aria-label={`Increase ${p.name} quantity`}
                          className="inline-flex h-7 w-7 items-center justify-center bg-[#f7f9fb] hover:bg-[#eef1f5]"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(p.code)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#d91419]"
                      >
                        <Trash2 className="h-3 w-3" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div>
            <label htmlFor="pro-cart-note-input" className="mb-1 block text-xs font-semibold text-[#16202a]">
              Order / Dispatch Note (Optional)
            </label>
            <textarea
              id="pro-cart-note-input"
              rows={2}
              value={cartNote}
              onChange={(e) => setCartNote(e.target.value)}
              placeholder="Same-day Karachi rider, or Bank Arcade counter pickup"
              className="w-full rounded border border-[#b8c4d0] p-2 text-base text-[#16202a] sm:text-xs"
            />
          </div>
        </div>

        <div className="border-t border-[#d5dce4] bg-[#f7f9fb] px-4 py-3.5">
          <div className="mb-2.5 flex items-baseline justify-between">
            <span className="text-xs font-semibold text-[#425263]">Estimated Demo Subtotal</span>
            <span className="tabular font-[family-name:var(--font-mono)] text-lg font-bold text-[#16202a]">
              {formatPkr(cartSubtotalPkr)}
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <a
              href={waLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="abs-btn inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded bg-[#15803d] px-4 text-xs font-bold text-white hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Order Entire Cart on WhatsApp</span>
            </a>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => showToast('Full COD / IBFT Checkout arrives in Version 4.')}
                className="abs-btn min-h-[36px] rounded border border-[#b8c4d0] bg-white px-3 text-xs font-semibold text-[#16202a]"
              >
                Checkout (V4 Preview)
              </button>
              <button
                type="button"
                onClick={clearCart}
                disabled={cartItems.length === 0}
                className="abs-btn min-h-[36px] rounded border border-[#b8c4d0] bg-white px-3 text-xs font-semibold text-[#607080] disabled:opacity-40"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
