import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BRANDS, getBrandBySlug } from '@/data/business';
import { ProCatalogBrowser } from '@/components/pro/pro-catalog-browser';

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

export default async function ProBrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();

  return (
    <>
      <section className="border-b border-[#e2e7ed] bg-white py-6">
        <div className="pro-wrap flex flex-wrap items-center justify-between gap-4">
          <div>
            <nav aria-label="Breadcrumb" className="mb-1.5 flex items-center gap-2 text-xs text-[#607080]">
              <Link href="/pro" className="hover:text-[#d91419]">
                Home
              </Link>
              <span>/</span>
              <Link href="/pro/shop" className="hover:text-[#d91419]">
                Brands
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#16202a]">{brand.name}</span>
            </nav>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight text-[#16202a] sm:text-3xl">
                {brand.name} Store
              </h1>
              <span className="rounded bg-[#f1f5f9] px-2.5 py-1 text-xs font-semibold text-[#16202a]">
                {brand.dbSkuCount} Catalog SKUs
              </span>
            </div>
            <p className="mt-1 text-sm text-[#607080]">{brand.specialty}</p>
          </div>

          <div className="flex gap-2 text-xs">
            <Link
              href={`/brands/${brand.slug}`}
              className="rounded-md border border-[#d5dce4] bg-[#f8fafc] px-3 py-1.5 font-semibold text-[#16202a] hover:border-[#16202a]"
            >
              Gold View →
            </Link>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="pro-wrap py-10 text-sm text-[#607080]">Loading brand tools…</div>}>
        <ProCatalogBrowser lockedBrand={brand.name} />
      </Suspense>
    </>
  );
}
