'use client';

import React, { useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { BRANDS, BrandName, DEPARTMENTS, DepartmentSlug } from '@/data/business';
import { AvailabilityFilter, SortOption, filterCatalog } from '@/data/catalog';
import { useCatalog } from '@/context/catalog-context';
import { GoldProductCard } from './gold-product-card';

interface GoldCatalogBrowserProps {
  lockedDepartment?: DepartmentSlug;
  lockedBrand?: BrandName;
}

const AVAILABILITY_OPTIONS: Array<{ key: AvailabilityFilter; label: string }> = [
  { key: 'in_stock', label: 'In Stock Only' },
  { key: 'sale', label: 'On Sale' },
  { key: 'quote', label: 'Bulk Quote' },
  { key: 'out_of_stock', label: 'Out of Stock' },
];

const SORT_OPTIONS: Array<{ key: SortOption; label: string }> = [
  { key: 'featured', label: 'Featured' },
  { key: 'stock_first', label: 'In Stock First' },
  { key: 'price_asc', label: 'Price: Low to High' },
  { key: 'price_desc', label: 'Price: High to Low' },
  { key: 'name_asc', label: 'Alphabetical A–Z' },
  { key: 'brand_asc', label: 'Brand A–Z' },
];

const PRICE_PRESETS: Array<{ label: string; min: string; max: string }> = [
  { label: 'Under Rs. 2,000', min: '', max: '2000' },
  { label: 'Rs. 2,000 – 15,000', min: '2000', max: '15000' },
  { label: 'Rs. 15,000 – 40,000', min: '15000', max: '40000' },
  { label: 'Rs. 40,000+', min: '40000', max: '' },
];

export function GoldCatalogBrowser({ lockedDepartment, lockedBrand }: GoldCatalogBrowserProps) {
  const router = useRouter();
  const catalog = useCatalog();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const qParam = searchParams.get('q') || '';
  const deptParam = lockedDepartment || searchParams.get('dept') || 'all';
  const brandRaw = searchParams.get('brand') || '';
  const availRaw = searchParams.get('availability') || '';
  const minRaw = searchParams.get('minPrice') || '';
  const maxRaw = searchParams.get('maxPrice') || '';
  const sortParam = (searchParams.get('sort') || 'featured') as SortOption;

  const brandsParam = useMemo(
    () =>
      lockedBrand
        ? [lockedBrand]
        : brandRaw
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
    [lockedBrand, brandRaw]
  );

  const availParam = useMemo(
    () =>
      availRaw
        .split(',')
        .map((s) => s.trim())
        .filter((s): s is AvailabilityFilter =>
          ['in_stock', 'sale', 'quote', 'out_of_stock'].includes(s)
        ),
    [availRaw]
  );

  const minPrice = minRaw && !Number.isNaN(Number(minRaw)) ? Number(minRaw) : null;
  const maxPrice = maxRaw && !Number.isNaN(Number(maxRaw)) ? Number(maxRaw) : null;

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([k, v]) => {
      if (v === null || v === '') next.delete(k);
      else next.set(k, v);
    });
    const qs = next.toString();
    router.push(`${pathname}${qs ? `?${qs}` : ''}`, { scroll: false });
  };

  const toggleBrand = (b: BrandName) => {
    const cur = new Set(brandsParam);
    if (cur.has(b)) cur.delete(b);
    else cur.add(b);
    updateParams({ brand: cur.size > 0 ? Array.from(cur).join(',') : null });
  };

  const toggleAvail = (a: AvailabilityFilter) => {
    const cur = new Set(availParam);
    if (cur.has(a)) cur.delete(a);
    else cur.add(a);
    updateParams({ availability: cur.size > 0 ? Array.from(cur).join(',') : null });
  };

  const resetAll = () => {
    router.push(pathname, { scroll: false });
  };

  const results = useMemo(
    () =>
      filterCatalog(catalog, {
        q: qParam,
        dept: deptParam,
        brands: brandsParam,
        availability: availParam,
        minPrice,
        maxPrice,
        sort: sortParam,
      }),
    [catalog, qParam, deptParam, brandsParam, availParam, minPrice, maxPrice, sortParam]
  );

  const filterSidebarContent = (
    <div className="flex flex-col gap-5 text-sm">
      <div>
        <label htmlFor="gold-filter-q" className="mb-2 block text-xs font-bold tracking-wider text-[#64748b] uppercase">
          Search Catalog
        </label>
        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#64748b]" aria-hidden="true" />
          <input
            id="gold-filter-q"
            type="search"
            value={qParam}
            onChange={(e) => updateParams({ q: e.target.value })}
            placeholder="Tool, model, SKU…"
            className="h-10 w-full rounded-lg border border-[#cbd5e1] bg-[#f8fafc] pr-3 pl-9 text-base text-[#0b1f3a] placeholder:text-[#64748b] sm:text-sm"
          />
        </div>
      </div>

      {!lockedDepartment ? (
        <div>
          <div className="mb-2 text-xs font-bold tracking-wider text-[#64748b] uppercase">
            Department
          </div>
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => updateParams({ dept: null })}
              className={`rounded-lg px-3 py-2 text-left text-sm font-semibold ${
                deptParam === 'all' ? 'bg-[#0b1f3a] text-[#f5b301]' : 'text-[#475569] hover:bg-[#f1f5f9]'
              }`}
            >
              All 9 Departments
            </button>
            {DEPARTMENTS.map((d) => (
              <button
                key={d.slug}
                type="button"
                onClick={() => updateParams({ dept: d.slug })}
                className={`rounded-lg px-3 py-1.5 text-left text-sm ${
                  deptParam === d.slug ? 'bg-[#0b1f3a] font-bold text-[#f5b301]' : 'text-[#475569] hover:bg-[#f1f5f9]'
                }`}
              >
                {d.shortName}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {!lockedBrand ? (
        <div>
          <div className="mb-2 text-xs font-bold tracking-wider text-[#64748b] uppercase">
            Brands
          </div>
          <div className="flex flex-col gap-1.5">
            {BRANDS.map((b) => {
              const active = brandsParam.includes(b.name);
              return (
                <label key={b.slug} className="flex cursor-pointer items-center justify-between rounded-md px-2 py-1.5 hover:bg-[#f8fafc]">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => toggleBrand(b.name)}
                      className="h-4 w-4 accent-[#0b1f3a]"
                    />
                    <span className="font-bold text-[#0b1f3a]">{b.name}</span>
                  </span>
                  <span className="text-xs text-[#64748b]">{b.dbSkuCount}</span>
                </label>
              );
            })}
          </div>
        </div>
      ) : null}

      <div>
        <div className="mb-2 text-xs font-bold tracking-wider text-[#64748b] uppercase">
          Availability
        </div>
        <div className="flex flex-col gap-1.5">
          {AVAILABILITY_OPTIONS.map((a) => (
            <label key={a.key} className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-[#f8fafc]">
              <input
                type="checkbox"
                checked={availParam.includes(a.key)}
                onChange={() => toggleAvail(a.key)}
                className="h-4 w-4 accent-[#0b1f3a]"
              />
              <span className="text-[#0b1f3a]">{a.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 text-xs font-bold tracking-wider text-[#64748b] uppercase">
          Price Range (PKR)
        </div>
        <div className="flex flex-col gap-1.5">
          {PRICE_PRESETS.map((preset) => {
            const selected = minRaw === preset.min && maxRaw === preset.max;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() =>
                  updateParams({
                    minPrice: selected ? null : preset.min || null,
                    maxPrice: selected ? null : preset.max || null,
                  })
                }
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold ${
                  selected
                    ? 'border-[#0b1f3a] bg-[#0b1f3a] text-[#f5b301]'
                    : 'border-[#e2e8f0] bg-[#f8fafc] text-[#475569] hover:border-[#cbd5e1]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={resetAll}
        className="mt-1 h-10 rounded-lg border border-[#cbd5e1] bg-white text-sm font-semibold text-[#475569] hover:border-[#0b1f3a] hover:text-[#0b1f3a]"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="gold-wrap py-7">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_1fr]">
        {/* Desktop Filter Rail */}
        <aside className="hidden rounded-2xl border border-[#e2e8f0] bg-white p-5 lg:sticky lg:top-[128px] lg:block">
          {filterSidebarContent}
        </aside>

        {/* Main Storefront Results */}
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-3.5 text-sm font-bold text-[#0b1f3a] lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Filters</span>
              </button>
              <span className="text-sm font-bold text-[#0b1f3a]">
                Showing {results.length} {results.length === 1 ? 'tool' : 'tools'}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <select
                value={sortParam}
                onChange={(e) => updateParams({ sort: e.target.value === 'featured' ? null : e.target.value })}
                aria-label="Sort catalog tools"
                className="h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-sm font-medium text-[#0b1f3a]"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.key} value={o.key}>
                    Sort: {o.label}
                  </option>
                ))}
              </select>

              <div className="inline-flex h-10 items-center rounded-lg border border-[#cbd5e1] bg-white p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  aria-label="Grid View"
                  className={`inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-bold ${
                    viewMode === 'grid' ? 'bg-[#0b1f3a] text-[#f5b301]' : 'text-[#64748b]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                  aria-label="List View"
                  className={`inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-bold ${
                    viewMode === 'list' ? 'bg-[#0b1f3a] text-[#f5b301]' : 'text-[#64748b]'
                  }`}
                >
                  <List className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>List</span>
                </button>
              </div>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#cbd5e1] bg-white px-6 py-12 text-center">
              <div className="text-base font-bold text-[#0b1f3a]">No Matching Tools Found</div>
              <p className="mt-1.5 text-sm text-[#64748b]">Clear your active filters to browse all 47 tools.</p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-4 h-10 rounded-lg bg-[#f5b301] px-5 text-sm font-bold text-[#0b1f3a]"
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === 'list' ? (
            <div className="flex flex-col gap-4" data-testid="gold-catalog-list">
              {results.map((p) => (
                <GoldProductCard key={p.code} product={p} view="list" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p) => (
                <GoldProductCard key={p.code} product={p} view="grid" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <div
        className={`fixed inset-0 z-[80] lg:hidden ${
          mobileFiltersOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        }`}
        aria-hidden={!mobileFiltersOpen}
      >
        <div
          onClick={() => setMobileFiltersOpen(false)}
          className={`abs-backdrop fixed inset-0 bg-[#0b1f3a]/55 ${mobileFiltersOpen ? 'opacity-100' : 'opacity-0'}`}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Filter Catalog"
          className={`abs-drawer fixed top-0 left-0 bottom-0 flex w-[min(320px,100vw)] flex-col bg-white p-5 shadow-2xl ${
            mobileFiltersOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="mb-4 flex items-center justify-between border-b border-[#e2e8f0] pb-3">
            <span className="text-base font-extrabold text-[#0b1f3a]">Filter Tools</span>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label="Close mobile filters"
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#cbd5e1]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">{filterSidebarContent}</div>
        </aside>
      </div>
    </div>
  );
}
