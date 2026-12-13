'use client';

import Link from 'next/link';
import { ArrowRight, Bookmark, Eye, MessageCircle, ShoppingCart } from 'lucide-react';
import { formatPkr, getDepartmentBySlug, waLink } from '@/data/business';
import { Product } from '@/data/catalog';
import { useStore } from '@/context/store-context';

export function GoldProductCard({
  product: p,
  view = 'grid',
}: {
  product: Product;
  view?: 'grid' | 'list';
}) {
  const { addToCart, toggleShortlist, isShortlisted, openQuickView } = useStore();
  const saved = isShortlisted(p.code);
  const dept = getDepartmentBySlug(p.departmentSlug);

  const badge =
    p.mode === 'quote'
      ? { label: 'BULK QUOTE', cls: 'bg-[#0b1f3a] text-[#f5b301]' }
      : p.mode === 'oos'
      ? { label: 'OUT OF STOCK', cls: 'bg-[#f1f5f9] text-[#475569] border border-[#cbd5e1]' }
      : p.mode === 'sale' && p.savePct
      ? { label: `SAVE ${p.savePct}%`, cls: 'bg-[#d91419] text-white' }
      : p.featured
      ? { label: 'FEATURED', cls: 'bg-[#f5b301] text-[#0b1f3a]' }
      : null;

  const stockInfo =
    p.stockStatus === 'in_stock'
      ? { label: 'In Stock', dot: 'bg-[#15803d]', text: 'text-[#15803d]' }
      : p.stockStatus === 'low_stock'
      ? { label: 'Low Stock', dot: 'bg-[#d97706]', text: 'text-[#b45309]' }
      : { label: 'Out of Stock', dot: 'bg-[#64748b]', text: 'text-[#64748b]' };

  const waMsg =
    p.mode === 'quote'
      ? `Assalam o Alaikum, please send bulk/trade quote for ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code}).`
      : p.mode === 'oos'
      ? `Assalam o Alaikum, is ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code}) coming back in stock, or what alternative is available?`
      : `Assalam o Alaikum, I would like to order ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code}).`;

  if (view === 'list') {
    return (
      <article className="gold-card flex flex-col justify-between gap-4 rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_6px_20px_rgba(11,31,58,0.05)] sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <Link
            href={`/products/${p.slug}`}
            className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl border border-[#f1f5f9] bg-[#f8fafc]"
          >
            <img src={p.img} alt={p.alt} className="gold-card-img h-full w-full object-cover" loading="lazy" />
            {badge ? (
              <span className={`pointer-events-none absolute top-1.5 left-1.5 rounded px-2 py-0.5 text-[10px] font-extrabold ${badge.cls}`}>
                {badge.label}
              </span>
            ) : null}
          </Link>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded bg-[#0b1f3a] px-2 py-0.5 font-bold text-[#f5b301]">{p.brand}</span>
              <span className="font-[family-name:var(--font-mono)] text-[#64748b]">{p.model}</span>
              {dept ? <span className="hidden text-[#64748b] md:inline">· {dept.shortName}</span> : null}
            </div>

            <Link
              href={`/products/${p.slug}`}
              className="mt-1.5 block text-base font-extrabold leading-snug text-[#0b1f3a] hover:underline hover:decoration-[#f5b301] hover:decoration-2 hover:underline-offset-4"
            >
              {p.name}
            </Link>

            <div className="mt-1 text-xs text-[#64748b]">{p.specs.slice(0, 3).join(' · ')}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
          <div className="text-left sm:text-right">
            <div className={`inline-flex items-center gap-1.5 text-xs font-medium ${stockInfo.text}`}>
              <span className={`h-2 w-2 rounded-full ${stockInfo.dot}`} aria-hidden="true" />
              {stockInfo.label}
            </div>
            <div className="mt-0.5">
              {p.mode === 'quote' ? (
                <span className="text-base font-extrabold text-[#15803d]">Request Bulk Quote</span>
              ) : (
                <div className="flex items-baseline gap-2 sm:justify-end">
                  <span className="tabular text-lg font-extrabold text-[#0b1f3a]">{formatPkr(p.pricePkr ?? 0)}</span>
                  {p.compareAtPkr ? (
                    <span className="tabular text-xs text-[#64748b] line-through">{formatPkr(p.compareAtPkr)}</span>
                  ) : null}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openQuickView(p.code)}
              aria-label={`Quick view ${p.name}`}
              className="abs-btn inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#cbd5e1] bg-white text-[#0b1f3a] hover:border-[#0b1f3a]"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
            </button>

            {p.mode === 'retail' || p.mode === 'sale' ? (
              <button
                type="button"
                onClick={() => addToCart(p.code, 1)}
                className="abs-btn inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#f5b301] px-4 text-sm font-extrabold text-[#0b1f3a] hover:bg-[#e0a200]"
              >
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                <span>Add to cart</span>
              </button>
            ) : (
              <a
                href={waLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className={`abs-btn inline-flex h-10 items-center gap-1.5 rounded-lg px-4 text-sm font-bold text-white ${
                  p.mode === 'quote' ? 'bg-[#15803d] hover:bg-[#166534]' : 'bg-[#0b1f3a] hover:bg-[#152d4e]'
                }`}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{p.mode === 'quote' ? 'Request a quote' : 'Ask about restock'}</span>
              </a>
            )}

            <Link
              href={`/products/${p.slug}`}
              aria-label={`View details of ${p.name}`}
              className="abs-btn inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#cbd5e1] bg-white text-[#0b1f3a] hover:border-[#0b1f3a]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => toggleShortlist(p.code)}
              aria-label={saved ? `Remove ${p.name} from shortlist` : `Save ${p.name} to shortlist`}
              aria-pressed={saved}
              className={`abs-btn inline-flex h-10 w-10 items-center justify-center rounded-lg border ${
                saved ? 'border-[#0b1f3a] bg-[#0b1f3a] text-[#f5b301]' : 'border-[#cbd5e1] bg-white text-[#64748b]'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="gold-card flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_6px_20px_rgba(11,31,58,0.05)]">
      <div>
        {/* Top Reference Badge + Bookmark */}
        <div className="mb-3 flex items-center justify-between gap-2">
          {badge ? (
            <span className={`rounded px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide uppercase ${badge.cls}`}>
              {badge.label}
            </span>
          ) : (
            <span className="rounded bg-[#f1f5f9] px-2 py-0.5 text-[11px] font-bold text-[#0b1f3a]">
              {p.brand}
            </span>
          )}

          <button
            type="button"
            onClick={() => toggleShortlist(p.code)}
            aria-label={saved ? `Remove ${p.name} from shortlist` : `Save ${p.name} to shortlist`}
            aria-pressed={saved}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
              saved
                ? 'border-[#0b1f3a] bg-[#0b1f3a] text-[#f5b301]'
                : 'border-[#e2e8f0] bg-[#f8fafc] text-[#64748b] hover:border-[#0b1f3a] hover:text-[#0b1f3a]'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
        </div>

        {/* Clean Studio Image */}
        <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-xl border border-[#f1f5f9] bg-[#f8fafc]">
          <Link href={`/products/${p.slug}`} className="block h-full w-full">
            <img src={p.img} alt={p.alt} className="gold-card-img h-full w-full object-cover" loading="lazy" />
          </Link>
          <button
            type="button"
            onClick={() => openQuickView(p.code)}
            aria-label={`Quick view ${p.name}`}
            className="abs-btn absolute right-2 bottom-2 inline-flex h-8 items-center gap-1 rounded-md border border-[#e2e8f0] bg-white/95 px-2.5 text-xs font-semibold text-[#0b1f3a] shadow-sm hover:border-[#0b1f3a]"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick View</span>
          </button>
        </div>

        {/* Brand & Model */}
        <div className="mb-1 flex items-center justify-between text-xs text-[#64748b]">
          <span className="font-bold text-[#0b1f3a]">{p.brand}</span>
          <span className="font-[family-name:var(--font-mono)]">{p.model}</span>
        </div>

        {/* Bold Reference Title + Tagline Spec */}
        <Link
          href={`/products/${p.slug}`}
          className="line-clamp-2 min-h-[2.6rem] text-[15px] font-extrabold leading-snug text-[#0b1f3a] hover:underline hover:decoration-[#f5b301] hover:decoration-2 hover:underline-offset-4"
        >
          {p.name}
        </Link>

        <div className="mt-1 truncate text-xs text-[#64748b]">
          {p.specs.slice(0, 2).join(' · ')}
        </div>
      </div>

      {/* Reference Bottom Row: Price Left, Gold View Details CTA + Cart Icon */}
      <div className="mt-4 border-t border-[#f1f5f9] pt-3.5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <span className={`inline-flex items-center gap-1.5 font-medium ${stockInfo.text}`}>
            <span className={`h-2 w-2 rounded-full ${stockInfo.dot}`} aria-hidden="true" />
            {stockInfo.label}
          </span>
          <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#64748b]">
            {p.code}
          </span>
        </div>

        <div className="mb-3">
          {p.mode === 'quote' ? (
            <span className="text-base font-extrabold text-[#15803d]">Request Bulk Quote</span>
          ) : (
            <div className="flex items-baseline gap-2">
              <span className="tabular text-lg font-extrabold text-[#0b1f3a]">{formatPkr(p.pricePkr ?? 0)}</span>
              {p.compareAtPkr ? (
                <span className="tabular text-xs text-[#64748b] line-through">
                  {formatPkr(p.compareAtPkr)}
                </span>
              ) : null}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {p.mode === 'retail' || p.mode === 'sale' ? (
            <button
              type="button"
              onClick={() => addToCart(p.code, 1)}
              className="abs-btn inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#f5b301] px-3 text-sm font-extrabold text-[#0b1f3a] hover:bg-[#e0a200]"
            >
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              <span>Add to cart</span>
            </button>
          ) : (
            <a
              href={waLink(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className={`abs-btn inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-lg px-3 text-sm font-bold text-white ${
                p.mode === 'quote' ? 'bg-[#15803d] hover:bg-[#166534]' : 'bg-[#0b1f3a] hover:bg-[#152d4e]'
              }`}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{p.mode === 'quote' ? 'Request a quote' : 'Ask about restock'}</span>
            </a>
          )}

          <Link
            href={`/products/${p.slug}`}
            aria-label={`View details of ${p.name}`}
            className="abs-btn inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#cbd5e1] bg-white text-[#0b1f3a] hover:border-[#0b1f3a]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
