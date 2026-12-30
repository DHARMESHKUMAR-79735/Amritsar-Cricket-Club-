import React from 'react';
import { MessageCircle } from 'lucide-react';
import type { OffersContent } from '../types/store';
import { buildWhatsAppLink } from '../utils/store';

interface SpecialOffersProps {
  offers: OffersContent;
}

export const SpecialOffers: React.FC<SpecialOffersProps> = ({ offers }) => {
  return (
    <section id="offers" aria-labelledby="offers-heading" className="scroll-mt-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2 border-b border-[var(--acc-border)] pb-4">
        <div>
          <h2
            id="offers-heading"
            className="font-display text-2xl font-bold text-[var(--acc-text)] sm:text-3xl"
          >
            {offers.heading}
          </h2>
          <p className="mt-1 text-sm text-[var(--acc-muted)]">{offers.subheading}</p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {offers.items.map((item) => (
          <article
            key={item.id}
            className="flex h-full flex-col justify-between rounded-2xl border border-[var(--acc-border)] bg-[var(--acc-card)] p-6 transition-colors hover:border-[var(--acc-accent)]"
          >
            <div>
              <p className="text-xs font-semibold tracking-wide text-[var(--acc-accent)]">
                {item.highlight}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-[var(--acc-text)]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--acc-muted)]">
                {item.description}
              </p>
            </div>

            <a
              href={buildWhatsAppLink(item.enquiryText)}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-[var(--acc-primary)] px-4 py-2 text-xs font-semibold text-[var(--acc-primary)] transition-colors hover:bg-[var(--acc-primary)] hover:text-[var(--acc-primary-ink)]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Claim on WhatsApp</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};
