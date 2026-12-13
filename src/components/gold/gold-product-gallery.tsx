'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn } from 'lucide-react';
import { ProductGalleryImage } from '@/data/catalog';

interface GoldProductGalleryProps {
  images: ProductGalleryImage[];
  badge: { label: string; cls: string } | null;
}

export function GoldProductGallery({ images, badge }: GoldProductGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');
  const [zoomed, setZoomed] = useState(false);

  const current = images[activeIdx] ?? images[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      else if (e.key === 'ArrowRight') setActiveIdx((i) => (i + 1) % images.length);
      else if (e.key === 'ArrowLeft') setActiveIdx((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, images.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  };

  return (
    <>
      <div className="flex flex-col gap-3">
        <div
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setZoomed(true)}
          onMouseLeave={() => setZoomed(false)}
          onClick={() => setLightboxOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setLightboxOpen(true);
            }
          }}
          aria-label={`Enlarge ${current.alt}`}
          className="group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-sm"
        >
          <img
            src={current.src}
            alt={current.alt}
            className="h-full w-full object-cover transition-transform duration-300 [transition-timing-function:var(--ease-out)]"
            style={{
              transformOrigin: zoomOrigin,
              transform: zoomed ? 'scale(1.6)' : 'scale(1)',
            }}
          />

          {badge ? (
            <span
              className={`pointer-events-none absolute top-3.5 left-3.5 rounded px-2.5 py-1 text-xs font-extrabold uppercase ${badge.cls}`}
            >
              {badge.label}
            </span>
          ) : null}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxOpen(true);
            }}
            aria-label="Open full-screen photo lightbox"
            className="abs-btn absolute right-3.5 bottom-3.5 inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#cbd5e1] bg-white/95 px-3 text-xs font-bold text-[#0b1f3a] shadow-sm hover:border-[#0b1f3a]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Expand</span>
          </button>
        </div>

        <div className="flex items-center justify-between px-1 text-xs text-[#64748b]">
          <span className="inline-flex items-center gap-1.5">
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="[@media(hover:none)]:hidden">Hover to zoom · Click to enlarge</span>
            <span className="hidden [@media(hover:none)]:inline">Tap to enlarge</span>
          </span>
          <span className="font-bold text-[#0b1f3a]">{current.label}</span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {images.map((img, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={`${img.label}-${idx}`}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`View ${img.label}`}
                aria-pressed={active}
                className={`flex flex-col items-center gap-1.5 overflow-hidden rounded-xl border p-2 text-center transition-colors duration-150 sm:flex-row sm:gap-2.5 sm:text-left ${
                  active ? 'border-[#f5b301] bg-[#fffbeb]' : 'border-[#e2e8f0] bg-white hover:border-[#cbd5e1]'
                }`}
              >
                <img src={img.src} alt={img.alt} className="h-12 w-full rounded object-cover sm:w-12 sm:shrink-0" />
                <span className="w-full truncate text-xs font-bold text-[#0b1f3a]">
                  {img.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged product image viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1f3a]/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-[920px] flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#0b1f3a] px-5 py-3 text-sm text-white">
              <span className="font-bold">
                {current.label} ({activeIdx + 1} / {images.length})
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close lightbox"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center bg-[#f8fafc] p-6">
              <img src={current.src} alt={current.alt} className="max-h-[68vh] w-auto max-w-full rounded object-contain" />
              <button
                type="button"
                onClick={() => setActiveIdx((i) => (i - 1 + images.length) % images.length)}
                aria-label="Previous photo"
                className="absolute left-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#0b1f3a] shadow"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((i) => (i + 1) % images.length)}
                aria-label="Next photo"
                className="absolute right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#0b1f3a] shadow"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
