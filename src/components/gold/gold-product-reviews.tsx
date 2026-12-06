'use client';

import React, { useMemo, useState } from 'react';
import { CheckCircle2, Clock, ImagePlus, ShieldCheck, Star } from 'lucide-react';
import { Product } from '@/data/catalog';
import { CustomerReview, useStore } from '@/context/store-context';

type ReviewSort = 'recent' | 'highest' | 'lowest' | 'photos';

export function GoldProductReviews({ product }: { product: Product }) {
  const { getReviewsForProduct, submitReview } = useStore();
  const reviews = getReviewsForProduct(product.code);

  const [formOpen, setFormOpen] = useState(false);
  const [sort, setSort] = useState<ReviewSort>('recent');
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [author, setAuthor] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>(undefined);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const sortedReviews = useMemo(() => {
    let list = [...reviews];
    if (sort === 'photos') {
      list = list.filter((r) => Boolean(r.photoDataUrl));
    } else if (sort === 'highest') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'lowest') {
      list.sort((a, b) => a.rating - b.rating);
    } else {
      list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
    return list;
  }, [reviews, sort]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setPhotoDataUrl(undefined);
      return;
    }
    if (file.size > 1_500_000) {
      setErrorMsg('Please choose a photo under 1.5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPhotoDataUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !title.trim() || !body.trim()) {
      setErrorMsg('Please fill your name, review headline, and review details.');
      return;
    }
    setErrorMsg(null);
    submitReview({
      productCode: product.code,
      author: author.trim(),
      orderRef: orderRef.trim() || undefined,
      rating,
      title: title.trim(),
      body: body.trim(),
      photoDataUrl,
    });
    setAuthor('');
    setOrderRef('');
    setTitle('');
    setBody('');
    setPhotoDataUrl(undefined);
    setFormOpen(false);
    setSubmittedNotice(true);
  };

  const publishedCount = 0;

  return (
    <section className="border-t border-[#e2e8f0] bg-white py-10" id="gold-reviews">
      <div className="gold-wrap">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="gold-display text-2xl font-extrabold text-[#0b1f3a] uppercase">
              Customer Reviews (Owner-Moderated)
            </h2>
            <p className="mt-1 text-sm text-[#64748b]">
              Honest feedback only — zero fabricated ratings. Every submitted review is approved before publishing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFormOpen((v) => !v)}
            className="abs-btn inline-flex h-10 items-center rounded-lg bg-[#f5b301] px-5 text-sm font-extrabold text-[#0b1f3a] hover:bg-[#e0a200]"
          >
            {formOpen ? 'Cancel Review' : 'Write a Review'}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
          <div className="rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-5 text-sm">
            <div className="font-extrabold text-[#0b1f3a]">No published reviews yet</div>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="flex items-center gap-0.5 text-[#cbd5e1]" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-4 w-4" />
                ))}
              </div>
              <span className="text-xs text-[#64748b]">Be the first</span>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              {[5, 4, 3, 2, 1].map((stars) => (
                <div key={stars} className="flex items-center gap-2 text-xs">
                  <span className="w-7 text-[#475569]">{stars}★</span>
                  <div className="h-2 flex-1 rounded-full bg-[#e2e8f0]" />
                  <span className="tabular w-4 text-right text-[#64748b]">
                    {publishedCount}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#e2e8f0] bg-white p-3 text-xs text-[#475569]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" aria-hidden="true" />
              <span>
                Include an <code className="font-[family-name:var(--font-mono)] font-semibold">ABS-</code> order # for a Verified Buyer badge upon approval.
              </span>
            </div>
          </div>

          <div>
            {submittedNotice ? (
              <div className="mb-4 flex items-center gap-2 rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] p-4 text-sm font-medium text-[#15803d]">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>
                  Thank you — your review is queued below as <strong>Pending Owner Approval</strong>.
                </span>
              </div>
            ) : null}

            {formOpen ? (
              <form onSubmit={handleSubmit} className="mb-5 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-5 text-sm">
                <h3 className="text-base font-extrabold text-[#0b1f3a]">Submit Review for {product.model}</h3>
                {errorMsg ? (
                  <div className="mt-2 rounded bg-[#fdecec] px-3 py-2 text-xs font-semibold text-[#d91419]">
                    {errorMsg}
                  </div>
                ) : null}

                <div className="mt-3 flex items-center gap-2">
                  <span className="font-bold text-[#0b1f3a]">Rating:</span>
                  <div className="flex items-center gap-1" role="group" aria-label="Select star rating">
                    {([1, 2, 3, 4, 5] as const).map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`${star} stars`}
                        aria-pressed={rating >= star}
                        className="rounded p-1 hover:bg-white"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            rating >= star ? 'fill-[#f5b301] text-[#f5b301]' : 'text-[#cbd5e1]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="gold-rev-author" className="mb-1 block text-xs font-bold text-[#0b1f3a]">
                      Your Name *
                    </label>
                    <input
                      id="gold-rev-author"
                      type="text"
                      required
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="e.g. Tariq Mahmood"
                      className="h-10 w-full rounded-lg border border-[#cbd5e1] bg-white px-3 text-base text-[#0b1f3a] sm:text-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="gold-rev-order" className="mb-1 block text-xs font-bold text-[#0b1f3a]">
                      Order # (Optional for Verified)
                    </label>
                    <input
                      id="gold-rev-order"
                      type="text"
                      value={orderRef}
                      onChange={(e) => setOrderRef(e.target.value)}
                      placeholder="e.g. ABS-2026-0104"
                      className="h-10 w-full rounded-lg border border-[#cbd5e1] bg-white px-3 font-[family-name:var(--font-mono)] text-base text-[#0b1f3a] sm:text-xs"
                    />
                  </div>
                </div>

                <div className="mt-3">
                  <label htmlFor="gold-rev-title" className="mb-1 block text-xs font-bold text-[#0b1f3a]">
                    Headline *
                  </label>
                  <input
                    id="gold-rev-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Summarize torque, battery, or build quality"
                    className="h-10 w-full rounded-lg border border-[#cbd5e1] bg-white px-3 text-base text-[#0b1f3a] sm:text-xs"
                  />
                </div>

                <div className="mt-3">
                  <label htmlFor="gold-rev-body" className="mb-1 block text-xs font-bold text-[#0b1f3a]">
                    Review Details *
                  </label>
                  <textarea
                    id="gold-rev-body"
                    rows={3}
                    required
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Workshop feedback..."
                    className="w-full rounded-lg border border-[#cbd5e1] bg-white p-3 text-base text-[#0b1f3a] sm:text-xs"
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#cbd5e1] bg-white px-3.5 py-2 text-xs font-bold text-[#0b1f3a]">
                    <ImagePlus className="h-4 w-4" aria-hidden="true" />
                    <span>{photoDataUrl ? 'Change Photo' : 'Attach Photo (Optional)'}</span>
                    <input type="file" accept="image/*" onChange={handlePhotoChange} className="sr-only" />
                  </label>
                  <button
                    type="submit"
                    className="abs-btn h-10 rounded-lg bg-[#0b1f3a] px-5 text-xs font-extrabold text-[#f5b301] hover:bg-[#152d4e]"
                  >
                    Submit for Approval
                  </button>
                </div>

                {photoDataUrl ? (
                  <img
                    src={photoDataUrl}
                    alt="Uploaded review preview"
                    className="mt-3 h-16 w-16 rounded-lg border border-[#e2e8f0] object-cover"
                  />
                ) : null}
              </form>
            ) : null}

            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[#475569]">
                {reviews.length === 0
                  ? 'No reviews submitted yet'
                  : `${reviews.length} review(s) submitted from this browser`}
              </span>
              <div className="flex items-center gap-1.5">
                <label htmlFor="gold-review-sort" className="text-[#64748b]">
                  Sort:
                </label>
                <select
                  id="gold-review-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as ReviewSort)}
                  className="h-8 rounded-lg border border-[#cbd5e1] bg-white px-2.5 text-xs"
                >
                  <option value="recent">Most Recent</option>
                  <option value="highest">Highest</option>
                  <option value="lowest">Lowest</option>
                  <option value="photos">With Photos</option>
                </select>
              </div>
            </div>

            {sortedReviews.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#cbd5e1] p-8 text-center text-xs text-[#64748b]">
                No published reviews for this SKU yet. Click &ldquo;Write a Review&rdquo; above to test owner moderation.
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {sortedReviews.map((rev: CustomerReview) => (
                  <article key={rev.id} className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`h-4 w-4 ${
                                rev.rating >= s ? 'fill-[#f5b301] text-[#f5b301]' : 'text-[#cbd5e1]'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm font-extrabold text-[#0b1f3a]">{rev.title}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {rev.verifiedBuyer ? (
                          <span className="inline-flex items-center gap-1 rounded bg-[#f0fdf4] px-2.5 py-0.5 text-[11px] font-bold text-[#15803d]">
                            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            Verified Buyer
                          </span>
                        ) : null}
                        <span className="inline-flex items-center gap-1 rounded bg-[#fef3c7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400e]">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          Pending Owner Approval
                        </span>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-[#475569]">{rev.body}</p>
                    {rev.photoDataUrl ? (
                      <img
                        src={rev.photoDataUrl}
                        alt={`Review upload by ${rev.author}`}
                        className="mt-2.5 h-20 w-20 rounded-lg border border-[#e2e8f0] object-cover"
                      />
                    ) : null}
                    <div className="mt-2 font-[family-name:var(--font-mono)] text-[11px] text-[#64748b]">
                      Submitted by {rev.author}
                      {rev.orderRef ? ` · Ref ${rev.orderRef}` : ''}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
