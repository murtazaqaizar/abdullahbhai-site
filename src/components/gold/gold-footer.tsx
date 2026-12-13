import Link from 'next/link';
import { BRANDS, BUSINESS, DEPARTMENTS, waLink } from '@/data/business';

export function GoldFooter() {
  return (
    <footer className="border-t border-[#1e3554] bg-[#0b1f3a] py-12 text-[#cbd5e1]">
      <div className="gold-wrap">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.2fr]">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-1.5">
              <img src="/assets/brand/abs-mark.png" alt="Abdullah Bhai & Sons" className="h-8 w-auto" />
              <span className="gold-display text-sm font-extrabold tracking-wide text-[#0b1f3a] uppercase">
                IMPORTERS &amp; STOCKISTS
              </span>
            </div>
            <p className="max-w-[38ch] text-sm leading-relaxed text-[#cbd5e1]">
              Trusted supplier of INGCO, WADFOW, TOTAL, and FIXTEC power tools, hand tools, and heavy workshop machines at Bank Arcade, Serai Road, Karachi.
            </p>
            <p className="mt-2.5 text-xs text-[#94a3b8]">
              Interactive Prototype · Demo PKR Prices · Cash on Delivery, Bank IBFT &amp; WhatsApp Orders
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-[#f5b301] uppercase">Departments</h3>
            <ul className="flex flex-col gap-2 text-sm text-[#cbd5e1]">
              {DEPARTMENTS.slice(0, 6).map((dept) => (
                <li key={dept.slug}>
                  <Link href={`/departments/${dept.slug}`} className="hover:text-white">
                    {dept.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/shop" className="font-bold text-[#f5b301] hover:underline">
                  View All 9 Departments →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-[#f5b301] uppercase">Trusted Brands</h3>
            <ul className="flex flex-col gap-2 text-sm text-[#cbd5e1]">
              {BRANDS.map((b) => (
                <li key={b.slug}>
                  <Link href={`/brands/${b.slug}`} className="hover:text-white">
                    {b.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/shop?availability=sale" className="text-[#fde68a] hover:underline">
                  Clearance Deals
                </Link>
              </li>
              <li>
                <Link href="/shop?availability=quote" className="text-[#86efac] hover:underline">
                  Bulk / Contractor Quotes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-[#f5b301] uppercase">Serai Road Counter</h3>
            <ul className="flex flex-col gap-2 text-sm text-[#cbd5e1]">
              <li>{BUSINESS.address}</li>
              <li className="font-bold text-white">{BUSINESS.phone}</li>
              <li>{BUSINESS.email}</li>
              <li className="text-xs text-[#94a3b8]">Hours (Placeholder): {BUSINESS.hoursPlaceholder}</li>
              <li className="pt-1">
                <Link href="/visit" className="hover:text-white">Visit and contact</Link>
              </li>
              <li>
                <Link href="/orders/lookup" className="hover:text-white">Track an order</Link>
              </li>
              <li>
                <Link href="/warranty-returns" className="hover:text-white">Warranty and returns</Link>
              </li>
              <li className="pt-1">
                <a
                  href={waLink('Assalam o Alaikum, I would like workshop counter info or directions.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#86efac] hover:underline"
                >
                  Chat on WhatsApp →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#94a3b8]">
          <span>© Abdullah Bhai &amp; Sons · Bank Arcade, Serai Road, Karachi</span>
          <span>No payment gateway — orders via Cash on Delivery, IBFT, Pickup, or WhatsApp</span>
        </div>
      </div>
    </footer>
  );
}
