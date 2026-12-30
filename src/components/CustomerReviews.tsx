import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { SHOP } from '../data/catalog';
import type { CustomerReview } from '../data/reviews';

interface CustomerReviewsProps {
  reviews: readonly CustomerReview[];
}

export const CustomerReviews: React.FC<CustomerReviewsProps> = ({ reviews }) => {
  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="scroll-mt-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--acc-border)] pb-4">
        <div>
          <h2
            id="reviews-heading"
            className="font-display text-2xl font-bold text-[var(--acc-text)] sm:text-3xl"
          >
            Customer <span className="text-[var(--acc-primary)]">Reviews</span>
          </h2>
          <p className="mt-1 text-sm text-[var(--acc-muted)]">
            What players and buyers say about {SHOP.name}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            <div className="flex items-center gap-0.5 text-[var(--acc-accent)]" aria-label={`${avgRating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4" fill="currentColor" aria-hidden="true" />
              ))}
            </div>
            <span className="font-semibold tabular-nums text-[var(--acc-accent)]">{avgRating}</span>
            <span className="text-[var(--acc-subtle)]" aria-hidden="true">
              ·
            </span>
            <span className="text-xs font-medium text-[var(--acc-muted)]">
              <span className="tabular-nums">{reviews.length}</span> Verified Google Reviews
            </span>
          </div>

          <a
            href={SHOP.reviewUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[var(--acc-accent)] px-3.5 py-2 text-xs font-semibold text-[var(--acc-accent-ink)] whitespace-nowrap transition-opacity hover:opacity-90"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Write a Review on Google</span>
          </a>
        </div>
      </div>

      <div
        data-testid="reviews-grid"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {reviews.map((review) => (
          <article
            key={review.id}
            className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--acc-border)] bg-[var(--acc-card)] p-5 transition-colors duration-200 hover:border-[var(--acc-border-hover)]"
          >
            <div>
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--acc-card-alt)] font-display text-sm font-bold text-[var(--acc-primary)]"
                >
                  {review.initial}
                </span>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-sm font-semibold text-[var(--acc-text)]">
                    {review.author}
                  </h3>
                  <p className="text-xs text-[var(--acc-subtle)]">{review.relativeTime}</p>
                </div>
              </div>

              <div
                className="mt-3 flex items-center gap-0.5 text-[var(--acc-accent)]"
                aria-label={`Rated ${review.rating} out of 5 stars`}
              >
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
                ))}
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--acc-text)]">
                &ldquo;{review.text}&rdquo;
              </p>
            </div>

            <p className="border-t border-[var(--acc-border)] pt-2.5 text-xs text-[var(--acc-subtle)]">
              Google Review
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};
