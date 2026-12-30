import React from 'react';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import { SHOP } from '../data/catalog';
import type { AboutContent } from '../types/store';
import { CricketBallIcon } from './CricketBallIcon';

interface AboutSectionProps {
  about: AboutContent;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ about }) => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 grid items-center gap-8 rounded-2xl border border-[var(--acc-border)] bg-[var(--acc-card)] p-6 sm:p-8 lg:grid-cols-12 lg:p-10"
    >
      <div className="flex flex-col items-start gap-4 lg:col-span-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[var(--acc-accent)] bg-[var(--acc-card-alt)]">
            <span className="font-display text-2xl font-bold tracking-tight text-[var(--acc-accent)]">
              {SHOP.shortName}
            </span>
          </div>
          <CricketBallIcon className="h-11 w-11 shrink-0" />
        </div>
        <div>
          <p className="font-display text-lg font-bold text-[var(--acc-text)]">{SHOP.name}</p>
          <p className="text-xs text-[var(--acc-muted)]">Grand Trunk Road · Near Alpha One Mall</p>
        </div>
        <div className="w-full space-y-2.5 border-t border-[var(--acc-border)] pt-4 text-xs text-[var(--acc-muted)]">
          <p className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--acc-primary)]" aria-hidden="true" />
            <span>{SHOP.hours}</span>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--acc-accent)]" aria-hidden="true" />
            <span>Maqbool Pura, Amritsar, Punjab 143006</span>
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--acc-primary)]" aria-hidden="true" />
            <span>Genuine gear · Walk-in inspection</span>
          </p>
        </div>
      </div>

      <div className="lg:col-span-8 lg:border-l lg:border-[var(--acc-border)] lg:pl-10">
        <h2
          id="about-heading"
          className="font-display text-2xl font-bold text-[var(--acc-text)] sm:text-3xl"
        >
          {about.heading}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--acc-muted)] sm:text-[15px]">
          {about.body}
        </p>
        <p className="mt-5 border-t border-[var(--acc-border)] pt-4 text-sm font-medium text-[var(--acc-accent)]">
          {about.callout}
        </p>
      </div>
    </section>
  );
};
