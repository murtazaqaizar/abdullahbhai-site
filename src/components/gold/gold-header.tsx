'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bookmark,
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  Search,
  ShoppingCart,
  Truck,
  X,
} from 'lucide-react';
import { BRANDS, BUSINESS, DEPARTMENTS, formatPkr, waLink } from '@/data/business';
import { filterCatalog } from '@/data/catalog';
import { useCatalog } from '@/context/catalog-context';
import { useStore } from '@/context/store-context';

// Departments shown directly in the navy bar; the rest live in the "All Departments" menu.
const BAR_DEPARTMENTS = ['cordless-tools', 'power-tools', 'hand-tools', 'tool-sets-kits', 'welding-heavy'];

export function GoldHeader() {
  const router = useRouter();
  const CATALOG = useCatalog();
  const pathname = usePathname();
  const { cartCount, cartSubtotalPkr, shortlist, openDrawer, openPickupDrawer, addToCart } = useStore();

  const [searchDept, setSearchDept] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [deptMenuOpen, setDeptMenuOpen] = useState(false);
  const [brandsMenuOpen, setBrandsMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const deptMenuRef = useRef<HTMLDivElement>(null);
  const brandsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      const t = e.target as Node;
      if (searchWrapRef.current && !searchWrapRef.current.contains(t)) setSearchOpen(false);
      if (deptMenuRef.current && !deptMenuRef.current.contains(t)) setDeptMenuOpen(false);
      if (brandsMenuRef.current && !brandsMenuRef.current.contains(t)) setBrandsMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setDeptMenuOpen(false);
        setBrandsMenuOpen(false);
        setMobileMenuOpen(false);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchOpen(true);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const predictive = useMemo(() => {
    const q = searchTerm.trim();
    if (!q) return { products: [], brands: [], depts: [] };
    const products = filterCatalog(CATALOG, { q, dept: searchDept, sort: 'featured' }).slice(0, 6);
    const ql = q.toLowerCase();
    const brands = BRANDS.filter((b) => b.name.toLowerCase().includes(ql));
    const depts = DEPARTMENTS.filter((d) => d.name.toLowerCase().includes(ql));
    return { products, brands, depts };
  }, [CATALOG, searchTerm, searchDept]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.set('q', searchTerm.trim());
    if (searchDept !== 'all') params.set('dept', searchDept);
    setSearchOpen(false);
    router.push(`/shop${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const barDepartments = DEPARTMENTS.filter((d) => BAR_DEPARTMENTS.includes(d.slug));
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white text-[#0b1f3a] shadow-[0_1px_0_#e2e8f0]">
        {/* Navy contact strip */}
        <div className="bg-[#0b1f3a] py-2 text-xs text-white/90">
          <div className="gold-wrap flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-4">
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#f5b301]" aria-hidden="true" />
                <span className="truncate">{BUSINESS.address}</span>
              </span>
              <span className="hidden items-center gap-1.5 md:inline-flex">
                <Truck className="h-3.5 w-3.5 shrink-0 text-[#f5b301]" aria-hidden="true" />
                <span>Free delivery on orders over {formatPkr(BUSINESS.freeShippingThresholdPkr)}</span>
              </span>
            </div>
            <a
              href={waLink('Assalam o Alaikum, I have a product inquiry for Abdullah Bhai & Sons.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-white hover:text-[#f5b301]"
            >
              <Phone className="h-3.5 w-3.5 text-[#f5b301]" aria-hidden="true" />
              <span>{BUSINESS.phone}</span>
            </a>
          </div>
        </div>

        {/* Logo, department-scoped search, actions */}
        <div className="gold-wrap">
          <div className="flex items-center justify-between gap-4 py-3">
            <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5" aria-label="Abdullah Bhai & Sons home">
              <img src="/assets/brand/abs-mark.png" alt="" className="h-9 w-auto shrink-0 sm:h-10" />
              <div className="hidden h-8 w-px bg-[#e2e8f0] sm:block" aria-hidden="true" />
              <div className="leading-tight">
                <div className="gold-display text-lg font-extrabold tracking-tight uppercase sm:hidden">ABS</div>
                <div className="hidden sm:block">
                  <div className="gold-display text-lg font-extrabold tracking-wide uppercase">Abdullah Bhai &amp; Sons</div>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <span className="h-px w-4 bg-[#f5b301]" aria-hidden="true" />
                    <span className="rounded-sm bg-[#f5b301] px-2 py-0.5 text-[9px] font-extrabold tracking-widest uppercase">
                      Importers &amp; Stockists
                    </span>
                    <span className="h-px w-4 bg-[#f5b301]" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </Link>

            <div className="relative hidden max-w-2xl flex-1 lg:block" ref={searchWrapRef}>
              <form
                onSubmit={handleSearchSubmit}
                className="flex h-11 items-center overflow-hidden rounded-lg border border-[#cbd5e1] bg-[#f8fafc] focus-within:border-[#0b1f3a] focus-within:bg-white"
                role="search"
              >
                <select
                  value={searchDept}
                  onChange={(e) => setSearchDept(e.target.value)}
                  aria-label="Search in department"
                  className="h-full max-w-[11rem] border-r border-[#e2e8f0] bg-[#eef2f7] px-3 text-sm font-semibold focus:outline-none"
                >
                  <option value="all">All departments</option>
                  {DEPARTMENTS.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.shortName}
                    </option>
                  ))}
                </select>
                <Search className="ml-3 h-4 w-4 shrink-0 text-[#64748b]" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchTerm}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setSearchOpen(true);
                  }}
                  placeholder="Search by tool, model or SKU"
                  aria-label="Search tools, model numbers or SKUs"
                  className="h-full w-full min-w-0 bg-transparent px-3 text-sm placeholder:text-[#64748b] focus:outline-none"
                />
                <button
                  type="submit"
                  className="abs-btn h-full shrink-0 bg-[#f5b301] px-5 text-sm font-extrabold text-[#0b1f3a] hover:bg-[#e0a200]"
                >
                  Search
                </button>
              </form>

              {searchOpen && searchTerm.trim() ? (
                <div className="absolute top-[calc(100%+8px)] right-0 left-0 z-[70] overflow-hidden rounded-xl border border-[#cbd5e1] bg-white shadow-[0_20px_42px_rgba(11,31,58,0.16)]">
                  {predictive.products.length === 0 && predictive.brands.length === 0 && predictive.depts.length === 0 ? (
                    <div className="p-4 text-sm text-[#475569]">
                      Nothing matches &ldquo;{searchTerm}&rdquo;. Press Enter to search the whole catalogue.
                    </div>
                  ) : (
                    <div className="divide-y divide-[#f1f5f9]">
                      {predictive.brands.length > 0 || predictive.depts.length > 0 ? (
                        <div className="flex flex-wrap gap-2 bg-[#f8fafc] px-4 py-2.5">
                          {predictive.brands.map((b) => (
                            <Link
                              key={b.slug}
                              href={`/brands/${b.slug}`}
                              onClick={() => setSearchOpen(false)}
                              className="rounded-md border border-[#cbd5e1] bg-white px-2.5 py-1 text-xs font-bold hover:border-[#0b1f3a]"
                            >
                              Brand: {b.name}
                            </Link>
                          ))}
                          {predictive.depts.map((d) => (
                            <Link
                              key={d.slug}
                              href={`/departments/${d.slug}`}
                              onClick={() => setSearchOpen(false)}
                              className="rounded-md border border-[#cbd5e1] bg-white px-2.5 py-1 text-xs font-semibold hover:border-[#0b1f3a]"
                            >
                              {d.shortName}
                            </Link>
                          ))}
                        </div>
                      ) : null}
                      {predictive.products.map((p) => (
                        <div key={p.code} className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#f8fafc]">
                          <Link
                            href={`/products/${p.slug}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex min-w-0 flex-1 items-center gap-3"
                          >
                            <img src={p.img} alt="" className="h-11 w-11 shrink-0 rounded border border-[#e2e8f0] object-cover" />
                            <div className="min-w-0">
                              <div className="truncate text-sm font-bold">{p.name}</div>
                              <div className="text-xs text-[#475569]">
                                {p.brand} · {p.model}
                              </div>
                            </div>
                          </Link>
                          <div className="flex shrink-0 items-center gap-2.5">
                            <span className="tabular text-sm font-extrabold">
                              {p.mode === 'quote' ? 'Quote' : formatPkr(p.pricePkr ?? 0)}
                            </span>
                            {p.mode === 'retail' || p.mode === 'sale' ? (
                              <button
                                type="button"
                                onClick={() => addToCart(p.code, 1)}
                                aria-label={`Add ${p.name} to cart`}
                                className="abs-btn inline-flex h-8 items-center gap-1 rounded-md bg-[#0b1f3a] px-3 text-xs font-bold text-white hover:bg-[#152d4e]"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                Add
                              </button>
                            ) : null}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : null}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => openPickupDrawer()}
                className="abs-btn hidden h-11 items-center gap-2 rounded-lg border border-[#e2e8f0] bg-white px-3.5 text-sm font-semibold hover:border-[#0b1f3a] xl:inline-flex"
              >
                <MapPin className="h-4 w-4 text-[#b47f00]" aria-hidden="true" />
                <span>Shop pickup</span>
              </button>

              <button
                type="button"
                onClick={() => openDrawer('shortlist')}
                aria-label={`Open shortlist, ${shortlist.length} items`}
                className="abs-btn inline-flex h-11 items-center gap-2 rounded-lg border border-[#e2e8f0] bg-white px-3 text-sm font-semibold hover:border-[#0b1f3a]"
              >
                <Bookmark className="h-4 w-4" aria-hidden="true" />
                <span className="hidden md:inline">Shortlist</span>
                <span className="tabular rounded bg-[#eef2f7] px-1.5 py-0.5 text-xs font-bold">{shortlist.length}</span>
              </button>

              <button
                type="button"
                onClick={() => openDrawer('cart')}
                aria-label={`Open cart, ${cartCount} items, ${formatPkr(cartSubtotalPkr)}`}
                className="abs-btn inline-flex h-11 items-center gap-2 rounded-lg bg-[#0b1f3a] px-3.5 text-sm font-bold text-white hover:bg-[#152d4e]"
              >
                <ShoppingCart className="h-4 w-4 text-[#f5b301]" aria-hidden="true" />
                <span className="tabular">
                  {cartCount}
                  <span className="hidden sm:inline"> · {cartCount > 0 ? formatPkr(cartSubtotalPkr) : 'Cart'}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Phone / tablet search */}
          <div className="pb-3 lg:hidden">
            <form
              onSubmit={handleSearchSubmit}
              className="flex h-11 items-center overflow-hidden rounded-lg border border-[#cbd5e1] bg-[#f8fafc]"
              role="search"
            >
              <Search className="ml-3 h-4 w-4 shrink-0 text-[#64748b]" aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by tool, model or SKU"
                aria-label="Search tools, model numbers or SKUs"
                className="h-full w-full min-w-0 bg-transparent px-3 text-base placeholder:text-[#64748b] focus:outline-none"
              />
              <button type="submit" className="h-full shrink-0 bg-[#f5b301] px-4 text-sm font-extrabold">
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Navy department bar */}
        <nav aria-label="Departments" className="hidden bg-[#0b1f3a] text-white lg:block">
          <div className="gold-wrap flex items-center gap-1 py-1">
            <div className="relative" ref={deptMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setDeptMenuOpen((v) => !v);
                  setBrandsMenuOpen(false);
                }}
                aria-expanded={deptMenuOpen}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#f5b301] px-3.5 py-2 text-sm font-extrabold text-[#0b1f3a] hover:bg-[#e0a200]"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
                <span>All departments</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
              {deptMenuOpen ? (
                <div className="gold-pop absolute top-[calc(100%+6px)] left-0 z-[70] w-72 overflow-hidden rounded-xl border border-[#e2e8f0] bg-white p-2 text-[#0b1f3a] shadow-xl">
                  <Link
                    href="/shop"
                    onClick={() => setDeptMenuOpen(false)}
                    className="mb-1 block rounded-lg bg-[#0b1f3a] px-3.5 py-2 text-sm font-bold text-[#f5b301] hover:bg-[#152d4e]"
                  >
                    Browse all {CATALOG.length} tools
                  </Link>
                  {DEPARTMENTS.map((dept) => (
                    <Link
                      key={dept.slug}
                      href={`/departments/${dept.slug}`}
                      onClick={() => setDeptMenuOpen(false)}
                      className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-[#fffbeb]"
                    >
                      {dept.shortName}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>

            {barDepartments.map((d) => (
              <Link
                key={d.slug}
                href={`/departments/${d.slug}`}
                aria-current={isActive(`/departments/${d.slug}`) ? 'page' : undefined}
                className="rounded-md px-3 py-2 text-sm font-semibold whitespace-nowrap text-white/90 hover:bg-white/10 hover:text-white aria-[current=page]:text-[#f5b301]"
              >
                {d.shortName}
              </Link>
            ))}

            <div className="relative" ref={brandsMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setBrandsMenuOpen((v) => !v);
                  setDeptMenuOpen(false);
                }}
                aria-expanded={brandsMenuOpen}
                className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-white"
              >
                <span>Brands</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
              {brandsMenuOpen ? (
                <div className="gold-pop absolute top-[calc(100%+6px)] left-0 z-[70] w-56 overflow-hidden rounded-xl border border-[#e2e8f0] bg-white p-2 text-[#0b1f3a] shadow-xl">
                  {BRANDS.map((brand) => (
                    <Link
                      key={brand.slug}
                      href={`/brands/${brand.slug}`}
                      onClick={() => setBrandsMenuOpen(false)}
                      className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-semibold hover:bg-[#fffbeb]"
                    >
                      <span>{brand.name}</span>
                      <span className="tabular text-xs font-normal text-[#475569]">{brand.dbSkuCount} SKUs</span>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="ml-auto flex items-center gap-1">
              <Link
                href="/shop?availability=sale"
                className="rounded-md px-3 py-2 text-sm font-bold whitespace-nowrap text-[#f5b301] hover:bg-white/10"
              >
                Deals
              </Link>
              <Link
                href="/shop?availability=quote"
                className="rounded-md px-3 py-2 text-sm font-semibold whitespace-nowrap text-white/90 hover:bg-white/10 hover:text-white"
              >
                Bulk quotes
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile menu drawer */}
      <div
        className={`fixed inset-0 z-[80] lg:hidden ${
          mobileMenuOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          onClick={() => setMobileMenuOpen(false)}
          className={`abs-backdrop fixed inset-0 bg-[#0b1f3a]/55 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`abs-drawer fixed top-0 right-0 bottom-0 flex w-[min(340px,100vw)] flex-col bg-white text-[#0b1f3a] shadow-2xl ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between bg-[#0b1f3a] px-5 py-4 text-white">
            <span className="gold-display text-lg font-extrabold tracking-wide uppercase">Menu</span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-4 text-sm">
            <div className="flex flex-col gap-1.5 border-b border-[#e2e8f0] pb-4">
              <Link
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-[#f5b301] px-3.5 py-3 font-extrabold"
              >
                Browse all {CATALOG.length} tools
              </Link>
              <Link href="/shop?availability=sale" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3.5 py-3 font-semibold hover:bg-[#fffbeb]">
                Deals
              </Link>
              <Link href="/shop?availability=quote" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3.5 py-3 font-semibold hover:bg-[#fffbeb]">
                Bulk and contractor quotes
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openPickupDrawer();
                }}
                className="rounded-lg px-3.5 py-3 text-left font-semibold hover:bg-[#fffbeb]"
              >
                Shop pickup at Serai Road
              </button>
              <a
                href={waLink('Assalam o Alaikum, I have a product inquiry for Abdullah Bhai & Sons.')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-3.5 py-3 font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message us on WhatsApp</span>
              </a>
            </div>
            <div className="mt-4">
              <div className="mb-2 text-xs font-bold text-[#475569]">Departments</div>
              <div className="flex flex-col gap-0.5">
                {DEPARTMENTS.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/departments/${d.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 font-medium hover:bg-[#f8fafc]"
                  >
                    {d.shortName}
                  </Link>
                ))}
              </div>
              <div className="mt-4 mb-2 text-xs font-bold text-[#475569]">Brands</div>
              <div className="grid grid-cols-2 gap-1.5">
                {BRANDS.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/brands/${b.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg border border-[#e2e8f0] px-3 py-2.5 text-center font-bold hover:border-[#0b1f3a]"
                  >
                    {b.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
