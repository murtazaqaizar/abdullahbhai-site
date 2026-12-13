'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Banknote, Landmark, Loader2, Store, Truck } from 'lucide-react';
import { BUSINESS, formatPkr } from '@/data/business';
import { useStore } from '@/context/store-context';
import { type Fulfilment, OrderPlacementError, type PaymentMethod, normalisePkPhone, orderGateway } from '@/lib/orders';
import { GoldOrderSummary } from './gold-order-parts';

type Errors = Partial<Record<'name' | 'phone' | 'city' | 'address' | 'form', string>>;

const inputCls =
  'h-12 w-full rounded-lg border border-[#cbd5e1] bg-white px-3.5 text-base placeholder:text-[#64748b] focus:border-[#0b1f3a] focus:outline-none aria-[invalid=true]:border-[#b91c1c]';

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-[#b91c1c]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-[#475569]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function Choice({
  name,
  value,
  checked,
  onChange,
  icon: Icon,
  title,
  detail,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  icon: typeof Truck;
  title: string;
  detail: string;
}) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
        checked ? 'border-[#0b1f3a] bg-[#f8fafc] ring-1 ring-[#0b1f3a]' : 'border-[#cbd5e1] bg-white hover:border-[#0b1f3a]'
      }`}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="mt-1 h-4 w-4 accent-[#0b1f3a]" />
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#0b1f3a]" aria-hidden="true" />
      <span>
        <span className="block text-sm font-extrabold">{title}</span>
        <span className="mt-0.5 block text-sm text-[#475569]">{detail}</span>
      </span>
    </label>
  );
}

export function GoldCheckout() {
  const router = useRouter();
  const { cartItems, cartNote, clearCart, setCartNote } = useStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Karachi');
  const [address, setAddress] = useState('');
  const [fulfilment, setFulfilment] = useState<Fulfilment>('delivery');
  const [payment, setPayment] = useState<PaymentMethod>('cod');
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  if (cartItems.length === 0 && !submitting) {
    return (
      <section className="gold-wrap py-16 text-center">
        <h1 className="gold-display text-3xl font-extrabold uppercase">Nothing to check out yet</h1>
        <p className="mt-2 text-[#475569]">Your cart is empty.</p>
        <Link href="/shop" className="abs-btn mt-6 inline-flex h-11 items-center rounded-lg bg-[#f5b301] px-6 text-sm font-extrabold hover:bg-[#e0a200]">
          Browse the catalogue
        </Link>
      </section>
    );
  }

  const chooseFulfilment = (f: Fulfilment) => {
    setFulfilment(f);
    if (f === 'pickup' && payment === 'cod') setPayment('pay_at_pickup');
    if (f === 'delivery' && payment === 'pay_at_pickup') setPayment('cod');
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = 'Enter your name so we know who the order is for.';
    if (!normalisePkPhone(phone)) e.phone = 'Enter a Pakistani mobile number, for example 0300 1234567.';
    if (fulfilment === 'delivery') {
      if (!city.trim()) e.city = 'Enter the city to deliver to.';
      if (address.trim().length < 8) e.address = 'Enter the full address: house or shop, street and area.';
    }
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      const first = (['name', 'phone', 'city', 'address'] as const).find((k) => e[k]);
      if (first) document.getElementById(`co-${first}`)?.focus();
      return;
    }
    setSubmitting(true);
    try {
      const order = await orderGateway.place({
        customer: {
          name: name.trim(),
          phone: normalisePkPhone(phone) as string,
          city: fulfilment === 'delivery' ? city.trim() : 'Karachi',
          address: fulfilment === 'delivery' ? address.trim() : 'Shop pickup',
        },
        fulfilment,
        payment,
        note: cartNote.trim(),
        items: cartItems,
      });
      clearCart();
      setCartNote('');
      router.push(`/orders/confirmation?ref=${encodeURIComponent(order.ref)}`);
    } catch (err) {
      setSubmitting(false);
      setErrors({
        form:
          err instanceof OrderPlacementError
            ? err.message
            : 'The order could not be saved. Please try again, or send it to us on WhatsApp.',
      });
    }
  };

  const describedBy = (k: keyof Errors, hint = false) => (errors[k] ? `co-${k}-error` : hint ? `co-${k}-hint` : undefined);

  return (
    <section className="gold-wrap py-8 sm:py-10">
      <Link href="/cart" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to cart
      </Link>
      <h1 className="gold-display mt-2 text-3xl font-extrabold uppercase sm:text-4xl">Checkout</h1>
      <p className="mt-1 max-w-[60ch] text-[#475569]">
        No account and no card needed. We confirm stock and the final total with you on WhatsApp before anything is sent.
      </p>

      <form onSubmit={onSubmit} noValidate className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-10">
          <fieldset>
            <legend className="text-lg font-extrabold">Your details</legend>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id="co-name" label="Full name" error={errors.name}>
                <input
                  id="co-name"
                  className={inputCls}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={describedBy('name')}
                />
              </Field>
              <Field id="co-phone" label="Mobile / WhatsApp number" error={errors.phone} hint="We confirm the order on this number.">
                <input
                  id="co-phone"
                  className={`${inputCls} tabular`}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="0300 1234567"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={describedBy('phone', true)}
                />
              </Field>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-lg font-extrabold">Delivery or pickup</legend>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Choice
                name="fulfilment"
                value="delivery"
                checked={fulfilment === 'delivery'}
                onChange={() => chooseFulfilment('delivery')}
                icon={Truck}
                title="Deliver to me"
                detail={`Free over ${formatPkr(BUSINESS.freeShippingThresholdPkr)}, otherwise ${formatPkr(BUSINESS.standardShippingPkr)}.`}
              />
              <Choice
                name="fulfilment"
                value="pickup"
                checked={fulfilment === 'pickup'}
                onChange={() => chooseFulfilment('pickup')}
                icon={Store}
                title="Pick up from the shop"
                detail="Bank Arcade, Serai Road. Free. We message you when it is ready."
              />
            </div>

            {fulfilment === 'delivery' ? (
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-[200px_minmax(0,1fr)]">
                <Field id="co-city" label="City" error={errors.city}>
                  <input
                    id="co-city"
                    className={inputCls}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    list="co-city-list"
                    autoComplete="address-level2"
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={describedBy('city')}
                  />
                  <datalist id="co-city-list">
                    {BUSINESS.deliveryCities.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </Field>
                <Field id="co-address" label="Full address" error={errors.address}>
                  <input
                    id="co-address"
                    className={inputCls}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    autoComplete="street-address"
                    placeholder="House or shop, street, area"
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={describedBy('address')}
                  />
                </Field>
              </div>
            ) : null}
          </fieldset>

          <fieldset>
            <legend className="text-lg font-extrabold">Payment</legend>
            <div className="mt-4 grid grid-cols-1 gap-3">
              {fulfilment === 'delivery' ? (
                <Choice
                  name="payment"
                  value="cod"
                  checked={payment === 'cod'}
                  onChange={() => setPayment('cod')}
                  icon={Banknote}
                  title="Cash on delivery"
                  detail="Pay the rider in cash when the parcel arrives."
                />
              ) : (
                <Choice
                  name="payment"
                  value="pay_at_pickup"
                  checked={payment === 'pay_at_pickup'}
                  onChange={() => setPayment('pay_at_pickup')}
                  icon={Store}
                  title="Pay at the shop"
                  detail="Pay cash or by card at the counter when you collect."
                />
              )}
              <Choice
                name="payment"
                value="bank"
                checked={payment === 'bank'}
                onChange={() => setPayment('bank')}
                icon={Landmark}
                title="Bank transfer (IBFT)"
                detail="We send the account details after you order. Share the receipt on WhatsApp and we dispatch."
              />
            </div>
          </fieldset>

          <div>
            <label htmlFor="co-note" className="mb-1.5 block text-lg font-extrabold">
              Note for the shop <span className="text-sm font-semibold text-[#475569]">(optional)</span>
            </label>
            <textarea
              id="co-note"
              rows={3}
              value={cartNote}
              onChange={(e) => setCartNote(e.target.value)}
              placeholder="For example: call before delivery"
              className="w-full rounded-lg border border-[#cbd5e1] bg-white p-3.5 text-base placeholder:text-[#64748b] focus:border-[#0b1f3a] focus:outline-none"
            />
          </div>
        </div>

        <aside className="lg:sticky lg:top-[184px] lg:self-start">
          <GoldOrderSummary items={cartItems} fulfilment={fulfilment} />
          <ul className="mt-3 divide-y divide-[#f1f5f9] rounded-2xl border border-[#e2e8f0] bg-white px-4 text-sm">
            {cartItems.map(({ product: p, qty }) => (
              <li key={p.code} className="flex items-center justify-between gap-3 py-2.5">
                <span className="min-w-0 truncate">
                  <span className="tabular font-bold">{qty} ×</span> {p.brand} {p.model}
                </span>
                <span className="tabular shrink-0 font-semibold">{formatPkr((p.pricePkr ?? 0) * qty)}</span>
              </li>
            ))}
          </ul>
          {errors.form ? (
            <p role="alert" className="mt-3 rounded-lg bg-[#fef2f2] p-3 text-sm font-semibold text-[#b91c1c]">
              {errors.form}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={submitting}
            className="abs-btn mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#f5b301] text-base font-extrabold hover:bg-[#e0a200] disabled:opacity-60"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
            {submitting ? 'Placing order…' : 'Place order'}
          </button>
          <p className="mt-2 text-center text-xs text-[#475569]">Nothing is charged now.</p>
        </aside>
      </form>
    </section>
  );
}
