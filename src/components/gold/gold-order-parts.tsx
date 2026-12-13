'use client';

import { Check, Clock, Package, Store, Truck, XCircle } from 'lucide-react';
import { BUSINESS, formatPkr } from '@/data/business';
import type { Product } from '@/data/catalog';
import { type Fulfilment, type Order, type OrderStatus, STATUS_LABEL, shippingFor } from '@/lib/orders';

export function GoldFreeShippingMeter({ subtotalPkr }: { subtotalPkr: number }) {
  const threshold = BUSINESS.freeShippingThresholdPkr;
  const ratio = Math.min(1, subtotalPkr / threshold);
  const left = Math.max(0, threshold - subtotalPkr);
  return (
    <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
      <p className="text-sm font-semibold">
        {left === 0 ? (
          <span className="text-[#15803d]">Free delivery unlocked on this order.</span>
        ) : (
          <>
            Add <span className="tabular font-extrabold">{formatPkr(left)}</span> more for free delivery.
          </>
        )}
      </p>
      <div
        className="mt-2.5 h-2 overflow-hidden rounded-full bg-[#e2e8f0]"
        role="progressbar"
        aria-label="Progress to free delivery"
        aria-valuemin={0}
        aria-valuemax={threshold}
        aria-valuenow={Math.min(subtotalPkr, threshold)}
      >
        <div
          className={`h-full origin-left rounded-full transition-transform duration-300 ${left === 0 ? 'bg-[#15803d]' : 'bg-[#f5b301]'}`}
          style={{ transform: `scaleX(${ratio})`, transitionTimingFunction: 'var(--ease-out)' }}
        />
      </div>
    </div>
  );
}

export function GoldOrderSummary({
  items,
  fulfilment,
  shippingNote = false,
}: {
  items: Array<{ product: Product; qty: number }>;
  fulfilment: Fulfilment;
  shippingNote?: boolean;
}) {
  const subtotal = items.reduce((s, i) => s + (i.product.pricePkr ?? 0) * i.qty, 0);
  const shipping = shippingFor(fulfilment, subtotal);
  return (
    <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5">
      <h2 className="text-base font-extrabold">Order summary</h2>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-[#475569]">
            Items ({items.reduce((s, i) => s + i.qty, 0)})
          </dt>
          <dd className="tabular font-semibold">{formatPkr(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#475569]">{fulfilment === 'pickup' ? 'Shop pickup' : 'Delivery'}</dt>
          <dd className="tabular font-semibold">{shipping === 0 ? 'Free' : formatPkr(shipping)}</dd>
        </div>
        <div className="flex justify-between border-t border-[#e2e8f0] pt-3 text-base">
          <dt className="font-extrabold">Total</dt>
          <dd className="tabular text-xl font-extrabold">{formatPkr(subtotal + shipping)}</dd>
        </div>
      </dl>
      {shippingNote ? (
        <p className="mt-3 text-xs text-[#475569]">
          Delivery is {formatPkr(BUSINESS.standardShippingPkr)} under {formatPkr(BUSINESS.freeShippingThresholdPkr)}. Pickup from the shop is free.
        </p>
      ) : null}
      <p className="mt-2 text-xs text-[#64748b]">Prices on this demo are illustrative.</p>
    </div>
  );
}

const STEPS_DELIVERY: OrderStatus[] = ['pending', 'confirmed', 'dispatched', 'completed'];
const STEPS_PICKUP: OrderStatus[] = ['pending', 'confirmed', 'ready', 'completed'];

export function GoldOrderTimeline({ order }: { order: Order }) {
  if (order.status === 'cancelled') {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-[#fecaca] bg-[#fef2f2] p-4 text-sm font-semibold text-[#b91c1c]">
        <XCircle className="h-5 w-5" aria-hidden="true" />
        This order was cancelled. Message us on WhatsApp if this is a mistake.
      </div>
    );
  }
  const steps = order.fulfilment === 'pickup' ? STEPS_PICKUP : STEPS_DELIVERY;
  const current = steps.indexOf(order.status);
  const icon = (s: OrderStatus) =>
    s === 'pending' ? Clock : s === 'confirmed' ? Check : s === 'ready' ? Store : s === 'dispatched' ? Truck : Package;
  return (
    <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {steps.map((s, i) => {
        const Icon = icon(s);
        const done = i <= current;
        const when = order.history.find((h) => h.status === s)?.at;
        return (
          <li
            key={s}
            aria-current={i === current ? 'step' : undefined}
            className={`rounded-xl border p-3 ${done ? 'border-[#0b1f3a] bg-[#0b1f3a] text-white' : 'border-[#e2e8f0] bg-white text-[#64748b]'}`}
          >
            <Icon className={`h-5 w-5 ${done ? 'text-[#f5b301]' : ''}`} aria-hidden="true" />
            <div className="mt-2 text-sm font-bold">{STATUS_LABEL[s]}</div>
            {when ? (
              <div className={`mt-0.5 text-xs ${done ? 'text-white/75' : ''}`}>
                {new Date(when).toLocaleString('en-PK', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}
              </div>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
