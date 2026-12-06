'use client';

import Link from 'next/link';
import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { formatPkr, waLink } from '@/data/business';
import { useStore } from '@/context/store-context';

export function ProShortlistDrawer() {
  const { activeDrawer, closeDrawer, shortlistItems, setShortlistQty, toggleShortlist } = useStore();
  const isOpen = activeDrawer === 'shortlist';

  const waQuoteMsg = (() => {
    if (shortlistItems.length === 0) {
      return 'Assalam o Alaikum, I would like wholesale pricing from Abdullah Bhai & Sons.';
    }
    const list = shortlistItems.map(
      ({ product: p, qty }) =>
        `- ${qty}x ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code})${
          p.mode === 'quote' ? ' [Bulk Quote Item]' : ` — Demo Ref ${formatPkr(p.pricePkr ?? 0)}`
        }`
    );
    return [
      'Assalam o Alaikum, please send a B2B / contractor quotation for:',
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
        className={`abs-backdrop fixed inset-0 bg-[#16202a]/50 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
        aria-labelledby="pro-shortlist-drawer-heading"
        className={`abs-drawer fixed top-0 right-0 bottom-0 flex w-[min(430px,100vw)] flex-col border-l border-[#d5dce4] bg-white text-[#16202a] shadow-2xl ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#d5dce4] px-4 py-3.5">
          <div>
            <h2 id="pro-shortlist-drawer-heading" className="text-base font-bold">
              Contractor Shortlist
            </h2>
            <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#607080]">
              Assemble SKUs, set quantities &amp; request quote
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close Shortlist Drawer"
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#d5dce4] bg-[#f7f9fb]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3.5">
          {shortlistItems.length === 0 ? (
            <div className="rounded border border-dashed border-[#b8c4d0] px-4 py-8 text-center text-xs text-[#607080]">
              No tools bookmarked yet. Click Bookmark on any matrix row or card to assemble a trade quotation.
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-[#eef1f5]">
              {shortlistItems.map(({ product: p, qty }) => (
                <div key={p.code} className="grid grid-cols-[48px_1fr_auto] items-center gap-2.5 py-2.5 first:pt-0">
                  <Link href={`/pro/products/${p.slug}`} onClick={closeDrawer} className="block">
                    <img
                      src={p.img}
                      alt={p.alt}
                      className="h-12 w-12 rounded border border-[#d5dce4] object-cover"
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
                    <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#607080]">
                      {p.brand} · {p.model} · {p.mode === 'quote' ? 'Bulk Quote' : formatPkr(p.pricePkr ?? 0)}
                    </div>
                    <div className="mt-1.5 inline-flex items-center overflow-hidden rounded border border-[#b8c4d0]">
                      <button
                        type="button"
                        onClick={() => setShortlistQty(p.code, qty - 1)}
                        aria-label={`Decrease ${p.name} quote quantity`}
                        className="inline-flex h-6 w-6 items-center justify-center bg-[#f7f9fb] hover:bg-[#eef1f5]"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="tabular min-w-[24px] text-center font-[family-name:var(--font-mono)] text-xs font-semibold">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShortlistQty(p.code, qty + 1)}
                        aria-label={`Increase ${p.name} quote quantity`}
                        className="inline-flex h-6 w-6 items-center justify-center bg-[#f7f9fb] hover:bg-[#eef1f5]"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleShortlist(p.code)}
                    aria-label={`Remove ${p.name} from shortlist`}
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#d5dce4] text-[#607080] hover:text-[#d91419]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-[#d5dce4] bg-[#f7f9fb] px-4 py-3.5">
          <a
            href={waLink(waQuoteMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="abs-btn inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded bg-[#15803d] px-4 text-xs font-bold text-white hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send Shortlist for Wholesale Quote</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
