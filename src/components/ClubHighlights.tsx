import React from 'react';
import { Award, Handshake, Tag } from 'lucide-react';

const HIGHLIGHTS = [
  {
    title: 'Top Quality Bats',
    description:
      'Match-ready, power-packed cricket bats and full equipment tested for performance.',
    icon: Award,
  },
  {
    title: 'Genuine Prices',
    description:
      'Honest and best-in-market rates on all cricket bats and gear with zero compromise.',
    icon: Tag,
  },
  {
    title: 'Best Service',
    description:
      'Friendly guidance and trusted customer support to help you pick the right gear.',
    icon: Handshake,
  },
] as const;

export const ClubHighlights: React.FC = () => {
  return (
    <section id="why-choose-us" aria-labelledby="why-choose-heading">
      <div className="mb-6 border-b border-[var(--acc-border)] pb-4">
        <h2
          id="why-choose-heading"
          className="font-display text-2xl font-bold text-[var(--acc-text)] sm:text-3xl"
        >
          Why Choose <span className="text-[var(--acc-primary)]">Us</span>
        </h2>
        <p className="mt-1 text-sm text-[var(--acc-muted)]">
          Premium cricket bats, authentic sports equipment, and genuine prices trusted across Amritsar.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {HIGHLIGHTS.map(({ title, description, icon: Icon }) => (
          <article
            key={title}
            className="rounded-xl border border-[var(--acc-border)] bg-[var(--acc-card)] p-6"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--acc-card-alt)] text-[var(--acc-accent)]">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-[var(--acc-text)]">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--acc-muted)]">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};
