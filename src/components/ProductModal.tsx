import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Phone, X } from 'lucide-react';
import { SHOP } from '../data/catalog';
import type { Product } from '../types/store';
import {
  buildProductEnquiryLink,
  formatInr,
  getProductSlides,
  nextSlideIndex,
  prevSlideIndex,
} from '../utils/store';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    setSlideIdx(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const slides = getProductSlides(product);
  const safeIdx = slideIdx >= slides.length ? 0 : slideIdx;
  const activeSlide = slides[safeIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-4xl overflow-hidden rounded-2xl border border-[var(--acc-border-hover)] bg-[var(--acc-card)] text-[var(--acc-text)] md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-black/75 text-white transition-colors hover:border-[var(--acc-primary)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--acc-card-alt)] md:aspect-auto md:min-h-[380px]">
          <SafeImage
            src={activeSlide.src}
            alt={`${product.name} — ${activeSlide.label || `view ${safeIdx + 1}`}`}
            objectPosition={activeSlide.objectPosition}
            scale={activeSlide.scale}
          />
          {slides.length > 1 && (
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSlideIdx((prev) => prevSlideIndex(prev, slides.length))}
                aria-label="Previous product image"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-black/75 text-white hover:bg-black/90"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="rounded bg-black/75 px-2.5 py-1 text-xs font-medium text-white">
                {activeSlide.label || `View ${safeIdx + 1}`}
              </span>
              <button
                type="button"
                onClick={() => setSlideIdx((prev) => nextSlideIndex(prev, slides.length))}
                aria-label="Next product image"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-black/75 text-white hover:bg-black/90"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-[var(--acc-muted)]">
              {product.brand}
              <span className="mx-1.5 text-[var(--acc-subtle)]" aria-hidden="true">
                ·
              </span>
              {product.category}
              {product.isTop5 && (
                <>
                  <span className="mx-1.5 text-[var(--acc-subtle)]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[var(--acc-accent)]">Top 5 Pick</span>
                </>
              )}
            </p>
            <h2
              id="product-modal-title"
              className="mt-2 pr-8 font-display text-2xl font-bold text-[var(--acc-text)]"
            >
              {product.name}
            </h2>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums text-[var(--acc-accent)]">
              {formatInr(product.priceInr)}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--acc-muted)]">
              {product.description}
            </p>

            {product.specs && product.specs.length > 0 && (
              <div className="mt-5 border-t border-[var(--acc-border)] pt-4">
                <h3 className="text-xs font-semibold text-[var(--acc-muted)]">Key specifications</h3>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--acc-text)]">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--acc-accent)]"
                        aria-hidden="true"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--acc-border)] pt-5">
            <a
              href={buildProductEnquiryLink(product)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--acc-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--acc-primary-ink)] transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
            <a
              href={SHOP.telHref}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--acc-border-hover)] px-4 py-2.5 text-sm font-medium text-[var(--acc-text)] transition-colors hover:border-[var(--acc-accent)]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{SHOP.phoneFormatted}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
