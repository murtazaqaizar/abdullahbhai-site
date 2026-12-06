import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DEPARTMENTS, getDepartmentBySlug } from '@/data/business';
import { GoldCatalogBrowser } from '@/components/gold/gold-catalog-browser';

export function generateStaticParams() {
  return DEPARTMENTS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) return { title: 'Department Not Found | Abdullah Bhai & Sons' };
  return {
    title: `${dept.name} | Abdullah Bhai & Sons`,
    description: dept.description,
  };
}

export default async function GoldDepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) notFound();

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
                Products
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#f5b301]">{dept.name}</span>
            </nav>
            <h1 className="gold-display text-3xl font-extrabold tracking-wide uppercase sm:text-4xl">
              {dept.name}
            </h1>
            <p className="mt-1 text-sm text-[#cbd5e1]">{dept.description}</p>
          </div>

          <div className="flex gap-2 text-xs">
            <Link
              href={`/pro/departments/${dept.slug}`}
              className="rounded-md border border-white/25 px-3 py-1.5 font-semibold text-white hover:bg-white/10"
            >
              Pro View →
            </Link>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="gold-wrap py-10 text-sm text-[#64748b]">Loading department tools…</div>}>
        <GoldCatalogBrowser lockedDepartment={dept.slug} />
      </Suspense>
    </>
  );
}
