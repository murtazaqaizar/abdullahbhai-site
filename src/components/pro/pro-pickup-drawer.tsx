'use client';

import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { BUSINESS, formatPkr, waLink } from '@/data/business';
import { useStore } from '@/context/store-context';

export function ProPickupDrawer() {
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
        className={`abs-backdrop fixed inset-0 bg-[#16202a]/50 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
        aria-labelledby="pro-pickup-drawer-heading"
        className={`abs-drawer fixed top-0 right-0 bottom-0 flex w-[min(430px,100vw)] flex-col border-l border-[#d5dce4] bg-white text-[#16202a] shadow-2xl ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#d5dce4] px-4 py-3.5">
          <div>
            <h2 id="pro-pickup-drawer-heading" className="text-base font-bold">
              Serai Road Shop Pickup
            </h2>
            <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#607080]">
              Abdullah Bhai &amp; Sons · Karachi Counter
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close Pickup Drawer"
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#d5dce4] bg-[#f7f9fb]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-4 py-4">
          {pickupProduct ? (
            <div className="flex items-center gap-3 rounded border border-[#d5dce4] bg-[#f7f9fb] p-3">
              <img
                src={pickupProduct.img}
                alt={pickupProduct.alt}
                className="h-12 w-12 shrink-0 rounded border border-[#d5dce4] bg-white object-cover"
              />
              <div className="min-w-0">
                <div className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#1d4ed8]">
                  {pickupProduct.brand} · {pickupProduct.model} · {pickupProduct.code}
                </div>
                <div className="truncate text-xs font-bold text-[#16202a]">{pickupProduct.name}</div>
                <div className="font-[family-name:var(--font-mono)] text-xs text-[#425263]">
                  {pickupProduct.mode === 'quote'
                    ? 'Bulk / Trade Quote on Inquiry'
                    : `${formatPkr(pickupProduct.pricePkr ?? 0)} (Demo)`}
                </div>
              </div>
            </div>
          ) : null}

          <div className="rounded border border-[#bfdbfe] bg-[#eff6ff] p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#146c38]">
              <span className="h-2 w-2 rounded-full bg-[#146c38]" aria-hidden="true" />
              <span>Counter Pickup Available (Pay at Shop)</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#425263]">
              Inspect the machine, accessories, and packaging in person before paying at our counter — zero advance or gateway fees required.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 rounded border border-[#d5dce4] bg-white p-3.5 text-xs">
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
              <div>
                <div className="font-bold text-[#16202a]">{BUSINESS.name}</div>
                <div className="text-[#425263]">{BUSINESS.address}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#607080]" aria-hidden="true" />
              <span className="font-[family-name:var(--font-mono)] text-[#16202a]">{BUSINESS.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#607080]" aria-hidden="true" />
              <span className="text-[#425263]">{BUSINESS.email}</span>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#607080]" aria-hidden="true" />
              <div>
                <div className="font-semibold text-[#16202a]">{BUSINESS.hoursPlaceholder}</div>
                <div className="text-[11px] text-[#607080]">Placeholder hours — confirm on WhatsApp before visiting</div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded border border-[#d5dce4] bg-[#f7f9fb] p-3 text-[11px] text-[#425263]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#146c38]" aria-hidden="true" />
            <span>
              Same-day counter hold for Shop stock; Warehouse stock transferred to Serai Road counter upon confirmation.
            </span>
          </div>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="abs-btn inline-flex min-h-[38px] items-center justify-center gap-2 rounded border border-[#b8c4d0] bg-white px-4 text-xs font-semibold text-[#16202a] hover:bg-[#f7f9fb]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Serai Road Area in Google Maps</span>
          </a>
        </div>

        <div className="border-t border-[#d5dce4] bg-[#f7f9fb] px-4 py-3.5">
          <a
            href={waLink(waPickupMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="abs-btn inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded bg-[#15803d] px-4 text-xs font-bold text-white hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Reserve for Pickup on WhatsApp</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
