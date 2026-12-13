import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { getDepartmentBySlug } from '@/data/business';
import { CATALOG, getProductBySlug, getProductDetailData, getRelatedProducts } from '@/data/catalog';
import { GoldProductGallery } from '@/components/gold/gold-product-gallery';
import { GoldPdpBuyBox, GoldRecentlyViewed } from '@/components/gold/gold-pdp-client';
import { GoldProductReviews } from '@/components/gold/gold-product-reviews';
import { GoldProductCard } from '@/components/gold/gold-product-card';

export function generateStaticParams() {
  return CATALOG.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found | Abdullah Bhai & Sons' };
  return {
    title: `${product.brand} ${product.name} (${product.model}) | Abdullah Bhai & Sons`,
    description: product.summary,
  };
}

export default async function GoldProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const dept = getDepartmentBySlug(product.departmentSlug);
  const deptName = dept?.name ?? 'Workshop Tools';
  const detail = getProductDetailData(product);
  const related = getRelatedProducts(product, 4);

  const cornerBadge =
    product.mode === 'quote'
      ? { label: 'Bulk Quote', cls: 'bg-[#0b1f3a] text-[#f5b301]' }
      : product.mode === 'oos'
      ? { label: 'Out of Stock', cls: 'bg-[#f1f5f9] text-[#475569] border border-[#cbd5e1]' }
      : product.mode === 'sale' && product.savePct
      ? { label: `Save ${product.savePct}%`, cls: 'bg-[#d91419] text-white' }
      : product.featured
      ? { label: 'NEW', cls: 'bg-[#f5b301] text-[#0b1f3a]' }
      : null;

  return (
    <>
      {/* Comfort Breadcrumb + Storefront Switcher */}
      <section className="border-b border-[#e2e8f0] bg-[#f8fafc] py-3.5">
        <div className="gold-wrap flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#64748b]">
            <Link href="/" className="hover:text-[#0b1f3a]">
              Home
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-[#0b1f3a]">
              Catalog
            </Link>
            <span>/</span>
            <Link href={`/departments/${product.departmentSlug}`} className="hover:text-[#0b1f3a]">
              {deptName}
            </Link>
            <span>/</span>
            <span className="font-bold text-[#0b1f3a]">{product.model}</span>
          </nav>

          <div className="flex gap-2 text-xs">
            <Link
              href={`/pro/products/${product.slug}`}
              className="rounded-md border border-[#cbd5e1] bg-white px-2.5 py-1 font-semibold text-[#0b1f3a] hover:border-[#0b1f3a]"
            >
              Pro View →
            </Link>
          </div>
        </div>
      </section>

      {/* Two-Column Gallery + Buy Box Split */}
      <section className="py-8">
        <div className="gold-wrap grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <GoldProductGallery images={detail.gallery} badge={cornerBadge} />
          </div>

          <div className="lg:col-span-6">
            <GoldPdpBuyBox product={product} deptName={deptName} />
          </div>
        </div>
      </section>

      {/* Technical Specifications & Workshop Notes */}
      <section className="pb-10" aria-label="Technical specifications and workshop notes">
        <div className="gold-wrap grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white lg:col-span-7">
            <div className="border-b border-[#e2e8f0] bg-[#0b1f3a] px-5 py-3.5 text-sm font-extrabold text-[#f5b301] uppercase">
              Technical Specifications
            </div>
            <table className="w-full border-collapse text-left text-sm">
              <tbody className="divide-y divide-[#f1f5f9]">
                {detail.specRows.map((row, idx) => (
                  <tr key={row.label} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#f8fafc]'}>
                    <th scope="row" className="w-44 px-5 py-3 font-bold text-[#475569]">
                      {row.label}
                    </th>
                    <td className="px-5 py-3 text-[#0b1f3a]">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6 lg:col-span-5">
            <h2 className="text-sm font-extrabold text-[#0b1f3a] uppercase">Workshop Notes &amp; Highlights</h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-[#475569]">
              {detail.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Owner-Moderated Honest Reviews */}
      <GoldProductReviews product={product} />

      {/* 4-Column Related Workshop Tools */}
      <section className="border-t border-[#e2e8f0] bg-[#f8fafc] py-10">
        <div className="gold-wrap">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2 className="gold-display text-2xl font-extrabold text-[#0b1f3a] uppercase">Related Workshop Tools</h2>
            <Link
              href={`/departments/${product.departmentSlug}`}
              className="text-sm font-bold text-[#0b1f3a] hover:underline hover:decoration-[#f5b301] hover:decoration-2 hover:underline-offset-4"
            >
              View All {deptName} →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <GoldProductCard key={item.code} product={item} view="grid" />
            ))}
          </div>
        </div>
      </section>

      {/* 4-Column Recently Viewed */}
      <GoldRecentlyViewed currentCode={product.code} />
    </>
  );
}
