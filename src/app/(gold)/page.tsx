import Link from 'next/link';
import { ArrowRight, Banknote, Headphones, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { BUSINESS, DEPARTMENTS, formatPkr, waLink } from '@/data/business';
import { getCatalog } from '@/lib/catalog-source';
import { GoldFeaturedSection, GoldHeroProduct, GoldPickupTrigger } from '@/components/gold/gold-home-featured';
import { GoldProductCard } from '@/components/gold/gold-product-card';

export default async function GoldHomePage() {
  const CATALOG = await getCatalog();
  const featuredSkus = [
    'PRD-0234',
    'PRD-0007',
    'PRD-0519',
    'PRD-0381',
    'PRD-0039',
    'PRD-0091',
    'PRD-0015',
    'PRD-0320',
  ]
    .map((code) => CATALOG.find((p) => p.code === code))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const saleProducts = CATALOG.filter((p) => p.mode === 'sale');
  const quoteProducts = CATALOG.filter((p) => p.mode === 'quote');
  const flagship = CATALOG.find((p) => p.code === 'PRD-0381') ?? featuredSkus[0];
  const everydayGear = CATALOG.filter(
    (p) =>
      ['hand-tools', 'tool-sets-kits', 'measuring-layout'].includes(p.departmentSlug) &&
      !featuredSkus.some((f) => f.code === p.code) &&
      (p.mode === 'retail' || p.mode === 'sale')
  ).slice(0, 4);

  return (
    <>
      {/* 1. Reference Industrial Workshop Hero Banner */}
      <section className="relative overflow-hidden bg-[#0b1f3a] text-white" aria-label="Power tools showcase hero">
        {/* Background Tool Workshop Photography */}
        <img
          src="/assets/gold/hero-workshop.jpg"
          alt="Cordless drill and electric angle grinder on workshop bench with golden sparks"
          className="absolute inset-0 h-full w-full object-cover object-right opacity-85"
        />
        {/* Left-to-Right Navy Readability Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0b1f3a]/95 via-[#0b1f3a]/75 to-[#0b1f3a]/25"
          aria-hidden="true"
        />

        {/* Reference Diagonal Gold Accent Corner Shapes */}
        <div
          className="pointer-events-none absolute -top-6 -left-10 hidden h-28 w-24 -skew-x-12 bg-[#f5b301] lg:block"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 -bottom-6 hidden h-24 w-28 -skew-x-12 bg-[#f5b301] lg:block"
          aria-hidden="true"
        />

        <div className="gold-wrap relative z-10 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <h1 className="gold-display text-4xl font-extrabold italic leading-[0.98] tracking-wide uppercase sm:text-5xl lg:text-6xl">
                <span className="block text-white">Power Tools &amp; Hardware</span>
                <span className="mt-1 block text-[#f5b301]">For Every Professional</span>
              </h1>

              <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-semibold text-white/95 sm:text-lg">
                <span>Top Brands</span>
                <span className="text-[#f5b301]" aria-hidden="true">|</span>
                <span>Superior Quality</span>
                <span className="text-[#f5b301]" aria-hidden="true">|</span>
                <span>Best Value</span>
              </p>

              <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-[#cbd5e1]">
                Genuine INGCO, FIXTEC, TOTAL, and WADFOW machines &amp; hand tools stocked at Bank Arcade, Serai Road. Order via Cash on Delivery, IBFT, Shop Pickup, or WhatsApp.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/shop"
                  className="abs-btn inline-flex h-12 items-center gap-2 rounded-lg bg-[#f5b301] px-6 text-sm font-extrabold text-[#0b1f3a] shadow-lg hover:bg-[#e0a200]"
                >
                  <span>Explore Our Range</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={waLink('Assalam o Alaikum, I would like pricing or catalog help from Abdullah Bhai & Sons.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="abs-btn inline-flex h-12 items-center gap-2 rounded-lg border border-white/30 bg-[#0b1f3a]/70 px-5 text-sm font-bold text-white backdrop-blur-sm hover:bg-[#152d4e]"
                >
                  <MessageCircle className="h-4 w-4 text-[#86efac]" aria-hidden="true" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>

            {/* Flagship product with price, ported from Pro's hero (static, no slider) */}
            <div className="hidden justify-end lg:flex">
              <GoldHeroProduct product={flagship} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Reference 3-Way Diagonal Brand Ribbon */}
      <section className="border-b border-[#e2e8f0] bg-[#f1f5f9]" aria-label="Featured tool brands">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.35fr_1fr]">
          {/* Left Gold Wing: INGCO */}
          <Link
            href="/brands/ingco"
            className="flex flex-col items-center justify-center bg-[#f5b301] px-6 py-5 text-center text-[#0b1f3a] transition-colors hover:bg-[#e5a600]"
          >
            <div className="gold-display text-3xl font-extrabold tracking-wider uppercase">INGCO</div>
            <div className="text-xs font-bold text-[#0b1f3a]/85">Make The World In Your Hands</div>
          </Link>

          {/* Center Navy Trapezoid */}
          <div className="gold-ribbon-center flex flex-col items-center justify-center bg-[#0b1f3a] px-6 py-5 text-center text-white">
            <div className="gold-display text-xl font-extrabold tracking-wider uppercase sm:text-2xl">
              Trusted Brands Under One Roof
            </div>
            <div className="mt-1.5 flex items-center gap-3 text-xs font-semibold text-[#cbd5e1]">
              <Link href="/brands/total" className="hover:text-[#f5b301] hover:underline">
                TOTAL Tools
              </Link>
              <span className="text-white/30">·</span>
              <Link href="/brands/wadfow" className="hover:text-[#f5b301] hover:underline">
                WADFOW Tools
              </Link>
            </div>
          </div>

          {/* Right Steel Wing: FIXTEC */}
          <Link
            href="/brands/fixtec"
            className="flex flex-col items-center justify-center bg-[#f1f5f9] px-6 py-5 text-center text-[#0b1f3a] transition-colors hover:bg-[#e2e8f0]"
          >
            <div className="gold-display text-3xl font-extrabold tracking-wider text-[#d91419] uppercase">FIXTEC</div>
            <div className="text-xs font-bold text-[#0b1f3a]">Better Tool, Better Life</div>
          </Link>
        </div>
      </section>

      {/* 4. Reference 4-Column Trust Guarantee Card Bar */}
      <section className="py-8" aria-label="Workshop guarantees">
        <div className="gold-wrap">
          <div className="grid grid-cols-1 divide-y divide-[#e2e8f0] rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <div className="flex items-center gap-4 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0b1f3a] text-[#f5b301]">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#0b1f3a]">Genuine Products</div>
                <div className="text-xs text-[#475569]">100% Original Brands</div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0b1f3a] text-[#f5b301]">
                <Truck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#0b1f3a]">Fast &amp; Reliable</div>
                <div className="text-xs text-[#475569]">Free Delivery {formatPkr(BUSINESS.freeShippingThresholdPkr)}+</div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0b1f3a] text-[#f5b301]">
                <Banknote className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#0b1f3a]">Competitive Prices</div>
                <div className="text-xs text-[#475569]">Zero Gateway · COD &amp; IBFT</div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0b1f3a] text-[#f5b301]">
                <Headphones className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#0b1f3a]">Dedicated Support</div>
                <div className="text-xs text-[#475569]">Serai Road &amp; WhatsApp Help</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Products 4-Column Shelf */}
      <GoldFeaturedSection
        featuredProducts={featuredSkus}
        saleProducts={saleProducts}
        quoteProducts={quoteProducts}
      />

      {/* Everyday workshop shelf (ported from Pro) */}
      <section className="pb-12" aria-labelledby="gold-everyday-heading">
        <div className="gold-wrap">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 id="gold-everyday-heading" className="gold-display text-2xl font-extrabold tracking-wide uppercase sm:text-3xl">
              Hand tools, kits and measuring
            </h2>
            <Link href="/departments/hand-tools" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0b1f3a] underline decoration-[#f5b301] decoration-2 underline-offset-4 hover:underline hover:decoration-[#f5b301] hover:decoration-2 hover:underline-offset-4">
              All hand tools
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {everydayGear.map((p) => (
              <GoldProductCard key={p.code} product={p} view="grid" />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Browse by Department Strip */}
      <section className="pb-12" aria-labelledby="gold-depts-heading">
        <div className="gold-wrap">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#e2e8f0]" aria-hidden="true" />
            <h2
              id="gold-depts-heading"
              className="gold-display text-center text-2xl font-extrabold tracking-wide text-[#0b1f3a] uppercase sm:text-3xl"
            >
              Shop by Department
            </h2>
            <div className="h-px flex-1 bg-[#e2e8f0]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENTS.map((dept) => (
              <Link
                key={dept.slug}
                href={`/departments/${dept.slug}`}
                className="gold-card flex items-center justify-between gap-4 rounded-xl border border-[#e2e8f0] bg-white p-4"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0b1f3a] font-[family-name:var(--font-mono)] text-xs font-bold text-[#f5b301]">
                    {dept.index}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-extrabold text-[#0b1f3a]">{dept.name}</div>
                    <div className="truncate text-xs text-[#64748b]">{dept.description}</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#0b1f3a]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Reference Diagonal-Split Hardhat & Skyline Bottom CTA Banner */}
      <section className="relative overflow-hidden bg-[#0b1f3a] text-white" aria-label="Partner with Abdullah Bhai & Sons">
        <img
          src="/assets/gold/cta-hardhat.jpg"
          alt="Yellow construction safety helmet and leather tool pouch with wrenches against steel skyline"
          className="h-64 w-full object-cover object-center md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[64%] md:object-right"
        />

        {/* Desktop Angled Navy Wedge Overlay */}
        <div className="relative z-10 md:grid md:grid-cols-[1.08fr_0.92fr]">
          <div className="gold-cta-wedge bg-[#0b1f3a] px-6 py-10 sm:px-10 md:border-r-4 md:border-[#f5b301] md:py-14 lg:pl-16">
            <div className="mx-auto max-w-[560px]">
              <h2 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
                Your Trusted Partner for
                <span className="mt-1 block text-3xl font-extrabold text-[#f5b301] sm:text-4xl">
                  Hardware &amp; Power Tools
                </span>
              </h2>
              <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#cbd5e1]">
                Visit {BUSINESS.address} or reach our counter directly on WhatsApp ({BUSINESS.phone}) for contractor orders and same-day dispatch.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={waLink('Assalam o Alaikum, I would like to get in touch with Abdullah Bhai & Sons regarding an order.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="abs-btn inline-flex h-11 items-center gap-2 rounded-lg bg-[#f5b301] px-6 text-sm font-extrabold text-[#0b1f3a] shadow-lg hover:bg-[#e0a200]"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <GoldPickupTrigger />
              </div>
            </div>
          </div>
          <div className="hidden md:block" aria-hidden="true" />
        </div>
      </section>
    </>
  );
}
