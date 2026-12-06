import Link from 'next/link';
import { Banknote, Building2, ChevronRight, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { BRANDS, BUSINESS, DEPARTMENTS, formatPkr, waLink } from '@/data/business';
import { CATALOG } from '@/data/catalog';
import { ProHeroSlider, HeroSlideData } from '@/components/pro/pro-hero-slider';
import { ProPickupBarButton, ProTabbedShelf } from '@/components/pro/pro-home-shelves';
import { ProProductCard } from '@/components/pro/pro-product-card';

export default function ProHomePage() {
  const findSku = (code: string) => CATALOG.find((p) => p.code === code) || CATALOG[0];

  const heroSlides: HeroSlideData[] = [
    {
      eyebrow: 'Flagship Cordless 20V',
      headline: 'INGCO Brushless Impact Wrench 550Nm',
      subcopy:
        'High-torque 20V Li-Ion drive with dual battery pack readiness. Order now via Cash on Delivery or Serai Road Pickup.',
      ctaLabel: 'Add to Cart',
      ctaHref: `/pro/products/${findSku('PRD-0381').slug}`,
      product: findSku('PRD-0381'),
      accent: 'dark',
    },
    {
      eyebrow: 'Workshop Markdown · Save 12%',
      headline: 'FIXTEC 5" 1200W Variable Speed Grinder',
      subcopy:
        'Precision variable RPM angle grinder for steel fabrication and site masonry at workshop counter pricing.',
      ctaLabel: 'Add to Cart',
      ctaHref: `/pro/products/${findSku('PRD-0007').slug}`,
      product: findSku('PRD-0007'),
      accent: 'red',
    },
    {
      eyebrow: 'Contractor & Heavy Machinery',
      headline: 'Industrial Welders & Bulk Site Procurement',
      subcopy:
        'Request quantity-based commercial quotations for inverter welders, pillar drills, and batch site kits via WhatsApp.',
      ctaLabel: 'Request Bulk Quote',
      ctaHref: `/pro/products/${findSku('PRD-0516').slug}`,
      product: findSku('PRD-0516'),
      accent: 'green',
    },
  ];

  const featuredPowerTools = [
    'PRD-0381',
    'PRD-0234',
    'PRD-0007',
    'PRD-0039',
    'PRD-0091',
    'PRD-0015',
    'PRD-0320',
    'PRD-0531',
  ]
    .map((code) => CATALOG.find((p) => p.code === code))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const saleProducts = CATALOG.filter((p) => p.mode === 'sale');
  const quoteProducts = CATALOG.filter((p) => p.mode === 'quote');

  const everydayGear = CATALOG.filter(
    (p) =>
      (p.departmentSlug === 'hand-tools' ||
        p.departmentSlug === 'tool-sets-kits' ||
        p.departmentSlug === 'washers-vacuums' ||
        p.departmentSlug === 'measuring-layout') &&
      !featuredPowerTools.some((f) => f.code === p.code) &&
      (p.mode === 'retail' || p.mode === 'sale')
  ).slice(0, 4);

  return (
    <div className="pro-wrap">
      {/* 1. Clean Two-Column Storefront Hero (Departments Menu + Interactive Hero Slider) */}
      <section className="pt-6 pb-4" aria-label="Departments and featured promotions">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[260px_1fr]">
          {/* Clean 9-Department Navigation Card (Desktop) */}
          <aside className="hidden overflow-hidden rounded-xl border border-[#e2e7ed] bg-white lg:flex lg:flex-col lg:justify-between">
            <div>
              <div className="border-b border-[#e2e7ed] bg-[#f8fafc] px-4 py-3 text-xs font-bold tracking-wider text-[#16202a] uppercase">
                Shop by Department
              </div>
              <nav aria-label="Departments">
                <ul className="divide-y divide-[#f1f5f9]">
                  {DEPARTMENTS.map((dept) => (
                    <li key={dept.slug}>
                      <Link
                        href={`/pro/departments/${dept.slug}`}
                        className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-[#16202a] transition-colors hover:bg-[#f8fafc] hover:text-[#d91419]"
                      >
                        <span className="truncate">{dept.shortName}</span>
                        <ChevronRight className="h-4 w-4 shrink-0 text-[#94a3b8]" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <Link
              href="/pro/shop"
              className="border-t border-[#e2e7ed] bg-[#f8fafc] px-4 py-3 text-center text-sm font-semibold text-[#d91419] hover:bg-[#fef2f2]"
            >
              Browse All {CATALOG.length} Tools →
            </Link>
          </aside>

          {/* Clean Full-Scale Hero Slider */}
          <ProHeroSlider slides={heroSlides} />
        </div>
      </section>

      {/* 2. Clean 4-Card Trust & Ordering Strip */}
      <section className="py-4" aria-label="Ordering and dispatch guarantees">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-3.5 rounded-xl border border-[#e2e7ed] bg-white p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#fef2f2] text-[#d91419]">
              <Truck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#16202a]">Free Delivery Available</div>
              <div className="text-xs text-[#607080]">Orders {formatPkr(BUSINESS.freeShippingThresholdPkr)}+ across Karachi</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-[#e2e7ed] bg-white p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#f0fdf4] text-[#15803d]">
              <Banknote className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#16202a]">Zero Gateway Fees</div>
              <div className="text-xs text-[#607080]">Pay via Cash on Delivery or Direct IBFT</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-[#e2e7ed] bg-white p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#f1f5f9] text-[#16202a]">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#16202a]">Serai Road Shop Pickup</div>
              <div className="text-xs text-[#607080]">Inspect &amp; pay at Shop #37-38, Bank Arcade</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-[#e2e7ed] bg-white p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#fef2f2] text-[#d91419]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#16202a]">Authorized Brands</div>
              <div className="text-xs text-[#607080]">Genuine INGCO, WADFOW, TOTAL &amp; FIXTEC</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Shop by Brand (Clean 4-Column Retail Cards) */}
      <section className="py-6" aria-labelledby="pro-brands-heading">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <div>
            <h2 id="pro-brands-heading" className="text-xl font-bold tracking-tight text-[#16202a] sm:text-2xl">
              Shop by Brand
            </h2>
            <p className="mt-1 text-sm text-[#607080]">
              Trusted industrial and workshop tool lines stocked at Abdullah Bhai &amp; Sons.
            </p>
          </div>
          <Link href="/pro/shop" className="text-sm font-semibold text-[#d91419] hover:underline">
            All Brands →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BRANDS.map((brand) => (
            <Link
              key={brand.slug}
              href={`/pro/brands/${brand.slug}`}
              className="pro-card flex flex-col justify-between rounded-xl border border-[#e2e7ed] bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-lg font-extrabold tracking-tight text-[#16202a]">{brand.name}</span>
                  <span className="rounded bg-[#f1f5f9] px-2.5 py-0.5 text-xs font-semibold text-[#425263]">
                    {brand.dbSkuCount} SKUs
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-[#607080]">{brand.specialty}</p>
              </div>
              <div className="mt-4 text-sm font-semibold text-[#d91419]">
                Shop {brand.name} →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Featured Power & Cordless Tools (4-Column Full Scale) */}
      <section className="py-6" aria-labelledby="pro-featured-heading">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2 id="pro-featured-heading" className="text-xl font-bold tracking-tight text-[#16202a] sm:text-2xl">
              Featured Workshop &amp; Power Tools
            </h2>
            <p className="mt-1 text-sm text-[#607080]">
              Popular 20V cordless drills, angle grinders, master tool kits, and hand tools ready to dispatch.
            </p>
          </div>
          <Link href="/pro/shop" className="text-sm font-semibold text-[#d91419] hover:underline">
            Explore All {CATALOG.length} Tools →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredPowerTools.map((p) => (
            <ProProductCard key={p.code} product={p} view="grid" />
          ))}
        </div>
      </section>

      {/* 5. Interactive Tabbed Clearance & Heavy/Quote Shelf */}
      <ProTabbedShelf saleProducts={saleProducts} quoteProducts={quoteProducts} />

      {/* 6. Hand Tools, Sets & Measuring Gear Shelf */}
      <section className="py-6" aria-labelledby="pro-workshop-heading">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2 id="pro-workshop-heading" className="text-xl font-bold tracking-tight text-[#16202a] sm:text-2xl">
              Hand Tools, Kits &amp; Garage Washers
            </h2>
            <p className="mt-1 text-sm text-[#607080]">
              Everyday workshop essentials backed by direct Serai Road counter stock.
            </p>
          </div>
          <Link href="/pro/departments/hand-tools" className="text-sm font-semibold text-[#d91419] hover:underline">
            View Hand Tools →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {everydayGear.map((p) => (
            <ProProductCard key={p.code} product={p} view="grid" />
          ))}
        </div>
      </section>

      {/* 7. Clean Serai Road Store & WhatsApp Desk Strip */}
      <section className="pt-4 pb-12" aria-label="Visit Bank Arcade Serai Road store">
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-[#e2e7ed] bg-white p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <div className="text-xs font-bold tracking-wider text-[#d91419] uppercase">
              Visit Our Physical Store · Karachi
            </div>
            <h2 className="mt-1.5 text-xl font-bold text-[#16202a] sm:text-2xl">
              Abdullah Bhai &amp; Sons — {BUSINESS.address}
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm text-[#607080]">
              Compare tools in person, arrange contractor quantities, or pick up online reservations at our Serai Road counter ({BUSINESS.hoursPlaceholder} — placeholder hours).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ProPickupBarButton />
            <a
              href={waLink('Assalam o Alaikum, I would like directions or stock info for Bank Arcade, Serai Road.')}
              target="_blank"
              rel="noopener noreferrer"
              className="abs-btn inline-flex h-11 items-center gap-2 rounded-md bg-[#15803d] px-5 text-sm font-semibold text-white hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
