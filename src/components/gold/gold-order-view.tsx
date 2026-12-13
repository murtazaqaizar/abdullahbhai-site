'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Copy, MessageCircle, Search } from 'lucide-react';
import { BUSINESS, formatPkr, waLink } from '@/data/business';
import { type Order, PAYMENT_LABEL, STATUS_LABEL, orderGateway, orderWhatsappText } from '@/lib/orders';
import { GoldOrderTimeline } from './gold-order-parts';

function OrderDetails({ order }: { order: Order }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="rounded-2xl border border-[#e2e8f0] bg-white">
        <ul className="divide-y divide-[#f1f5f9]">
          {order.items.map((i) => (
            <li key={i.code} className="flex items-start justify-between gap-4 p-4 text-sm">
              <div className="min-w-0">
                <div className="font-bold">{i.name}</div>
                <div className="text-[#475569]">
                  {i.brand} · <span className="font-[family-name:var(--font-mono)]">{i.model}</span> ·{' '}
                  <span className="tabular">{i.qty} × {formatPkr(i.unitPkr)}</span>
                </div>
              </div>
              <div className="tabular shrink-0 font-extrabold">{formatPkr(i.unitPkr * i.qty)}</div>
            </li>
          ))}
        </ul>
        <dl className="space-y-1.5 border-t border-[#e2e8f0] p-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-[#475569]">Subtotal</dt>
            <dd className="tabular font-semibold">{formatPkr(order.subtotalPkr)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#475569]">{order.fulfilment === 'pickup' ? 'Shop pickup' : 'Delivery'}</dt>
            <dd className="tabular font-semibold">{order.shippingPkr === 0 ? 'Free' : formatPkr(order.shippingPkr)}</dd>
          </div>
          <div className="flex justify-between pt-1 text-base">
            <dt className="font-extrabold">Total</dt>
            <dd className="tabular text-xl font-extrabold">{formatPkr(order.totalPkr)}</dd>
          </div>
        </dl>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-4 text-sm">
          <h3 className="font-extrabold">{order.fulfilment === 'pickup' ? 'Pickup' : 'Delivery'}</h3>
          <p className="mt-1 text-[#475569]">
            {order.customer.name}
            <br />
            {order.fulfilment === 'pickup' ? BUSINESS.address : `${order.customer.address}, ${order.customer.city}`}
          </p>
          <h3 className="mt-3 font-extrabold">Payment</h3>
          <p className="mt-1 text-[#475569]">{PAYMENT_LABEL[order.payment]}</p>
        </div>

        {order.payment === 'bank' ? (
          <div className="rounded-2xl border border-[#f5b301] bg-[#fffbeb] p-4 text-sm">
            <h3 className="font-extrabold">Bank transfer details</h3>
            <dl className="mt-2 space-y-1">
              <div>
                <dt className="inline text-[#475569]">Bank: </dt>
                <dd className="inline font-semibold">{BUSINESS.bank.bankName}</dd>
              </div>
              <div>
                <dt className="inline text-[#475569]">Account title: </dt>
                <dd className="inline font-semibold">{BUSINESS.bank.accountTitle}</dd>
              </div>
              <div>
                <dt className="inline text-[#475569]">IBAN: </dt>
                <dd className="tabular inline font-semibold">{BUSINESS.bank.iban}</dd>
              </div>
            </dl>
            <p className="mt-2 text-[#475569]">
              Send <span className="tabular font-bold">{formatPkr(order.totalPkr)}</span> with <span className="font-bold">{order.ref}</span> as the reference, then share the receipt on WhatsApp.
            </p>
            {BUSINESS.bank.isPlaceholder ? (
              <p className="mt-2 text-xs font-semibold text-[#92400e]">Demo: these are placeholder details, not a real account.</p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function ConfirmOnWhatsapp({ order }: { order: Order }) {
  return (
    <a
      href={waLink(orderWhatsappText(order))}
      target="_blank"
      rel="noopener noreferrer"
      className="abs-btn inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#15803d] px-6 text-base font-bold text-white hover:bg-[#166534]"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      Confirm order on WhatsApp
    </a>
  );
}

export function GoldOrderConfirmation() {
  const params = useSearchParams();
  const ref = params.get('ref') ?? '';
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let live = true;
    orderGateway.get(ref).then((o) => live && setOrder(o));
    return () => {
      live = false;
    };
  }, [ref]);

  if (order === undefined) return <section className="gold-wrap min-h-[50vh] py-16" aria-busy="true" />;

  if (!order) {
    return (
      <section className="gold-wrap py-16 text-center">
        <h1 className="gold-display text-3xl font-extrabold uppercase">Order not found</h1>
        <p className="mt-2 text-[#475569]">Look it up with your order number and phone instead.</p>
        <Link href="/orders/lookup" className="abs-btn mt-6 inline-flex h-11 items-center rounded-lg bg-[#f5b301] px-6 text-sm font-extrabold hover:bg-[#e0a200]">
          Track an order
        </Link>
      </section>
    );
  }

  return (
    <section className="gold-wrap py-8 sm:py-10">
      <div className="rounded-2xl bg-[#0b1f3a] p-6 text-white sm:p-8">
        <CheckCircle2 className="h-9 w-9 text-[#f5b301]" aria-hidden="true" />
        <h1 className="gold-display mt-3 text-3xl font-extrabold uppercase sm:text-4xl">Order received</h1>
        <p className="mt-2 max-w-[58ch] text-white/85">
          Your order is waiting for confirmation. Send it to us on WhatsApp so the counter can check stock and confirm the total.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="rounded-lg bg-white/10 px-4 py-2.5">
            <span className="text-sm text-white/75">Order number </span>
            <span className="tabular font-[family-name:var(--font-mono)] text-lg font-semibold text-[#f5b301]">{order.ref}</span>
          </span>
          <button
            type="button"
            onClick={() => {
              void navigator.clipboard?.writeText(order.ref).then(() => setCopied(true));
            }}
            className="abs-btn inline-flex h-11 items-center gap-1.5 rounded-lg border border-white/25 px-4 text-sm font-semibold hover:bg-white/10"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span aria-live="polite">{copied ? 'Copied' : 'Copy number'}</span>
          </button>
        </div>
        <div className="mt-6">
          <ConfirmOnWhatsapp order={order} />
        </div>
      </div>

      <h2 className="mt-10 text-lg font-extrabold">Status</h2>
      <div className="mt-3">
        <GoldOrderTimeline order={order} />
      </div>

      <h2 className="mt-10 text-lg font-extrabold">What you ordered</h2>
      <div className="mt-3">
        <OrderDetails order={order} />
      </div>

      <p className="mt-8 text-sm text-[#475569]">
        Keep your order number. You can check the status any time on{' '}
        <Link href="/orders/lookup" className="font-bold text-[#0b1f3a] underline decoration-[#f5b301] decoration-2 underline-offset-4">
          Track an order
        </Link>
        .
      </p>
    </section>
  );
}

export function GoldOrderLookup() {
  const [ref, setRef] = useState('');
  const [phone, setPhone] = useState('');
  const [result, setResult] = useState<Order | null | undefined>(undefined);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setResult(await orderGateway.lookup(ref, phone));
    setBusy(false);
  };

  const inputCls =
    'h-12 w-full rounded-lg border border-[#cbd5e1] bg-white px-3.5 text-base placeholder:text-[#64748b] focus:border-[#0b1f3a] focus:outline-none';

  return (
    <section className="gold-wrap py-8 sm:py-10">
      <h1 className="gold-display text-3xl font-extrabold uppercase sm:text-4xl">Track an order</h1>
      <p className="mt-1 max-w-[60ch] text-[#475569]">Enter the order number from your confirmation and the phone number you ordered with.</p>

      <form onSubmit={onSubmit} className="mt-6 grid max-w-3xl grid-cols-1 items-end gap-4 sm:grid-cols-[1fr_1fr_auto]">
        <div>
          <label htmlFor="lk-ref" className="mb-1.5 block text-sm font-bold">
            Order number
          </label>
          <input
            id="lk-ref"
            required
            value={ref}
            onChange={(e) => setRef(e.target.value)}
            placeholder="ABS-2026-1234"
            autoCapitalize="characters"
            className={`${inputCls} font-[family-name:var(--font-mono)]`}
          />
        </div>
        <div>
          <label htmlFor="lk-phone" className="mb-1.5 block text-sm font-bold">
            Phone number
          </label>
          <input
            id="lk-phone"
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0300 1234567"
            className={`${inputCls} tabular`}
          />
        </div>
        <button
          type="submit"
          disabled={busy}
          className="abs-btn inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#f5b301] px-6 text-base font-extrabold hover:bg-[#e0a200] disabled:opacity-60"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          Find order
        </button>
      </form>

      <div aria-live="polite" className="mt-10">
        {result === null ? (
          <p className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 text-sm">
            No order matches that number and phone. Check both, or{' '}
            <a
              href={waLink(`Assalam o Alaikum, I cannot find my order ${ref.trim().toUpperCase()}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline decoration-[#f5b301] decoration-2 underline-offset-4"
            >
              ask us on WhatsApp
            </a>
            .
          </p>
        ) : result ? (
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-lg font-extrabold">
                <span className="font-[family-name:var(--font-mono)]">{result.ref}</span> · {STATUS_LABEL[result.status]}
              </h2>
              <span className="text-sm text-[#475569]">
                Placed {new Date(result.createdAt).toLocaleDateString('en-PK', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>
            <div className="mt-4">
              <GoldOrderTimeline order={result} />
            </div>
            <div className="mt-6">
              <OrderDetails order={result} />
            </div>
            {result.status === 'pending' ? (
              <div className="mt-6">
                <ConfirmOnWhatsapp order={result} />
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
