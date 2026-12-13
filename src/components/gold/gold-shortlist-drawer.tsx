'use client';

import Link from 'next/link';
import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { formatPkr, waLink } from '@/data/business';
import { useStore } from '@/context/store-context';

export function GoldShortlistDrawer() {
  const { activeDrawer, closeDrawer, shortlistItems, setShortlistQty, toggleShortlist } = useStore();
  const isOpen = activeDrawer === 'shortlist';

  const waQuoteMsg = (() => {
    if (shortlistItems.length === 0) {
      return 'Assalam o Alaikum, I would like wholesale or contractor pricing from Abdullah Bhai & Sons.';
    }
    const list = shortlistItems.map(
      ({ product: p, qty }) =>
        `- ${qty}x ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code})${
          p.mode === 'quote' ? ' [Bulk Quote Item]' : ` — Demo Ref ${formatPkr(p.pricePkr ?? 0)}`
        }`
    );
    return [
      'Assalam o Alaikum, please send a bulk / contractor quotation for:',
      ...list,
      'Required delivery city / pickup preference:',
    ].join('\n');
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
        aria-labelledby="gold-shortlist-drawer-heading"
        className={`abs-drawer fixed top-0 right-0 bottom-0 flex w-[min(430px,100vw)] flex-col border-l border-[#e2e8f0] bg-white text-[#0b1f3a] shadow-2xl ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#0b1f3a] px-5 py-4 text-white">
          <div>
            <h2 id="gold-shortlist-drawer-heading" className="text-base font-bold">
              Contractor Shortlist
            </h2>
            <p className="text-xs text-[#cbd5e1]">
              Save tools, set quantities &amp; request wholesale quote
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close Shortlist Drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {shortlistItems.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#cbd5e1] px-4 py-10 text-center text-sm text-[#64748b]">
              No tools bookmarked yet. Click Bookmark on any product card to assemble a quote list.
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-[#f1f5f9]">
              {shortlistItems.map(({ product: p, qty }) => (
                <div key={p.code} className="grid grid-cols-[52px_1fr_auto] items-center gap-3 py-3 first:pt-0">
                  <Link href={`/products/${p.slug}`} onClick={closeDrawer} className="block">
                    <img
                      src={p.img}
                      alt={p.alt}
                      className="h-13 w-13 rounded-md border border-[#e2e8f0] object-cover"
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
                    <div className="text-xs text-[#64748b]">
                      {p.brand} · {p.model} · {p.mode === 'quote' ? 'Bulk Quote' : formatPkr(p.pricePkr ?? 0)}
                    </div>
                    <div className="mt-2 inline-flex items-center overflow-hidden rounded-md border border-[#cbd5e1]">
                      <button
                        type="button"
                        onClick={() => setShortlistQty(p.code, qty - 1)}
                        aria-label={`Decrease ${p.name} quote quantity`}
                        className="inline-flex h-7 w-7 items-center justify-center bg-[#f8fafc] hover:bg-[#f1f5f9]"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="tabular min-w-[26px] text-center text-xs font-bold">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShortlistQty(p.code, qty + 1)}
                        aria-label={`Increase ${p.name} quote quantity`}
                        className="inline-flex h-7 w-7 items-center justify-center bg-[#f8fafc] hover:bg-[#f1f5f9]"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleShortlist(p.code)}
                    aria-label={`Remove ${p.name} from shortlist`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#e2e8f0] text-[#64748b] hover:text-[#dc2626]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-[#e2e8f0] bg-[#f8fafc] px-5 py-4">
          <a
            href={waLink(waQuoteMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="abs-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#15803d] px-4 text-sm font-bold text-white hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send Shortlist for Wholesale Quote</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
