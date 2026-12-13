'use client';

import React, { useMemo, useState } from 'react';
import { CheckCircle2, ShieldCheck, Star } from 'lucide-react';
import type { Product } from '@/data/catalog';
import type { PublicReview } from '@/lib/catalog-source';

type ReviewSort = 'recent' | 'highest' | 'lowest';

function Stars({ value, size = 'h-4 w-4' }: { value: number; size?: string }) {
  return (
    <span className="flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} className={`${size} ${s <= Math.round(value) ? 'fill-[#f5b301] text-[#f5b301]' : 'text-[#cbd5e1]'}`} />
      ))}
    </span>
  );
}

const fieldClass =
  'w-full rounded-lg border border-[#cbd5e1] bg-white px-3.5 text-base text-[#0b1f3a] outline-none focus:border-[#0b1f3a] focus:ring-2 focus:ring-[#f5b301]/60';

/** Reviews published in the inventory software; new ones wait in its Website reviews page. */
export function GoldProductReviews({ product, reviews }: { product: Product; reviews: PublicReview[] }) {
  const [formOpen, setFormOpen] = useState(false);
  const [sort, setSort] = useState<ReviewSort>('recent');
  const [rating, setRating] = useState(5);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const sorted = useMemo(() => {
    const list = [...reviews];
    if (sort === 'highest') list.sort((a, b) => b.rating - a.rating);
    else if (sort === 'lowest') list.sort((a, b) => a.rating - b.rating);
    else list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return list;
  }, [reviews, sort]);

  const average = reviews.length ? reviews.reduce((t, r) => t + r.rating, 0) / reviews.length : 0;
  const countOf = (stars: number) => reviews.filter((r) => r.rating === stars).length;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setSending(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          productCode: product.code,
          rating,
          author: fd.get('author'),
          city: fd.get('city'),
          orderRef: fd.get('orderRef'),
          title: fd.get('title'),
          body: fd.get('body'),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setErrorMsg(data.error ?? 'Could not send the review. Please try again.');
        return;
      }
      form.reset();
      setRating(5);
      setFormOpen(false);
      setSubmitted(true);
    } catch {
      setErrorMsg('Could not send the review. Check your connection and try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="border-t border-[#e2e8f0] bg-white py-10" id="gold-reviews" aria-labelledby="reviews-heading">
      <div className="gold-wrap">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="reviews-heading" className="gold-display text-2xl font-extrabold text-[#0b1f3a] uppercase">
              Customer reviews
            </h2>
            <p className="mt-1 text-sm text-[#64748b]">Every review is read by the shop before it appears here.</p>
          </div>
          <button
            type="button"
            aria-expanded={formOpen}
            aria-controls="review-form"
            onClick={() => {
              setFormOpen((v) => !v);
              setSubmitted(false);
            }}
            className="abs-btn inline-flex h-11 items-center rounded-lg bg-[#f5b301] px-5 text-sm font-extrabold text-[#0b1f3a] hover:bg-[#e0a200]"
          >
            {formOpen ? 'Close' : 'Write a review'}
          </button>
        </div>

        {submitted && (
          <p role="status" className="mb-6 flex items-center gap-2 rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] p-4 text-sm font-semibold text-[#166534]">
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            Thank you. Your review will appear once the shop has read it.
          </p>
        )}

        {formOpen && (
          <form id="review-form" onSubmit={handleSubmit} className="mb-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-5 sm:grid-cols-2">
            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-sm font-bold">Your rating</legend>
              <div className="flex gap-1" role="radiogroup" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={rating === s}
                    aria-label={`${s} star${s === 1 ? '' : 's'}`}
                    onClick={() => setRating(s)}
                    className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white"
                  >
                    <Star className={`h-6 w-6 ${s <= rating ? 'fill-[#f5b301] text-[#f5b301]' : 'text-[#94a3b8]'}`} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="text-sm font-bold">
              Your name
              <input name="author" required minLength={2} maxLength={60} autoComplete="name" className={`${fieldClass} mt-1.5 h-12`} />
            </label>
            <label className="text-sm font-bold">
              City <span className="font-normal text-[#64748b]">(optional)</span>
              <input name="city" maxLength={40} autoComplete="address-level2" className={`${fieldClass} mt-1.5 h-12`} />
            </label>
            <label className="text-sm font-bold sm:col-span-2">
              Order number <span className="font-normal text-[#64748b]">(optional, marks you as a verified buyer)</span>
              <input name="orderRef" maxLength={20} placeholder="ABS-2026-1234" className={`${fieldClass} mt-1.5 h-12 uppercase`} />
            </label>
            <label className="text-sm font-bold sm:col-span-2">
              Headline
              <input name="title" required minLength={3} maxLength={100} className={`${fieldClass} mt-1.5 h-12`} />
            </label>
            <label className="text-sm font-bold sm:col-span-2">
              Your review
              <textarea name="body" required minLength={10} maxLength={1500} rows={4} className={`${fieldClass} mt-1.5 py-3`} />
            </label>
            {errorMsg && (
              <p role="alert" className="text-sm font-semibold text-[#b91c1c] sm:col-span-2">
                {errorMsg}
              </p>
            )}
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={sending}
                className="abs-btn inline-flex h-12 items-center rounded-lg bg-[#0b1f3a] px-6 text-sm font-extrabold text-white hover:bg-[#13294d] disabled:opacity-60"
              >
                {sending ? 'Sending…' : 'Send review'}
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
          <div className="h-fit rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-5 text-sm">
            {reviews.length ? (
              <>
                <div className="flex items-baseline gap-2">
                  <span className="tabular text-3xl font-extrabold">{average.toFixed(1)}</span>
                  <span className="text-[#64748b]">out of 5</span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <Stars value={average} />
                  <span className="text-xs text-[#64748b]">
                    {reviews.length} review{reviews.length === 1 ? '' : 's'}
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="font-extrabold text-[#0b1f3a]">No reviews yet</div>
                <div className="mt-1 text-xs text-[#64748b]">Bought this tool? Be the first to review it.</div>
              </>
            )}
            <div className="mt-4 flex flex-col gap-2">
              {[5, 4, 3, 2, 1].map((stars) => {
                const n = countOf(stars);
                return (
                  <div key={stars} className="flex items-center gap-2 text-xs">
                    <span className="w-7 text-[#475569]">{stars}★</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#e2e8f0]">
                      <div
                        className="h-full origin-left rounded-full bg-[#f5b301]"
                        style={{ transform: `scaleX(${reviews.length ? n / reviews.length : 0})` }}
                      />
                    </div>
                    <span className="tabular w-5 text-right text-[#475569]">{n}</span>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 flex items-start gap-2 text-xs text-[#475569]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" aria-hidden="true" />
              Verified buyer means the review gave an order number that includes this product.
            </p>
          </div>

          <div>
            {reviews.length > 1 && (
              <label className="mb-4 inline-flex items-center gap-2 text-sm font-bold">
                Sort
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as ReviewSort)}
                  className="h-10 rounded-lg border border-[#cbd5e1] bg-white px-3 text-sm font-normal"
                >
                  <option value="recent">Newest first</option>
                  <option value="highest">Highest rated</option>
                  <option value="lowest">Lowest rated</option>
                </select>
              </label>
            )}
            {sorted.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-[#cbd5e1] p-6 text-sm text-[#64748b]">
                No published reviews for this product yet.
              </p>
            ) : (
              <ul className="flex flex-col gap-4">
                {sorted.map((r) => (
                  <li key={r.id} className="rounded-2xl border border-[#e2e8f0] p-5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <Stars value={r.rating} />
                      <span className="sr-only">{r.rating} out of 5 stars</span>
                      <h3 className="font-extrabold">{r.title}</h3>
                    </div>
                    <p className="mt-2 text-[#334155]">{r.body}</p>
                    <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64748b]">
                      <span className="font-semibold text-[#0b1f3a]">
                        {r.author}
                        {r.city ? `, ${r.city}` : ''}
                      </span>
                      <span>{new Date(r.createdAt).toLocaleDateString('en-PK', { dateStyle: 'medium' })}</span>
                      {r.verified && (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#15803d]">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Verified buyer
                        </span>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
