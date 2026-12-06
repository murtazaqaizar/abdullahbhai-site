'use client';

import Link from 'next/link';
import { Bookmark, Eye, MessageCircle, ShoppingCart } from 'lucide-react';
import { formatPkr, getDepartmentBySlug, waLink } from '@/data/business';
import { Product } from '@/data/catalog';
import { useStore } from '@/context/store-context';

export function ProProductCard({
  product: p,
  view = 'grid',
}: {
  product: Product;
  view?: 'grid' | 'list';
}) {
  const { addToCart, toggleShortlist, isShortlisted, openQuickView } = useStore();
  const saved = isShortlisted(p.code);
  const dept = getDepartmentBySlug(p.departmentSlug);

  const stockInfo =
    p.stockStatus === 'in_stock'
      ? { label: 'In Stock', dot: 'bg-[#15803d]', text: 'text-[#15803d]' }
      : p.stockStatus === 'low_stock'
      ? { label: 'Low Stock', dot: 'bg-[#d97706]', text: 'text-[#b45309]' }
      : { label: 'Out of Stock', dot: 'bg-[#64748b]', text: 'text-[#64748b]' };

  const badge =
    p.mode === 'quote'
      ? { label: 'Bulk Quote', cls: 'bg-[#16202a] text-white' }
      : p.mode === 'oos'
      ? { label: 'Out of Stock', cls: 'bg-[#f1f5f9] text-[#475569] border border-[#cbd5e1]' }
      : p.mode === 'sale' && p.savePct
      ? { label: `Save ${p.savePct}%`, cls: 'bg-[#d91419] text-white' }
      : null;

  const waMsg =
    p.mode === 'quote'
      ? `Assalam o Alaikum, please send bulk/trade quote for ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code}).`
      : p.mode === 'oos'
      ? `Assalam o Alaikum, is ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code}) coming back in stock, or what alternative is available?`
      : `Assalam o Alaikum, I would like to order ${p.brand} ${p.name} (Model: ${p.model}, SKU: ${p.code}).`;

  if (view === 'list') {
    return (
      <article className="pro-card flex flex-col justify-between gap-4 rounded-lg border border-[#e2e7ed] bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <Link
            href={`/pro/products/${p.slug}`}
            className="relative h-24 w-28 shrink-0 overflow-hidden rounded-md border border-[#eef1f5] bg-[#f8fafc]"
          >
            <img src={p.img} alt={p.alt} className="pro-card-img h-full w-full object-cover" loading="lazy" />
            {badge ? (
              <span className={`pointer-events-none absolute top-1.5 left-1.5 rounded px-1.5 py-0.5 text-[10px] font-bold ${badge.cls}`}>
                {badge.label}
              </span>
            ) : null}
          </Link>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded bg-[#f1f5f9] px-2 py-0.5 font-semibold text-[#16202a]">{p.brand}</span>
              <span className="font-[family-name:var(--font-mono)] text-[#607080]">{p.model}</span>
              {dept ? <span className="hidden text-[#607080] md:inline">· {dept.shortName}</span> : null}
            </div>

            <Link
              href={`/pro/products/${p.slug}`}
              className="mt-1.5 block text-base font-bold leading-snug text-[#16202a] hover:text-[#d91419]"
            >
              {p.name}
            </Link>

            <div className="mt-1 text-xs text-[#607080]">{p.specs.slice(0, 3).join(' · ')}</div>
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
                <span className="text-base font-bold text-[#15803d]">Request Bulk Quote</span>
              ) : (
                <div className="flex items-baseline gap-2 sm:justify-end">
                  <span className="tabular text-lg font-bold text-[#16202a]">{formatPkr(p.pricePkr ?? 0)}</span>
                  {p.compareAtPkr ? (
                    <span className="tabular text-xs text-[#607080] line-through">{formatPkr(p.compareAtPkr)}</span>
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
              className="abs-btn inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#d5dce4] bg-white text-[#425263] hover:border-[#16202a] hover:text-[#16202a]"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
            </button>

            {p.mode === 'retail' || p.mode === 'sale' ? (
              <button
                type="button"
                onClick={() => addToCart(p.code, 1)}
                className="abs-btn inline-flex h-10 items-center gap-1.5 rounded-md bg-[#d91419] px-4 text-sm font-semibold text-white hover:bg-[#b00e12]"
              >
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                <span>Add to Cart</span>
              </button>
            ) : p.mode === 'quote' ? (
              <a
                href={waLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="abs-btn inline-flex h-10 items-center gap-1.5 rounded-md bg-[#15803d] px-4 text-sm font-semibold text-white hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Request Quote</span>
              </a>
            ) : (
              <a
                href={waLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="abs-btn inline-flex h-10 items-center gap-1.5 rounded-md bg-[#16202a] px-4 text-sm font-semibold text-white hover:bg-[#233242]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Inquire Restock</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => toggleShortlist(p.code)}
              aria-label={saved ? `Remove ${p.name} from shortlist` : `Save ${p.name} to shortlist`}
              aria-pressed={saved}
              className={`abs-btn inline-flex h-10 w-10 items-center justify-center rounded-md border ${
                saved ? 'border-[#d91419] bg-[#d91419] text-white' : 'border-[#d5dce4] bg-white text-[#607080] hover:border-[#16202a]'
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
    <article className="pro-card flex flex-col justify-between overflow-hidden rounded-lg border border-[#e2e7ed] bg-white p-4">
      <div>
        {/* Clean Brand + Model Header */}
        <div className="mb-2.5 flex items-center justify-between gap-2 text-xs">
          <span className="rounded bg-[#f1f5f9] px-2 py-0.5 font-semibold text-[#16202a]">{p.brand}</span>
          <span className="truncate font-[family-name:var(--font-mono)] text-[#607080]">{p.model}</span>
        </div>

        {/* Full-Scale Product Image Frame */}
        <div className="relative mb-3.5 aspect-[4/3] overflow-hidden rounded-md border border-[#eef1f5] bg-[#f8fafc]">
          <Link href={`/pro/products/${p.slug}`} className="block h-full w-full">
            <img src={p.img} alt={p.alt} className="pro-card-img h-full w-full object-cover" loading="lazy" />
          </Link>
          {badge ? (
            <span className={`pointer-events-none absolute top-2 left-2 rounded px-2 py-0.5 text-xs font-bold ${badge.cls}`}>
              {badge.label}
            </span>
          ) : null}
          <button
            type="button"
            onClick={() => openQuickView(p.code)}
            aria-label={`Quick view ${p.name}`}
            className="abs-btn absolute right-2 bottom-2 inline-flex h-8 items-center gap-1 rounded border border-[#d5dce4] bg-white/95 px-2.5 text-xs font-semibold text-[#16202a] shadow-sm hover:border-[#16202a]"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick View</span>
          </button>
        </div>

        {/* Title & Key Specs */}
        <Link
          href={`/pro/products/${p.slug}`}
          className="line-clamp-2 min-h-[2.65rem] text-[15px] font-bold leading-snug text-[#16202a] hover:text-[#d91419]"
        >
          {p.name}
        </Link>

        <div className="mt-1.5 truncate text-xs text-[#607080]">
          {p.specs.slice(0, 2).join(' · ')}
        </div>
      </div>

      {/* Availability, Price & Full-Scale Actions */}
      <div className="mt-4 border-t border-[#eef1f5] pt-3">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
          <span className={`inline-flex items-center gap-1.5 font-medium ${stockInfo.text}`}>
            <span className={`h-2 w-2 rounded-full ${stockInfo.dot}`} aria-hidden="true" />
            {stockInfo.label}
          </span>
          <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#607080]">
            {p.code}
          </span>
        </div>

        <div className="mb-3">
          {p.mode === 'quote' ? (
            <span className="text-base font-bold text-[#15803d]">Request Bulk Quote</span>
          ) : (
            <div className="flex items-baseline gap-2">
              <span className="tabular text-lg font-bold text-[#16202a]">{formatPkr(p.pricePkr ?? 0)}</span>
              {p.compareAtPkr ? (
                <span className="tabular text-xs text-[#607080] line-through">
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
              className="abs-btn inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#d91419] px-3 text-sm font-semibold text-white hover:bg-[#b00e12]"
            >
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              <span>Add to Cart</span>
            </button>
          ) : p.mode === 'quote' ? (
            <a
              href={waLink(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="abs-btn inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#15803d] px-3 text-sm font-semibold text-white hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Request Quote</span>
            </a>
          ) : (
            <a
              href={waLink(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="abs-btn inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#16202a] px-3 text-sm font-semibold text-white hover:bg-[#233242]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Inquire Restock</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => toggleShortlist(p.code)}
            aria-label={saved ? `Remove ${p.name} from shortlist` : `Save ${p.name} to shortlist`}
            aria-pressed={saved}
            className={`abs-btn inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border ${
              saved
                ? 'border-[#d91419] bg-[#d91419] text-white'
                : 'border-[#d5dce4] bg-[#f8fafc] text-[#425263] hover:border-[#16202a]'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
