'use client';

import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { BUSINESS, formatPkr, waLink } from '@/data/business';
import { useStore } from '@/context/store-context';

export function GoldPickupDrawer() {
  const { activeDrawer, closeDrawer, pickupProduct } = useStore();
  const isOpen = activeDrawer === 'pickup';

  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Bank Arcade, Serai Road, Karachi, Pakistan');

  const waPickupMsg = pickupProduct
    ? `Assalam o Alaikum, I would like to reserve ${pickupProduct.brand} ${pickupProduct.name} (Model: ${pickupProduct.model}, SKU: ${pickupProduct.code}) for Shop Pickup at Bank Arcade, Serai Road.`
    : 'Assalam o Alaikum, I would like counter directions & same-day pickup info for Shop # 37-38, Bank Arcade, Serai Road, Karachi.';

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
        aria-labelledby="gold-pickup-drawer-heading"
        className={`abs-drawer fixed top-0 right-0 bottom-0 flex w-[min(430px,100vw)] flex-col border-l border-[#e2e8f0] bg-white text-[#0b1f3a] shadow-2xl ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#0b1f3a] px-5 py-4 text-white">
          <div>
            <h2 id="gold-pickup-drawer-heading" className="text-base font-bold">
              Serai Road Shop Pickup
            </h2>
            <p className="text-xs text-[#cbd5e1]">
              {BUSINESS.name} · Karachi Counter
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close Pickup Drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-5">
          {pickupProduct ? (
            <div className="flex items-center gap-3 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-3.5">
              <img
                src={pickupProduct.img}
                alt={pickupProduct.alt}
                className="h-14 w-14 shrink-0 rounded-md border border-[#e2e8f0] bg-white object-cover"
              />
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#0b1f3a]">
                  {pickupProduct.brand} · {pickupProduct.model} · {pickupProduct.code}
                </div>
                <div className="truncate text-sm font-bold text-[#0b1f3a]">{pickupProduct.name}</div>
                <div className="text-xs text-[#475569]">
                  {pickupProduct.mode === 'quote'
                    ? 'Bulk / Trade Quote on Inquiry'
                    : `${formatPkr(pickupProduct.pricePkr ?? 0)} (Demo Price)`}
                </div>
              </div>
            </div>
          ) : null}

          <div className="rounded-lg border border-[#fde68a] bg-[#fffbeb] p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0b1f3a]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#15803d]" aria-hidden="true" />
              <span>Counter Pickup Available (Inspect &amp; Pay at Shop)</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
              Inspect the machine, accessories, and seal in person before paying at our counter — zero online gateway fees required.
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-[#e2e8f0] bg-white p-4 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f5b301]" aria-hidden="true" />
              <div>
                <div className="font-bold text-[#0b1f3a]">{BUSINESS.name}</div>
                <div className="text-[#475569]">{BUSINESS.address}</div>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#64748b]" aria-hidden="true" />
              <span className="font-semibold text-[#0b1f3a]">{BUSINESS.phone}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#64748b]" aria-hidden="true" />
              <span className="text-[#475569]">{BUSINESS.email}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#64748b]" aria-hidden="true" />
              <div>
                <div className="font-semibold text-[#0b1f3a]">{BUSINESS.hoursPlaceholder}</div>
                <div className="text-[11px] text-[#64748b]">Placeholder hours — confirm on WhatsApp before visiting</div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-3.5 text-xs text-[#475569]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" aria-hidden="true" />
            <span>
              Same-day counter hold for Shop stock; Warehouse stock transferred to Serai Road counter upon confirmation.
            </span>
          </div>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="abs-btn inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md border border-[#cbd5e1] bg-white px-4 text-xs font-bold text-[#0b1f3a] hover:bg-[#f8fafc]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>Open Bank Arcade, Serai Road in Google Maps</span>
          </a>
        </div>

        <div className="border-t border-[#e2e8f0] bg-[#f8fafc] px-5 py-4">
          <a
            href={waLink(waPickupMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="abs-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#15803d] px-4 text-sm font-bold text-white hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Reserve for Pickup on WhatsApp</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
