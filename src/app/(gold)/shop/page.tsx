import { Suspense } from 'react';
import Link from 'next/link';
import { GoldCatalogBrowser } from '@/components/gold/gold-catalog-browser';
import { getCatalog } from '@/lib/catalog-source';

export const metadata = {
  title: 'All Power & Hand Tools | Abdullah Bhai & Sons',
  description: 'Explore genuine INGCO, FIXTEC, TOTAL, and WADFOW tools at Abdullah Bhai & Sons, Bank Arcade, Serai Road, Karachi.',
};

export default async function GoldShopPage() {
  const CATALOG = await getCatalog();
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
              <span className="font-semibold text-[#f5b301]">All Tools ({CATALOG.length})</span>
            </nav>
            <h1 className="gold-display text-3xl font-extrabold tracking-wide uppercase sm:text-4xl">
              Power Tools &amp; Hardware Catalog
            </h1>
          </div>
          <Link
            href="/shop?availability=quote"
            className="rounded-lg bg-[#f5b301] px-4 py-2 text-sm font-extrabold text-[#0b1f3a] hover:bg-[#e0a200]"
          >
            View Heavy / Quote-Only →
          </Link>
        </div>
      </section>

      <Suspense fallback={<div className="gold-wrap py-10 text-sm text-[#64748b]">Loading tools catalog…</div>}>
        <GoldCatalogBrowser />
      </Suspense>
    </>
  );
}
