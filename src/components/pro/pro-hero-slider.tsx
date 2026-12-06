'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, MessageCircle, ShoppingCart } from 'lucide-react';
import { formatPkr, waLink } from '@/data/business';
import { Product } from '@/data/catalog';
import { useStore } from '@/context/store-context';

export interface HeroSlideData {
  eyebrow: string;
  headline: string;
  subcopy: string;
  ctaLabel: string;
  ctaHref: string;
  product: Product;
  accent: 'red' | 'dark' | 'green';
}

export function ProHeroSlider({ slides }: { slides: HeroSlideData[] }) {
  const { addToCart } = useStore();
  const [index, setIndex] = useState(0);

  if (slides.length === 0) return null;
  const active = slides[index % slides.length];
  const p = active.product;

  const prev = () => setIndex((cur) => (cur - 1 + slides.length) % slides.length);
  const next = () => setIndex((cur) => (cur + 1) % slides.length);

  const bgClass =
    active.accent === 'red'
      ? 'bg-gradient-to-br from-[#1b2430] via-[#16202a] to-[#2b1518]'
      : active.accent === 'green'
      ? 'bg-gradient-to-br from-[#16202a] via-[#172822] to-[#16202a]'
      : 'bg-gradient-to-br from-[#16202a] via-[#1e293b] to-[#0f172a]';

  return (
    <div
      className={`relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-xl border border-[#2a3848] p-6 text-white sm:p-8 lg:min-h-[420px] ${bgClass}`}
      aria-roledescription="carousel"
      aria-label="Featured workshop deals and flagship tools"
    >
      <div className="grid flex-1 grid-cols-1 items-center gap-6 md:grid-cols-[1.25fr_0.95fr]">
        <div>
          <span className="inline-block rounded bg-[#d91419] px-3 py-1 text-xs font-bold tracking-wide text-white uppercase">
            {active.eyebrow}
          </span>

          <h1 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            {active.headline}
          </h1>

          <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
            {active.subcopy}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {p.mode === 'quote' ? (
              <a
                href={waLink(
                  `Assalam o Alaikum, please share contractor / bulk quote for ${p.brand} ${p.name} (${p.model}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="abs-btn inline-flex h-11 items-center gap-2 rounded-md bg-[#15803d] px-5 text-sm font-semibold text-white hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{active.ctaLabel}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => addToCart(p.code, 1)}
                className="abs-btn inline-flex h-11 items-center gap-2 rounded-md bg-[#d91419] px-5 text-sm font-semibold text-white hover:bg-[#b00e12]"
              >
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                <span>Add to Cart — {formatPkr(p.pricePkr ?? 0)}</span>
              </button>
            )}

            <Link
              href={active.ctaHref}
              className="abs-btn inline-flex h-11 items-center rounded-md border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20"
            >
              View Specifications →
            </Link>
          </div>
        </div>

        {/* Clean Framed Product Card inside Hero */}
        <Link
          href={`/pro/products/${p.slug}`}
          className="group relative mx-auto flex w-full max-w-[320px] flex-col overflow-hidden rounded-xl border border-white/15 bg-white p-4 text-[#16202a] shadow-2xl"
        >
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="rounded bg-[#f1f5f9] px-2 py-0.5 font-bold text-[#16202a]">{p.brand}</span>
            <span className="font-[family-name:var(--font-mono)] text-[#607080]">{p.model}</span>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#f8fafc]">
            <img
              src={p.img}
              alt={p.alt}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {p.savePct ? (
              <span className="absolute top-2 left-2 rounded bg-[#d91419] px-2 py-0.5 text-xs font-bold text-white">
                Save {p.savePct}%
              </span>
            ) : null}
          </div>
          <div className="mt-3 line-clamp-1 text-sm font-bold text-[#16202a]">{p.name}</div>
          <div className="mt-1 flex items-baseline gap-2">
            {p.mode === 'quote' ? (
              <span className="text-base font-bold text-[#15803d]">Bulk Quote Available</span>
            ) : (
              <>
                <span className="tabular text-lg font-bold text-[#16202a]">{formatPkr(p.pricePkr ?? 0)}</span>
                {p.compareAtPkr ? (
                  <span className="tabular text-xs text-[#607080] line-through">{formatPkr(p.compareAtPkr)}</span>
                ) : null}
              </>
            )}
          </div>
        </Link>
      </div>

      {/* Bottom Slider Navigation */}
      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
        <div className="flex items-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.product.code}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Show hero slide ${idx + 1}: ${s.headline}`}
              aria-pressed={idx === index}
              className={`h-2.5 rounded-full transition-all ${
                idx === index ? 'w-7 bg-[#d91419]' : 'w-2.5 bg-white/35 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
