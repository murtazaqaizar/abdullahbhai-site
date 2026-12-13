'use client';

import Link from 'next/link';
import { ArrowRight, MessageCircle, Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { formatPkr, waLink } from '@/data/business';
import { useStore } from '@/context/store-context';
import { GoldFreeShippingMeter, GoldOrderSummary } from './gold-order-parts';

export function GoldCartPage() {
  const { cartItems, cartSubtotalPkr, cartNote, setCartNote, setCartQty, removeFromCart } = useStore();

  if (cartItems.length === 0) {
    return (
      <section className="gold-wrap py-16 text-center">
        <ShoppingCart className="mx-auto h-10 w-10 text-[#94a3b8]" aria-hidden="true" />
        <h1 className="gold-display mt-4 text-3xl font-extrabold uppercase">Your cart is empty</h1>
        <p className="mx-auto mt-2 max-w-[44ch] text-[#475569]">
          Add tools from the catalogue, or send us a list on WhatsApp and we will price it for you.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/shop"
            className="abs-btn inline-flex h-11 items-center gap-2 rounded-lg bg-[#f5b301] px-6 text-sm font-extrabold hover:bg-[#e0a200]"
          >
            Browse the catalogue
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={waLink('Assalam o Alaikum, I have a list of tools I would like priced.')}
            target="_blank"
            rel="noopener noreferrer"
            className="abs-btn inline-flex h-11 items-center gap-2 rounded-lg bg-[#15803d] px-6 text-sm font-bold text-white hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send a list on WhatsApp
          </a>
        </div>
      </section>
    );
  }

  const waText = [
    'Assalam o Alaikum, I would like to order:',
    ...cartItems.map(({ product: p, qty }) => `${qty} × ${p.brand} ${p.model} (${p.code}) — ${formatPkr((p.pricePkr ?? 0) * qty)}`),
    `Subtotal: ${formatPkr(cartSubtotalPkr)}`,
    cartNote.trim() ? `Note: ${cartNote.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <section className="gold-wrap py-8 sm:py-10">
      <h1 className="gold-display text-3xl font-extrabold uppercase sm:text-4xl">Your cart</h1>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <GoldFreeShippingMeter subtotalPkr={cartSubtotalPkr} />

          <ul className="mt-5 divide-y divide-[#e2e8f0] rounded-2xl border border-[#e2e8f0] bg-white">
            {cartItems.map(({ product: p, qty }) => (
              <li key={p.code} className="flex gap-4 p-4 sm:p-5">
                <Link href={`/products/${p.slug}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#f1f5f9] bg-[#f8fafc] sm:h-24 sm:w-24">
                  <img src={p.img} alt={p.alt} className="h-full w-full object-cover" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="text-xs text-[#475569]">
                      <span className="font-bold text-[#0b1f3a]">{p.brand}</span> ·{' '}
                      <span className="font-[family-name:var(--font-mono)]">{p.model}</span>
                    </div>
                    <Link href={`/products/${p.slug}`} className="mt-0.5 block font-extrabold leading-snug hover:underline hover:decoration-[#f5b301] hover:decoration-2 hover:underline-offset-4">
                      {p.name}
                    </Link>
                    <div className="tabular mt-1 text-sm text-[#475569]">{formatPkr(p.pricePkr ?? 0)} each</div>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="flex items-center rounded-lg border border-[#cbd5e1]">
                      <button
                        type="button"
                        onClick={() => setCartQty(p.code, qty - 1)}
                        aria-label={`One less ${p.model}`}
                        className="inline-flex h-11 w-11 items-center justify-center hover:bg-[#f1f5f9]"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="tabular w-10 text-center text-sm font-bold" aria-live="polite">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCartQty(p.code, qty + 1)}
                        aria-label={`One more ${p.model}`}
                        className="inline-flex h-11 w-11 items-center justify-center hover:bg-[#f1f5f9]"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="tabular text-lg font-extrabold">{formatPkr((p.pricePkr ?? 0) * qty)}</div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(p.code)}
                      className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-[#b91c1c] hover:underline"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-5">
            <label htmlFor="cart-note" className="mb-1.5 block text-sm font-bold">
              Note for the shop (optional)
            </label>
            <textarea
              id="cart-note"
              rows={3}
              value={cartNote}
              onChange={(e) => setCartNote(e.target.value)}
              placeholder="For example: call before delivery, or I need a GST invoice"
              className="w-full rounded-lg border border-[#cbd5e1] bg-white p-3 text-base placeholder:text-[#64748b] focus:border-[#0b1f3a] focus:outline-none"
            />
          </div>
        </div>

        <aside className="lg:sticky lg:top-[184px] lg:self-start">
          <GoldOrderSummary items={cartItems} fulfilment="delivery" shippingNote />
          <div className="mt-4 flex flex-col gap-2">
            <Link
              href="/checkout"
              className="abs-btn inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#f5b301] text-base font-extrabold hover:bg-[#e0a200]"
            >
              Go to checkout
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={waLink(waText)}
              target="_blank"
              rel="noopener noreferrer"
              className="abs-btn inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#15803d] text-sm font-bold text-white hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order this cart on WhatsApp
            </a>
            <p className="mt-1 text-center text-xs text-[#475569]">
              No card payment online. Pay cash on delivery, by bank transfer, or at our Serai Road shop.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
