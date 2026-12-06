import { Suspense } from 'react';
import Link from 'next/link';
import { ProCatalogBrowser } from '@/components/pro/pro-catalog-browser';
import { CATALOG } from '@/data/catalog';

export const metadata = {
  title: 'All Workshop Tools | Abdullah Bhai & Sons',
  description: 'Browse all INGCO, WADFOW, TOTAL, and FIXTEC tools with instant department, brand, price, and stock filtering.',
};

export default function ProShopPage() {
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
              <span className="font-semibold text-[#16202a]">All Tools ({CATALOG.length})</span>
            </nav>
            <h1 className="text-2xl font-bold tracking-tight text-[#16202a] sm:text-3xl">
              Shop All Power &amp; Hand Tools
            </h1>
          </div>
          <Link
            href="/pro/shop?availability=quote"
            className="rounded-md border border-[#15803d] bg-[#f0fdf4] px-4 py-2 text-sm font-semibold text-[#15803d] hover:bg-[#dcfce7]"
          >
            View Heavy / Quote-Only →
          </Link>
        </div>
      </section>

      <Suspense fallback={<div className="pro-wrap py-10 text-sm text-[#607080]">Loading tools catalog…</div>}>
        <ProCatalogBrowser />
      </Suspense>
    </>
  );
}
