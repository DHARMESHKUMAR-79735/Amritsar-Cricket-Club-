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
      className="scroll-mt-20 grid items-center gap-8 rounded-2xl border border-[#22302C] bg-[#111917] p-6 sm:p-8 lg:grid-cols-12 lg:p-10"
    >
      <div className="flex flex-col items-start gap-4 lg:col-span-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#E5B95C]/40 bg-[#0B1110]">
            <span className="font-display text-2xl font-bold tracking-tight text-[#E5B95C]">
              {SHOP.shortName}
            </span>
          </div>
          <CricketBallIcon className="h-11 w-11 shrink-0" />
        </div>
        <div>
          <p className="font-display text-lg font-bold text-[#F4F2EC]">{SHOP.name}</p>
          <p className="text-xs text-[#9AA6A2]">Grand Trunk Road · Near Alpha One Mall</p>
        </div>
        <div className="w-full space-y-2.5 border-t border-[#1E2926] pt-4 text-xs text-[#C2CCC8]">
          <p className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#34D399]" aria-hidden="true" />
            <span>{SHOP.hours}</span>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E5B95C]" aria-hidden="true" />
            <span>Maqbool Pura, Amritsar, Punjab 143006</span>
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#34D399]" aria-hidden="true" />
            <span>Genuine gear · Walk-in inspection</span>
          </p>
        </div>
      </div>

      <div className="lg:col-span-8 lg:border-l lg:border-[#1E2926] lg:pl-10">
        <h2
          id="about-heading"
          className="font-display text-2xl font-bold text-[#F4F2EC] sm:text-3xl"
        >
          {about.heading}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#C2CCC8] sm:text-[15px]">
          {about.body}
        </p>
        <p className="mt-5 border-t border-[#1E2926] pt-4 text-sm font-medium text-[#E5B95C]">
          {about.callout}
        </p>
      </div>
    </section>
  );
};
