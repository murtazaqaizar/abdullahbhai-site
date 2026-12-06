import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BRANDS, getBrandBySlug } from '@/data/business';
import { GoldCatalogBrowser } from '@/components/gold/gold-catalog-browser';

export function generateStaticParams() {
  return BRANDS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) return { title: 'Brand Not Found | Abdullah Bhai & Sons' };
  return {
    title: `${brand.name} Tools | Abdullah Bhai & Sons`,
    description: brand.specialty,
  };
}

export default async function GoldBrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();

  return (
    <>
      <section className="border-b border-[#e2e8f0] bg-[#0b1f3a] py-7 text-white">
        <div className="gold-wrap flex flex-wrap items-center justify-between gap-4">
          <div>
            <nav aria-label="Breadcrumb" className="mb-1.5 flex items-center gap-2 text-xs text-[#cbd5e1]">
              <Link href="/" className="hover:text-[#f5b301]">
                Home
              </Link>
              <span>/</span>
              <Link href="/shop" className="hover:text-[#f5b301]">
                Brands
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#f5b301]">{brand.name}</span>
            </nav>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="gold-display text-3xl font-extrabold tracking-wide uppercase sm:text-4xl">
                {brand.name} Store
              </h1>
              <span className="rounded bg-[#f5b301] px-2.5 py-1 text-xs font-extrabold text-[#0b1f3a]">
                {brand.dbSkuCount} Catalog SKUs
              </span>
            </div>
            <p className="mt-1 text-sm text-[#cbd5e1]">{brand.specialty}</p>
          </div>

          <div className="flex gap-2 text-xs">
            <Link
              href={`/pro/brands/${brand.slug}`}
              className="rounded-md border border-white/25 px-3 py-1.5 font-semibold text-white hover:bg-white/10"
            >
              Pro View →
            </Link>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="gold-wrap py-10 text-sm text-[#64748b]">Loading brand tools…</div>}>
        <GoldCatalogBrowser lockedBrand={brand.name} />
      </Suspense>
    </>
  );
}
