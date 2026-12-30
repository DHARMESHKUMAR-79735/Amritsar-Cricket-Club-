import React from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SHOP } from '../data/catalog';
import { buildWhatsAppLink } from '../utils/store';

export const VisitSection: React.FC = () => {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="scroll-mt-20 grid items-stretch gap-6 rounded-2xl border border-[var(--acc-border)] bg-[var(--acc-card)] p-6 sm:p-8 lg:grid-cols-2"
    >
      <div className="flex flex-col justify-between gap-6">
        <div>
          <h2 id="visit-heading" className="font-display text-2xl font-bold text-[var(--acc-text)] sm:text-3xl">
            Visit {SHOP.name}
          </h2>
          <p className="mt-2 text-sm text-[var(--acc-muted)]">
            Drop by the store on Grand Trunk Road for walk-in bat knocking, grip fitting, and full kit trials.
          </p>

          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--acc-accent)]" aria-hidden="true" />
              <div>
                <dt className="font-medium text-[var(--acc-text)]">Address</dt>
                <dd className="mt-1">
                  <a
                    href={SHOP.mapsQuery}
                    target="_blank"
                    rel="noreferrer"
                    className="group block rounded-lg border border-dashed border-[var(--acc-primary)] bg-[var(--acc-card-alt)] p-3 text-[var(--acc-text)] transition-opacity hover:opacity-90"
                  >
                    <span className="leading-relaxed">{SHOP.address}</span>
                    <span className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--acc-accent)]">
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      <span>Click to open Google Maps directions</span>
                    </span>
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--acc-accent)]" aria-hidden="true" />
              <div>
                <dt className="font-medium text-[var(--acc-text)]">Store Hours</dt>
                <dd className="mt-0.5 font-medium text-[var(--acc-primary)]">{SHOP.hours}</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--acc-accent)]" aria-hidden="true" />
              <div>
                <dt className="font-medium text-[var(--acc-text)]">Phone & WhatsApp</dt>
                <dd className="mt-0.5 tabular-nums text-[var(--acc-text)]">
                  <a href={SHOP.telHref} className="hover:text-[var(--acc-primary)]">
                    {SHOP.phoneFormatted}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={SHOP.mapsQuery}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[var(--acc-card-alt)] border border-[var(--acc-border-hover)] px-4 py-2 text-xs font-semibold text-[var(--acc-text)] transition-colors hover:border-[var(--acc-primary)]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Get Directions</span>
          </a>
          <a
            href={SHOP.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--acc-accent)] px-4 py-2 text-xs font-semibold text-[var(--acc-accent)] transition-colors hover:bg-[var(--acc-accent)] hover:text-[var(--acc-accent-ink)]"
          >
            <span>Follow {SHOP.instagramHandle}</span>
          </a>
          <a
            href={buildWhatsAppLink(
              `Sat Sri Akal Ji! I would like directions or timing info for ${SHOP.name}.`
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--acc-primary)] px-4 py-2 text-xs font-semibold text-[var(--acc-primary)] transition-colors hover:bg-[var(--acc-primary)] hover:text-[var(--acc-primary-ink)]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Message Store</span>
          </a>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--acc-border)] bg-[var(--acc-card-alt)]">
        <iframe
          title="Amritsar Cricket Club Location Map"
          src={SHOP.mapsEmbed}
          className="h-72 w-full border-0 lg:h-full lg:min-h-[300px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
};
