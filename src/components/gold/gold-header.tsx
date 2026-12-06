'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bookmark,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShoppingCart,
  X,
} from 'lucide-react';
import { BRANDS, BUSINESS, DEPARTMENTS, formatPkr, waLink } from '@/data/business';
import { CATALOG, filterCatalog } from '@/data/catalog';
import { useStore } from '@/context/store-context';

export function GoldHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const { cartCount, cartSubtotalPkr, shortlist, openDrawer, openPickupDrawer } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [brandsMenuOpen, setBrandsMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const productsMenuRef = useRef<HTMLDivElement>(null);
  const brandsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
      if (productsMenuRef.current && !productsMenuRef.current.contains(e.target as Node)) {
        setProductsMenuOpen(false);
      }
      if (brandsMenuRef.current && !brandsMenuRef.current.contains(e.target as Node)) {
        setBrandsMenuOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setProductsMenuOpen(false);
        setBrandsMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onEscape);
    };
  }, []);

  const predictive = useMemo(() => {
    const q = searchTerm.trim();
    if (!q) return { products: [], brands: [], depts: [] };
    const products = filterCatalog({ q, sort: 'featured' }).slice(0, 5);
    const ql = q.toLowerCase();
    const brands = BRANDS.filter((b) => b.name.toLowerCase().includes(ql));
    const depts = DEPARTMENTS.filter((d) => d.name.toLowerCase().includes(ql));
    return { products, brands, depts };
  }, [searchTerm]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.set('q', searchTerm.trim());
    setSearchOpen(false);
    router.push(`/shop${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const isHome = pathname === '/';
  const isProducts =
    pathname.startsWith('/shop') ||
    pathname.startsWith('/departments') ||
    pathname.startsWith('/products');
  const isBrands = pathname.startsWith('/brands');

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#e2e8f0] bg-white text-[#0b1f3a]">
        {/* Deep Navy Top Contact & Storefront Switcher Bar */}
        <div className="bg-[#0b1f3a] py-2 text-xs text-white/90">
          <div className="gold-wrap flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3 md:gap-5">
              <a
                href={waLink('Assalam o Alaikum, I have a product inquiry for Abdullah Bhai & Sons.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 font-medium text-white hover:text-[#f5b301]"
              >
                <Phone className="h-3.5 w-3.5 text-[#f5b301]" aria-hidden="true" />
                <span>{BUSINESS.phone}</span>
              </a>
              <span className="hidden text-white/25 lg:inline">|</span>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="hidden items-center gap-1.5 text-white/85 hover:text-[#f5b301] lg:inline-flex"
              >
                <Mail className="h-3.5 w-3.5 text-[#f5b301]" aria-hidden="true" />
                <span>{BUSINESS.email}</span>
              </a>
              <span className="hidden text-white/25 md:inline">|</span>
              <span className="hidden truncate items-center gap-1.5 text-white/85 md:inline-flex">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#f5b301]" aria-hidden="true" />
                <span className="truncate">{BUSINESS.address}</span>
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <nav aria-label="Theme comparison switch" className="flex items-center gap-1 text-[11px]">
                <span className="rounded bg-[#f5b301] px-2 py-0.5 font-bold text-[#0b1f3a]">Gold</span>
                <Link href="/pro" className="rounded px-2 py-0.5 text-white/85 hover:bg-white/10 hover:text-white">
                  Pro
                </Link>
              </nav>
            </div>
          </div>
        </div>

        {/* Clean White Reference Main Header */}
        <div className="gold-wrap">
          <div className="flex items-center justify-between gap-3 py-3">
            {/* ABS Brand Mark + Importers & Stockists Lockup */}
            <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5">
              <img src="/assets/brand/abs-mark.png" alt="Abdullah Bhai & Sons" className="h-9 w-auto shrink-0 sm:h-10" />
              <div className="h-8 w-px bg-[#e2e8f0] sm:block hidden" aria-hidden="true" />
              <div className="leading-tight">
                <div className="gold-display text-lg font-extrabold tracking-tight text-[#0b1f3a] uppercase sm:hidden">
                  ABS
                </div>
                <div className="hidden sm:block">
                  <div className="gold-display text-lg font-extrabold tracking-wide text-[#0b1f3a] uppercase">
                    ABDULLAH BHAI &amp; SONS
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <span className="h-px w-4 bg-[#f5b301]" aria-hidden="true" />
                    <span className="rounded-sm bg-[#f5b301] px-2 py-0.5 text-[9px] font-extrabold tracking-widest text-[#0b1f3a] uppercase">
                      Importers &amp; Stockists
                    </span>
                    <span className="h-px w-4 bg-[#f5b301]" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Center Reference Navigation */}
            <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
              <Link
                href="/"
                className={`rounded-md px-3.5 py-2 text-sm font-bold transition-colors ${
                  isHome ? 'bg-[#f5b301] text-[#0b1f3a]' : 'text-[#0b1f3a] hover:bg-[#f8fafc]'
                }`}
              >
                Home
              </Link>

              {/* Products Dropdown */}
              <div className="relative" ref={productsMenuRef}>
                <button
                  type="button"
                  onClick={() => {
                    setProductsMenuOpen((v) => !v);
                    setBrandsMenuOpen(false);
                  }}
                  aria-expanded={productsMenuOpen}
                  className={`inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isProducts ? 'bg-[#f5b301] font-bold text-[#0b1f3a]' : 'text-[#0b1f3a] hover:bg-[#f8fafc]'
                  }`}
                >
                  <span>Products</span>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </button>

                {productsMenuOpen ? (
                  <div className="absolute top-[calc(100%+8px)] left-0 z-[70] w-64 overflow-hidden rounded-xl border border-[#e2e8f0] bg-white p-2 shadow-xl">
                    <Link
                      href="/shop"
                      onClick={() => setProductsMenuOpen(false)}
                      className="mb-1 block rounded-lg bg-[#0b1f3a] px-3.5 py-2 text-xs font-bold text-[#f5b301] hover:bg-[#152d4e]"
                    >
                      View All {CATALOG.length} Tools →
                    </Link>
                    {DEPARTMENTS.map((dept) => (
                      <Link
                        key={dept.slug}
                        href={`/departments/${dept.slug}`}
                        onClick={() => setProductsMenuOpen(false)}
                        className="block rounded-md px-3 py-1.5 text-sm font-medium text-[#0b1f3a] hover:bg-[#fffbeb] hover:text-[#b47f00]"
                      >
                        {dept.shortName}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Brands Dropdown */}
              <div className="relative" ref={brandsMenuRef}>
                <button
                  type="button"
                  onClick={() => {
                    setBrandsMenuOpen((v) => !v);
                    setProductsMenuOpen(false);
                  }}
                  aria-expanded={brandsMenuOpen}
                  className={`inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isBrands ? 'bg-[#f5b301] font-bold text-[#0b1f3a]' : 'text-[#0b1f3a] hover:bg-[#f8fafc]'
                  }`}
                >
                  <span>Brands</span>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </button>

                {brandsMenuOpen ? (
                  <div className="absolute top-[calc(100%+8px)] left-0 z-[70] w-56 overflow-hidden rounded-xl border border-[#e2e8f0] bg-white p-2 shadow-xl">
                    {BRANDS.map((brand) => (
                      <Link
                        key={brand.slug}
                        href={`/brands/${brand.slug}`}
                        onClick={() => setBrandsMenuOpen(false)}
                        className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-semibold text-[#0b1f3a] hover:bg-[#fffbeb]"
                      >
                        <span>{brand.name}</span>
                        <span className="text-xs font-normal text-[#64748b]">{brand.dbSkuCount} SKUs</span>
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>

              <Link
                href="/shop?availability=sale"
                className="rounded-md px-3 py-2 text-sm font-semibold text-[#0b1f3a] hover:bg-[#f8fafc]"
              >
                Deals
              </Link>

              <Link
                href="/shop?availability=quote"
                className="rounded-md px-3 py-2 text-sm font-semibold text-[#0b1f3a] hover:bg-[#f8fafc]"
              >
                Bulk Quotes
              </Link>

              <button
                type="button"
                onClick={() => openPickupDrawer()}
                className="rounded-md px-3 py-2 text-sm font-semibold text-[#0b1f3a] hover:bg-[#f8fafc]"
              >
                Shop Pickup
              </button>
            </nav>

            {/* Right Pill Search + Shortlist + Cart */}
            <div className="flex items-center gap-2">
              <div className="relative hidden md:block" ref={searchWrapRef}>
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex h-10 w-56 items-center overflow-hidden rounded-full border border-[#cbd5e1] bg-[#f8fafc] pr-1.5 pl-4 focus-within:border-[#0b1f3a] focus-within:bg-white xl:w-64"
                  role="search"
                >
                  <input
                    type="search"
                    value={searchTerm}
                    onFocus={() => setSearchOpen(true)}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setSearchOpen(true);
                    }}
                    placeholder="Search products..."
                    aria-label="Search tools, model numbers, or SKUs"
                    className="h-full w-full bg-transparent text-sm text-[#0b1f3a] placeholder:text-[#64748b] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Submit search"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#0b1f3a] hover:bg-[#e2e8f0]"
                  >
                    <Search className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>

                {searchOpen && searchTerm.trim() ? (
                  <div className="absolute top-[calc(100%+8px)] right-0 z-[70] w-[360px] overflow-hidden rounded-xl border border-[#cbd5e1] bg-white shadow-2xl">
                    {predictive.products.length === 0 &&
                    predictive.brands.length === 0 &&
                    predictive.depts.length === 0 ? (
                      <div className="p-4 text-xs text-[#64748b]">
                        No direct match for &ldquo;{searchTerm}&rdquo;. Press Enter to browse catalog.
                      </div>
                    ) : (
                      <div className="divide-y divide-[#f1f5f9]">
                        {predictive.products.map((p) => (
                          <Link
                            key={p.code}
                            href={`/products/${p.slug}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#f8fafc]"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <img
                                src={p.img}
                                alt={p.alt}
                                className="h-10 w-10 shrink-0 rounded border border-[#e2e8f0] object-cover"
                              />
                              <div className="min-w-0">
                                <div className="truncate text-xs font-bold text-[#0b1f3a]">{p.name}</div>
                                <div className="text-[11px] text-[#64748b]">
                                  {p.brand} · {p.model}
                                </div>
                              </div>
                            </div>
                            <span className="tabular shrink-0 text-xs font-extrabold text-[#0b1f3a]">
                              {p.mode === 'quote' ? 'Quote' : formatPkr(p.pricePkr ?? 0)}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : null}
              </div>

              <button
                type="button"
                onClick={() => openDrawer('shortlist')}
                aria-label={`Open Shortlist (${shortlist.length} items)`}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e2e8f0] bg-white text-[#0b1f3a] hover:border-[#0b1f3a]"
              >
                <Bookmark className="h-4 w-4" aria-hidden="true" />
                {shortlist.length > 0 ? (
                  <span className="tabular absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0b1f3a] px-1 text-[10px] font-bold text-[#f5b301]">
                    {shortlist.length}
                  </span>
                ) : null}
              </button>

              <button
                type="button"
                onClick={() => openDrawer('cart')}
                aria-label={`Open Shopping Cart (${cartCount} items, ${formatPkr(cartSubtotalPkr)})`}
                className="relative inline-flex h-10 items-center gap-2 rounded-full border border-[#e2e8f0] bg-white px-3 text-sm font-bold text-[#0b1f3a] hover:border-[#0b1f3a]"
              >
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                <span className="tabular inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#f5b301] px-1.5 text-[11px] font-extrabold text-[#0b1f3a]">
                  {cartCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#e2e8f0] bg-white text-[#0b1f3a] lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="pb-3 md:hidden">
            <form
              onSubmit={handleSearchSubmit}
              className="flex h-10 items-center overflow-hidden rounded-full border border-[#cbd5e1] bg-[#f8fafc] pr-1.5 pl-4"
              role="search"
            >
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products, model, SKU..."
                aria-label="Mobile product search"
                className="h-full w-full bg-transparent text-base text-[#0b1f3a] placeholder:text-[#64748b] focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                aria-label="Search"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f5b301] text-[#0b1f3a]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Sibling Mobile Drawer (outside sticky header) */}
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
          className={`abs-drawer fixed top-0 right-0 bottom-0 flex w-[min(340px,100vw)] flex-col bg-white text-[#0b1f3a] shadow-2xl ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#0b1f3a] px-5 py-4 text-white">
            <span className="text-base font-bold">ABS Navy &amp; Gold Menu</span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-white/20"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-4 text-sm">
            <div className="flex flex-col gap-1.5 border-b border-[#e2e8f0] pb-4">
              <Link
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md bg-[#f5b301] px-3.5 py-2.5 font-bold text-[#0b1f3a]"
              >
                Explore Full Range ({CATALOG.length} Tools)
              </Link>
              <Link
                href="/shop?availability=sale"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3.5 py-2 font-semibold text-[#0b1f3a] hover:bg-[#fffbeb]"
              >
                Clearance Deals
              </Link>
              <Link
                href="/shop?availability=quote"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3.5 py-2 font-semibold text-[#15803d] hover:bg-[#f0fdf4]"
              >
                Bulk &amp; Contractor Quotes
              </Link>
              <a
                href={waLink('Assalam o Alaikum, I would like workshop counter info.')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-2 rounded-md bg-[#15803d] px-3.5 py-2 font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
            <div className="mt-4">
              <div className="mb-2 text-xs font-bold tracking-wider text-[#64748b] uppercase">
                Departments
              </div>
              <div className="flex flex-col gap-1">
                {DEPARTMENTS.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/departments/${d.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-[#0b1f3a] hover:bg-[#f8fafc]"
                  >
                    <span>{d.shortName}</span>
                    <span className="text-xs text-[#64748b]">{d.index}</span>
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
