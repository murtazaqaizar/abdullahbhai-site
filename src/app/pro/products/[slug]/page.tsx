import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { getDepartmentBySlug } from '@/data/business';
import { CATALOG, getProductBySlug, getProductDetailData, getRelatedProducts } from '@/data/catalog';
import { ProProductGallery } from '@/components/pro/pro-product-gallery';
import { ProPdpBuyBox, ProRecentlyViewed } from '@/components/pro/pro-pdp-client';
import { ProProductReviews } from '@/components/pro/pro-product-reviews';
import { ProProductCard } from '@/components/pro/pro-product-card';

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

export default async function ProProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const dept = getDepartmentBySlug(product.departmentSlug);
  const deptName = dept?.name ?? 'Workshop Tools';
  const detail = getProductDetailData(product);
  const related = getRelatedProducts(product, 4);

  const cornerBadge =
    product.mode === 'quote'
      ? { label: 'Bulk Quote', cls: 'bg-[#16202a] text-white' }
      : product.mode === 'oos'
      ? { label: 'Out of Stock', cls: 'bg-[#f1f5f9] text-[#475569] border border-[#cbd5e1]' }
      : product.mode === 'sale' && product.savePct
      ? { label: `Save ${product.savePct}%`, cls: 'bg-[#d91419] text-white' }
      : null;

  return (
    <>
      {/* Comfort Breadcrumb + Storefront Switcher */}
      <section className="border-b border-[#e2e7ed] bg-white py-3.5">
        <div className="pro-wrap flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#607080]">
            <Link href="/pro" className="hover:text-[#d91419]">
              Home
            </Link>
            <span>/</span>
            <Link href="/pro/shop" className="hover:text-[#d91419]">
              Catalog
            </Link>
            <span>/</span>
            <Link href={`/pro/departments/${product.departmentSlug}`} className="hover:text-[#d91419]">
              {deptName}
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#16202a]">{product.model}</span>
          </nav>

          <div className="flex gap-2 text-xs">
            <Link
              href={`/products/${product.slug}`}
              className="rounded-md border border-[#d5dce4] bg-[#f8fafc] px-2.5 py-1 font-semibold text-[#16202a] hover:border-[#16202a]"
            >
              Gold View →
            </Link>
          </div>
        </div>
      </section>

      {/* Clean Full-Scale Two-Column Product Hero (Gallery + Buy Box) */}
      <section className="py-8">
        <div className="pro-wrap grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProProductGallery images={detail.gallery} badge={cornerBadge} />
          </div>

          <div className="lg:col-span-6">
            <ProPdpBuyBox product={product} deptName={deptName} />
          </div>
        </div>
      </section>

      {/* Two-Column Technical Specifications & Workshop Notes */}
      <section className="pb-10" aria-label="Technical specifications and workshop notes">
        <div className="pro-wrap grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-xl border border-[#e2e7ed] bg-white lg:col-span-7">
            <div className="border-b border-[#e2e7ed] bg-[#f8fafc] px-5 py-3.5 text-sm font-bold text-[#16202a]">
              Technical Specifications
            </div>
            <table className="w-full border-collapse text-left text-sm">
              <tbody className="divide-y divide-[#f1f5f9]">
                {detail.specRows.map((row, idx) => (
                  <tr key={row.label} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#f8fafc]/70'}>
                    <th scope="row" className="w-44 px-5 py-3 font-semibold text-[#425263]">
                      {row.label}
                    </th>
                    <td className="px-5 py-3 text-[#16202a]">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-[#e2e7ed] bg-white p-6 lg:col-span-5">
            <h2 className="text-sm font-bold text-[#16202a] uppercase">Workshop Notes &amp; Highlights</h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-[#425263]">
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
      <ProProductReviews product={product} />

      {/* 4-Column Related Workshop Tools */}
      <section className="border-t border-[#e2e7ed] bg-[#f6f7f9] py-10">
        <div className="pro-wrap">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-bold text-[#16202a]">Related Workshop Tools</h2>
            <Link
              href={`/pro/departments/${product.departmentSlug}`}
              className="text-sm font-semibold text-[#d91419] hover:underline"
            >
              View All {deptName} →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProProductCard key={item.code} product={item} view="grid" />
            ))}
          </div>
        </div>
      </section>

      {/* 4-Column Recently Viewed */}
      <ProRecentlyViewed currentCode={product.code} />
    </>
  );
}
