import Link from 'next/link';
import { BRANDS, BUSINESS, DEPARTMENTS, waLink } from '@/data/business';

export function ProFooter() {
  return (
    <footer className="border-t border-[#e2e7ed] bg-[#16202a] py-12 text-[#d6dde6]">
      <div className="pro-wrap">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <div className="mb-3 inline-flex items-center rounded-md bg-white px-3 py-1.5">
              <img src="/assets/brand/abs-mark.png" alt="Abdullah Bhai & Sons" className="h-8 w-auto" />
            </div>
            <p className="max-w-[38ch] text-sm leading-relaxed text-[#b0bcc8]">
              Power tools, cordless machines, hand tools, tool kits, and heavy workshop gear at Bank Arcade, Serai Road, Karachi.
            </p>
            <p className="mt-2.5 text-xs text-[#94a3b8]">
              Interactive Prototype · Demo PKR Prices · Cash on Delivery, Bank IBFT &amp; WhatsApp Orders
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/"
                className="rounded-md border border-[#f5b301]/40 bg-[#f5b301]/15 px-3 py-1.5 text-xs font-semibold text-[#f5b301] hover:bg-[#f5b301]/25"
              >
                Switch to Gold Storefront →
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-white uppercase">Departments</h3>
            <ul className="flex flex-col gap-2 text-sm text-[#b0bcc8]">
              {DEPARTMENTS.slice(0, 6).map((dept) => (
                <li key={dept.slug}>
                  <Link href={`/pro/departments/${dept.slug}`} className="hover:text-white">
                    {dept.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/pro/shop" className="font-semibold text-[#fca5a5] hover:underline">
                  View All 9 Departments →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-white uppercase">Authorized Brands</h3>
            <ul className="flex flex-col gap-2 text-sm text-[#b0bcc8]">
              {BRANDS.map((b) => (
                <li key={b.slug}>
                  <Link href={`/pro/brands/${b.slug}`} className="hover:text-white">
                    {b.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/pro/shop?availability=sale" className="text-[#fca5a5] hover:underline">
                  Clearance Deals
                </Link>
              </li>
              <li>
                <Link href="/pro/shop?availability=quote" className="text-[#86efac] hover:underline">
                  Bulk / Contractor Quotes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-white uppercase">Serai Road Counter</h3>
            <ul className="flex flex-col gap-2 text-sm text-[#b0bcc8]">
              <li>{BUSINESS.address}</li>
              <li className="font-semibold text-white">{BUSINESS.phone}</li>
              <li>{BUSINESS.email}</li>
              <li className="text-xs text-[#94a3b8]">Hours (Placeholder): {BUSINESS.hoursPlaceholder}</li>
              <li className="pt-1">
                <a
                  href={waLink('Assalam o Alaikum, I would like workshop counter info or directions.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#86efac] hover:underline"
                >
                  Message on WhatsApp →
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
