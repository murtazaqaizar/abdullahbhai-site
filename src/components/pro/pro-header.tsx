'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Bookmark,
  MapPin,
  Menu,
  MessageCircle,
  Plus,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BRANDS, BUSINESS, DEPARTMENTS, formatPkr, waLink } from '@/data/business';
import { filterCatalog } from '@/data/catalog';
import { useStore } from '@/context/store-context';

const TOP_CATEGORY_LINKS = [
  { label: 'All Tools', href: '/pro/shop' },
  { label: 'Cordless Tools', href: '/pro/departments/cordless-tools' },
  { label: 'Power Tools', href: '/pro/departments/power-tools' },
  { label: 'Hand Tools', href: '/pro/departments/hand-tools' },
  { label: 'Tool Kits', href: '/pro/departments/tool-sets-kits' },
  { label: 'Welding & Heavy', href: '/pro/departments/welding-heavy' },
  { label: 'Clearance Deals', href: '/pro/shop?availability=sale', highlight: true },
];

export function ProHeader() {
  const router = useRouter();
  const { cartCount, cartSubtotalPkr, shortlist, openDrawer, openPickupDrawer, addToCart } = useStore();

  const [searchDept, setSearchDept] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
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
    const products = filterCatalog({ q, dept: searchDept, sort: 'featured' }).slice(0, 6);
    const ql = q.toLowerCase();
    const brands = BRANDS.filter((b) => b.name.toLowerCase().includes(ql));
    const depts = DEPARTMENTS.filter((d) => d.name.toLowerCase().includes(ql));
    return { products, brands, depts };
  }, [searchTerm, searchDept]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.set('q', searchTerm.trim());
    if (searchDept !== 'all') params.set('dept', searchDept);
    setSearchOpen(false);
    router.push(`/pro/shop${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#e2e7ed] bg-white text-[#16202a]">
        {/* Clean Full-Scale Top Announcement Bar */}
        <div className="bg-[#16202a] py-2 text-xs text-[#d6dde6]">
          <div className="pro-wrap flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="truncate font-medium text-white">
                Shop #37-38, Bank Arcade, Serai Road, Karachi
              </span>
              <span className="hidden text-[#425263] lg:inline">|</span>
              <span className="hidden text-[#cbd5e1] lg:inline">
                Free Delivery Over {formatPkr(BUSINESS.freeShippingThresholdPkr)}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <nav aria-label="Theme comparison switch" className="flex items-center gap-1 text-[11px]">
                <Link href="/" className="rounded bg-[#f5b301]/20 px-2 py-0.5 font-semibold text-[#f5b301] hover:bg-[#f5b301]/35">
                  Gold
                </Link>
                <span className="rounded bg-[#d91419] px-2 py-0.5 font-semibold text-white">Pro</span>
              </nav>
              <a
                href={waLink('Assalam o Alaikum, I have an order or tool inquiry for Abdullah Bhai & Sons.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#86efac] hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{BUSINESS.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Full-Scale Main Header Row */}
        <div className="pro-wrap">
          <div className="flex items-center justify-between gap-4 py-3.5">
            <Link href="/pro" className="flex min-w-0 flex-1 items-center gap-3 lg:flex-initial">
              <img src="/assets/brand/abs-mark.png" alt="Abdullah Bhai & Sons mark" className="h-9 w-auto shrink-0" />
              <div className="min-w-0 leading-tight">
                <div className="truncate text-base font-bold tracking-tight text-[#16202a] sm:text-lg">
                  <span className="sm:hidden">ABS</span>
                  <span className="hidden sm:inline">
                    Abdullah Bhai <span className="text-[#d91419]">&amp; Sons</span>
                  </span>
                </div>
                <div className="hidden truncate text-xs text-[#607080] sm:block">
                  INGCO · TOTAL · WADFOW · FIXTEC
                </div>
              </div>
            </Link>

            {/* Comfort-Scale Search Bar (Desktop) */}
            <div className="relative hidden max-w-xl flex-1 lg:block" ref={searchWrapRef}>
              <form
                onSubmit={handleSearchSubmit}
                className="flex h-11 items-center overflow-hidden rounded-md border border-[#cbd5e1] bg-[#f8fafc] focus-within:border-[#d91419] focus-within:bg-white"
                role="search"
              >
                <select
                  value={searchDept}
                  onChange={(e) => setSearchDept(e.target.value)}
                  aria-label="Filter search by department"
                  className="h-full border-r border-[#e2e7ed] bg-[#f1f5f9] px-3 text-sm font-medium text-[#16202a] focus:outline-none"
                >
                  <option value="all">All Departments</option>
                  {DEPARTMENTS.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.shortName}
                    </option>
                  ))}
                </select>
                <Search className="ml-3 h-4 w-4 shrink-0 text-[#607080]" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchTerm}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setSearchOpen(true);
                  }}
                  placeholder="Search impact wrench, CIWLI2055, drill, pliers…"
                  aria-label="Search tools, model numbers, or SKUs"
                  className="h-full w-full bg-transparent px-3 text-sm text-[#16202a] placeholder:text-[#607080] focus:outline-none"
                />
                <button
                  type="submit"
                  className="abs-btn h-full shrink-0 bg-[#d91419] px-5 text-sm font-semibold text-white hover:bg-[#b00e12]"
                >
                  Search
                </button>
              </form>

              {searchOpen && searchTerm.trim() ? (
                <div className="absolute top-[calc(100%+8px)] right-0 left-0 z-[70] overflow-hidden rounded-lg border border-[#cbd5e1] bg-white shadow-[0_20px_42px_rgba(22,32,42,0.16)]">
                  {predictive.products.length === 0 &&
                  predictive.brands.length === 0 &&
                  predictive.depts.length === 0 ? (
                    <div className="p-4 text-sm text-[#607080]">
                      No direct match for &ldquo;{searchTerm}&rdquo;. Press Enter to search the full catalog.
                    </div>
                  ) : (
                    <div className="divide-y divide-[#eef1f5]">
                      {predictive.brands.length > 0 || predictive.depts.length > 0 ? (
                        <div className="flex flex-wrap gap-2 bg-[#f8fafc] px-4 py-2.5">
                          {predictive.brands.map((b) => (
                            <Link
                              key={b.slug}
                              href={`/pro/brands/${b.slug}`}
                              onClick={() => setSearchOpen(false)}
                              className="rounded border border-[#d5dce4] bg-white px-2.5 py-1 text-xs font-semibold text-[#d91419] hover:border-[#d91419]"
                            >
                              Brand: {b.name}
                            </Link>
                          ))}
                          {predictive.depts.map((d) => (
                            <Link
                              key={d.slug}
                              href={`/pro/departments/${d.slug}`}
                              onClick={() => setSearchOpen(false)}
                              className="rounded border border-[#d5dce4] bg-white px-2.5 py-1 text-xs font-medium text-[#16202a] hover:border-[#d91419]"
                            >
                              {d.shortName}
                            </Link>
                          ))}
                        </div>
                      ) : null}

                      {predictive.products.map((p) => (
                        <div key={p.code} className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#f8fafc]">
                          <Link
                            href={`/pro/products/${p.slug}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex min-w-0 flex-1 items-center gap-3"
                          >
                            <img
                              src={p.img}
                              alt={p.alt}
                              className="h-11 w-11 shrink-0 rounded border border-[#e2e7ed] object-cover"
                            />
                            <div className="min-w-0">
                              <div className="truncate text-sm font-semibold text-[#16202a]">{p.name}</div>
                              <div className="font-[family-name:var(--font-mono)] text-xs text-[#607080]">
                                {p.brand} · {p.model} · {p.code}
                              </div>
                            </div>
                          </Link>
                          <div className="flex shrink-0 items-center gap-2.5">
                            <span className="tabular text-sm font-bold text-[#16202a]">
                              {p.mode === 'quote' ? 'Bulk Quote' : formatPkr(p.pricePkr ?? 0)}
                            </span>
                            {p.mode === 'retail' || p.mode === 'sale' ? (
                              <button
                                type="button"
                                onClick={() => addToCart(p.code, 1)}
                                className="inline-flex h-8 items-center gap-1 rounded bg-[#d91419] px-3 text-xs font-semibold text-white hover:bg-[#b00e12]"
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

            {/* Right Storefront Actions */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => openPickupDrawer()}
                aria-label="Serai Road Shop Pickup Info"
                className="abs-btn hidden h-11 items-center gap-2 rounded-md border border-[#d5dce4] bg-white px-3.5 text-sm font-semibold text-[#16202a] hover:border-[#16202a] sm:inline-flex"
              >
                <MapPin className="h-4 w-4 text-[#15803d]" aria-hidden="true" />
                <span className="hidden md:inline">Shop Pickup</span>
              </button>

              <button
                type="button"
                onClick={() => openDrawer('shortlist')}
                aria-label={`Open Shortlist (${shortlist.length} items)`}
                className="abs-btn inline-flex h-11 items-center gap-2 rounded-md border border-[#d5dce4] bg-white px-3 text-sm font-semibold text-[#16202a] hover:border-[#d91419] sm:px-3.5"
              >
                <Bookmark className="h-4 w-4 text-[#d91419]" aria-hidden="true" />
                <span className="hidden sm:inline">Shortlist</span>
                <span className="tabular rounded bg-[#f1f5f9] px-2 py-0.5 text-xs font-bold text-[#16202a]">
                  {shortlist.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => openDrawer('cart')}
                aria-label={`Open Shopping Cart (${cartCount} items, ${formatPkr(cartSubtotalPkr)})`}
                className="abs-btn inline-flex h-11 items-center gap-2 rounded-md bg-[#16202a] px-3.5 text-sm font-semibold text-white hover:bg-[#233242] sm:px-4"
              >
                <ShoppingBag className="h-4 w-4 text-[#fca5a5]" aria-hidden="true" />
                <span className="tabular">
                  {cartCount}
                  {cartCount > 0 ? (
                    <span className="hidden sm:inline"> · {formatPkr(cartSubtotalPkr)}</span>
                  ) : (
                    <span className="hidden sm:inline"> · Cart</span>
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#d5dce4] bg-white text-[#16202a] lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="pb-3 lg:hidden">
            <form
              onSubmit={handleSearchSubmit}
              className="flex h-11 items-center overflow-hidden rounded-md border border-[#cbd5e1] bg-[#f8fafc]"
              role="search"
            >
              <Search className="ml-3 h-4 w-4 shrink-0 text-[#607080]" aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search tools, model (CIWLI2055)…"
                aria-label="Mobile product search"
                className="h-full w-full bg-transparent px-3 text-base text-[#16202a] placeholder:text-[#607080] focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                className="h-full bg-[#d91419] px-4 text-sm font-semibold text-white"
              >
                Find
              </button>
            </form>
          </div>
        </div>

        {/* Full-Width Crimson Category Navigation Bar (Toolsmart Style) */}
        <nav aria-label="Main tool categories" className="hidden bg-[#d91419] text-white lg:block">
          <div className="pro-wrap flex items-center justify-between gap-4">
            <div className="flex items-center gap-1 overflow-x-auto py-1">
              {TOP_CATEGORY_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded px-3.5 py-2 text-sm font-semibold transition-colors ${
                    item.highlight
                      ? 'bg-[#16202a] text-white hover:bg-black'
                      : 'text-white/95 hover:bg-black/15 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex shrink-0 items-center gap-3 text-xs font-medium text-white/90">
              <Link href="/pro/shop?availability=quote" className="hover:text-white hover:underline">
                Bulk / Contractor Quotes
              </Link>
              <span className="text-white/40">|</span>
              <Link href="/pro/brands/ingco" className="hover:text-white hover:underline">
                INGCO Store
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Sibling Mobile Drawer (outside sticky header to avoid mobile clip overflow) */}
      <div
        className={`fixed inset-0 z-[80] lg:hidden ${
          mobileMenuOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          onClick={() => setMobileMenuOpen(false)}
          className={`abs-backdrop fixed inset-0 bg-[#16202a]/55 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          className={`abs-drawer fixed top-0 right-0 bottom-0 flex w-[min(340px,100vw)] flex-col bg-white text-[#16202a] shadow-2xl ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#e2e7ed] px-5 py-4">
            <span className="text-base font-bold text-[#16202a]">Shop Departments</span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#d5dce4]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-4 text-sm">
            <div className="flex flex-col gap-1.5 border-b border-[#e2e7ed] pb-4">
              <Link
                href="/pro/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md bg-[#f1f5f9] px-3.5 py-2.5 font-semibold text-[#16202a]"
              >
                All Featured Tools ({CATALOG_COUNT_TEXT})
              </Link>
              <Link
                href="/pro/shop?availability=sale"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3.5 py-2 font-semibold text-[#d91419] hover:bg-[#fef2f2]"
              >
                Clearance Deals
              </Link>
              <Link
                href="/pro/shop?availability=quote"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3.5 py-2 font-semibold text-[#15803d] hover:bg-[#f0fdf4]"
              >
                Bulk &amp; Contractor Quotes
              </Link>
              <div className="mt-2 flex gap-2">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 rounded-md border border-[#f5b301] bg-[#fffbeb] px-3 py-2 text-center text-xs font-bold text-[#0b1f3a]"
                >
                  Switch to Gold Storefront →
                </Link>
              </div>
            </div>
            <div className="mt-4">
              <div className="mb-2 text-xs font-bold tracking-wider text-[#607080] uppercase">
                Departments
              </div>
              <div className="flex flex-col gap-1">
                {DEPARTMENTS.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/pro/departments/${d.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-[#16202a] hover:bg-[#f8fafc]"
                  >
                    <span>{d.shortName}</span>
                    <span className="font-[family-name:var(--font-mono)] text-xs text-[#607080]">{d.index}</span>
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

const CATALOG_COUNT_TEXT = '47 SKUs';
