import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, Mail, MapPin, MessageCircle, Phone, Store, Truck } from 'lucide-react';
import { BUSINESS, formatPkr, waLink } from '@/data/business';

export const metadata: Metadata = {
  title: 'Visit the shop and contact us | Abdullah Bhai & Sons',
  description: `Abdullah Bhai & Sons, ${BUSINESS.address}. Shop pickup, bulk and contractor orders, WhatsApp ${BUSINESS.phone}.`,
};

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Bank Arcade, Serai Road, Karachi`)}`;

export default function VisitPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0b1f3a] text-white">
        <img src="/assets/gold/hero-workshop.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="gold-wrap relative py-12 sm:py-16">
          <h1 className="gold-display text-4xl font-extrabold uppercase italic sm:text-5xl">
            Visit us on <span className="text-[#f5b301]">Serai Road</span>
          </h1>
          <p className="mt-3 max-w-[56ch] text-white/85">
            Compare tools in your hands, collect an online order, or bring a list for a contractor price. Our counter is in Bank Arcade, the hardware market of Karachi.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="abs-btn inline-flex h-12 items-center gap-2 rounded-lg bg-[#f5b301] px-6 text-sm font-extrabold text-[#0b1f3a] hover:bg-[#e0a200]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Get directions
            </a>
            <a href={waLink('Assalam o Alaikum, I would like to visit the shop. Is this item in stock?')} target="_blank" rel="noopener noreferrer" className="abs-btn inline-flex h-12 items-center gap-2 rounded-lg bg-[#15803d] px-6 text-sm font-bold text-white hover:bg-[#166534]">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Check stock before you come
            </a>
          </div>
        </div>
      </section>

      <section className="gold-wrap grid grid-cols-1 gap-6 py-12 md:grid-cols-3">
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6">
          <MapPin className="h-6 w-6 text-[#0b1f3a]" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-extrabold">Address</h2>
          <p className="mt-1 text-[#475569]">{BUSINESS.address}</p>
        </div>
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6">
          <Clock className="h-6 w-6 text-[#0b1f3a]" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-extrabold">Opening hours</h2>
          <p className="mt-1 text-[#475569]" data-assumed>
            {BUSINESS.hoursPlaceholder}
          </p>
          <p className="mt-1 text-xs text-[#64748b]">To be confirmed by the shop.</p>
        </div>
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6">
          <Phone className="h-6 w-6 text-[#0b1f3a]" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-extrabold">Phone and email</h2>
          <p className="mt-1 text-[#475569]">
            <a href={`tel:+${BUSINESS.whatsappDigits}`} className="tabular font-semibold text-[#0b1f3a] hover:underline">
              {BUSINESS.phone}
            </a>{' '}
            (calls and WhatsApp)
          </p>
          <p className="mt-1 break-all text-[#475569]">
            <Mail className="mr-1 inline h-4 w-4" aria-hidden="true" />
            <a href={`mailto:${BUSINESS.email}`} className="hover:underline">
              {BUSINESS.email}
            </a>
          </p>
        </div>
      </section>

      <section className="bg-[#f8fafc] py-12">
        <div className="gold-wrap grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <Store className="h-7 w-7 text-[#0b1f3a]" aria-hidden="true" />
            <h2 className="gold-display mt-3 text-3xl font-extrabold uppercase">Shop pickup</h2>
            <ol className="mt-4 space-y-3 text-[#334155]">
              <li><span className="font-bold text-[#0b1f3a]">1.</span> Choose &ldquo;Pick up from the shop&rdquo; at checkout. Pickup is free.</li>
              <li><span className="font-bold text-[#0b1f3a]">2.</span> We message you on WhatsApp when the order is packed.</li>
              <li><span className="font-bold text-[#0b1f3a]">3.</span> Bring your order number. Pay at the counter, or by bank transfer before you come.</li>
            </ol>
          </div>
          <div>
            <Truck className="h-7 w-7 text-[#0b1f3a]" aria-hidden="true" />
            <h2 className="gold-display mt-3 text-3xl font-extrabold uppercase">Delivery</h2>
            <p className="mt-4 text-[#334155]">
              Free delivery on orders over {formatPkr(BUSINESS.freeShippingThresholdPkr)}. Smaller orders are {formatPkr(BUSINESS.standardShippingPkr)}. Cash on delivery or bank transfer. We confirm every order on WhatsApp before it leaves the shop.
            </p>
            <Link href="/orders/lookup" className="mt-4 inline-flex min-h-11 items-center font-bold underline decoration-[#f5b301] decoration-2 underline-offset-4">
              Track an order
            </Link>
          </div>
        </div>
      </section>

      <section className="gold-wrap py-12">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0b1f3a] p-6 text-white sm:p-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="gold-display text-3xl font-extrabold uppercase">Contractors and resellers</h2>
            <p className="mt-2 max-w-[60ch] text-white/85">
              Send your list with quantities. We reply with a trade price, stock for each line, and a delivery date.
            </p>
          </div>
          <a href={waLink('Assalam o Alaikum, I would like a bulk / trade quote. My list:')} target="_blank" rel="noopener noreferrer" className="abs-btn inline-flex h-12 shrink-0 items-center gap-2 rounded-lg bg-[#f5b301] px-6 text-sm font-extrabold text-[#0b1f3a] hover:bg-[#e0a200]">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send a bulk list
          </a>
        </div>
      </section>
    </>
  );
}
