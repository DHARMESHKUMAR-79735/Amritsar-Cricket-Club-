import React from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SHOP } from '../data/catalog';
import { buildWhatsAppLink } from '../utils/store';

export const VisitSection: React.FC = () => {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="scroll-mt-20 grid items-stretch gap-6 rounded-2xl border border-[#22302C] bg-[#131C1A] p-6 sm:p-8 lg:grid-cols-2"
    >
      <div className="flex flex-col justify-between gap-6">
        <div>
          <h2 id="visit-heading" className="font-display text-2xl font-bold text-[#F4F2EC] sm:text-3xl">
            Visit {SHOP.name}
          </h2>
          <p className="mt-2 text-sm text-[#9AA6A2]">
            Drop by the store on Grand Trunk Road for walk-in bat knocking, grip fitting, and full kit trials.
          </p>

          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B95C]" aria-hidden="true" />
              <div>
                <dt className="font-medium text-[#F4F2EC]">Address</dt>
                <dd className="mt-1">
                  <a
                    href={SHOP.mapsQuery}
                    target="_blank"
                    rel="noreferrer"
                    className="group block rounded-lg border border-dashed border-[#10B981]/50 bg-[#10B981]/5 p-3 text-[#C8D2CE] transition-colors hover:border-[#34D399] hover:bg-[#10B981]/10"
                  >
                    <span className="leading-relaxed">{SHOP.address}</span>
                    <span className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#E5B95C]">
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      <span>Click to open Google Maps directions</span>
                    </span>
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B95C]" aria-hidden="true" />
              <div>
                <dt className="font-medium text-[#F4F2EC]">Store Hours</dt>
                <dd className="mt-0.5 text-[#34D399]">{SHOP.hours}</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B95C]" aria-hidden="true" />
              <div>
                <dt className="font-medium text-[#F4F2EC]">Phone & WhatsApp</dt>
                <dd className="mt-0.5 tabular-nums text-[#D6DBD8]">
                  <a href={SHOP.telHref} className="hover:text-[#34D399]">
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
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#1F2C29] px-4 py-2 text-xs font-semibold text-[#F4F2EC] transition-colors hover:bg-[#2A3B36]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Get Directions</span>
          </a>
          <a
            href={SHOP.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#E5B95C]/45 px-4 py-2 text-xs font-semibold text-[#E5B95C] transition-colors hover:bg-[#E5B95C]/10"
          >
            <span>Follow {SHOP.instagramHandle}</span>
          </a>
          <a
            href={buildWhatsAppLink(
              `Sat Sri Akal Ji! I would like directions or timing info for ${SHOP.name}.`
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#10B981]/50 px-4 py-2 text-xs font-semibold text-[#34D399] transition-colors hover:bg-[#10B981]/10"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Message Store</span>
          </a>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#22302C] bg-[#0B1110]">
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
