import React from 'react';
import { Star } from 'lucide-react';
import { SHOP } from '../data/catalog';
import { CUSTOMER_REVIEWS } from '../data/reviews';

export const CustomerReviews: React.FC = () => {
  return (
    <section id="reviews" aria-labelledby="reviews-heading">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#1E2926] pb-4">
        <div>
          <h2
            id="reviews-heading"
            className="font-display text-2xl font-bold text-[#F4F2EC] sm:text-3xl"
          >
            Customer <span className="text-[#34D399]">Reviews</span>
          </h2>
          <p className="mt-1 text-sm text-[#9AA6A2]">
            What players and buyers say about {SHOP.name}
          </p>
        </div>

        <div className="flex items-center gap-2.5 text-sm">
          <div className="flex items-center gap-0.5 text-[#E5B95C]" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4" fill="currentColor" aria-hidden="true" />
            ))}
          </div>
          <span className="font-semibold tabular-nums text-[#E5B95C]">5.0</span>
          <span className="text-[#4B5B56]" aria-hidden="true">
            ·
          </span>
          <span className="text-xs font-medium text-[#B8C2BE]">
            <span className="tabular-nums">{CUSTOMER_REVIEWS.length}</span> Verified Google Reviews
          </span>
        </div>
      </div>

      <div
        data-testid="reviews-grid"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {CUSTOMER_REVIEWS.map((review) => (
          <article
            key={review.id}
            className="flex flex-col justify-between gap-3 rounded-xl border border-[#22302C] bg-[#131C1A] p-5 transition-colors duration-200 hover:border-[#324742]"
          >
            <div>
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1C3229] font-display text-sm font-bold text-[#34D399]"
                >
                  {review.initial}
                </span>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-sm font-semibold text-[#F4F2EC]">
                    {review.author}
                  </h3>
                  <p className="text-xs text-[#8A9894]">{review.relativeTime}</p>
                </div>
              </div>

              <div
                className="mt-3 flex items-center gap-0.5 text-[#E5B95C]"
                aria-label={`Rated ${review.rating} out of 5 stars`}
              >
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
                ))}
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#D8E1DD]">
                &ldquo;{review.text}&rdquo;
              </p>
            </div>

            <p className="border-t border-[#1E2A27] pt-2.5 text-xs text-[#8A9894]">
              Google Review
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};
