import React from 'react';
import { STOCKED_BRANDS } from '../data/catalog';

interface BrandsShowcaseProps {
  onSelectBrand: (brandName: string) => void;
}

export const BrandsShowcase: React.FC<BrandsShowcaseProps> = ({ onSelectBrand }) => {
  return (
    <section aria-labelledby="brands-heading" className="border-y border-[#1E2926] py-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="shrink-0">
          <h2 id="brands-heading" className="font-display text-xl font-bold text-[#F4F2EC]">
            Available Brands
          </h2>
          <p className="mt-0.5 text-xs text-[#9AA6A2]">
            Tap any brand to filter equipment below
          </p>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:max-w-3xl lg:grid-cols-5">
          {STOCKED_BRANDS.map((brand) => (
            <button
              key={brand.name}
              type="button"
              onClick={() => onSelectBrand(brand.name)}
              className="group flex min-h-16 cursor-pointer flex-col items-center justify-center rounded-xl border border-[#22302C] bg-[#111917] px-3 py-3 text-center transition-colors hover:border-[#E5B95C]/70 hover:bg-[#16211E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B95C]"
            >
              <span className="font-display text-lg font-bold tracking-wide text-[#F4F2EC] transition-colors group-hover:text-[#E5B95C]">
                {brand.name}
              </span>
              <span className="mt-0.5 text-[11px] text-[#8A9894]">{brand.note}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
