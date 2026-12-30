import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import type { Product } from '../types/store';
import {
  buildProductEnquiryLink,
  formatInr,
  getProductSlides,
  nextSlideIndex,
} from '../utils/store';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
  onInspect: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  compact = false,
  onInspect,
}) => {
  const slides = getProductSlides(product);
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => nextSlideIndex(prev, slides.length));
    }, 3000);
    return () => window.clearInterval(timer);
  }, [slides.length, paused]);

  const safeIdx = slideIdx >= slides.length ? 0 : slideIdx;

  return (
    <article
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--acc-border)] bg-[var(--acc-card)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[var(--acc-border-hover)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--acc-card-alt)]">
        <button
          type="button"
          onClick={() => onInspect(product)}
          aria-label={`View details for ${product.name}`}
          className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--acc-primary)]"
        >
          {slides.map((slide, i) => (
            <div
              key={`${slide.src}-${slide.objectPosition || 'default'}-${i}`}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === safeIdx ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <SafeImage
                src={slide.src}
                alt={`${product.name} — ${slide.label || `view ${i + 1}`}`}
                objectPosition={slide.objectPosition}
                scale={slide.scale}
                loading="eager"
              />
            </div>
          ))}
        </button>

        {slides.length > 1 && (
          <div
            className="absolute inset-x-3 bottom-2.5 z-10 flex items-center gap-1.5"
            aria-label={`Image slides for ${product.name}`}
          >
            {slides.map((slide, i) => (
              <button
                key={`${product.id}-dot-${i}`}
                type="button"
                aria-label={`Show ${slide.label || `slide ${i + 1}`} of ${product.name}`}
                aria-pressed={i === safeIdx}
                onClick={(e) => {
                  e.stopPropagation();
                  setSlideIdx(i);
                }}
                className={`h-1 flex-1 cursor-pointer rounded-full transition-colors ${
                  i === safeIdx ? 'bg-[var(--acc-accent)]' : 'bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className={`flex min-w-0 flex-1 flex-col justify-between ${compact ? 'p-4 pb-5' : 'p-5 pb-6'}`}>
        <div className="min-w-0">
          <p className="text-xs font-medium text-[var(--acc-muted)]">
            {product.brand}
            <span className="mx-1.5 text-[var(--acc-subtle)]" aria-hidden="true">
              ·
            </span>
            {product.category}
          </p>
          <h3
            className={`mt-1.5 font-display font-semibold leading-snug text-[var(--acc-text)] ${
              compact ? 'text-[15px]' : 'text-lg'
            }`}
          >
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="cursor-pointer text-left transition-colors hover:text-[var(--acc-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc-primary)]"
            >
              {product.name}
            </button>
          </h3>
          <p
            className={`mt-1.5 leading-relaxed text-[var(--acc-muted)] ${
              compact ? 'line-clamp-2 text-xs' : 'text-sm'
            }`}
          >
            {product.description}
          </p>
        </div>

        <div className="mt-4 flex min-w-0 flex-col gap-2.5 border-t border-[var(--acc-border)] pt-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2">
          <span className="font-display text-base font-bold tabular-nums whitespace-nowrap shrink-0 text-[var(--acc-accent)]">
            {formatInr(product.priceInr)}
          </span>
          <a
            href={buildProductEnquiryLink(product)}
            target="_blank"
            rel="noreferrer"
            aria-label={`WhatsApp enquiry for ${product.name}`}
            className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--acc-primary)] px-3 py-2 text-xs font-semibold text-[var(--acc-primary-ink)] whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc-primary)] sm:min-h-9 sm:w-auto sm:py-1.5"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{compact ? 'Enquire' : 'WhatsApp Enquiry'}</span>
          </a>
        </div>
      </div>
    </article>
  );
};
