import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DEPARTMENTS, getDepartmentBySlug } from '@/data/business';
import { ProCatalogBrowser } from '@/components/pro/pro-catalog-browser';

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

export default async function ProDepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) notFound();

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
                Departments
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#16202a]">{dept.name}</span>
            </nav>
            <h1 className="text-2xl font-bold tracking-tight text-[#16202a] sm:text-3xl">
              {dept.name}
            </h1>
            <p className="mt-1 text-sm text-[#607080]">{dept.description}</p>
          </div>

          <div className="flex gap-2 text-xs">
            <Link
              href={`/departments/${dept.slug}`}
              className="rounded-md border border-[#d5dce4] bg-[#f8fafc] px-3 py-1.5 font-semibold text-[#16202a] hover:border-[#16202a]"
            >
              Gold View →
            </Link>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="pro-wrap py-10 text-sm text-[#607080]">Loading department tools…</div>}>
        <ProCatalogBrowser lockedDepartment={dept.slug} />
      </Suspense>
    </>
  );
}
