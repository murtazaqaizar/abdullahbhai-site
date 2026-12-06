'use client';

import React, { useMemo, useState } from 'react';
import { CheckCircle2, Clock, ImagePlus, ShieldCheck, Star } from 'lucide-react';
import { Product } from '@/data/catalog';
import { CustomerReview, useStore } from '@/context/store-context';

type ReviewSort = 'recent' | 'highest' | 'lowest' | 'photos';

export function ProProductReviews({ product }: { product: Product }) {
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
    <section className="border-t border-[#e2e7ed] bg-white py-10" id="pro-reviews">
      <div className="pro-wrap">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#16202a]">Customer Reviews (Owner-Moderated)</h2>
            <p className="mt-1 text-sm text-[#607080]">
              Honest feedback only — zero fabricated ratings. Every submitted review is approved before publishing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFormOpen((v) => !v)}
            className="abs-btn inline-flex h-10 items-center rounded-md bg-[#d91419] px-5 text-sm font-semibold text-white hover:bg-[#b00e12]"
          >
            {formOpen ? 'Cancel Review' : 'Write a Review'}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
          <div className="rounded-xl border border-[#e2e7ed] bg-[#f8fafc] p-5 text-sm">
            <div className="font-bold text-[#16202a]">No published reviews yet</div>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="flex items-center gap-0.5 text-[#cbd5e1]" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-4 w-4" />
                ))}
              </div>
              <span className="text-xs text-[#607080]">Be the first</span>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              {[5, 4, 3, 2, 1].map((stars) => (
                <div key={stars} className="flex items-center gap-2 text-xs">
                  <span className="w-7 text-[#425263]">{stars}★</span>
                  <div className="h-2 flex-1 rounded-full bg-[#e2e7ed]" />
                  <span className="tabular w-4 text-right text-[#607080]">
                    {publishedCount}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#e2e7ed] bg-white p-3 text-xs text-[#425263]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" aria-hidden="true" />
              <span>
                Include an <code className="font-[family-name:var(--font-mono)] font-semibold">ABS-</code> order # for a Verified Buyer badge upon approval.
              </span>
            </div>
          </div>

          <div>
            {submittedNotice ? (
              <div className="mb-4 flex items-center gap-2 rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] p-4 text-sm font-medium text-[#15803d]">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>
                  Thank you — your review is queued below as <strong>Pending Owner Approval</strong>.
                </span>
              </div>
            ) : null}

            {formOpen ? (
              <form onSubmit={handleSubmit} className="mb-5 rounded-xl border border-[#e2e7ed] bg-[#f8fafc] p-5 text-sm">
                <h3 className="text-sm font-bold text-[#16202a]">Submit Review for {product.model}</h3>
                {errorMsg ? (
                  <div className="mt-2 rounded bg-[#fdecec] px-2.5 py-1.5 text-xs font-semibold text-[#d91419]">
                    {errorMsg}
                  </div>
                ) : null}

                <div className="mt-3 flex items-center gap-2">
                  <span className="font-semibold text-[#16202a]">Rating:</span>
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
                            rating >= star ? 'fill-[#e59f00] text-[#e59f00]' : 'text-[#b8c4d0]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pro-rev-author" className="mb-1 block font-semibold text-[#16202a]">
                      Your Name *
                    </label>
                    <input
                      id="pro-rev-author"
                      type="text"
                      required
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="e.g. Tariq Mahmood"
                      className="h-9 w-full rounded border border-[#b8c4d0] bg-white px-2.5 text-base text-[#16202a] sm:text-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="pro-rev-order" className="mb-1 block font-semibold text-[#16202a]">
                      Order # (Optional for Verified)
                    </label>
                    <input
                      id="pro-rev-order"
                      type="text"
                      value={orderRef}
                      onChange={(e) => setOrderRef(e.target.value)}
                      placeholder="e.g. ABS-2026-0104"
                      className="h-9 w-full rounded border border-[#b8c4d0] bg-white px-2.5 font-[family-name:var(--font-mono)] text-base text-[#16202a] sm:text-xs"
                    />
                  </div>
                </div>

                <div className="mt-3">
                  <label htmlFor="pro-rev-title" className="mb-1 block font-semibold text-[#16202a]">
                    Headline *
                  </label>
                  <input
                    id="pro-rev-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Summarize torque, battery, or build quality"
                    className="h-9 w-full rounded border border-[#b8c4d0] bg-white px-2.5 text-base text-[#16202a] sm:text-xs"
                  />
                </div>

                <div className="mt-3">
                  <label htmlFor="pro-rev-body" className="mb-1 block font-semibold text-[#16202a]">
                    Review Details *
                  </label>
                  <textarea
                    id="pro-rev-body"
                    rows={2}
                    required
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Workshop feedback..."
                    className="w-full rounded border border-[#b8c4d0] bg-white p-2.5 text-base text-[#16202a] sm:text-xs"
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#b8c4d0] bg-white px-3 py-1.5 font-semibold text-[#16202a]">
                    <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{photoDataUrl ? 'Change Photo' : 'Attach Photo (Optional)'}</span>
                    <input type="file" accept="image/*" onChange={handlePhotoChange} className="sr-only" />
                  </label>
                  <button
                    type="submit"
                    className="abs-btn h-9 rounded bg-[#d91419] px-4 font-bold text-white hover:bg-[#b00e12]"
                  >
                    Submit for Approval
                  </button>
                </div>

                {photoDataUrl ? (
                  <img
                    src={photoDataUrl}
                    alt="Uploaded review preview"
                    className="mt-2.5 h-16 w-16 rounded border border-[#d5dce4] object-cover"
                  />
                ) : null}
              </form>
            ) : null}

            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#425263]">
                {reviews.length === 0
                  ? 'No reviews submitted yet'
                  : `${reviews.length} review(s) submitted from this browser`}
              </span>
              <div className="flex items-center gap-1.5">
                <label htmlFor="pro-review-sort" className="text-[#607080]">
                  Sort:
                </label>
                <select
                  id="pro-review-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as ReviewSort)}
                  className="h-7 rounded border border-[#b8c4d0] bg-white px-2 text-xs"
                >
                  <option value="recent">Most Recent</option>
                  <option value="highest">Highest</option>
                  <option value="lowest">Lowest</option>
                  <option value="photos">With Photos</option>
                </select>
              </div>
            </div>

            {sortedReviews.length === 0 ? (
              <div className="rounded border border-dashed border-[#b8c4d0] p-6 text-center text-xs text-[#607080]">
                No published reviews for this SKU yet. Click &ldquo;Write a Review&rdquo; above to test owner moderation.
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                {sortedReviews.map((rev: CustomerReview) => (
                  <article key={rev.id} className="rounded border border-[#d5dce4] bg-[#f7f9fb] p-3.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`h-3.5 w-3.5 ${
                                rev.rating >= s ? 'fill-[#e59f00] text-[#e59f00]' : 'text-[#b8c4d0]'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-bold text-[#16202a]">{rev.title}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {rev.verifiedBuyer ? (
                          <span className="inline-flex items-center gap-1 rounded bg-[#e7f6ec] px-2 py-0.5 text-[11px] font-semibold text-[#146c38]">
                            <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                            Verified Buyer
                          </span>
                        ) : null}
                        <span className="inline-flex items-center gap-1 rounded bg-[#fef3c7] px-2 py-0.5 text-[11px] font-semibold text-[#92400e]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          Pending Owner Approval
                        </span>
                      </div>
                    </div>
                    <p className="mt-1.5 text-[#425263]">{rev.body}</p>
                    {rev.photoDataUrl ? (
                      <img
                        src={rev.photoDataUrl}
                        alt={`Review upload by ${rev.author}`}
                        className="mt-2 h-20 w-20 rounded border border-[#d5dce4] object-cover"
                      />
                    ) : null}
                    <div className="mt-2 font-[family-name:var(--font-mono)] text-[10px] text-[#607080]">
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
